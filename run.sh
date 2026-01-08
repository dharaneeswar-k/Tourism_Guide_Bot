#!/bin/bash
echo "Starting Backend..."
cd backend
pip install -r requirements.txt
python app.py &
cd ..
echo "Opening Frontend..."
xdg-open http://localhost:5000 || open http://localhost:5000
