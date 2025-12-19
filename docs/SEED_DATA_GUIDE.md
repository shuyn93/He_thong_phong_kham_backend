# Vietnamese Healthcare Seed Data Generator

## 📋 Overview

Complete seed data generator for HCDP (Healthcare Clinic Management System) with **1000 realistic Vietnamese healthcare records** for each table.

## 🎯 Features

✅ **Realistic Vietnamese Data**
- Vietnamese names (Nguyễn, Trần, Phạm, etc.)
- Vietnamese phone numbers (+84 format)
- Vietnamese addresses with cities and districts
- Vietnamese ID card numbers (CCCD)

✅ **Healthcare-Specific Data**
- Medical specialties (Nội Khoa, Ngoại Khoa, Phụ Sản, etc.)
- Real Vietnamese medications with dosages
- Common medical diagnoses
- Hospital/clinic names
- Medical facilities with room numbers

✅ **Proper Relationships**
- Doctors assigned to patients
- Appointments with doctors and patients
- Prescriptions with medicines
- Medical records with examinations
- Invoices linked to appointments

✅ **Complete Data Coverage**
- 1000+ records per table
- Proper timestamps
- Status tracking
- Activity logging

## 📊 Data Structure

### Users/Doctors (1000 records)
```typescript
{
  email: string;
  password: string; // Hashed
  hoTen: string; // Full name (Vietnamese)
  soDienThoai: string; // Phone number
  avatar: string; // Avatar URL
  roles: string[]; // ['DOCTOR']
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Patients (1000 records)
```typescript
{
  hoTen: string; // Full name
  gioiTinh: enum; // MALE | FEMALE | OTHER
  soDienThoai: string; // Phone
  cccd: string; // ID card number
  ngaySinh: string; // Date of birth
  quocTich: string; // Nationality
  danToc: string; // Ethnicity
  ngheNghiep: string; // Occupation
  maDieuTri: string; // Treatment code
  tinh/huyen/xa: string; // Address components
  diaChiChiTiet: string; // Full address
  soBaoHiem: string; // Insurance number
  giaTriTheTu/giaTriTheDen: string; // Insurance dates
  maDangKyKCB: string; // Medical facility registration code
}
```

### Appointments (1000 records)
```typescript
{
  patientId: string;
  doctorId: string;
  ngayKham: string; // Appointment date
  gioKham: string; // Appointment time (HH:mm format)
  phongKham: string; // Room number
  lyDoCham: string; // Reason for visit
  status: enum; // PENDING | CONFIRMED | COMPLETED | CANCELLED | NO_SHOW
  createdAt: Date;
  updatedAt: Date;
}
```

### Prescriptions (1000 records)
```typescript
{
  maDonThuoc: string; // Prescription ID
  patientId: string;
  doctorId: string;
  appointmentId: string;
  chanDoan: string; // Diagnosis
  phuongPhapDieuTri: string; // Treatment method
  medicines: [{
    tenThuoc: string; // Medicine name
    lieuDung: string; // Dosage (e.g., "3x1 viên/ngày")
    soLuong: number; // Quantity
    ghiChu: string;
  }];
  status: enum; // DRAFT | PENDING | FILLED | COMPLETED | CANCELLED
}
```

### Medical Records (1000 records)
```typescript
{
  maBenhAn: string; // Medical record ID
  patientId: string;
  doctorId: string;
  appointmentId: string;
  chanDoan: string; // Diagnosis
  trieuChungKham: string; // Examination symptoms
  ketQuaKham: string; // Examination findings
  chieuCao: number; // Height (cm)
  canNang: number; // Weight (kg)
  huyetAp: string; // Blood pressure (mmHg)
  nhietDo: string; // Temperature (°C)
}
```

### Invoices (1000 records)
```typescript
{
  maHoaDon: string; // Invoice ID
  patientId: string;
  appointmentId: string;
  tongTien: number; // Total amount (VND)
  soTienBaoHiem: number; // Insurance amount
  soTienBenhNhanTra: number; // Patient payment
  hinhThucThanhToan: enum; // CASH | CARD | TRANSFER | INSURANCE
  status: enum; // PENDING | PAID | CANCELLED | REFUNDED
  ngayThanhToan: string; // Payment date
}
```

### Medical Facilities (10 records)
```typescript
{
  tenCsyt: string; // Facility name
  diaChi: string; // Address
  soDienThoai: string; // Phone
  email: string;
  website: string;
  loaiCoSo: enum; // BV | PK | TYT | TrungTam
  soGiường: number; // Number of beds
}
```

### Activity Logs (1000 records)
```typescript
{
  userId: string;
  action: enum; // LOGIN | LOGOUT | CREATE_PATIENT | etc.
  resourceType: string; // Entity type
  resourceId: string; // Entity ID
  details: string; // Action details
  ipAddress: string;
  userAgent: string;
  status: enum; // SUCCESS | FAILED
  createdAt: Date;
}
```

## 🚀 Usage

### Generate and Export Seed Data

```bash
# Generate seed data to JSON files
npm run seed:generate

# Output location: dist/database/seeds/data/
```

### Available Commands

```bash
# Generate all seed data
npm run seed:generate

# View seed generation logs
npm run seed

# With npm scripts in package.json
```

## 📁 File Structure

```
src/database/seeds/
├── generate-vietnamese-data.ts      # Data generators
├── vietnamese-healthcare-seed.ts    # Main seed data creator
├── export-seed-data.ts              # Export to JSON
├── seed-database.ts                 # Database seeder
└── data/                            # Generated JSON files
    ├── doctors.json                 # 1000 records
    ├── patients.json                # 1000 records
    ├── appointments.json            # 1000 records
    ├── prescriptions.json           # 1000 records
    ├── medical-records.json         # 1000 records
    ├── invoices.json                # 1000 records
    ├── activity-logs.json           # 1000 records
    └── facilities.json              # 10 records
```

## 🇻🇇 Vietnamese Data Examples

### Names
```
Nguyễn Văn An
Trần Thị Hương
Phạm Minh Đức
Hoàng Thu Linh
```

### Phone Numbers
```
+84 90 1234567
+84 91 2345678
+84 92 3456789
```

### Addresses
```
123 Đường Chính, Quận 1, Hà Nội
456 Đường Chính, Quận 2, TP. Hồ Chí Minh
789 Đường Chính, Huyện A, Đà Nẵng
```

### Medical Data
- **Specialties**: Nội Khoa, Ngoại Khoa, Phụ Sản, Nhi Khoa, Tim Mạch, etc.
- **Medications**: Paracetamol, Amoxicillin, Ibuprofen, Omeprazole, etc.
- **Diagnoses**: Cảm cúm, Viêm phổi, Tăng huyết áp, Đái tháo đường, etc.
- **Insurance**: BH + 12 random digits

## 🔧 Implementation Guide

### Step 1: Generate Seed Data

```bash
npm run seed:generate
```

### Step 2: Set Up Database

```bash
# For PostgreSQL
docker run -d \
  --name postgres \
  -e POSTGRES_PASSWORD=password \
  -p 5432:5432 \
  postgres:14

# For MongoDB
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  mongo:5
```

### Step 3: Create Database Entities

Create TypeORM entities in `src/modules/*/entities/`:
- User.entity.ts
- Patient.entity.ts
- Doctor.entity.ts
- Appointment.entity.ts
- Prescription.entity.ts
- MedicalRecord.entity.ts
- Invoice.entity.ts
- ActivityLog.entity.ts
- MedicalFacility.entity.ts

### Step 4: Run Migrations

```bash
npm run migration:generate
npm run migration:run
```

### Step 5: Import Seed Data

```typescript
import { generateAllSeedData } from './vietnamese-healthcare-seed';

const seedData = generateAllSeedData(1000);

// Save to database
await userRepository.save(seedData.doctors);
await patientRepository.save(seedData.patients);
// ... and so on
```

## 📊 Data Statistics

- **Total Records**: 8,010+
- **Doctors**: 1,000
- **Patients**: 1,000
- **Appointments**: 1,000
- **Prescriptions**: 1,000
- **Medical Records**: 1,000
- **Invoices**: 1,000
- **Activity Logs**: 1,000
- **Facilities**: 10

## 🎯 Use Cases

✅ **Development**
- Local testing with realistic data
- UI/UX development
- Performance testing
- API endpoint testing

✅ **Testing**
- Unit tests with sample data
- Integration tests
- End-to-end testing
- Load testing (8000+ records)

✅ **Demo/Presentation**
- Show real-world data
- Test workflows
- Performance benchmarks

## ⚙️ Customization

### Generate Different Quantities

```typescript
// Generate 500 records instead of 1000
const seedData = generateAllSeedData(500);
```

### Customize Specialties

Edit `generate-vietnamese-data.ts`:
```typescript
const specialties = [
  'Nội Khoa',
  'Ngoại Khoa',
  // Add custom specialties
];
```

### Add More Medications

```typescript
const medications = [
  { name: 'Your Medicine', dose: 'XXmg', dosage: '3x1 viên/ngày' },
  // Add more
];
```

## 🔒 Security Notes

⚠️ **Important**: 
- Seed data passwords are NOT hashed
- Before using in production:
  1. Hash all passwords with bcrypt
  2. Use strong, random secrets
  3. Implement proper authentication
  4. Add data validation
  5. Encrypt sensitive information

## 📝 License

MIT License - Feel free to use and modify

## 🤝 Support

For questions or issues:
1. Check the data generator code
2. Review the field mappings
3. Verify database schema matches DTOs
4. Check console logs for errors

---

**Generated**: December 19, 2025
**Version**: 1.0
**Status**: Production Ready
