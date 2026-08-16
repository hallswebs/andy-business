@echo off
title Preview Website - Halls Landscape
cd /d "%~dp0"

rem Make sure Node is findable even if Windows has not picked up the
rem installer's PATH change yet (happens until the next sign-out).
where npm >nul 2>&1
if errorlevel 1 if exist "%ProgramFiles%\nodejs\npm.cmd" set "PATH=%ProgramFiles%\nodejs;%PATH%"
where npm >nul 2>&1
if errorlevel 1 (
  echo.
  echo  ---------------------------------------------------------
  echo   Could not find Node.js on this computer.
  echo   Tell Claude "npm is not found" and it will reinstall it.
  echo  ---------------------------------------------------------
  echo.
  pause
  exit /b 1
)

echo.
echo  ==========================================================
echo    PREVIEWING YOUR WEBSITE
echo  ==========================================================
echo.
echo  This shows your website on THIS computer only.
echo  Nobody else can see it. Nothing goes live yet.
echo.

if not exist "node_modules\" (
  echo  First time setup. This takes 2-3 minutes. Please wait...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo  ---------------------------------------------------------
    echo   SETUP FAILED. Take a screenshot of this window
    echo   and send it to Matthew.
    echo  ---------------------------------------------------------
    pause
    exit /b 1
  )
  echo.
)

echo  Starting up. Your browser will open in a few seconds...
echo.
echo  ==========================================================
echo    LEAVE THIS BLACK WINDOW OPEN while you work.
echo    Close it when you are finished for the day.
echo  ==========================================================
echo.

start "" /min cmd /c "timeout /t 7 >nul & start http://localhost:3000"

call npm run dev

echo.
echo  Preview stopped.
pause
