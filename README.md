# Fur the Love of Dogs - Booking System

A complete dog kennel booking system for **Fur the Love of Dogs** in Watertown, WI. Built with React, FastAPI, and MongoDB.

## 🌐 **Live Website: FurTheLoveOfDogs.com**

## 📋 **System Requirements**

### **Required Software:**
- **Node.js** >= 20.0.0 ([Download](https://nodejs.org/))
- **Python** >= 3.11 ([Download](https://python.org/))
- **MongoDB** >= 5.0 ([Download](https://mongodb.com/try/download/community))
- **Yarn** >= 1.22.0 (Install: `npm install -g yarn`)

### **Operating System:**
- Windows 10/11, macOS 10.15+, or Linux (Ubuntu 20.04+)

## 🚀 **Quick Start**

### **1. Clone Repository**
```bash
git clone https://github.com/yourusername/FurTheLoveOfDogs.git
cd FurTheLoveOfDogs
```

### **2. Install Dependencies**
```bash
# Install all dependencies at once
yarn install-all

# Or install individually:
yarn install                    # Root dependencies
cd frontend && yarn install     # Frontend dependencies  
cd ../backend && pip install -r requirements.txt  # Backend dependencies
```

### **3. Start MongoDB**
```bash
# Option A: Local MongoDB
mongod

# Option B: MongoDB with Docker
docker run -d -p 27017:27017 --name fur-the-love-mongo mongo:latest

# Option C: Use MongoDB Atlas (cloud) - update backend/.env with connection string
```

### **4. Configure Environment**
```bash
cd backend
cp .env.example .env
# Edit .env with your settings (see Configuration section below)
```

### **5. Start the Application**
```bash
# Terminal 1: Start Backend API
cd backend
python server.py

# Terminal 2: Start Frontend
cd frontend  
yarn start
```

### **6. Access the Application**
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8001
- **API Docs:** http://localhost:8001/docs

## ⚙️ **Configuration**

### **Backend Configuration (`backend/.env`)**
```bash
# Database
MONGO_URL="mongodb://localhost:27017"
DB_NAME="fur_the_love_of_dogs"

# Email Configuration (Optional)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
EMAIL_FROM="noreply@FurTheLoveOfDogs.com"

# CORS Settings
CORS_ORIGINS="http://localhost:3000,https://FurTheLoveOfDogs.com"
```

### **Frontend Configuration (`frontend/.env`)**
```bash
# Backend API URL
REACT_APP_BACKEND_URL="http://localhost:8001"

# For production:
# REACT_APP_BACKEND_URL="https://api.FurTheLoveOfDogs.com"
```
