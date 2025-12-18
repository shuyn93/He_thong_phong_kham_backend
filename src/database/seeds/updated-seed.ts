// src/database/seeds/seed-updated.ts
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { faker } from '@faker-js/faker';
import { PostgresDataSource } from '../postgres/postgres.config';

// Vietnamese data
const vietnameseProvinces = [
  { id: 1, name: 'Hà Nội' },
  { id: 79, name: 'Thành phố Hồ Chí Minh' },
  { id: 48, name: 'Đà Nẵng' },
  { id: 31, name: 'Hải Phòng' },
  { id: 92, name: 'Cần Thơ' },
];

const specialties = [
  { id: 1, name: 'Nội tổng hợp', desc: 'Khám và điều trị các bệnh lý nội khoa' },
  { id: 2, name: 'Tim mạch', desc: 'Chuyên về các bệnh lý tim mạch' },
  { id: 3, name: 'Tiêu hóa', desc: 'Chuyên về bệnh lý đường tiêu hóa' },
  { id: 4, name: 'Hô hấp', desc: 'Chuyên về bệnh lý hô hấp' },
  { id: 5, name: 'Thần kinh', desc: 'Chuyên về bệnh lý thần kinh' },
  { id: 6, name: 'Nhi khoa', desc: 'Khám và điều trị bệnh cho trẻ em' },
  { id: 7, name: 'Sản phụ khoa', desc: 'Chăm sóc sức khỏe phụ nữ' },
  { id: 8, name: 'Da liễu', desc: 'Điều trị các bệnh về da' },
  { id: 9, name: 'Tai Mũi Họng', desc: 'Chuyên về tai mũi họng' },
  { id: 10, name: 'Mắt', desc: 'Điều trị các bệnh về mắt' },
];

const insuranceTypes = [
  { id: 1, name: 'Bảo hiểm Y tế', tyLe: 80, desc: 'BHYT do nhà nước cấp' },
  { id: 2, name: 'Bảo hiểm tư nhân', tyLe: 70, desc: 'Bảo hiểm của các công ty tư nhân' },
  { id: 3, name: 'Không bảo hiểm', tyLe: 0, desc: 'Thanh toán toàn bộ chi phí' },
];

const services = [
  { code: 'KN01', name: 'Khám nội tổng quát', price: 200000, unit: 'Lần' },
  { code: 'KTM01', name: 'Khám tim mạch', price: 300000, unit: 'Lần' },
  { code: 'XN01', name: 'Xét nghiệm máu tổng quát', price: 150000, unit: 'Lần' },
  { code: 'XN02', name: 'Xét nghiệm nước tiểu', price: 80000, unit: 'Lần' },
  { code: 'SA01', name: 'Siêu âm bụng tổng quát', price: 250000, unit: 'Lần' },
  { code: 'SA02', name: 'Siêu âm tim', price: 350000, unit: 'Lần' },
  { code: 'XQ01', name: 'Chụp X-quang phổi', price: 180000, unit: 'Lần' },
  { code: 'DT01', name: 'Điện tâm đồ', price: 100000, unit: 'Lần' },
];

const medicines = [
  { name: 'Paracetamol 500mg', hoatChat: 'Acetaminophen', nongDo: '500mg', donVi: 'Viên', duongDung: 'Uống', giaNhap: 300, giaBan: 500 },
  { name: 'Amoxicillin 500mg', hoatChat: 'Amoxicillin', nongDo: '500mg', donVi: 'Viên', duongDung: 'Uống', giaNhap: 1000, giaBan: 1500 },
  { name: 'Ibuprofen 400mg', hoatChat: 'Ibuprofen', nongDo: '400mg', donVi: 'Viên', duongDung: 'Uống', giaNhap: 500, giaBan: 800 },
  { name: 'Vitamin C 1000mg', hoatChat: 'Acid Ascorbic', nongDo: '1000mg', donVi: 'Viên', duongDung: 'Uống', giaNhap: 200, giaBan: 300 },
  { name: 'Omeprazole 20mg', hoatChat: 'Omeprazole', nongDo: '20mg', donVi: 'Viên', duongDung: 'Uống', giaNhap: 800, giaBan: 1200 },
];

const vietnameseFamilyNames = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương'];
const vietnameseMaleNames = ['Văn An', 'Đức Anh', 'Minh Tuấn', 'Quốc Bảo', 'Hữu Phúc', 'Thanh Tùng', 'Công Phương', 'Xuân Trường', 'Tiến Dũng'];
const vietnameseFemaleNames = ['Thị Mai', 'Thu Hà', 'Phương Anh', 'Ngọc Lan', 'Thanh Hương', 'Minh Châu', 'Hồng Nhung', 'Bích Ngọc'];

function getVietnameseName(gender: 'MALE' | 'FEMALE'): string {
  const family = faker.helpers.arrayElement(vietnameseFamilyNames);
  const given = gender === 'MALE' 
    ? faker.helpers.arrayElement(vietnameseMaleNames)
    : faker.helpers.arrayElement(vietnameseFemaleNames);
  return `${family} ${given}`;
}

function getVietnamesePhone(): string {
  const prefixes = ['091', '090', '093', '094', '088', '089', '096', '097', '098', '086'];
  return `${faker.helpers.arrayElement(prefixes)}${faker.string.numeric(7)}`;
}

async function seedDatabase() {
  let dataSource: DataSource;
  
  try {
    console.log('🌱 Bắt đầu seed database theo ERD mới...');
    
    dataSource = await PostgresDataSource.initialize();
    console.log('✅ Đã kết nối PostgreSQL');

    // Clear data
    console.log('🗑️  Xóa dữ liệu cũ...');
    await dataSource.query(`
      TRUNCATE TABLE 
        test_documents, test_results, service_details, prescription_medicines, 
        prescriptions, examinations, medical_records, reviews, appointments, 
        work_schedules, services, medicines, users, specialties, insurance, 
        medical_facilities, wards, districts, provinces
      RESTART IDENTITY CASCADE
    `);

    const hashedPassword = await bcrypt.hash('Password123!', 10);

    // 1. Seed Provinces, Districts, Wards
    console.log('📍 Tạo địa chỉ hành chính...');
    for (const province of vietnameseProvinces) {
      await dataSource.query(
        'INSERT INTO provinces (id, ten_tinh) VALUES ($1, $2)',
        [province.id, province.name]
      );

      // Create 3 districts per province
      for (let d = 1; d <= 3; d++) {
        const districtId = province.id * 100 + d;
        await dataSource.query(
          'INSERT INTO districts (id, ma_tinh, ten_huyen) VALUES ($1, $2, $3)',
          [districtId, province.id, `Quận ${d}`]
        );

        // Create 5 wards per district
        for (let w = 1; w <= 5; w++) {
          await dataSource.query(
            'INSERT INTO wards (ma_huyen, ten_xa) VALUES ($1, $2)',
            [districtId, `Phường ${w}`]
          );
        }
      }
    }

    // 2. Seed Insurance
    console.log('💳 Tạo loại bảo hiểm...');
    for (const ins of insuranceTypes) {
      await dataSource.query(
        'INSERT INTO insurance (id, ten_bao_hiem, mo_ta, ty_le_thanh_toan, is_active, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, NOW(), NOW())',
        [ins.id, ins.name, ins.desc, ins.tyLe, true]
      );
    }

    // 3. Seed Specialties
    console.log('🏥 Tạo chuyên khoa...');
    for (const spec of specialties) {
      await dataSource.query(
        'INSERT INTO specialties (id, ten_chuyen_khoa, mo_ta, created_at, updated_at) VALUES ($1, $2, $3, NOW(), NOW())',
        [spec.id, spec.name, spec.desc]
      );
    }

    // 4. Seed Medical Facility
    console.log('🏢 Tạo cơ sở y tế...');
    await dataSource.query(`
      INSERT INTO medical_facilities (ten_csyt, dia_chi, so_dien_thoai, email, mo_ta, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
    `, ['Phòng khám Đa khoa Medpro', '123 Đường ABC, Quận 1, TP.HCM', '0281234567', 'contact@medpro.vn', 'Phòng khám chất lượng cao']);

    // 5. Seed Medicines
    console.log('💊 Tạo danh mục thuốc...');
    for (const med of medicines) {
      await dataSource.query(`
        INSERT INTO medicines (ten_thuoc, ten_hoat_chat, nong_do, don_vi_tinh, duong_dung, gia_nhap, gia_ban, ton_kho, is_active, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())
      `, [med.name, med.hoatChat, med.nongDo, med.donVi, med.duongDung, med.giaNhap, med.giaBan, faker.number.int({ min: 100, max: 1000 }), true]);
    }

    // 6. Seed Services
    console.log('🔬 Tạo dịch vụ...');
    for (const svc of services) {
      await dataSource.query(`
        INSERT INTO services (ma_dich_vu, ten_dich_vu, gia_dich_vu, don_vi_tinh, is_active, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
      `, [svc.code, svc.name, svc.price, svc.unit, true]);
    }

    // 7. Create Admin
    console.log('👤 Tạo tài khoản Admin...');
    await dataSource.query(`
      INSERT INTO users (email, password, vai_tro, ho_ten, so_dien_thoai, gioi_tinh, is_active, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
    `, ['admin@medpro.vn', hashedPassword, 'ADMIN', 'Quản trị viên', '0900000001', 'MALE', true]);

    // 8. Create Doctors (50)
    console.log('👨‍⚕️ Tạo 50 bác sĩ...');
    const doctorIds = [];
    for (let i = 0; i < 50; i++) {
      const gender = faker.helpers.arrayElement(['MALE', 'FEMALE']);
      const [result] = await dataSource.query(`
        INSERT INTO users (
          email, password, vai_tro, ho_ten, so_dien_thoai, ngay_sinh, gioi_tinh,
          dia_chi, chuyen_khoa_id, bang_cap, nam_kinh_nghiem, mo_ta_bac_si,
          ma_dinh_danh, is_active, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, NOW(), NOW())
        RETURNING id
      `, [
        `doctor${i + 1}@medpro.vn`,
        hashedPassword,
        'DOCTOR',
        `BS. ${getVietnameseName(gender as any)}`,
        getVietnamesePhone(),
        faker.date.birthdate({ min: 30, max: 60, mode: 'age' }),
        gender,
        `${faker.number.int({ min: 1, max: 999 })} ${faker.location.street()}, Quận 1, TP.HCM`,
        faker.helpers.arrayElement(specialties).id,
        faker.helpers.arrayElement(['Bác sĩ Chuyên khoa I', 'Bác sĩ Chuyên khoa II', 'Thạc sĩ', 'Tiến sĩ']),
        faker.number.int({ min: 5, max: 30 }),
        'Bác sĩ giàu kinh nghiệm, tận tâm với bệnh nhân',
        `BS${faker.string.numeric(8)}`,
        true
      ]);
      doctorIds.push(result.id);
    }

    // 9. Create Work Schedules for Doctors
    console.log('📅 Tạo lịch làm việc...');
    for (const doctorId of doctorIds.slice(0, 30)) {
      const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];
      for (const day of days) {
        const date = faker.date.soon({ days: 30 });
        await dataSource.query(`
          INSERT INTO work_schedules (bac_si_id, ngay_lam_viec, gio_bat_dau, gio_ket_thuc, thoi_gian_kham, is_available, created_at, updated_at)
          VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
        `, [doctorId, date, '08:00', '17:00', 30, true]);
      }
    }

    // 10. Create Patients (500)
    console.log('🤒 Tạo 500 bệnh nhân...');
    const patientIds = [];
    for (let i = 0; i < 500; i++) {
      const gender = faker.helpers.arrayElement(['MALE', 'FEMALE']);
      const province = faker.helpers.arrayElement(vietnameseProvinces);
      
      const [result] = await dataSource.query(`
        INSERT INTO users (
          email, password, vai_tro, ho_ten, so_dien_thoai, ngay_sinh, gioi_tinh,
          dia_chi, ma_tinh, ma_bao_hiem_id, so_bao_hiem, nhom_mau,
          is_active, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW(), NOW())
        RETURNING id
      `, [
        `patient${i + 1}@email.com`,
        hashedPassword,
        'PATIENT',
        getVietnameseName(gender as any),
        getVietnamesePhone(),
        faker.date.birthdate({ min: 1, max: 80, mode: 'age' }),
        gender,
        `${faker.number.int({ min: 1, max: 999 })} ${faker.location.street()}`,
        province.id,
        faker.helpers.arrayElement(insuranceTypes).id,
        `BH${faker.string.numeric(10)}`,
        faker.helpers.arrayElement(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
        true
      ]);
      patientIds.push(result.id);
    }

    // 11. Create Appointments (300)
    console.log('📋 Tạo 300 lịch hẹn...');
    const appointmentIds = [];
    const statuses = ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];
    
    for (let i = 0; i < 300; i++) {
      const [result] = await dataSource.query(`
        INSERT INTO appointments (
          benh_nhan_id, bac_si_id, ngay_gio_hen, trang_thai, ly_do_kham, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
        RETURNING id
      `, [
        faker.helpers.arrayElement(patientIds),
        faker.helpers.arrayElement(doctorIds),
        faker.date.between({ from: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), to: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) }),
        faker.helpers.arrayElement(statuses),
        faker.helpers.arrayElement(['Khám bệnh tổng quát', 'Tái khám', 'Khám chuyên khoa', 'Theo dõi điều trị'])
      ]);
      appointmentIds.push(result.id);
    }

    // 12. Create Medical Records (200)
    console.log('📄 Tạo 200 hồ sơ bệnh án...');
    const recordIds = [];
    for (let i = 0; i < 200; i++) {
      const patientId = faker.helpers.arrayElement(patientIds);
      const appointmentId = faker.helpers.arrayElement(appointmentIds);
      
      const [result] = await dataSource.query(`
        INSERT INTO medical_records (
          benh_nhan_id, lich_hen_id, ma_ho_so, ngay_tao, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, NOW(), NOW())
        RETURNING id
      `, [
        patientId,
        appointmentId,
        `HS${faker.string.numeric(8)}`,
        faker.date.recent({ days: 180 })
      ]);
      recordIds.push({ id: result.id, patientId, appointmentId });
    }

    // 13. Create Examinations (180)
    console.log('🔬 Tạo 180 thông tin khám...');
    const examinationIds = [];
    for (let i = 0; i < 180; i++) {
      const record = faker.helpers.arrayElement(recordIds);
      const [result] = await dataSource.query(`
        INSERT INTO examinations (
          ho_so_benh_an_id, bac_si_kham_id, ngay_kham, trieu_chung, chan_doan_xac_dinh,
          huyet_ap, nhiet_do, nhip_tim, can_nang, chieu_cao, ket_luan, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW(), NOW())
        RETURNING id
      `, [
        record.id,
        faker.helpers.arrayElement(doctorIds),
        faker.date.recent({ days: 90 }),
        faker.helpers.arrayElement(['Sốt, ho, đau họng', 'Đau bụng, buồn nôn', 'Đau đầu, chóng mặt', 'Ho, khó thở']),
        faker.helpers.arrayElement(['Viêm họng cấp', 'Viêm dạ dày', 'Cao huyết áp', 'Viêm phế quản']),
        `${faker.number.int({ min: 110, max: 140 })}/${faker.number.int({ min: 70, max: 90 })}`,
        faker.number.float({ min: 36.5, max: 38.5, precision: 0.1 }),
        faker.number.int({ min: 60, max: 100 }),
        faker.number.float({ min: 45, max: 90, precision: 0.1 }),
        faker.number.float({ min: 150, max: 185, precision: 0.1 }),
        'Tiên lượng tốt, theo dõi điều trị'
      ]);
      examinationIds.push({ id: result.id, recordId: record.id, patientId: record.patientId });
    }

    console.log('✅ Seed database hoàn tất!');
    console.log('\n📊 Tổng kết:');
    console.log('   - 5 Tỉnh/Thành phố');
    console.log('   - 15 Quận/Huyện');
    console.log('   - 75 Phường/Xã');
    console.log('   - 3 Loại bảo hiểm');
    console.log('   - 10 Chuyên khoa');
    console.log('   - 1 Cơ sở y tế');
    console.log('   - ' + medicines.length + ' Loại thuốc');
    console.log('   - ' + services.length + ' Dịch vụ');
    console.log('   - 1 Admin');
    console.log('   - 50 Bác sĩ');
    console.log('   - 500 Bệnh nhân');
    console.log('   - 300 Lịch hẹn');
    console.log('   - 200 Hồ sơ bệnh án');
    console.log('   - 180 Thông tin khám');
    console.log('\n🔐 Tài khoản test:');
    console.log('   Admin: admin@medpro.vn / Password123!');
    console.log('   Bác sĩ: doctor1@medpro.vn / Password123!');
    console.log('   Bệnh nhân: patient1@email.com / Password123!');

  } catch (error) {
    console.error('❌ Lỗi khi seed:', error);
    throw error;
  } finally {
    if (dataSource?.isInitialized) {
      await dataSource.destroy();
    }
  }
}

seedDatabase()
  .then(() => {
    console.log('🎉 Hoàn thành seed database');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Seed thất bại:', error);
    process.exit(1);
  });