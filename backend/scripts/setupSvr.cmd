@echo off
setlocal
cd /d "%~dp0.."
if not exist scripts\svr-requirements.txt (
  echo Missing scripts\svr-requirements.txt. Restore the SVR setup files first.
  exit /b 1
)
python -m venv .svr-venv
if errorlevel 1 exit /b 1
".svr-venv\Scripts\python.exe" -m pip install -r "scripts\svr-requirements.txt"
if errorlevel 1 exit /b 1
echo SVR Python environment is ready. Restart the backend and start the trial in Backtesting.

