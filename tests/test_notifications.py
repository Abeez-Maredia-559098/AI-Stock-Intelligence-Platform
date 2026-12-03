import unittest
from unittest.mock import patch, Mock
import requests
from sp500_ml import notifications as n

class NotificationTests(unittest.TestCase):
 def test_placeholder_credentials_are_not_reported_as_configured(self):
  with patch.object(n,'load_environment'),patch.dict(n.os.environ,{'RESEND_API_KEY':'your_resend_api_key','NOTIFICATION_EMAIL_FROM':'Stock Intelligence <alerts@your-verified-domain.com>'},clear=True):
   self.assertFalse(n.providers()['email'])
   self.assertIn('example',n.setup_issues()['email'])
 def test_sender_placeholder_remains_unconfigured_with_real_format_key(self):
  with patch.object(n,'load_environment'),patch.dict(n.os.environ,{'RESEND_API_KEY':'re_fake_test_only','NOTIFICATION_EMAIL_FROM':'alerts@your-verified-domain.com'},clear=True):
   self.assertFalse(n.providers()['email'])
 def test_rejected_provider_key_has_actionable_error_without_secrets(self):
  response=Mock();response.status_code=401
  with patch.dict(n.os.environ,{'PREDICTION_STORE_SECRET':'test'}),patch.object(n,'providers',return_value={'email':True}),patch.object(n,'rpc',return_value={}),patch.object(n,'send_message',side_effect=requests.HTTPError('private-key',response=response)):
   with self.assertRaisesRegex(ValueError,'Resend rejected') as result:n.action('token','alice',{'action':'challenge','channel':'email','destination':'a@example.com'})
   self.assertNotIn('private-key',str(result.exception))


 def test_safe_verification_limit_messages_do_not_echo_database_data(self):
  for detail,expected in [('Uncaught Error: Wait one minute before requesting another code; private-contact','wait one minute'),('Uncaught Error: Daily verification limit reached; private-contact','daily limit')]:
   response=Mock();response.json.return_value={'status':'error','errorMessage':detail}
   with patch.object(n,'load_environment'),patch.dict(n.os.environ,{'CONVEX_URL':'https://example.test','PREDICTION_STORE_SECRET':'test'}),patch.object(n.requests,'post',return_value=response):
    with self.assertRaisesRegex(ValueError,expected) as result:n.rpc('mutation','beginChallenge',token='token')
    self.assertNotIn('private-contact',str(result.exception))
 def test_removed_channel_is_rejected_without_provider_calls(self):
  with patch.object(n,'send_message') as send:
   with self.assertRaises(ValueError):n.action('token','alice',{'action':'challenge','channel':'sms','destination':'+14165551234'})
   send.assert_not_called()
 def test_contact_validation(self):
  self.assertEqual(n.destination(' you@example.com ','email'),'you@example.com')
  for value,c in [('4165551234','email'),('x\r\ny@example.com','email'),('abc','email')]:
   with self.assertRaises(ValueError):n.destination(value,c)
 def test_missing_credentials_never_call_network(self):
  with patch.object(n,'providers',return_value={'email':False}),patch.object(n.requests,'post') as send:
   self.assertEqual(n.dispatch_once()['unavailable'],True)
   with self.assertRaises(ValueError):n.send_message('email','a@b.com','x','x','key')
   send.assert_not_called()
 def test_verification_code_is_hashed_and_bound_to_owner(self):
  with patch.dict(n.os.environ,{'PREDICTION_STORE_SECRET':'test-secret'}),patch.object(n,'providers',return_value={'email':True}),patch.object(n.secrets,'randbelow',return_value=123456),patch.object(n,'rpc',return_value={}) as rpc,patch.object(n,'send_message') as send:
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
  job={'_id':'one','channel':'email','destination':'a@example.com','title':'Result','body':'Actual available'}
  with patch.object(n,'providers',return_value={'email':True}),patch.object(n,'rpc',side_effect=[job,{'updated':True},None]) as rpc,patch.object(n,'send_message',side_effect=requests.Timeout):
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
  with self.assertRaises(ValueError):n.action('token','user',{'action':'verify','channel':'email','code':'123'})

if __name__=='__main__':unittest.main()
