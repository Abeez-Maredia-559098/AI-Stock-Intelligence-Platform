import unittest
from unittest.mock import patch, Mock
import requests
from sp500_ml import notifications as n

class NotificationTests(unittest.TestCase):
 def test_contact_validation(self):
  self.assertEqual(n.destination(' you@example.com ','email'),'you@example.com')
  self.assertEqual(n.destination('+14165551234','sms'),'+14165551234')
  for value,c in [('4165551234','sms'),('x\r\ny@example.com','email'),('abc','email')]:
   with self.assertRaises(ValueError):n.destination(value,c)
 def test_missing_credentials_never_call_network(self):
  with patch.object(n,'providers',return_value={'email':False,'sms':False}),patch.object(n.requests,'post') as send:
   self.assertEqual(n.dispatch_once()['unavailable'],True)
   with self.assertRaises(ValueError):n.send_message('email','a@b.com','x','x','key')
   send.assert_not_called()
 def test_verification_code_is_hashed_and_bound_to_owner(self):
  with patch.dict(n.os.environ,{'PREDICTION_STORE_SECRET':'test-secret'}),patch.object(n,'providers',return_value={'email':True,'sms':False}),patch.object(n.secrets,'randbelow',return_value=123456),patch.object(n,'rpc',return_value={}) as rpc,patch.object(n,'send_message') as send:
   n.action('token','alice',{'action':'challenge','channel':'email','destination':'a@example.com'})
   args=rpc.call_args.args[2]
   self.assertNotIn('123456',args['digest'])
   self.assertNotEqual(n.digest('123456','alice','email'),n.digest('123456','bob','email'))
   self.assertIn('123456',send.call_args.args[3])
 def test_provider_acceptance_does_not_claim_delivery(self):
  response=Mock();response.json.return_value={'id':'email-123'}
  with patch.object(n,'providers',return_value={'email':True}),patch.dict(n.os.environ,{'RESEND_API_KEY':'private','NOTIFICATION_EMAIL_FROM':'alerts@example.com'}),patch.object(n.requests,'post',return_value=response) as post:
   self.assertEqual(n.send_message('email','a@example.com','Result','Message','stable-key'),'email-123')
   self.assertEqual(post.call_args.kwargs['headers']['Idempotency-Key'],'stable-key')
 def test_claimed_job_is_finished_once_and_not_retried_on_timeout(self):
  job={'_id':'one','channel':'sms','destination':'+14165551234','title':'Result','body':'Actual available'}
  with patch.object(n,'providers',return_value={'sms':True}),patch.object(n,'rpc',side_effect=[job,{'updated':True},None]) as rpc,patch.object(n,'send_message',side_effect=requests.Timeout):
   self.assertEqual(n.dispatch_once()['accepted'],0)
   finish=rpc.call_args_list[1].args
   self.assertEqual(finish[1],'finish');self.assertEqual(finish[2]['state'],'unknown')
 def test_successful_job_is_only_accepted(self):
  job={'_id':'one','channel':'email','destination':'a@example.com','title':'Result','body':'Ready'}
  with patch.object(n,'providers',return_value={'email':True}),patch.object(n,'rpc',side_effect=[job,{},None]) as rpc,patch.object(n,'send_message',return_value='provider-id'):
   self.assertEqual(n.dispatch_once()['accepted'],1)
   self.assertEqual(rpc.call_args_list[1].args[2]['state'],'accepted')
 def test_preferences_require_a_real_boolean(self):
  with self.assertRaises(ValueError):n.action('token','user',{'action':'preferences','channel':'email','enabled':'true'})
 def test_six_digit_verification_only(self):
  with self.assertRaises(ValueError):n.action('token','user',{'action':'verify','channel':'sms','code':'123'})

if __name__=='__main__':unittest.main()
