from pathlib import Path
import json
r=Path("C:/S-P500_AI-main/experiments/corrected_catboost_2026_11_20")
data=json.loads((r/"results.json").read_text(encoding="utf-8"))
baseline=data["baseline"]
controls={"Baseline: corrected pooled CatBoost","Raw pooled CatBoost","Zero return"}
def category(name):
    for prefix in ["Global shrinkage","Bias strength","Stock-median bias","Mean-bias","SPY-regime bias","Stock/SPY-regime bias","Recent ","Weighted-median","Validation-tuned","Affine ","CatBoost direction","Pooled logistic C=0.1","Pooled logistic C=1","Stock logistic"]:
        if name.startswith(prefix):return prefix.strip()
    return "Controls"
def joint(scores):
    return all(m<rm and n>rn for (m,n,k),(rm,rn,rk) in zip(scores,baseline))
def rank(row):return (-sum(n for m,n,k in row[1]),sum(m*k for m,n,k in row[1]))
groups={}
for row in data["records"]:
    if row[0] not in controls:groups.setdefault(category(row[0]),[]).append(row)
pure=[row for row in data["qualified"] if category(row[0]) not in {"CatBoost direction","Pooled logistic C=0.1","Pooled logistic C=1","Stock logistic"}]
pure_best=min(pure,key=rank) if pure else None
best=data["best"]
lines=["# Corrected pooled CatBoost experiment summary","",
f"Tested {data['tested_alternatives']} alternative configurations in {len(groups)} families on identical six-stock rows. Strict qualifiers: {len(data['qualified'])}. A strict qualifier must increase correct directions AND reduce MAE in EACH historical period. Among qualifiers the best has most total correct directions, then lowest sample-weighted MAE.","",
"Earlier: 2024-11-06–2025-08-08, 1116 forecasts, three refits. Later: 2025-11-05–2026-11-05, 1512 forecasts, fixed-fit replay. All dates are repeatedly reused; this is exploratory selection, not fresh validation.","",
"| Family | Alternatives | Strict qualifiers |","|---|---:|---:|"]
for family,rows in groups.items():
    name=family
    if best and category(best[0])==family:name="**"+name+" (overall best)**"
    lines.append(f"| {name} | {len(rows)} | {sum(joint(s) for name,s in rows)} |")
lines+=["","| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |","|---|---:|---:|---:|---:|---:|---:|"]
selected=[("Baseline: corrected pooled CatBoost",baseline)]
if pure_best:selected.append((f"Best regressor-only: {pure_best[0]}",pure_best[1]))
if best and (not pure_best or best[0]!=pure_best[0]):selected.append((f"BEST overall: {best[0]}",best[1]))
for name,s in selected:
    (m,n,k),(lm,ln,lk)=s
    cells=[name,f"{n}/{k}",f"{n/k:.2%}",f"{m:.6f}",f"{ln}/{lk}",f"{ln/lk:.2%}",f"{lm:.6f}"]
    if best and s==best[1]:cells=["**"+x+"**" for x in cells]
    lines.append("| "+" | ".join(cells)+" |")
lines+=["","Best regressor-only candidate: "+str(pure_best),"Best overall candidate: "+str(best),
        "","Classifier-assisted variants are hybrids: they take direction from an added model and magnitude from the corrected CatBoost regressor.",
        "The original trained model and the application's active artifacts were not modified.",
        "All individual results are in ALL_RESULTS.md; data and forecasts are frozen in data_snapshot.joblib and forecast_contexts.joblib."]
report=chr(10).join(lines)+chr(10)
(r/"SUMMARY.md").write_text(report,encoding="utf-8")
(r/"best_by_family.json").write_text(json.dumps({family:min([row for row in rows if joint(row[1])],key=rank) if any(joint(row[1]) for row in rows) else None for family,rows in groups.items()},indent=2),encoding="utf-8")
with Path("C:/S-P500_AI-main/EVALUATION.md").open("a",encoding="utf-8") as out:out.write(chr(10)+chr(10)+report.replace("# Corrected","### Corrected",1))
print(json.dumps({"baseline":baseline,"best":best,"pure_best":pure_best,"families":{family:[len(rows),sum(joint(s) for name,s in rows)] for family,rows in groups.items()}}))
