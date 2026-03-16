@echo off
echo ========================================
echo    BuySphere Installation Script
echo    "Never Lose What You Love."
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if MySQL is installed
mysql --version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] MySQL command not found in PATH
    echo Make sure MySQL is installed and running
    echo.
)

echo ========================================
echo Step 1: Installing Backend Dependencies
echo ========================================
cd backend
if not exist "node_modules" (
    echo Installing backend packages...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Backend installation failed!
        pause
        exit /b 1
    )
    echo [OK] Backend dependencies installed
) else (
    echo [OK] Backend dependencies already installed
)
cd ..
echo.

echo ========================================
echo Step 2: Installing Frontend Dependencies
echo ========================================
cd frontend
if not exist "node_modules" (
    echo Installing frontend packages...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Frontend installation failed!
        pause
        exit /b 1
    )
    echo [OK] Frontend dependencies installed
) else (
    echo [OK] Frontend dependencies already installed
)
cd ..
echo.

echo ========================================
echo Step 3: Setting up Environment
echo ========================================
cd backend
if not exist ".env" (
    echo Creating .env file from template...
    copy .env.example .env >nul
    echo [OK] .env file created
    echo.
    echo [IMPORTANT] Edit backend/.env and update:
    echo   - DB_PASSWORD (your MySQL password)
    echo   - JWT_SECRET (random secret key)
    echo.
) else (
    echo [OK] .env file already exists
)
cd ..
echo.

echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Setup MySQL database:
echo    mysql -u root -p
echo    CREATE DATABASE buysphere;
echo    exit;
echo.
echo 2. Import database schema:
echo    mysql -u root -p buysphere ^< database/schema.sql
echo    mysql -u root -p buysphere ^< database/seed.sql
echo.
echo 3. Update backend/.env with your MySQL password
echo.
echo 4. Start the servers:
echo    - Backend: cd backend ^&^& npm run dev
echo    - Frontend: cd frontend ^&^& npm run dev
echo.
echo 5. Open http://localhost:5173 in your browser
echo.
echo For detailed instructions, see SETUP.md
echo ========================================
pause
