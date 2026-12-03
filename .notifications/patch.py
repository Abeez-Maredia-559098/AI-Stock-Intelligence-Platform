from pathlib import Path
r=Path('C:/S-P500_AI-main')
p=r/'convex/schema.js';s=p.read_text();marker='export default defineSchema({'
fields='''
  notificationPreferences: defineTable({ownerId:v.string(),enabled:v.boolean(),channel:v.union(v.literal("email"),v.literal("sms")),updatedAt:v.number(),email:v.optional(v.string()),sms:v.optional(v.string()),emailVerifiedAt:v.optional(v.number()),smsVerifiedAt:v.optional(v.number()),verificationDay:v.optional(v.string()),verificationCount:v.optional(v.number())}).index("by_owner",["ownerId"]),
  notificationChallenges: defineTable({ownerId:v.string(),channel:v.union(v.literal("email"),v.literal("sms")),destination:v.string(),digest:v.string(),attempts:v.number(),createdAt:v.number(),expiresAt:v.number()}).index("by_owner_channel",["ownerId","channel"]),
  notifications: defineTable({ownerId:v.string(),predictionId:v.id("predictions"),title:v.string(),body:v.string(),createdAt:v.number(),readAt:v.optional(v.number())}).index("by_owner",["ownerId"]).index("by_prediction",["predictionId"]),
  notificationDeliveries: defineTable({ownerId:v.string(),notificationId:v.id("notifications"),channel:v.union(v.literal("email"),v.literal("sms")),destination:v.string(),state:v.union(v.literal("queued"),v.literal("processing"),v.literal("accepted"),v.literal("failed"),v.literal("unknown"),v.literal("skipped")),createdAt:v.number(),claimedAt:v.optional(v.number()),finishedAt:v.optional(v.number()),providerId:v.optional(v.string()),error:v.optional(v.string())}).index("by_state",["state"]).index("by_state_channel",["state","channel"]).index("by_notification",["notificationId"]),
'''
assert 'notificationPreferences:' not in s;s=s.replace(marker,marker+fields);p.write_text(s)
p=r/'convex/predictions.js';s=p.read_text();s='import {enqueueResultNotification} from "./notifications.js";\n'+s
s=s.replace('    return p._id;\n  },\n});','    await enqueueResultNotification(ctx,p,actualReturn,Math.sign(actualReturn) === Math.sign(p.predictedReturn));\n    return p._id;\n  },\n});')
p.write_text(s)
p=r/'sp500_ml/prediction_store.py';s=p.read_text();s=s.replace('"GEMINI_ANALYSIS_MODEL"}','"GEMINI_ANALYSIS_MODEL", "RESEND_API_KEY", "NOTIFICATION_EMAIL_FROM", "TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN", "TWILIO_MESSAGING_SERVICE_SID", "TWILIO_PHONE_NUMBER"}')
s=s.replace('            log.exception("Prediction comparison sync failed; retrying in an hour")','''            log.exception("Prediction comparison sync failed; retrying in an hour")
        try:
            from .notifications import dispatch_once
            dispatch_once()
        except Exception:
            log.exception("Notification delivery worker failed; retrying in an hour")''');p.write_text(s)
p=r/'frontend/src/pageNavigation.ts';s=p.read_text().replace(' | "portfolio";',' | "portfolio" | "notifications";').replace('page === "portfolio" ?','page === "portfolio" || page === "notifications" ?').replace('page === "portfolio")','page === "portfolio" || page === "notifications")');p.write_text(s)
p=r/'frontend/src/App.tsx';s=p.read_text();s='import NotificationsPage from "./NotificationsPage";\n'+s;s=s.replace('  Bookmark,','  Bookmark,\n  Bell,')
assert '  Bell,' in s
s=s.replace('            </nav>','''            {pageView !== "notifications" && <a className="theme-toggle notification-bell" href={appPageUrl(window.location.href,"notifications")} onClick={event=>{event.preventDefault();navigatePage("notifications");}} aria-label="Open Notifications" title="Notifications"><Bell size={18} aria-hidden="true" /></a>}
            </nav>''',1)
s=s.replace('{pageView === "portfolio" ? <PortfolioPage','{pageView === "notifications" ? <NotificationsPage key={userId}/> : pageView === "portfolio" ? <PortfolioPage',1)
s=s.replace('onSavedPredictions={() => navigatePage("predictions")}','onSavedPredictions={() => navigatePage("predictions")} onNotifications={() => navigatePage("notifications")}');p.write_text(s)
p=r/'frontend/src/ResearchSidebar.tsx';s=p.read_text().replace('{Bookmark,','{Bell, Bookmark,').replace('onSavedPredictions, onSearchStock','onSavedPredictions, onNotifications, onSearchStock').replace('onSavedPredictions: () => void;','onSavedPredictions: () => void; onNotifications: () => void;')
s=s.replace('        </nav>','''          <button className="theme-toggle" type="button" aria-label="Open Notifications" title="Notifications" onClick={()=>{workspace.current?.close();onNotifications();}}><Bell size={18} aria-hidden="true" /></button>
        </nav>''',1);p.write_text(s)
p=r/'dashboard_server.py';s=p.read_text()
get='''        if parsed.path == "/api/notifications":
            try:
                from sp500_ml.notifications import read
                self._send_json(200,read(self.auth_user.token))
            except Exception:
                self._send_json(502,{"error":"Notifications are unavailable. Check the notification database deployment."})
            return
'''
start=s.index('    def do_GET(');i=s.index('        parsed = urlparse(self.path)\n',start)+len('        parsed = urlparse(self.path)\n');s=s[:i]+get+s[i:]
post='''        if parsed.path == "/api/notifications":
            try:
                from sp500_ml.notifications import action
                length=int(self.headers.get("Content-Length","0"))
                if not 0<length<=8192:raise ValueError("Invalid notification request size.")
                body=json.loads(self.rfile.read(length))
                self._send_json(200,action(self.auth_user.token,self.auth_user.user_id,body))
            except ValueError as error:
                self._send_json(400,{"error":str(error)})
            except Exception:
                self._send_json(502,{"error":"Notification request failed. Please try again later."})
            return
'''
start=s.index('    def do_POST(');i=s.index('        parsed = urlparse(self.path)\n',start)+len('        parsed = urlparse(self.path)\n');s=s[:i]+post+s[i:];p.write_text(s)
p=r/'vercel_app.py';s=p.read_text()+'''

@app.get("/api/notifications")
def read_notifications(request: Request):
    from sp500_ml.notifications import read
    try:return read(request.state.auth_user.token)
    except Exception as error:raise HTTPException(status_code=502,detail="Notifications are unavailable. Check the notification database deployment.") from error

@app.post("/api/notifications")
async def notification_action(request: Request):
    from sp500_ml.notifications import action
    try:
        payload=await request.body()
        if not 0<len(payload)<=8192:raise ValueError("Invalid notification request size.")
        import json
        return action(request.state.auth_user.token,request.state.auth_user.user_id,json.loads(payload))
    except ValueError as error:raise HTTPException(status_code=400,detail=str(error)) from error
    except Exception as error:raise HTTPException(status_code=502,detail="Notification request failed. Please try again later.") from error
''';p.write_text(s)
print('Notification schema, atomic settlement event, authenticated routes, navigation and worker connected')
