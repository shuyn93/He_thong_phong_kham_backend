/**
 * Vietnamese Healthcare Data Generator
 * Generates realistic Vietnamese healthcare data for seeding
 */

// Vietnamese First Names
const vietnameseFirstNames = [
  'Ngọc', 'Hương', 'Linh', 'Ánh', 'Trang', 'Nhân', 'Minh', 'Khôi', 'Hải', 'Tuấn',
  'Hằng', 'Hạ', 'Quỳnh', 'Thanh', 'Thúy', 'Phương', 'Thảo', 'Tú', 'Yến', 'Anh',
  'Bảo', 'Chiến', 'Dũng', 'Đức', 'Giang', 'Hòa', 'Hùng', 'Kiên', 'Lâm', 'Long',
  'Mạnh', 'Nam', 'Phong', 'Quân', 'Sơn', 'Tâm', 'Tiến', 'Trung', 'Vĩnh', 'Yên'
];

// Vietnamese Last Names
const vietnameseLastNames = [
  'Nguyễn', 'Trần', 'Phạm', 'Hoàng', 'Phan', 'Vũ', 'Dương', 'Tôn', 'Võ', 'Lê',
  'Hồ', 'Bùi', 'Đặng', 'Trần', 'Cao', 'Nô', 'Kha', 'Đinh', 'Lý', 'Mai'
];

// Vietnamese Cities
const vietnameseCities = [
  'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Bình Dương',
  'Đồng Nai', 'Bắc Ninh', 'Hà Nam', 'Hưng Yên', 'Thái Nguyên', 'Lạng Sơn',
  'Quảng Ninh', 'Cà Mau', 'Kiên Giang', 'An Giang', 'Vũng Tàu', 'Nha Trang',
  'Quy Nhơn', 'Huế'
];

// Medical Specialties
const specialties = [
  'Nội Khoa', 'Ngoại Khoa', 'Phụ Sản', 'Nhi Khoa', 'Tim Mạch', 'Thần Kinh',
  'Tâm Thần', 'Da Liễu', 'Tai Mũi Họng', 'Mắt', 'Răng Hàm Mặt', 'Gây Mê Hồi Sức',
  'Chẩn Đoán Hình Ảnh', 'Xét Nghiệm', 'Phục Hồi Chức Năng', 'Ung Thư', 'Tiêu Hóa',
  'Hô Hấp', 'Cơ Xương Khớp', 'Tiết Niệu'
];

// Common Vietnamese Medications
const medications = [
  { name: 'Paracetamol 500mg', dose: '500mg', dosage: '3x1 viên/ngày' },
  { name: 'Amoxicillin 500mg', dose: '500mg', dosage: '3x1 viên/ngày' },
  { name: 'Ibuprofen 400mg', dose: '400mg', dosage: '2-3x1 viên/ngày' },
  { name: 'Aspirin 100mg', dose: '100mg', dosage: '1x1 viên/ngày' },
  { name: 'Omeprazole 20mg', dose: '20mg', dosage: '1x1 viên/ngày' },
  { name: 'Ciprofloxacin 500mg', dose: '500mg', dosage: '2x1 viên/ngày' },
  { name: 'Metformin 500mg', dose: '500mg', dosage: '2-3x1 viên/ngày' },
  { name: 'Atorvastatin 10mg', dose: '10mg', dosage: '1x1 viên/tối' },
  { name: 'Losartan 50mg', dose: '50mg', dosage: '1x1 viên/ngày' },
  { name: 'Amlodipine 5mg', dose: '5mg', dosage: '1x1 viên/ngày' },
  { name: 'Cetirizine 10mg', dose: '10mg', dosage: '1x1 viên/ngày' },
  { name: 'Doxycycline 100mg', dose: '100mg', dosage: '2x1 viên/ngày' },
  { name: 'Levothyroxine 50mcg', dose: '50mcg', dosage: '1x1 viên/sáng' },
  { name: 'Lisinopril 10mg', dose: '10mg', dosage: '1x1 viên/ngày' },
  { name: 'Sertraline 50mg', dose: '50mg', dosage: '1x1 viên/ngày' }
];

// Common Diagnoses
const diagnoses = [
  'Cảm cúm', 'Viêm phổi', 'Viêm họng', 'Tăng huyết áp', 'Đái tháo đường',
  'Rối loạn tiêu hóa', 'Mỏi mệt', 'Đau đầu', 'Viêm xoang', 'Hen suyễn',
  'Cholesterol cao', 'Bệnh tim mạch', 'Bệnh thận', 'Viêm khớp', 'Đau lưng',
  'Buồn nôn', 'Tiêu chảy', 'Táo bón', 'Viêm dạ dày', 'Khí hư bất thường',
  'Bệnh da', 'Nhiễm trùng tiết niệu', 'Cation anxiety', 'Trầm cảm', 'Mất ngủ',
  'Chứng thiếu máu', 'Thiếu vitamin', 'Acid uric cao', 'Cường giáp', 'Suy giáp'
];

// Hospital/Clinic Names
const clinicNames = [
  'Bệnh viện Quân Y', 'Bệnh viện Nhi Đông', 'Bệnh viện Từ Dũ', 'Bệnh viện Chợ Rẫy',
  'Bệnh viện Gia Định', 'Bệnh viện Thống Nhất', 'Phòng khám Sức Khỏe', 'Bệnh viện Đức Giang',
  'Bệnh viện Lão', 'Bệnh viện Tim Hà Nội', 'Trung tâm Y tế Huyện', 'Phòng khám Tư nhân',
  'Bệnh viện Tỉnh', 'Trạm Y tế Xã', 'Bệnh viện Dân Tộc'
];

/**
 * Generate random Vietnamese name
 */
export function generateVietnameseName(): string {
  const lastName = vietnameseLastNames[Math.floor(Math.random() * vietnameseLastNames.length)];
  const firstName = vietnameseFirstNames[Math.floor(Math.random() * vietnameseFirstNames.length)];
  return `${lastName} ${firstName}`;
}

/**
 * Generate random Vietnamese phone number
 */
export function generatePhoneNumber(): string {
  const prefixes = ['090', '091', '092', '093', '094', '095', '096', '097', '098', '099'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const number = Math.floor(Math.random() * 10000000)
    .toString()
    .padStart(7, '0');
  return `+84 ${prefix.substring(1)} ${number}`;
}

/**
 * Generate Vietnamese ID card number (CCCD)
 */
export function generateCCCD(): string {
  const random = Math.floor(Math.random() * 1000000000000);
  return random.toString().padStart(12, '0');
}

/**
 * Generate Vietnamese address
 */
export function generateAddress(): string {
  const streetNumber = Math.floor(Math.random() * 500) + 1;
  const city = vietnameseCities[Math.floor(Math.random() * vietnameseCities.length)];
  const districts = ['Quận 1', 'Quận 2', 'Quận 3', 'Quận 4', 'Quận 5', 'Huyện A', 'Huyện B'];
  const district = districts[Math.floor(Math.random() * districts.length)];
  return `${streetNumber} Đường Chính, ${district}, ${city}`;
}

/**
 * Generate insurance number
 */
export function generateInsuranceNumber(): string {
  return 'BH' + Math.floor(Math.random() * 1000000000000).toString().padStart(12, '0');
}

/**
 * Generate random date of birth (adult)
 */
export function generateDateOfBirth(): Date {
  const now = new Date();
  const age = Math.floor(Math.random() * 60) + 18; // 18-78 years old
  const dob = new Date(now.getFullYear() - age, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
  return dob;
}

/**
 * Generate random appointment date (future)
 */
export function generateAppointmentDate(): Date {
  const now = new Date();
  const daysAhead = Math.floor(Math.random() * 30) + 1;
  const appointmentDate = new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000);
  return appointmentDate;
}

/**
 * Generate random time
 */
export function generateAppointmentTime(): string {
  const hours = Math.floor(Math.random() * 10) + 8; // 8AM to 5PM
  const minutes = Math.floor(Math.random() * 4) * 15; // 0, 15, 30, 45
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

/**
 * Get random specialty
 */
export function getRandomSpecialty(): string {
  return specialties[Math.floor(Math.random() * specialties.length)];
}

/**
 * Get random medication
 */
export function getRandomMedication(): any {
  return medications[Math.floor(Math.random() * medications.length)];
}

/**
 * Get random diagnosis
 */
export function getRandomDiagnosis(): string {
  return diagnoses[Math.floor(Math.random() * diagnoses.length)];
}

/**
 * Get random clinic name
 */
export function getRandomClinicName(): string {
  return clinicNames[Math.floor(Math.random() * clinicNames.length)];
}

/**
 * Get random examination findings
 */
export function getRandomFindings(): string {
  const findings = [
    'Bình thường',
    'Hơi bất thường',
    'Cần theo dõi thêm',
    'Cần điều trị bổ sung',
    'Tiên lượng tốt',
    'Cần tái khám định kỳ',
    'Viêm nhẹ',
    'Sưng nhẹ'
  ];
  return findings[Math.floor(Math.random() * findings.length)];
}

/**
 * Get appointment status
 */
export function getRandomAppointmentStatus(): string {
  const statuses = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];
  return statuses[Math.floor(Math.random() * statuses.length)];
}

/**
 * Get prescription status
 */
export function getRandomPrescriptionStatus(): string {
  const statuses = ['PENDING', 'FILLED', 'COMPLETED'];
  return statuses[Math.floor(Math.random() * statuses.length)];
}

/**
 * Get random gender
 */
export function getRandomGender(): string {
  const genders = ['MALE', 'FEMALE', 'OTHER'];
  return genders[Math.floor(Math.random() * genders.length)];
}

/**
 * Get random ethnicity
 */
export function getRandomEthnicity(): string {
  const ethnicities = ['Kinh', 'Tày', 'Thái', 'Tây Nguyên', 'Muong', 'Khơ Mú', 'Dao', 'Nùng', 'H\'Mông', 'Khác'];
  return ethnicities[Math.floor(Math.random() * ethnicities.length)];
}

/**
 * Get random nationality
 */
export function getRandomNationality(): string {
  const nationalities = ['Việt Nam', 'Thái Lan', 'Campuchia', 'Lào', 'Khác'];
  return nationalities[Math.floor(Math.random() * nationalities.length)];
}

/**
 * Format date to ISO string
 */
export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

/**
 * Generate unique email
 */
export function generateEmail(name: string, index: number): string {
  const namePart = name.toLowerCase().replace(/\s+/g, '.');
  return `${namePart}.${index}@healthcare.vn`;
}

/**
 * Generate random blood pressure
 */
export function generateBloodPressure(): string {
  const systolic = Math.floor(Math.random() * 50) + 100;
  const diastolic = Math.floor(Math.random() * 40) + 60;
  return `${systolic}/${diastolic}`;
}

/**
 * Generate random height (cm)
 */
export function generateHeight(): number {
  return Math.floor(Math.random() * 30) + 155; // 155-185cm
}

/**
 * Generate random weight (kg)
 */
export function generateWeight(): number {
  return Math.floor(Math.random() * 40) + 50; // 50-90kg
}

/**
 * Generate random room number
 */
export function generateRoomNumber(): string {
  const floor = Math.floor(Math.random() * 10) + 1;
  const room = Math.floor(Math.random() * 20) + 1;
  return `${floor}0${room}`;
}
