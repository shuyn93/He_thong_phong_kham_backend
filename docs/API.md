# 📚 Clinic Management System - API Documentation

## Base URL
```
Development: http://localhost:3000/api/v1
Production: https://your-domain.com/api/v1
```

## Authentication

All endpoints (except public ones) require a Bearer token in the Authorization header:

```bash
Authorization: Bearer <access_token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "timestamp": "2024-12-18T10:30:00.000Z"
}
```

### Error Response
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "errors": { ... },
  "timestamp": "2024-12-18T10:30:00.000Z",
  "path": "/api/v1/endpoint"
}
```

---

## 1. Authentication Endpoints

### 1.1 Register
```http
POST /auth/register
```

**Public:** Yes

**Request Body:**
```json
{
  "email": "user@clinic.com",
  "password": "Password123!",
  "fullName": "Nguyễn Văn An",
  "phone": "0912345678",
  "role": "PATIENT"
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "data": {
    "id": 1,
    "email": "user@clinic.com",
    "fullName": "Nguyễn Văn An",
    "phone": "0912345678",
    "role": "PATIENT",
    "isActive": true
  }
}
```

### 1.2 Login
```http
POST /auth/login
```

**Public:** Yes

**Request Body:**
```json
{
  "email": "admin@clinic.com",
  "password": "Password123!"
}
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "admin@clinic.com",
      "fullName": "Quản Trị Viên",
      "role": "ADMIN"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 1.3 Refresh Token
```http
POST /auth/refresh
```

**Public:** Yes

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "accessToken": "new_access_token",
    "refreshToken": "new_refresh_token"
  }
}
```

### 1.4 Logout
```http
POST /auth/logout
```

**Auth Required:** Yes

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "message": "Logged out successfully"
  }
}
```

### 1.5 Change Password
```http
POST /auth/change-password
```

**Auth Required:** Yes

**Request Body:**
```json
{
  "oldPassword": "Password123!",
  "newPassword": "NewPassword123!"
}
```

**Response:** 200 OK

---

## 2. Patient Endpoints

### 2.1 Get All Patients
```http
GET /patients
```

**Auth Required:** Yes  
**Roles:** ADMIN, DOCTOR, RECEPTIONIST

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)
- `search` (string, optional) - Search by name, email, phone, insurance number
- `gender` (enum: MALE|FEMALE|OTHER, optional)
- `sortBy` (string, default: createdAt)
- `sortOrder` (enum: ASC|DESC, default: DESC)

**Example:**
```
GET /patients?page=1&limit=10&search=Nguyễn&gender=MALE
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "data": [
      {
        "id": 1,
        "userId": 51,
        "dateOfBirth": "1990-05-15",
        "gender": "MALE",
        "address": "123 Đường ABC, Quận 1, TP.HCM",
        "insuranceNumber": "BH1234567890",
        "bloodType": "O+",
        "user": {
          "id": 51,
          "email": "patient@email.com",
          "fullName": "Nguyễn Văn An",
          "phone": "0912345678"
        }
      }
    ],
    "meta": {
      "page": 1,
      "limit": 10,
      "total": 800,
      "totalPages": 80
    }
  }
}
```

### 2.2 Get Patient by ID
```http
GET /patients/:id
```

**Auth Required:** Yes  
**Roles:** ADMIN, DOCTOR, RECEPTIONIST, PATIENT (own record)

**Response:** 200 OK

### 2.3 Create Patient
```http
POST /patients
```

**Auth Required:** Yes  
**Roles:** ADMIN, RECEPTIONIST

**Request Body:**
```json
{
  "email": "patient@email.com",
  "password": "Password123!",
  "fullName": "Trần Thị Mai",
  "phone": "0912345678",
  "dateOfBirth": "1990-05-15",
  "gender": "FEMALE",
  "address": "123 Đường ABC, Quận 1, TP.HCM",
  "bloodType": "O+",
  "insuranceNumber": "BH1234567890",
  "emergencyContactName": "Trần Văn Hòa",
  "emergencyContactPhone": "0987654321",
  "allergies": "Penicillin",
  "currentMedications": "None"
}
```

**Response:** 201 Created

### 2.4 Update Patient
```http
PATCH /patients/:id
```

**Auth Required:** Yes  
**Roles:** ADMIN, RECEPTIONIST, PATIENT (own record)

**Request Body:** (All fields optional)
```json
{
  "phone": "0987654321",
  "address": "456 Đường XYZ, Quận 2, TP.HCM",
  "emergencyContactName": "Nguyễn Thị B",
  "emergencyContactPhone": "0912121212"
}
```

**Response:** 200 OK

### 2.5 Delete Patient
```http
DELETE /patients/:id
```

**Auth Required:** Yes  
**Roles:** ADMIN

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "message": "Patient deleted successfully"
  }
}
```

### 2.6 Get Patient Medical History
```http
GET /patients/:id/history
```

**Auth Required:** Yes  
**Roles:** ADMIN, DOCTOR, PATIENT (own record)

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "patientId": 1,
    "medicalHistory": "No major illnesses",
    "allergies": "Penicillin",
    "currentMedications": "None",
    "bloodType": "O+"
  }
}
```

---

## 3. Doctor Endpoints

### 3.1 Get All Doctors
```http
GET /doctors
```

**Public:** Yes (can be restricted)

**Query Parameters:**
- `page`, `limit`, `search`
- `specialty` (enum: GENERAL_PRACTICE, CARDIOLOGY, etc.)
- `departmentId` (number)
- `isAvailable` (boolean)

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "data": [
      {
        "id": 1,
        "specialty": "CARDIOLOGY",
        "licenseNumber": "BS12345678",
        "experience": 10,
        "consultationFee": 500000,
        "isAvailable": true,
        "user": {
          "fullName": "BS. Nguyễn Văn An",
          "email": "doctor@clinic.com",
          "phone": "0912345678"
        },
        "department": {
          "id": 2,
          "name": "Khoa Tim Mạch"
        }
      }
    ],
    "meta": { ... }
  }
}
```

### 3.2 Get Doctor by ID
```http
GET /doctors/:id
```

**Response:** 200 OK

### 3.3 Get Doctor's Schedule
```http
GET /doctors/:id/schedule
```

**Query Parameters:**
- `date` (ISO date string)

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "workingHours": [
      {
        "day": "MONDAY",
        "startTime": "08:00",
        "endTime": "17:00"
      }
    ],
    "appointments": [ ... ]
  }
}
```

---

## 4. Appointment Endpoints

### 4.1 Get All Appointments
```http
GET /appointments
```

**Auth Required:** Yes  
**Roles:** All (filtered by role)

**Query Parameters:**
- `page`, `limit`
- `patientId` (number)
- `doctorId` (number)
- `status` (enum: SCHEDULED, CONFIRMED, IN_PROGRESS, COMPLETED, CANCELLED, NO_SHOW)
- `startDate` (ISO date)
- `endDate` (ISO date)

**Response:** 200 OK

### 4.2 Create Appointment
```http
POST /appointments
```

**Auth Required:** Yes  
**Roles:** ADMIN, RECEPTIONIST, PATIENT

**Request Body:**
```json
{
  "patientId": 1,
  "doctorId": 1,
  "appointmentDate": "2024-12-25T10:00:00Z",
  "duration": 30,
  "reason": "Khám bệnh tổng quát",
  "notes": "Bệnh nhân có tiền sử cao huyết áp"
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "data": {
    "id": 1,
    "patientId": 1,
    "doctorId": 1,
    "appointmentDate": "2024-12-25T10:00:00Z",
    "duration": 30,
    "status": "SCHEDULED",
    "reason": "Khám bệnh tổng quát"
  }
}
```

### 4.3 Update Appointment
```http
PATCH /appointments/:id
```

**Auth Required:** Yes  
**Roles:** ADMIN, RECEPTIONIST, DOCTOR

**Request Body:** (All fields optional)
```json
{
  "appointmentDate": "2024-12-25T14:00:00Z",
  "duration": 45,
  "notes": "Đã xác nhận với bệnh nhân"
}
```

**Response:** 200 OK

### 4.4 Update Appointment Status
```http
PATCH /appointments/:id/status
```

**Auth Required:** Yes  
**Roles:** ADMIN, RECEPTIONIST, DOCTOR

**Request Body:**
```json
{
  "status": "CONFIRMED"
}
```

**Response:** 200 OK

### 4.5 Cancel Appointment
```http
POST /appointments/:id/cancel
```

**Auth Required:** Yes  
**Roles:** ADMIN, RECEPTIONIST, PATIENT (own), DOCTOR

**Request Body:**
```json
{
  "reason": "Bệnh nhân có việc đột xuất"
}
```

**Response:** 200 OK

### 4.6 Get Today's Appointments
```http
GET /appointments/today
```

**Query Parameters:**
- `doctorId` (number, optional)

**Response:** 200 OK

### 4.7 Get Upcoming Appointments (Patient)
```http
GET /appointments/patient/:patientId/upcoming
```

**Response:** 200 OK

---

## 5. Medical Records Endpoints (MongoDB)

### 5.1 Get All Medical Records
```http
GET /medical-records
```

**Auth Required:** Yes  
**Roles:** ADMIN, DOCTOR

**Query Parameters:**
- `page`, `limit`
- `patientId` (number)
- `doctorId` (number)
- `startDate`, `endDate`

**Response:** 200 OK

### 5.2 Create Medical Record
```http
POST /medical-records
```

**Auth Required:** Yes  
**Roles:** DOCTOR

**Request Body:**
```json
{
  "patientId": 1,
  "doctorId": 1,
  "appointmentId": 1,
  "diagnosis": "Cảm cúm thông thường",
  "symptoms": ["Sốt", "Ho", "Đau họng"],
  "vitalSigns": {
    "bloodPressure": "120/80",
    "temperature": 37.5,
    "pulse": 80,
    "respiratoryRate": 18,
    "weight": 65,
    "height": 170
  },
  "examination": {
    "general": "Bệnh nhân tỉnh táo, tiếp xúc tốt",
    "cardiovascular": "Tim đều, không tiếng thổi",
    "respiratory": "Phổi trong, không ran"
  },
  "treatmentPlan": "Nghỉ ngơi, uống thuốc theo đơn",
  "followUpInstructions": "Tái khám sau 1 tuần nếu không thuyên giảm",
  "followUpDate": "2024-12-30T00:00:00Z"
}
```

**Response:** 201 Created

### 5.3 Get Medical Record by ID
```http
GET /medical-records/:id
```

**Response:** 200 OK

### 5.4 Get Patient's Medical Records
```http
GET /medical-records/patient/:patientId
```

**Auth Required:** Yes  
**Roles:** ADMIN, DOCTOR, PATIENT (own records)

**Response:** 200 OK

### 5.5 Get Medical Record by Appointment
```http
GET /medical-records/appointment/:appointmentId
```

**Response:** 200 OK

---

## 6. Prescription Endpoints (MongoDB)

### 6.1 Get All Prescriptions
```http
GET /prescriptions
```

**Auth Required:** Yes  
**Roles:** ADMIN, DOCTOR

**Response:** 200 OK

### 6.2 Create Prescription
```http
POST /prescriptions
```

**Auth Required:** Yes  
**Roles:** DOCTOR

**Request Body:**
```json
{
  "medicalRecordId": "507f1f77bcf86cd799439011",
  "patientId": 1,
  "doctorId": 1,
  "appointmentId": 1,
  "medications": [
    {
      "name": "Paracetamol",
      "genericName": "Acetaminophen",
      "dosage": "500mg",
      "frequency": "3 lần/ngày",
      "duration": "5 ngày",
      "route": "Uống",
      "quantity": 15,
      "instructions": "Uống sau khi ăn"
    },
    {
      "name": "Amoxicillin",
      "dosage": "500mg",
      "frequency": "2 lần/ngày",
      "duration": "7 ngày",
      "route": "Uống",
      "quantity": 14,
      "instructions": "Uống trước khi ăn 30 phút"
    }
  ],
  "instructions": "Uống đủ liều, không tự ý ngừng thuốc",
  "notes": "Tránh uống cùng sữa",
  "expiryDate": "2025-01-18T00:00:00Z"
}
```

**Response:** 201 Created

### 6.3 Get Patient's Prescriptions
```http
GET /prescriptions/patient/:patientId
```

**Response:** 200 OK

---

## 7. Invoice Endpoints

### 7.1 Get All Invoices
```http
GET /invoices
```

**Auth Required:** Yes  
**Roles:** ADMIN, RECEPTIONIST

**Query Parameters:**
- `page`, `limit`
- `patientId` (number)
- `status` (enum: PENDING, PAID, PARTIALLY_PAID, REFUNDED, CANCELLED)
- `startDate`, `endDate`

**Response:** 200 OK

### 7.2 Create Invoice
```http
POST /invoices
```

**Auth Required:** Yes  
**Roles:** ADMIN, RECEPTIONIST

**Request Body:**
```json
{
  "patientId": 1,
  "appointmentId": 1,
  "amount": 1500000,
  "items": [
    {
      "description": "Phí khám bệnh",
      "quantity": 1,
      "unitPrice": 500000,
      "total": 500000
    },
    {
      "description": "Xét nghiệm máu",
      "quantity": 1,
      "unitPrice": 300000,
      "total": 300000
    },
    {
      "description": "Thuốc",
      "quantity": 1,
      "unitPrice": 700000,
      "total": 700000
    }
  ],
  "dueDate": "2024-12-31",
  "notes": "Thanh toán trong vòng 7 ngày"
}
```

**Response:** 201 Created

### 7.3 Update Invoice
```http
PATCH /invoices/:id
```

**Request Body:**
```json
{
  "status": "PAID",
  "paidAmount": 1500000,
  "paymentMethod": "CARD",
  "transactionId": "TXN123456789"
}
```

**Response:** 200 OK

### 7.4 Get Patient's Invoices
```http
GET /invoices/patient/:patientId
```

**Response:** 200 OK

---

## 8. Dashboard Endpoints

### 8.1 Get Overall Statistics
```http
GET /dashboard/stats
```

**Auth Required:** Yes  
**Roles:** ADMIN

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "totalPatients": 800,
    "totalDoctors": 50,
    "totalAppointments": 500,
    "todayAppointments": 15,
    "pendingAppointments": 25,
    "totalRevenue": 150000000,
    "monthlyRevenue": 25000000,
    "appointmentsByStatus": {
      "SCHEDULED": 100,
      "CONFIRMED": 80,
      "COMPLETED": 300,
      "CANCELLED": 20
    }
  }
}
```

### 8.2 Get Today's Appointments (Dashboard)
```http
GET /dashboard/appointments/today
```

**Response:** 200 OK

### 8.3 Get Revenue Analytics
```http
GET /dashboard/revenue
```

**Query Parameters:**
- `startDate` (ISO date)
- `endDate` (ISO date)
- `groupBy` (enum: day, week, month)

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "totalRevenue": 150000000,
    "paidAmount": 120000000,
    "pendingAmount": 30000000,
    "breakdown": [
      {
        "date": "2024-12-01",
        "revenue": 5000000,
        "appointments": 20
      }
    ]
  }
}
```

### 8.4 Get New Patient Registrations
```http
GET /dashboard/patients/new
```

**Query Parameters:**
- `days` (number, default: 30)

**Response:** 200 OK

---

## Error Codes

| Status Code | Description |
|------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid or expired token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Resource already exists |
| 422 | Unprocessable Entity - Validation failed |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |

---

## Rate Limiting

- **Limit:** 100 requests per minute per IP
- **Headers:**
  - `X-RateLimit-Limit`: Total requests allowed
  - `X-RateLimit-Remaining`: Requests remaining
  - `X-RateLimit-Reset`: Time when limit resets

---

## Testing with cURL

### Login Example
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@clinic.com",
    "password": "Password123!"
  }'
```

### Get Patients with Auth
```bash
curl -X GET http://localhost:3000/api/v1/patients?page=1&limit=10 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Create Appointment
```bash
curl -X POST http://localhost:3000/api/v1/appointments \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "patientId": 1,
    "doctorId": 1,
    "appointmentDate": "2024-12-25T10:00:00Z",
    "duration": 30,
    "reason": "Khám bệnh tổng quát"
  }'
```

---

For more examples and interactive testing, use the Swagger documentation at:
**http://localhost:3000/api/v1/docs**
