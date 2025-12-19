#!/usr/bin/env node
/**
 * Seed Data CLI Runner
 * Usage: node dist/database/seeds/seed-cli.js [command] [options]
 * 
 * Commands:
 *   generate    Generate seed data (default)
 *   export      Export generated seed data to JSON
 *   import      Import seed data to database
 * 
 * Options:
 *   --count=N       Number of records per table (default: 1000)
 *   --output=PATH   Output file path (default: seeds.json)
 *   --format=JSON   Output format: JSON or CSV (default: JSON)
 */

import * as fs from 'fs';
import * as path from 'path';
import { SeedDataGenerator } from './generate-seed-data';

interface SeedOptions {
  count: number;
  output: string;
  format: 'JSON' | 'CSV';
  command: 'generate' | 'export' | 'import';
}

// ============================================================================
// COMMAND LINE ARGUMENT PARSING
// ============================================================================

function parseArguments(): SeedOptions {
  const args = process.argv.slice(2);
  const options: SeedOptions = {
    count: 1000,
    output: 'seeds.json',
    format: 'JSON',
    command: 'generate',
  };

  for (const arg of args) {
    if (arg.startsWith('--count=')) {
      options.count = parseInt(arg.split('=')[1], 10);
    } else if (arg.startsWith('--output=')) {
      options.output = arg.split('=')[1];
    } else if (arg.startsWith('--format=')) {
      options.format = (arg.split('=')[1].toUpperCase()) as 'JSON' | 'CSV';
    } else if (['generate', 'export', 'import'].includes(arg)) {
      options.command = arg as 'generate' | 'export' | 'import';
    }
  }

  return options;
}

// ============================================================================
// SEED DATA GENERATION & EXPORT
// ============================================================================

async function generateAndExportSeedData(options: SeedOptions): Promise<void> {
  console.log('🌱 Bắt đầu tạo dữ liệu seed...');
  console.log(`📊 Số lượng bản ghi mỗi bảng: ${options.count}`);

  const seedData = {
    metadata: {
      createdAt: new Date().toISOString(),
      version: '1.0.0',
      recordCount: options.count,
      description: 'Vietnamese Healthcare System Seed Data',
    },
    data: {
      users: SeedDataGenerator.generateUsers(options.count),
      doctors: SeedDataGenerator.generateDoctors(options.count),
      patients: SeedDataGenerator.generatePatients(options.count),
      appointments: SeedDataGenerator.generateAppointments(options.count),
      prescriptions: SeedDataGenerator.generatePrescriptions(options.count * 1.5),
      examinations: SeedDataGenerator.generateExaminations(options.count * 1.5),
      medicalFacilities: SeedDataGenerator.generateMedicalFacilities(Math.ceil(options.count / 10)),
      activityLogs: SeedDataGenerator.generateActivityLogs(options.count * 5),
    },
  };

  console.log('\n✅ Dữ liệu đã được tạo:');
  console.log(`   • Users: ${seedData.data.users.length}`);
  console.log(`   • Doctors: ${seedData.data.doctors.length}`);
  console.log(`   • Patients: ${seedData.data.patients.length}`);
  console.log(`   • Appointments: ${seedData.data.appointments.length}`);
  console.log(`   • Prescriptions: ${seedData.data.prescriptions.length}`);
  console.log(`   • Examinations: ${seedData.data.examinations.length}`);
  console.log(`   • Medical Facilities: ${seedData.data.medicalFacilities.length}`);
  console.log(`   • Activity Logs: ${seedData.data.activityLogs.length}`);

  // Export to file
  const outputPath = path.resolve(options.output);
  const outputDir = path.dirname(outputPath);

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  if (options.format === 'JSON') {
    fs.writeFileSync(outputPath, JSON.stringify(seedData, null, 2), 'utf-8');
  } else if (options.format === 'CSV') {
    await exportToCSV(seedData, outputDir);
    console.log(`\n📁 CSV files exported to: ${outputDir}`);
    return;
  }

  console.log(`\n💾 Dữ liệu đã được lưu: ${outputPath}`);
  console.log(`📦 Kích thước file: ${(fs.statSync(outputPath).size / 1024 / 1024).toFixed(2)} MB`);
}

// ============================================================================
// CSV EXPORT
// ============================================================================

async function exportToCSV(seedData: any, outputDir: string): Promise<void> {
  // Export Users
  let usersCSV = 'hoTen,email,soDienThoai,loaiNguoiDung,trangThai,ngayTao\n';
  seedData.data.users.forEach((user: any) => {
    usersCSV += `"${user.hoTen}","${user.email}","${user.soDienThoai}","${user.loaiNguoiDung}","${user.trangThai}","${user.ngayTao}"\n`;
  });
  fs.writeFileSync(path.join(outputDir, 'users.csv'), usersCSV, 'utf-8');

  // Export Doctors
  let doctorsCSV = 'maBacSi,hoTen,email,soDienThoai,chuyenKhoa,bangCap,tinh,huyen,xa\n';
  seedData.data.doctors.forEach((doctor: any) => {
    doctorsCSV += `"${doctor.maBacSi}","${doctor.hoTen}","${doctor.email}","${doctor.soDienThoai}","${doctor.chuyenKhoa}","${doctor.bangCap}","${doctor.tinh}","${doctor.huyen}","${doctor.xa}"\n`;
  });
  fs.writeFileSync(path.join(outputDir, 'doctors.csv'), doctorsCSV, 'utf-8');

  // Export Patients
  let patientsCSV = 'maBenhNhan,hoTen,gioiTinh,soDienThoai,cccd,ngaySinh,quocTich,danToc,ngheNghiep\n';
  seedData.data.patients.forEach((patient: any) => {
    patientsCSV += `"${patient.maBenhNhan}","${patient.hoTen}","${patient.gioiTinh}","${patient.soDienThoai}","${patient.cccd}","${patient.ngaySinh}","${patient.quocTich}","${patient.danToc}","${patient.ngheNghiep}"\n`;
  });
  fs.writeFileSync(path.join(outputDir, 'patients.csv'), patientsCSV, 'utf-8');

  // Export Appointments
  let appointmentsCSV = 'maLichKham,maBenhNhan,maBacSi,ngayKham,gioKham,phongKham,lyDoCham,trangThaiLichKham\n';
  seedData.data.appointments.forEach((appt: any) => {
    appointmentsCSV += `"${appt.maLichKham}","${appt.maBenhNhan}","${appt.maBacSi}","${appt.ngayKham}","${appt.gioKham}","${appt.phongKham}","${appt.lyDoCham}","${appt.trangThaiLichKham}"\n`;
  });
  fs.writeFileSync(path.join(outputDir, 'appointments.csv'), appointmentsCSV, 'utf-8');

  // Export Prescriptions
  let prescriptionsCSV = 'maDonThuoc,maBenhNhan,maLichKham,maBacSi,chanDoan,trangThaiDonThuoc\n';
  seedData.data.prescriptions.forEach((presc: any) => {
    prescriptionsCSV += `"${presc.maDonThuoc}","${presc.maBenhNhan}","${presc.maLichKham}","${presc.maBacSi}","${presc.chanDoan}","${presc.trangThaiDonThuoc}"\n`;
  });
  fs.writeFileSync(path.join(outputDir, 'prescriptions.csv'), prescriptionsCSV, 'utf-8');

  // Export Examinations
  let examinationsCSV = 'maKetQuaXetNghiem,maBenhNhan,maLichKham,maBacSi,chanDoan,trieuChungKham\n';
  seedData.data.examinations.forEach((exam: any) => {
    examinationsCSV += `"${exam.maKetQuaXetNghiem}","${exam.maBenhNhan}","${exam.maLichKham}","${exam.maBacSi}","${exam.chanDoan}","${exam.trieuChungKham}"\n`;
  });
  fs.writeFileSync(path.join(outputDir, 'examinations.csv'), examinationsCSV, 'utf-8');

  // Export Medical Facilities
  let facilitiesCSV = 'maCsyt,tenCsyt,loaiCsyt,diaChi,tinh,soDienThoai,soGiuongBenh\n';
  seedData.data.medicalFacilities.forEach((facility: any) => {
    facilitiesCSV += `"${facility.maCsyt}","${facility.tenCsyt}","${facility.loaiCsyt}","${facility.diaChi}","${facility.tinh}","${facility.soDienThoai}","${facility.soGiuongBenh}"\n`;
  });
  fs.writeFileSync(path.join(outputDir, 'medical_facilities.csv'), facilitiesCSV, 'utf-8');
}

// ============================================================================
// MAIN
// ============================================================================

async function main(): Promise<void> {
  try {
    const options = parseArguments();

    console.log('\n╔════════════════════════════════════════════════════════╗');
    console.log('║   Vietnamese Healthcare System - Seed Data Generator   ║');
    console.log('╚════════════════════════════════════════════════════════╝\n');

    if (options.command === 'generate' || options.command === 'export') {
      await generateAndExportSeedData(options);
    } else if (options.command === 'import') {
      console.log('⚠️  Import command requires database connection setup');
      console.log('📝 Please set up your database ORM (TypeORM) first');
    }

    console.log('\n✨ Hoàn tất thành công!\n');
  } catch (error) {
    console.error('\n❌ Lỗi:', error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

main();
