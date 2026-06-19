@echo off
echo Starting Business Management Software...
cd business-management-app

IF NOT EXIST "node_modules\" (
    echo Installing required packages... This might take a few minutes on the first run.
    call npm install
)

echo Starting the application...
call npm run dev
