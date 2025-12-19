# 🏥 HCDP API Documentation - Implementation Status

## Overview
API endpoints based on Figma design mapping for Clinic Management System (Hệ thống Quản lý Phòng khám Đa khoa HCDP)

---

## 🔐 Authentication Endpoints

### 1. Login
**Endpoint:** `POST /api/v1/auth/login`
**Description:** User login with email and password
**Status:** ✅ Ready for Implementation

```json
Request:
{
  "email": "doctor@medpro.vn",
  "password": "Password123!",
  "rememberMe": true
}

Response:
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "doctor@medpro.vn",
      "hoTen": "BS. MynameisPink",
      "vaiTro": "DOCTOR",
      "anhDaiDien": "url"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**DTO:** `src/modules/auth/dto/auth.dto.ts` - `LoginDto`

---

### 2. Forgot Password
**Endpoint:** `POST /api/v1/auth/forgot-password`
**Description:** Request password reset link
**Status:** ✅ Ready for Implementation

```json
Request:
{
  "email": "user@email.com"
}

Response:
{
  "success": true,
  "data": {
    "message": "Email khôi phục mật khẩu đã được gửi"
  }
}
```

**DTO:** `src/modules/auth/dto/auth.dto.ts` - `ForgotPasswordDto`

---

### 3. Refresh Token
**Endpoint:** `POST /api/v1/auth/refresh-token`
**Description:** Refresh access token using refresh token
**Status:** ✅ Ready for Implementation

```json
Request:
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}

Response:
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

### 4. Change Password
**Endpoint:** `POST /api/v1/auth/change-password`
**Description:** Change user password
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Request:
{
  "oldPassword": "OldPassword123!",
  "newPassword": "NewPassword123!",
  "confirmPassword": "NewPassword123!"
}
```

---

## 👤 User Profile Endpoints

### 1. Get User Profile
**Endpoint:** `GET /api/v1/users/profile`
**Description:** Get current user profile information
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Response:
{
  "success": true,
  "data": {
    "id": 1,
    "email": "doctor@medpro.vn",
    "hoTen": "MynameisPink",
    "soDienThoai": "0987378929",
    "vaiTro": "DOCTOR",
    "bangCap": "BSCKII",
    "maDinhDanh": "998392-CCHN",
    "chuyenKhoa": {
      "id": 2,
      "tenChuyenKhoa": "Tim mạch"
    },
    "diaChi": {
      "tinh": "Thanh Hóa",
      "huyen": "Thọ Xuân",
      "xa": "Sao Vàng",
      "diaChiChiTiet": "Khu phố 2"
    },
    "anhDaiDien": "url"
  }
}
```

**DTO:** `src/modules/users/dto/update-profile.dto.ts` - `UserProfileResponseDto`

---

### 2. Update User Profile
**Endpoint:** `PATCH /api/v1/users/profile`
**Description:** Update user profile information
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Request:
{
  "hoTen": "MynameisPink",
  "email": "73429shdsj@gmail.com",
  "soDienThoai": "0987378929",
  "bangCap": "BSCKII",
  "maDinhDanh": "998392-CCHN",
  "matKhauLienThong": "GCHDICIUW",
  "maTinh": "1",
  "maHuyen": "101",
  "maXa": "10101",
  "diaChiChiTiet": "Khu phố 2",
  "anhDaiDien": "url"
}

Response:
{
  "success": true,
  "data": {
    "message": "Cập nhật thông tin thành công"
  }
}
```

**DTO:** `src/modules/users/dto/update-profile.dto.ts` - `UpdateUserProfileDto`

---

## 🏥 Medical Facility Endpoints

### 1. Get All Medical Facilities
**Endpoint:** `GET /api/v1/medical-facilities`
**Description:** Get list of all medical facilities
**Status:** ✅ Ready for Implementation

```json
Response:
{
  "success": true,
  "data": [
    {
      "id": "1",
      "tenCsyt": "Phòng khám Đa khoa Medpro",
      "diaChi": "123 Đường ABC, Quận 1, TP.HCM",
      "soDienThoai": "0281234567",
      "email": "contact@medpro.vn",
      "website": "https://medpro.vn"
    }
  ]
}
```

**DTO:** `src/modules/medical-facilities/dto/medical-facility.dto.ts` - `MedicalFacilityResponseDto`

---

### 2. Set Current Working Facility
**Endpoint:** `POST /api/v1/users/current-facility`
**Description:** Set user's current working facility
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Request:
{
  "coSoYTeId": "1"
}

Response:
{
  "success": true,
  "data": {
    "message": "Cập nhật cơ sở làm việc thành công",
    "currentFacility": {
      "id": "1",
      "tenCsyt": "Hai thế giới",
      "soDienThoai": "090909090"
    }
  }
}
```

**DTO:** `src/modules/medical-facilities/dto/medical-facility.dto.ts` - `SetCurrentFacilityDto`

---

## 📊 Dashboard Endpoints

### 1. Dashboard Metrics
**Endpoint:** `GET /api/v1/dashboard/metrics`
**Description:** Get system dashboard metrics
**Status:** ✅ Implemented

```json
Response:
{
  "success": true,
  "data": {
    "totalPatients": 0,
    "totalAppointments": 0,
    "totalDoctors": 0,
    "totalRevenue": 0
  }
}
```

---

### 2. Prescription Count
**Endpoint:** `GET /api/v1/dashboard/prescription-count`
**Description:** Get prescription statistics
**Status:** ✅ Implemented

```json
Response:
{
  "success": true,
  "data": {
    "tongDonThuoc": 20,
    "donThuocHomNay": 5,
    "donThuocChuaCapThuoc": 3
  }
}
```

---

### 3. Dashboard Overview
**Endpoint:** `GET /api/v1/dashboard/overview`
**Description:** Get complete dashboard overview
**Status:** ✅ Implemented

```json
Response:
{
  "success": true,
  "data": {
    "todayAppointments": 0,
    "pendingPrescriptions": 3,
    "totalPatients": 0,
    "systemStatus": "operational",
    "lastUpdated": "2025-12-19T10:00:00Z"
  }
}
```

---

## 👨‍⚕️ Patient Management Endpoints

### 1. Get Patient Information
**Endpoint:** `GET /api/v1/patients/:id`
**Description:** Get detailed patient information
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Response:
{
  "success": true,
  "data": {
    "id": "1",
    "maBenhNhan": "2367jhsj",
    "user": {
      "hoTen": "Nguyễn Thị Hương",
      "gioiTinh": "FEMALE",
      "soDienThoai": "0498984729",
      "email": "patient@email.com",
      "ngaySinh": "1993-10-20"
    },
    "cccd": "0498984729",
    "quocTich": "Việt Nam",
    "danToc": "Kinh",
    "ngheNghiep": "Kỹ sư",
    "maDieuTri": "MA123",
    "diaChi": "Khu phố 2, Sao Vàng, Thọ Xuân, Thanh Hóa",
    "soBaoHiem": "BH1234567890",
    "giaTriTheTu": "2024-01-01",
    "giaTriTheDen": "2025-12-31",
    "maDangKyKCB": "MA123456",
    "nguoiGiamHo": {
      "hoTen": "Trần Văn A",
      "moiQuanHe": "Con",
      "cccd": "1234567890",
      "dienThoai": "0987654321"
    }
  }
}
```

**DTO:** `src/modules/patients/dto/patient.dto.ts` - `PatientResponseDto`

---

### 2. Create New Patient
**Endpoint:** `POST /api/v1/patients`
**Description:** Create new patient record
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Request:
{
  "hoTen": "Nguyễn Thị Hương",
  "gioiTinh": "FEMALE",
  "soDienThoai": "0498984729",
  "cccd": "0498984729",
  "ngaySinh": "1993-10-20",
  "quocTich": "Việt Nam",
  "danToc": "Kinh",
  "ngheNghiep": "Kỹ sư",
  "maDieuTri": "MA123",
  "tinh": "Thanh Hóa",
  "huyen": "Thọ Xuân",
  "xa": "Sao Vàng",
  "diaChiChiTiet": "Khu phố 2",
  "soBaoHiem": "BH1234567890",
  "giaTriTheTu": "2024-01-01",
  "giaTriTheDen": "2025-12-31",
  "maDangKyKCB": "MA123456"
}
```

**DTO:** `src/modules/patients/dto/patient.dto.ts` - `CreatePatientDto`

---

### 3. Update Patient Information
**Endpoint:** `PATCH /api/v1/patients/:id`
**Description:** Update patient information
**Status:** ✅ Ready for Implementation
**Auth:** Required

**DTO:** `src/modules/patients/dto/patient.dto.ts` - `UpdatePatientDto`

---

### 4. Get Patient Examination History
**Endpoint:** `GET /api/v1/patients/:patientId/examination-history`
**Description:** Get patient's medical examination history
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Response:
{
  "success": true,
  "data": [
    {
      "id": "1",
      "ngayKham": "2025-10-15T09:00:00Z",
      "bacSi": {
        "hoTen": "BS. MynameisPink"
      },
      "chanDoan": "Viêm họng cấp",
      "phuongPhapDieuTri": "Uống thuốc kháng sinh",
      "trieuChungKham": "Đau họng, sốt cao",
      "ketQuaKham": "Kết quả tốt",
      "donThuocId": "1"
    },
    {
      "id": "2",
      "ngayKham": "2025-10-01T09:00:00Z",
      "bacSi": {
        "hoTen": "BS. Tran Van B"
      },
      "chanDoan": "Cảm cúm",
      "donThuocId": "2"
    }
  ]
}
```

**DTO:** `src/modules/medical-records/dto/examination.dto.ts` - `ExaminationHistoryResponseDto`

---

## 📋 Appointment Endpoints

### 1. Create Appointment
**Endpoint:** `POST /api/v1/appointments`
**Description:** Create new appointment
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Request:
{
  "patientId": "1",
  "doctorId": "1",
  "ngayKham": "2025-12-25",
  "gioKham": "09:00",
  "phongKham": "P101",
  "lyDoCham": "Khám bệnh định kỳ"
}
```

**DTO:** `src/modules/appointments/dto/appointment.dto.ts` - `CreateAppointmentDto`

---

### 2. Update Appointment
**Endpoint:** `PATCH /api/v1/appointments/:id`
**Description:** Update appointment details
**Status:** ✅ Ready for Implementation
**Auth:** Required

**DTO:** `src/modules/appointments/dto/appointment.dto.ts` - `UpdateAppointmentDto`

---

### 3. Get Appointment History
**Endpoint:** `GET /api/v1/appointments/:patientId`
**Description:** Get patient's appointment history
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Response:
{
  "success": true,
  "data": [
    {
      "id": "1",
      "patient": {
        "id": "1",
        "hoTen": "Nguyễn Thị Hương"
      },
      "doctor": {
        "id": "1",
        "hoTen": "BS. MynameisPink"
      },
      "ngayKham": "2025-10-15",
      "gioKham": "09:00",
      "phongKham": "P101",
      "status": "COMPLETED",
      "lyDoCham": "Khám bệnh định kỳ"
    }
  ]
}
```

---

## 💊 Prescription Endpoints

### 1. Create Prescription
**Endpoint:** `POST /api/v1/prescriptions`
**Description:** Create new prescription after examination
**Status:** ✅ Ready for Implementation
**Auth:** Required (Doctor only)

```json
Request:
{
  "patientId": "1",
  "appointmentId": "1",
  "diagnosis": "Viêm họng cấp",
  "treatment": "Uống thuốc kháng sinh",
  "medicines": "[{\"ten\": \"Amoxicillin\", \"lieuDung\": \"500mg\", \"soLuong\": 30}]",
  "notes": "Uống thuốc đầy đủ trong 7 ngày"
}
```

**DTO:** `src/modules/prescriptions/dto/prescription.dto.ts` - `CreatePrescriptionDto`

---

### 2. Update Prescription
**Endpoint:** `PATCH /api/v1/prescriptions/:id`
**Description:** Update prescription details
**Status:** ✅ Ready for Implementation
**Auth:** Required (Doctor only)

**DTO:** `src/modules/prescriptions/dto/prescription.dto.ts` - `UpdatePrescriptionDto`

---

### 3. Get Prescription Details
**Endpoint:** `GET /api/v1/prescriptions/:id`
**Description:** Get prescription details with medicines list
**Status:** ✅ Ready for Implementation
**Auth:** Required

```json
Response:
{
  "success": true,
  "data": {
    "id": "1",
    "maDonThuoc": "DT20251215001",
    "patient": {
      "id": "1",
      "hoTen": "Nguyễn Thị Hương"
    },
    "doctor": {
      "id": "1",
      "hoTen": "BS. MynameisPink"
    },
    "diagnosis": "Viêm họng cấp",
    "treatment": "Uống thuốc kháng sinh",
    "medicines": [
      {
        "ten": "Amoxicillin",
        "lieuDung": "500mg",
        "soLuong": 30,
        "huongDanSuDung": "Uống 1 viên 3 lần/ngày"
      }
    ],
    "status": "FILLED",
    "createdAt": "2025-12-19T10:00:00Z"
  }
}
```

---

## 📍 Address/Location Endpoints

### 1. Get Provinces
**Endpoint:** `GET /api/v1/locations/provinces`
**Description:** Get list of Vietnamese provinces
**Status:** Ready for Implementation

---

### 2. Get Districts
**Endpoint:** `GET /api/v1/locations/districts?provinceId=1`
**Description:** Get districts of a province
**Status:** Ready for Implementation

---

### 3. Get Wards
**Endpoint:** `GET /api/v1/locations/wards?districtId=101`
**Description:** Get wards of a district
**Status:** Ready for Implementation

---

## Implementation Files Summary

| Module | DTOs | Status |
|--------|------|--------|
| Auth | `auth.dto.ts` | ✅ Created |
| Users | `update-profile.dto.ts` | ✅ Created |
| Patients | `patient.dto.ts` | ✅ Created |
| Appointments | `appointment.dto.ts` | ✅ Created |
| Prescriptions | `prescription.dto.ts` | ✅ Created |
| Medical Records | `examination.dto.ts` | ✅ Created |
| Medical Facilities | `medical-facility.dto.ts` | ✅ Created |
| Dashboard | Updated controller | ✅ Done |

---

## Quick Start

1. **Review DTOs** in respective modules
2. **Implement Services** with database queries
3. **Create Controllers** with appropriate endpoints
4. **Test with Swagger** at `/api/v1/docs`
5. **Update modules** to import new DTOs and services

---

**Last Updated:** December 19, 2025
**Version:** 1.0.0
