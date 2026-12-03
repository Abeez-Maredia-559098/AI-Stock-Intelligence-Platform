import {useCallback, useEffect, useState} from "react";
import {Bell, CheckCheck, Mail, Smartphone} from "lucide-react";
import {useAuthenticatedFetch} from "./useAuthenticatedFetch";
import "./NotificationsPage.css";

type Channel="email"|"sms";
type Notice={_id:string;title:string;body:string;createdAt:number;readAt?:number;delivery?:{state:string;error?:string}};
type Data={preferences:{enabled?:boolean;channel?:Channel;email?:string;sms?:string;emailVerifiedAt?:number;smsVerifiedAt?:number};items:Notice[];providers:{email:boolean;sms:boolean}};
async function response(r:Response){const value=await r.json();if(!r.ok)throw new Error(value.error||value.detail||"Notifications could not be loaded.");return value;}
export default function NotificationsPage(){
 const fetcher=useAuthenticatedFetch();const [data,setData]=useState<Data|null>(null);
 const [channel,setChannel]=useState<Channel>("email");const [contact,setContact]=useState("");const [code,setCode]=useState("");
 const [enabled,setEnabled]=useState(false);const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");const [error,setError]=useState("");
 const load=useCallback(async()=>{const v=await response(await fetcher("/api/notifications"));setData(v as Data);return v as Data;},[fetcher]);
 useEffect(()=>{let live=true;fetcher("/api/notifications").then(response).then((v:Data)=>{if(!live)return;setData(v);setChannel(v.preferences.channel??"email");setEnabled(v.preferences.enabled??false);setContact(v.preferences.channel==="sms"?v.preferences.sms??"":v.preferences.email??"");}).catch(e=>{if(live)setError(e.message);});return()=>{live=false;};},[fetcher]);
 async function action(body:Record<string,unknown>,success:string){setBusy(true);setError("");setMessage("");try{await response(await fetcher("/api/notifications",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}));await load();setMessage(success);}catch(e){setError(e instanceof Error?e.message:"Request failed.");}finally{setBusy(false);}}
 const verified=data&&(channel==="email"?data.preferences.emailVerifiedAt&&data.preferences.email===contact.trim():data.preferences.smsVerifiedAt&&data.preferences.sms===contact.trim());
 return <section className="notifications-page">
  <div className="notifications-heading"><div><h1><Bell size={28} aria-hidden="true"/> Notifications</h1><p>Results from your saved predictions, with optional email or SMS alerts.</p></div><button type="button" disabled={busy||!data?.items.some(x=>!x.readAt)} onClick={()=>void action({action:"read"},"Notifications marked as read.")}><CheckCheck size={17}/> Mark all read</button></div>
  {error&&<p className="notification-error" role="alert">{error}</p>}{message&&<p className="notification-success" role="status">{message}</p>}
  <div className="notification-settings"><h2>Delivery preferences</h2>
   <div className="notification-channels" role="group" aria-label="Delivery method">{(["email","sms"] as Channel[]).map(c=><button key={c} type="button" aria-pressed={channel===c} onClick={()=>{setChannel(c);setCode("");setContact(c==="email"?data?.preferences.email??"":data?.preferences.sms??"");setMessage("");}}>{c==="email"?<Mail size={17}/>:<Smartphone size={17}/>} {c==="email"?"Email":"SMS"}</button>)}</div>
   {data&&!data.providers[channel]&&<p className="risk-caption">{channel==="email"?"Email":"SMS"} delivery is not configured yet. In-app notifications still work.</p>}
   <div className="notification-contact"><label>{channel==="email"?"Email address":"Phone number (with country code)"}<input type={channel==="email"?"email":"tel"} autoComplete={channel==="email"?"email":"tel"} value={contact} placeholder={channel==="email"?"you@example.com":"+14165551234"} onChange={e=>setContact(e.target.value)}/></label>
   <button type="button" disabled={busy||!contact.trim()||!data?.providers[channel]||!!verified} onClick={()=>void action({action:"challenge",channel,destination:contact},"Verification requested. Enter the code when it arrives.")}>{verified?"Verified":"Send verification code"}</button></div>
   {!verified&&<div className="notification-contact"><label>Verification code<input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,""))}/></label><button type="button" disabled={busy||code.length!==6} onClick={()=>void action({action:"verify",channel,code},"Contact verified. You can now enable alerts.")}>Verify contact</button></div>}
   <label className="notification-optin"><input type="checkbox" checked={enabled} onChange={e=>setEnabled(e.target.checked)}/> Notify me when a saved prediction's actual result is available</label>
   <button type="button" disabled={busy||!data||(enabled&&!verified)} onClick={()=>void action({action:"preferences",channel,enabled},enabled?"Result alerts enabled.":"External alerts turned off.")}>Save preferences</button>
   <p className="risk-caption">Alerts cover newly confirmed results after you opt in. Turn alerts off here at any time. SMS charges may apply. Provider acceptance does not confirm delivery.</p>
  </div>
  <div className="notification-inbox"><h2>Inbox {data?`· ${data.items.filter(x=>!x.readAt).length} unread`:""}</h2>
   {!data&&!error&&<p>Loading notifications…</p>}{data&&!data.items.length&&<p>No notifications yet. A saved prediction's result will appear here once its actual prices are confirmed.</p>}
   {data?.items.map(item=><article key={item._id} className={item.readAt?"notification-item":"notification-item unread"}><div><h3>{item.title}</h3><time dateTime={new Date(item.createdAt).toISOString()}>{new Date(item.createdAt).toLocaleString()}</time></div><p>{item.body}</p>{item.delivery&&<small>{({queued:"Queued for delivery",processing:"Delivery being processed",accepted:"Accepted by delivery service",failed:"Delivery request failed",unknown:"Delivery outcome unknown",skipped:"Delivery skipped after preferences changed"} as Record<string,string>)[item.delivery.state]??item.delivery.state}{item.delivery.error?` · ${item.delivery.error}`:""}</small>}{!item.readAt&&<button type="button" disabled={busy} onClick={()=>void action({action:"read",id:item._id},"Marked as read.")}>Mark read</button>}</article>)}
  </div>
 </section>;
}
