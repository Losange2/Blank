@echo off
setlocal
cd /d "%~dp0"

where php.exe >nul 2>&1
if errorlevel 1 (
  echo PHP est introuvable. Installe PHP et ajoute php.exe au PATH.
  pause
  exit /b 1
)

start "Serveur PHP du musee" /min php -S 127.0.0.1:8000 -t "%~dp0"
timeout /t 2 /nobreak >nul
set "PAGE=/"
if /I "%~1"=="whitejan" set "PAGE=/whitejan.html"
start "" "http://127.0.0.1:8000%PAGE%"
