@echo off
REM Fur the Love of Dogs - Installation Script for Windows

echo 🐕 Installing Fur the Love of Dogs Booking System...

REM Check Node.js
echo 📦 Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found
    echo Please install Node.js 20+ from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=1" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js %NODE_VERSION% found

REM Check Python
echo 🐍 Checking Python...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python not found
    echo Please install Python 3.11+ from https://python.org/
    pause
    exit /b 1
)

for /f "tokens=2" %%i in ('python --version') do set PYTHON_VERSION=%%i
echo ✅ Python %PYTHON_VERSION% found

REM Check MongoDB
echo 🍃 Checking MongoDB...
mongod --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ MongoDB not found
    echo Please install MongoDB from https://mongodb.com/try/download/community
    pause
    exit /b 1
)
echo ✅ MongoDB found

REM Check Yarn
echo 🧶 Checking Yarn...
yarn --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing Yarn...
    npm install -g yarn
)
echo ✅ Yarn ready

REM Install dependencies
echo 📦 Installing dependencies...

echo Installing root dependencies...
yarn install

echo Installing frontend dependencies...
cd frontend
yarn install
cd ..

echo Installing backend dependencies...
cd backend
python -m pip install -r requirements.txt
cd ..

REM Setup environment files
echo ⚙️ Setting up environment files...
if not exist backend\.env (
    copy backend\.env.example backend\.env
    echo ✅ Created backend\.env (please configure before running)
)

if not exist frontend\.env (
    copy frontend\.env.example frontend\.env
    echo ✅ Created frontend\.env
)

echo.
echo 🎉 Installation complete!
echo.
echo 📋 Next steps:
echo 1. Configure backend\.env with your MongoDB and email settings
echo 2. Start MongoDB: mongod
echo 3. Start backend: cd backend ^&^& python server.py
echo 4. Start frontend: cd frontend ^&^& yarn start
echo 5. Visit: http://localhost:3000
echo.
echo 📚 For detailed instructions, see README.md
pause