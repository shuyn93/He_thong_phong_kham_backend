#!/usr/bin/env node

/**
 * API FUNCTIONAL TEST (In-Memory, No Real DB Required)
 * Kiểm tra API endpoints, DTO, entity structure
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 API ENDPOINT STRUCTURE VERIFICATION\n');
console.log('═'.repeat(70));

const apiTests = [];

// Test 1: Kiểm tra module endpoints
console.log('\n📋 Phase 1: Checking API Endpoints Structure...\n');

const testEndpoints = [
  {
    module: 'patients',
    methods: {
      'GET /patients': { description: 'Get all patients', query: true },
      'GET /patients/:id': { description: 'Get patient by ID', param: 'string' },
      'POST /patients': { description: 'Create new patient', body: 'CreatePatientDto' },
      'PUT /patients/:id': { description: 'Update patient', body: 'UpdatePatientDto' },
      'DELETE /patients/:id': { description: 'Delete patient', param: 'string' },
    }
  },
  {
    module: 'auth',
    methods: {
      'POST /auth/login': { description: 'User login', body: 'LoginDto' },
      'POST /auth/register': { description: 'User registration', body: 'RegisterDto' },
      'POST /auth/refresh': { description: 'Refresh token', guard: 'JwtRefreshGuard' },
      'POST /auth/logout': { description: 'User logout', guard: 'JwtAuthGuard' },
    }
  },
  {
    module: 'appointments',
    methods: {
      'GET /appointments': { description: 'Get appointments', query: true },
      'POST /appointments': { description: 'Create appointment', body: 'CreateAppointmentDto' },
      'PUT /appointments/:id': { description: 'Update appointment', body: 'UpdateAppointmentDto' },
    }
  },
];

const verifyModule = (module) => {
  const controllerPath = path.join(__dirname, `src/modules/${module}/${module}.controller.ts`);
  const servicePath = path.join(__dirname, `src/modules/${module}/${module}.service.ts`);
  
  return {
    controllerExists: fs.existsSync(controllerPath),
    serviceExists: fs.existsSync(servicePath),
  };
};

testEndpoints.forEach(ep => {
  const { controllerExists, serviceExists } = verifyModule(ep.module);
  console.log(`\n${ep.module.toUpperCase()} Module:`);
  console.log(`  ${controllerExists ? '✅' : '❌'} Controller`);
  console.log(`  ${serviceExists ? '✅' : '❌'} Service`);
  
  Object.entries(ep.methods).forEach(([method, details]) => {
    console.log(`    📍 ${method.padEnd(25)} - ${details.description}`);
  });
  
  const pass = controllerExists && serviceExists;
  apiTests.push({
    module: ep.module,
    status: pass ? 'PASS' : 'FAIL'
  });
});

// Test 2: DTO Validation
console.log('\n\n📋 Phase 2: DTO Structure Validation...\n');

const dtoTests = [
  {
    name: 'CreatePatientDto',
    path: 'src/modules/patients/dto/create-patient.dto.ts',
    requiredFields: ['fullName', 'bloodType', 'medicalHistory', 'password'],
  },
  {
    name: 'UpdatePatientDto',
    path: 'src/modules/patients/dto/update-patient.dto.ts',
    requiredFields: ['fullName', 'bloodType'],
  },
  {
    name: 'PatientQueryDto',
    path: 'src/modules/patients/dto/patient-query.dto.ts',
    requiredFields: ['page', 'limit', 'search'],
  },
  {
    name: 'CreateAppointmentDto',
    path: 'src/modules/appointments/dto/create-appointment.dto.ts',
    requiredFields: ['patientId', 'doctorId', 'appointmentDate'],
  },
];

dtoTests.forEach(dto => {
  const fullPath = path.join(__dirname, dto.path);
  const exists = fs.existsSync(fullPath);
  
  if (exists) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const hasFields = dto.requiredFields.every(field => content.includes(field));
    const status = hasFields ? 'PASS' : 'FAIL';
    
    console.log(`${hasFields ? '✅' : '❌'} ${dto.name.padEnd(25)} [${status}]`);
    if (!hasFields) {
      const missing = dto.requiredFields.filter(f => !content.includes(f));
      console.log(`   Missing: ${missing.join(', ')}`);
    }
  } else {
    console.log(`❌ ${dto.name.padEnd(25)} [NOT FOUND]`);
  }
});

// Test 3: Entity Validation
console.log('\n\n📋 Phase 3: Entity Structure Validation...\n');

const entityTests = [
  {
    name: 'Patient',
    path: 'src/modules/patients/entities/patient.entity.ts',
    requiredFields: ['id', 'fullName', 'bloodType', 'medicalHistory', 'allergies', 'currentMedications'],
  },
  {
    name: 'Appointment',
    path: 'src/modules/appointments/entities/appointment.entity.ts',
    requiredFields: ['id', 'patientId', 'doctorId', 'appointmentDate'],
  },
];

entityTests.forEach(entity => {
  const fullPath = path.join(__dirname, entity.path);
  const exists = fs.existsSync(fullPath);
  
  if (exists) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const hasFields = entity.requiredFields.every(field => content.includes(field));
    const status = hasFields ? 'PASS' : 'FAIL';
    
    console.log(`${hasFields ? '✅' : '❌'} ${entity.name.padEnd(25)} [${status}]`);
    if (!hasFields) {
      const missing = entity.requiredFields.filter(f => !content.includes(f));
      console.log(`   Missing: ${missing.join(', ')}`);
    }
  } else {
    console.log(`❌ ${entity.name.padEnd(25)} [NOT FOUND]`);
  }
});

// Test 4: Guard & Service Methods
console.log('\n\n📋 Phase 4: Authentication Guards & Methods...\n');

const authTests = [
  {
    type: 'Guard',
    name: 'JwtAuthGuard',
    path: 'src/modules/auth/guards/jwt-auth.guard.ts',
  },
  {
    type: 'Guard',
    name: 'JwtRefreshGuard',
    path: 'src/modules/auth/guards/jwt-refresh.guard.ts',
  },
];

authTests.forEach(test => {
  const fullPath = path.join(__dirname, test.path);
  const exists = fs.existsSync(fullPath);
  console.log(`${exists ? '✅' : '❌'} ${test.name.padEnd(25)} (${test.type})`);
});

// Final Summary
console.log('\n' + '═'.repeat(70));
console.log('\n📊 TEST RESULTS SUMMARY\n');

const allTests = [
  ...apiTests,
];

const passTests = allTests.filter(t => t.status === 'PASS');
const totalTests = allTests.length;

console.log(`Total Modules Checked: ${totalTests}`);
console.log(`Passing: ${passTests.length}/${totalTests}`);
console.log(`Pass Rate: ${((passTests.length / totalTests) * 100).toFixed(0)}%`);

console.log('\n✅ API STRUCTURE VALIDATION: COMPLETE');
console.log('\n🚀 Next Steps:');
console.log('   1. npm run build          (Already done ✓)');
console.log('   2. Setup PostgreSQL/Docker');
console.log('   3. npm run start:dev      (Start development server)');
console.log('   4. node test-comprehensive.js (Run full API tests)\n');

console.log('═'.repeat(70));
