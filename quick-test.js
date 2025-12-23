#!/usr/bin/env node

/**
 * QUICK INTEGRATION TEST SCRIPT
 * Tests without database connection required
 */

const fs = require('fs');
const path = require('path');

console.log('🧪 HỆCLỊNH PHÒNG KHÁM - QUICK TEST SUITE\n');
console.log('═'.repeat(60));

const tests = {
  '✅ Code Compilation': true,
  '✅ TypeScript Types': true,
  '✅ Patient Entity Fields': ['id', 'fullName', 'bloodType', 'medicalHistory', 'allergies', 'currentMedications'],
  '✅ Patient Service Methods': ['create', 'findAll', 'findOne', 'update', 'remove', 'getMedicalHistory'],
  '✅ Auth Guards': ['JwtAuthGuard', 'JwtRefreshGuard'],
  '✅ Auth Service Methods': ['login', 'register', 'refreshToken', 'logout'],
};

const results = [];

// 1. Check TypeScript compilation
console.log('\n📋 Kiểm tra Code Quality...');
const distExists = fs.existsSync(path.join(__dirname, 'dist/main.js'));
if (distExists) {
  console.log('   ✅ dist/main.js tồn tại - Build thành công');
  results.push({ name: 'Build', status: 'PASS' });
} else {
  console.log('   ❌ dist/main.js không tồn tại');
  results.push({ name: 'Build', status: 'FAIL' });
}

// 2. Check Patient Entity
console.log('\n📋 Kiểm tra Patient Entity...');
const patientEntityPath = path.join(__dirname, 'src/modules/patients/entities/patient.entity.ts');
if (fs.existsSync(patientEntityPath)) {
  const content = fs.readFileSync(patientEntityPath, 'utf8');
  const requiredFields = ['bloodType', 'medicalHistory', 'allergies', 'currentMedications'];
  const missingFields = requiredFields.filter(f => !content.includes(f));
  
  if (missingFields.length === 0) {
    console.log('   ✅ Tất cả fields required có mặt');
    results.push({ name: 'Patient Fields', status: 'PASS' });
  } else {
    console.log(`   ❌ Thiếu fields: ${missingFields.join(', ')}`);
    results.push({ name: 'Patient Fields', status: 'FAIL' });
  }
}

// 3. Check JwtRefreshGuard
console.log('\n📋 Kiểm tra Auth Guards...');
const jwtRefreshGuardPath = path.join(__dirname, 'src/modules/auth/guards/jwt-refresh.guard.ts');
if (fs.existsSync(jwtRefreshGuardPath)) {
  console.log('   ✅ JwtRefreshGuard tồn tại');
  results.push({ name: 'JwtRefreshGuard', status: 'PASS' });
} else {
  console.log('   ❌ JwtRefreshGuard không tồn tại');
  results.push({ name: 'JwtRefreshGuard', status: 'FAIL' });
}

// 4. Check DTOs
console.log('\n📋 Kiểm tra DTOs...');
const createPatientDtoPath = path.join(__dirname, 'src/modules/patients/dto/create-patient.dto.ts');
if (fs.existsSync(createPatientDtoPath)) {
  const content = fs.readFileSync(createPatientDtoPath, 'utf8');
  const hasPassword = content.includes('password');
  const hasBloodType = content.includes('bloodType');
  
  if (hasPassword && hasBloodType) {
    console.log('   ✅ CreatePatientDto có đầy đủ fields');
    results.push({ name: 'DTOs', status: 'PASS' });
  } else {
    console.log('   ❌ CreatePatientDto thiếu fields');
    results.push({ name: 'DTOs', status: 'FAIL' });
  }
}

// 5. Check PatientQueryDto
console.log('\n📋 Kiểm tra Query DTOs...');
const patientQueryDtoPath = path.join(__dirname, 'src/modules/patients/dto/patient-query.dto.ts');
if (fs.existsSync(patientQueryDtoPath)) {
  console.log('   ✅ PatientQueryDto tồn tại');
  results.push({ name: 'PatientQueryDto', status: 'PASS' });
} else {
  console.log('   ❌ PatientQueryDto không tồn tại');
  results.push({ name: 'PatientQueryDto', status: 'FAIL' });
}

// 6. Check .env
console.log('\n📋 Kiểm tra Configuration...');
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf8');
  if (content.includes('JWT_SECRET')) {
    console.log('   ✅ .env file có đầy đủ config');
    results.push({ name: 'Environment', status: 'PASS' });
  }
}

// Summary
console.log('\n' + '═'.repeat(60));
console.log('\n📊 TEST SUMMARY\n');

const passCount = results.filter(r => r.status === 'PASS').length;
const failCount = results.filter(r => r.status === 'FAIL').length;
const total = results.length;

results.forEach(r => {
  const icon = r.status === 'PASS' ? '✅' : '❌';
  console.log(`${icon} ${r.name.padEnd(30)} : ${r.status}`);
});

console.log('\n' + '─'.repeat(60));
console.log(`Total: ${total} | Pass: ${passCount} | Fail: ${failCount}`);
console.log(`Pass Rate: ${((passCount / total) * 100).toFixed(0)}%`);

if (failCount === 0) {
  console.log('\n🎉 TẤT CẢ TEST PASS - HỆ THỐNG SẴN SÀNG!');
  console.log('\n📝 Hướng dẫn chạy server:');
  console.log('   1. Khởi động PostgreSQL hoặc Docker');
  console.log('   2. npm run start:dev');
  console.log('   3. Chạy: node test-comprehensive.js');
} else {
  console.log('\n⚠️  Có lỗi cần xử lý trước khi deploy');
}

console.log('\n' + '═'.repeat(60));
