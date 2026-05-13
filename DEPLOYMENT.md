# Chime Installation & Deployment Guide

## 📋 Prerequisites

- **Node.js** v14 or higher
- **MongoDB** (v5.0 or higher) - Local or Atlas
- **npm** or **yarn**
- **Git**
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🚀 Local Development Setup

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd chime
```

### Step 2: Install Dependencies

**Option A: Using npm**
```bash
npm install
```

**Option B: Using yarn**
```bash
yarn install
```

### Step 3: Configure Environment Variables

**Copy the example environment file:**
```bash
cp .env.example .env
```

**Edit `.env` and configure:**
```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/chime

# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# JWT Secret (Change in production!)
JWT_SECRET=your_super_secret_jwt_key

# APIs
NEWS_API_KEY=your_newsapi_key

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Firebase (Optional - for push notifications)
FIREBASE_API_KEY=your_firebase_key
FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id

# Twilio (Optional - for voice/video calls)
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
```

### Step 4: Start MongoDB

**On Windows (if installed locally):**
```bash
mongod
```

**On macOS (with Homebrew):**
```bash
brew services start mongodb-community
```

**On Linux:**
```bash
sudo systemctl start mongod
```

**Or use MongoDB Atlas Cloud:**
- Create free account at https://www.mongodb.com/cloud/atlas
- Get your connection string
- Update `MONGODB_URI` in `.env`

### Step 5: Start Development Server

**Run both frontend and backend:**
```bash
npm run dev
```

**Or run separately:**

Terminal 1 - Backend:
```bash
npm run server:dev
```

Terminal 2 - Frontend:
```bash
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- WebSocket: ws://localhost:5000

## 🐳 Docker Setup

### Using Docker Compose (Recommended)

**Prerequisites:**
- Docker: https://www.docker.com/products/docker-desktop
- Docker Compose (included with Docker Desktop)

**Steps:**

1. **Create `.env` file** (same as above)

2. **Build and start containers:**
```bash
docker-compose up -d
```

3. **Check status:**
```bash
docker-compose ps
```

4. **View logs:**
```bash
docker-compose logs -f server
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

5. **Stop containers:**
```bash
docker-compose down
```

6. **Remove containers and data:**
```bash
docker-compose down -v
```

### Building Individual Docker Images

**Build server image:**
```bash
docker build -t chime-server .
docker run -p 5000:5000 --env-file .env chime-server
```

**Build frontend image:**
```bash
docker build -f Dockerfile.frontend -t chime-frontend .
docker run -p 3000:3000 chime-frontend
```

## ☁️ Cloud Deployment

### Heroku Deployment

1. **Install Heroku CLI:**
```bash
npm install -g heroku
heroku login
```

2. **Create Heroku app:**
```bash
heroku create your-chime-app
```

3. **Set environment variables:**
```bash
heroku config:set MONGODB_URI=your_atlas_uri
heroku config:set JWT_SECRET=your_secret
heroku config:set NODE_ENV=production
```

4. **Deploy:**
```bash
git push heroku main
```

5. **View logs:**
```bash
heroku logs --tail
```

### AWS Deployment

1. **Create EC2 instance:**
   - Amazon Linux 2 or Ubuntu 20.04
   - t3.small or larger
   - Security group: Allow ports 22, 80, 443, 3000, 5000

2. **SSH into instance:**
```bash
ssh -i your-key.pem ec2-user@your-instance-ip
```

3. **Install dependencies:**
```bash
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Install MongoDB
sudo yum install -y mongodb-org
sudo systemctl start mongod
```

4. **Clone and setup:**
```bash
git clone your-repo
cd chime
npm install
cp .env.example .env
# Edit .env
```

5. **Install PM2 for process management:**
```bash
sudo npm install -g pm2
pm2 start src/server/server.js --name "chime-server"
pm2 startup
pm2 save
```

6. **Install Nginx as reverse proxy:**
```bash
sudo yum install -y nginx
```

**Create `/etc/nginx/conf.d/chime.conf`:**
```nginx
upstream chime_backend {
    server localhost:5000;
}

server {
    listen 80;
    server_name your-domain.com;

    location /api {
        proxy_pass http://chime_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /socket.io {
        proxy_pass http://chime_backend;
        proxy_http_version 1.1;
        proxy_buffering off;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
    }

    location / {
        root /home/ec2-user/chime/build;
        try_files $uri $uri/ /index.html;
    }
}
```

7. **Start Nginx:**
```bash
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Digital Ocean Deployment

1. **Create Droplet:**
   - Ubuntu 20.04
   - 2GB RAM / 2 CPU (recommended)

2. **Follow AWS steps 3-7** (similar process)

3. **Use Let's Encrypt for SSL:**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### Google Cloud Deployment

1. **Create Cloud Run service** with Node.js runtime
2. **Set environment variables** in Cloud Run settings
3. **Deploy from GitHub** or using `gcloud deploy`

### Heroku (Simple Alternative)

```bash
git push heroku main
heroku open
```

## 🔒 Production Security Checklist

- [ ] Change JWT_SECRET to a strong random value
- [ ] Enable HTTPS/SSL certificate
- [ ] Set NODE_ENV=production
- [ ] Configure CORS for your domain only
- [ ] Enable rate limiting
- [ ] Enable HELMET for secure headers
- [ ] Set up database backups
- [ ] Enable 2FA for admin accounts
- [ ] Configure firewall rules
- [ ] Set up monitoring and logging
- [ ] Regular security audits

## 📊 Database Backups

### MongoDB Atlas Backups

1. Go to Cloud.MongoDB.com
2. Navigate to Backup section
3. Enable automated backups (default: every 6 hours)
4. Manual backup: Snapshots → Take Snapshot

### Local MongoDB Backups

```bash
# Backup
mongodump --uri "mongodb://localhost:27017/chime" --out ./backup

# Restore
mongorestore --uri "mongodb://localhost:27017/chime" ./backup
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch
```

## 📈 Monitoring & Logging

### Application Monitoring

- **Sentry**: Error tracking
- **New Relic**: Performance monitoring
- **LogRocket**: Session replay

### System Monitoring

- **PM2 Plus**: Node.js process monitoring
- **CloudWatch**: AWS monitoring
- **DigitalOcean Monitoring**: droplet metrics

## 🆘 Troubleshooting

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
ps aux | grep mongod

# Test connection
mongo mongodb://localhost:27017/chime

# Check MongoDB logs
tail -f /var/log/mongodb/mongod.log
```

### Port Already in Use

```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear npm cache
npm cache clean --force
```

## 📞 Support

For support and issues:
1. Check troubleshooting section above
2. Review application logs
3. Visit GitHub Issues
4. Email: support@chime.app

## 📝 Additional Resources

- [Node.js Guide](https://nodejs.org/en/docs/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Socket.IO Guide](https://socket.io/docs/)

---

**Version:** 1.0.0  
**Last Updated:** 2024
