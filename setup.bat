@echo off
REM Chime Setup Script for Windows

echo.
echo 🚀 Setting up Chime Application...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js version: %NODE_VERSION%

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file from template...
    copy .env.example .env
    echo ⚠️  Please update .env with your configuration
)

REM Install dependencies
echo.
echo 📦 Installing dependencies...
call npm install

echo.
echo 🎉 Setup complete!
echo.
echo To start the development environment, run:
echo    npm run dev
echo.
echo Or run separately:
echo    npm run server:dev    (Start backend)
echo    npm start             (Start frontend)
echo.
pause
