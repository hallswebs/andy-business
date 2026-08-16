@echo off
title Sign in to GitHub
cd /d "%~dp0"
set "GH=%LOCALAPPDATA%\gh-cli\bin\gh.exe"

echo.
echo  ==========================================================
echo    SIGN IN TO GITHUB
echo  ==========================================================
echo.
echo  You only need to do this ONCE on this laptop.
echo.
echo  What is about to happen:
echo.
echo    1. A short code appears below, like  ABCD-1234
echo    2. Press Enter and your browser opens
echo    3. Type the code in, sign in as  hallswebs
echo    4. Click Authorise
echo.
echo  Then come back to this window - it does the rest itself.
echo.
echo  ==========================================================
echo.
pause

"%GH%" auth login --hostname github.com --git-protocol https --web
if errorlevel 1 goto failed

echo.
echo  Connecting Git to your GitHub account...
"%GH%" auth setup-git
if errorlevel 1 goto failed

echo.
echo  Publishing your changes...
git push origin main
if errorlevel 1 goto failed

echo.
echo  ==========================================================
echo    ALL DONE - you are signed in and your changes are live.
echo    You will never have to do this again.
echo    From now on just use  2-PUBLISH-CHANGES.bat
echo.
echo    You can close this window.
echo  ==========================================================
echo.
pause
exit /b 0

:failed
echo.
echo  ==========================================================
echo    THAT DID NOT WORK.
echo    Take a photo or screenshot of this whole window
echo    and paste it to Claude - it will sort it out.
echo  ==========================================================
echo.
pause
exit /b 1
