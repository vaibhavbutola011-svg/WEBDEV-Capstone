@echo off
title Noir Atelier - launcher
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies - first run only, this takes a minute.
  call npm install
  if errorlevel 1 (
    echo.
    echo npm install failed. Nothing else can run until that is fixed.
    pause
    exit /b 1
  )
)

rem The server runs in its own window so it keeps going after this one closes, and so
rem there is exactly one obvious thing to close when you are finished with the store.
start "Noir Atelier dev server" /min cmd /c "npm run dev & echo. & echo The server stopped. Close this window. & pause"

rem Open the store only once it is actually answering. Without this wait the browser
rem appears a second before the server does and shows a connection error that looks
rem exactly like a broken site. The server takes a few seconds because it starts a
rem real database first.
set /a tries=0
:wait
timeout /t 1 /nobreak >nul
curl -s -o nul -w "%%{http_code}" http://127.0.0.1:5178/ 2>nul | find "200" >nul
if not errorlevel 1 goto open
set /a tries+=1
if %tries% LSS 30 goto wait
echo The store did not come up within 30 seconds. Look in the "Noir Atelier dev server"
echo window for the reason, then close it and run this file again.
pause
exit /b 1

:open
start "" http://127.0.0.1:5178
echo The store is open in your browser: http://127.0.0.1:5178
echo Close the "Noir Atelier dev server" window when you are done.
timeout /t 6 /nobreak >nul
exit /b 0
