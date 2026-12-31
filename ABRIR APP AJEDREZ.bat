@echo off
set PYW="%~dp0..\.venv\Scripts\pythonw.exe"
set PY="%~dp0..\.venv\Scripts\python.exe"
if exist %PYW% (
  start "" %PYW% "%~dp0campana16e_ajedrez_desktop.py"
) else if exist %PY% (
  start "" /min %PY% "%~dp0campana16e_ajedrez_desktop.py"
) else (
  start "" pythonw "%~dp0campana16e_ajedrez_desktop.py"
)
exit
