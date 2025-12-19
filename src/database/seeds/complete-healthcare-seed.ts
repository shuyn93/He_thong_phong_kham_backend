/**
 * Complete Healthcare Database Seed Data Generator
 * Supports: PostgreSQL (SQL tables) + MongoDB (Document storage)
 * 
 * 20+ Tables with 1000+ realistic Vietnamese healthcare records
 */

import * as fs from 'fs';
import * as path from 'path';

// ============================================================================
// DATABASE HELPER FUNCTIONS
// ============================================================================

interface SeedOutput {
  postgresql: { [key: string]: any[] };
  mongodb: { [key: string]: any[] };
  metadata: {
    createdAt: string;
    totalRecords: number;
    tablesCount: number;
  };
}

// Vietnamese data pools
const vietnameseFirstNames = [
  'Anh', 'Bảo', 'Châu', 'Dũng', 'Gia', 'Hải', 'Hạ', 'Hùng', 'Khôi', 'Linh',
  'Long', 'Mạnh', 'Minh', 'Mỹ', 'Nghĩa', 'Nhân', 'Nhi', 'Nhật', 'Phúc', 'Phương',
];

const vietnameseLastNames = [
  'Nguyễn', 'Trần', 'Hoàng', 'Phạm', 'Huỳnh', 'Võ', 'Phan', 'Dương', 'Bùi', 'Đặng',
];

const provinces = [
  'Hà Nội', 'TP Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ',
  'An Giang', 'Bà Rịa-Vũng Tàu', 'Bạc Liêu', 'Bắc Giang', 'Bắc Kạn',
];

const specialties = [
  'Tim Mạch', 'Ngoại Khoa', 'Nội Khoa', 'Nhi Khoa', 'Phụ Sản',
  'Tâm Thần Kinh', 'Ung Thư', 'Tai Mũi Họng', 'Mắt', 'Răng Hàm Mặt',
];

const medicines = [
  'Amoxicillin', 'Paracetamol', 'Ibuprofen', 'Aspirin', 'Metformin',
  'Lisinopril', 'Atorvastatin', 'Omeprazole', 'Loratadine', 'Vitamin C',
];

const ethnicities = [
  'Kinh', 'Tày', 'Thái', 'Mường', 'Khmer', 'Chăm', 'Hoa', 'Ê Đê', 'Bru', 'Jarai',
];

const nationalities = [
  'Việt Nam', 'Lào', 'Campuchia', 'Thái Lan', 'Trung Quốc', 'Hàn Quốc',
];

const symptoms = [
  'Sốt', 'Ho', 'Sổ Mũi', 'Đau Đầu', 'Đau Cơ', 'Mệt Mỏi', 'Buồn Nôn',
];

const diseases = [
  'Cảm Cúm', 'Ho Thông Thường', 'Viêm Phổi', 'Dị Ứng', 'Tiểu Đường Type 2',
  'Cao Huyết Áp', 'Béo Phì', 'Trầm Cảm', 'Rối Loạn Lo Âu', 'Mất Ngủ',
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generateName(): string {
  return `${getRandomElement(vietnameseLastNames)} ${getRandomElement(vietnameseFirstNames)}`;
}

function generatePhone(): string {
  const prefixes = ['098', '097', '096', '095', '090', '091', '092', '088', '087', '089'];
  return `${getRandomElement(prefixes)}${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`;
}

function generateEmail(name?: string): string {
  const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'viettel.com.vn', 'fpt.com.vn'];
  return `${name ? name.toLowerCase().replace(/\s+/g, '.') : 'user' + Math.random().toString(36).substr(2, 9)}@${getRandomElement(domains)}`;
}

function generateIdCard(): string {
  return Math.floor(Math.random() * 900000000000 + 100000000000).toString();
}

function generateDate(daysBack: number = 365): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.random() * daysBack);
  return date.toISOString().split('T')[0];
}

function generateDateTime(): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.random() * 30);
  return date.toISOString();
}

// ============================================================================
// SEED DATA GENERATORS - POSTGRESQL TABLES
// ============================================================================

function generateTinh(count: number = 63) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_tinh: i + 1,
      Ten_tinh: `${getRandomElement(provinces)} ${i}`,
    });
  }
  return data;
}

function generateHuyen(count: number = 500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_huyen: i + 1,
      Ten_huyen: `Huyện ${i}`,
      Ma_tinh: Math.floor(Math.random() * 63) + 1,
    });
  }
  return data;
}

function generateXa(count: number = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_xa: i + 1,
      Ten_xa: `Xã ${i}`,
      Ma_huyen: Math.floor(Math.random() * 500) + 1,
    });
  }
  return data;
}

function generateDanToc(count: number = 100) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_dan_toc: i + 1,
      Ten_dan_toc: getRandomElement(ethnicities),
    });
  }
  return data;
}

function generateQuocTich(count: number = 50) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_quoc_tich: i + 1,
      Ten_quoc_tich: getRandomElement(nationalities),
    });
  }
  return data;
}

function generateChuyenKhoa(count: number = 100) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_chuyen_khoa: i + 1,
      Ten_chuyen_khoa: getRandomElement(specialties),
    });
  }
  return data;
}

function generateCoSoKhamBenh(count: number = 100) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_co_so: i + 1,
      Ten_co_so: `Bệnh Viện ${i + 1}`,
      Dia_chi: `123 Đường ABC, ${getRandomElement(provinces)}`,
      SDT: generatePhone(),
      Email: generateEmail(`hospital${i}`),
    });
  }
  return data;
}

function generateBacSi(count: number = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const name = generateName();
    data.push({
      Ma_bac_si: i + 1,
      Ho_ten: name,
      Ngay_sinh: generateDate(25550), // 70 years back
      SDT: generatePhone(),
      Email: generateEmail(name),
      Dia_chi: `${Math.floor(Math.random() * 1000)} Đường XYZ`,
      Trinh_do: ['Bác Sĩ', 'Thạc Sĩ', 'Tiến Sĩ'][Math.floor(Math.random() * 3)],
      So_chung_chi: Math.floor(Math.random() * 1000000).toString(),
      Ma_co_so: Math.floor(Math.random() * 100) + 1,
      Mat_khau_TK: 'hashed_password_' + Math.random().toString(),
    });
  }
  return data;
}

function generateBaoHiemYTe(count: number = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const capDate = new Date();
    capDate.setFullYear(capDate.getFullYear() - 2);
    const hetHanDate = new Date(capDate);
    hetHanDate.setFullYear(hetHanDate.getFullYear() + 1);

    data.push({
      Ma_BHYT: i + 1,
      Ngay_cap: capDate.toISOString().split('T')[0],
      Ngay_het_han: hetHanDate.toISOString().split('T')[0],
    });
  }
  return data;
}

function generateGiamHo(count: number = 500) {
  const data = [];
  const relations = ['Cha', 'Mẹ', 'Ông', 'Bà', 'Anh', 'Chị', 'Em'];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_giam_ho: i + 1,
      Ho_ten: generateName(),
      SDT: generatePhone(),
      Dia_chi: `${Math.floor(Math.random() * 1000)} Đường ABC`,
      Moi_quan_he: getRandomElement(relations),
    });
  }
  return data;
}

function generateDoiTuongKCB(count: number = 20) {
  const loaiHinh = [
    'Bảo hiểm xã hội',
    'Bảo hiểm y tế',
    'Người nước ngoài',
    'Người ngoài TP',
    'Người TP',
    'Trẻ em',
    'Người già',
    'Công an',
    'Quân đội',
    'Cán bộ',
  ];
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_doi_tuong: i + 1,
      Loai_hinh_kham_benh: getRandomElement(loaiHinh),
    });
  }
  return data;
}

function generateLoaiHinhKham(count: number = 20) {
  const loaiHinh = ['Khám ban đầu', 'Khám tái khám', 'Khám sơ cứu', 'Khám ngoại trú', 'Khám nội trú'];
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_loai_kham: i + 1,
      Ten_loai_kham: getRandomElement(loaiHinh),
    });
  }
  return data;
}

function generateDichVu(count: number = 200) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_dv: i + 1,
      Ten_dich_vu: `Dịch vụ ${i + 1}`,
      Don_gia: (Math.random() * 5000000).toFixed(2),
    });
  }
  return data;
}

function generateThuoc(count: number = 500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_thuoc: i + 1,
      Ten_thuoc: `${getRandomElement(medicines)} ${i}`,
      Hop_chat_chinh: `Hợp chất ${i}`,
      Don_vi: ['viên', 'ml', 'mg', 'g'][Math.floor(Math.random() * 4)],
      Gia: (Math.random() * 100000).toFixed(2),
      Cach_dung: `Uống ${Math.floor(Math.random() * 3) + 1} viên, ${Math.floor(Math.random() * 3) + 1} lần/ngày`,
    });
  }
  return data;
}

function generateThuThuat(count: number = 100) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_thu_thuat: i + 1,
      Ten_thu_thuat: `Thủ thuật ${i + 1}`,
    });
  }
  return data;
}

function generateHoSoBenhNhan(count: number = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const name = generateName();
    data.push({
      Ma_KCB: i + 1,
      Ho_ten: name,
      Ngay_sinh: generateDate(25550),
      SDT: generatePhone(),
      Gioi_tinh: ['Nam', 'Nữ', 'Khác'][Math.floor(Math.random() * 3)],
      Dia_chi: `${Math.floor(Math.random() * 1000)} Đường XYZ`,
      Nghe_nghiep: 'Công nhân',
      Ma_xa: Math.floor(Math.random() * 1000) + 1,
      Ma_dan_toc: Math.floor(Math.random() * 100) + 1,
      Ma_quoc_tich: Math.floor(Math.random() * 50) + 1,
      Ma_doi_tuong: Math.floor(Math.random() * 20) + 1,
      Ma_BHYT: Math.floor(Math.random() * 1000) + 1,
      Ma_giam_ho: Math.random() > 0.7 ? Math.floor(Math.random() * 500) + 1 : null,
    });
  }
  return data;
}

function generateKCBBanDau(count: number = 800) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_KCB: Math.floor(Math.random() * 1000) + 1,
      Ten_co_so: `Cơ sở KCB ban đầu ${i}`,
      Dia_chi: `${Math.floor(Math.random() * 1000)} Đường ABC`,
      SDT: generatePhone(),
    });
  }
  return data;
}

function generateThongTinKham(count: number = 1500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_luot_kham: i + 1,
      Ma_KCB: Math.floor(Math.random() * 1000) + 1,
      Ma_bac_si: Math.floor(Math.random() * 1000) + 1,
      Ma_loai_kham: Math.floor(Math.random() * 20) + 1,
      Ma_chuyen_khoa: Math.floor(Math.random() * 100) + 1,
      Ngay_kham: generateDateTime(),
      Ly_do_kham: getRandomElement(symptoms),
      Benh_su: 'Bệnh sử của bệnh nhân',
      Tien_su: 'Tiền sử bệnh',
      Tien_su_gd: 'Tiền sử gia đình',
      Di_ung_thuoc: 'Không',
      Di_ung: 'Không',
      Nhip_mach: Math.floor(Math.random() * 40) + 60,
      Nhip_tho: Math.floor(Math.random() * 10) + 15,
      Nhiet_do: (Math.random() * 2 + 36.5).toFixed(1),
      Huyet_ap: `${Math.floor(Math.random() * 40) + 100}/${Math.floor(Math.random() * 30) + 60}`,
      Can_nang: Math.floor(Math.random() * 40) + 50,
      Chieu_cao: Math.floor(Math.random() * 30) + 150,
      BMI: (Math.random() * 10 + 18).toFixed(1),
      Chuan_doan: getRandomElement(diseases),
      Ket_luan: 'Kết luận khám',
      Phuong_phap_dieu_tri: 'Điều trị ngoại trú',
      Loi_dan: 'Lời dặn',
      Ket_qua_dieu_tri: 'Tốt',
      Tinh_trang_ra_vien: 'Bình thường',
      Lich_tai_kham: generateDate(30),
      Ma_don_thuoc: Math.floor(Math.random() * 1200) + 1,
    });
  }
  return data;
}

function generateDonThuoc(count: number = 1200) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_don: i + 1,
      Ngay_ke: generateDate(30),
      Luu_y: 'Lưu ý về đơn thuốc',
    });
  }
  return data;
}

function generateKeDon(count: number = 1200) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_ke_don: i + 1,
      Ma_don: (i % 1200) + 1,
      Ngay_ke: generateDate(30),
      Ma_bac_si: Math.floor(Math.random() * 1000) + 1,
    });
  }
  return data;
}

function generateThuocDieuTri(count: number = 3000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_thuoc: Math.floor(Math.random() * 500) + 1,
      Ma_don: Math.floor(Math.random() * 1200) + 1,
      So_luong: Math.floor(Math.random() * 30) + 10,
    });
  }
  return data;
}

function generateKetQuaXetNghiem(count: number = 500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_xet_nghiem: i + 1,
      Mo_ta_ket_qua: `Kết quả xét nghiệm ${i}`,
    });
  }
  return data;
}

function generateBenhAn(count: number = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_benh_an: i + 1,
      Ma_KCB: Math.floor(Math.random() * 1000) + 1,
      Ma_luot_kham: Math.floor(Math.random() * 1500) + 1,
      Ma_chuyen_khoa: Math.floor(Math.random() * 100) + 1,
      Ma_chuan_doan_benh: getRandomElement(diseases),
    });
  }
  return data;
}

function generateChiDinhDichVu(count: number = 1500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_cd: i + 1,
      Ma_luot_kham: Math.floor(Math.random() * 1500) + 1,
      Ma_dv: Math.floor(Math.random() * 200) + 1,
      Ma_xet_nghiem: Math.random() > 0.5 ? Math.floor(Math.random() * 500) + 1 : null,
      Ma_thu_thuat: Math.random() > 0.5 ? Math.floor(Math.random() * 100) + 1 : null,
      Tham_do_cn: 'Thông số chẩn đoán',
    });
  }
  return data;
}

function generateTaiLieuXetNghiem(count: number = 500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_tai_lieu: i + 1,
      Ten_tai_lieu: `Tài liệu xét nghiệm ${i}`,
      Duong_dan: `/files/xetNghiem_${i}.pdf`,
      Ma_xet_nghiem: Math.floor(Math.random() * 500) + 1,
    });
  }
  return data;
}

function generateLamViec(count: number = 2000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      Ma_dinh_danh_theo_co_so: i + 1,
      Ma_bac_si: Math.floor(Math.random() * 1000) + 1,
      Ma_co_so: Math.floor(Math.random() * 100) + 1,
    });
  }
  return data;
}

// ============================================================================
// MONGODB DOCUMENT GENERATORS
// ============================================================================

function generateMedicalRecordsDoc(count: number = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      _id: `medRec_${i}`,
      maBenhNhan: Math.floor(Math.random() * 1000) + 1,
      maLuotKham: Math.floor(Math.random() * 1500) + 1,
      ngayKham: generateDateTime(),
      chiSoSuc Khoe: {
        nhipMach: Math.floor(Math.random() * 40) + 60,
        nhipTho: Math.floor(Math.random() * 10) + 15,
        nhietDo: parseFloat((Math.random() * 2 + 36.5).toFixed(1)),
        huyetAp: `${Math.floor(Math.random() * 40) + 100}/${Math.floor(Math.random() * 30) + 60}`,
      },
      trieuChung: [getRandomElement(symptoms), getRandomElement(symptoms)],
      chanDoan: getRandomElement(diseases),
      dieuTri: {
        phuongPhap: 'Điều trị ngoại trú',
        loiDan: 'Lời dặn từ bác sĩ',
        loiDanChiTiet: 'Chi tiết lời dặn',
      },
      ghiChu: `Ghi chú bệnh án ${i}`,
      trangThai: ['Hoàn thành', 'Đang điều trị', 'Tạm dừng'][Math.floor(Math.random() * 3)],
      ngayTao: generateDateTime(),
      ngayCapNhat: generateDateTime(),
    });
  }
  return data;
}

function generateExaminationNotesDoc(count: number = 1500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      _id: `examNotes_${i}`,
      maLuotKham: (i % 1500) + 1,
      maBacSi: Math.floor(Math.random() * 1000) + 1,
      ngayGio: generateDateTime(),
      ghi ChúChungChỉ: `Ghi chú chung chỉ ${i}`,
      trieuChungKham: getRandomElement(symptoms),
      phuongPhapDieuTri: 'Điều trị ${i}',
      ketQuaKham: {
        binhThuong: Math.random() > 0.3,
        ghiChu: 'Ghi chú kết quả khám',
      },
      hinhAnh: [`/images/exam_${i}_1.jpg`, `/images/exam_${i}_2.jpg`],
      trangThai: 'Đã hoàn thành',
    });
  }
  return data;
}

function generatePrescriptionNotesDoc(count: number = 1200) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const medicines_list = [];
    for (let j = 0; j < Math.floor(Math.random() * 5) + 1; j++) {
      medicines_list.push({
        tenThuoc: `${getRandomElement(medicines)} ${j}`,
        lieuDung: `${Math.floor(Math.random() * 3) + 1} viên`,
        soLuong: Math.floor(Math.random() * 30) + 10,
        hướngDẫnSử: `Uống ${Math.floor(Math.random() * 3) + 1} lần/ngày`,
        ghiChu: 'Uống sau ăn cơm',
      });
    }
    data.push({
      _id: `prescNotes_${i}`,
      maDonThuoc: i + 1,
      maBenhNhan: Math.floor(Math.random() * 1000) + 1,
      maBacSi: Math.floor(Math.random() * 1000) + 1,
      ngayKe: generateDate(30),
      chanDoan: getRandomElement(diseases),
      thuocDieuTri: medicines_list,
      loiDan: 'Lời dặn từ bác sĩ',
      ghiChu: `Ghi chú đơn thuốc ${i}`,
      trangThai: ['Chưa cấp', 'Đã cấp', 'Hoàn thành'][Math.floor(Math.random() * 3)],
    });
  }
  return data;
}

function generatePatientNotesDoc(count: number = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      _id: `patientNotes_${i}`,
      maBenhNhan: i + 1,
      hoTen: generateName(),
      ngaySinh: generateDate(25550),
      gioiTinh: ['Nam', 'Nữ', 'Khác'][Math.floor(Math.random() * 3)],
      thongTinLienHe: {
        soDienThoai: generatePhone(),
        email: generateEmail(),
        diaChi: `${Math.floor(Math.random() * 1000)} Đường ABC`,
      },
      baoHiem: {
        soBaoHiem: `BH${Math.floor(Math.random() * 1000000000)}`,
        ngayHieuLuc: generateDate(730),
        ngayHetHan: generateDate(-180),
      },
      tienSuBenh: [
        'Bệnh 1',
        'Bệnh 2',
        'Bệnh 3',
      ],
      dUngThuoc: ['Không', 'Có'],
      tienSuGiaDinh: 'Cha bị tiểu đường',
      ghiChu: `Ghi chú bệnh nhân ${i}`,
      ngayTao: generateDateTime(),
    });
  }
  return data;
}

// ============================================================================
// MAIN GENERATOR
// ============================================================================

export async function generateCompleteSeedData(recordCount: number = 1000): Promise<SeedOutput> {
  console.log('🌱 Generating complete healthcare database seed data...');
  console.log(`📊 Record count per table: ${recordCount}\n`);

  const postgresql: { [key: string]: any[] } = {};
  const mongodb: { [key: string]: any[] } = {};

  // ===== POSTGRESQL REFERENCE DATA =====
  console.log('📚 PostgreSQL - Reference Data:');
  postgresql.tinh = generateTinh();
  console.log(`  ✓ tinh: ${postgresql.tinh.length}`);
  
  postgresql.huyen = generateHuyen();
  console.log(`  ✓ huyen: ${postgresql.huyen.length}`);
  
  postgresql.xa = generateXa();
  console.log(`  ✓ xa: ${postgresql.xa.length}`);
  
  postgresql.dan_toc = generateDanToc();
  console.log(`  ✓ dan_toc: ${postgresql.dan_toc.length}`);
  
  postgresql.quoc_tich = generateQuocTich();
  console.log(`  ✓ quoc_tich: ${postgresql.quoc_tich.length}`);
  
  postgresql.chuyen_khoa = generateChuyenKhoa();
  console.log(`  ✓ chuyen_khoa: ${postgresql.chuyen_khoa.length}`);
  
  postgresql.doi_tuong_kcb = generateDoiTuongKCB();
  console.log(`  ✓ doi_tuong_kcb: ${postgresql.doi_tuong_kcb.length}`);
  
  postgresql.loai_hinh_kham = generateLoaiHinhKham();
  console.log(`  ✓ loai_hinh_kham: ${postgresql.loai_hinh_kham.length}\n`);

  // ===== POSTGRESQL MASTER DATA =====
  console.log('🏥 PostgreSQL - Master Data:');
  postgresql.co_so_kham_benh = generateCoSoKhamBenh();
  console.log(`  ✓ co_so_kham_benh: ${postgresql.co_so_kham_benh.length}`);
  
  postgresql.bac_si = generateBacSi(recordCount);
  console.log(`  ✓ bac_si: ${postgresql.bac_si.length}`);
  
  postgresql.bao_hiem_y_te = generateBaoHiemYTe(recordCount);
  console.log(`  ✓ bao_hiem_y_te: ${postgresql.bao_hiem_y_te.length}`);
  
  postgresql.giam_ho = generateGiamHo();
  console.log(`  ✓ giam_ho: ${postgresql.giam_ho.length}`);
  
  postgresql.thuoc = generateThuoc();
  console.log(`  ✓ thuoc: ${postgresql.thuoc.length}`);
  
  postgresql.dich_vu = generateDichVu();
  console.log(`  ✓ dich_vu: ${postgresql.dich_vu.length}`);
  
  postgresql.thu_thuat_xet_nghiem = generateThuThuat();
  console.log(`  ✓ thu_thuat_xet_nghiem: ${postgresql.thu_thuat_xet_nghiem.length}\n`);

  // ===== POSTGRESQL TRANSACTION DATA =====
  console.log('📋 PostgreSQL - Transaction Data:');
  postgresql.ho_so_benh_nhan = generateHoSoBenhNhan(recordCount);
  console.log(`  ✓ ho_so_benh_nhan: ${postgresql.ho_so_benh_nhan.length}`);
  
  postgresql.kcb_ban_dau = generateKCBBanDau();
  console.log(`  ✓ kcb_ban_dau: ${postgresql.kcb_ban_dau.length}`);
  
  postgresql.thong_tin_kham = generateThongTinKham(recordCount + 500);
  console.log(`  ✓ thong_tin_kham: ${postgresql.thong_tin_kham.length}`);
  
  postgresql.don_thuoc = generateDonThuoc(recordCount + 200);
  console.log(`  ✓ don_thuoc: ${postgresql.don_thuoc.length}`);
  
  postgresql.ke_don = generateKeDon();
  console.log(`  ✓ ke_don: ${postgresql.ke_don.length}`);
  
  postgresql.thuoc_dieu_tri = generateThuocDieuTri();
  console.log(`  ✓ thuoc_dieu_tri: ${postgresql.thuoc_dieu_tri.length}`);
  
  postgresql.ket_qua_xet_nghiem = generateKetQuaXetNghiem();
  console.log(`  ✓ ket_qua_xet_nghiem: ${postgresql.ket_qua_xet_nghiem.length}`);
  
  postgresql.benh_an = generateBenhAn();
  console.log(`  ✓ benh_an: ${postgresql.benh_an.length}`);
  
  postgresql.chi_dinh_dich_vu = generateChiDinhDichVu();
  console.log(`  ✓ chi_dinh_dich_vu: ${postgresql.chi_dinh_dich_vu.length}`);
  
  postgresql.tai_lieu_xet_nghiem = generateTaiLieuXetNghiem();
  console.log(`  ✓ tai_lieu_xet_nghiem: ${postgresql.tai_lieu_xet_nghiem.length}`);
  
  postgresql.lam_viec = generateLamViec();
  console.log(`  ✓ lam_viec: ${postgresql.lam_viec.length}\n`);

  // ===== MONGODB DOCUMENT DATA =====
  console.log('📄 MongoDB - Document Collections:');
  mongodb.medical_records = generateMedicalRecordsDoc(recordCount);
  console.log(`  ✓ medical_records: ${mongodb.medical_records.length}`);
  
  mongodb.examination_notes = generateExaminationNotesDoc(recordCount + 500);
  console.log(`  ✓ examination_notes: ${mongodb.examination_notes.length}`);
  
  mongodb.prescription_notes = generatePrescriptionNotesDoc(recordCount + 200);
  console.log(`  ✓ prescription_notes: ${mongodb.prescription_notes.length}`);
  
  mongodb.patient_notes = generatePatientNotesDoc(recordCount);
  console.log(`  ✓ patient_notes: ${mongodb.patient_notes.length}\n`);

  const metadata = {
    createdAt: new Date().toISOString(),
    totalRecords: Object.values(postgresql).reduce((sum, arr) => sum + arr.length, 0) + 
                  Object.values(mongodb).reduce((sum, arr) => sum + arr.length, 0),
    tablesCount: Object.keys(postgresql).length + Object.keys(mongodb).length,
  };

  return { postgresql, mongodb, metadata };
}

export function exportToFiles(data: SeedOutput, outputDir: string = '.') {
  const pgDir = path.join(outputDir, 'seeds', 'postgresql');
  const mgDir = path.join(outputDir, 'seeds', 'mongodb');

  // Create directories
  if (!fs.existsSync(pgDir)) fs.mkdirSync(pgDir, { recursive: true });
  if (!fs.existsSync(mgDir)) fs.mkdirSync(mgDir, { recursive: true });

  // Export PostgreSQL data
  for (const [table, records] of Object.entries(data.postgresql)) {
    fs.writeFileSync(
      path.join(pgDir, `${table}.json`),
      JSON.stringify(records, null, 2),
      'utf-8'
    );
  }

  // Export MongoDB data
  for (const [collection, records] of Object.entries(data.mongodb)) {
    fs.writeFileSync(
      path.join(mgDir, `${collection}.json`),
      JSON.stringify(records, null, 2),
      'utf-8'
    );
  }

  console.log(`✅ Data exported to ${outputDir}/seeds/`);
}
