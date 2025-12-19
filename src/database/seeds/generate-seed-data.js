#!/usr/bin/env node
/**
 * Healthcare System Seed Data Generator
 * Tạo dữ liệu tiếng Việt cho MongoDB + PostgreSQL
 * Cập nhật xu hướng y tế Việt Nam 2025
 */

const fs = require('fs');
const path = require('path');

// ============================================================================
// DỮLIỆU THAM CHIẾU TIẾNG VIỆT
// ============================================================================

const vietnameseTitles = ['Ths.BS', 'BS.CK1', 'BS.CK2', 'Ths', 'GS', 'PGS', 'ThS'];
const vietnameseCities = [
  'Hà Nội', 'TP Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Huế', 'Nha Trang', 'Đà Lạt',
  'Vũng Tàu', 'Cà Mau', 'Hạ Long', 'Thái Nguyên', 'Sài Gòn', 'Vinh', 'Hải Dương'
];

const vietnameseDistricts = [
  'Quận 1', 'Quận 2', 'Quận 3', 'Quận 4', 'Quận 5', 'Quận 6', 'Quận 7', 'Quận 8', 'Quận 9', 'Quận 10',
  'Huyện Bình Chánh', 'Huyện Nhà Bè', 'Huyện Cần Thạnh', 'Huyện Đan Phương',
];

const vietnameseWards = [
  'Phường An Phú', 'Phường An Khánh', 'Phường Bình An', 'Phường Bình Trưng Tây', 'Phường Bình Trưng Đông',
  'Xã Hòa Bình', 'Xã Hòa Lân', 'Xã Hòa Đông', 'Xã An Phú', 'Xã An Tiến',
];

const firstNames = [
  'Minh', 'Anh', 'Bảo', 'Dũng', 'Hùng', 'Khôi', 'Linh', 'Long', 'Mạnh', 'Nghĩa',
  'Nhân', 'Phúc', 'Phương', 'Quốc', 'Sơn', 'Tài', 'Tâm', 'Thắng', 'Thanh', 'Thảo',
  'Thế', 'Thiên', 'Thịnh', 'Thúy', 'Thương', 'Tiến', 'Tín', 'Trí', 'Trung', 'Tú',
];

const lastNames = [
  'Nguyễn', 'Trần', 'Hoàng', 'Phạm', 'Huỳnh', 'Võ', 'Phan', 'Dương', 'Bùi', 'Đặng',
];

const specialties2025 = [
  'Tim Mạch',
  'Ngoại Khoa Tổng Hợp',
  'Nội Khoa Tổng Hợp',
  'Nhi Khoa',
  'Phụ Sản',
  'Tâm Thần Kinh',
  'Ung Thư - Xạ Trị',
  'Tai Mũi Họng',
  'Nhãn Khoa',
  'Nha Khoa',
  'Da Liễu',
  'Tiêu Hóa - Gan Mật',
  'Hô Hấp - Phổi',
  'Thận Tiết Niệu',
  'Cơ Xương Khớp',
  'Y Học Phục Hồi Chức Năng',
  'Phẫu Thuật Tim Mạch',
  'Phẫu Thuật Thần Kinh',
  'Chẩn Đoán Hình Ảnh (CT, MRI, Siêu Âm)',
  'Y Học Hạt Nhân',
  'Xét Nghiệm - Huyết Học',
  'Gây Mê - Hồi Sức',
  'Cấp Cứu - Chống Độc',
];

const vietnameseDiseases2025 = [
  'Cảm Cúm (Virus H1N1, H3N2)',
  'COVID-19 (Biến thể mới)',
  'Viêm Phổi Lao',
  'Hen Phế Quản',
  'Bệnh Tim Mạch (Cao Huyết Áp, Thiếu Máu Cơ Tim)',
  'Tiểu Đường Type 2',
  'Bệnh Béo Phì',
  'Viêm Gan Virus (A, B, C)',
  'Tiêu Chảy Cấp',
  'Đau Dạ Dày',
  'Loãng Xương',
  'Viêm Khớp Dạng Thấp',
  'Trầm Cảm',
  'Rối Loạn Nhân Cách',
  'Mất Ngủ Mạn Tính',
  'Đột Quỵ (Thiếu/Thừa máu não)',
  'Ung Thư Phổi (không hút thuốc)',
  'Ung Thư Gan',
  'Ung Thư Vú',
  'Ung Thư Cổ Tử Cung',
];

const symptoms2025 = [
  'Sốt cao',
  'Ho kéo dài',
  'Sổ mũi, nghạc mũi',
  'Đau họng',
  'Mệt mỏi, chóng mặt',
  'Buồn nôn, nôn',
  'Tiêu chảy, táo bón',
  'Đau bụng quặn',
  'Đau ngực',
  'Khó thở',
  'Mất ý thức',
  'Đau đầu',
  'Đau lưng',
  'Phát ban,ngứa',
  'Chảy máu',
];

const medicines2025 = [
  { name: 'Amoxicillin', dose: '500mg', unit: 'viên' },
  { name: 'Cephalexin', dose: '500mg', unit: 'viên' },
  { name: 'Paracetamol', dose: '500mg', unit: 'viên' },
  { name: 'Ibuprofen', dose: '400mg', unit: 'viên' },
  { name: 'Aspirin', dose: '100mg', unit: 'viên' },
  { name: 'Metformin', dose: '500mg', unit: 'viên' },
  { name: 'Lisinopril', dose: '10mg', unit: 'viên' },
  { name: 'Atorvastatin', dose: '20mg', unit: 'viên' },
  { name: 'Omeprazole', dose: '20mg', unit: 'viên' },
  { name: 'Chlorpheniramine', dose: '4mg', unit: 'viên' },
  { name: 'Vitamin C', dose: '500mg', unit: 'viên' },
  { name: 'Vitamin B Complex', dose: '1 lọ', unit: 'lọ' },
  { name: 'Calcium Carbonate', dose: '600mg', unit: 'viên' },
  { name: 'Iron Sulfate', dose: '325mg', unit: 'viên' },
  { name: 'Zinc Gluconate', dose: '15mg', unit: 'viên' },
];

const ethnicities = [
  'Kinh', 'Tày', 'Thái', 'Mường', 'Khmer', 'Chăm', 'Hoa', 'Ê Đê', 'Bru', 'Jarai',
];

const nationalities = [
  'Việt Nam', 'Lào', 'Campuchia', 'Thái Lan', 'Trung Quốc', 'Hàn Quốc', 'Nhật Bản',
];

const occupations = [
  'Nông Dân', 'Công Nhân', 'Nhân Viên Hành Chính', 'Cán Bộ Nhà Nước', 'Giáo Viên',
  'Bác Sĩ', 'Kỹ Sư', 'Thương Nhân', 'Lái Xe', 'Thợ Thủ Công', 'Hưu Trí', 'Sinh Viên',
];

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
  const prefixes = ['098', '097', '096', '095', '090', '091', '092', '093', '089', '088', '087', '086'];
  const number = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
  return `${getRandomItem(prefixes)}${number}`;
}

function generateEmail(name) {
  const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'viettel.com.vn', 'fpt.com.vn', 'vnanet.vn'];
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
// SEED DATA GENERATORS
// ============================================================================

function generateProvincesData() {
  const provinces = [
    { id: 1, name: 'Hà Nội', code: '01' },
    { id: 2, name: 'TP Hồ Chí Minh', code: '79' },
    { id: 3, name: 'Đà Nẵng', code: '49' },
    { id: 4, name: 'Hải Phòng', code: '31' },
    { id: 5, name: 'Cần Thơ', code: '92' },
    { id: 6, name: 'Huế (Thừa Thiên-Huế)', code: '46' },
    { id: 7, name: 'Nha Trang (Khánh Hòa)', code: '56' },
    { id: 8, name: 'Vũng Tàu (Bà Rịa-Vũng Tàu)', code: '77' },
    { id: 9, name: 'Cà Mau', code: '96' },
    { id: 10, name: 'Hạ Long (Quảng Ninh)', code: '22' },
  ];
  return provinces;
}

function generateSpecialtiesData() {
  return specialties2025.map((name, idx) => ({
    id: idx + 1,
    name: name,
    description: `Chuyên khoa ${name}`,
  }));
}

function generateDoctorsData(count = 1000) {
  const docs = [];
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    docs.push({
      id: i + 1,
      code: `BS${String(i + 1).padStart(6, '0')}`,
      name: name,
      title: getRandomItem(vietnameseTitles),
      specialty: getRandomItem(specialties2025),
      phone: generatePhone(),
      email: generateEmail(name),
      birthDate: generateDate(10950), // 30 years
      workingPlace: getRandomItem(vietnameseCities),
      licenseNumber: `SL${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`,
      status: Math.random() > 0.1 ? 'ACTIVE' : 'INACTIVE',
      createdAt: generateDateTime(730),
    });
  }
  return docs;
}

function generatePatientsData(count = 1000) {
  const patients = [];
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    const birthDate = generateDate(25550); // 70 years
    const insuranceStartDate = generateDate(730);
    const insuranceEndDate = new Date(new Date(insuranceStartDate).getTime() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    patients.push({
      id: i + 1,
      code: `BN${String(i + 1).padStart(7, '0')}`,
      name: name,
      gender: ['Nam', 'Nữ', 'Khác'][Math.floor(Math.random() * 3)],
      birthDate: birthDate,
      phone: generatePhone(),
      email: generateEmail(name),
      cccd: generateCCCD(),
      nationality: getRandomItem(nationalities),
      ethnicity: getRandomItem(ethnicities),
      occupation: getRandomItem(occupations),
      city: getRandomItem(vietnameseCities),
      district: getRandomItem(vietnameseDistricts),
      ward: getRandomItem(vietnameseWards),
      address: `${Math.floor(Math.random() * 999) + 1} Đường ${['Lê Lợi', 'Nguyễn Huệ', 'Trần Hưng Đạo', 'Pasteur', 'Võ Văn Kiệt'][Math.floor(Math.random() * 5)]}`,
      insuranceNumber: generateInsuranceNumber(),
      insuranceStartDate: insuranceStartDate,
      insuranceEndDate: insuranceEndDate,
      guardianName: Math.random() > 0.8 ? generateVietnameseName() : null,
      status: Math.random() > 0.1 ? 'ACTIVE' : 'INACTIVE',
      createdAt: generateDateTime(730),
    });
  }
  return patients;
}

function generateAppointmentsData(count = 1500) {
  const appointments = [];
  for (let i = 0; i < count; i++) {
    const appointmentDate = generateDate(90);
    const [hours, minutes] = [Math.floor(Math.random() * 12) + 7, Math.floor(Math.random() * 4) * 15];
    
    appointments.push({
      id: i + 1,
      code: `LK${String(i + 1).padStart(7, '0')}`,
      patientId: Math.floor(Math.random() * 1000) + 1,
      doctorId: Math.floor(Math.random() * 1000) + 1,
      appointmentDate: appointmentDate,
      appointmentTime: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
      reason: getRandomItem(symptoms2025),
      room: `Phòng ${Math.floor(Math.random() * 50) + 1}`,
      status: ['Chờ xác nhận', 'Đã xác nhận', 'Hoàn tất', 'Hủy'][Math.floor(Math.random() * 4)],
      notes: `Ghi chú lịch khám ${i}`,
      createdAt: generateDateTime(90),
    });
  }
  return appointments;
}

function generatePrescriptionsData(count = 1200) {
  const prescriptions = [];
  for (let i = 0; i < count; i++) {
    const medicines_list = [];
    const medicineCount = Math.floor(Math.random() * 5) + 1;
    for (let j = 0; j < medicineCount; j++) {
      const med = getRandomItem(medicines2025);
      medicines_list.push({
        name: med.name,
        dose: med.dose,
        quantity: Math.floor(Math.random() * 30) + 10,
        instructions: `Uống ${Math.floor(Math.random() * 3) + 1} lần/ngày, sau ăn cơm`,
      });
    }
    
    prescriptions.push({
      id: i + 1,
      code: `ĐT${String(i + 1).padStart(7, '0')}`,
      patientId: Math.floor(Math.random() * 1000) + 1,
      doctorId: Math.floor(Math.random() * 1000) + 1,
      prescriptionDate: generateDate(30),
      diagnosis: getRandomItem(vietnameseDiseases2025),
      medicines: medicines_list,
      instructions: `Lời dặn từ bác sĩ ${i}`,
      notes: `Ghi chú đơn thuốc ${i}`,
      status: ['Chưa cấp', 'Đã cấp', 'Hoàn thành'][Math.floor(Math.random() * 3)],
      createdAt: generateDateTime(30),
    });
  }
  return prescriptions;
}

function generateMedicalRecordsData(count = 1000) {
  const records = [];
  for (let i = 0; i < count; i++) {
    records.push({
      id: `MR${String(i + 1).padStart(7, '0')}`,
      patientId: Math.floor(Math.random() * 1000) + 1,
      doctorId: Math.floor(Math.random() * 1000) + 1,
      examinationDate: generateDateTime(90),
      diagnosis: getRandomItem(vietnameseDiseases2025),
      symptoms: [getRandomItem(symptoms2025), getRandomItem(symptoms2025)],
      vitalSigns: {
        heartRate: Math.floor(Math.random() * 40) + 60,
        respiratoryRate: Math.floor(Math.random() * 10) + 15,
        temperature: (Math.random() * 2 + 36.5).toFixed(1),
        bloodPressure: `${Math.floor(Math.random() * 40) + 100}/${Math.floor(Math.random() * 30) + 60}`,
      },
      treatment: `Điều trị bằng ${getRandomItem(['liệu pháp ngoại trú', 'liệu pháp nội trú', 'phẫu thuật', 'hóa trị'])}`,
      outcome: ['Tốt', 'Bình thường', 'Cần theo dõi'][Math.floor(Math.random() * 3)],
      notes: `Hồ sơ y tế ${i}`,
      createdAt: generateDateTime(180),
    });
  }
  return records;
}

function generateMedicalFacilitiesData(count = 50) {
  const facilities = [];
  const types = ['Bệnh Viện', 'Phòng Khám Đa Khoa', 'Phòng Khám Chuyên Khoa', 'Trạm Y Tế', 'Phòng Khám Tư Nhân'];
  for (let i = 0; i < count; i++) {
    const city = getRandomItem(vietnameseCities);
    facilities.push({
      id: i + 1,
      code: `CSYT${String(i + 1).padStart(5, '0')}`,
      name: `${getRandomItem(types)} ${city} ${i + 1}`,
      type: getRandomItem(types),
      phone: generatePhone(),
      email: generateEmail(`facility${i}`),
      city: city,
      district: getRandomItem(vietnameseDistricts),
      ward: getRandomItem(vietnameseWards),
      address: `${Math.floor(Math.random() * 999) + 1} Đường ABC, ${city}`,
      beds: Math.floor(Math.random() * 500) + 50,
      doctors: Math.floor(Math.random() * 200) + 20,
      status: 'ACTIVE',
      createdAt: generateDateTime(1095),
    });
  }
  return facilities;
}

// ============================================================================
// MAIN GENERATOR
// ============================================================================

async function generateAllSeedData() {
  console.log('\n╔════════════════════════════════════════════════════╗');
  console.log('║   Tạo Dữ Liệu Seed Healthcare System              ║');
  console.log('║   MongoDB + PostgreSQL | Tiếng Việt | 2025         ║');
  console.log('╚════════════════════════════════════════════════════╝\n');

  const outputDir = path.join(__dirname, '../../..', 'seeds_data');
  const postgresDir = path.join(outputDir, 'postgresql');
  const mongoDir = path.join(outputDir, 'mongodb');

  // Create directories
  if (!fs.existsSync(postgresDir)) fs.mkdirSync(postgresDir, { recursive: true });
  if (!fs.existsSync(mongoDir)) fs.mkdirSync(mongoDir, { recursive: true });

  console.log('📊 Đang tạo dữ liệu...\n');

  // PostgreSQL Data
  console.log('📚 PostgreSQL Data:');
  const provinceData = generateProvincesData();
  fs.writeFileSync(path.join(postgresDir, 'provinces.json'), JSON.stringify(provinceData, null, 2));
  console.log(`  ✓ Tỉnh/Thành phố: ${provinceData.length}`);

  const specialtyData = generateSpecialtiesData();
  fs.writeFileSync(path.join(postgresDir, 'specialties.json'), JSON.stringify(specialtyData, null, 2));
  console.log(`  ✓ Chuyên khoa: ${specialtyData.length}`);

  const doctorData = generateDoctorsData(1000);
  fs.writeFileSync(path.join(postgresDir, 'doctors.json'), JSON.stringify(doctorData, null, 2));
  console.log(`  ✓ Bác sĩ: ${doctorData.length}`);

  const patientData = generatePatientsData(1000);
  fs.writeFileSync(path.join(postgresDir, 'patients.json'), JSON.stringify(patientData, null, 2));
  console.log(`  ✓ Bệnh nhân: ${patientData.length}`);

  const appointmentData = generateAppointmentsData(1500);
  fs.writeFileSync(path.join(postgresDir, 'appointments.json'), JSON.stringify(appointmentData, null, 2));
  console.log(`  ✓ Lịch khám: ${appointmentData.length}`);

  const facilityData = generateMedicalFacilitiesData(50);
  fs.writeFileSync(path.join(postgresDir, 'facilities.json'), JSON.stringify(facilityData, null, 2));
  console.log(`  ✓ Cơ sở y tế: ${facilityData.length}`);

  // MongoDB Data
  console.log('\n📄 MongoDB Data:');
  const prescriptionData = generatePrescriptionsData(1200);
  fs.writeFileSync(path.join(mongoDir, 'prescriptions.json'), JSON.stringify(prescriptionData, null, 2));
  console.log(`  ✓ Đơn thuốc: ${prescriptionData.length}`);

  const medicalRecordsData = generateMedicalRecordsData(1000);
  fs.writeFileSync(path.join(mongoDir, 'medical_records.json'), JSON.stringify(medicalRecordsData, null, 2));
  console.log(`  ✓ Hồ sơ y tế: ${medicalRecordsData.length}`);

  const totalRecords =
    provinceData.length +
    specialtyData.length +
    doctorData.length +
    patientData.length +
    appointmentData.length +
    facilityData.length +
    prescriptionData.length +
    medicalRecordsData.length;

  console.log(`\n✅ Hoàn tất! Tổng cộng: ${totalRecords} bản ghi`);
  console.log(`📁 Lưu tại: ${outputDir}\n`);

  // Show summary
  console.log('📊 Thống kê dữ liệu:');
  console.log(`  PostgreSQL: ${postgresDir}`);
  console.log(`  MongoDB: ${mongoDir}`);
  console.log('\n✨ Dữ liệu đã sẵn sàng để import!\n');
}

// Run
generateAllSeedData().catch(err => {
  console.error('❌ Lỗi:', err);
  process.exit(1);
});
