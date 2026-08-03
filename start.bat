@echo off
echo ========================================
echo   Bibs - Starting all services...
echo ========================================

echo.
echo [1/2] Starting backend-api on port 5000...
start "Bibs Backend" cmd /k "cd /d %~dp0backend-api && npm run dev"

echo [2/2] Starting ngrok tunnel...
start "Bibs Ngrok" ngrok http 5000

echo.
echo Waiting for services to start...
timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo   Services started!
echo ========================================
echo   Backend:  http://localhost:5000
echo   Ngrok:    Check http://127.0.0.1:4040
echo ========================================
echo.
pause
