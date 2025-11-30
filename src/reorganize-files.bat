@echo off
REM ScholarTrack India - File Reorganization Script (Windows)
REM This script moves all files to the correct /src directory structure

echo ======================================================
echo ScholarTrack India - File Reorganization Script
echo ======================================================
echo.

REM Create src directory if it doesn't exist
echo Creating /src directory...
if not exist "src" mkdir src

REM Move App.tsx if it exists in root
if exist "App.tsx" (
    echo Moving App.tsx to /src...
    move App.tsx src\
) else (
    echo App.tsx already in /src or not found
)

REM Move folders to src
echo.
echo Moving folders to /src...

if exist "components" (
    echo Moving /components to /src/components...
    move components src\
)

if exist "contexts" (
    echo Moving /contexts to /src/contexts...
    move contexts src\
)

if exist "hooks" (
    echo Moving /hooks to /src/hooks...
    move hooks src\
)

if exist "pages" (
    echo Moving /pages to /src/pages...
    move pages src\
)

if exist "services" (
    echo Moving /services to /src/services...
    move services src\
)

if exist "styles" (
    echo Moving /styles to /src/styles...
    move styles src\
)

echo.
echo ======================================================
echo Reorganization complete!
echo ======================================================
echo.
echo Next steps:
echo 1. Run: npm install
echo 2. Run: npm run dev
echo 3. Open: http://localhost:5173
echo.
echo Setup guide: See SETUP_INSTRUCTIONS.md
echo ======================================================

pause
