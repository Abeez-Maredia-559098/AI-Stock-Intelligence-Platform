function buildTimeline(rows, firstHitDate) {
  const window = rows.filter(r => r.relativeSession >= 0);
  const point = r => r ? {date: r.date, session: r.relativeSession, band: r.band, returnPct: r.returnPct} : null;
  const firstStress = window.find(r => r.complete && ['Watch', 'Elevated'].includes(r.band));
  const firstElevated = window.find(r => r.complete && r.band === 'Elevated');
  const firstLowerClose = window.find(r => r.relativeSession > 0 && r.returnPct < 0);
  const target = window.find(r => r.date === firstHitDate);
  const lastElevatedBeforeTarget = target ? window.filter(r => r.complete && r.band === 'Elevated' && r.relativeSession < target.relativeSession).at(-1) : null;
  const transitions = window.filter((r, i) => !i || r.band !== window[i - 1].band).map((r, i) => ({
    ...point(r), score: r.score, initial: i === 0
  }));
  let timing = 'No Elevated condition observed in the outcome window';
  if (firstElevated) {
    if (!target) timing = 'Elevated conditions occurred; no âˆ’10% target close followed within this window';
    else if (firstElevated.relativeSession < target.relativeSession) {
      timing = firstLowerClose && firstElevated.relativeSession >= firstLowerClose.relativeSession
        ? 'Elevated before the target, after the first close below the sampled start'
        : 'Elevated before both the first lower close and the target';
    } else if (firstElevated.relativeSession === target.relativeSession) timing = 'Elevated on the same close as the target';
    else timing = 'Elevated only after the target close';
  }
  const missingSessions = window.filter(r => !r.complete).length;
  return {firstStress: point(firstStress), firstElevated: point(firstElevated),
    firstLowerClose: point(firstLowerClose), target: point(target),
    lastElevatedBeforeTarget: point(lastElevatedBeforeTarget),
    lastLeadSessions: target && lastElevatedBeforeTarget ? target.relativeSession - lastElevatedBeforeTarget.relativeSession : null,
    leadSessions: target && firstElevated ? target.relativeSession - firstElevated.relativeSession : null,
    timing, missingSessions, transitions};
}
module.exports = {buildTimeline};
