"""Isolated UI scenarios: all delivery and market-data endpoints are fixtures."""
from pathlib import Path
import json
import time


def state():
    return {"mode": "manual", "job": {"status": "idle"}, "email": "qa@example.com", "verified": False, "enabled": False, "read": False}


def analysis(shares=10):
    stocks=[("AAPL","Apple Inc.",220,200,"Information Technology"),("JNJ","Johnson & Johnson",270,240,"Health Care"),("PG","Procter & Gamble",145,130,"Consumer Staples"),("KO","Coca-Cola Company (The)",95,90,"Consumer Staples"),("JPM","JPMorgan Chase",340,334,"Financials"),("MSFT","Microsoft",555,535,"Information Technology"),("VZ","Verizon",43,40,"Communication Services"),("XOM","ExxonMobil",180,110,"Energy")]
    holdings=[];histories=[]
    for symbol,company,price,average,sector in stocks:
        quantity=shares if symbol=="AAPL" else 10
        value=quantity*price;cost=quantity*average
        holdings.append({"symbol":symbol,"company":company,"sector":sector,"shares":quantity,"avgPrice":average,"currentPrice":price,"currentValue":value,"profitLoss":value-cost,"returnPct":(price/average-1)*100,"weightPct":0})
        histories.append({"symbol":symbol,"company":company,"purchaseDate":"2026-11-18","partial":False,"points":[{"date":"2026-11-18","close":price*.95},{"date":"2026-11-19","close":price*.98},{"date":"2026-11-20","close":price}]})
    total=sum(row["currentValue"] for row in holdings);cost=sum(float(row["shares"])*row["avgPrice"] for row in holdings)
    for row in holdings:row["weightPct"]=row["currentValue"]/total*100
    return {"priceDate":"2026-11-20","holdings":holdings,"summary":{"holdingsCount":len(holdings),"totalValue":total,"totalCost":cost,"profitLoss":total-cost,"returnPct":(total/cost-1)*100,"effectiveHoldings":1/sum((row["currentValue"]/total)**2 for row in holdings)},"findings":[],"note":"Isolated fixture; no trades placed.","priceHistory":histories}



def get(path, s, rows):
    if path == "/api/data-update/settings": return {"mode": s["mode"]}
    if path == "/api/data-update": return s["job"]
    if path == "/api/data-status": return {"allCurrent": True, "checkedAt": "2026-11-27T00:00:00Z", "sources": [{"name": "Historical prices", "state": "current", "detail": "Fixture prices current"}], "note": "Fixture"}
    if path == "/api/notifications": return {"preferences": {"channel": "email", "email": s["email"], "emailVerifiedAt": 1 if s["verified"] else None, "enabled": s["enabled"]}, "providers": {"email": True}, "items": [{"_id": "notice-1", "title": "AAPL result available", "body": "Your saved forecast has an actual result.", "createdAt": 1795737600000, "readAt": 1 if s["read"] else None}]}
    if path.startswith("/api/predictions/summary"): return {"wins": 1, "losses": 0, "pending": 1, "unknown": 0, "total": 2}
    if path.startswith("/api/predictions/result"):
        from urllib.parse import parse_qs,urlparse
        selected=parse_qs(urlparse(path).query).get("id",[""])[0]
        return {"prediction": next((row for row in rows if row["_id"]==selected), None)}
    return None


def post(path, body, s):
    if path == "/api/analysis-team":
        from sp500_ml.analysis_team import combine_reports, _review_reports
        from tests.test_analysis_team import report
        rows = [report("technical", .8, summary="Price is above its moving average in this test example."),
                report("fundamental", -.5, summary="Reported margins weakened in this test example."),
                report("sentiment", .4, summary="The sampled filing has positive wording in this test example.")]
        verdict = combine_reports(rows)
        return {"ticker": body["ticker"], "as_of": "2026-11-20T21:00:00Z", "cached": False,
                "agents": rows, "warnings": ["Isolated test data, not live research."],
                "verdict": verdict, "review": _review_reports(rows, verdict)}
    if path == "/api/moves/reasoning":
        return {"ticker":body["ticker"],"kind":body["kind"],"date":body["date"],"asOf":body["date"],"sector":None,"sectorETF":None,"eventMove":.1,"overview":[],"period":{"from":body["date"],"through":body["date"],"stockReturn":None,"marketReturn":None,"sectorReturn":None,"marketExcess":None,"sectorExcess":None},"recovered":None,"phases":[],"warnings":[],"limits":["Isolated fixture"],"method":"fixture"}
    if path == "/api/data-update":
        action=body.get("action")
        if action=="mode": s["mode"]=body["mode"];return {"mode":s["mode"]}
        status={"pause":"paused", "resume":"running", "stop":"stopped"}.get(action,"running")
        s["job"]={"status":status,"ticker":"ALL","source":"all","total":3,"completed":1,"etaSeconds":30,"message":"Fixture update"}
        return s["job"]
    if path == "/api/notifications":
        action=body.get("action")
        if action=="challenge": s["email"]=body["destination"].strip()
        if action=="verify": s["verified"]=True
        if action=="preferences": s["enabled"]=body["enabled"]
        if action=="read": s["read"]=True
        return {"ok":True}
    if path=="/api/portfolio/analyze": return analysis()
    if path=="/api/portfolio/simulate":
        return {"before":analysis(),"after":analysis(11),"trades":[{"action":"BUY","symbol":"AAPL","shares":1,"price":220,"priceDate":"2026-11-20","tradeValue":220,"cashFlow":-220,"realizedProfitLoss":None}],"summary":{"tradeCount":1,"totalBuyValue":220,"totalSellValue":0,"netCashFlow":-220,"realizedProfitLoss":0},"note":"Fixture simulation; holdings unchanged."}
    if path=="/api/portfolio/import":return {"holdings":[{"symbol":"AAPL","shares":10,"avgPrice":200}],"rejected":[],"importedRows":1}
    return None


def run(evaluate, wait_for, call, root):
    def click(text):
        evaluate("Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()==="+json.dumps(text)+").click()")
    def set_value(selector,value):
        evaluate("(()=>{const input=document.querySelector("+json.dumps(selector)+");Object.getOwnPropertyDescriptor(input.tagName==='SELECT'?HTMLSelectElement.prototype:HTMLInputElement.prototype,'value').set.call(input,"+json.dumps(value)+");input.dispatchEvent(new Event(input.tagName==='SELECT'?'change':'input',{bubbles:true}));})()")
    def layout():
        for width in (1280,375):
            call("Emulation.setDeviceMetricsOverride",{"width":width,"height":900,"deviceScaleFactor":1,"mobile":width<600})
            assert evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "Page overflows at "+str(width)
            original="dark" if evaluate("document.querySelector('.header-icon-nav button[aria-label=\"Dark mode\"]').getAttribute('aria-pressed') === 'true'") else "light"
            evaluate("document.querySelector('.header-icon-nav button[aria-label=\"Dark mode\"]').click()")
            wait_for("document.documentElement.dataset.theme !== "+json.dumps(original),"Theme changes")
            assert evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "Other theme overflows at "+str(width)
            evaluate("document.querySelector('.header-icon-nav button[aria-label=\"Dark mode\"]').click()")
            wait_for("document.documentElement.dataset.theme === "+json.dumps(original),"Theme restored")
        call("Emulation.setDeviceMetricsOverride",{"width":1280,"height":900,"deviceScaleFactor":1,"mobile":False})

    def screenshot(name):
        import base64
        folder = root / "presentation" / "screenshots"
        folder.mkdir(parents=True, exist_ok=True)
        (folder / (name + ".png")).write_bytes(base64.b64decode(call("Page.captureScreenshot", {"captureBeyondViewport": False})["data"]))

    # Current model/period controls must refresh displayed and saved forecasts.
    for model in ("peer_confirmed_ridge","self_learning_catboost","ridge"):
        set_value('#stock-model',model)
        wait_for("document.querySelector('.save-confirmation-success') !== null",model+" forecast saved")
        assert evaluate("document.querySelector('#stock-model').value==="+json.dumps(model))
    for period in ('open_to_close_15d','open_to_close_21d','open_to_close_63d','open_to_close_126d','open_to_close_252d'):
        set_value('#stock-period',period)
        wait_for("document.querySelector('.save-confirmation-success') !== null",period+" saved")
        assert evaluate("document.querySelector('.result-label').innerText.includes("+json.dumps(period.split('_')[-1][:-1])+"+'-SESSION')")
    for label in ('1D','5D','1M','6M','YTD','1Y','5Y','Max'):
        evaluate("Array.from(document.querySelectorAll('.history-range-options button')).find(b=>b.textContent==="+json.dumps(label)+").click()")
        wait_for("document.querySelector('.history-range-return strong') !== null",label+" history range")
    click('Custom')
    set_value('.history-custom-dates input', '2030-01-01')
    wait_for("!!document.querySelector('.history-range-error')","Invalid date range explained")
    click('Max')
    layout()

    evaluate("window.scrollTo(0,0)")
    screenshot("01-forecast-test-data")
    assert evaluate("document.characterSet === 'UTF-8'")
    evaluate("document.querySelector('#stock-tab-risk').click()")
    wait_for("!!document.querySelector('.risk-panel')", "Historical risk screenshot")
    evaluate("document.querySelector('.risk-panel').scrollIntoView()")
    screenshot("08-historical-risk-test-data")
    evaluate("document.querySelector('#stock-tab-forecast').click()")
    evaluate("document.querySelector('#stock-tab-team').click()")
    wait_for("!!document.querySelector('.team-explainer')", "Disagreement explainer")
    assert evaluate("document.querySelector('.team-explainer').innerText.includes('Why the specialists disagree')")
    evaluate("document.querySelector('.team-explainer button').click()")
    wait_for("!!document.querySelector('.team-comparison-popup:popover-open')", "Specialist comparison diagram")
    assert evaluate("document.querySelector('.team-comparison-popup svg').textContent.includes('Fundamental: Negative')")
    evaluate("document.querySelector('.team-comparison-popup').hidePopover()")
    assert evaluate("document.querySelector('.team-verdict h3').innerText==='Neutral'")
    evaluate("document.querySelector('.team-verdict').scrollIntoView()")
    screenshot("02-disagreement-test-data")
    layout()
    evaluate("document.querySelector('#stock-tab-forecast').click()")
    print("PASS: disagreement explainer, unchanged Neutral verdict and responsive layout",flush=True)
    print("PASS: all model selections, forecast periods and date filters",flush=True)
    evaluate("document.querySelector('[aria-label=\"Open Saved Predictions\"]').click()")
    wait_for("document.querySelectorAll('.saved-prediction-card').length>0","Saved prediction page")
    other_height=evaluate("document.querySelectorAll('.saved-prediction-card')[1]?.getBoundingClientRect().height ?? null")
    evaluate("document.querySelector('.check-prediction-result').click()")
    wait_for("!!document.querySelector('.saved-result')","Individual result check")
    if other_height is not None:
        assert abs(evaluate("document.querySelectorAll('.saved-prediction-card')[1].getBoundingClientRect().height")-other_height)<1,"Checking one result stretches its neighbour"
    assert evaluate("!document.querySelector('.header-icon-nav [aria-label=\"Open Saved Predictions\"]')")
    layout()

    screenshot("03-saved-results-test-data")
    print("PASS: saved predictions and individual results",flush=True)
    evaluate("document.querySelector('[aria-label=\"Open Notifications\"]').click()")
    wait_for("!!document.querySelector('.notification-item')","Notification inbox")
    assert evaluate("!document.querySelector('.header-icon-nav [aria-label=\"Open Notifications\"]')")
    click('Mark read')
    wait_for("!document.querySelector('.notification-item.unread')","Mark notification read")
    set_value('.notification-contact input[type=email]','qa@example.com')
    click('Send verification code')
    wait_for("!!document.querySelector('.notification-success')","Verification fixture request")
    set_value('input[autocomplete=one-time-code]','123456')
    click('Verify contact')
    wait_for("document.querySelector('.notification-contact button').textContent==='Verified'","Verified contact")
    evaluate("document.querySelector('.notification-optin input').click()")
    click('Save preferences')
    wait_for("document.querySelector('.notification-success')?.textContent==='Result alerts enabled.'","Email preference save")
    layout()

    screenshot("04-notifications-test-data")
    print("PASS: notification read, verification and preference controls",flush=True)
    evaluate("document.querySelector('.data-status-trigger').click()")
    wait_for("!!document.querySelector('.data-status-panel:popover-open')","Data status panel")
    set_value('.data-update-controls label select','automatic')
    wait_for("document.querySelector('.data-update-actions')?.innerText.includes('Pause')","Automatic update start")
    click('Pause');wait_for("document.querySelector('.data-update-actions')?.innerText.includes('Resume')","Pause update")
    click('Resume');wait_for("document.querySelector('.data-update-actions')?.innerText.includes('Pause')","Resume update")
    click('Stop');wait_for("document.querySelector('.data-status-panel').innerText.includes('ALL: stopped')","Stop update")
    screenshot("05-data-status-test-data")
    set_value('.data-update-controls label select','manual')
    evaluate("document.querySelector('.data-status-panel').hidePopover()")

    print("PASS: update mode and pause/resume/stop",flush=True)
    evaluate("document.querySelector('[aria-label=\"Open Portfolio\"]').click()")
    wait_for("!!document.querySelector('.portfolio-holding-row')","Portfolio editor")
    click('Analyze Portfolio')
    wait_for("!!document.querySelector('.portfolio-results')","Portfolio analysis")
    evaluate("document.querySelector('.position-bubbles g[role=button]').dispatchEvent(new PointerEvent('pointerover',{bubbles:true}));document.querySelector('.position-bubbles g[role=button]').dispatchEvent(new PointerEvent('pointerenter',{bubbles:false}))")
    wait_for("document.querySelector('.position-bubbles text[dominant-baseline=central]')?.textContent.includes('10.00%')","Bubble return label")
    evaluate("document.querySelector('.portfolio-price-history g[aria-label=\"AAPL · Apple Inc.\"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
    wait_for("document.querySelector('.portfolio-price-history g[aria-label=\"AAPL · Apple Inc.\"]').getAttribute('aria-pressed')==='true'","Select stock by line label")
    evaluate("document.querySelector('.portfolio-price-history > svg').dispatchEvent(new PointerEvent('pointerout',{bubbles:true,relatedTarget:document.body}))")
    wait_for("document.querySelector('.portfolio-price-history g[aria-label=\"AAPL · Apple Inc.\"]').getAttribute('aria-pressed')==='false'","Leave chart clears selection")
    layout()
    evaluate("document.querySelector('.portfolio-results').scrollIntoView()")
    screenshot("06-portfolio-test-data")
    evaluate("document.querySelector('.position-bubbles').closest('.portfolio-chart-card').scrollIntoView()")
    screenshot("09-portfolio-bubbles-test-data")
    downloads=root/'tmp'/'qa-downloads';downloads.mkdir(parents=True,exist_ok=True)
    for filename in ('portfolio-analysis-2026-11-20.pdf','what-if-simulation-2026-11-20.pdf'):
        (downloads/filename).unlink(missing_ok=True)
    print('PASS: portfolio analysis, bubble labels and line selection; testing PDF export',flush=True)
    call('Browser.setDownloadBehavior',{'behavior':'allow','downloadPath':str(downloads)})
    click('Download analysis PDF')
    pdf=downloads/'portfolio-analysis-2026-11-20.pdf'
    deadline=time.monotonic()+45
    while not pdf.exists() or pdf.stat().st_size < 1000 or list(downloads.glob("*.crdownload")):
        if time.monotonic()>deadline:raise AssertionError('PDF download failed: '+str(evaluate("document.body.innerText")))
        time.sleep(.2)
    time.sleep(.5)
    click('Simulate Trade')
    wait_for("!!document.querySelector('#portfolio-simulation-error')","Empty trade rejected")
    evaluate("document.querySelector('[aria-label=\"Trade 1 portfolio stock\"]').click()")
    wait_for("!!document.querySelector('.portfolio-select-menu')","Trade stock dropdown")
    evaluate("Array.from(document.querySelectorAll('.portfolio-select-menu [role=option]')).find(o=>o.textContent.includes('AAPL')).click()")
    click('Simulate Trade')
    wait_for("!!document.querySelector('.portfolio-simulation-results')","What-if simulation")
    layout()
    evaluate("document.querySelector('.portfolio-simulation-results').scrollIntoView()")
    screenshot("07-simulation-test-data")
    click('Download simulation PDF')
    pdf=downloads/'what-if-simulation-2026-11-20.pdf'
    deadline=time.monotonic()+45
    while not pdf.exists() or pdf.stat().st_size < 1000 or list(downloads.glob("*.crdownload")):
        if time.monotonic()>deadline:raise AssertionError('Simulation PDF download failed')
        time.sleep(.2)
    time.sleep(.5)
    print('PASS: all forecast models/periods, chart ranges, saved results, notifications, update mode/pause/resume/stop, portfolio charts, simulation and both PDF downloads; desktop/mobile layouts.')
