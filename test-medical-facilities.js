/**
 * Medical Facilities API Test Suite
 * Hệ thống kiểm thử các endpoint API của Medical Facilities
 */

const BASE_URL = 'http://localhost:3000/medical-facilities';

// Màu sắc console
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

// Log helper
const log = (message, color = 'reset') => {
  console.log(`${colors[color]}${message}${colors.reset}`);
};

// Test data
const testFacilities = [
  {
    name: 'Test Facility 1',
    maCsyt: 'CSYT001',
    tenCsyt: 'Phòng Khám Đa Khoa Hà Nội',
    diaChi: '123 Đường Trần Hưng Đạo, Hoàn Kiếm, Hà Nội',
    soDienThoai: '+84912345678',
    email: 'hanoj@phongkham.com',
    website: 'https://hanoj.phongkham.com',
    hotline: '+84912345678',
    giamDoc: 'Nguyễn Văn A',
    truongPhong: 'Trần Thị B',
    moTa: 'Phòng khám chuyên khoa đa ngành',
    loaiHinh: 'Phòng khám đa khoa',
    isActive: true,
  },
  {
    name: 'Test Facility 2',
    maCsyt: 'CSYT002',
    tenCsyt: 'Phòng Khám Tim Mạch',
    diaChi: '456 Đường Ngô Gia Tự, Đống Đa, Hà Nội',
    soDienThoai: '+84987654321',
    email: 'tim@phongkham.com',
    website: 'https://tim.phongkham.com',
    hotline: '+84987654321',
    giamDoc: 'Lê Văn C',
    truongPhong: 'Phạm Thị D',
    moTa: 'Chuyên điều trị bệnh tim mạch',
    loaiHinh: 'Phòng khám chuyên khoa',
    isActive: true,
  },
];

let createdFacilityIds = [];

// Test functions
async function testCreateFacility() {
  log('\n=== TEST CREATE FACILITY ===', 'cyan');

  for (let i = 0; i < testFacilities.length; i++) {
    const facility = testFacilities[i];
    try {
      log(`\nTesting: ${facility.name}`, 'blue');
      const response = await fetch(BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          maCsyt: facility.maCsyt,
          tenCsyt: facility.tenCsyt,
          diaChi: facility.diaChi,
          soDienThoai: facility.soDienThoai,
          email: facility.email,
          website: facility.website,
          hotline: facility.hotline,
          giamDoc: facility.giamDoc,
          truongPhong: facility.truongPhong,
          moTa: facility.moTa,
          loaiHinh: facility.loaiHinh,
          isActive: facility.isActive,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        log(`✓ Created facility: ${data.id}`, 'green');
        createdFacilityIds.push(data.id);
        log(`  - Tên: ${data.tenCsyt}`, 'green');
        log(`  - Mã: ${data.maCsyt}`, 'green');
      } else {
        log(`✗ Failed to create: ${data.message}`, 'red');
      }
    } catch (error) {
      log(`✗ Error: ${error.message}`, 'red');
    }
  }
}

async function testGetAllFacilities() {
  log('\n=== TEST GET ALL FACILITIES ===', 'cyan');

  try {
    const response = await fetch(`${BASE_URL}?skip=0&take=10`);
    const data = await response.json();

    if (response.ok) {
      log(
        `✓ Found ${data.total} facilities (showing ${data.data.length})`,
        'green',
      );
      data.data.slice(0, 3).forEach((facility) => {
        log(`  - ${facility.tenCsyt} (${facility.maCsyt})`, 'green');
      });
      if (data.data.length > 3) {
        log(`  ... and ${data.data.length - 3} more`, 'green');
      }
    } else {
      log(`✗ Failed: ${data.message}`, 'red');
    }
  } catch (error) {
    log(`✗ Error: ${error.message}`, 'red');
  }
}

async function testGetFacilityById() {
  log('\n=== TEST GET FACILITY BY ID ===', 'cyan');

  if (createdFacilityIds.length === 0) {
    log('⚠ No facilities created, skipping test', 'yellow');
    return;
  }

  const facilityId = createdFacilityIds[0];

  try {
    log(`\nTesting: GET ${BASE_URL}/${facilityId}`, 'blue');
    const response = await fetch(`${BASE_URL}/${facilityId}`);
    const data = await response.json();

    if (response.ok) {
      log(`✓ Retrieved facility: ${data.tenCsyt}`, 'green');
      log(`  - ID: ${data.id}`, 'green');
      log(`  - Mã: ${data.maCsyt}`, 'green');
      log(`  - Địa chỉ: ${data.diaChi}`, 'green');
      log(`  - Điện thoại: ${data.soDienThoai}`, 'green');
      log(`  - Email: ${data.email}`, 'green');
    } else {
      log(`✗ Failed: ${data.message}`, 'red');
    }
  } catch (error) {
    log(`✗ Error: ${error.message}`, 'red');
  }
}

async function testGetFacilityByCode() {
  log('\n=== TEST GET FACILITY BY CODE ===', 'cyan');

  try {
    const maCsyt = testFacilities[0].maCsyt;
    log(`\nTesting: GET ${BASE_URL}/code/${maCsyt}`, 'blue');
    const response = await fetch(`${BASE_URL}/code/${maCsyt}`);
    const data = await response.json();

    if (response.ok) {
      log(`✓ Retrieved facility by code: ${data.tenCsyt}`, 'green');
      log(`  - Mã: ${data.maCsyt}`, 'green');
      log(`  - Tên: ${data.tenCsyt}`, 'green');
    } else {
      log(`✗ Failed: ${data.message}`, 'red');
    }
  } catch (error) {
    log(`✗ Error: ${error.message}`, 'red');
  }
}

async function testSearchFacility() {
  log('\n=== TEST SEARCH FACILITY ===', 'cyan');

  try {
    const keyword = 'Khám';
    log(`\nTesting: Search with keyword "${keyword}"`, 'blue');
    const response = await fetch(
      `${BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`,
    );
    const data = await response.json();

    if (response.ok) {
      log(`✓ Found ${data.length} results`, 'green');
      data.slice(0, 3).forEach((facility) => {
        log(`  - ${facility.tenCsyt} (${facility.maCsyt})`, 'green');
      });
    } else {
      log(`✗ Failed: ${data.message}`, 'red');
    }
  } catch (error) {
    log(`✗ Error: ${error.message}`, 'red');
  }
}

async function testUpdateFacility() {
  log('\n=== TEST UPDATE FACILITY ===', 'cyan');

  if (createdFacilityIds.length === 0) {
    log('⚠ No facilities created, skipping test', 'yellow');
    return;
  }

  const facilityId = createdFacilityIds[0];
  const updateData = {
    tenCsyt: 'Phòng Khám Đa Khoa Hà Nội (Cập nhật)',
    email: 'updated@phongkham.com',
    hotline: '+84999999999',
    moTa: 'Phòng khám được cập nhật',
  };

  try {
    log(`\nTesting: PUT ${BASE_URL}/${facilityId}`, 'blue');
    const response = await fetch(`${BASE_URL}/${facilityId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    });

    const data = await response.json();

    if (response.ok) {
      log(`✓ Updated facility: ${data.tenCsyt}`, 'green');
      log(`  - Email: ${data.email}`, 'green');
      log(`  - Hotline: ${data.hotline}`, 'green');
      log(`  - Mô tả: ${data.moTa}`, 'green');
    } else {
      log(`✗ Failed: ${data.message}`, 'red');
    }
  } catch (error) {
    log(`✗ Error: ${error.message}`, 'red');
  }
}

async function testUpdateStatus() {
  log('\n=== TEST UPDATE FACILITY STATUS ===', 'cyan');

  if (createdFacilityIds.length === 0) {
    log('⚠ No facilities created, skipping test', 'yellow');
    return;
  }

  const facilityId = createdFacilityIds[1];

  try {
    log(`\nTesting: PUT ${BASE_URL}/${facilityId}/status`, 'blue');
    const response = await fetch(`${BASE_URL}/${facilityId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ isActive: false }),
    });

    const data = await response.json();

    if (response.ok) {
      log(
        `✓ Updated status: ${data.tenCsyt} - Active: ${data.isActive}`,
        'green',
      );
    } else {
      log(`✗ Failed: ${data.message}`, 'red');
    }
  } catch (error) {
    log(`✗ Error: ${error.message}`, 'red');
  }
}

async function testGetStatistics() {
  log('\n=== TEST GET STATISTICS ===', 'cyan');

  try {
    log(`\nTesting: GET ${BASE_URL}/statistics`, 'blue');
    const response = await fetch(`${BASE_URL}/statistics`);
    const data = await response.json();

    if (response.ok) {
      log(`✓ Statistics:`, 'green');
      log(`  - Tổng cơ sở: ${data.total}`, 'green');
      log(`  - Đang hoạt động: ${data.active}`, 'green');
      log(`  - Ngưng hoạt động: ${data.inactive}`, 'green');
    } else {
      log(`✗ Failed: ${data.message}`, 'red');
    }
  } catch (error) {
    log(`✗ Error: ${error.message}`, 'red');
  }
}

async function testDeleteFacility() {
  log('\n=== TEST DELETE FACILITY ===', 'cyan');

  if (createdFacilityIds.length < 2) {
    log('⚠ Not enough facilities created, skipping test', 'yellow');
    return;
  }

  const facilityId = createdFacilityIds[createdFacilityIds.length - 1];

  try {
    log(`\nTesting: DELETE ${BASE_URL}/${facilityId}`, 'blue');
    const response = await fetch(`${BASE_URL}/${facilityId}`, {
      method: 'DELETE',
    });

    if (response.status === 204 || response.ok) {
      log(`✓ Deleted facility successfully`, 'green');
    } else {
      const data = await response.json();
      log(`✗ Failed: ${data.message}`, 'red');
    }
  } catch (error) {
    log(`✗ Error: ${error.message}`, 'red');
  }
}

// Main test runner
async function runAllTests() {
  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║        MEDICAL FACILITIES API TEST SUITE                  ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝', 'cyan');

  try {
    // Check server availability
    log('\n🔍 Checking server availability...', 'blue');
    try {
      const healthCheck = await fetch(`${BASE_URL.replace('/medical-facilities', '')}`);
      if (healthCheck.ok || healthCheck.status === 404) {
        log('✓ Server is running on http://localhost:3000', 'green');
      }
    } catch (e) {
      log('⚠ Server might not be running. Please start with: npm run start:dev',
        'yellow',
      );
    }

    // Run tests in sequence
    await testCreateFacility();
    await testGetAllFacilities();
    await testGetFacilityById();
    await testGetFacilityByCode();
    await testSearchFacility();
    await testUpdateFacility();
    await testUpdateStatus();
    await testGetStatistics();
    await testDeleteFacility();

    // Summary
    log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
    log('║                    TEST COMPLETED                         ║', 'cyan');
    log(`║  Created Facilities: ${createdFacilityIds.length}                         ║`, 'cyan');
    log('╚════════════════════════════════════════════════════════════╝', 'cyan');
  } catch (error) {
    log(`\n✗ Test suite error: ${error.message}`, 'red');
  }
}

// Run tests
runAllTests();
