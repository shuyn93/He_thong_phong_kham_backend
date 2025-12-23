# Clinic Management System Backend

A comprehensive, production-ready clinic management system built with NestJS, combining PostgreSQL and MongoDB databases with modern DevOps practices.

## 🎯 Features

- **User Authentication & Authorization**: JWT-based authentication with role-based access control (RBAC)
- **Patient Management**: Complete patient information system with health insurance tracking
- **Doctor Management**: Doctor profiles, specialization, and license tracking
- **Appointment Scheduling**: Full appointment lifecycle management with status tracking
- **Medical Records**: Electronic medical records system with diagnosis and treatment tracking
- **Prescription Management**: Digital prescription system with medication details
- **Invoice & Payment Management**: Complete billing and payment processing system
- **Dashboard Analytics**: Real-time metrics and analytics
- **Multi-Database Support**: PostgreSQL for relational data, MongoDB for unstructured data
- **API Documentation**: Auto-generated Swagger documentation
- **Security**: Rate limiting, input validation, CORS support, helmet protection
- **Seeding**: Pre-populated database with sample data for testing

## 🛠️ Tech Stack

- **Framework**: NestJS 10+
- **Language**: TypeScript
- **Databases**: 
  - PostgreSQL (Relational data)
  - MongoDB (Document storage)
- **ORM**: TypeORM, Mongoose
- **Authentication**: JWT, Passport.js
- **API Documentation**: Swagger/OpenAPI
- **Containerization**: Docker, Docker Compose
- **Security**: Helmet, Rate Limiting

## 📁 Project Structure

```
src/
├── modules/              # Feature modules
│   ├── auth/            # Authentication & authorization
│   ├── users/           # User management
│   ├── patients/        # Patient management
│   ├── doctors/         # Doctor management
│   ├── departments/     # Department management
│   ├── appointments/    # Appointment scheduling
│   ├── medical-records/ # Medical records (MongoDB)
│   ├── prescriptions/   # Prescriptions (MongoDB)
│   ├── invoices/        # Invoicing & payments
│   └── dashboard/       # Analytics & dashboards
├── common/              # Shared resources
│   ├── decorators/      # Custom decorators
│   ├── filters/         # Exception filters
│   ├── guards/          # Auth guards
│   ├── interceptors/    # Response interceptors
│   ├── enums/           # Shared enums
│   ├── interfaces/      # Shared interfaces
│   └── utils/           # Utility functions
├── config/              # Configuration files
├── database/            # Database setup & seeds
│   ├── postgres/        # PostgreSQL config
│   ├── mongodb/         # MongoDB config
│   ├── migrations/      # Database migrations
│   └── seeds/           # Seed scripts
├── app.module.ts        # Root module
└── main.ts              # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- PostgreSQL 12+
- MongoDB 5+
- Docker & Docker Compose (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd clinic-management-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials and configuration
   ```

4. **Start databases**
   ```bash
   docker-compose up -d postgres mongo
   ```

5. **Run migrations**
   ```bash
   npm run typeorm migration:run
   ```

6. **Seed database**
   ```bash
   npm run seed
   ```

7. **Start the application**
   ```bash
   npm run start:dev
   ```

The API will be available at `http://localhost:3000/api/v1`

## 📚 API Documentation

Once the application is running, visit the Swagger documentation at:
```
http://localhost:3000/api/v1/docs
```

## 🔑 Test Credentials

After seeding the database:
- **Admin**: `admin@clinic.com` / `Password123!`
- **Doctor**: `doctor1@clinic.com` / `Password123!`

## 📝 Available Scripts

```bash
# Development
npm run start:dev      # Start in watch mode

# Production
npm run build          # Build the application
npm run start          # Start production build

# Database
npm run typeorm migration:generate -- -n MigrationName
npm run typeorm migration:run
npm run seed           # Run seed script

# Testing
npm run test           # Unit tests
npm run test:e2e       # E2E tests
npm run test:cov       # Coverage report

# Linting
npm run lint           # Run ESLint
npm run format         # Format with Prettier
```

## 🐳 Docker Deployment

### Using Docker Compose

```bash
# Development environment
docker-compose -f docker-compose.dev.yml up -d

# Production environment
docker-compose up -d
```

### Building Docker Image

```bash
docker build -t clinic-management-backend:latest .
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevent abuse with configurable rate limiting
- **CORS**: Controlled cross-origin resource sharing
- **Input Validation**: Comprehensive DTO validation
- **Helmet**: HTTP header security
- **Role-Based Access Control**: Fine-grained permission system

## 📊 Database Schema

### PostgreSQL Tables
- users
- patients
- doctors
- departments
- appointments
- invoices

### MongoDB Collections
- medical_records
- prescriptions
- activity_logs

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run specific test file
npm run test -- users.service

# Generate coverage report
npm run test:cov

# Run E2E tests
npm run test:e2e
```

## 🔄 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh access token

### Users
- `GET /users` - List all users
- `GET /users/:id` - Get user details
- `POST /users` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Patients
- `GET /patients` - List all patients
- `POST /patients` - Create new patient
- `GET /patients/:id` - Get patient details
- `PUT /patients/:id` - Update patient
- `DELETE /patients/:id` - Delete patient

### Doctors
- `GET /doctors` - List all doctors
- `POST /doctors` - Create new doctor
- `GET /doctors/:id` - Get doctor details
- `PUT /doctors/:id` - Update doctor
- `DELETE /doctors/:id` - Delete doctor

### Appointments
- `GET /appointments` - List all appointments
- `POST /appointments` - Create appointment
- `GET /appointments/:id` - Get appointment details
- `PUT /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Cancel appointment

### Medical Records
- `GET /medical-records` - List medical records
- `POST /medical-records` - Create medical record
- `GET /medical-records/:id` - Get record details
- `PUT /medical-records/:id` - Update record

### Dashboard
- `GET /dashboard/metrics` - Get analytics metrics

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please send your email to us or open an issue in the repository.

## 📞 Contact

- **Project Lead**: Phuong Nguyen Thu
- **Email**: shuynparson12022004@gmail.com
- **Repository**: https://github.com/kidokyubi/He_thong_phong_kham.git