# Professor presentation notebook

Open `Stock_Intelligence_Professor_Walkthrough.ipynb` at https://colab.research.google.com using **File → Upload notebook**. Use a CPU runtime and **Runtime → Run all**. The notebook includes its screenshots, so no separate image upload is needed. First setup installs missing teaching dependencies and needs internet; the Windows application is demonstrated separately.

The teaching cells now use a beginner-friendly style: descriptive names, numbered comments, normal loops and conditions, and small calculations. Detailed formulas and original production functions are in expandable reference sections. The app code itself is unchanged.

Contents: whole-project architecture and feature/code map, current model formulas, beginner examples, exact selected production functions, portfolio/risk calculations, nine labelled screenshots, a 20-minute presentation route, live test instructions and questions to rehearse.

The screenshots use the actual interface with isolated test fixtures, including mock sign-in and email responses. Teaching performance is synthetic and must not be presented as real market accuracy. Local notebook execution does not verify execution in Google's hosted Colab environment. Run it there before the presentation.

Friday's date is December 4, 2026. The app itself still needs its configured Clerk/Convex services and any provider settings. Never upload the full project with `.env.local`, credentials, user data or trained artifacts to a public notebook. The notebook contains selected first-party source snapshots, not your secrets or entire repository.

## Refresh the presentation after future code changes

From the project root:

```powershell
# Re-capture the real UI with isolated fixtures (also tests controls/layout/exports)
.\.venv\Scripts\python.exe -B -c "import runpy,sys; sys.argv=['tests/risk_browser_smoke.py','--tabs']; runpy.run_path('tests/risk_browser_smoke.py',run_name='__main__')"
# Rebuild source snapshots and embedded screenshots, then execute example cells
.\.venv\Scripts\python.exe presentation/build_notebook.py
.\.venv\Scripts\python.exe -B presentation/check_notebook.py
```

`NOTEBOOK_CHECKS.json` records individual cell outcomes and package versions. Regenerating resets calculated outputs; checking fills them back in. The checker needs the existing project environment; it does not require Jupyter. Screenshots can be viewed separately in `screenshots/`.

## Verification for this delivery

- 106 focused Python tests passed across specialists, consensus/explainer, peer rules, feedback gates, portfolio and investment risk.
- 103 frontend/storage helper tests passed.
- Frontend lint and production build passed; the existing large-bundle advisory remains.
- Isolated browser checks passed, including the new explainer, unchanged Neutral verdict, desktop/mobile layouts, controls and both PDF downloads.
- All notebook code cells were executed locally; see the generated check report for the current count and versions.
- Real sign-in, live providers, real email delivery and a novice-user study were not performed by these fixture tests.
