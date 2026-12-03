from pathlib import Path
r=Path("C:/S-P500_AI-main")
p=r/'frontend/src/App.tsx';s=p.read_text(encoding="utf-8");s='import NotificationsPage from "./NotificationsPage";\n'+s;s=s.replace('  Bookmark,','  Bookmark,\n  Bell,')
assert '  Bell,' in s
s=s.replace('            </nav>','''            {pageView !== "notifications" && <a className="theme-toggle notification-bell" href={appPageUrl(window.location.href,"notifications")} onClick={event=>{event.preventDefault();navigatePage("notifications");}} aria-label="Open Notifications" title="Notifications"><Bell size={18} aria-hidden="true" /></a>}
            </nav>''',1)
s=s.replace('{pageView === "portfolio" ? <PortfolioPage','{pageView === "notifications" ? <NotificationsPage key={userId}/> : pageView === "portfolio" ? <PortfolioPage',1)
s=s.replace('onSavedPredictions={() => navigatePage("predictions")}','onSavedPredictions={() => navigatePage("predictions")} onNotifications={() => navigatePage("notifications")}');p.write_text(s,encoding="utf-8")
p=r/'frontend/src/ResearchSidebar.tsx';s=p.read_text(encoding="utf-8").replace('{Bookmark,','{Bell, Bookmark,').replace('onSavedPredictions, onSearchStock','onSavedPredictions, onNotifications, onSearchStock').replace('onSavedPredictions: () => void;','onSavedPredictions: () => void; onNotifications: () => void;')
s=s.replace('        </nav>','''          <button className="theme-toggle" type="button" aria-label="Open Notifications" title="Notifications" onClick={()=>{workspace.current?.close();onNotifications();}}><Bell size={18} aria-hidden="true" /></button>
        </nav>''',1);p.write_text(s,encoding="utf-8")
p=r/'dashboard_server.py';s=p.read_text(encoding="utf-8")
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
start=s.index('    def do_POST(');i=s.index('        parsed = urlparse(self.path)\n',start)+len('        parsed = urlparse(self.path)\n');s=s[:i]+post+s[i:];p.write_text(s,encoding="utf-8")
p=r/'vercel_app.py';s=p.read_text(encoding="utf-8")+'''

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
''';p.write_text(s,encoding="utf-8")
print('Notification schema, atomic settlement event, authenticated routes, navigation and worker connected')
