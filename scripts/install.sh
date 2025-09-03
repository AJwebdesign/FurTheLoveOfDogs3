#!/bin/bash

# Fur the Love of Dogs - Installation Script for Linux/Mac

echo "🐕 Installing Fur the Love of Dogs Booking System..."

# Check if running on macOS or Linux
if [[ "$OSTYPE" == "darwin"* ]]; then
    OS="mac"
    echo "Detected macOS"
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    OS="linux"
    echo "Detected Linux"
else
    echo "❌ Unsupported operating system"
    exit 1
fi

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check Node.js
echo "📦 Checking Node.js..."
if command_exists node; then
    NODE_VERSION=$(node --version | cut -d'v' -f2)
    REQUIRED_NODE="20.0.0"
    if [ "$(printf '%s\n' "$REQUIRED_NODE" "$NODE_VERSION" | sort -V | head -n1)" = "$REQUIRED_NODE" ]; then
        echo "✅ Node.js $NODE_VERSION (compatible)"
    else
        echo "❌ Node.js $NODE_VERSION found, but >= 20.0.0 required"
        echo "Please install Node.js 20+ from https://nodejs.org/"
        exit 1
    fi
else
    echo "❌ Node.js not found"
    echo "Please install Node.js 20+ from https://nodejs.org/"
    exit 1
fi

# Check Python
echo "🐍 Checking Python..."
if command_exists python3; then
    PYTHON_VERSION=$(python3 --version | cut -d' ' -f2)
    REQUIRED_PYTHON="3.11.0"
    if [ "$(printf '%s\n' "$REQUIRED_PYTHON" "$PYTHON_VERSION" | sort -V | head -n1)" = "$REQUIRED_PYTHON" ]; then
        echo "✅ Python $PYTHON_VERSION (compatible)"
    else
        echo "❌ Python $PYTHON_VERSION found, but >= 3.11.0 required"
        echo "Please install Python 3.11+ from https://python.org/"
        exit 1
    fi
else
    echo "❌ Python3 not found"
    echo "Please install Python 3.11+ from https://python.org/"
    exit 1
fi

# Check MongoDB
echo "🍃 Checking MongoDB..."
if command_exists mongod; then
    echo "✅ MongoDB found"
else
    echo "❌ MongoDB not found"
    echo "Installing MongoDB..."
    
    if [ "$OS" = "mac" ]; then
        if command_exists brew; then
            brew tap mongodb/brew
            brew install mongodb-community
        else
            echo "Please install Homebrew first: https://brew.sh/"
            echo "Then run: brew tap mongodb/brew && brew install mongodb-community"
            exit 1
        fi
    elif [ "$OS" = "linux" ]; then
        echo "Please install MongoDB manually:"
        echo "https://docs.mongodb.com/manual/administration/install-on-linux/"
        exit 1
    fi
fi

# Check Yarn
echo "🧶 Checking Yarn..."
if command_exists yarn; then
    echo "✅ Yarn found"
else
    echo "Installing Yarn..."
    npm install -g yarn
fi

# Install dependencies
echo "📦 Installing dependencies..."

# Root dependencies
echo "Installing root dependencies..."
yarn install

# Frontend dependencies
echo "Installing frontend dependencies..."
cd frontend
yarn install
cd ..

# Backend dependencies
echo "Installing backend dependencies..."
cd backend
python3 -m pip install -r requirements.txt
cd ..

# Setup environment files
echo "⚙️ Setting up environment files..."
if [ ! -f backend/.env ]; then
    cp backend/.env.example backend/.env
    echo "✅ Created backend/.env (please configure before running)"
fi

if [ ! -f frontend/.env ]; then
    cp frontend/.env.example frontend/.env
    echo "✅ Created frontend/.env"
fi

echo ""
echo "🎉 Installation complete!"
echo ""
echo "📋 Next steps:"
echo "1. Configure backend/.env with your MongoDB and email settings"
echo "2. Start MongoDB: mongod"
echo "3. Start backend: cd backend && python3 server.py"
echo "4. Start frontend: cd frontend && yarn start"
echo "5. Visit: http://localhost:3000"
echo ""
echo "📚 For detailed instructions, see README.md"