@echo off
echo ===================================
echo Uploading project to GitHub
echo Repository: https://github.com/Johnnyparadisein/ALTBFF
echo ===================================
echo.

REM Check if git is available
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed or not in PATH
    echo Please install Git from https://git-scm.com/download/win
    echo Or use the manual upload instructions in README-GITHUB-UPLOAD.md
    pause
    exit /b 1
)

echo Initializing Git repository...
git init

echo.
echo Adding GitHub remote...
git remote add origin https://github.com/Johnnyparadisein/ALTBFF.git

echo.
echo Adding all files...
git add .

echo.
echo Creating initial commit...
git commit -m "Initial commit - ALTA x Buff Labs offer page"

echo.
echo Setting main branch...
git branch -M main

echo.
echo Pushing to GitHub...
echo You may need to enter your GitHub credentials...
git push -u origin main

echo.
echo ===================================
echo Upload complete!
echo View your repository at: https://github.com/Johnnyparadisein/ALTBFF
echo ===================================
pause
