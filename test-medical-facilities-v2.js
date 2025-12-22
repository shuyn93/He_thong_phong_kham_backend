/**
 * Medical Facilities API Test Suite - Mock Testing
 * Test các endpoints mà không cần database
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

const log = (message, color = 'reset') => {
  console.log(`${colors[color]}${message}${colors.reset}`);
};

async function checkServer() {
  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║        MEDICAL FACILITIES SERVER STATUS CHECK              ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝', 'cyan');

  try {
    log('\n🔍 Kiểm tra kết nối server...', 'blue');
    const response = await fetch('http://localhost:3000');
    
    if (response.ok || response.status === 404) {
      log('✓ Server đang chạy tại http://localhost:3000', 'green');
      return true;
    }
  } catch (error) {
    log(`\n✗ Không thể kết nối đến server`, 'red');
    log(`   Lỗi: ${error.message}`, 'red');
    log('\n📋 Hướng dẫn khởi động:', 'yellow');
    log('   1. Khởi động Docker:', 'yellow');
    log('      docker-compose up -d postgres mongo', 'yellow');
    log('\n   2. Khởi động server:', 'yellow');
    log('      npm start', 'yellow');
    log('\n   3. Chạy test lại:', 'yellow');
    log('      node test-medical-facilities.js', 'yellow');
    return false;
  }
}

async function testAPICalls() {
  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║          MEDICAL FACILITIES API ENDPOINTS TEST             ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝', 'cyan');

  const testEndpoints = [
    {
      name: 'Create Medical Facility',
      method: 'POST',
      path: '/medical-facilities',
      url: BASE_URL,
      body: {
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
    },
    {
      name: 'Get All Facilities',
      method: 'GET',
      path: '/medical-facilities?skip=0&take=10',
      url: `${BASE_URL}?skip=0&take=10`,
    },
    {
      name: 'Search Facilities',
      method: 'GET',
      path: '/medical-facilities/search?keyword=Khám',
      url: `${BASE_URL}/search?keyword=Khám`,
    },
    {
      name: 'Get Statistics',
      method: 'GET',
      path: '/medical-facilities/statistics',
      url: `${BASE_URL}/statistics`,
    },
    {
      name: 'Get Facility by Code',
      method: 'GET',
      path: '/medical-facilities/code/CSYT001',
      url: `${BASE_URL}/code/CSYT001`,
    },
  ];

  let successCount = 0;
  let failCount = 0;

  for (const endpoint of testEndpoints) {
    try {
      log(`\n${endpoint.method} ${endpoint.path}`, 'blue');

      const fetchOptions = {
        method: endpoint.method,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      if (endpoint.body) {
        fetchOptions.body = JSON.stringify(endpoint.body);
      }

      const response = await fetch(endpoint.url, fetchOptions);
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        log(`✓ Status: ${response.status} ${response.statusText}`, 'green');
        if (data.id) {
          log(`  ID: ${data.id}`, 'green');
          log(`  Tên: ${data.tenCsyt}`, 'green');
        } else if (data.data) {
          log(`  Tổng số: ${data.total || data.data.length}`, 'green');
          if (data.data.length > 0) {
            log(`  Mẫu: ${data.data[0].tenCsyt || data.data[0].name}`, 'green');
          }
        } else if (data.total) {
          log(`  Tổng: ${data.total}`, 'green');
          log(`  Đang hoạt động: ${data.active}`, 'green');
        } else if (Array.isArray(data)) {
          log(`  Kết quả: ${data.length} item`, 'green');
        }
        successCount++;
      } else {
        log(`✗ Status: ${response.status}`, 'red');
        if (data.message) {
          log(`  Lỗi: ${data.message}`, 'red');
        }
        failCount++;
      }
    } catch (error) {
      log(
        `✗ Error: ${error.message}`,
        'red',
      );
      failCount++;
    }
  }

  return { successCount, failCount };
}

function printSummary(results) {
  log(
    '\n╔════════════════════════════════════════════════════════════╗',
    'cyan',
  );
  log('║                    KẾT QUẢ TEST                          ║', 'cyan');
  log(
    '╚════════════════════════════════════════════════════════════╝',
    'cyan',
  );

  log(`\n✓ Thành công: ${results.successCount}`, 'green');
  log(`✗ Thất bại: ${results.failCount}`, 'red');
  log(
    `\nTổng: ${results.successCount + results.failCount} endpoints được test`,
    'cyan',
  );
}

function printAPIDocumentation() {
  log(
    '\n╔════════════════════════════════════════════════════════════╗',
    'cyan',
  );
  log('║            MEDICAL FACILITIES API DOCUMENTATION           ║', 'cyan');
  log(
    '╚════════════════════════════════════════════════════════════╝',
    'cyan',
  );

  log('\n📌 POST /medical-facilities', 'cyan');
  log('   Tạo cơ sở y tế mới', 'blue');
  log('   Request body:', 'yellow');
  log('   {', 'yellow');
  log('     "maCsyt": "CSYT001",', 'yellow');
  log('     "tenCsyt": "Phòng Khám Đa Khoa",', 'yellow');
  log('     "diaChi": "123 Đường ...",', 'yellow');
  log('     "soDienThoai": "+84912345678",', 'yellow');
  log('     "email": "email@example.com",', 'yellow');
  log('     "website": "https://...",', 'yellow');
  log('     "isActive": true', 'yellow');
  log('   }', 'yellow');

  log('\n📌 GET /medical-facilities', 'cyan');
  log('   Lấy danh sách cơ sở y tế (có phân trang)', 'blue');
  log('   Query parameters:', 'yellow');
  log('   - skip: số bản ghi bỏ qua (mặc định 0)', 'yellow');
  log('   - take: số bản ghi lấy (mặc định 10)', 'yellow');

  log('\n📌 GET /medical-facilities/:id', 'cyan');
  log('   Lấy chi tiết cơ sở y tế theo ID', 'blue');

  log('\n📌 GET /medical-facilities/code/:maCsyt', 'cyan');
  log('   Lấy chi tiết cơ sở y tế theo mã', 'blue');

  log('\n📌 GET /medical-facilities/search', 'cyan');
  log('   Tìm kiếm cơ sở y tế', 'blue');
  log('   Query parameters:', 'yellow');
  log('   - keyword: từ khóa tìm kiếm', 'yellow');

  log('\n📌 GET /medical-facilities/statistics', 'cyan');
  log('   Lấy thống kê cơ sở y tế', 'blue');

  log('\n📌 PUT /medical-facilities/:id', 'cyan');
  log('   Cập nhật thông tin cơ sở y tế', 'blue');

  log('\n📌 PUT /medical-facilities/:id/status', 'cyan');
  log('   Cập nhật trạng thái hoạt động', 'blue');
  log('   Request body: { "isActive": true/false }', 'yellow');

  log('\n📌 DELETE /medical-facilities/:id', 'cyan');
  log('   Xóa cơ sở y tế', 'blue');
}

async function main() {
  const serverRunning = await checkServer();

  if (serverRunning) {
    const results = await testAPICalls();
    printSummary(results);
  }

  printAPIDocumentation();
}

main();
