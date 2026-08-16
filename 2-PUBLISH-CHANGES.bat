@echo off
title Publish Changes - Halls Landscape
cd /d "%~dp0"

echo.
echo  ==========================================================
echo    PUBLISHING YOUR CHANGES TO THE LIVE WEBSITE
echo  ==========================================================
echo.

git add -A
git diff --cached --quiet
if not errorlevel 1 (
  echo  Nothing has changed since last time.
  echo  There is nothing to publish.
  echo.
  pause
  exit /b 0
)

echo  You changed these files:
echo.
git diff --cached --name-only
echo.
echo  ----------------------------------------------------------
echo   In a few words, what did you change?
echo   Example: Added new driveway photos
echo  ----------------------------------------------------------
set "msg="
set /p "msg=Your answer: "
if "%msg%"=="" set "msg=Website update"

echo.
git commit -m "%msg%"
if errorlevel 1 (
  echo.
  echo  Could not save your changes. Screenshot this and send to Matthew.
  pause
  exit /b 1
)

echo.
echo  Sending to the internet...
echo  ^(If a GitHub sign-in window pops up, sign in and carry on.^)
echo.
git push
if errorlevel 1 (
  echo.
  echo  ---------------------------------------------------------
  echo   COULD NOT PUBLISH. Your work is saved safely on this
  echo   computer - nothing is lost. Screenshot this window
  echo   and send it to Matthew.
  echo  ---------------------------------------------------------
  pause
  exit /b 1
)

echo.
echo  ==========================================================
echo    DONE! Your changes are live in about 1-2 minutes.
echo    Check: https://hallslandscape.co.uk
echo  ==========================================================
echo.
pause
