from pathlib import Path
import numpy as np
from itertools import product,combinations
import csv,json
root=Path("C:/S-P500_AI-main/experiments/confirmation_cutoff_2026_11_20_continuation")
data=np.load(root/"matched_contexts.npz")
keys=["base","group","hot","opposite","aligned","ridge","prob","actual"]
base,groups,hot,opposite,aligned,ref,prob,actual=[np.concatenate([data[f"block{i}_{key}"] for i in range(4)]) for key in keys]
support=np.where(ref<0,prob,1-prob)
cells=list(product(range(3),[False,True],[-1,1]))
masks=[(groups==g)&(hot==h)&(opposite==d) for g,h,d in cells]
def score(flipped,scale):
    pred=np.where(flipped,-ref*scale,ref)
    return tuple((float(100*np.abs(p-y).mean()),int((np.sign(p)==np.sign(y)).sum()),len(y))
                 for p,y in [(pred[:1116],actual[:1116]),(pred[1116:],actual[1116:])])
baseline=score((ref!=0)&(support>=.55)&(aligned>base),6)
assert tuple((round(m,6),n,k) for m,n,k in baseline)==((1.134446,629,1116),(1.090232,825,1512))
def qualifies(s):return all(m<rm and n>rn for (m,n,k),(rm,rn,rk) in zip(s,baseline))
configs=[]
deltas=[-.05,-.025,.025,.05]
for i in range(12):
    for d in deltas:configs.append((f"Cell {i} {d:+g}",[(i,d)]))
for i,j in combinations(range(12),2):
    for di,dj in product(deltas,repeat=2):configs.append((f"Cells {i} {di:+g}, {j} {dj:+g}",[(i,di),(j,dj)]))
thresholds=[(f"{l:g}/{m:g}/{h:g}",(ref!=0)&(support>=np.choose(groups,[l,m,h]))) for l,m,h in product([.54,.55,.56],repeat=3)]
results=[]
for name,changes in configs:
    limit=base.copy()
    for i,d in changes:limit+=masks[i]*d
    confirmation=aligned>limit
    for label,eligible in thresholds:
        flipped=eligible&confirmation
        for scale in [4.,6.,8.]:
            results.append((f"{name}; confidence {label}; {scale:g}x",score(flipped,scale)))
qualified=[(n,s) for n,s in results if qualifies(s)]
best=min(qualified,key=lambda r:(-sum(n for m,n,k in r[1]),sum(m*k for m,n,k in r[1]))) if qualified else None
with (root/"COMBINED_RESULTS.csv").open("w",newline="",encoding="utf-8-sig") as out:
    w=csv.writer(out)
    w.writerow(["Candidate","Earlier correct","Earlier n","Earlier accuracy","Earlier MAE pp","Later correct","Later n","Later accuracy","Later MAE pp","Strict qualifier","BEST"])
    for name,s in [("Baseline",baseline)]+results:
        (m,n,k),(lm,ln,lk)=s
        w.writerow([name,n,k,n/k,m,ln,lk,ln/lk,lm,qualifies(s),bool(best and name==best[0])])
(root/"combined_summary.json").write_text(json.dumps({"tested":len(results),"qualifier_count":len(qualified),"best":best,"qualified":qualified},indent=2),encoding="utf-8")
lines=["","### Repeated continuation: combined cutoff and confidence adjustments","",
f"Tested {len(results)} combinations: one or two of 12 cell cutoffs shifted by -0.05, -0.025, +0.025 or +0.05; classifier confidence low/middle/high independently 54%, 55% or 56%; reversed magnitude 4x, 6x or 8x. Strict qualifiers: {len(qualified)}. Full results: experiments/confirmation_cutoff_2026_11_20_continuation/COMBINED_RESULTS.csv. BEST column marks the winning row. Same dates, baseline and selection rule as previous batch. Exploratory reused historical data.","",
"| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |","|---|---:|---:|---:|---:|---:|---:|"]
for name,s in [("Baseline",baseline)]+qualified:
    (m,n,k),(lm,ln,lk)=s
    row=[name,f"{n}/{k}",f"{n/k:.2%}",f"{m:.6f}",f"{ln}/{lk}",f"{ln/lk:.2%}",f"{lm:.6f}"]
    if best and name==best[0]:row=["**"+x+"**" for x in row]
    lines.append("| "+" | ".join(row)+" |")
report=chr(10).join(lines)+chr(10)
(root/"COMBINED_SUMMARY.md").write_text(report,encoding="utf-8")
with Path("C:/S-P500_AI-main/EVALUATION.md").open("a",encoding="utf-8") as out:out.write(report)
print(json.dumps({"tested":len(results),"qualifier_count":len(qualified),"best":best}),flush=True)
