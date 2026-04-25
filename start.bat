@echo off
REM Tourism Explorer Startup Script for Windows

echo.
echo ========================================
echo   Tourism Explorer - Startup Script
echo ========================================
echo.

REM Check if backend and frontend folders exist
if not exist "backend\" (
    echo Error: backend folder not found!
    exit /b 1
)

if not exist "frontend\" (
    echo Error: frontend folder not found!
    exit /b 1
)

echo Starting services...
echo.

REM Start Backend
echo [1/2] Starting Backend Server...
cd backend
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate.bat
pip install -q -r requirements.txt
echo Backend dependencies installed.
start cmd /k "uvicorn main:app --reload --port 8000"
cd ..

REM Wait a moment for backend to start
timeout /t 3 /nobreak

REM Start Frontend
echo [2/2] Starting Frontend Server...
cd frontend
if not exist "node_modules\" (
    echo Installing frontend dependencies...
    call npm install --silent
)
start cmd /k "npm run dev"
cd ..

echo.
echo ========================================
echo   Services Started!
echo ========================================
echo.
echo Backend API:  http://localhost:8000
echo Frontend App: http://localhost:3000
echo API Docs:     http://localhost:8000/docs
echo.
echo To load sample data, run:
echo   python data/load_data.py
echo.
pause
