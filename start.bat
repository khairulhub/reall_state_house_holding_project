@echo off
REM BuildHome BD - Auto Start Script (Windows)
REM This script sets up everything and starts the site
REM Usage: Double-click start.bat or run in Command Prompt

title BuildHome BD - Starting Application

echo.
echo ============================================
echo    BuildHome BD - Starting Application
echo ============================================
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: npm is not installed.
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo [1/5] Checking dependencies...

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo       Installing dependencies ^(this may take a few minutes^)...
    call npm install
) else (
    echo       Dependencies already installed.
)

echo.
echo [2/5] Setting up database...

REM Generate Prisma client
call npx prisma generate

REM Push database schema
call npx prisma db push --accept-data-loss

echo.
echo [3/5] Seeding database with demo data...

REM Seed database
call npx tsx prisma/seed.ts 2>nul || echo       Database already seeded ^(skipping^).

echo.
echo [4/5] Checking UI components...

if not exist "src\components\ui\button.tsx" (
    echo       UI components not found. Running shadcn init...
    call npx shadcn@latest init -d
    call npx shadcn@latest add button card input label badge dialog sheet select tabs textarea accordion avatar progress separator skeleton scroll-area dropdown-menu tooltip popover checkbox slider switch table sonner toast carousel collapsible command context-menu hover-card menubar navigation-menu pagination radio-group resizable toggle toggle-group aspect-ratio form input-otp alert alert-dialog calendar
) else (
    echo       UI components already exist.
)

echo.
echo [5/5] Starting development server...
echo.
echo ============================================
echo    Site is starting on http://localhost:3000
echo ============================================
echo.
echo    Demo Logins ^(password: 123456^):
echo    - User:     customer@buildhome.com
echo    - Client:   client@buildhome.com
echo    - Admin:    admin@buildhome.com ^(via Admin Portal^)
echo    - Engineer: engineer@buildhome.com ^(via Staff Portal^)
echo    - Dealer:   dealer@buildhome.com ^(via Staff Portal^)
echo.
echo    Press Ctrl+C to stop the server.
echo ============================================
echo.

REM Start the dev server (keeps running)
call npm run dev

pause
