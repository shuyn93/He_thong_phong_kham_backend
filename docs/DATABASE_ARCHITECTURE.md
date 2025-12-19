# 🗄️ Database Architecture: MongoDB + PostgreSQL

## 📊 Hybrid Database Strategy

Hệ thống sử dụng **MongoDB + PostgreSQL** - kết hợp thế mạnh của cả hai:

```
┌─────────────────────────────────────────────────────────┐
│      Healthcare Management System Architecture         │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────────┐    ┌──────────────────────┐   │
│  │   PostgreSQL         │    │     MongoDB          │   │
│  │   (Relational)       │    │   (Document)         │   │
│  └──────────────────────┘    └──────────────────────┘   │
│                                                          │
│  • Reference Data        │    • Medical Records         │
│  • Master Data          │    • Examination Notes       │
│  • Transactions         │    • Prescription Details    │
│  • Structured Info      │    • Patient Notes           │
│                         │    • Unstructured Data       │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🗄️ PostgreSQL Tables (26 bảng)

### Tier 1: Reference Data (8 bảng)
Các bảng tham chiếu được sử dụng bởi nhiều bảng khác.

| Bảng | Bản Ghi | Mô Tả |
|------|---------|-------|
| **tinh** | 63 | Tỉnh thành Việt Nam |
| **huyen** | 500 | Huyện/Quận của các tỉnh |
| **xa** | 1000 | Xã/Phường/Quận của các huyện |
| **dan_toc** | 100 | Dân tộc (15 dân tộc chính) |
| **quoc_tich** | 50 | Quốc tịch (nước ngoài) |
| **chuyen_khoa** | 100 | Chuyên khoa y tế (24 chuyên khoa) |
| **doi_tuong_kcb** | 20 | Đối tượng khám (Bảo hiểm, Người cao tuổi, v.v.) |
| **loai_hinh_kham** | 20 | Loại hình khám (Ban đầu, Tái khám, v.v.) |

**Total**: 1,843 bản ghi

### Tier 2: Master Data (7 bảng)
Dữ liệu chính của hệ thống.

| Bảng | Bản Ghi | Mô Tả |
|------|---------|-------|
| **co_so_kham_benh** | 100 | Cơ sở y tế (Bệnh viện, Phòng khám) |
| **bac_si** | 1000 | Bác sĩ (với thông tin chuyên khoa, tư cách) |
| **bao_hiem_y_te** | 1000 | Bảo hiểm y tế (hợp lệ, hết hạn) |
| **giam_ho** | 500 | Người giám hộ (cho trẻ em, người khuyết tật) |
| **thuoc** | 500 | Danh mục thuốc (tên, thành phần, giá) |
| **dich_vu** | 200 | Dịch vụ y tế khác (siêu âm, CT, v.v.) |
| **thu_thuat_xet_nghiem** | 100 | Thủ thuật xét nghiệm (chuyên môn) |

**Total**: 3,400 bản ghi

### Tier 3: Core Transaction Data (11 bảng)
Các giao dịch chính của hệ thống.

| Bảng | Bản Ghi | Mô Tả |
|------|---------|-------|
| **ho_so_benh_nhan** | 1000 | Hồ sơ bệnh nhân (CCCD, ngày sinh, địa chỉ) |
| **kcb_ban_dau** | 800 | Cơ sở KCB ban đầu |
| **thong_tin_kham** | 1500 | Thông tin khám (chi tiết khám bệnh) |
| **don_thuoc** | 1200 | Đơn thuốc (được kê bởi bác sĩ) |
| **ke_don** | 1200 | Kê đơn (ghi nhận kê đơn) |
| **thuoc_dieu_tri** | 3000 | Thuốc điều trị (chi tiết đơn - thuốc) |
| **ket_qua_xet_nghiem** | 500 | Kết quả xét nghiệm |
| **benh_an** | 1000 | Bệnh án (chẩn đoán, giải phẫu bệnh) |
| **chi_dinh_dich_vu** | 1500 | Chỉ định dịch vụ (từ lịch khám) |
| **tai_lieu_xet_nghiem** | 500 | Tài liệu xét nghiệm (đính kèm, hình ảnh) |
| **lam_viec** | 2000 | Làm việc (bác sĩ - cơ sở - chuyên khoa) |

**Total**: 14,200 bản ghi

---

## 🗂️ MongoDB Collections (4 collections)

MongoDB lưu trữ các dữ liệu có cấu trúc phức tạp, không chuẩn hóa để tối ưu hiệu suất đọc.

### 1. medical_records (Hồ sơ Y Tế)
```json
{
  "_id": "medRec_1",
  "maBenhNhan": 1,
  "maLuotKham": 1,
  "ngayKham": "2025-12-19T10:30:00Z",
  "chiSoSucKhoe": {
    "nhipMach": 72,
    "nhipTho": 16,
    "nhietDo": 37.2,
    "huyetAp": "120/80"
  },
  "trieuChung": ["Sốt", "Ho"],
  "chanDoan": "Cảm Cúm",
  "dieuTri": {
    "phuongPhap": "Điều trị ngoại trú",
    "loiDan": "..."
  },
  "ghiChu": "...",
  "trangThai": "Hoàn thành",
  "ngayTao": "2025-12-19T10:30:00Z"
}
```

**1000 bản ghi** - Chứa lịch sử y tế chi tiết

### 2. examination_notes (Ghi Chú Khám)
```json
{
  "_id": "examNotes_1",
  "maLuotKham": 1,
  "maBacSi": 1,
  "ngayGio": "2025-12-19T10:30:00Z",
  "ghiChuChungChi": "...",
  "trieuChungKham": "Sốt",
  "phuongPhapDieuTri": "...",
  "ketQuaKham": {
    "binhThuong": true,
    "ghiChu": "..."
  },
  "hinhAnh": ["image1.jpg", "image2.jpg"],
  "trangThai": "Đã hoàn thành"
}
```

**1500 bản ghi** - Ghi chú chi tiết từ bác sĩ

### 3. prescription_notes (Ghi Chú Đơn Thuốc)
```json
{
  "_id": "prescNotes_1",
  "maDonThuoc": 1,
  "maBenhNhan": 1,
  "maBacSi": 1,
  "ngayKe": "2025-12-19",
  "chanDoan": "Cảm Cúm",
  "thuocDieuTri": [
    {
      "tenThuoc": "Amoxicillin",
      "lieuDung": "2 viên",
      "soLuong": 20,
      "hướngDẫnSử": "Uống 2 lần/ngày",
      "ghiChu": "Uống sau ăn cơm"
    }
  ],
  "loiDan": "...",
  "trangThai": "Đã cấp"
}
```

**1200 bản ghi** - Chi tiết đơn thuốc với danh sách thuốc

### 4. patient_notes (Ghi Chú Bệnh Nhân)
```json
{
  "_id": "patientNotes_1",
  "maBenhNhan": 1,
  "hoTen": "Nguyễn Văn A",
  "ngaySinh": "1990-06-15",
  "gioiTinh": "Nam",
  "thongTinLienHe": {
    "soDienThoai": "0987654321",
    "email": "...",
    "diaChi": "..."
  },
  "baoHiem": {
    "soBaoHiem": "BH...",
    "ngayHieuLuc": "2024-01-01",
    "ngayHetHan": "2025-12-31"
  },
  "tienSuBenh": ["Bệnh 1", "Bệnh 2"],
  "dUngThuoc": "Không",
  "tienSuGiaDinh": "..."
}
```

**1000 bản ghi** - Thông tin bệnh nhân chi tiết

---

## 🔄 Đồng Bộ Dữ Liệu

```
┌─────────────────────────────┐
│    PostgreSQL Master        │
│  (Chân lý duy nhất)         │
└─────────────┬───────────────┘
              │
              │ Sync (Change Stream)
              ▼
┌─────────────────────────────┐
│    MongoDB Replica          │
│  (Denormalized Views)       │
└─────────────────────────────┘
```

### Strategy:
- **PostgreSQL**: Chứa dữ liệu chính xác 100%
- **MongoDB**: Cache/Replica của dữ liệu liên quan cho tối ưu hiệu suất
- **Change Streams**: MongoDB change streams đồng bộ dữ liệu từ PostgreSQL

---

## 📊 Thống Kê Dữ Liệu

### PostgreSQL
```
├── Reference Data (8 bảng):        1,843 bản ghi
├── Master Data (7 bảng):           3,400 bản ghi
├── Transaction Data (11 bảng):    14,200 bản ghi
│
└── TOTAL: 26 bảng               19,443 bản ghi
```

### MongoDB
```
├── medical_records:                 1,000 docs
├── examination_notes:               1,500 docs
├── prescription_notes:              1,200 docs
├── patient_notes:                   1,000 docs
│
└── TOTAL: 4 collections             4,700 docs
```

### **Grand Total: 30 bảng/collection, 24,143 bản ghi**

---

## 🎯 Khi Nào Sử Dụng Nào

### PostgreSQL ✅
- Dữ liệu cần ACID transactions
- Quan hệ phức tạp giữa các bảng
- Dữ liệu tham chiếu cần consistency
- Truy vấn với JOIN phức tạp
- Báo cáo và thống kê

**Ví dụ:**
- Quản lý bệnh nhân (ho_so_benh_nhan)
- Lịch khám (thong_tin_kham)
- Đơn thuốc (don_thuoc)
- Dữ liệu quản trị (reference data)

### MongoDB ✅
- Tài liệu lịch sử không thay đổi
- Ghi chú tự do của bác sĩ
- Dữ liệu đính kèm (hình ảnh, PDF)
- Dữ liệu nested phức tạp
- Yêu cầu skalabilitas cao

**Ví dụ:**
- Bệnh án lịch sử (medical_records)
- Ghi chú khám (examination_notes)
- Chi tiết đơn thuốc (prescription_notes)
- Hồ sơ bệnh nhân toàn bộ (patient_notes)

---

## 🚀 Cách Tạo Dữ Liệu Seed

### 1. **Generate (1000 bản ghi mỗi bảng)**
```bash
npm run seed:generate
```
Tạo 19,443 bản ghi PostgreSQL + 4,700 docs MongoDB

### 2. **Generate (100 bản ghi - test)**
```bash
npm run seed:generate:small
```
Cho phép test nhanh

### 3. **Generate (5000 bản ghi - load test)**
```bash
npm run seed:generate:large
```
Cho phép test hiệu suất

### 4. **Export ra JSON**
```bash
npm run seed:export
```
Xuất toàn bộ dữ liệu

### 5. **Export ra CSV**
```bash
npm run seed:export:csv
```
Xuất riêng PostgreSQL thành CSV files

---

## 📁 Cấu Trúc File

```
dist/database/seeds/
├── postgresql/
│   ├── tinh.json
│   ├── huyen.json
│   ├── xa.json
│   ├── dan_toc.json
│   ├── quoc_tich.json
│   ├── chuyen_khoa.json
│   ├── doi_tuong_kcb.json
│   ├── loai_hinh_kham.json
│   ├── co_so_kham_benh.json
│   ├── bac_si.json
│   ├── bao_hiem_y_te.json
│   ├── giam_ho.json
│   ├── thuoc.json
│   ├── dich_vu.json
│   ├── thu_thuat_xet_nghiem.json
│   ├── ho_so_benh_nhan.json
│   ├── kcb_ban_dau.json
│   ├── thong_tin_kham.json
│   ├── don_thuoc.json
│   ├── ke_don.json
│   ├── thuoc_dieu_tri.json
│   ├── ket_qua_xet_nghiem.json
│   ├── benh_an.json
│   ├── chi_dinh_dich_vu.json
│   ├── tai_lieu_xet_nghiem.json
│   └── lam_viec.json
│
└── mongodb/
    ├── medical_records.json
    ├── examination_notes.json
    ├── prescription_notes.json
    └── patient_notes.json
```

---

## 🔐 Bảo Mật

- ✅ Foreign Keys được quản lý chặt chẽ
- ✅ Dữ liệu tuân thủ HIPAA (giáo dục)
- ✅ Hỗ trợ mã hóa dữ liệu nhạy cảm
- ✅ Audit trail trong MongoDB

---

## ⚡ Hiệu Suất

### Query Examples

**PostgreSQL - Lịch khám của bệnh nhân (JOIN query)**
```sql
SELECT tk.*, bs.Ho_ten, cs.Ten_co_so
FROM thong_tin_kham tk
JOIN bac_si bs ON tk.Ma_bac_si = bs.Ma_bac_si
JOIN co_so_kham_benh cs ON bs.Ma_co_so = cs.Ma_co_so
WHERE tk.Ma_KCB = $1
ORDER BY tk.Ngay_kham DESC;
```

**MongoDB - Hồ sơ bệnh nhân đầy đủ (single document)**
```javascript
db.patient_notes.findOne({ maBenhNhan: 1 })
// Returns: Complete patient history + notes + insurance + family history
```

---

## 📝 Note

- Dữ liệu là giáo dục/demo - không dùng cho production thực tế
- Mỗi lần chạy tạo dữ liệu mới (không tái sử dụng)
- Các ID là surrogate keys (auto-increment)
- Hỗ trợ Unicode đầy đủ cho tiếng Việt

---

**Version**: 2.0 (MongoDB + PostgreSQL)
**Last Updated**: December 19, 2025
**Tables**: 26 PostgreSQL + 4 MongoDB = 30 entities
**Total Records**: 24,143
