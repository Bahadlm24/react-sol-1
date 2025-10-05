@echo off
echo ================================================
echo    React SQL Analytics Platform
echo    Full-Stack Kurulum ve Baslatma
echo ================================================
echo.

echo [1/4] Frontend bagimliliklari kontrol ediliyor...
cd /d "%~dp0"
if not exist "node_modules" (
    echo NPM paketleri yukleniyor...
    call npm install
) else (
    echo Frontend bagimliliklari mevcut ✓
)

echo.
echo [2/4] Backend bagimliliklari kontrol ediliyor...
cd backend
if not exist "node_modules" (
    echo Backend NPM paketleri yukleniyor...
    call npm install
) else (
    echo Backend bagimliliklari mevcut ✓
)

echo.
echo [3/4] Backend server baslatiliyor...
start "Backend Server" cmd /k "echo Backend Server Baslatiliyor... && npm run dev"

echo.
echo [4/4] Frontend development server baslatiliyor...
cd ..
timeout /t 3 /nobreak >nul
start "Frontend Server" cmd /k "echo Frontend Server Baslatiliyor... && npm run dev"

echo.
echo ================================================
echo ✓ Platform baslatiliyor!
echo ================================================
echo.
echo Backend API: http://localhost:5000
echo Frontend:    http://localhost:5173
echo.
echo Cikis icin herhangi bir tusa basin...
pause >nul
