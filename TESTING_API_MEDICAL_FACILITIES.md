# Medical Facilities API Test Guide

## 📋 Tóm tắt
Đã hoàn thành việc tạo đầy đủ schema, module, controller và service cho Medical Facilities. Dưới đây là hướng dẫn kiểm tra và test API.

## 🚀 Bước 1: Khởi động Docker Containers

```bash
cd C:\Users\Admin\He_thong_phong_kham

# Khởi động PostgreSQL và MongoDB
docker-compose up -d postgres mongo

# Hoặc nếu sử dụng file docker-compose.dev.yml
docker-compose -f docker/docker-compose.dev.yml up -d
```

### Kiểm tra containers đang chạy:
```bash
docker ps
```

## 🔧 Bước 2: Khởi động Server

```bash
# Cách 1: Development mode (có watch)
npm run start:dev

# Cách 2: Production mode
npm start

# Cách 3: Debug mode
npm run start:debug
```

**Dấu hiệu server chạy thành công:**
- Thấy log: `[Nest] ... Starting Nest application...`
- Thấy log: `[Nest] ... Listening on port 3000`
- Hoặc truy cập: http://localhost:3000

## 🧪 Bước 3: Chạy Test API

Tôi đã tạo 2 file test:

### File 1: test-medical-facilities.js (Comprehensive Test)
```bash
node test-medical-facilities.js
```
**Chức năng:**
- ✓ Tạo cơ sở y tế
- ✓ Lấy danh sách (pagination)
- ✓ Tìm kiếm theo ID
- ✓ Tìm kiếm theo mã (code)
- ✓ Tìm kiếm theo từ khóa
- ✓ Cập nhật thông tin
- ✓ Cập nhật trạng thái
- ✓ Lấy thống kê
- ✓ Xóa cơ sở

### File 2: test-medical-facilities-v2.js (Quick Check)
```bash
node test-medical-facilities-v2.js
```
**Chức năng:**
- ✓ Kiểm tra server status
- ✓ Test các endpoints chính
- ✓ Hiển thị API documentation đẹp

## 📌 API Endpoints Reference

### 1. Create Medical Facility
```
POST /medical-facilities
Content-Type: application/json

{
  "maCsyt": "CSYT001",
  "tenCsyt": "Phòng Khám Đa Khoa Hà Nội",
  "diaChi": "123 Đường Trần Hưng Đạo, Hoàn Kiếm, Hà Nội",
  "soDienThoai": "+84912345678",
  "email": "hanoj@phongkham.com",
  "website": "https://hanoj.phongkham.com",
  "hotline": "+84912345678",
  "giamDoc": "Nguyễn Văn A",
  "truongPhong": "Trần Thị B",
  "moTa": "Phòng khám chuyên khoa đa ngành",
  "loaiHinh": "Phòng khám đa khoa",
  "isActive": true
}

Response (201 Created):
{
  "id": "uuid",
  "maCsyt": "CSYT001",
  "tenCsyt": "Phòng Khám Đa Khoa Hà Nội",
  "diaChi": "123 Đường...",
  "soDienThoai": "+84912345678",
  "email": "hanoj@phongkham.com",
  "website": "https://hanoj.phongkham.com",
  "hotline": "+84912345678",
  "giamDoc": "Nguyễn Văn A",
  "truongPhong": "Trần Thị B",
  "moTa": "Phòng khám chuyên khoa đa ngành",
  "loaiHinh": "Phòng khám đa khoa",
  "isActive": true,
  "createdAt": "2025-12-22T...",
  "updatedAt": "2025-12-22T..."
}
```

### 2. Get All Medical Facilities (Pagination)
```
GET /medical-facilities?skip=0&take=10

Response (200 OK):
{
  "data": [
    {
      "id": "uuid",
      "maCsyt": "CSYT001",
      "tenCsyt": "Phòng Khám Đa Khoa Hà Nội",
      ...
    }
  ],
  "total": 100,
  "skip": 0,
  "take": 10
}
```

### 3. Get Medical Facility by ID
```
GET /medical-facilities/:id

Response (200 OK):
{
  "id": "uuid",
  "maCsyt": "CSYT001",
  "tenCsyt": "Phòng Khám Đa Khoa Hà Nội",
  ...
}
```

### 4. Get Medical Facility by Code
```
GET /medical-facilities/code/CSYT001

Response (200 OK):
{
  "id": "uuid",
  "maCsyt": "CSYT001",
  "tenCsyt": "Phòng Khám Đa Khoa Hà Nội",
  ...
}
```

### 5. Search Medical Facilities
```
GET /medical-facilities/search?keyword=Khám

Response (200 OK):
[
  {
    "id": "uuid",
    "maCsyt": "CSYT001",
    "tenCsyt": "Phòng Khám Đa Khoa Hà Nội",
    ...
  }
]
```

### 6. Update Medical Facility
```
PUT /medical-facilities/:id
Content-Type: application/json

{
  "tenCsyt": "Phòng Khám Đa Khoa Mới",
  "email": "new@phongkham.com",
  "hotline": "+84999999999"
}

Response (200 OK):
{
  "id": "uuid",
  "maCsyt": "CSYT001",
  "tenCsyt": "Phòng Khám Đa Khoa Mới",
  ...
}
```

### 7. Update Medical Facility Status
```
PUT /medical-facilities/:id/status
Content-Type: application/json

{
  "isActive": false
}

Response (200 OK):
{
  "id": "uuid",
  "maCsyt": "CSYT001",
  "tenCsyt": "Phòng Khám Đa Khoa Hà Nội",
  "isActive": false,
  ...
}
```

### 8. Get Statistics
```
GET /medical-facilities/statistics

Response (200 OK):
{
  "total": 50,
  "active": 45,
  "inactive": 5
}
```

### 9. Delete Medical Facility
```
DELETE /medical-facilities/:id

Response (204 No Content)
```

## 🏗️ Project Structure

```
src/modules/medical-facilities/
├── entities/
│   └── medical-facility.entity.ts       # Entity cho PostgreSQL
├── dto/
│   └── medical-facility.dto.ts         # DTO cho request/response
├── medical-facilities.module.ts        # NestJS Module
├── medical-facilities.controller.ts    # Controller (endpoints)
└── medical-facilities.service.ts       # Service (business logic)
```

## 📊 Database Schema

**Table:** `co_so_kham_benh`

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NO | Primary Key |
| maCsyt | VARCHAR | NO | Mã cơ sở (unique) |
| tenCsyt | VARCHAR | NO | Tên cơ sở |
| diaChi | VARCHAR | YES | Địa chỉ |
| soDienThoai | VARCHAR | YES | Số điện thoại |
| email | VARCHAR | YES | Email |
| website | VARCHAR | YES | Website |
| hotline | VARCHAR | YES | Hotline |
| giamDoc | VARCHAR | YES | Giám đốc |
| truongPhong | VARCHAR | YES | Trưởng phòng |
| moTa | TEXT | YES | Mô tả |
| loaiHinh | VARCHAR | YES | Loại hình |
| isActive | BOOLEAN | NO | Trạng thái hoạt động |
| createdAt | TIMESTAMP | NO | Ngày tạo |
| updatedAt | TIMESTAMP | NO | Ngày cập nhật |

## 🔍 Swagger Documentation

Truy cập API documentation tại:
```
http://localhost:3000/api/docs
```

Tất cả endpoints đều được documented với Swagger tags:
- ✓ Request/Response models
- ✓ Parameters description
- ✓ Error responses
- ✓ Try it out functionality

## ⚙️ Service Methods

### MedicalFacilitiesService

```typescript
// Tạo cơ sở y tế mới
async create(createMedicalFacilityDto: CreateMedicalFacilityDto): Promise<MedicalFacility>

// Lấy tất cả với phân trang
async findAll(skip: number, take: number): Promise<{data, total, skip, take}>

// Tìm theo ID
async findOne(id: string): Promise<MedicalFacility>

// Tìm theo mã cơ sở
async findByCode(maCsyt: string): Promise<MedicalFacility>

// Tìm kiếm
async search(keyword: string): Promise<MedicalFacility[]>

// Cập nhật
async update(id: string, updateMedicalFacilityDto: UpdateMedicalFacilityDto): Promise<MedicalFacility>

// Xóa
async remove(id: string): Promise<void>

// Cập nhật trạng thái
async updateStatus(id: string, isActive: boolean): Promise<MedicalFacility>

// Lấy thống kê
async getStatistics(): Promise<{total, active, inactive}>
```

## 🐛 Troubleshooting

### Server không khởi động
```bash
# Kiểm tra port 3000 có bị sử dụng không
netstat -ano | findstr :3000

# Kill process trên port 3000 (Windows)
taskkill /PID <PID> /F
```

### Database connection error
```bash
# Kiểm tra Docker containers
docker ps

# View logs
docker logs clinic_postgres

# Restart containers
docker-compose restart postgres mongo
```

### Port 5432 bị sử dụng
```bash
# Thay đổi port trong docker-compose.yml
ports:
  - "5433:5432"  # Sử dụng port 5433

# Update .env
DB_PORT=5433
```

## ✅ Lưu ý quan trọng

1. **Module Import:** PostgresModule phải được import trước MedicalFacilitiesModule trong AppModule
2. **Entity Registration:** MedicalFacility entity phải được register trong TypeOrmModule
3. **Database Initialization:** Schema sẽ được tự động tạo nếu `synchronize: true` trong config
4. **Error Handling:** Tất cả exceptions đều được handle bằng NestJS exception filters

## 📝 Git Commit
```bash
git add .
git commit -m "feat: add complete medical-facilities module with CRUD operations"
git push origin backend
```

Hoàn xong! 🎉
