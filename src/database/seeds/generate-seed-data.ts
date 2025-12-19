/**
 * Vietnamese Healthcare Realistic Seed Data Generator
 * Generates 1000+ records for each table with realistic Vietnamese healthcare data
 */

// ============================================================================
// VIETNAMESE NAMES, LOCATIONS, AND SPECIALIZATIONS
// ============================================================================

const vietnameseFirstNames = [
  'Anh', 'Bảo', 'Châu', 'Dũng', 'Gia', 'Hải', 'Hạ', 'Hùng', 'Khôi', 'Linh',
  'Long', 'Mạnh', 'Minh', 'Mỹ', 'Nghĩa', 'Nhân', 'Nhi', 'Nhật', 'Phúc', 'Phương',
  'Quyết', 'Sơn', 'Tài', 'Tâm', 'Thắng', 'Thanh', 'Thảo', 'Thế', 'Thiên', 'Thịnh',
  'Thúy', 'Thương', 'Tiến', 'Tín', 'Trí', 'Trung', 'Tú', 'Tuấn', 'Tường', 'Tùng',
  'Uyên', 'Văn', 'Vân', 'Việt', 'Vĩnh', 'Vũ', 'Xuân', 'Xuân', 'Yên', 'Ý',
];

const vietnameseLastNames = [
  'Nguyễn', 'Trần', 'Hoàng', 'Phạm', 'Huỳnh', 'Võ', 'Phan', 'Dương', 'Bùi',
  'Đặng', 'Tạ', 'Tô', 'Lý', 'Hồ', 'Cù', 'Chu', 'Vương',
];

const vietnameseProvinces = [
  { name: 'Hà Nội', code: '01' },
  { name: 'TP Hồ Chí Minh', code: '79' },
  { name: 'Đà Nẵng', code: '49' },
  { name: 'Hải Phòng', code: '31' },
  { name: 'Cần Thơ', code: '92' },
  { name: 'An Giang', code: '89' },
  { name: 'Bà Rịa-Vũng Tàu', code: '77' },
  { name: 'Bạc Liêu', code: '95' },
  { name: 'Bắc Giang', code: '24' },
  { name: 'Bắc Kạn', code: '06' },
  { name: 'Bắc Ninh', code: '27' },
  { name: 'Bến Tre', code: '84' },
  { name: 'Bình Định', code: '52' },
  { name: 'Bình Dương', code: '81' },
  { name: 'Bình Phước', code: '74' },
  { name: 'Bình Thuận', code: '60' },
  { name: 'Cà Mau', code: '96' },
  { name: 'Cao Bằng', code: '04' },
  { name: 'Đắk Lắk', code: '66' },
  { name: 'Đắk Nông', code: '67' },
  { name: 'Điện Biên', code: '71' },
  { name: 'Đồng Nai', code: '75' },
  { name: 'Đồng Tháp', code: '87' },
  { name: 'Gia Lai', code: '64' },
  { name: 'Hà Giang', code: '03' },
  { name: 'Hà Nam', code: '35' },
  { name: 'Hà Tĩnh', code: '42' },
  { name: 'Hải Dương', code: '30' },
  { name: 'Hòa Bình', code: '17' },
  { name: 'Khánh Hòa', code: '56' },
  { name: 'Kiên Giang', code: '91' },
  { name: 'Kon Tum', code: '62' },
  { name: 'Lai Châu', code: '12' },
  { name: 'Lâm Đồng', code: '68' },
  { name: 'Lạng Sơn', code: '20' },
  { name: 'Lào Cai', code: '10' },
  { name: 'Long An', code: '80' },
  { name: 'Nam Định', code: '36' },
  { name: 'Nghệ An', code: '40' },
  { name: 'Ninh Bình', code: '37' },
  { name: 'Ninh Thuận', code: '58' },
  { name: 'Phú Thọ', code: '25' },
  { name: 'Phú Yên', code: '54' },
  { name: 'Quảng Bình', code: '44' },
  { name: 'Quảng Nam', code: '51' },
  { name: 'Quảng Ngãi', code: '55' },
  { name: 'Quảng Ninh', code: '22' },
  { name: 'Quảng Trị', code: '45' },
  { name: 'Sóc Trăng', code: '94' },
  { name: 'Sơn La', code: '14' },
  { name: 'Tây Ninh', code: '72' },
  { name: 'Thái Bình', code: '34' },
  { name: 'Thái Nguyên', code: '19' },
  { name: 'Thanh Hóa', code: '38' },
  { name: 'Thừa Thiên-Huế', code: '46' },
  { name: 'Tiền Giang', code: '82' },
  { name: 'Tuyên Quang', code: '07' },
  { name: 'Vĩnh Long', code: '86' },
  { name: 'Vĩnh Phúc', code: '26' },
  { name: 'Yên Bái', code: '11' },
];

const medicalSpecializations = [
  'Tim Mạch',
  'Ngoại Khoa',
  'Nội Khoa',
  'Nhi Khoa',
  'Phụ Sản',
  'Tâm Thần Kinh',
  'Ung Thư',
  'Tai Mũi Họng',
  'Mắt',
  'Răng Hàm Mặt',
  'Da Liễu',
  'Tiêu Hóa',
  'Hô Hấp',
  'Thận Tiết Niệu',
  'Cơ Xương Khớp',
  'Châm Cứu Vật Lý Trị Liệu',
  'Y Học Cấp Cứu',
  'Gây Mê Hồi Sức',
  'Phẫu Thuật Tim',
  'Phẫu Thuật Thần Kinh',
  'Chẩn Đoán Hình Ảnh',
  'Xét Nghiệm',
  'Bệnh Lý',
];

const medicines = [
  { name: 'Amoxicillin', dosage: '500mg', unit: 'viên' },
  { name: 'Paracetamol', dosage: '500mg', unit: 'viên' },
  { name: 'Ibuprofen', dosage: '400mg', unit: 'viên' },
  { name: 'Aspirin', dosage: '100mg', unit: 'viên' },
  { name: 'Metformin', dosage: '500mg', unit: 'viên' },
  { name: 'Lisinopril', dosage: '10mg', unit: 'viên' },
  { name: 'Atorvastatin', dosage: '20mg', unit: 'viên' },
  { name: 'Omeprazole', dosage: '20mg', unit: 'viên' },
  { name: 'Loratadine', dosage: '10mg', unit: 'viên' },
  { name: 'Vitamin C', dosage: '500mg', unit: 'viên' },
  { name: 'Vitamin B', dosage: '1mg', unit: 'viên' },
  { name: 'Calcium', dosage: '600mg', unit: 'viên' },
  { name: 'Iron', dosage: '325mg', unit: 'viên' },
  { name: 'Zinc', dosage: '15mg', unit: 'viên' },
  { name: 'Dextromethorphan', dosage: '15mg', unit: 'ml' },
  { name: 'Guaifenesin', dosage: '200mg', unit: 'ml' },
  { name: 'Cough Syrup', dosage: '10ml', unit: 'chai' },
  { name: 'Antibiotic Cream', dosage: '1%', unit: 'tuýp' },
  { name: 'Hydrocortisone', dosage: '1%', unit: 'tuýp' },
  { name: 'Saline Solution', dosage: '0.9%', unit: 'chai' },
];

const diseases = [
  'Cảm Cúm',
  'Ho Thông Thường',
  'Viêm Phổi',
  'Dị Ứng',
  'Tiểu Đường Type 2',
  'Cao Huyết Áp',
  'Béo Phì',
  'Trầm Cảm',
  'Chứng Rối Loạn Lo Âu',
  'Mất Ngủ',
  'Viêm Khớp',
  'Loãng Xương',
  'Sỏi Thận',
  'Viêm Dạ Dày',
  'Đau Thắt Lưng',
  'Chứng Đau Đầu',
  'Bệnh Tim Mạch',
  'Đột Quỵ',
  'Ung Thư',
  'HIV/AIDS',
];

const symptoms = [
  'Sốt',
  'Ho',
  'Sổ Mũi',
  'Đau Đầu',
  'Đau Cơ',
  'Mệt Mỏi',
  'Buồn Nôn',
  'Nôn',
  'Tiêu Chảy',
  'Táo Bón',
  'Đau Bụng',
  'Đau Ngực',
  'Khó Thở',
  'Chóng Mặt',
  'Mất Ý Thức',
  'Phát Ban',
  'Ngứa',
  'Chảy Máu',
  'Tê Liệt',
  'Yếu',
];

const insuranceCompanies = [
  'Bảo Hiểm Y Tế Việt Nam',
  'Bảo Hiểm Xã Hội Việt Nam',
  'Bảo Hiểm Nhân Thọ Vietcombank',
  'Bảo Hiểm Nhân Thọ Quân Đội',
  'Bảo Hiểm Nhân Thọ AGO',
];

const ethnicGroups = [
  'Kinh',
  'Tày',
  'Thái',
  'Mường',
  'Khmer',
  'Chăm',
  'Hoa',
  'Ê Đê',
  'Bru',
  'Jarai',
  'Rade',
  'Óc Eo',
  'Mnông',
  'Cơ Tu',
  'Xơ Đăng',
];

const nationalities = [
  'Việt Nam',
  'Lào',
  'Campuchia',
  'Thái Lan',
  'Trung Quốc',
  'Hàn Quốc',
  'Nhật Bản',
  'Mỹ',
  'Pháp',
  'Đức',
];

const occupations = [
  'Công Nhân',
  'Nông Dân',
  'Thương Nhân',
  'Công Chức',
  'Giáo Viên',
  'Bác Sĩ',
  'Kỹ Sư',
  'Lái Xe',
  'Xây Dựng',
  'Buôn Bán',
  'Hưu Trí',
  'Học Sinh',
  'Sinh Viên',
  'Thợ Cơ Khí',
  'Thợ Điện',
];

const guardianRelations = [
  'Cha',
  'Mẹ',
  'Ông',
  'Bà',
  'Anh',
  'Chị',
  'Em',
  'Chú',
  'Cô',
  'Dì',
  'Bác',
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

export function generateVietnameseName(): string {
  const lastName = vietnameseLastNames[Math.floor(Math.random() * vietnameseLastNames.length)];
  const firstName = vietnameseFirstNames[Math.floor(Math.random() * vietnameseFirstNames.length)];
  return `${lastName} ${firstName}`;
}

export function generatePhoneNumber(): string {
  const prefixes = ['098', '097', '096', '095', '090', '091', '092', '093', '089', '088', '087', '086', '085', '084', '083', '082', '081', '080'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const number = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
  return `${prefix}${number}`;
}

export function generateEmail(name?: string): string {
  const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'viettel.com.vn', 'fpt.com.vn'];
  const domain = domains[Math.floor(Math.random() * domains.length)];
  const username = name ? name.toLowerCase().replace(/\s+/g, '.') : `user${Math.floor(Math.random() * 1000000)}`;
  return `${username}@${domain}`;
}

export function generateIdCard(): string {
  return Math.floor(Math.random() * 900000000000 + 100000000000).toString();
}

export function generateInsuranceNumber(): string {
  return `BH${Math.floor(Math.random() * 1000000000000)}`;
}

export function generateRandomDate(startYear = 1950, endYear = 2020): Date {
  const start = new Date(startYear, 0, 1);
  const end = new Date(endYear, 11, 31);
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

export function generateRandomDateInRange(daysBack = 365): Date {
  const today = new Date();
  const date = new Date(today.getTime() - Math.random() * daysBack * 24 * 60 * 60 * 1000);
  return date;
}

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

export function generateAddress(): { tinh: string; huyen: string; xa: string; diaChiChiTiet: string } {
  const tinh = getRandomElement(vietnameseProvinces);
  const huyenList = [
    'Quận 1', 'Quận 2', 'Quận 3', 'Quận 4', 'Quận 5', 'Quận 6', 'Quận 7', 'Quận 8', 'Quận 9', 'Quận 10',
    'Huyện Bình Chánh', 'Huyện Cần Thạnh', 'Huyện Đan Phương',
  ];
  const xaList = [
    'Phường An Phú', 'Phường An Khánh', 'Phường Bình An', 'Phường Bình Trưng Tây', 'Phường Bình Trưng Đông',
    'Xã Hòa Bình', 'Xã Hòa Lân', 'Xã Hòa Đông', 'Xã An Phú', 'Xã An Tiến',
  ];
  const streets = ['Đường Lê Lợi', 'Đường Nguyễn Huệ', 'Đường Trần Hưng Đạo', 'Đường Pasteur', 'Đường Võ Văn Kiệt'];
  
  return {
    tinh: tinh.name,
    huyen: getRandomElement(huyenList),
    xa: getRandomElement(xaList),
    diaChiChiTiet: `${Math.floor(Math.random() * 1000) + 1} ${getRandomElement(streets)}`,
  };
}

// ============================================================================
// SEED DATA GENERATORS
// ============================================================================

export function generateUsers(count = 1000) {
  const users = [];
  const roles = ['ADMIN', 'DOCTOR', 'PATIENT', 'NURSE', 'RECEPTIONIST'];
  
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    users.push({
      hoTen: name,
      email: generateEmail(name),
      soDienThoai: generatePhoneNumber(),
      loaiNguoiDung: getRandomElement(roles),
      trangThai: Math.random() > 0.1 ? 'ACTIVE' : 'INACTIVE',
      ngayTao: formatDate(generateRandomDateInRange(365)),
      matKhauHash: 'hashed_password_' + Math.random().toString(),
    });
  }
  return users;
}

export function generateDoctors(count = 1000) {
  const doctors = [];
  const qualifications = ['Bác Sĩ', 'Thạc Sĩ', 'Tiến Sĩ', 'GS.TS', 'PGS.TS'];
  
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    const address = generateAddress();
    doctors.push({
      maBacSi: `BS${String(i + 1).padStart(6, '0')}`,
      hoTen: name,
      email: generateEmail(name),
      soDienThoai: generatePhoneNumber(),
      chuyenKhoa: getRandomElement(medicalSpecializations),
      bangCap: getRandomElement(qualifications),
      soBangCapLy: Math.floor(Math.random() * 1000000).toString(),
      coCauTaoSuatKham: Math.floor(Math.random() * 5) + 1,
      coSoKhamBenh: `CSYT_${Math.floor(Math.random() * 100)}`,
      tinh: address.tinh,
      huyen: address.huyen,
      xa: address.xa,
      diaChiChiTiet: address.diaChiChiTiet,
      trangThai: Math.random() > 0.05 ? 'ACTIVE' : 'INACTIVE',
      ngayTao: formatDate(generateRandomDateInRange(730)),
    });
  }
  return doctors;
}

export function generatePatients(count = 1000) {
  const patients = [];
  const genders = ['MALE', 'FEMALE', 'OTHER'];
  
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    const address = generateAddress();
    const ngaySinh = generateRandomDate(1950, 2015);
    const insuranceDate = generateRandomDate(2020, 2025);
    
    patients.push({
      maBenhNhan: `BN${String(i + 1).padStart(7, '0')}`,
      hoTen: name,
      gioiTinh: getRandomElement(genders),
      soDienThoai: generatePhoneNumber(),
      cccd: generateIdCard(),
      ngaySinh: formatDate(ngaySinh),
      quocTich: getRandomElement(nationalities),
      danToc: getRandomElement(ethnicGroups),
      ngheNghiep: getRandomElement(occupations),
      maDieuTri: `DT${Math.floor(Math.random() * 1000000000)}`,
      tinh: address.tinh,
      huyen: address.huyen,
      xa: address.xa,
      diaChiChiTiet: address.diaChiChiTiet,
      soBaoHiem: generateInsuranceNumber(),
      giaTriTheTu: formatDate(insuranceDate),
      giaTriTheDen: formatDate(new Date(insuranceDate.getTime() + 365 * 24 * 60 * 60 * 1000)),
      maDangKyKCB: `KCB${Math.floor(Math.random() * 1000)}`,
      trangThai: Math.random() > 0.1 ? 'ACTIVE' : 'INACTIVE',
      ngayTao: formatDate(generateRandomDateInRange(730)),
    });
  }
  return patients;
}

export function generateAppointments(patientCount = 1000) {
  const appointments = [];
  const statuses = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'];
  
  for (let i = 0; i < patientCount * 1.5; i++) {
    const appointmentDate = generateRandomDateInRange(90);
    const hours = Math.floor(Math.random() * 12) + 7;
    const minutes = Math.floor(Math.random() * 4) * 15;
    
    appointments.push({
      maLichKham: `LK${String(i + 1).padStart(7, '0')}`,
      maBenhNhan: `BN${String(Math.floor(Math.random() * patientCount) + 1).padStart(7, '0')}`,
      maBacSi: `BS${String(Math.floor(Math.random() * 1000) + 1).padStart(6, '0')}`,
      ngayKham: formatDate(appointmentDate),
      gioKham: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
      phongKham: `Phòng ${Math.floor(Math.random() * 50) + 1}`,
      lyDoCham: getRandomElement(symptoms),
      trangThaiLichKham: getRandomElement(statuses),
      ghiChu: `Ghi chú lịch khám ${i}`,
      ngayTao: formatDate(generateRandomDateInRange(90)),
    });
  }
  return appointments;
}

export function generatePrescriptions(appointmentCount = 1500) {
  const prescriptions = [];
  const statuses = ['DRAFT', 'PENDING', 'FILLED', 'COMPLETED', 'CANCELLED'];
  
  for (let i = 0; i < appointmentCount * 0.8; i++) {
    const createdDate = generateRandomDateInRange(90);
    const medicines_list = [];
    const medCount = Math.floor(Math.random() * 5) + 1;
    
    for (let j = 0; j < medCount; j++) {
      const medicine = getRandomElement(medicines);
      medicines_list.push({
        tenThuoc: medicine.name,
        lieuDung: `${Math.floor(Math.random() * 3) + 1} viên`,
        soLuong: Math.floor(Math.random() * 30) + 10,
        hướngDẫnSử: `Uống ${Math.floor(Math.random() * 3) + 1} lần/ngày`,
      });
    }
    
    prescriptions.push({
      maDonThuoc: `DT${String(i + 1).padStart(7, '0')}`,
      maBenhNhan: `BN${String(Math.floor(Math.random() * 1000) + 1).padStart(7, '0')}`,
      maLichKham: `LK${String(Math.floor(Math.random() * appointmentCount) + 1).padStart(7, '0')}`,
      maBacSi: `BS${String(Math.floor(Math.random() * 1000) + 1).padStart(6, '0')}`,
      chanDoan: getRandomElement(diseases),
      phuongPhapDieuTri: `Điều trị ngoại trú ${Math.floor(Math.random() * 5) + 1} ngày`,
      thuocDieuTri: JSON.stringify(medicines_list),
      ghiChu: `Đơn thuốc ${i}`,
      trangThaiDonThuoc: getRandomElement(statuses),
      ngayTao: formatDate(createdDate),
    });
  }
  return prescriptions;
}

export function generateExaminations(appointmentCount = 1500) {
  const examinations = [];
  
  for (let i = 0; i < appointmentCount * 0.7; i++) {
    examinations.push({
      maKetQuaXetNghiem: `XN${String(i + 1).padStart(7, '0')}`,
      maBenhNhan: `BN${String(Math.floor(Math.random() * 1000) + 1).padStart(7, '0')}`,
      maLichKham: `LK${String(Math.floor(Math.random() * appointmentCount) + 1).padStart(7, '0')}`,
      maBacSi: `BS${String(Math.floor(Math.random() * 1000) + 1).padStart(6, '0')}`,
      chanDoan: getRandomElement(diseases),
      trieuChungKham: getRandomElement(symptoms),
      phuongPhapDieuTri: `Điều trị ${Math.floor(Math.random() * 3) + 1} tuần`,
      ketQuaKham: `Kết quả: ${Math.random() > 0.5 ? 'Bình thường' : 'Có dị thường'}`,
      ghiChu: `Ghi chú khám bệnh ${i}`,
      ngayTao: formatDate(generateRandomDateInRange(180)),
    });
  }
  return examinations;
}

export function generateMedicalFacilities(count = 100) {
  const facilities = [];
  const types = ['Bệnh Viện', 'Phòng Khám', 'Trạm Y Tế', 'Tuyến Cơ Sở'];
  
  for (let i = 0; i < count; i++) {
    const province = getRandomElement(vietnameseProvinces);
    facilities.push({
      maCsyt: `CSYT${String(i + 1).padStart(5, '0')}`,
      tenCsyt: `${getRandomElement(types)} ${province.name} ${i + 1}`,
      loaiCsyt: getRandomElement(types),
      diaChi: `123 Đường ABC, ${province.name}`,
      tinh: province.name,
      huyen: `Huyện ${i}`,
      xa: `Xã ${i}`,
      soDienThoai: generatePhoneNumber(),
      email: generateEmail(`facility${i}`),
      website: `https://csyt${i}.com.vn`,
      soGiuongBenh: Math.floor(Math.random() * 500) + 50,
      soPhongKham: Math.floor(Math.random() * 50) + 5,
      trangThai: Math.random() > 0.1 ? 'ACTIVE' : 'INACTIVE',
      ngayTao: formatDate(generateRandomDateInRange(1095)),
    });
  }
  return facilities;
}

export function generateActivityLogs(recordCount = 5000) {
  const logs = [];
  const actions = [
    'LOGIN', 'LOGOUT', 'CREATE', 'UPDATE', 'DELETE', 'VIEW', 'EXPORT', 'IMPORT', 'PRINT',
  ];
  const entities = [
    'User', 'Doctor', 'Patient', 'Appointment', 'Prescription', 'Examination', 'MedicalFacility',
  ];
  
  for (let i = 0; i < recordCount; i++) {
    logs.push({
      maHoatDong: `HD${String(i + 1).padStart(8, '0')}`,
      maNguoiDung: `USER${String(Math.floor(Math.random() * 100) + 1).padStart(5, '0')}`,
      hanhDong: getRandomElement(actions),
      loaiTaiNguyen: getRandomElement(entities),
      idTaiNguyen: Math.floor(Math.random() * 10000),
      diaPhi: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      trinhDuyetWeb: getRandomElement(['Chrome', 'Firefox', 'Safari', 'Edge']),
      ghiChu: `Activity log entry ${i}`,
      ngayTao: formatDate(generateRandomDateInRange(365)),
    });
  }
  return logs;
}

// ============================================================================
// MAIN EXPORT
// ============================================================================

export const SeedDataGenerator = {
  generateUsers,
  generateDoctors,
  generatePatients,
  generateAppointments,
  generatePrescriptions,
  generateExaminations,
  generateMedicalFacilities,
  generateActivityLogs,
};
