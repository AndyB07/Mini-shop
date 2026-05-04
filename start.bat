@echo off
echo Starting Mini Shop Application...
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd server && npm start"

echo Waiting for server to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend...
start "Frontend" cmd /k "cd client && npm start"

echo.
echo Mini Shop is starting up...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause
