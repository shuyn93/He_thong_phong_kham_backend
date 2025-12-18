import { DataSource } from 'typeorm';
import { connect, connection } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { faker } from '@faker-js/faker';
import { PostgresDataSource } from '../postgres/postgres.config';

// Vietnamese names
const vietnameseFamilyNames = [
  'Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng',
  'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý', 'Mai', 'Đinh', 'Cao', 'Tô'
];

const vietnameseMaleNames = [
  'Văn An', 'Đức Anh', 'Minh Tuấn', 'Quốc Bảo', 'Hữu Phúc', 'Thanh Tùng', 
  'Công Phượng', 'Xuân Trường', 'Tiến Dũng', 'Văn Quyết', 'Quang Hải',
  'Văn Hậu', 'Đình Trọng', 'Duy Mạnh', 'Trọng Hoàng', 'Hùng Dũng'
];

const vietnameseFemaleNames = [
  'Thị Mai', 'Thu Hà', 'Phương Anh', 'Ngọc Lan', 'Thanh Hương', 'Minh Châu',
  'Hồng Nhung', 'Bích Ngọc', 'Kim Oanh', 'Diệu Linh', 'Thanh Thảo',
  'Ngọc Hân', 'Thu Trang', 'Hải Yến', 'Xuân Mai', 'Khánh Linh'
];

const specialties = [
  'GENERAL_PRACTICE', 'CARDIOLOGY', 'DERMATOLOGY', 'PEDIATRICS',
  'ORTHOPEDICS', 'NEUROLOGY', 'PSYCHIATRY', 'OBSTETRICS_GYNECOLOGY',
  'OPHTHALMOLOGY', 'ENT', 'DENTISTRY', 'RADIOLOGY'
];

const departments = [
  { name: 'Khoa Nội Tổng Hợp', description: 'General Internal Medicine' },
  { name: 'Khoa Tim Mạch', description: 'Cardiology Department' },
  { name: 'Khoa Da Liễu', description: 'Dermatology Department' },
  { name: 'Khoa Nhi', description: 'Pediatrics Department' },
  { name: 'Khoa Chấn Thương Chỉnh Hình', description: 'Orthopedics' },
  { name: 'Khoa Thần Kinh', description: 'Neurology Department' },
  { name: 'Khoa Sản Phụ Khoa', description: 'Obstetrics and Gynecology' },
  { name: 'Khoa Mắt', description: 'Ophthalmology Department' },
  { name: 'Khoa Tai Mũi Họng', description: 'ENT Department' },
  { name: 'Khoa Răng Hàm Mặt', description: 'Dentistry Department' },
];

function getVietnameseName(gender: 'MALE' | 'FEMALE'): string {
  const familyName = faker.helpers.arrayElement(vietnameseFamilyNames);
  const givenName = gender === 'MALE' 
    ? faker.helpers.arrayElement(vietnameseMaleNames)
    : faker.helpers.arrayElement(vietnameseFemaleNames);
  return `${familyName} ${givenName}`;
}

function getVietnamesePhone(): string {
  const prefixes = ['091', '090', '093', '094', '088', '089', '096', '097', '098', '086'];
  const prefix = faker.helpers.arrayElement(prefixes);
  const number = faker.string.numeric(7);
  return `${prefix}${number}`;
}

async function seedDatabase() {
  let dataSource: DataSource;
  
  try {
    console.log('🌱 Starting database seeding...');

    // Connect to PostgreSQL
    dataSource = await PostgresDataSource.initialize();
    console.log('✅ Connected to PostgreSQL');

    // Connect to MongoDB
    await connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/clinic_management');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await dataSource.query('TRUNCATE TABLE invoices, appointments, doctors, patients, users, departments RESTART IDENTITY CASCADE');
    await connection.collection('medical_records').deleteMany({});
    await connection.collection('prescriptions').deleteMany({});
    await connection.collection('activity_logs').deleteMany({});

    const hashedPassword = await bcrypt.hash('Password123!', 10);

    // 1. Create Admin User
    console.log('👤 Creating admin user...');
    const [adminUser] = await dataSource.query(`
      INSERT INTO users (email, password, role, full_name, phone, is_active, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
      RETURNING *
    `, ['admin@clinic.com', hashedPassword, 'ADMIN', 'Quản Trị Viên', '0900000001', true]);

    // 2. Create Departments
    console.log('🏢 Creating departments...');
    const departmentIds = [];
    for (const dept of departments) {
      const [department] = await dataSource.query(`
        INSERT INTO departments (name, description, is_active, created_at, updated_at)
        VALUES ($1, $2, $3, NOW(), NOW())
        RETURNING id
      `, [dept.name, dept.description, true]);
      departmentIds.push(department.id);
    }

    // 3. Create Doctors
    console.log('👨‍⚕️ Creating 50 doctors...');
    const doctorIds = [];
    for (let i = 0; i < 50; i++) {
      const gender = faker.helpers.arrayElement(['MALE', 'FEMALE']);
      const fullName = `BS. ${getVietnameseName(gender as any)}`;
      const email = `doctor${i + 1}@clinic.com`;
      
      const [user] = await dataSource.query(`
        INSERT INTO users (email, password, role, full_name, phone, is_active, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
        RETURNING id
      `, [email, hashedPassword, 'DOCTOR', fullName, getVietnamesePhone(), true]);

      const specialty = faker.helpers.arrayElement(specialties);
      const departmentId = faker.helpers.arrayElement(departmentIds);
      const licenseNumber = `BS${faker.string.numeric(8)}`;
      
      const [doctor] = await dataSource.query(`
        INSERT INTO doctors (user_id, specialty, license_number, experience, department_id, consultation_fee, is_available, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
        RETURNING id
      `, [
        user.id, 
        specialty, 
        licenseNumber, 
        faker.number.int({ min: 1, max: 30 }),
        departmentId,
        faker.number.int({ min: 200000, max: 1000000 }),
        true
      ]);
      
      doctorIds.push(doctor.id);
    }

    // 4. Create Patients
    console.log('🤒 Creating 800 patients...');
    const patientIds = [];
    for (let i = 0; i < 800; i++) {
      const gender = faker.helpers.arrayElement(['MALE', 'FEMALE']);
      const fullName = getVietnameseName(gender as any);
      const email = `patient${i + 1}@email.com`;
      
      const [user] = await dataSource.query(`
        INSERT INTO users (email, password, role, full_name, phone, is_active, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
        RETURNING id
      `, [email, hashedPassword, 'PATIENT', fullName, getVietnamesePhone(), true]);

      const dateOfBirth = faker.date.birthdate({ min: 1, max: 80, mode: 'age' });
      const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
      
      const [patient] = await dataSource.query(`
        INSERT INTO patients (user_id, date_of_birth, gender, address, insurance_number, blood_type, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
        RETURNING id
      `, [
        user.id,
        dateOfBirth,
        gender,
        `${faker.number.int({ min: 1, max: 999 })} ${faker.location.street()}, ${faker.helpers.arrayElement(['Quận 1', 'Quận 2', 'Quận 3', 'Quận 10', 'Thủ Đức'])}, TP.HCM`,
        `BH${faker.string.numeric(10)}`,
        faker.helpers.arrayElement(bloodTypes)
      ]);
      
      patientIds.push(patient.id);
    }

    // 5. Create Appointments
    console.log('📅 Creating 500 appointments...');
    const appointmentStatuses = ['SCHEDULED', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];
    const appointmentIds = [];
    
    for (let i = 0; i < 500; i++) {
      const patientId = faker.helpers.arrayElement(patientIds);
      const doctorId = faker.helpers.arrayElement(doctorIds);
      const status = faker.helpers.arrayElement(appointmentStatuses);
      
      const appointmentDate = faker.date.between({
        from: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
        to: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      });

      const [appointment] = await dataSource.query(`
        INSERT INTO appointments (patient_id, doctor_id, appointment_date, duration, status, reason, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
        RETURNING id
      `, [
        patientId,
        doctorId,
        appointmentDate,
        faker.helpers.arrayElement([30, 45, 60]),
        status,
        faker.helpers.arrayElement(['Khám bệnh tổng quát', 'Tái khám', 'Khám chuyên khoa', 'Xét nghiệm', 'Chụp X-quang'])
      ]);
      
      appointmentIds.push(appointment.id);
    }

    // 6. Create Medical Records (MongoDB)
    console.log('📋 Creating 300 medical records...');
    const medicalRecords = [];
    for (let i = 0; i < 300; i++) {
      const appointmentId = faker.helpers.arrayElement(appointmentIds);
      
      const [appointment] = await dataSource.query('SELECT patient_id, doctor_id FROM appointments WHERE id = $1', [appointmentId]);
      
      medicalRecords.push({
        patientId: appointment.patient_id,
        doctorId: appointment.doctor_id,
        appointmentId: appointmentId,
        diagnosis: faker.helpers.arrayElement([
          'Cảm cúm thông thường', 'Viêm họng', 'Đau đầu', 'Viêm dạ dày',
          'Cao huyết áp', 'Tiểu đường type 2', 'Dị ứng da', 'Viêm khớp'
        ]),
        symptoms: faker.helpers.arrayElements(['Sốt', 'Ho', 'Đau họng', 'Mệt mỏi', 'Đau đầu', 'Buồn nôn'], faker.number.int({ min: 1, max: 4 })),
        vitalSigns: {
          bloodPressure: `${faker.number.int({ min: 110, max: 140 })}/${faker.number.int({ min: 70, max: 90 })}`,
          temperature: faker.number.float({ min: 36.5, max: 38.5, precision: 0.1 }),
          pulse: faker.number.int({ min: 60, max: 100 }),
          weight: faker.number.float({ min: 45, max: 90, precision: 0.1 }),
          height: faker.number.float({ min: 150, max: 185, precision: 0.1 }),
        },
        treatmentPlan: 'Kê đơn thuốc và theo dõi sau 1 tuần',
        visitDate: faker.date.recent({ days: 60 }),
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
    await connection.collection('medical_records').insertMany(medicalRecords);

    // 7. Create Prescriptions (MongoDB)
    console.log('💊 Creating 250 prescriptions...');
    const prescriptions = [];
    for (let i = 0; i < 250; i++) {
      const record = faker.helpers.arrayElement(medicalRecords);
      
      prescriptions.push({
        medicalRecordId: record._id,
        patientId: record.patientId,
        doctorId: record.doctorId,
        appointmentId: record.appointmentId,
        medications: [
          {
            name: faker.helpers.arrayElement(['Paracetamol', 'Ibuprofen', 'Amoxicillin', 'Vitamin C']),
            dosage: '500mg',
            frequency: faker.helpers.arrayElement(['Ngày 2 lần', 'Ngày 3 lần', 'Sáng tối']),
            duration: faker.helpers.arrayElement(['3 ngày', '5 ngày', '7 ngày']),
            route: 'Uống',
            quantity: faker.number.int({ min: 10, max: 30 }),
            instructions: 'Uống sau khi ăn',
          }
        ],
        instructions: 'Uống đầy đủ theo đơn, nghỉ ngơi nhiều',
        prescribedDate: new Date(),
        status: 'ACTIVE',
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
    await connection.collection('prescriptions').insertMany(prescriptions);

    // 8. Create Invoices
    console.log('💰 Creating 400 invoices...');
    for (let i = 0; i < 400; i++) {
      const appointmentId = faker.helpers.arrayElement(appointmentIds);
      const [appointment] = await dataSource.query('SELECT patient_id FROM appointments WHERE id = $1', [appointmentId]);
      
      const amount = faker.number.int({ min: 200000, max: 2000000 });
      const status = faker.helpers.arrayElement(['PENDING', 'PAID', 'PARTIALLY_PAID']);
      const paidAmount = status === 'PAID' ? amount : (status === 'PARTIALLY_PAID' ? amount * 0.5 : 0);

      await dataSource.query(`
        INSERT INTO invoices (invoice_number, patient_id, appointment_id, amount, paid_amount, status, payment_method, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
      `, [
        `INV${faker.string.numeric(8)}`,
        appointment.patient_id,
        appointmentId,
        amount,
        paidAmount,
        status,
        status === 'PAID' ? faker.helpers.arrayElement(['CASH', 'CARD', 'TRANSFER']) : null
      ]);
    }

    // 9. Create Activity Logs
    console.log('📝 Creating activity logs...');
    const actions = ['LOGIN', 'CREATE', 'UPDATE', 'DELETE', 'VIEW'];
    const resources = ['PATIENT', 'APPOINTMENT', 'MEDICAL_RECORD', 'PRESCRIPTION'];
    const logs = [];
    
    for (let i = 0; i < 200; i++) {
      logs.push({
        userId: faker.number.int({ min: 1, max: 50 }),
        action: faker.helpers.arrayElement(actions),
        resource: faker.helpers.arrayElement(resources),
        resourceId: faker.number.int({ min: 1, max: 500 }),
        method: faker.helpers.arrayElement(['GET', 'POST', 'PATCH', 'DELETE']),
        endpoint: '/api/v1/' + faker.helpers.arrayElement(['patients', 'appointments', 'medical-records']),
        metadata: {},
        success: faker.datatype.boolean(0.9),
        timestamp: faker.date.recent({ days: 30 }),
      });
    }
    await connection.collection('activity_logs').insertMany(logs);

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📊 Seeding Summary:');
    console.log(`   - 1 Admin user`);
    console.log(`   - ${departments.length} Departments`);
    console.log(`   - 50 Doctors`);
    console.log(`   - 800 Patients`);
    console.log(`   - 500 Appointments`);
    console.log(`   - 300 Medical Records`);
    console.log(`   - 250 Prescriptions`);
    console.log(`   - 400 Invoices`);
    console.log(`   - 200 Activity Logs`);
    console.log('\n🔐 Test Credentials:');
    console.log('   Admin: admin@clinic.com / Password123!');
    console.log('   Doctor: doctor1@clinic.com / Password123!');
    console.log('   Patient: patient1@email.com / Password123!');

  } catch (error) {
    console.error('❌ Error during seeding:', error);
    throw error;
  } finally {
    if (dataSource?.isInitialized) {
      await dataSource.destroy();
    }
    await connection.close();
  }
}

// Run seeding
seedDatabase()
  .then(() => {
    console.log('🎉 Seeding process finished');
    process.exit(0);
  })
  .catch((error) => {
    console.error('💥 Seeding failed:', error);
    process.exit(1);
  });