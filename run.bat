@echo off
echo Starting Backend...
cd backend
start cmd /k "pip install -r requirements.txt && python app.py"
cd ..
echo Opening Frontend...
start http://localhost:5000
