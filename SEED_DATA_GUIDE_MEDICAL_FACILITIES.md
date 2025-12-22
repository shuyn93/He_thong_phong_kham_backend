# Medical Facilities - Hướng dẫn Seed Dữ Liệu

## ✅ Tình Hình Hiện Tại

**Dữ liệu seed sẵn có: 100+ cơ sở y tế** 

File: `seeds_data_complete/postgresql/co_so_kham_benh.json`

### Mẫu dữ liệu:
```json
{
  "id": 1,
  "code": "CSYT00001",
  "name": "Phòng Khám Đa Khoa Hạ Long 1",
  "type": "Trạm Y Tế",
  "phone": "0887701114",
  "email": "facility0@yahoo.com",
  "address": "363 Đường ABC",
  "beds": 288,
  "status": "ACTIVE",
  "createdAt": "2023-01-30T20:30:00.000Z"
}
```

## 🚀 Các Bước Setup

### BƯỚC 1: Khởi động Database

#### Option A: Docker (Khuyến nghị)
```bash
docker-compose up -d postgres mongo
# Chờ 10 giây để database ready
Start-Sleep -Seconds 10
```

#### Option B: Database đã chạy
- PostgreSQL: `localhost:5432`
- Username: `postgres`
- Password: `postgres`
- Database: `clinic_db`

### BƯỚC 2: Import Seed Data

#### Cách 1: Node.js Script (Nhanh nhất ⚡)
```bash
node quick-seed-medical-facilities.js
```

**Tính năng:**
- ✓ Tạo bảng tự động (nếu chưa có)
- ✓ Import 100+ bản ghi
- ✓ Tránh trùng lặp dữ liệu
- ✓ Hiển thị progress
- ✓ Báo cáo chi tiết

#### Cách 2: PowerShell Script (Windows)
```powershell
.\setup-medical-facilities.ps1
```

#### Cách 3: Bash Script (Linux/Mac)
```bash
bash setup-medical-facilities.sh
```

### BƯỚC 3: Khởi động Server

```bash
npm start
```

✓ Server chạy tại: `http://localhost:3000`

### BƯỚC 4: Test API

```bash
node test-medical-facilities-v2.js
```

### BƯỚC 5: Truy cập Swagger Docs

```
http://localhost:3000/api/docs
```

## 📊 Dữ Liệu Được Import

| Field | Tên | Kiểu | Mô tả |
|-------|-----|------|--------|
| maCsyt | Mã cơ sở | VARCHAR | Unique identifier |
| tenCsyt | Tên cơ sở | VARCHAR | Tên đầy đủ |
| diaChi | Địa chỉ | VARCHAR | Vị trí |
| soDienThoai | Điện thoại | VARCHAR | Liên hệ |
| email | Email | VARCHAR | Email liên hệ |
| loaiHinh | Loại hình | VARCHAR | Bệnh viện, Phòng khám, Trạm Y tế |
| isActive | Trạng thái | BOOLEAN | Đang hoạt động |

## 🎯 Loại Hình Cơ Sở Y Tế

Dữ liệu bao gồm các loại:
- **Bệnh Viện** (Bệnh viện)
- **Phòng Khám Đa Khoa** (Phòng khám đa khoa)
- **Phòng Khám Chuyên Khoa** (Phòng khám chuyên khoa)
- **Trạm Y Tế** (Trạm y tế cơ sở)

## 🔍 Kiểm Tra Kết Quả

Sau khi import, kiểm tra bằng API:

```bash
# Lấy danh sách tất cả
GET http://localhost:3000/medical-facilities

# Lấy thống kê
GET http://localhost:3000/medical-facilities/statistics

# Tìm kiếm
GET http://localhost:3000/medical-facilities/search?keyword=Khám
```

## 🛠️ Troubleshooting

### 1. Docker không khởi động
```bash
# Kiểm tra Docker
docker --version

# Khởi động Docker Desktop (Windows)
```

### 2. Port 5432 bị sử dụng
```bash
# Tìm process sử dụng port
netstat -ano | findstr :5432

# Kill process (Windows)
taskkill /PID <PID> /F
```

### 3. Connection refused
```bash
# Kiểm tra containers
docker ps

# Xem logs
docker logs clinic_postgres

# Restart
docker-compose restart postgres
```

### 4. Permission denied (Linux/Mac)
```bash
# Cho phép execute
chmod +x quick-seed-medical-facilities.js
chmod +x setup-medical-facilities.sh

# Chạy lại
node quick-seed-medical-facilities.js
```

## 📝 Script Giải Thích

### quick-seed-medical-facilities.js

```javascript
// 1. Kết nối PostgreSQL
const client = new Client({...});
await client.connect();

// 2. Kiểm tra/Tạo bảng
CREATE TABLE IF NOT EXISTS co_so_kham_benh {...}

// 3. Đọc seed data
const facilities = JSON.parse(fs.readFileSync(seedDataPath));

// 4. Transform dữ liệu (từ format cũ sang mới)
const transformedFacilities = facilities.map(facility => ({
  maCsyt: facility.code,
  tenCsyt: facility.name,
  diaChi: facility.address,
  // ... các field khác
}));

// 5. Insert vào database
INSERT INTO co_so_kham_benh (...) VALUES (...)
```

## ✨ Lợi Ích của Seed Data

1. **Chạy API ngay lập tức** - Không cần tạo dữ liệu thủ công
2. **Test đầy đủ** - 100+ bản ghi để test pagination, search
3. **Dữ liệu thực tế** - Tên địa chỉ, loại hình thực tế Việt Nam
4. **Dễ dàng reset** - Có thể xóa và import lại
5. **Phát triển nhanh** - Tập trung vào business logic

## 🎓 Học Tập

Sau khi import, thử các endpoint này:

```bash
# 1. Lấy tất cả
curl "http://localhost:3000/medical-facilities?skip=0&take=10"

# 2. Lấy chi tiết
curl "http://localhost:3000/medical-facilities/CSYT00001"

# 3. Tìm kiếm
curl "http://localhost:3000/medical-facilities/search?keyword=Hà"

# 4. Thống kê
curl "http://localhost:3000/medical-facilities/statistics"

# 5. Tạo mới
curl -X POST "http://localhost:3000/medical-facilities" \
  -H "Content-Type: application/json" \
  -d '{
    "maCsyt": "CSYT_NEW",
    "tenCsyt": "Phòng Khám Mới",
    "diaChi": "123 Đường...",
    "soDienThoai": "+84912345678"
  }'
```

## 📞 Hỗ Trợ

Nếu gặp vấn đề:

1. Kiểm tra log: `docker logs clinic_postgres`
2. Test kết nối: `psql -h localhost -U postgres -d clinic_db`
3. Xem file seed data: `cat seeds_data_complete/postgresql/co_so_kham_benh.json`
4. Chạy demo: `node demo-medical-facilities.js`

---

**Chúc bạn thành công! 🎉**
