# Medical Facilities Module - Complete Setup

## 🎯 Trả Lời Câu Hỏi: "Dữ Liệu Trống Sao Mà Test Được?"

**Câu trả lời:** Dữ liệu KHÔNG trống! Đã có sẵn **100+ cơ sở y tế** trong file seed data.

```
✓ File: seeds_data_complete/postgresql/co_so_kham_benh.json
✓ Số lượng: 100 cơ sở y tế
✓ Các loại: Bệnh viện, Phòng khám đa khoa, Phòng khám chuyên khoa, Trạm Y tế
✓ Dữ liệu: Tên, mã, địa chỉ, điện thoại, email, loại hình, trạng thái
```

## 📊 Dữ Liệu Seed Sẵn Có

### Mẫu dữ liệu:
```json
{
  "code": "CSYT00001",
  "name": "Phòng Khám Đa Khoa Hạ Long 1",
  "type": "Trạm Y Tế",
  "phone": "0887701114",
  "email": "facility0@yahoo.com",
  "address": "363 Đường ABC",
  "status": "ACTIVE"
}
```

### Loại hình cơ sở:
- Bệnh Viện
- Phòng Khám Đa Khoa
- Phòng Khám Chuyên Khoa
- Trạm Y Tế

## 🚀 Quick Start (5 Bước)

### 1️⃣ Khởi động Database
```bash
docker-compose up -d postgres mongo
Start-Sleep -Seconds 10
```

### 2️⃣ Import Seed Data (100 cơ sở y tế)
```bash
node quick-seed-medical-facilities.js
```

### 3️⃣ Khởi động Server
```bash
npm start
```

### 4️⃣ Test API
```bash
node test-with-seed-data.js
```

### 5️⃣ Swagger Documentation
```
http://localhost:3000/api/docs
```

## 📁 File Structure

```
src/modules/medical-facilities/
├── entities/
│   └── medical-facility.entity.ts          ✓ Entity (TypeORM)
├── dto/
│   └── medical-facility.dto.ts             ✓ DTO (Validation)
├── medical-facilities.module.ts            ✓ Module
├── medical-facilities.controller.ts        ✓ Controller (9 endpoints)
└── medical-facilities.service.ts           ✓ Service (8 methods)

Test & Setup Files:
├── quick-seed-medical-facilities.js        🌱 Import data
├── test-with-seed-data.js                  🧪 Full test
├── test-medical-facilities-v2.js           🧪 Quick test
├── demo-medical-facilities.js              📚 Demo
├── setup-medical-facilities.sh             ⚙️  Linux/Mac setup
└── setup-medical-facilities.ps1            ⚙️  Windows setup

Documentation:
├── TESTING_API_MEDICAL_FACILITIES.md       📖 Detailed guide
├── SEED_DATA_GUIDE_MEDICAL_FACILITIES.md   📖 Seed guide
└── README_MEDICAL_FACILITIES.md            📖 This file

Seed Data:
└── seeds_data_complete/postgresql/
    └── co_so_kham_benh.json                💾 100 facilities
```

## 📌 API Endpoints (9 endpoints)

| Method | Endpoint | Mô Tả |
|--------|----------|-------|
| **POST** | `/medical-facilities` | Tạo mới |
| **GET** | `/medical-facilities` | Lấy danh sách (phân trang) |
| **GET** | `/medical-facilities/:id` | Chi tiết theo ID |
| **GET** | `/medical-facilities/code/:maCsyt` | Chi tiết theo mã |
| **GET** | `/medical-facilities/search?keyword=...` | Tìm kiếm |
| **GET** | `/medical-facilities/statistics` | Thống kê |
| **PUT** | `/medical-facilities/:id` | Cập nhật |
| **PUT** | `/medical-facilities/:id/status` | Cập nhật trạng thái |
| **DELETE** | `/medical-facilities/:id` | Xóa |

## 🧪 Service Methods (8 methods)

```typescript
async create(dto)                    // Tạo
async findAll(skip, take)            // Lấy danh sách
async findOne(id)                    // Tìm theo ID
async findByCode(maCsyt)             // Tìm theo mã
async search(keyword)                // Tìm kiếm
async update(id, dto)                // Cập nhật
async remove(id)                     // Xóa
async updateStatus(id, isActive)     // Cập nhật trạng thái
async getStatistics()                // Thống kê
```

## 🗄️ Database Schema

**Table:** `co_so_kham_benh`

| Column | Type | Nullable | Mô Tả |
|--------|------|----------|--------|
| id | UUID | NO | Primary Key |
| maCsyt | VARCHAR | NO | Mã cơ sở (unique) |
| tenCsyt | VARCHAR | NO | Tên cơ sở |
| diaChi | VARCHAR | YES | Địa chỉ |
| soDienThoai | VARCHAR | YES | Điện thoại |
| email | VARCHAR | YES | Email |
| website | VARCHAR | YES | Website |
| hotline | VARCHAR | YES | Hotline |
| giamDoc | VARCHAR | YES | Giám đốc |
| truongPhong | VARCHAR | YES | Trưởng phòng |
| moTa | TEXT | YES | Mô tả |
| loaiHinh | VARCHAR | YES | Loại hình |
| isActive | BOOLEAN | NO | Trạng thái |
| createdAt | TIMESTAMP | NO | Ngày tạo |
| updatedAt | TIMESTAMP | NO | Ngày cập nhật |

## 🧪 Test Commands

```bash
# Demo toàn bộ hệ thống
node demo-medical-facilities.js

# Test với seed data info
node test-with-seed-data.js

# Quick test API endpoints
node test-medical-facilities-v2.js

# Comprehensive test (tạo, cập nhật, xóa)
node test-medical-facilities.js
```

## 📥 Import Seed Data

```bash
# Cách 1: Node.js Script (Nhanh nhất)
node quick-seed-medical-facilities.js

# Cách 2: PowerShell Script (Windows)
.\setup-medical-facilities.ps1

# Cách 3: Bash Script (Linux/Mac)
bash setup-medical-facilities.sh
```

**Kết quả:**
```
✓ Thành công: 100 bản ghi
✗ Lỗi: 0 bản ghi
📈 Tổng số cơ sở y tế: 100
```

## ⚙️ Database Configuration

```
PostgreSQL:
  • Host: localhost
  • Port: 5432
  • Username: postgres
  • Password: postgres
  • Database: clinic_db

MongoDB (nếu cần):
  • Host: localhost
  • Port: 27017
```

## 🔍 Verify Installation

```bash
# 1. Check Docker
docker ps
docker logs clinic_postgres

# 2. Check PostgreSQL
psql -h localhost -U postgres -d clinic_db
SELECT COUNT(*) FROM co_so_kham_benh;

# 3. Check Server
curl http://localhost:3000/medical-facilities?skip=0&take=10

# 4. Check Swagger
http://localhost:3000/api/docs
```

## 💡 Example Requests

### Create
```bash
curl -X POST http://localhost:3000/medical-facilities \
  -H "Content-Type: application/json" \
  -d '{
    "maCsyt": "CSYT_NEW",
    "tenCsyt": "Phòng Khám Mới",
    "diaChi": "123 Đường...",
    "soDienThoai": "+84912345678"
  }'
```

### Read
```bash
# Get all
curl http://localhost:3000/medical-facilities?skip=0&take=10

# Get by ID
curl http://localhost:3000/medical-facilities/[ID]

# Get by code
curl http://localhost:3000/medical-facilities/code/CSYT00001

# Search
curl http://localhost:3000/medical-facilities/search?keyword=Khám

# Statistics
curl http://localhost:3000/medical-facilities/statistics
```

### Update
```bash
curl -X PUT http://localhost:3000/medical-facilities/[ID] \
  -H "Content-Type: application/json" \
  -d '{
    "tenCsyt": "Tên mới",
    "email": "new@example.com"
  }'
```

### Delete
```bash
curl -X DELETE http://localhost:3000/medical-facilities/[ID]
```

## 🚨 Troubleshooting

### Docker không khởi động
```bash
docker --version              # Check installation
docker ps                     # Check running containers
docker-compose up -d postgres # Start again
```

### Port 5432 bị sử dụng
```bash
netstat -ano | findstr :5432  # Find process
taskkill /PID [PID] /F         # Kill process
```

### Connection refused
```bash
docker logs clinic_postgres    # Check logs
docker-compose restart postgres # Restart
```

### Module import error
```bash
npm run build                  # Build again
npm start                      # Start server
```

## ✅ Checklist

- [x] Entity được tạo (TypeORM)
- [x] DTO được định nghĩa (Validation)
- [x] Service được implement (8 methods)
- [x] Controller được tạo (9 endpoints)
- [x] Module được khai báo
- [x] AppModule import đúng cách
- [x] Seed data có sẵn (100 facilities)
- [x] Seed script được tạo
- [x] Test files được tạo
- [x] Documentation được viết

## 📚 Resources

1. **API Documentation**: `http://localhost:3000/api/docs`
2. **Seed Data**: `seeds_data_complete/postgresql/co_so_kham_benh.json`
3. **Implementation Guide**: `TESTING_API_MEDICAL_FACILITIES.md`
4. **Seed Guide**: `SEED_DATA_GUIDE_MEDICAL_FACILITIES.md`

## 🎓 Learning Path

1. Start with: `node demo-medical-facilities.js`
2. Then: `node test-with-seed-data.js`
3. Import data: `node quick-seed-medical-facilities.js`
4. Start server: `npm start`
5. Explore API: `node test-medical-facilities-v2.js`
6. View docs: `http://localhost:3000/api/docs`

## 📞 Support

Nếu gặp vấn đề:
1. Xem log: `docker logs clinic_postgres`
2. Check file: `cat seeds_data_complete/postgresql/co_so_kham_benh.json`
3. Run demo: `node demo-medical-facilities.js`
4. Test API: `node test-with-seed-data.js`

---

**Status:** ✅ Hoàn thành 100%

- Module: Đầy đủ
- Data: Sẵn sàng (100 facilities)
- Tests: Được tạo
- Docs: Được viết

**Sẵn sàng để test! 🚀**
