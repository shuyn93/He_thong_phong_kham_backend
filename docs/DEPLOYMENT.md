# 🚀 Clinic Management System - Production Deployment Guide

This guide covers deploying the Clinic Management System to production environments.

## 📋 Pre-Deployment Checklist

### Environment Requirements
- [ ] Node.js 18+ installed
- [ ] PostgreSQL 16+ database provisioned
- [ ] MongoDB 7.0+ database provisioned
- [ ] SSL certificates configured
- [ ] Domain name configured
- [ ] Firewall rules configured
- [ ] Backup strategy in place

### Security Checklist
- [ ] Strong JWT secrets generated (min 32 characters)
- [ ] Database passwords are strong and unique
- [ ] Environment variables secured
- [ ] CORS origins properly configured
- [ ] Rate limiting configured
- [ ] SSL/TLS enabled
- [ ] Database connections encrypted

---

## 🔐 Environment Configuration

### Production .env File

```bash
# Application
NODE_ENV=production
PORT=3000
API_PREFIX=api/v1

# PostgreSQL (Use managed database in production)
POSTGRES_HOST=your-postgres-host.com
POSTGRES_PORT=5432
POSTGRES_USER=clinic_prod_user
POSTGRES_PASSWORD=super_secure_password_change_this
POSTGRES_DB=clinic_management_prod

# MongoDB (Use managed database in production)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/clinic_management?retryWrites=true&w=majority

# JWT Configuration (MUST CHANGE IN PRODUCTION)
JWT_SECRET=generate-strong-random-secret-min-32-chars-use-openssl-rand
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=generate-another-strong-random-secret-min-32-chars
JWT_REFRESH_EXPIRES_IN=7d

# Security
BCRYPT_ROUNDS=12
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=50

# CORS (Your frontend domains)
CORS_ORIGIN=https://clinic.yourdomain.com,https://admin.yourdomain.com
CORS_CREDENTIALS=true

# Swagger (Disable in production or protect with auth)
SWAGGER_ENABLED=false

# Logging
LOG_LEVEL=info
```

### Generating Secure Secrets

```bash
# Generate JWT secrets using OpenSSL
openssl rand -base64 64

# Or using Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"
```

---

## 🐳 Docker Deployment

### 1. Production Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  api:
    build:
      context: .
      dockerfile: docker/Dockerfile
      target: production
    container_name: clinic_api_prod
    restart: always
    environment:
      NODE_ENV: production
    env_file:
      - .env.production
    ports:
      - "3000:3000"
    networks:
      - clinic_network
    depends_on:
      - postgres
      - mongodb
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/v1/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  postgres:
    image: postgres:16-alpine
    container_name: clinic_postgres_prod
    restart: always
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - clinic_network
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER}"]
      interval: 10s
      timeout: 5s
      retries: 5

  mongodb:
    image: mongo:7.0
    container_name: clinic_mongodb_prod
    restart: always
    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGODB_USER}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGODB_PASSWORD}
    volumes:
      - mongodb_data:/data/db
    networks:
      - clinic_network
    healthcheck:
      test: echo 'db.runCommand("ping").ok' | mongosh localhost:27017/test --quiet
      interval: 10s
      timeout: 5s
      retries: 5

  nginx:
    image: nginx:alpine
    container_name: clinic_nginx
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
      - ./nginx/ssl:/etc/nginx/ssl:ro
    networks:
      - clinic_network
    depends_on:
      - api

volumes:
  postgres_data:
  mongodb_data:

networks:
  clinic_network:
    driver: bridge
```

### 2. Nginx Configuration

Create `nginx/nginx.conf`:

```nginx
upstream api {
    server api:3000;
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name api.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

# HTTPS server
server {
    listen 443 ssl http2;
    server_name api.yourdomain.com;

    # SSL certificates
    ssl_certificate /etc/nginx/ssl/fullchain.pem;
    ssl_certificate_key /etc/nginx/ssl/privkey.pem;

    # SSL configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Proxy settings
    location / {
        proxy_pass http://api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Health check
    location /health {
        access_log off;
        proxy_pass http://api/api/v1/health;
    }
}
```

### 3. Deploy with Docker

```bash
# Build and start production containers
docker-compose -f docker-compose.prod.yml up -d --build

# View logs
docker-compose -f docker-compose.prod.yml logs -f

# Stop services
docker-compose -f docker-compose.prod.yml down
```

---

## ☁️ Cloud Platform Deployment

### AWS Deployment

#### 1. Using AWS Elastic Beanstalk

```bash
# Install EB CLI
pip install awsebcli

# Initialize EB application
eb init -p node.js clinic-management-api

# Create environment
eb create production-env

# Deploy
eb deploy

# Open application
eb open
```

#### 2. Using AWS ECS (Container Service)

1. **Push Docker image to ECR**
```bash
# Authenticate Docker to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ECR_URI

# Build and tag image
docker build -t clinic-api:latest --target production .
docker tag clinic-api:latest YOUR_ECR_URI/clinic-api:latest

# Push to ECR
docker push YOUR_ECR_URI/clinic-api:latest
```

2. **Create ECS Task Definition** (via AWS Console or CLI)
3. **Create ECS Service with Load Balancer**
4. **Configure environment variables in Task Definition**

#### 3. Database Setup (AWS RDS & DocumentDB)

```bash
# Create PostgreSQL RDS instance
aws rds create-db-instance \
    --db-instance-identifier clinic-postgres \
    --db-instance-class db.t3.micro \
    --engine postgres \
    --master-username admin \
    --master-user-password YourSecurePassword \
    --allocated-storage 20

# Create MongoDB DocumentDB cluster
aws docdb create-db-cluster \
    --db-cluster-identifier clinic-mongodb \
    --engine docdb \
    --master-username admin \
    --master-user-password YourSecurePassword
```

### DigitalOcean Deployment

#### Using App Platform

1. **Connect GitHub repository**
2. **Configure build settings:**
   - Build Command: `npm run build`
   - Run Command: `npm run start:prod`
3. **Add environment variables**
4. **Deploy**

#### Using Droplet (Manual)

```bash
# SSH into droplet
ssh root@your-droplet-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Clone repository
git clone https://github.com/your-repo/clinic-management-backend.git
cd clinic-management-backend

# Install dependencies
npm ci --production

# Build application
npm run build

# Install PM2
npm install -g pm2

# Start application with PM2
pm2 start dist/main.js --name clinic-api

# Save PM2 configuration
pm2 save
pm2 startup
```

### Heroku Deployment

```bash
# Login to Heroku
heroku login

# Create app
heroku create clinic-management-api

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Add MongoDB (using MongoDB Atlas)
# Configure MONGODB_URI in Heroku config vars

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret
# ... other variables

# Deploy
git push heroku main

# Run migrations
heroku run npm run migration:run

# Seed database (if needed)
heroku run npm run seed
```

---

## 📊 Database Management

### PostgreSQL Migrations

```bash
# Generate migration
npm run migration:generate -- -n MigrationName

# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

### Database Backup

#### PostgreSQL Backup
```bash
# Backup
pg_dump -h localhost -U clinic_user -d clinic_management > backup.sql

# Restore
psql -h localhost -U clinic_user -d clinic_management < backup.sql

# Automated daily backups (cron)
0 2 * * * /usr/bin/pg_dump -h localhost -U clinic_user clinic_management > /backups/clinic_$(date +\%Y\%m\%d).sql
```

#### MongoDB Backup
```bash
# Backup
mongodump --uri="mongodb://localhost:27017/clinic_management" --out=/backups/mongo_$(date +%Y%m%d)

# Restore
mongorestore --uri="mongodb://localhost:27017/clinic_management" /backups/mongo_20241218
```

---

## 🔍 Monitoring & Logging

### Application Monitoring

#### Using PM2 Monitoring

```bash
# Monitor with PM2
pm2 monit

# View logs
pm2 logs clinic-api

# View metrics
pm2 describe clinic-api
```

#### Using New Relic

```bash
# Install New Relic
npm install newrelic

# Add to main.ts (first line)
require('newrelic');
```

### Health Check Endpoint

Add health check to your application:

```typescript
// src/modules/health/health.controller.ts
import { Controller, Get } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator';

@Controller('health')
export class HealthController {
  @Public()
  @Get()
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
```

### Log Aggregation

#### Using Winston (Recommended)

```bash
npm install winston winston-daily-rotate-file
```

```typescript
// src/config/logger.config.ts
import * as winston from 'winston';
import 'winston-daily-rotate-file';

const transport = new winston.transports.DailyRotateFile({
  filename: 'logs/application-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  maxSize: '20m',
  maxFiles: '14d',
});

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json(),
  ),
  transports: [transport],
});
```

---

## 🔒 Security Best Practices

### 1. Environment Variables
- Never commit `.env` files
- Use secrets management (AWS Secrets Manager, HashiCorp Vault)
- Rotate secrets regularly

### 2. Database Security
- Use SSL/TLS for database connections
- Implement least privilege access
- Regular security updates
- Enable audit logging

### 3. API Security
- Implement rate limiting (already configured)
- Use helmet for security headers
- Validate all inputs
- Implement CSRF protection for web clients
- Use HTTPS only in production

### 4. Access Control
- Implement proper RBAC
- Use strong password policies
- Enable MFA for admin accounts
- Regular access audits

---

## 📈 Performance Optimization

### 1. Database Optimization

```sql
-- Add indexes for frequently queried fields
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_patients_user_id ON patients(user_id);
CREATE INDEX idx_invoices_status ON invoices(status);
```

### 2. Caching Strategy

```bash
npm install @nestjs/cache-manager cache-manager
```

```typescript
// Enable caching for frequently accessed data
@UseInterceptors(CacheInterceptor)
@CacheTTL(300) // 5 minutes
@Get()
async findAll() {
  return this.service.findAll();
}
```

### 3. Connection Pooling

Already configured in `postgres.config.ts`:
```typescript
extra: {
  max: 20, // Maximum pool size
  connectionTimeoutMillis: 5000,
}
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to AWS
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
        run: |
          npm install -g awsebcli
          eb deploy production-env
```

---

## 🆘 Troubleshooting

### Common Issues

#### Database Connection Failed
```bash
# Check database is running
docker ps

# Check connection string
echo $MONGODB_URI

# Test connection
psql -h $POSTGRES_HOST -U $POSTGRES_USER -d $POSTGRES_DB
```

#### Port Already in Use
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>
```

#### Out of Memory
```bash
# Increase Node memory limit
NODE_OPTIONS=--max_old_space_size=4096 npm start
```

---

## 📞 Support & Maintenance

### Regular Maintenance Tasks

- [ ] Weekly: Review logs for errors
- [ ] Weekly: Check database performance
- [ ] Monthly: Update dependencies
- [ ] Monthly: Review security advisories
- [ ] Quarterly: Database backup verification
- [ ] Quarterly: Disaster recovery testing

### Monitoring Alerts

Set up alerts for:
- API response time > 1s
- Error rate > 1%
- CPU usage > 80%
- Memory usage > 85%
- Disk usage > 90%

---

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Docker Documentation](https://docs.docker.com/)
- [AWS Documentation](https://aws.amazon.com/documentation/)

---

**🎉 Your Clinic Management System is now production-ready!**
