const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const monitor = require('./crashMonitor');
const cases = require('./crashCases');

const labels = {false_alarm:'False alarm', missed:'Missed decline', detected:'Detected decline', quiet:'No warning, no target decline'};
const escape = value => String(value ?? 'Unavailable').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = (value, digits=2) => value == null ? 'Unavailable' : Number(value).toFixed(digits);
const pct = value => value == null ? 'Unavailable' : num(value*100)+'%';

function collectReport(date) {
  const study = cases.getStudy();
  // Reuse one loaded study for results, index context and selected-case details.
  const analysis = monitor.analyze(study.prices, readVix());
  const dir = path.join(__dirname, '..', 'crash-data');
  const sourceFile = path.join(dir, 'sources.report');
  let source = {};
  if (fs.existsSync(sourceFile)) {try {source = JSON.parse(fs.readFileSync(sourceFile, 'utf8'));} catch {}}
  const inputs = ['sp500.csv','vix.csv'].map(file => ({file,
    sha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, file))).digest('hex')}));
  return {schemaVersion: 'crash-research-report-v1', generatedAt: new Date().toISOString(),
    scope: 'S&P 500 fixed-rule historical research; not a calibrated crash forecast.',
    indexAsOf: analysis.asOfDate, analysis, cases: cases.overview(study),
    selectedCase: date === undefined ? null : cases.detail(study, date),
    provenance: {fetchedAt: typeof source.fetchedAt === 'string' ? source.fetchedAt : null,
      sp500Source: 'Yahoo Finance public chart endpoint (^GSPC)',
      vixSource: 'Cboe daily VIX history', inputs},
    methodology: {smaSessions:200, returnSessions:21, returnThresholdPct:-5,
      annualizedVolatilitySessions:21, volatilityThresholdPct:25, vixThreshold:25,
      watchActiveSignals:2, elevatedActiveSignals:3, forwardDeclinePct:10, horizonSessions:63,
      episodeDrawdownPct:20, validationStarts:'2010-01-01',
      estimateSmoothing:'(band events + 10 Ã— past base rate) / (band sample count + 10)',
      pastOutcomeRule:'Only outcome windows completed strictly before a forecast date',
      sampling:'At least 63 sessions apart; outcome windows do not overlap'}};
}

function readVix() {
  return monitor.csv(fs.readFileSync(path.join(__dirname, '..', 'crash-data', 'vix.csv'),'utf8'), 'VIX');
}

function table(headers, rows) {
  return `<div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${escape(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function signalTable(signals) {
  return table(['Signal','Value','State'], signals.map(s=>[s.name,s.value==null?'Unavailable':`${num(s.value)} ${s.unit}`,s.active==null?'Unavailable':s.active?'Active':'Inactive']));
}

function pathChart(detail) {
  const rows=detail.rows,W=880,H=270,L=64,R=20,T=28,B=40;
  const lo=Math.min(-10,...rows.map(r=>r.returnPct))-2,hi=Math.max(0,...rows.map(r=>r.returnPct))+2;
  const x=i=>L+i/(rows.length-1)*(W-L-R),y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
  const line=rows.map((r,i)=>`${i?'L':'M'}${x(i).toFixed(2)},${y(r.returnPct).toFixed(2)}`).join(' ');
  const marker=(date,color,size,title)=>{const i=rows.findIndex(r=>r.date===date);return i<0?'':`<circle cx="${x(i)}" cy="${y(rows[i].returnPct)}" r="${size}" fill="${color}"><title>${escape(title)}</title></circle>`;};
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Price return relative to sampled start close">
  <rect x="${x(detail.startIndex)}" y="${T}" width="${W-R-x(detail.startIndex)}" height="${H-T-B}" fill="#e8f1ee"/>
  ${[lo,(lo+hi)/2,hi].map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#d1dce1"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end">${num(v,1)}%</text>`).join('')}
  <line x1="${L}" x2="${W-R}" y1="${y(-10)}" y2="${y(-10)}" stroke="#ad741c" stroke-dasharray="5 4"/><text x="${W-R}" y="${y(-10)-7}" text-anchor="end">âˆ’10% target</text>
  <line x1="${x(detail.startIndex)}" x2="${x(detail.startIndex)}" y1="${T}" y2="${H-B}" stroke="#526978" stroke-dasharray="4 4"/>
  <text x="${x(detail.startIndex)+7}" y="18">Sampled start â†’ outcome window</text>
  <path d="${line}" fill="none" stroke="#087d76" stroke-width="2.5"/>
  ${marker(detail.timeline?.firstElevated?.date,'#b65369',5,'First Elevated in outcome window')}${marker(detail.selected.firstHitDate,'#be811c',4,'First âˆ’10% target close')}
  <text x="${L}" y="${H-12}">${escape(rows[0].date)}</text><text x="${W-R}" y="${H-12}" text-anchor="end">${escape(rows.at(-1).date)}</text></svg>`;
  return `<figure>${svg}<figcaption>Returns relative to sampled start, not drawdown from an all-time peak. Shading: future outcome window. Rose marker: first Elevated on or after the start. Amber marker: first target close. This chart includes future prices for retrospective explanation.</figcaption></figure>`;
}

function timelineChart(detail) {
  const rows=detail.rows.filter(r=>r.relativeSession>=0),colors={Normal:'#087d76',Watch:'#b38924',Elevated:'#b65369',Incomplete:'#7a8792'};
  return `<figure><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 68" role="img" aria-label="Daily condition states, sessions zero through 63">${rows.map((r,i)=>`<rect x="${i*13.5}" y="6" width="12" height="28" fill="${colors[r.band]||colors.Incomplete}"><title>${escape(r.date+' Â· '+r.band)}</title></rect>`).join('')}<text x="0" y="58">Session 0 Â· sampled start</text><text x="864" y="58" text-anchor="end">Session 63 Â· window end</text></svg><figcaption>Green: Normal Â· ochre: Watch Â· rose: Elevated Â· gray: Incomplete.</figcaption></figure>`;
}

function caseSection(detail) {
  if (!detail) return '<section><h2>Selected case</h2><p>No individual case was selected for this export. All sampled checks appear in the appendix.</p></section>';
  const c=detail.selected,t=detail.timeline;
  const lead=t?.leadSessions==null?'Not measurable':t.leadSessions>0?`${t.leadSessions} sessions before target`:t.leadSessions===0?'Same closing session':`${-t.leadSessions} sessions after target`;
  return `<section><h2>Selected case: ${escape(c.date)} Â· ${escape(labels[c.category])}</h2>
  <p>Start band: <strong>${escape(c.band)}</strong>, ${c.score} of 4 signals active. Window ends ${escape(c.through)}. Lowest future return: <strong>${num(c.lowestReturnPct)}%</strong> on ${escape(c.lowestDate)}. Return at session 63: ${num(c.endReturnPct)}%.</p>
  <p>${c.event?`The first target close occurred ${escape(c.firstHitDate)}, ${c.sessionsToHit} trading sessions after the sampled start.`:'No close reached the âˆ’10% target in this window.'} The case label evaluates the sampled-start warning only; it does not classify all later daily conditions.</p>
  <h3>Signals at the sampled start</h3>${signalTable(c.signals)}
  <h3>Price path</h3>${pathChart(detail)}
  <h3>Daily condition timing</h3>${t?`<p>${escape(t.timing)}. First-occurrence lead: <strong>${escape(lead)}</strong>. ${t.firstElevated?.session===0?'Elevated was already active at the sampled start; actual onset may be earlier.':''}</p>
  <p>Most recent Elevated close before the target: ${t.lastElevatedBeforeTarget?`${escape(t.lastElevatedBeforeTarget.date)}, ${t.lastLeadSessions} session${t.lastLeadSessions===1?"":"s"} before`:'not observed or no target'}. First occurrences may clear before the target. Incomplete sessions in this window: ${t.missingSessions}.</p>
  ${timelineChart(detail)}${table(['Date','Session','State','Active signals','Return vs start'],t.transitions.map(r=>[r.date,r.session,r.band+(r.initial?' (initial)':''),r.score==null?'Unavailable':r.score+'/4',num(r.returnPct)+'%']))}`:'<p>Daily timeline unavailable.</p>'}
  <p class="note">Daily signals use data through each historical close. They are retrospective rule states, not a record of notifications delivered then. Same-close signals give no advance warning. Positive lead time in an individual case does not establish forecasting skill or account for false alarms elsewhere.</p></section>`;
}

function renderHtml(report) {
  const a=report.analysis,v=a.validation,c=report.cases.counts;
  const improved=v.brier!=null&&v.baselineBrier!=null&&v.brier<v.baselineBrier;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>S&amp;P 500 crash-pattern research Â· ${escape(report.indexAsOf)}</title>
  <style>body{font-family:Arial,sans-serif;color:#19313e;max-width:1000px;margin:35px auto;padding:0 24px;font-size:14px;line-height:1.6}h1{font-size:30px;line-height:1.2}h2{font-size:22px;border-top:2px solid #d7e5e9;padding-top:20px;margin-top:32px}h3{font-size:17px}strong{color:#0d5e59}.kicker{letter-spacing:2px;font-size:11px;color:#087d76}.note,.conclusion{padding:14px 18px;background:#edf3f5;border-left:4px solid #a87926}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.cards>div{border:1px solid #c7d8df;border-radius:8px;padding:16px}.cards strong{display:block;font-size:22px;margin-top:8px}table{border-collapse:collapse;width:100%;font-size:12px;margin:18px 0}th,td{border-bottom:1px solid #cddde3;text-align:left;padding:9px;vertical-align:top}th{background:#edf3f5}figure{margin:18px 0;break-inside:avoid}svg{display:block;width:100%}svg text{fill:#344c5a;font-family:Arial,sans-serif;font-size:12px}figcaption{font-size:12px;color:#526976}.hash{font-family:monospace;font-size:11px;overflow-wrap:anywhere}a{color:#087d76}footer{margin:35px 0;font-size:12px;color:#526976}.table-wrap{overflow-x:auto}@media(max-width:600px){.cards{grid-template-columns:1fr}}@page{size:A4;margin:16mm}@media print{body{margin:0;padding:0;font-size:10pt;max-width:none}.print-help{display:none}h1{font-size:23pt}h2{font-size:16pt;break-after:avoid}h3{break-after:avoid}.cards>div,.note,.conclusion{break-inside:avoid}table{font-size:8pt}thead{display:table-header-group}tr{break-inside:avoid}.table-wrap{overflow:visible}a{color:inherit}.appendix{break-before:page}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style></head><body>
  <header><p class="kicker">STOCK INTELLIGENCE Â· RECORDED RESEARCH</p><h1>S&amp;P 500 crash-pattern research report</h1><p>Generated ${escape(report.generatedAt)} (UTC). Index history through ${escape(report.indexAsOf)}.</p><p class="print-help">This file works offline. Use your browserâ€™s Print command to print it or choose Save as PDF.</p></header>
  <p class="conclusion">${improved?'This historical comparison has lower Brier error than its base-rate benchmark; it is still an experimental result, not proof of a reliable crash forecast.':'The fixed-rule estimate did not outperform its historical base-rate benchmark. These results do not establish reliable crash prediction.'} Reviewing individual cases does not change that conclusion.</p>
  <section><h2>What was tested</h2><p>Target: a closing level at least 10% below a sampled start close within the next 63 trading sessions. Only Elevated conditions count as a warning in this test. The separate crash catalog describes declines of at least 20% from the highest closing level reached since the dataset began in 1980.</p>
  <p>Four fixed conditions: close below its 200-session average; 21-session return below âˆ’5%; 21-session annualized realized volatility above 25%; VIX at least 25. Two active conditions produce Watch; three or four produce Elevated. These are research rules, not crash probabilities.</p></section>
  <section><h2>Historical validation</h2><p>${v.count} sampled checks, ${escape(v.from)} through ${escape(v.through)}. Outcome windows do not overlap.</p>
  <div class="cards"><div>Target outcomes<strong>${v.events}</strong></div><div>Elevated warnings / false alarms<strong>${v.warnings} / ${v.falseAlarms}</strong></div><div>Precision / event recall<strong>${pct(v.precision)} / ${pct(v.recall)}</strong></div></div>
  ${table(['Classification','Count'],[['Warning and target (detected)',c.detected],['Warning, no target (false alarm)',c.false_alarm],['No warning, target (missed)',c.missed],['Neither warning nor target',c.quiet]])}
  <p>Brier error, lower is better: band estimate <strong>${num(v.brier,6)}</strong>; training-period base rate <strong>${num(v.baselineBrier,6)}</strong>. These probability-error scores evaluate the experimental band estimates, separately from the Elevated-warning classifications.</p>
  <p class="note">A missed event means no Elevated warning at the sampled start, not that no warning ever appeared later. A false alarm means no further 10% decline from that start, not an absence of market stress. These are sampled checks, not counts of daily live alerts or distinct crashes.</p></section>
  ${caseSection(report.selectedCase)}
  <section><h2>Historical drawdown catalog</h2>${table(['Peak','First âˆ’20% close','Trough','Decline','Recovery'],a.episodes.map(e=>[e.peakDate,e.triggerDate,e.troughDate,num(e.drawdown)+'%',e.recoveryDate||'Not recovered']))}<p>Recovery means returning to the episode peak. Dataset boundaries and the running-peak definition mean this is not a catalog of every local correction.</p></section>
  <section><h2>Current context at export</h2><p>Index close ${num(a.indexClose)} on ${escape(a.asOfDate)}. ${a.current.complete&&!a.stale?escape(a.current.band):'Data incomplete or stale'} conditions; ${a.current.score}/4 signals active. ${a.estimate.eligible?'Experimental probability currently available in the app; it is not a calibrated guarantee.':'Crash probability withheld by the existing support, freshness and benchmark checks.'} This section is separate from the selected historical case.</p>${signalTable(a.current.signals)}<p>Historical frequency for this band: ${pct(a.estimate.raw)}, ${a.estimate.events}/${a.estimate.count} sampled windows. This past frequency is not a current forecast.</p></section>
  <section><h2>Method, sources and limitations</h2><ul><li>Daily signals use closing data through their as-of date. VIX history begins in 1990 and must match that date; missing VIX remains unavailable.</li><li>Validation begins in 2010. Forecast dates are sampled at least 63 sessions apart; estimates use only outcome windows completed strictly before each forecast date.</li><li>Band estimates are smoothed using ten pseudo-observations at the past base rate. The benchmark is the corresponding past base rate. No stock neural model is trained by this module.</li><li>S&amp;P 500 price history comes from Yahoo Financeâ€™s public chart endpoint (^GSPC), an unofficial endpoint with no availability guarantee. VIX uses <a href="https://www.cboe.com/tradable_products/vix/vix_historical_data/">Cboe historical data</a>. VIX represents expected volatility, not a crash probability.</li><li>Historical prices may be revised; these inputs are not point-in-time archives. Index price levels exclude dividends. Current UTC-date prices are excluded from downloads to avoid unfinished daily observations.</li><li>Non-overlapping windows may still lie within the same broad market episode. The study uses one index, fixed heuristics and a small number of target outcomes. No causation, statistical significance, or calibrated forecast is claimed.</li><li>Case inspection makes these periods development data for later tuning. Proposed improvements require a separately reserved evaluation period. Alert delivery requires the backend to remain running; historical states are not actual notification logs.</li></ul>
  <p>Last source fetch recorded: ${escape(report.provenance.fetchedAt||'Unavailable')}. Results were recalculated from local inputs for this export; source freshness and historical availability are separate concerns.</p>
  ${report.provenance.inputs.map(i=>`<p class="hash">${escape(i.file)} Â· SHA-256 ${escape(i.sha256)}</p>`).join('')}</section>
  <section class="appendix"><h2>Appendix: all sampled checks</h2>${table(['Start','Classification','Band','First target close','Lowest future return','Window end'],report.cases.cases.map(c=>[c.date,labels[c.category],c.band,c.firstHitDate||'Not reached',num(c.lowestReturnPct)+'%',c.through]))}</section>
  <footer>Report schema ${escape(report.schemaVersion)}. This export is a snapshot; later app updates do not change this downloaded file. JSON export includes numeric results, methodology, input hashes and selected-case daily rows.</footer></body></html>`;
}
module.exports = {collectReport, renderHtml, escape};

