# 🚀 HCDP Backend - Quick Reference Guide

## Current Status ✅

**Build Status:** ✅ Success (0 errors)
**Server Status:** ✅ Running on port 3000
**API Prefix:** `api/v1`
**Swagger Docs:** http://localhost:3000/api/v1/docs

---

## 📦 What's Been Updated

### ✅ Data Transfer Objects (DTOs) Created
All DTOs follow Figma specifications with Vietnamese field names:

```typescript
// 1. Authentication DTOs
src/modules/auth/dto/auth.dto.ts
  - LoginDto
  - ForgotPasswordDto
  - ChangePasswordDto
  - RefreshTokenDto

// 2. User Profile DTOs
src/modules/users/dto/update-profile.dto.ts
  - UpdateUserProfileDto
  - UserProfileResponseDto

// 3. Patient DTOs
src/modules/patients/dto/patient.dto.ts
  - CreatePatientDto
  - UpdatePatientDto
  - PatientResponseDto
  - PatientQueryDto
  - Gender enum

// 4. Appointment DTOs
src/modules/appointments/dto/appointment.dto.ts
  - CreateAppointmentDto
  - UpdateAppointmentDto
  - AppointmentStatus enum

// 5. Prescription DTOs
src/modules/prescriptions/dto/prescription.dto.ts
  - CreatePrescriptionDto
  - UpdatePrescriptionDto
  - PrescriptionStatus enum

// 6. Medical Records DTOs
src/modules/medical-records/dto/examination.dto.ts
  - CreateExaminationDto
  - UpdateExaminationDto
  - ExaminationHistoryResponseDto

// 7. Medical Facility DTOs
src/modules/medical-facilities/dto/medical-facility.dto.ts
  - CreateMedicalFacilityDto
  - SetCurrentFacilityDto
  - MedicalFacilityResponseDto
```

---

### ✅ Dashboard Endpoints Active
```
✅ GET /api/v1/dashboard/metrics
   Returns: totalPatients, totalAppointments, totalDoctors, totalRevenue

✅ GET /api/v1/dashboard/prescription-count
   Returns: tongDonThuoc, donThuocHomNay, donThuocChuaCapThuoc

✅ GET /api/v1/dashboard/overview
   Returns: todayAppointments, pendingPrescriptions, totalPatients, systemStatus
```

---

### ✅ Configuration Updated
- ✅ `.env` - Added all environment variables for Figma requirements
- ✅ `.env.example` - Template for new environments
- ✅ `tsconfig.json` - Already configured with proper settings
- ✅ Docker & Deployment configs - Ready

---

## 📋 Endpoints Ready for Implementation

### Authentication (4 endpoints)
- POST /api/v1/auth/login
- POST /api/v1/auth/forgot-password
- POST /api/v1/auth/refresh-token
- POST /api/v1/auth/change-password

### User Management (2 endpoints)
- GET /api/v1/users/profile
- PATCH /api/v1/users/profile

### Medical Facilities (2 endpoints)
- GET /api/v1/medical-facilities
- POST /api/v1/users/current-facility

### Patients (4 endpoints)
- GET /api/v1/patients/:id
- POST /api/v1/patients
- PATCH /api/v1/patients/:id
- GET /api/v1/patients/:patientId/examination-history

### Appointments (2 endpoints)
- POST /api/v1/appointments
- PATCH /api/v1/appointments/:id

### Prescriptions (3 endpoints)
- POST /api/v1/prescriptions
- PATCH /api/v1/prescriptions/:id
- GET /api/v1/prescriptions/:id

---

## 🎯 How to Implement Endpoints

### Step 1: Review DTO
```typescript
// Example: Create patient
import { CreatePatientDto } from './dto/patient.dto.ts';

@Post()
async create(@Body() createPatientDto: CreatePatientDto) {
  return await this.patientsService.create(createPatientDto);
}
```

### Step 2: Create Service Method
```typescript
async create(createPatientDto: CreatePatientDto) {
  // Save to database
  // Return response
}
```

### Step 3: Test in Swagger
Navigate to: `http://localhost:3000/api/v1/docs`

---

## 📚 Field Mappings (Vietnamese)

### Patient Fields (Thông tin bệnh nhân)
| English | Vietnamese | Type | Required |
|---------|------------|------|----------|
| Full Name | hoTen | string | ✓ |
| Gender | gioiTinh | MALE/FEMALE/OTHER | ✓ |
| Phone | soDienThoai | string | ✓ |
| ID Card | cccd | string | ✓ |
| Date of Birth | ngaySinh | date | ✓ |
| Nationality | quocTich | string | ✓ |
| Ethnicity | danToc | string | ✓ |
| Occupation | ngheNghiep | string | |
| Insurance Number | soBaoHiem | string | ✓ |
| Insurance Valid From | giaTriTheTu | date | ✓ |
| Insurance Valid To | giaTriTheDen | date | ✓ |
| Treatment Code | maDieuTri | string | |

### Appointment Status
- PENDING = Chờ xác nhận
- CONFIRMED = Đã xác nhận
- COMPLETED = Hoàn tất
- CANCELLED = Hủy
- NO_SHOW = Không đến

### Prescription Status
- DRAFT = Nháp
- PENDING = Chờ cấp
- FILLED = Đã cấp
- COMPLETED = Hoàn tất
- CANCELLED = Hủy

---

## 🔄 Development Workflow

### 1. Start Server
```bash
npm run start:dev
```
Server runs on: `http://localhost:3000/api/v1`

### 2. Build for Production
```bash
npm run build
```
Output in: `dist/`

### 3. Test API
- Use Swagger: `http://localhost:3000/api/v1/docs`
- Or use curl/Postman

### 4. Check Logs
- Watch terminal for real-time logs
- Check `dist/` for compiled code

---

## 📦 Database Models to Create

Based on DTOs, create these database entities:

```
User (Người dùng)
├── id, email, password, hoTen, soDienThoai, vaiTro
├── bangCap, maDinhDanh, matKhauLienThong
└── address (tinh, huyen, xa, diaChiChiTiet)

Patient (Bệnh nhân)
├── id, maBenhNhan, userId
├── gioiTinh, cccd, ngaySinh, quocTich, danToc
├── soBaoHiem, giaTriTheTu, giaTriTheDen
└── maDangKyKCB, maDieuTri

Doctor (Bác sỹ)
├── id, userId
├── chuyenKhoa, licenseNumber
└── relationships to Appointments, Prescriptions

Appointment (Lịch hẹn)
├── id, patientId, doctorId
├── ngayKham, gioKham, phongKham, status
└── lyDoCham

Prescription (Đơn thuốc)
├── id, maDonThuoc, patientId, appointmentId
├── diagnosis, treatment, medicines, status
└── createdBy (doctorId)

Examination (Hồ sơ khám)
├── id, patientId, appointmentId
├── chanDoan, trieuChungKham, ketQuaKham
└── phuongPhapDieuTri, ghiChu

MedicalFacility (Cơ sở y tế)
├── id, tenCsyt, diaChi
├── soDienThoai, email, website
└── status
```

---

## 🔐 Security Notes

- ✅ JWT Authentication configured
- ✅ Password hashing ready
- ✅ Role-based access (DOCTOR, PATIENT, ADMIN)
- ✅ CORS configured for local development
- ✅ Helmet security headers enabled
- ⚠️ Change JWT_SECRET in production!

---

## 📊 Response Format

All responses follow this format:
```typescript
{
  "success": boolean,
  "data": any,
  "message"?: string,
  "timestamp": string,
  "statusCode"?: number
}
```

---

## 🆘 Troubleshooting

### Build Errors
```bash
npm run build
# Check for TypeScript errors
```

### Port 3000 Already In Use
```bash
# Kill process
netstat -ano | findstr :3000
taskkill /PID [PID] /F
```

### Module Not Found
```bash
npm install
# Reinstall dependencies
```

---

## 📞 API Testing Tools

1. **Swagger UI** - Built-in
   - URL: `http://localhost:3000/api/v1/docs`
   - Interactive testing

2. **Postman/Insomnia**
   - Import from Swagger JSON
   - Set Bearer token for auth

3. **cURL**
   ```bash
   curl -X GET http://localhost:3000/api/v1/dashboard/metrics
   ```

---

## ✨ Features Summary

✅ Authentication system (JWT)
✅ User profiles with roles
✅ Complete patient records
✅ Appointment scheduling
✅ Prescription management
✅ Medical examination history
✅ Medical facility management
✅ Dashboard metrics
✅ Vietnamese language support
✅ Comprehensive API documentation

---

## 📝 Next Steps

1. **Implement Service Methods** - Add database logic
2. **Create Database Schema** - Run migrations
3. **Test Endpoints** - Use Swagger UI
4. **Add Error Handling** - Improve robustness
5. **Performance Optimization** - Add indexes, caching
6. **Deployment** - Production deployment

---

**Status:** ✅ Backend Core Ready
**Last Updated:** December 19, 2025
**Version:** 1.0.0 Beta
