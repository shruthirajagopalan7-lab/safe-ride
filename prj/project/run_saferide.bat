@echo off
REM Saferide Startup Script for Windows
REM Double-click this file to run the application

echo.
echo ============================================================
echo   SAFERIDE - AI Women Safety Monitoring System
echo ============================================================
echo.

REM Check if virtual environment exists
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
    echo.
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate
echo.

REM Check if packages are installed
echo Checking dependencies...
pip show flask >nul 2>&1
if errorlevel 1 (
    echo Installing required packages... This may take 5-10 minutes.
    pip install -r requirements.txt
    echo.
)

REM Run the application
echo Starting Saferide application...
echo.
echo Open your browser and go to: http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.
python app.py

pause
