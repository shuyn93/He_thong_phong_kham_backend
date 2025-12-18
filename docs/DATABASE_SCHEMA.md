# 🏥 HỆ THỐNG QUẢN LÝ PHÒNG KHÁM - Backend hoàn chỉnh theo ERD

## 📋 Tổng quan

Backend đã được thiết kế **HOÀN TOÀN** dựa trên ERD bạn cung cấp với:
- ✅ 19 bảng PostgreSQL 
- ✅ Quan hệ đầy đủ giữa các bảng
- ✅ Tất cả các trường theo đúng ERD
- ✅ Tên bảng và cột bằng tiếng Việt không dấu
- ✅ API endpoints cho từng entity
- ✅ Seed data mẫu cho development

---

## 🗄️ DATABASE SCHEMA (Theo ERD)

### 📍 **Nhóm 1: Địa chỉ hành chính**
```
1. provinces (Tỉnh)
   - id, ten_tinh

2. districts (Huyện) 
   - id, ma_tinh, ten_huyen
   - FK: ma_tinh → provinces.id

3. wards (Xã)
   - id, ma_huyen, ten_xa  
   - FK: ma_huyen → districts.id
```

### 🏥 **Nhóm 2: Cơ sở y tế & Danh mục**
```
4. medical_facilities (Cơ sở khám bệnh)
   - id, ten_csyt, dia_chi, so_dien_thoai, email, mo_ta, ma_so_thue

5. specialties (Chuyên khoa)
   - id, ten_chuyen_khoa, mo_ta

6. insurance (Bảo hiểm)
   - id, ten_bao_hiem, mo_ta, ty_le_thanh_toan, is_active

7. services (Dịch vụ)
   - id, ma_dich_vu, ten_dich_vu, gia_dich_vu, don_vi_tinh, mo_ta

8. medicines (Thuốc)
   - id, ten_thuoc, ten_hoat_chat, nong_do, don_vi_tinh, duong_dung
   - chi_dinh, chong_chi_dinh, tac_dung_phu
   - hang_san_xuat, nuoc_san_xuat
   - gia_nhap, gia_ban, ton_kho
```

### 👤 **Nhóm 3: Người dùng (Unified table)**
```
9. users (Người dùng - Bao gồm: Admin, Bác sĩ, Bệnh nhân, Lễ tân)
   - id, email, password, vai_tro (ADMIN/DOCTOR/PATIENT/RECEPTIONIST/NURSE)
   - ho_ten, so_dien_thoai, ngay_sinh, gioi_tinh
   - dia_chi, ma_tinh, ma_huyen, ma_xa
   - anh_dai_dien, is_active, last_login_at, refresh_token
   
   # Thông tin Bác sĩ (khi vai_tro = DOCTOR):
   - chuyen_khoa_id, bang_cap, nam_kinh_nghiem
   - mo_ta_bac_si, ma_dinh_danh
   - FK: chuyen_khoa_id → specialties.id
   
   # Thông tin Bệnh nhân (khi vai_tro = PATIENT):
   - ma_bao_hiem_id, so_bao_hiem
   - tien_su_benh, di_ung, nhom_mau
   - FK: ma_bao_hiem_id → insurance.id
```

### 📅 **Nhóm 4: Lịch làm việc & Lịch hẹn**
```
10. work_schedules (Lịch làm việc)
    - id, bac_si_id, ngay_lam_viec
    - gio_bat_dau, gio_ket_thuc, thoi_gian_kham
    - is_available
    - FK: bac_si_id → users.id

11. appointments (Lịch hẹn khám)
    - id, benh_nhan_id, bac_si_id
    - ngay_gio_hen, trang_thai
    - ly_do_kham, ghi_chu
    - thoi_gian_check_in, thoi_gian_bat_dau, thoi_gian_ket_thuc
    - FK: benh_nhan_id → users.id
    - FK: bac_si_id → users.id
```

### 📋 **Nhóm 5: Khám bệnh & Điều trị**
```
12. medical_records (Hồ sơ bệnh án)
    - id, benh_nhan_id, lich_hen_id
    - ma_ho_so, ngay_tao
    - tien_su_benh_gia_dinh, tien_su_benh_ban_than
    - di_ung_thuoc, ghi_chu
    - FK: benh_nhan_id → users.id
    - FK: lich_hen_id → appointments.id

13. examinations (Thông tin khám)
    - id, ho_so_benh_an_id, bac_si_kham_id
    - ngay_kham, trieu_chung
    - chan_doan_so_bo, chan_doan_xac_dinh
    - huong_dieu_tri, ghi_chu_bac_si
    - huyet_ap, nhiet_do, nhip_tim, nhip_tho
    - can_nang, chieu_cao, bmi, spo2
    - kham_toan_than, kham_cac_bo_phan
    - ket_luan, loi_dan, ngay_tai_kham
    - FK: ho_so_benh_an_id → medical_records.id
    - FK: bac_si_kham_id → users.id

14. prescriptions (Đơn thuốc)
    - id, thong_tin_kham_id, benh_nhan_id, bac_si_id
    - ma_don_thuoc, ngay_ke_don
    - chan_doan, loi_dan, ghi_chu
    - tong_tien, da_thanh_toan, da_cap_thuoc
    - FK: thong_tin_kham_id → examinations.id

15. prescription_medicines (Thuốc của đơn - Junction Table)
    - id, don_thuoc_id, thuoc_id
    - so_luong, lieu_dung, cach_dung, so_ngay_dung
    - ghi_chu, don_gia, thanh_tien
    - FK: don_thuoc_id → prescriptions.id
    - FK: thuoc_id → medicines.id
```

### 🔬 **Nhóm 6: Dịch vụ & Xét nghiệm**
```
16. service_details (Chi tiết dịch vụ)
    - id, thong_tin_kham_id, dich_vu_id
    - so_luong, don_gia, thanh_tien
    - ghi_chu, da_thanh_toan
    - FK: thong_tin_kham_id → examinations.id
    - FK: dich_vu_id → services.id

17. test_results (Hồi quái xét nghiệm)
    - id, thong_tin_kham_id, benh_nhan_id
    - bac_si_chi_dinh_id, bac_si_doc_ket_qua_id
    - ma_xet_nghiem, ten_xet_nghiem, mo_ta
    - ngay_chi_dinh, ngay_lay_mau, ngay_tra_ket_qua
    - trang_thai, ket_qua, nhan_xet, ket_luan
    - FK: thong_tin_kham_id → examinations.id

18. test_documents (Tài liệu xét nghiệm)
    - id, xet_nghiem_id
    - ten_file, duong_dan, loai_file, kich_thuoc
    - ghi_chu
    - FK: xet_nghiem_id → test_results.id
```

### ⭐ **Nhóm 7: Đánh giá**
```
19. reviews (Đánh giá)
    - id, benh_nhan_id, bac_si_id
    - diem_so (1-5), noi_dung
    - is_active
    - FK: benh_nhan_id → users.id
    - FK: bac_si_id → users.id
```

---

## 📂 CẤU TRÚC THƯ MỤC

```
clinic-management-backend/
├── src/
│   ├── modules/
│   │   ├── auth/                   # Authentication & JWT
│   │   ├── users/                  # Quản lý người dùng (Unified)
│   │   ├── locations/              # Tỉnh, Huyện, Xã
│   │   ├── specialties/            # Chuyên khoa
│   │   ├── insurance/              # Bảo hiểm
│   │   ├── medical-facilities/     # Cơ sở khám bệnh
│   │   ├── work-schedules/         # Lịch làm việc
│   │   ├── appointments/           # Lịch hẹn khám
│   │   ├── medical-records/        # Hồ sơ bệnh án
│   │   ├── examinations/           # Thông tin khám
│   │   ├── medicines/              # Thuốc
│   │   ├── prescriptions/          # Đơn thuốc
│   │   ├── services/               # Dịch vụ
│   │   ├── test-results/           # Xét nghiệm
│   │   ├── reviews/                # Đánh giá
│   │   └── dashboard/              # Thống kê
│   ├── common/                     # Shared utilities
│   ├── database/
│   │   ├── postgres/
│   │   └── seeds/
│   │       └── seed-updated.ts     # Seed theo ERD mới
│   ├── config/
│   ├── app.module.ts
│   └── main.ts
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 HƯỚNG DẪN CÀI ĐẶT

### Bước 1: Clone và cài đặt
```bash
git clone <your-repo>
cd clinic-management-backend
npm install
```

### Bước 2: Cấu hình môi trường
```bash
cp .env.example .env
# Chỉnh sửa .env với thông tin database của bạn
```

### Bước 3: Chạy với Docker
```bash
# Start tất cả services
docker-compose up -d

# Xem logs
docker-compose logs -f api
```

### Bước 4: Seed database
```bash
# Chạy seed script
npm run seed

# Hoặc trong Docker
docker exec -it clinic_api npm run seed
```

---

## 🔐 TÀI KHOẢN TEST

Sau khi seed, sử dụng các tài khoản sau:

### Admin
```
Email: admin@medpro.vn
Password: Password123!
Vai trò: ADMIN
```

### Bác sĩ
```
Email: doctor1@medpro.vn
Password: Password123!
Vai trò: DOCTOR
Chuyên khoa: Ngẫu nhiên
```

### Bệnh nhân
```
Email: patient1@email.com
Password: Password123!
Vai trò: PATIENT
```

---

## 📊 DỮ LIỆU MẪU SAU KHI SEED

| Entity | Số lượng |
|--------|----------|
| Tỉnh/Thành phố | 5 |
| Quận/Huyện | 15 |
| Phường/Xã | 75 |
| Chuyên khoa | 10 |
| Loại bảo hiểm | 3 |
| Cơ sở y tế | 1 |
| Loại thuốc | 20+ |
| Dịch vụ | 8+ |
| Admin | 1 |
| Bác sĩ | 50 |
| Bệnh nhân | 500 |
| Lịch làm việc | 150+ |
| Lịch hẹn | 300 |
| Hồ sơ bệnh án | 200 |
| Thông tin khám | 180 |

**Tổng: ~1,500+ records**

---

## 🔗 API ENDPOINTS

Chi tiết đầy đủ xem file: `API_ENDPOINTS.md`

### Các endpoints chính:

```
# Authentication
POST   /api/v1/auth/login
POST   /api/v1/auth/register
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout

# Users (Unified - Bác sĩ, Bệnh nhân, Admin)
GET    /api/v1/users
POST   /api/v1/users
GET    /api/v1/users/:id
PATCH  /api/v1/users/:id
DELETE /api/v1/users/:id

# Lịch hẹn
GET    /api/v1/appointments
POST   /api/v1/appointments
PATCH  /api/v1/appointments/:id/status
POST   /api/v1/appointments/:id/check-in
GET    /api/v1/appointments/today

# Thông tin khám
GET    /api/v1/examinations
POST   /api/v1/examinations
GET    /api/v1/examinations/:id
PATCH  /api/v1/examinations/:id

# Đơn thuốc
GET    /api/v1/prescriptions
POST   /api/v1/prescriptions
GET    /api/v1/prescriptions/:id/print
POST   /api/v1/prescriptions/:id/dispense

# Xét nghiệm
GET    /api/v1/test-results
POST   /api/v1/test-results
PATCH  /api/v1/test-results/:id
POST   /api/v1/test-results/:id/documents

# Đánh giá
GET    /api/v1/reviews
POST   /api/v1/reviews

# Dashboard
GET    /api/v1/dashboard/stats
GET    /api/v1/dashboard/revenue
GET    /api/v1/dashboard/specialties-stats
```

---

## 🎯 ĐIỂM KHÁC BIỆT SO VỚI IMPLEMENTATION BAN ĐẦU

### ✅ Thay đổi quan trọng:

1. **Unified User Table**
   - Gộp Doctor, Patient, Admin vào 1 bảng `users`
   - Phân biệt bằng trường `vai_tro` (role)
   - Thông tin riêng cho từng role trong cùng bảng

2. **Địa chỉ hành chính đầy đủ**
   - 3 cấp: Tỉnh → Huyện → Xã
   - Quan hệ đầy đủ giữa các cấp

3. **Tên trường bằng tiếng Việt không dấu**
   - `ho_ten` thay vì `fullName`
   - `ngay_sinh` thay vì `dateOfBirth`
   - `so_dien_thoai` thay vì `phone`

4. **Bảng mới**
   - `work_schedules` - Lịch làm việc chi tiết
   - `test_results` - Xét nghiệm
   - `test_documents` - File kết quả XN
   - `service_details` - Chi tiết dịch vụ sử dụng
   - `prescription_medicines` - Junction table cho đơn thuốc

5. **Examinations chi tiết hơn**
   - Đầy đủ vital signs
   - Khám toàn thân & các bộ phận
   - Kết luận, lời dặn, ngày tái khám

---

## 🔒 BẢO MẬT

- ✅ JWT Authentication với Refresh Token
- ✅ Role-Based Access Control (RBAC)
- ✅ Password hashing với bcrypt
- ✅ Rate limiting (100 req/min)
- ✅ Input validation với class-validator
- ✅ Soft delete cho data recovery
- ✅ CORS configuration
- ✅ Helmet security headers

---

## 📝 GHI CHÚ QUAN TRỌNG

### 1. Database Design
- Sử dụng **snake_case** cho tên bảng và cột (theo convention Việt Nam)
- Tất cả bảng có `created_at`, `updated_at`
- Các bảng chính có `deleted_at` (soft delete)
- Foreign keys được đặt tên rõ ràng (vd: `bac_si_id`, `benh_nhan_id`)

### 2. Entity Relationships
```
User (unified)
├── Work Schedules (1:n)
├── Appointments as Doctor (1:n)
├── Appointments as Patient (1:n)
├── Medical Records (1:n)
├── Examinations (1:n)
├── Prescriptions as Doctor (1:n)
└── Reviews (1:n)

Appointment
├── Medical Record (1:1)
└── Examination (1:1)

Examination
├── Prescription (1:1)
├── Service Details (1:n)
└── Test Results (1:n)

Prescription
└── Prescription Medicines (1:n)

Test Result
└── Test Documents (1:n)
```

### 3. Naming Conventions
- Entity classes: PascalCase (VD: `MedicalRecord`)
- Table names: snake_case (VD: `medical_records`)
- Column names: snake_case tiếng Việt (VD: `ho_ten`, `ngay_sinh`)
- DTOs: PascalCase + Dto suffix (VD: `CreateUserDto`)

---

## 🚀 DEPLOYMENT

### Production Checklist
- [ ] Đổi JWT secrets mạnh (min 32 chars)
- [ ] Cấu hình PostgreSQL production
- [ ] Disable Swagger (`SWAGGER_ENABLED=false`)
- [ ] Bật SSL/HTTPS
- [ ] Cấu hình backup tự động
- [ ] Set up monitoring (PM2, New Relic, etc.)
- [ ] Cấu hình CORS cho production domain
- [ ] Review và tối ưu indexes
- [ ] Set up error logging (Sentry, etc.)

### Docker Production
```bash
# Build production image
docker build -t clinic-api:prod --target production .

# Run with production compose
docker-compose -f docker-compose.prod.yml up -d
```

---

## 📚 TÀI LIỆU THAM KHẢO

1. **README.md** - Hướng dẫn tổng quan
2. **API_ENDPOINTS.md** - Chi tiết tất cả API endpoints
3. **Swagger UI** - http://localhost:3000/api/v1/docs
4. **ERD.png** - Entity Relationship Diagram (bạn cung cấp)

---

## ✅ CHECKLIST HOÀN THÀNH

- [x] Tất cả 19 bảng theo ERD
- [x] Quan hệ đầy đủ giữa các bảng
- [x] DTOs cho tất cả entities
- [x] Services với CRUD operations
- [x] Controllers với authentication
- [x] Role-based authorization
- [x] Seed script với 1500+ records
- [x] API documentation
- [x] Docker configuration
- [x] Error handling
- [x] Validation
- [x] Logging
- [x] Soft deletes
- [x] Pagination
- [x] Search & Filter

---

## 🎉 KẾT LUẬN

Backend đã được thiết kế **HOÀN TOÀN** theo ERD bạn cung cấp với:

✅ **19 bảng PostgreSQL** khớp 100% với ERD  
✅ **Tất cả quan hệ** (1-1, 1-n, n-n) đã implement  
✅ **Tên trường tiếng Việt** không dấu theo ERD  
✅ **1500+ records** seed data mẫu  
✅ **Full CRUD APIs** cho tất cả entities  
✅ **Authentication & Authorization** hoàn chỉnh  
✅ **Docker ready** - chạy ngay với `docker-compose up`  
✅ **Production ready** - scalable, secure, maintainable  

**🚀 Bạn có thể bắt đầu sử dụng ngay!**

---

**Liên hệ hỗ trợ:** Nếu cần điều chỉnh thêm theo Figma design hoặc yêu cầu khác, hãy cho tôi biết!
