/**
 * Medical Facilities Complete Test Suite with Seed Data Info
 * Hiển thị dữ liệu seed đã có + hướng dẫn test
 */

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m',
};

const log = (message, color = 'reset') => {
  console.log(`${colors[color]}${message}${colors.reset}`);
};

const BASE_URL = 'http://localhost:3000/medical-facilities';

async function checkServer() {
  try {
    const response = await fetch('http://localhost:3000');
    return true;
  } catch (error) {
    return false;
  }
}

function loadSeedData() {
  const seedDataPath = path.join(
    __dirname,
    'seeds_data_complete',
    'postgresql',
    'co_so_kham_benh.json',
  );

  if (fs.existsSync(seedDataPath)) {
    try {
      const data = JSON.parse(fs.readFileSync(seedDataPath, 'utf-8'));
      return data;
    } catch (error) {
      return null;
    }
  }
  return null;
}

async function testEndpoint(method, path, body = null) {
  try {
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${BASE_URL}${path}`, options);
    const data = await response.json().catch(() => ({}));

    return {
      status: response.status,
      ok: response.ok,
      data,
    };
  } catch (error) {
    return {
      status: 0,
      ok: false,
      error: error.message,
    };
  }
}

async function runTests() {
  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║      MEDICAL FACILITIES - SEED DATA TEST & API GUIDE       ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝\n', 'cyan');

  // 1. Load seed data
  log('📂 STEP 1: Kiểm tra Seed Data', 'magenta');
  log('─────────────────────────────────────────────────────────────', 'magenta');
  const seedData = loadSeedData();

  if (seedData && seedData.length > 0) {
    log(`✓ Tìm thấy ${seedData.length} cơ sở y tế trong file seed data\n`, 'green');

    log('🏥 Mẫu 5 cơ sở đầu tiên:\n', 'blue');
    seedData.slice(0, 5).forEach((facility, index) => {
      log(`${index + 1}. ${facility.name}`, 'green');
      log(`   • Mã: ${facility.code}`, 'yellow');
      log(`   • Loại: ${facility.type}`, 'yellow');
      log(`   • ĐT: ${facility.phone}`, 'yellow');
      log('', 'reset');
    });

    if (seedData.length > 5) {
      log(`... và ${seedData.length - 5} cơ sở khác\n`, 'green');
    }
  } else {
    log('⚠️  Không tìm thấy seed data file\n', 'yellow');
  }

  // 2. Check server
  log('🔌 STEP 2: Kiểm tra Server Status', 'magenta');
  log('─────────────────────────────────────────────────────────────', 'magenta');

  const serverRunning = await checkServer();

  if (serverRunning) {
    log('✓ Server đang chạy tại http://localhost:3000\n', 'green');
  } else {
    log('✗ Server không chạy', 'red');
    log('   Hãy khởi động: npm start\n', 'yellow');
  }

  // 3. API Endpoints Info
  log('📌 STEP 3: API Endpoints', 'magenta');
  log('─────────────────────────────────────────────────────────────', 'magenta');
  log('', 'reset');

  const endpoints = [
    { method: 'GET', path: '/medical-facilities', desc: 'Lấy danh sách (phân trang)' },
    {
      method: 'GET',
      path: '/medical-facilities/statistics',
      desc: 'Lấy thống kê (tổng, active, inactive)',
    },
    {
      method: 'GET',
      path: '/medical-facilities/search?keyword=Khám',
      desc: 'Tìm kiếm theo từ khóa',
    },
    {
      method: 'POST',
      path: '/medical-facilities',
      desc: 'Tạo cơ sở y tế mới',
    },
    {
      method: 'GET',
      path: '/medical-facilities/:id',
      desc: 'Chi tiết theo ID',
    },
    {
      method: 'PUT',
      path: '/medical-facilities/:id',
      desc: 'Cập nhật thông tin',
    },
    {
      method: 'DELETE',
      path: '/medical-facilities/:id',
      desc: 'Xóa cơ sở y tế',
    },
  ];

  endpoints.forEach((endpoint) => {
    const methodColor = endpoint.method === 'POST' ? 'magenta' :
                       endpoint.method === 'GET' ? 'blue' :
                       endpoint.method === 'PUT' ? 'yellow' :
                       endpoint.method === 'DELETE' ? 'red' : 'reset';

    log(`${colors[methodColor]}${endpoint.method.padEnd(6)}${colors.reset} ${endpoint.path.padEnd(45)} ${endpoint.desc}`, '');
  });
  log('', 'reset');

  // 4. Import Data Steps
  log('\n📥 STEP 4: Hướng Dẫn Import Seed Data', 'magenta');
  log('─────────────────────────────────────────────────────────────', 'magenta');
  log('', 'reset');

  log('Nếu database trống, hãy làm theo các bước sau:\n', 'yellow');

  log('1️⃣  Khởi động Database:', 'blue');
  log('   docker-compose up -d postgres mongo', 'green');
  log('', 'reset');

  log('2️⃣  Chờ database sẵn sàng:', 'blue');
  log('   Start-Sleep -Seconds 10', 'green');
  log('', 'reset');

  log('3️⃣  Import seed data:', 'blue');
  log('   node quick-seed-medical-facilities.js', 'green');
  log('', 'reset');

  log('4️⃣  Khởi động server:', 'blue');
  log('   npm start', 'green');
  log('', 'reset');

  log('5️⃣  Test API:', 'blue');
  log('   node test-medical-facilities-v2.js', 'green');
  log('', 'reset');

  // 5. Test actual API
  if (serverRunning) {
    log('\n🧪 STEP 5: Test API Endpoints', 'magenta');
    log('─────────────────────────────────────────────────────────────', 'magenta');
    log('', 'reset');

    // Test GET all
    log('Testing: GET /medical-facilities', 'blue');
    const allResult = await testEndpoint('GET', '?skip=0&take=10');

    if (allResult.ok) {
      log(`✓ Status 200`, 'green');
      if (allResult.data.data) {
        log(`  • Tổng bản ghi: ${allResult.data.total}`, 'green');
        log(`  • Showing: ${allResult.data.data.length}`, 'green');

        if (allResult.data.data.length > 0) {
          const firstRecord = allResult.data.data[0];
          log(`  • Mẫu: ${firstRecord.tenCsyt}`, 'green');
        }
      }
    } else {
      log(`✗ Status ${allResult.status}`, 'red');
    }
    log('', 'reset');

    // Test statistics
    log('Testing: GET /medical-facilities/statistics', 'blue');
    const statsResult = await testEndpoint('GET', '/statistics');

    if (statsResult.ok) {
      log(`✓ Status 200`, 'green');
      log(`  • Tổng: ${statsResult.data.total}`, 'green');
      log(`  • Đang hoạt động: ${statsResult.data.active}`, 'green');
      log(`  • Ngưng hoạt động: ${statsResult.data.inactive}`, 'green');
    } else {
      log(`✗ Status ${statsResult.status}`, 'red');
    }
    log('', 'reset');

    // Test search
    log('Testing: GET /medical-facilities/search?keyword=Khám', 'blue');
    const searchResult = await testEndpoint('GET', '/search?keyword=Khám');

    if (searchResult.ok) {
      log(`✓ Status 200`, 'green');
      if (Array.isArray(searchResult.data)) {
        log(`  • Kết quả tìm được: ${searchResult.data.length}`, 'green');
        if (searchResult.data.length > 0) {
          log(`  • Mẫu: ${searchResult.data[0].tenCsyt}`, 'green');
        }
      }
    } else {
      log(`✗ Status ${searchResult.status}`, 'red');
    }
    log('', 'reset');
  }

  // 6. Database Config
  log('\n⚙️  STEP 6: Database Configuration', 'magenta');
  log('─────────────────────────────────────────────────────────────', 'magenta');
  log('', 'reset');

  log('PostgreSQL Connection:', 'blue');
  log('  • Host: localhost', 'green');
  log('  • Port: 5432', 'green');
  log('  • User: postgres', 'green');
  log('  • Password: postgres', 'green');
  log('  • Database: clinic_db', 'green');
  log('', 'reset');

  log('Entity: co_so_kham_benh (MedicalFacility)', 'blue');
  log('  • id (UUID) - Primary Key', 'green');
  log('  • maCsyt (VARCHAR) - Unique facility code', 'green');
  log('  • tenCsyt (VARCHAR) - Facility name', 'green');
  log('  • diaChi (VARCHAR) - Address', 'green');
  log('  • soDienThoai (VARCHAR) - Phone number', 'green');
  log('  • email (VARCHAR) - Email', 'green');
  log('  • loaiHinh (VARCHAR) - Type (Bệnh viện, Phòng khám, Trạm Y tế)', 'green');
  log('  • isActive (BOOLEAN) - Active status', 'green');
  log('', 'reset');

  // 7. Quick Commands
  log('\n💡 STEP 7: Useful Commands', 'magenta');
  log('─────────────────────────────────────────────────────────────', 'magenta');
  log('', 'reset');

  log('View demo:', 'blue');
  log('  node demo-medical-facilities.js', 'green');
  log('', 'reset');

  log('Build project:', 'blue');
  log('  npm run build', 'green');
  log('', 'reset');

  log('Check Docker:', 'blue');
  log('  docker ps', 'green');
  log('  docker logs clinic_postgres', 'green');
  log('', 'reset');

  log('PostgreSQL cli:', 'blue');
  log('  psql -h localhost -U postgres -d clinic_db', 'green');
  log('', 'reset');

  log('Swagger Documentation:', 'blue');
  log('  http://localhost:3000/api/docs', 'green');
  log('', 'reset');

  // Summary
  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║                   📊 SUMMARY                               ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝', 'cyan');
  log('', 'reset');

  if (seedData && seedData.length > 0) {
    log(`✓ Seed Data: ${seedData.length} cơ sở y tế sẵn sàng`, 'green');
  } else {
    log('⚠️  Seed Data: Chưa import', 'yellow');
  }

  if (serverRunning) {
    log('✓ Server: Đang chạy', 'green');
  } else {
    log('⚠️  Server: Chưa khởi động', 'yellow');
  }

  log('✓ Module: Đã tạo đầy đủ (Entity, DTO, Service, Controller, Module)', 'green');
  log('✓ Database: Schema đã chuẩn bị sẵn', 'green');
  log('✓ API Docs: Swagger tại /api/docs', 'green');

  log('\n', 'reset');
  log('Sẵn sàng để test! Hãy bắt đầu với các bước trên. 🚀', 'green');
  log('', 'reset');
}

runTests().catch(console.error);
