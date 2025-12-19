import {
  generateVietnameseName,
  generatePhoneNumber,
  generateCCCD,
  generateAddress,
  generateInsuranceNumber,
  generateDateOfBirth,
  generateAppointmentDate,
  generateAppointmentTime,
  getRandomSpecialty,
  getRandomMedication,
  getRandomDiagnosis,
  getRandomClinicName,
  getRandomFindings,
  getRandomAppointmentStatus,
  getRandomPrescriptionStatus,
  getRandomGender,
  getRandomEthnicity,
  getRandomNationality,
  formatDate,
  generateEmail,
  generateBloodPressure,
  generateHeight,
  generateWeight,
  generateRoomNumber,
} from './generate-vietnamese-data';

/**
 * Generate 1000 user records (bác sĩ)
 */
export function generateDoctorUsers(count: number = 1000) {
  const users = [];
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    users.push({
      email: generateEmail(name, i),
      password: 'bcrypt_hashed_password_here', // In real app, hash with bcrypt
      hoTen: name,
      soDienThoai: generatePhoneNumber(),
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`,
      roles: ['DOCTOR'],
      isActive: Math.random() > 0.1, // 90% active
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    });
  }
  return users;
}

/**
 * Generate 1000 patient records
 */
export function generatePatients(count: number = 1000) {
  const patients = [];
  for (let i = 0; i < count; i++) {
    const name = generateVietnameseName();
    const dob = generateDateOfBirth();
    patients.push({
      hoTen: name,
      gioiTinh: getRandomGender(),
      soDienThoai: generatePhoneNumber(),
      cccd: generateCCCD(),
      ngaySinh: formatDate(dob),
      quocTich: getRandomNationality(),
      danToc: getRandomEthnicity(),
      ngheNghiep: ['Kỹ sư', 'Giáo viên', 'Bác sĩ', 'Công nhân', 'Nông dân', 'Thương gia', 'Sinh viên'][
        Math.floor(Math.random() * 7)
      ],
      maDieuTri: `MA${String(i).padStart(6, '0')}`,
      tinh: 'Hà Nội',
      huyen: 'Ba Đình',
      xa: 'Cống Vị',
      diaChiChiTiet: generateAddress(),
      soBaoHiem: generateInsuranceNumber(),
      giaTriTheTu: formatDate(new Date()),
      giaTriTheDen: formatDate(new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)),
      maDangKyKCB: `KCB${String(i).padStart(6, '0')}`,
      nguoiGiamHo: Math.random() > 0.7 ? generateVietnameseName() : null,
      soDienThoaiGuardia: Math.random() > 0.7 ? generatePhoneNumber() : null,
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    });
  }
  return patients;
}

/**
 * Generate 1000 appointment records
 */
export function generateAppointments(doctorIds: string[], patientIds: string[], count: number = 1000) {
  const appointments = [];
  const statuses = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'];

  for (let i = 0; i < count; i++) {
    const appointmentDate = generateAppointmentDate();
    appointments.push({
      patientId: patientIds[Math.floor(Math.random() * patientIds.length)],
      doctorId: doctorIds[Math.floor(Math.random() * doctorIds.length)],
      ngayKham: formatDate(appointmentDate),
      gioKham: generateAppointmentTime(),
      phongKham: generateRoomNumber(),
      lyDoCham: getRandomDiagnosis(),
      ghiChu: 'Bệnh nhân tự đặt lịch qua hệ thống',
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    });
  }
  return appointments;
}

/**
 * Generate 1000 prescription records
 */
export function generatePrescriptions(doctorIds: string[], patientIds: string[], appointmentIds: string[], count: number = 1000) {
  const prescriptions = [];
  const statuses = ['DRAFT', 'PENDING', 'FILLED', 'COMPLETED', 'CANCELLED'];

  for (let i = 0; i < count; i++) {
    const medicines = [];
    const medicineCount = Math.floor(Math.random() * 5) + 1;
    for (let j = 0; j < medicineCount; j++) {
      const med = getRandomMedication();
      medicines.push({
        tenThuoc: med.name,
        lieuDung: med.dosage,
        soLuong: Math.floor(Math.random() * 100) + 10,
        ghiChu: 'Theo đơn',
      });
    }

    prescriptions.push({
      maDonThuoc: `DON${String(i).padStart(8, '0')}`,
      patientId: patientIds[Math.floor(Math.random() * patientIds.length)],
      doctorId: doctorIds[Math.floor(Math.random() * doctorIds.length)],
      appointmentId: Math.random() > 0.3 ? appointmentIds[Math.floor(Math.random() * appointmentIds.length)] : null,
      chanDoan: getRandomDiagnosis(),
      phuongPhapDieuTri: 'Điều trị nội khoa / ngoại khoa',
      trieuChungKham: 'Triệu chứng bất thường',
      medicines: medicines,
      ghiChu: 'Đơn thuốc được cấp qua hệ thống quản lý',
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    });
  }
  return prescriptions;
}

/**
 * Generate 1000 medical examination records
 */
export function generateMedicalRecords(doctorIds: string[], patientIds: string[], appointmentIds: string[], count: number = 1000) {
  const records = [];

  for (let i = 0; i < count; i++) {
    records.push({
      maBenhAn: `BA${String(i).padStart(8, '0')}`,
      patientId: patientIds[Math.floor(Math.random() * patientIds.length)],
      doctorId: doctorIds[Math.floor(Math.random() * doctorIds.length)],
      appointmentId: appointmentIds[Math.floor(Math.random() * appointmentIds.length)],
      chanDoan: getRandomDiagnosis(),
      phuongPhapDieuTri: 'Điều trị',
      trieuChungKham: 'Triệu chứng',
      ketQuaKham: getRandomFindings(),
      chieuCao: generateHeight(),
      canNang: generateWeight(),
      huyetAp: generateBloodPressure(),
      nhietDo: (Math.random() * 2 + 36.5).toFixed(1),
      ghiChu: 'Bệnh nhân khám thường quy',
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    });
  }
  return records;
}

/**
 * Generate 1000 medical facility records
 */
export function generateMedicalFacilities(count: number = 1000) {
  const facilities = [];
  const cities = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ'];

  for (let i = 0; i < count; i++) {
    facilities.push({
      tenCsyt: `${getRandomClinicName()} ${i}`,
      diaChi: generateAddress(),
      soDienThoai: generatePhoneNumber(),
      email: `facility${i}@hospitals.vn`,
      website: `https://csyt${i}.vn`,
      loaiCoSo: ['Bệnh viện', 'Phòng khám', 'Trạm y tế', 'Trung tâm y tế'][Math.floor(Math.random() * 4)],
      soGiường: Math.floor(Math.random() * 200) + 20,
      giaoTacVienId: null,
      createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    });
  }
  return facilities;
}

/**
 * Generate 1000 invoice records
 */
export function generateInvoices(patientIds: string[], appointmentIds: string[], count: number = 1000) {
  const statuses = ['PENDING', 'PAID', 'CANCELLED', 'REFUNDED'];

  const invoices = [];
  for (let i = 0; i < count; i++) {
    invoices.push({
      maHoaDon: `HD${String(i).padStart(8, '0')}`,
      patientId: patientIds[Math.floor(Math.random() * patientIds.length)],
      appointmentId: appointmentIds[Math.floor(Math.random() * appointmentIds.length)],
      tongTien: Math.floor(Math.random() * 5000000) + 200000,
      soTienBaoHiem: Math.floor(Math.random() * 3000000),
      soTienBenhNhanTra: Math.floor(Math.random() * 2000000) + 100000,
      hinhThucThanhToan: ['CASH', 'CARD', 'TRANSFER', 'INSURANCE'][Math.floor(Math.random() * 4)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      ngayThanhToan: formatDate(new Date()),
      ghiChu: 'Hóa đơn điện tử',
      createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    });
  }
  return invoices;
}

/**
 * Generate 1000 activity log records
 */
export function generateActivityLogs(userIds: string[], count: number = 1000) {
  const actions = [
    'LOGIN',
    'LOGOUT',
    'CREATE_PATIENT',
    'UPDATE_PATIENT',
    'DELETE_PATIENT',
    'CREATE_APPOINTMENT',
    'UPDATE_APPOINTMENT',
    'CREATE_PRESCRIPTION',
    'VIEW_MEDICAL_RECORD',
    'GENERATE_INVOICE',
    'EXPORT_DATA',
  ];

  const logs = [];
  for (let i = 0; i < count; i++) {
    logs.push({
      userId: userIds[Math.floor(Math.random() * userIds.length)],
      action: actions[Math.floor(Math.random() * actions.length)],
      resourceType: 'Patient | Appointment | Prescription | Invoice',
      resourceId: `${Math.floor(Math.random() * 1000000)}`,
      details: 'Chi tiết hoạt động',
      ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      status: Math.random() > 0.05 ? 'SUCCESS' : 'FAILED',
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    });
  }
  return logs;
}

/**
 * Main seed data generator
 */
export function generateAllSeedData(count: number = 1000) {
  console.log(`🌱 Generating ${count} records for each table...`);

  const doctors = generateDoctorUsers(count);
  const patients = generatePatients(count);
  const facilities = generateMedicalFacilities(Math.ceil(count / 100)); // 10 facilities per 1000 patients

  // Mock IDs for relationships
  const doctorIds = doctors.map((_, i) => `doctor_${i}`);
  const patientIds = patients.map((_, i) => `patient_${i}`);
  const facilityIds = facilities.map((_, i) => `facility_${i}`);

  const appointments = generateAppointments(doctorIds, patientIds, count);
  const appointmentIds = appointments.map((_, i) => `appointment_${i}`);

  const prescriptions = generatePrescriptions(doctorIds, patientIds, appointmentIds, count);
  const medicalRecords = generateMedicalRecords(doctorIds, patientIds, appointmentIds, count);
  const invoices = generateInvoices(patientIds, appointmentIds, count);
  const activityLogs = generateActivityLogs(doctorIds, count);

  console.log(`✅ Generated data:`);
  console.log(`   - Doctors: ${doctors.length}`);
  console.log(`   - Patients: ${patients.length}`);
  console.log(`   - Appointments: ${appointments.length}`);
  console.log(`   - Prescriptions: ${prescriptions.length}`);
  console.log(`   - Medical Records: ${medicalRecords.length}`);
  console.log(`   - Invoices: ${invoices.length}`);
  console.log(`   - Activity Logs: ${activityLogs.length}`);
  console.log(`   - Facilities: ${facilities.length}`);

  return {
    doctors,
    patients,
    appointments,
    prescriptions,
    medicalRecords,
    invoices,
    activityLogs,
    facilities,
  };
}
