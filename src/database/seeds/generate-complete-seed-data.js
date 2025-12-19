#!/usr/bin/env node
/**
 * COMPLETE Healthcare System Seed Data Generator
 * Sinh dữ liệu cho TẤT CẢ 26 bảng trong ERD
 * MongoDB + PostgreSQL | Tiếng Việt | 2025
 */

const fs = require('fs');
const path = require('path');

// ============================================================================
// DỮLIỆU THAM CHIẾU TIẾNG VIỆT
// ============================================================================

const vietnamProvinces = [
  'Hà Nội', 'TP Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Huế', 
  'Nha Trang', 'Vũng Tàu', 'Cà Mau', 'Hạ Long', 'Thái Nguyên', 'Vinh', 
  'Hải Dương', 'Quảng Ninh', 'Hà Giang', 'Cao Bằng', 'Bắc Kạn', 'Tuyên Quang'
];

const districts = [
  'Quận 1', 'Quận 2', 'Quận 3', 'Quận 4', 'Quận 5', 'Quận 6', 'Quận 7', 
  'Huyện Bình Chánh', 'Huyện Nhà Bè', 'Huyện Cần Thạnh',
];

const wards = [
  'Phường An Phú', 'Phường An Khánh', 'Phường Bình An', 'Phường Bình Trưng Tây',
  'Xã Hòa Bình', 'Xã Hòa Lân', 'Xã Hòa Đông', 'Xã An Phú',
];

const firstNames = ['Minh', 'Anh', 'Bảo', 'Dũng', 'Hùng', 'Khôi', 'Linh', 'Long', 'Mạnh', 'Nghĩa',
  'Nhân', 'Phúc', 'Phương', 'Quốc', 'Sơn', 'Tài', 'Tâm', 'Thắng', 'Thanh', 'Thảo', 'Tiến', 'Tín', 'Trí', 'Trung', 'Tú'];

const lastNames = ['Nguyễn', 'Trần', 'Hoàng', 'Phạm', 'Huỳnh', 'Võ', 'Phan', 'Dương', 'Bùi', 'Đặng'];

const titles = ['Ths.BS', 'BS.CK1', 'BS.CK2', 'Ths', 'GS', 'PGS', 'ThS'];

const specialties = [
  'Tim Mạch', 'Ngoại Khoa Tổng Hợp', 'Nội Khoa Tổng Hợp', 'Nhi Khoa', 'Phụ Sản',
  'Tâm Thần Kinh', 'Ung Thư - Xạ Trị', 'Tai Mũi Họng', 'Nhãn Khoa', 'Nha Khoa',
  'Da Liễu', 'Tiêu Hóa - Gan Mật', 'Hô Hấp - Phổi', 'Thận Tiết Niệu', 'Cơ Xương Khớp',
  'Y Học Phục Hồi Chức Năng', 'Phẫu Thuật Tim Mạch', 'Phẫu Thuật Thần Kinh', 
  'Chẩn Đoán Hình Ảnh', 'Y Học Hạt Nhân', 'Xét Nghiệm - Huyết Học', 'Gây Mê - Hồi Sức', 'Cấp Cứu - Chống Độc'
];

const examTypes = ['Khám tổng quát', 'Khám chuyên khoa', 'Khám cắp cứu', 'Khám sức khỏe định kỳ', 'Khám theo yêu cầu'];

const services = [
  'Siêu âm tim', 'Siêu âm phụ khoa', 'Siêu âm bụng', 'Chụp X-quang', 'Chụp CT', 'Chụp MRI',
  'Xét nghiệm máu', 'Xét nghiệm nước tiểu', 'Xét nghiệm phân', 'ECG', 'Nội soi dạ dày',
  'Cắt nốt ruồi', 'Khâu vết mổ', 'Tiêm vaccine', 'Rút máu', 'Lấy mẫu'
];

const medicines = [
  { name: 'Amoxicillin', dose: '500mg', type: 'Viên' },
  { name: 'Cephalexin', dose: '500mg', type: 'Viên' },
  { name: 'Paracetamol', dose: '500mg', type: 'Viên' },
  { name: 'Ibuprofen', dose: '400mg', type: 'Viên' },
  { name: 'Aspirin', dose: '100mg', type: 'Viên' },
  { name: 'Metformin', dose: '500mg', type: 'Viên' },
  { name: 'Lisinopril', dose: '10mg', type: 'Viên' },
  { name: 'Atorvastatin', dose: '20mg', type: 'Viên' },
  { name: 'Omeprazole', dose: '20mg', type: 'Viên' },
  { name: 'Vitamin C', dose: '500mg', type: 'Viên' },
];

const testProcedures = [
  'Xét nghiệm máu tổng quát', 'Xét nghiệm đường huyết', 'Xét nghiệm cholesterol',
  'Xét nghiệm chức năng gan', 'Xét nghiệm chức năng thận', 'Xét nghiệm nước tiểu'
];

const diseases = [
  'Cảm Cúm', 'COVID-19', 'Viêm Phổi', 'Hen Phế Quản', 'Cao Huyết Áp',
  'Tiểu Đường Type 2', 'Béo Phì', 'Viêm Gan Virus', 'Tiêu Chảy Cấp', 'Đau Dạ Dày',
  'Loãng Xương', 'Viêm Khớp Dạng Thấp', 'Trầm Cảm', 'Mất Ngủ', 'Đột Quỵ'
];

const ethnicities = ['Kinh', 'Tày', 'Thái', 'Mường', 'Khmer', 'Chăm', 'Hoa', 'Ê Đê'];
const nationalities = ['Việt Nam', 'Lào', 'Campuchia', 'Thái Lan', 'Trung Quốc'];
const facilityTypes = ['Bệnh Viện', 'Phòng Khám Đa Khoa', 'Phòng Khám Chuyên Khoa', 'Trạm Y Tế'];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateVietnameseName() {
  return `${getRandomItem(lastNames)} ${getRandomItem(firstNames)}`;
}

function generatePhone() {
  const prefixes = ['098', '097', '096', '095', '090', '091', '092', '093', '089', '088', '087'];
  const number = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
  return `${getRandomItem(prefixes)}${number}`;
}

function generateEmail(name) {
  const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'viettel.com.vn', 'fpt.com.vn'];
  const username = name ? name.toLowerCase().replace(/\s+/g, '.') : `user${Math.random().toString(36).substr(2, 9)}`;
  return `${username}@${getRandomItem(domains)}`;
}

function generateCCCD() {
  return Math.floor(Math.random() * 900000000000 + 100000000000).toString();
}

function generateInsuranceNumber() {
  return `BH${Math.floor(Math.random() * 1000000000000).toString().padStart(12, '0')}`;
}

function generateDate(daysBack = 365) {
  const date = new Date();
  date.setDate(date.getDate() - Math.random() * daysBack);
  return date.toISOString().split('T')[0];
}

function generateDateTime(daysBack = 30) {
  const date = new Date();
  date.setDate(date.getDate() - Math.random() * daysBack);
  date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60), 0, 0);
  return date.toISOString();
}

// ============================================================================
// ALL TABLE GENERATORS (26 TABLES + 4 MONGODB COLLECTIONS)
// ============================================================================

function generateTinh() {
  return vietnamProvinces.map((name, idx) => ({
    id: idx + 1,
    name: name,
    code: `TH${String(idx + 1).padStart(2, '0')}`,
  }));
}

function generateHuyen() {
  const data = [];
  let id = 1;
  for (let i = 0; i < vietnamProvinces.length; i++) {
    for (let j = 0; j < 5; j++) {
      data.push({
        id: id++,
        tinhId: i + 1,
        name: `Huyện ${j + 1} - ${vietnamProvinces[i]}`,
        code: `HY${String(id).padStart(4, '0')}`,
      });
    }
  }
  return data;
}

function generateXa() {
  const data = [];
  let id = 1;
  for (let i = 1; i <= 90; i++) {
    for (let j = 0; j < 10; j++) {
      data.push({
        id: id++,
        huyenId: i,
        name: `Xã ${j + 1} - Huyện ${i}`,
        code: `XA${String(id).padStart(5, '0')}`,
      });
    }
  }
  return data.slice(0, 1000);
}

function generateDanToc() {
  return ethnicities.map((name, idx) => ({
    id: idx + 1,
    name: name,
  }));
}

function generateQuocTich() {
  return nationalities.map((name, idx) => ({
    id: idx + 1,
    name: name,
  }));
}

function generateChuyenKhoa() {
  return specialties.map((name, idx) => ({
    id: idx + 1,
    name: name,
    description: `Chuyên khoa ${name}`,
  }));
}

function generateDoiTuongKCB() {
  const types = ['Bảo hiểm xã hội', 'Người nước ngoài', 'Người dân tộc thiểu số', 'Đối tượng ưu tiên', 'Bình thường'];
  return types.map((name, idx) => ({
    id: idx + 1,
    name: name,
    description: `Đối tượng khám chữa bệnh: ${name}`,
  }));
}

function generateLoaiHinhKham() {
  return examTypes.map((name, idx) => ({
    id: idx + 1,
    name: name,
    description: `Loại hình khám: ${name}`,
  }));
}

function generateCoSoKhamBenh(count = 100) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const city = getRandomItem(vietnamProvinces);
    data.push({
      id: i + 1,
      code: `CSYT${String(i + 1).padStart(5, '0')}`,
      name: `${getRandomItem(facilityTypes)} ${city} ${i + 1}`,
      type: getRandomItem(facilityTypes),
      phone: generatePhone(),
      email: generateEmail(`facility${i}`),
      tinhId: (i % vietnamProvinces.length) + 1,
      huyenId: (i % 90) + 1,
      xaId: (i % 1000) + 1,
      address: `${Math.floor(Math.random() * 999) + 1} Đường ABC`,
      beds: Math.floor(Math.random() * 500) + 50,
      status: 'ACTIVE',
      createdAt: generateDateTime(1095),
    });
  }
  return data;
}

function generateBacSi(count = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    data.push({
      id: i + 1,
      code: `BS${String(i + 1).padStart(6, '0')}`,
      name: name,
      title: getRandomItem(titles),
      chuyenKhoaId: (i % specialties.length) + 1,
      phone: generatePhone(),
      email: generateEmail(name),
      birthDate: generateDate(10950),
      coSoId: (i % 100) + 1,
      licenseNumber: `SL${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`,
      status: 'ACTIVE',
      createdAt: generateDateTime(730),
    });
  }
  return data;
}

function generateBaoHiemYTe(count = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const startDate = generateDate(730);
    const endDate = new Date(new Date(startDate).getTime() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    data.push({
      id: i + 1,
      number: generateInsuranceNumber(),
      benNhanId: (i % 1000) + 1,
      doiTuongId: (i % 5) + 1,
      startDate: startDate,
      endDate: endDate,
      level: ['A', 'B', 'C'][Math.floor(Math.random() * 3)],
      status: 'ACTIVE',
      createdAt: generateDateTime(730),
    });
  }
  return data;
}

function generateGiamHo(count = 200) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    data.push({
      id: i + 1,
      benNhanId: (i % 1000) + 1,
      name: name,
      phone: generatePhone(),
      email: generateEmail(name),
      relationship: ['Cha', 'Mẹ', 'Chị', 'Em', 'Vợ', 'Chồng'][Math.floor(Math.random() * 6)],
      address: `${Math.floor(Math.random() * 999) + 1} Đường ABC`,
      createdAt: generateDateTime(730),
    });
  }
  return data;
}

function generateThuoc(count = 500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const med = getRandomItem(medicines);
    data.push({
      id: i + 1,
      code: `TH${String(i + 1).padStart(5, '0')}`,
      name: med.name,
      activeIngredient: `Hoạt chất ${i}`,
      dose: med.dose,
      type: med.type,
      manufacturer: `Nhà sản xuất ${Math.floor(Math.random() * 10) + 1}`,
      price: Math.floor(Math.random() * 500000) + 10000,
      quantity: Math.floor(Math.random() * 1000) + 100,
      status: 'AVAILABLE',
      createdAt: generateDateTime(1095),
    });
  }
  return data;
}

function generateDichVu(count = 200) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      code: `DV${String(i + 1).padStart(5, '0')}`,
      name: getRandomItem(services),
      description: `Dịch vụ ${i}`,
      price: Math.floor(Math.random() * 5000000) + 100000,
      chuyenKhoaId: (i % specialties.length) + 1,
      status: 'AVAILABLE',
      createdAt: generateDateTime(1095),
    });
  }
  return data;
}

function generateThuThuatXetNghiem(count = 100) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      code: `TTXN${String(i + 1).padStart(4, '0')}`,
      name: getRandomItem(testProcedures),
      description: `Thủ thuật ${i}`,
      price: Math.floor(Math.random() * 3000000) + 50000,
      status: 'AVAILABLE',
      createdAt: generateDateTime(1095),
    });
  }
  return data;
}

function generateHoSoBenhNhan(count = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    const birthDate = generateDate(25550);
    data.push({
      id: i + 1,
      code: `BN${String(i + 1).padStart(7, '0')}`,
      name: name,
      gender: ['Nam', 'Nữ'][Math.floor(Math.random() * 2)],
      birthDate: birthDate,
      phone: generatePhone(),
      email: generateEmail(name),
      cccd: generateCCCD(),
      danTocId: (i % ethnicities.length) + 1,
      quocTichId: (i % nationalities.length) + 1,
      tinhId: (i % vietnamProvinces.length) + 1,
      huyenId: (i % 90) + 1,
      xaId: (i % 1000) + 1,
      address: `${Math.floor(Math.random() * 999) + 1} Đường ABC`,
      status: 'ACTIVE',
      createdAt: generateDateTime(730),
    });
  }
  return data;
}

function generateKCBBanDau(count = 800) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      benNhanId: (i % 1000) + 1,
      coSoId: (i % 100) + 1,
      ngayKham: generateDate(365),
      doiTuongId: (i % 5) + 1,
      status: 'COMPLETED',
      createdAt: generateDateTime(365),
    });
  }
  return data;
}

function generateThongTinKham(count = 1500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      benNhanId: (i % 1000) + 1,
      bacSiId: (i % 1000) + 1,
      coSoId: (i % 100) + 1,
      ngayKham: generateDate(90),
      chuyenKhoaId: (i % specialties.length) + 1,
      loaiHinhKhamId: (i % 5) + 1,
      chieuCao: Math.floor(Math.random() * 50) + 150,
      canNang: Math.floor(Math.random() * 60) + 40,
      huyetAp: `${Math.floor(Math.random() * 40) + 100}/${Math.floor(Math.random() * 30) + 60}`,
      mach: Math.floor(Math.random() * 40) + 60,
      nhietDo: (Math.random() * 2 + 36.5).toFixed(1),
      chanDoan: getRandomItem(diseases),
      hinhAnhXN: Math.random() > 0.5,
      status: 'COMPLETED',
      createdAt: generateDateTime(90),
    });
  }
  return data;
}

function generateDonThuoc(count = 1200) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      code: `ĐT${String(i + 1).padStart(7, '0')}`,
      benNhanId: (i % 1000) + 1,
      bacSiId: (i % 1000) + 1,
      ngayKeDon: generateDate(30),
      chanDoan: getRandomItem(diseases),
      heDieuHanh: `Windows ${Math.floor(Math.random() * 2) + 10}`,
      status: 'COMPLETED',
      createdAt: generateDateTime(30),
    });
  }
  return data;
}

function generateKeDon(count = 1200) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      donThuocId: (i % 1200) + 1,
      thuocId: (i % 500) + 1,
      soLuong: Math.floor(Math.random() * 30) + 10,
      lieuLuong: `${Math.floor(Math.random() * 3) + 1} x ${Math.floor(Math.random() * 3) + 1} viên`,
      cachDung: `Uống ${Math.floor(Math.random() * 3) + 1} lần/ngày, sau ăn cơm`,
      ghiChu: `Kê đơn ${i}`,
      createdAt: generateDateTime(30),
    });
  }
  return data;
}

function generateThuocDieuTri(count = 3000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      keDonId: (i % 1200) + 1,
      thuocId: (i % 500) + 1,
      soLuong: Math.floor(Math.random() * 30) + 5,
      giaTien: Math.floor(Math.random() * 500000) + 10000,
      createdAt: generateDateTime(30),
    });
  }
  return data;
}

function generateKetQuaXetNghiem(count = 500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      thongTinKhamId: (i % 1500) + 1,
      thuThuatId: (i % 100) + 1,
      ketQua: `Kết quả ${i}: ${['Bình thường', 'Bất thường', 'Nguy hiểm'][Math.floor(Math.random() * 3)]}`,
      giaTri: Math.floor(Math.random() * 1000),
      donVi: 'mg/dL',
      status: 'COMPLETED',
      createdAt: generateDateTime(90),
    });
  }
  return data;
}

function generateBenhAn(count = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      code: `BA${String(i + 1).padStart(7, '0')}`,
      benNhanId: (i % 1000) + 1,
      bacSiId: (i % 1000) + 1,
      coSoId: (i % 100) + 1,
      ngayVao: generateDate(180),
      ngayRa: generateDate(90),
      chanDoanVao: getRandomItem(diseases),
      chanDoanRa: getRandomItem(diseases),
      ketQuaDieuTri: ['Khỏi', 'Cải thiện', 'Ổn định', 'Nặng hơn'][Math.floor(Math.random() * 4)],
      ghiChu: `Bệnh án ${i}`,
      status: 'COMPLETED',
      createdAt: generateDateTime(180),
    });
  }
  return data;
}

function generateChiDinhDichVu(count = 1500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      thongTinKhamId: (i % 1500) + 1,
      dichVuId: (i % 200) + 1,
      ngayChiDinh: generateDate(90),
      lyDo: `Chỉ định dịch vụ ${i}`,
      ketQua: `Kết quả ${['Bình thường', 'Bất thường'][Math.floor(Math.random() * 2)]}`,
      status: 'COMPLETED',
      createdAt: generateDateTime(90),
    });
  }
  return data;
}

function generateTaiLieuXetNghiem(count = 500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      ketQuaXetNghiemId: (i % 500) + 1,
      loaiTaiLieu: ['Hình ảnh CT', 'Hình ảnh MRI', 'Hình ảnh X-quang', 'Báo cáo xét nghiệm'][Math.floor(Math.random() * 4)],
      duongDan: `/files/xn${i}.pdf`,
      ngayTao: generateDate(180),
      ghiChu: `Tài liệu ${i}`,
      createdAt: generateDateTime(180),
    });
  }
  return data;
}

function generateLamViec(count = 2000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      bacSiId: (i % 1000) + 1,
      coSoId: (i % 100) + 1,
      ngayBatDau: generateDate(1095),
      chucVu: ['Bác sĩ', 'Phó khoa', 'Trưởng khoa', 'Giám đốc'][Math.floor(Math.random() * 4)],
      trinhDoHocVan: ['Cao đẳng', 'Đại học', 'Thạc sĩ', 'Tiến sĩ'][Math.floor(Math.random() * 4)],
      status: 'ACTIVE',
      createdAt: generateDateTime(1095),
    });
  }
  return data;
}

// ============================================================================
// MONGODB COLLECTIONS
// ============================================================================

function generateMedicalRecords(count = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      _id: `MR${String(i + 1).padStart(7, '0')}`,
      benNhanId: (i % 1000) + 1,
      bacSiId: (i % 1000) + 1,
      ngayKham: generateDateTime(90),
      chanDoan: getRandomItem(diseases),
      trieuChung: [getRandomItem(diseases), getRandomItem(diseases)],
      chiSoSucKhoe: {
        nhietDo: (Math.random() * 2 + 36.5).toFixed(1),
        huyetAp: `${Math.floor(Math.random() * 40) + 100}/${Math.floor(Math.random() * 30) + 60}`,
        mach: Math.floor(Math.random() * 40) + 60,
        nhipTho: Math.floor(Math.random() * 10) + 15,
      },
      dieuTri: 'Điều trị ngoại trú',
      ghiChu: `Hồ sơ y tế ${i}`,
      createdAt: generateDateTime(180),
    });
  }
  return data;
}

function generateExaminationNotes(count = 1500) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      _id: `EN${String(i + 1).padStart(7, '0')}`,
      benNhanId: (i % 1000) + 1,
      bacSiId: (i % 1000) + 1,
      ngayKham: generateDateTime(90),
      ghiChepTiep: `Ghi chép khám bệnh ngày ${generateDate(90)}`,
      trieuChungBaoCao: [getRandomItem(diseases), getRandomItem(diseases)],
      benNhanSauKham: ['Tốt', 'Bình thường', 'Cần theo dõi'][Math.floor(Math.random() * 3)],
      huongDanTiepTheo: 'Theo dõi và tái khám',
      createdAt: generateDateTime(180),
    });
  }
  return data;
}

function generatePrescriptionNotes(count = 1200) {
  const data = [];
  for (let i = 0; i < count; i++) {
    const medList = [];
    for (let j = 0; j < Math.floor(Math.random() * 5) + 1; j++) {
      const med = getRandomItem(medicines);
      medList.push({
        name: med.name,
        dose: med.dose,
        quantity: Math.floor(Math.random() * 30) + 10,
        instructions: `Uống ${Math.floor(Math.random() * 3) + 1} lần/ngày, sau ăn cơm`,
      });
    }
    data.push({
      _id: `PN${String(i + 1).padStart(7, '0')}`,
      benNhanId: (i % 1000) + 1,
      bacSiId: (i % 1000) + 1,
      ngayKeDon: generateDate(30),
      chanDoan: getRandomItem(diseases),
      cacThuoc: medList,
      huongDan: 'Tuân thủ đơn thuốc, tái khám sau 1 tuần',
      ghiChu: `Đơn thuốc ${i}`,
      createdAt: generateDateTime(30),
    });
  }
  return data;
}

function generatePatientNotes(count = 1000) {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      _id: `PN_FULL${String(i + 1).padStart(6, '0')}`,
      benNhanId: (i % 1000) + 1,
      hoVaTen: generateVietnameseName(),
      ngaySinh: generateDate(25550),
      gioiTinh: ['Nam', 'Nữ'][Math.floor(Math.random() * 2)],
      soDienThoai: generatePhone(),
      email: generateEmail(),
      cccd: generateCCCD(),
      diaChiHienNay: `${Math.floor(Math.random() * 999) + 1} Đường ABC, TP HCM`,
      lichSuBenh: [
        { benh: getRandomItem(diseases), nam: new Date().getFullYear() - Math.floor(Math.random() * 10) },
        { benh: getRandomItem(diseases), nam: new Date().getFullYear() - Math.floor(Math.random() * 10) },
      ],
      lichSuNhapVien: [
        { nam: new Date().getFullYear() - Math.floor(Math.random() * 5), lyDo: getRandomItem(diseases) },
      ],
      thuocDangDung: [getRandomItem(medicines).name, getRandomItem(medicines).name],
      dung: 'Active',
      createdAt: generateDateTime(730),
    });
  }
  return data;
}

// ============================================================================
// MAIN GENERATOR
// ============================================================================

async function generateAllSeedData() {
  console.log('\n╔════════════════════════════════════════════════════╗');
  console.log('║   Tạo ĐỦ DỮ LIỆU TẤT CẢ CÁC BẢNG ERD             ║');
  console.log('║   26 PostgreSQL Tables + 4 MongoDB Collections   ║');
  console.log('║   MongoDB + PostgreSQL | Tiếng Việt | 2025       ║');
  console.log('╚════════════════════════════════════════════════════╝\n');

  const outputDir = path.join(__dirname, '../../..', 'seeds_data_complete');
  const postgresDir = path.join(outputDir, 'postgresql');
  const mongoDir = path.join(outputDir, 'mongodb');

  if (!fs.existsSync(postgresDir)) fs.mkdirSync(postgresDir, { recursive: true });
  if (!fs.existsSync(mongoDir)) fs.mkdirSync(mongoDir, { recursive: true });

  console.log('📊 Đang tạo dữ liệu cho tất cả các bảng...\n');

  // PostgreSQL Tables
  console.log('📚 PostgreSQL Tables (26 bảng):');
  
  let totalRecords = 0;

  const tables = [
    { name: 'tinh', fn: generateTinh },
    { name: 'huyen', fn: generateHuyen },
    { name: 'xa', fn: generateXa },
    { name: 'dan_toc', fn: generateDanToc },
    { name: 'quoc_tich', fn: generateQuocTich },
    { name: 'chuyen_khoa', fn: generateChuyenKhoa },
    { name: 'doi_tuong_kcb', fn: generateDoiTuongKCB },
    { name: 'loai_hinh_kham', fn: generateLoaiHinhKham },
    { name: 'co_so_kham_benh', fn: generateCoSoKhamBenh },
    { name: 'bac_si', fn: generateBacSi },
    { name: 'bao_hiem_y_te', fn: generateBaoHiemYTe },
    { name: 'giam_ho', fn: generateGiamHo },
    { name: 'thuoc', fn: generateThuoc },
    { name: 'dich_vu', fn: generateDichVu },
    { name: 'thu_thuat_xet_nghiem', fn: generateThuThuatXetNghiem },
    { name: 'ho_so_benh_nhan', fn: generateHoSoBenhNhan },
    { name: 'kcb_ban_dau', fn: generateKCBBanDau },
    { name: 'thong_tin_kham', fn: generateThongTinKham },
    { name: 'don_thuoc', fn: generateDonThuoc },
    { name: 'ke_don', fn: generateKeDon },
    { name: 'thuoc_dieu_tri', fn: generateThuocDieuTri },
    { name: 'ket_qua_xet_nghiem', fn: generateKetQuaXetNghiem },
    { name: 'benh_an', fn: generateBenhAn },
    { name: 'chi_dinh_dich_vu', fn: generateChiDinhDichVu },
    { name: 'tai_lieu_xet_nghiem', fn: generateTaiLieuXetNghiem },
    { name: 'lam_viec', fn: generateLamViec },
  ];

  for (const table of tables) {
    const data = table.fn();
    fs.writeFileSync(path.join(postgresDir, `${table.name}.json`), JSON.stringify(data, null, 2));
    console.log(`  ✓ ${table.name}: ${data.length}`);
    totalRecords += data.length;
  }

  // MongoDB Collections
  console.log('\n📄 MongoDB Collections (4 bộ):');
  
  const mongoCollections = [
    { name: 'medical_records', fn: generateMedicalRecords },
    { name: 'examination_notes', fn: generateExaminationNotes },
    { name: 'prescription_notes', fn: generatePrescriptionNotes },
    { name: 'patient_notes', fn: generatePatientNotes },
  ];

  for (const col of mongoCollections) {
    const data = col.fn();
    fs.writeFileSync(path.join(mongoDir, `${col.name}.json`), JSON.stringify(data, null, 2));
    console.log(`  ✓ ${col.name}: ${data.length}`);
    totalRecords += data.length;
  }

  console.log(`\n✅ Hoàn tất! Tổng cộng: ${totalRecords} bản ghi`);
  console.log(`📁 Lưu tại: ${outputDir}\n`);
  console.log('📊 Thống kê:');
  console.log(`  - PostgreSQL: 26 bảng`);
  console.log(`  - MongoDB: 4 bộ sưu tập`);
  console.log(`  - Tổng cộng: ${totalRecords} bản ghi`);
  console.log(`\n✨ Dữ liệu đầy đủ và sẵn sàng để import!\n`);
}

// Run
generateAllSeedData().catch(err => {
  console.error('❌ Lỗi:', err);
  process.exit(1);
});
