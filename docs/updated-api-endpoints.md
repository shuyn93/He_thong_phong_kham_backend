# 🏥 API Endpoints - Clinic Management System (Theo ERD)

## Base URL
```
http://localhost:3000/api/v1
```

---

## 🔐 Authentication APIs

### 1. Đăng nhập
```http
POST /auth/login
```
**Body:**
```json
{
  "email": "doctor1@medpro.vn",
  "password": "Password123!"
}
```

### 2. Đăng ký
```http
POST /auth/register
```

### 3. Refresh Token
```http
POST /auth/refresh
```

### 4. Đăng xuất
```http
POST /auth/logout
```

---

## 👤 User Management (Quản lý người dùng)

### 1. Lấy danh sách người dùng
```http
GET /users?page=1&limit=10&vaiTro=DOCTOR&search=Nguyễn
```

### 2. Lấy thông tin người dùng
```http
GET /users/:id
```

### 3. Tạo người dùng mới
```http
POST /users
```
**Body (Tạo Bác sĩ):**
```json
{
  "email": "doctor.new@medpro.vn",
  "password": "Password123!",
  "vaiTro": "DOCTOR",
  "hoTen": "BS. Nguyễn Văn An",
  "soDienThoai": "0912345678",
  "ngaySinh": "1985-05-15",
  "gioiTinh": "MALE",
  "diaChi": "123 Đường ABC",
  "maTinh": 79,
  "chuyenKhoaId": 2,
  "bangCap": "Bác sĩ Chuyên khoa I",
  "namKinhNghiem": 10,
  "moTaBacSi": "Bác sĩ tim mạch giàu kinh nghiệm",
  "maDinhDanh": "BS12345678"
}
```

**Body (Tạo Bệnh nhân):**
```json
{
  "email": "patient.new@email.com",
  "password": "Password123!",
  "vaiTro": "PATIENT",
  "hoTen": "Trần Thị Mai",
  "soDienThoai": "0987654321",
  "ngaySinh": "1990-08-20",
  "gioiTinh": "FEMALE",
  "diaChi": "456 Đường XYZ",
  "maTinh": 79,
  "maHuyen": 7901,
  "maXa": 1,
  "maBaoHiemId": 1,
  "soBaoHiem": "BH1234567890",
  "nhomMau": "O+"
}
```

### 4. Cập nhật thông tin
```http
PATCH /users/:id
```

### 5. Xóa người dùng
```http
DELETE /users/:id
```

---

## 🏥 Chuyên khoa (Specialties)

### 1. Lấy danh sách chuyên khoa
```http
GET /specialties
```

### 2. Tạo chuyên khoa mới
```http
POST /specialties
```
**Body:**
```json
{
  "tenChuyenKhoa": "Chỉnh hình",
  "moTa": "Chuyên về xương khớp và chấn thương"
}
```

---

## 💳 Bảo hiểm (Insurance)

### 1. Lấy danh sách bảo hiểm
```http
GET /insurance
```

### 2. Tạo loại bảo hiểm
```http
POST /insurance
```
**Body:**
```json
{
  "tenBaoHiem": "Bảo hiểm VIP",
  "moTa": "Gói bảo hiểm cao cấp",
  "tyLeThanhToan": 90
}
```

---

## 📅 Lịch làm việc (Work Schedules)

### 1. Lấy lịch làm việc của bác sĩ
```http
GET /work-schedules/doctor/:doctorId?startDate=2024-12-20&endDate=2024-12-27
```

### 2. Tạo lịch làm việc
```http
POST /work-schedules
```
**Body:**
```json
{
  "bacSiId": 2,
  "ngayLamViec": "2024-12-25",
  "gioBatDau": "08:00",
  "gioKetThuc": "17:00",
  "thoiGianKham": 30
}
```

### 3. Lấy time slots còn trống
```http
GET /work-schedules/available-slots?doctorId=2&date=2024-12-25
```

---

## 📋 Lịch hẹn khám (Appointments)

### 1. Lấy danh sách lịch hẹn
```http
GET /appointments?page=1&limit=10&benhNhanId=&bacSiId=&trangThai=CONFIRMED
```

### 2. Tạo lịch hẹn
```http
POST /appointments
```
**Body:**
```json
{
  "benhNhanId": 51,
  "bacSiId": 2,
  "ngayGioHen": "2024-12-25T10:00:00Z",
  "lyDoKham": "Khám tim mạch định kỳ",
  "ghiChu": "Bệnh nhân có tiền sử cao huyết áp"
}
```

### 3. Cập nhật trạng thái
```http
PATCH /appointments/:id/status
```
**Body:**
```json
{
  "trangThai": "CONFIRMED"
}
```

### 4. Check-in bệnh nhân
```http
POST /appointments/:id/check-in
```

### 5. Hủy lịch hẹn
```http
POST /appointments/:id/cancel
```
**Body:**
```json
{
  "lyDo": "Bệnh nhân có việc đột xuất"
}
```

### 6. Lấy lịch hẹn hôm nay
```http
GET /appointments/today?bacSiId=2
```

---

## 📄 Hồ sơ bệnh án (Medical Records)

### 1. Lấy danh sách hồ sơ
```http
GET /medical-records?page=1&limit=10&benhNhanId=51
```

### 2. Tạo hồ sơ bệnh án
```http
POST /medical-records
```
**Body:**
```json
{
  "benhNhanId": 51,
  "lichHenId": 1,
  "ngayTao": "2024-12-20",
  "tienSuBenhGiaDinh": "Gia đình có tiền sử tim mạch",
  "tienSuBenhBanThan": "Cao huyết áp 2 năm",
  "diUngThuoc": "Penicillin"
}
```

### 3. Lấy chi tiết hồ sơ
```http
GET /medical-records/:id
```

---

## 🔬 Thông tin khám bệnh (Examinations)

### 1. Lấy danh sách thông tin khám
```http
GET /examinations?hoSoBenhAnId=1
```

### 2. Tạo thông tin khám
```http
POST /examinations
```
**Body:**
```json
{
  "hoSoBenhAnId": 1,
  "bacSiKhamId": 2,
  "ngayKham": "2024-12-20T10:00:00Z",
  "trieuChung": "Sốt cao, ho, đau ngực",
  "chanDoanSoBo": "Viêm phổi?",
  "chanDoanXacDinh": "Viêm phổi do vi khuẩn",
  "huongDieuTri": "Kháng sinh, nghỉ ngơi",
  "huyetAp": "130/85",
  "nhietDo": 38.5,
  "nhipTim": 95,
  "nhipTho": 22,
  "canNang": 65,
  "chieuCao": 170,
  "spo2": 96,
  "khamToanThan": "Bệnh nhân tỉnh táo, mệt mỏi",
  "khamCacBoPhan": "Phổi: nghe ran nổ, tim đều",
  "ketLuan": "Viêm phổi độ 2, cần điều trị kháng sinh",
  "loiDan": "Uống đủ nước, nghỉ ngơi tuyệt đối",
  "ngayTaiKham": "2024-12-27"
}
```

### 3. Cập nhật thông tin khám
```http
PATCH /examinations/:id
```

---

## 💊 Thuốc (Medicines)

### 1. Lấy danh sách thuốc
```http
GET /medicines?page=1&limit=20&search=Paracetamol&isActive=true
```

### 2. Tạo thuốc mới
```http
POST /medicines
```
**Body:**
```json
{
  "tenThuoc": "Amoxicillin 500mg",
  "tenHoatChat": "Amoxicillin",
  "nongDo": "500mg",
  "donViTinh": "Viên",
  "duongDung": "Uống",
  "chiDinh": "Nhiễm khuẩn đường hô hấp",
  "chongChiDinh": "Dị ứng Penicillin",
  "tacDungPhu": "Buồn nôn, tiêu chảy",
  "hangSanXuat": "DHG Pharma",
  "nuocSanXuat": "Việt Nam",
  "giaNhap": 1000,
  "giaBan": 1500,
  "tonKho": 500
}
```

### 3. Cập nhật tồn kho
```http
PATCH /medicines/:id/stock
```
**Body:**
```json
{
  "tonKho": 450,
  "loai": "XUAT"
}
```

---

## 💉 Đơn thuốc (Prescriptions)

### 1. Lấy danh sách đơn thuốc
```http
GET /prescriptions?page=1&limit=10&benhNhanId=51
```

### 2. Tạo đơn thuốc
```http
POST /prescriptions
```
**Body:**
```json
{
  "thongTinKhamId": 1,
  "benhNhanId": 51,
  "bacSiId": 2,
  "ngayKeDon": "2024-12-20",
  "chanDoan": "Viêm phổi do vi khuẩn",
  "loiDan": "Uống thuốc đúng giờ, nghỉ ngơi đầy đủ",
  "danhSachThuoc": [
    {
      "thuocId": 2,
      "soLuong": 14,
      "lieuDung": "1 viên x 2 lần/ngày",
      "cachDung": "Uống sau khi ăn",
      "soNgayDung": 7,
      "donGia": 1500
    },
    {
      "thuocId": 1,
      "soLuong": 20,
      "lieuDung": "2 viên khi sốt",
      "cachDung": "Uống với nước ấm",
      "soNgayDung": 5,
      "donGia": 500
    }
  ]
}
```

### 3. In đơn thuốc
```http
GET /prescriptions/:id/print
```

### 4. Xác nhận đã cấp thuốc
```http
POST /prescriptions/:id/dispense
```

---

## 🔬 Dịch vụ (Services)

### 1. Lấy danh sách dịch vụ
```http
GET /services?page=1&limit=20&isActive=true
```

### 2. Tạo dịch vụ mới
```http
POST /services
```
**Body:**
```json
{
  "maDichVu": "XN05",
  "tenDichVu": "Xét nghiệm đường huyết",
  "moTa": "Xét nghiệm nồng độ đường trong máu",
  "giaDichVu": 100000,
  "donViTinh": "Lần"
}
```

---

## 🧾 Chi tiết dịch vụ (Service Details)

### 1. Lấy dịch vụ đã sử dụng
```http
GET /service-details?thongTinKhamId=1
```

### 2. Thêm dịch vụ vào khám
```http
POST /service-details
```
**Body:**
```json
{
  "thongTinKhamId": 1,
  "dichVuId": 3,
  "soLuong": 1,
  "donGia": 150000,
  "ghiChu": "Xét nghiệm cấp cứu"
}
```

---

## 🧪 Xét nghiệm (Test Results)

### 1. Lấy danh sách xét nghiệm
```http
GET /test-results?page=1&limit=10&benhNhanId=51&trangThai=COMPLETED
```

### 2. Tạo chỉ định xét nghiệm
```http
POST /test-results
```
**Body:**
```json
{
  "thongTinKhamId": 1,
  "benhNhanId": 51,
  "bacSiChiDinhId": 2,
  "tenXetNghiem": "Xét nghiệm máu tổng quát",
  "moTa": "Đếm số lượng hồng cầu, bạch cầu, tiểu cầu",
  "ngayChiDinh": "2024-12-20"
}
```

### 3. Cập nhật kết quả
```http
PATCH /test-results/:id
```
**Body:**
```json
{
  "ngayLayMau": "2024-12-21",
  "ngayTraKetQua": "2024-12-22",
  "trangThai": "COMPLETED",
  "ketQua": "Hồng cầu: 4.5 triệu/mm³, Bạch cầu: 7.2 nghìn/mm³",
  "nhanXet": "Các chỉ số trong giới hạn bình thường",
  "ketLuan": "Không có bất thường",
  "bacSiDocKetQuaId": 2
}
```

### 4. Upload file kết quả
```http
POST /test-results/:id/documents
```
**FormData:**
- file: PDF/Image file
- ghiChu: Ghi chú về file

---

## ⭐ Đánh giá (Reviews)

### 1. Lấy đánh giá của bác sĩ
```http
GET /reviews?bacSiId=2&page=1&limit=10
```

### 2. Tạo đánh giá
```http
POST /reviews
```
**Body:**
```json
{
  "benhNhanId": 51,
  "bacSiId": 2,
  "diemSo": 5,
  "noiDung": "Bác sĩ nhiệt tình, tư vấn kỹ càng, điều trị hiệu quả"
}
```

### 3. Xóa đánh giá (Admin)
```http
DELETE /reviews/:id
```

---

## 📊 Dashboard & Statistics

### 1. Thống kê tổng quan
```http
GET /dashboard/stats
```
**Response:**
```json
{
  "tongBenhNhan": 500,
  "tongBacSi": 50,
  "lichHenHomNay": 25,
  "lichHenChoXacNhan": 10,
  "doanhThuThang": 150000000,
  "soLuongKhamHomNay": 18
}
```

### 2. Thống kê theo chuyên khoa
```http
GET /dashboard/specialties-stats
```

### 3. Thống kê theo bác sĩ
```http
GET /dashboard/doctor-stats?bacSiId=2&startDate=2024-12-01&endDate=2024-12-31
```

### 4. Doanh thu theo thời gian
```http
GET /dashboard/revenue?startDate=2024-12-01&endDate=2024-12-31&groupBy=day
```

---

## 📍 Địa chỉ hành chính (Locations)

### 1. Lấy danh sách tỉnh
```http
GET /provinces
```

### 2. Lấy danh sách huyện theo tỉnh
```http
GET /districts?maTinh=79
```

### 3. Lấy danh sách xã theo huyện
```http
GET /wards?maHuyen=7901
```

---

## 🔒 Phân quyền (Authorization)

### Quyền truy cập theo vai trò:

**ADMIN:**
- Toàn quyền trên hệ thống
- Quản lý người dùng, bác sĩ, bệnh nhân
- Xem báo cáo, thống kê
- Quản lý danh mục (thuốc, dịch vụ, chuyên khoa)

**DOCTOR (Bác sĩ):**
- Xem lịch làm việc của mình
- Xem danh sách lịch hẹn của mình
- Tạo/cập nhật thông tin khám
- Kê đơn thuốc
- Chỉ định xét nghiệm
- Xem/cập nhật hồ sơ bệnh án

**RECEPTIONIST (Lễ tân):**
- Đăng ký bệnh nhân mới
- Tạo/cập nhật lịch hẹn
- Check-in bệnh nhân
- Tạo hóa đơn
- Xem thông tin cơ bản

**PATIENT (Bệnh nhân):**
- Xem thông tin cá nhân
- Đặt lịch hẹn
- Xem lịch sử khám bệnh
- Xem đơn thuốc
- Xem kết quả xét nghiệm
- Đánh giá bác sĩ

---

## 📝 Ghi chú

- Tất cả endpoints yêu cầu xác thực (trừ login/register) phải gửi `Authorization: Bearer <token>`
- Định dạng ngày: ISO 8601 (`YYYY-MM-DDTHH:mm:ssZ`)
- Phân trang mặc định: `page=1`, `limit=10`
- Mã lỗi HTTP: 200 (Success), 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 500 (Server Error)
