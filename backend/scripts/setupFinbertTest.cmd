@echo off
cd /d "%~dp0.."
py -3 -m venv .finbert-test-venv
if errorlevel 1 exit /b 1
.finbert-test-venv\Scripts\python.exe -m pip install -r scripts\finbert-test-requirements.txt
if errorlevel 1 exit /b 1
.finbert-test-venv\Scripts\python.exe -m pip freeze > .finbert-test-venv\installed-versions.txt
