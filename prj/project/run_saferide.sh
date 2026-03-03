#!/bin/bash
# Saferide Startup Script for Mac/Linux
# Run this with: bash run_saferide.sh

echo ""
echo "============================================================"
echo "  SAFERIDE - AI Women Safety Monitoring System"
echo "============================================================"
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo ""
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate
echo ""

# Check if packages are installed
echo "Checking dependencies..."
if ! pip show flask > /dev/null 2>&1; then
    echo "Installing required packages... This may take 5-10 minutes."
    pip install -r requirements.txt
    echo ""
fi

# Run the application
echo "Starting Saferide application..."
echo ""
echo "Open your browser and go to: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""
python app.py
