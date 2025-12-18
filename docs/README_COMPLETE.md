# 🏥 Clinic Management System - Backend

A production-ready, scalable clinic management system built with NestJS, featuring hybrid database architecture (PostgreSQL + MongoDB), JWT authentication, and comprehensive API documentation.

## 📋 Features

### Core Modules
- ✅ **Authentication & Authorization** - JWT with refresh tokens, RBAC
- ✅ **User Management** - Admin, Doctor, Receptionist, Patient roles
- ✅ **Patient Management** - Full patient profiles with medical history
- ✅ **Doctor Management** - Specialties, schedules, consultation fees
- ✅ **Department Management** - Organize doctors by departments
- ✅ **Appointment Scheduling** - Comprehensive appointment lifecycle
- ✅ **Medical Records** - MongoDB-based flexible medical data
- ✅ **Prescriptions** - Digital prescription management
- ✅ **Invoices & Payments** - Billing and payment tracking
- ✅ **Dashboard Analytics** - Real-time statistics for admins
- ✅ **Activity Logging** - Audit trail with MongoDB

### Technical Features
- 🔒 Security: bcrypt password hashing, JWT tokens, rate limiting
- 🗄️ Hybrid Database: PostgreSQL (transactional) + MongoDB (flexible)
- 📝 API Documentation: Swagger/OpenAPI
- 🐳 Containerization: Docker & Docker Compose
- 🌱 Data Seeding: 1000+ realistic Vietnamese clinic records
- 🔍 Advanced Filtering: Search, pagination, sorting on all lists
- 🛡️ Validation: class-validator on all DTOs
- 📊 Soft Deletes: Data recovery capability
- 🏗️ Clean Architecture: Modular, scalable structure

## 🚀 Quick Start

### Prerequisites
```bash
- Node.js 18+ 
- Docker & Docker Compose
- PostgreSQL 16 (or use Docker)
- MongoDB 7.0 (or use Docker)
```

### Installation

#### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd clinic-management-backend
npm install
```

#### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your configurations
```

#### 3. Start with Docker (Recommended)
```bash
# Start all services (PostgreSQL, MongoDB, API, pgAdmin, Mongo Express)
docker-compose up -d

# View logs
docker-compose logs -f api

# Stop services
docker-compose down
```

#### 4. Manual Setup (Without Docker)
```bash
# Start PostgreSQL and MongoDB manually
# Then run migrations
npm run migration:run

# Seed database with 1000 records
npm run seed

# Start development server
npm run start:dev
```

### Access Points

| Service | URL | Credentials |
|---------|-----|-------------|
| API | http://localhost:3000 | - |
| Swagger Docs | http://localhost:3000/api/docs | - |
| pgAdmin | http://localhost:5050 | admin@clinic.local / admin123 |
| Mongo Express | http://localhost:8081 | admin / admin123 |

## 📚 API Documentation

### Authentication Endpoints

```http
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
POST /api/v1/auth/change-password
```

**Example Login:**
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "doctor@clinic.com",
    "password": "Password123!"
  }'
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "email": "doctor@clinic.com",
    "fullName": "Dr. Nguyễn Văn An",
    "role": "DOCTOR"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Patient Endpoints

```http
GET    /api/v1/patients              # List all patients (paginated)
GET    /api/v1/patients/:id          # Get patient by ID
POST   /api/v1/patients              # Create new patient
PATCH  /api/v1/patients/:id          # Update patient
DELETE /api/v1/patients/:id          # Soft delete patient
GET    /api/v1/patients/:id/history  # Get medical history
```

**Example: Create Patient**
```bash
curl -X POST http://localhost:3000/api/v1/patients \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "patient@email.com",
    "password": "Password123!",
    "fullName": "Trần Thị Mai",
    "phone": "0912345678",
    "dateOfBirth": "1990-05-15",
    "gender": "FEMALE",
    "address": "123 Đường ABC, Quận 1, TP.HCM",
    "bloodType": "O+"
  }'
```

### Appointment Endpoints

```http
GET    /api/v1/appointments                    # List appointments
GET    /api/v1/appointments/:id                # Get appointment
POST   /api/v1/appointments                    # Create appointment
PATCH  /api/v1/appointments/:id                # Update appointment
DELETE /api/v1/appointments/:id                # Cancel appointment
PATCH  /api/v1/appointments/:id/status         # Update status
GET    /api/v1/appointments/doctor/:doctorId  # Doctor's appointments
GET    /api/v1/appointments/patient/:patientId # Patient's appointments
```

### Medical Records Endpoints (MongoDB)

```http
GET    /api/v1/medical-records                       # List records
GET    /api/v1/medical-records/:id                   # Get record
POST   /api/v1/medical-records                       # Create record
PATCH  /api/v1/medical-records/:id                   # Update record
GET    /api/v1/medical-records/patient/:patientId   # Patient's records
GET    /api/v1/medical-records/appointment/:appointmentId # By appointment
```

### Dashboard Endpoints (Admin Only)

```http
GET /api/v1/dashboard/stats              # Overall statistics
GET /api/v1/dashboard/appointments/today # Today's appointments
GET /api/v1/dashboard/revenue            # Revenue analytics
GET /api/v1/dashboard/patients/new       # New patient registrations
```

For complete API documentation, visit: http://localhost:3000/api/docs

## 🗄️ Database Architecture

### PostgreSQL Schema

```sql
-- Core transactional tables
users (id, email, password, role, full_name, phone, is_active)
departments (id, name, description, location)
doctors (id, user_id, specialty, license_number, department_id, consultation_fee)
patients (id, user_id, date_of_birth, gender, address, insurance_number)
appointments (id, patient_id, doctor_id, appointment_date, status)
invoices (id, patient_id, appointment_id, amount, status, paid_amount)
```

**Indexes:**
- Users: email (unique), phone
- Appointments: (patient_id, appointment_date), (doctor_id, appointment_date)
- Invoices: invoice_number (unique), patient_id, status

### MongoDB Collections

```javascript
// medical_records - Flexible medical data
{
  patientId: Number,
  doctorId: Number,
  appointmentId: Number,
  diagnosis: String,
  symptoms: [String],
  vitalSigns: { bp, temp, pulse, weight },
  examination: { general, cardiovascular, respiratory },
  treatmentPlan: String,
  attachments: [{ type, url, name }],
  labResults: [{ testName, result, unit }]
}

// prescriptions - Medication records
{
  medicalRecordId: ObjectId,
  patientId: Number,
  doctorId: Number,
  medications: [{
    name, dosage, frequency, duration, instructions
  }],
  prescribedDate: Date,
  status: String
}

// activity_logs - Audit trail
{
  userId: Number,
  action: String,
  resource: String,
  metadata: Object,
  timestamp: Date
}
```

## 🌱 Database Seeding

The system includes comprehensive seed data:

```bash
# Seed 1000+ records with Vietnamese data
npm run seed
```

**Seeded Data:**
- 1000+ Users (Admin, Doctors, Receptionists, Patients)
- 50+ Doctors across 12 specialties
- 800+ Patients with realistic Vietnamese names
- 500+ Appointments distributed over 3 months
- 300+ Medical Records
- 250+ Prescriptions
- 400+ Invoices

**Default Admin Account:**
```
Email: admin@clinic.com
Password: Admin123!
Role: ADMIN
```

**Test Doctor Account:**
```
Email: doctor@clinic.com
Password: Doctor123!
Role: DOCTOR
```

**Test Patient Account:**
```
Email: patient@clinic.com
Password: Patient123!
Role: PATIENT
```

## 🔐 Security Features

### Password Requirements
- Minimum 6 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number

### JWT Configuration
- Access Token: 15 minutes (configurable)
- Refresh Token: 7 days (configurable)
- Tokens stored hashed in database

### Rate Limiting
- 100 requests per minute per IP
- Configurable via environment variables

### CORS
- Configurable allowed origins
- Credentials support enabled

## 📦 Project Structure

```
src/
├── modules/
│   ├── auth/               # Authentication & JWT
│   ├── users/              # User management
│   ├── patients/           # Patient management
│   ├── doctors/            # Doctor management
│   ├── departments/        # Department management
│   ├── appointments/       # Appointment scheduling
│   ├── medical-records/    # Medical records (MongoDB)
│   ├── prescriptions/      # Prescription management (MongoDB)
│   ├── invoices/           # Billing & payments
│   └── dashboard/          # Analytics & statistics
├── common/
│   ├── decorators/         # Custom decorators
│   ├── filters/            # Exception filters
│   ├── guards/             # Auth guards
│   ├── interceptors/       # Request/Response interceptors
│   └── enums/              # Shared enumerations
├── database/
│   ├── postgres/           # PostgreSQL config
│   ├── mongodb/            # MongoDB config
│   └── seeds/              # Seed scripts
├── config/                 # App configuration
├── app.module.ts
└── main.ts
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📊 Monitoring & Logs

### View Logs
```bash
# Docker logs
docker-compose logs -f api

# Application logs
# Logs are printed to console in development mode
```

### Database Management
- **pgAdmin**: http://localhost:5050 - Manage PostgreSQL
- **Mongo Express**: http://localhost:8081 - Manage MongoDB

## 🚢 Production Deployment

### Environment Variables for Production

```bash
NODE_ENV=production
PORT=3000

# Database URLs (use connection pooling)
POSTGRES_HOST=your-postgres-host
MONGODB_URI=mongodb://your-mongo-host

# Strong secrets (minimum 32 characters)
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars

# Security
BCRYPT_ROUNDS=12
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=50

# CORS
CORS_ORIGIN=https://your-frontend-domain.com
```

### Build for Production
```bash
# Build application
npm run build

# Start production server
npm run start:prod
```

### Docker Production Build
```bash
# Build production image
docker build -t clinic-api:prod --target production .

# Run production container
docker run -d \
  --name clinic-api \
  -p 3000:3000 \
  --env-file .env.production \
  clinic-api:prod
```

## 🔧 Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL connection
docker exec -it clinic_postgres psql -U clinic_user -d clinic_management

# Check MongoDB connection
docker exec -it clinic_mongodb mongosh -u clinic_mongo_user -p mongo_password_2024
```

### Reset Database
```bash
# Stop containers
docker-compose down -v

# Remove volumes
docker volume rm clinic-management-backend_postgres_data
docker volume rm clinic-management-backend_mongodb_data

# Restart
docker-compose up -d
```

### Common Errors

**Port already in use:**
```bash
# Change ports in .env
PORT=3001
POSTGRES_PORT=5433
```

**Permission denied:**
```bash
# Fix file permissions
chmod +x scripts/*.sh
```

## 📝 Development Scripts

```bash
npm run start:dev      # Start development server
npm run build          # Build for production
npm run migration:generate # Generate new migration
npm run migration:run  # Run migrations
npm run seed           # Seed database
npm run lint           # Lint code
npm run format         # Format code with Prettier
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -am 'Add my feature'`
4. Push to branch: `git push origin feature/my-feature`
5. Submit a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For issues and questions:
- Create an issue on GitHub
- Email: support@clinic-system.com
- Documentation: http://localhost:3000/api/docs

---

**Built with ❤️ using NestJS, PostgreSQL, and MongoDB**
