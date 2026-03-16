#!/bin/bash

# BuySphere Installation Script for Linux/Mac
# "Never Lose What You Love."

echo "========================================"
echo "   BuySphere Installation Script"
echo "   \"Never Lose What You Love.\""
echo "========================================"
echo

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}[ERROR]${NC} Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}[OK]${NC} Node.js is installed"
node --version
echo

# Check MySQL
if ! command -v mysql &> /dev/null; then
    echo -e "${YELLOW}[WARNING]${NC} MySQL command not found in PATH"
    echo "Make sure MySQL is installed and running"
    echo
fi

# Install Backend Dependencies
echo "========================================"
echo "Step 1: Installing Backend Dependencies"
echo "========================================"
cd backend
if [ ! -d "node_modules" ]; then
    echo "Installing backend packages..."
    npm install
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}[OK]${NC} Backend dependencies installed"
    else
        echo -e "${RED}[ERROR]${NC} Backend installation failed!"
        exit 1
    fi
else
    echo -e "${GREEN}[OK]${NC} Backend dependencies already installed"
fi
cd ..
echo

# Install Frontend Dependencies
echo "========================================"
echo "Step 2: Installing Frontend Dependencies"
echo "========================================"
cd frontend
if [ ! -d "node_modules" ]; then
    echo "Installing frontend packages..."
    npm install
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}[OK]${NC} Frontend dependencies installed"
    else
        echo -e "${RED}[ERROR]${NC} Frontend installation failed!"
        exit 1
    fi
else
    echo -e "${GREEN}[OK]${NC} Frontend dependencies already installed"
fi
cd ..
echo

# Setup Environment
echo "========================================"
echo "Step 3: Setting up Environment"
echo "========================================"
cd backend
if [ ! -f ".env" ]; then
    echo "Creating .env file from template..."
    cp .env.example .env
    echo -e "${GREEN}[OK]${NC} .env file created"
    echo
    echo -e "${YELLOW}[IMPORTANT]${NC} Edit backend/.env and update:"
    echo "  - DB_PASSWORD (your MySQL password)"
    echo "  - JWT_SECRET (random secret key)"
    echo
else
    echo -e "${GREEN}[OK]${NC} .env file already exists"
fi
cd ..
echo

echo "========================================"
echo "Installation Complete!"
echo "========================================"
echo
echo "Next steps:"
echo "1. Setup MySQL database:"
echo "   mysql -u root -p"
echo "   CREATE DATABASE buysphere;"
echo "   exit;"
echo
echo "2. Import database schema:"
echo "   mysql -u root -p buysphere < database/schema.sql"
echo "   mysql -u root -p buysphere < database/seed.sql"
echo
echo "3. Update backend/.env with your MySQL password"
echo
echo "4. Start the servers:"
echo "   - Backend: cd backend && npm run dev"
echo "   - Frontend: cd frontend && npm run dev"
echo
echo "5. Open http://localhost:5173 in your browser"
echo
echo "For detailed instructions, see SETUP.md"
echo "========================================"
