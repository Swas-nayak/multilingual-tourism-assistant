#!/bin/bash

# Tourism Explorer Startup Script for macOS/Linux

echo ""
echo "========================================"
echo "  Tourism Explorer - Startup Script"
echo "========================================"
echo ""

# Check if backend and frontend folders exist
if [ ! -d "backend" ]; then
    echo "Error: backend folder not found!"
    exit 1
fi

if [ ! -d "frontend" ]; then
    echo "Error: frontend folder not found!"
    exit 1
fi

echo "Starting services..."
echo ""

# Start Backend
echo "[1/2] Starting Backend Server..."
cd backend

if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

source venv/bin/activate
pip install -q -r requirements.txt
echo "Backend dependencies installed."

# Start backend in background
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
cd ..

# Wait a moment for backend to start
sleep 3

# Start Frontend
echo "[2/2] Starting Frontend Server..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install --silent
fi

# Start frontend in background
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "========================================"
echo "  Services Started!"
echo "========================================"
echo ""
echo "Backend API:  http://localhost:8000"
echo "Frontend App: http://localhost:3000"
echo "API Docs:     http://localhost:8000/docs"
echo ""
echo "To load sample data, run:"
echo "  python data/load_data.py"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for both processes
wait
