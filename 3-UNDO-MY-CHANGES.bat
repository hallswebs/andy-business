@echo off
title Undo Changes - Halls Landscape
cd /d "%~dp0"

echo.
echo  ==========================================================
echo    UNDO EVERYTHING SINCE YOUR LAST PUBLISH
echo  ==========================================================
echo.
echo  Use this if you have broken something and want to go
echo  back to how the website was when you last published.
echo.
echo  WARNING: any work you have not published will be thrown
echo  away. This CANNOT be undone.
echo.

git status --short
echo.

set "confirm="
set /p "confirm=Type  YES  and press Enter to undo (or just press Enter to cancel): "
if /i not "%confirm%"=="YES" (
  echo.
  echo  Cancelled. Nothing was changed.
  pause
  exit /b 0
)

git reset --hard
git clean -fd

echo.
echo  Done. You are back to your last published version.
echo.
pause
