# Deployment Guide - Fur the Love of Dogs

This guide covers deploying the Fur the Love of Dogs booking system to production.

## 🚀 **Quick Deployment Options**

### **Option 1: All-in-One Hosting (Easiest)**
- **Render** - Deploy full-stack app with database
- **Railway** - Simple deployment with MongoDB
- **Heroku** - Traditional platform (requires paid database)

### **Option 2: Separate Services (Most Flexible)**
- **Frontend**: Netlify, Vercel, or AWS S3
- **Backend**: Heroku, DigitalOcean, or AWS Lambda
- **Database**: MongoDB Atlas (free tier available)

### **Option 3: VPS/Dedicated Server**
- DigitalOcean Droplet, Linode, or AWS EC2
- Full control, requires more setup

## 📋 **Pre-Deployment Checklist**

### **1. Domain Setup**
- [ ] Register `FurTheLoveOfDogs.com`
- [ ] Configure DNS settings
- [ ] Set up SSL certificate (usually automatic with hosting)

### **2. Environment Configuration**
- [ ] Set production MongoDB URL
- [ ] Configure email service (Gmail/SendGrid)
- [ ] Update CORS origins
- [ ] Set frontend backend URL

### **3. Production Ready**
- [ ] Test booking flow completely
- [ ] Verify email sending works
- [ ] Check mobile responsiveness
- [ ] Confirm contact information is correct

## 🏗️ **Deployment Methods**

### **Method 1: Docker Deployment (Recommended)**

**Step 1: Prepare Docker**
```bash
# Build and test locally
docker-compose up -d

# Test the application
open http://localhost:3000
```

**Step 2: Deploy to Cloud**
```bash
# For DigitalOcean App Platform
git push origin main  # Deploy from GitHub

# For AWS/GCP
docker-compose build
docker tag your-app registry/your-app
docker push registry/your-app
```

### **Method 2: Traditional Hosting**

**Frontend (Netlify/Vercel):**
1. Connect GitHub repository
2. Set build command: `cd frontend && yarn build`
3. Set publish directory: `frontend/build`
4. Add environment variables:
   ```
   REACT_APP_BACKEND_URL=https://api.furtheloveofdogs.com
   ```

**Backend (Heroku/Railway):**
1. Create new app
2. Connect GitHub repository
3. Set buildpack to Python
4. Add environment variables:
   ```
   MONGO_URL=your-mongodb-atlas-connection-string
   EMAIL_USER=your-business-email
   EMAIL_PASSWORD=your-app-password
   ```

**Database (MongoDB Atlas):**
1. Create free cluster at mongodb.com
2. Create database user
3. Get connection string
4. Update MONGO_URL in backend

### **Method 3: VPS Deployment**

**Server Setup (Ubuntu 20.04+):**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Python 3.11
sudo apt install python3.11 python3.11-pip

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Install Yarn
npm install -g yarn

# Install Nginx
sudo apt install nginx

# Install PM2 (process manager)
npm install -g pm2
```

**Application Deployment:**
```bash
# Clone repository
git clone https://github.com/yourusername/FurTheLoveOfDogs.git
cd FurTheLoveOfDogs

# Install dependencies
yarn install-all

# Setup environment
yarn setup
# Edit backend/.env with production values

# Build frontend
yarn build:frontend

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Start backend with PM2
cd backend
pm2 start server.py --name "fur-the-love-backend"
pm2 save
pm2 startup

# Configure Nginx
sudo cp ../nginx-production.conf /etc/nginx/sites-available/furtheloveofdogs.com
sudo ln -s /etc/nginx/sites-available/furtheloveofdogs.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## ⚙️ **Production Environment Variables**

### **Backend (`backend/.env`)**
```bash
# Database (MongoDB Atlas)
MONGO_URL="mongodb+srv://username:password@cluster.mongodb.net/fur_the_love_of_dogs?retryWrites=true&w=majority"
DB_NAME="fur_the_love_of_dogs"

# Email (Business Gmail)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER="booking@FurTheLoveOfDogs.com"
EMAIL_PASSWORD="your-16-char-app-password"
EMAIL_FROM="booking@FurTheLoveOfDogs.com"

# CORS (Production domains)
CORS_ORIGINS="https://FurTheLoveOfDogs.com,https://www.FurTheLoveOfDogs.com"
```

### **Frontend Environment**
```bash
# Production API URL
REACT_APP_BACKEND_URL="https://api.FurTheLoveOfDogs.com"
```

## 🔒 **Security Checklist**

- [ ] **HTTPS Enabled** - SSL certificate installed
- [ ] **Environment Variables** - No secrets in code
- [ ] **CORS Configured** - Only allow your domains
- [ ] **Database Security** - MongoDB authentication enabled
- [ ] **Email Security** - App passwords, not regular passwords
- [ ] **Backup Strategy** - Regular database backups
- [ ] **Monitor Logs** - Set up error tracking

## 📊 **Performance Optimization**

### **Frontend**
- [ ] Build optimization enabled (`yarn build`)
- [ ] Static assets cached by CDN
- [ ] Images optimized and compressed
- [ ] Gzip compression enabled

### **Backend**
- [ ] Database indexes configured
- [ ] API response caching
- [ ] Connection pooling for MongoDB
- [ ] Error logging and monitoring

### **Database**
- [ ] Proper indexes on booking dates
- [ ] Regular backups scheduled
- [ ] Connection limits configured

## 🔄 **Continuous Deployment**

### **GitHub Actions (Automatic Deployment)**
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: "fur-the-love-backend"
        heroku_email: "your-email@example.com"
```

## 📞 **Post-Deployment**

### **Testing Checklist**
1. [ ] Visit https://FurTheLoveOfDogs.com
2. [ ] Test booking flow end-to-end
3. [ ] Verify email confirmations arrive
4. [ ] Check mobile responsiveness
5. [ ] Test all navigation links
6. [ ] Confirm contact information displays correctly

### **Business Handover**
1. [ ] Provide admin access credentials
2. [ ] Document how to update services/pricing
3. [ ] Set up monitoring and alerts
4. [ ] Schedule regular backups
5. [ ] Create maintenance documentation

## 🆘 **Troubleshooting Production Issues**

### **Common Problems**

**"Site not loading"**
- Check DNS configuration
- Verify SSL certificate
- Check server status

**"Booking submissions failing"**
- Check backend logs
- Verify database connection
- Check environment variables

**"Emails not sending"**
- Verify email credentials
- Check Gmail app password
- Review email service limits

**"Calendar showing wrong dates"**
- Check timezone settings
- Verify database date formats
- Clear browser cache

### **Monitoring Commands**
```bash
# Check backend logs
pm2 logs fur-the-love-backend

# Check MongoDB status
sudo systemctl status mongod

# Check Nginx status
sudo systemctl status nginx

# View disk usage
df -h

# Check memory usage
free -h
```

## 📈 **Scaling Considerations**

As the business grows, consider:
- **Load balancing** for high traffic
- **CDN** for static assets
- **Database sharding** for large datasets
- **Caching layer** (Redis)
- **Multiple server regions**

---

**🎉 Ready to launch FurTheLoveOfDogs.com!** 🐕