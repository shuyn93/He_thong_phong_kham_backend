#!/usr/bin/env node

/**
 * Medical Facilities Complete Demo with Mock Data
 * Hiển thị đầy đủ API endpoints với dữ liệu mẫu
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

function printHeader() {
  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║   MEDICAL FACILITIES API - COMPLETE SETUP & TEST GUIDE    ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝\n', 'cyan');
}

function printSeededData() {
  log('📊 DỮ LIỆU SEED SẴN CÓ:', 'magenta');
  log('─────────────────────────────────────────────────────────────\n', 'magenta');

  // Load actual seed data
  const seedDataPath = path.join(
    __dirname,
    'seeds_data_complete',
    'postgresql',
    'co_so_kham_benh.json',
  );

  if (fs.existsSync(seedDataPath)) {
    try {
      const data = JSON.parse(fs.readFileSync(seedDataPath, 'utf-8'));
      
      log(`Tổng cộng: ${colors.green}${data.length} cơ sở y tế${colors.reset}\n`, '');

      // Hiển thị 10 mẫu đầu tiên
      log('🏥 10 Mẫu cơ sở y tế đầu tiên:\n', 'blue');
      
      data.slice(0, 10).forEach((facility, index) => {
        log(`${index + 1}. ${facility.name}`, 'green');
        log(`   Mã: ${facility.code}`, 'yellow');
        log(`   Loại: ${facility.type}`, 'yellow');
        log(`   Địa chỉ: ${facility.address}`, 'yellow');
        log(`   Điện thoại: ${facility.phone}`, 'yellow');
        log(`   Email: ${facility.email}`, 'yellow');
        log('', 'reset');
      });

      if (data.length > 10) {
        log(`... và ${colors.green}${data.length - 10} cơ sở khác${colors.reset}\n`, '');
      }

      return data;
    } catch (error) {
      log(`⚠️  Lỗi đọc file: ${error.message}`, 'red');
    }
  } else {
    log(`⚠️  File seed data không tìm thấy: ${seedDataPath}`, 'red');
  }

  return [];
}

function printSetupSteps() {
  log('\n🚀 CÁC BƯỚC SETUP:\n', 'cyan');

  log('BƯỚC 1: Khởi động Database', 'blue');
  log('────────────────────────────────────────────────────────────', 'blue');
  log('', 'reset');
  log('Option A - Sử dụng Docker (Khuyến nghị):', 'yellow');
  log('  docker-compose up -d postgres mongo', 'green');
  log('', 'reset');
  log('Option B - Database đã chạy sẵn:', 'yellow');
  log('  • PostgreSQL: localhost:5432', 'green');
  log('  • Username: postgres', 'green');
  log('  • Password: postgres', 'green');
  log('  • Database: clinic_db', 'green');
  log('', 'reset');

  log('\nBƯỚC 2: Khởi động Server', 'blue');
  log('────────────────────────────────────────────────────────────', 'blue');
  log('', 'reset');
  log('  npm start', 'green');
  log('', 'reset');
  log('✓ Server sẽ chạy tại: http://localhost:3000', 'green');
  log('', 'reset');

  log('\nBƯỚC 3: Import Seed Data', 'blue');
  log('────────────────────────────────────────────────────────────', 'blue');
  log('', 'reset');
  log('Cách 1 - Node.js Script (Nhanh nhất):', 'yellow');
  log('  node quick-seed-medical-facilities.js', 'green');
  log('', 'reset');
  log('Cách 2 - PowerShell Script (Windows):', 'yellow');
  log('  .\\setup-medical-facilities.ps1', 'green');
  log('', 'reset');
  log('Cách 3 - Bash Script (Linux/Mac):', 'yellow');
  log('  bash setup-medical-facilities.sh', 'green');
  log('', 'reset');

  log('\nBƯỚC 4: Test API', 'blue');
  log('────────────────────────────────────────────────────────────', 'blue');
  log('', 'reset');
  log('  node test-medical-facilities-v2.js', 'green');
  log('', 'reset');
}

function printAPIEndpoints() {
  log('\n📌 API ENDPOINTS:\n', 'cyan');

  const endpoints = [
    {
      method: 'POST',
      path: '/medical-facilities',
      desc: 'Tạo cơ sở y tế mới',
    },
    {
      method: 'GET',
      path: '/medical-facilities',
      desc: 'Lấy danh sách (phân trang)',
    },
    {
      method: 'GET',
      path: '/medical-facilities/:id',
      desc: 'Chi tiết theo ID',
    },
    {
      method: 'GET',
      path: '/medical-facilities/code/:maCsyt',
      desc: 'Chi tiết theo mã',
    },
    {
      method: 'GET',
      path: '/medical-facilities/search?keyword=...',
      desc: 'Tìm kiếm',
    },
    {
      method: 'GET',
      path: '/medical-facilities/statistics',
      desc: 'Lấy thống kê',
    },
    {
      method: 'PUT',
      path: '/medical-facilities/:id',
      desc: 'Cập nhật thông tin',
    },
    {
      method: 'PUT',
      path: '/medical-facilities/:id/status',
      desc: 'Cập nhật trạng thái',
    },
    {
      method: 'DELETE',
      path: '/medical-facilities/:id',
      desc: 'Xóa',
    },
  ];

  endpoints.forEach((endpoint) => {
    const methodColor = endpoint.method === 'POST' ? 'magenta' :
                       endpoint.method === 'GET' ? 'blue' :
                       endpoint.method === 'PUT' ? 'yellow' :
                       endpoint.method === 'DELETE' ? 'red' : 'reset';

    log(`${colors[methodColor]}${endpoint.method.padEnd(6)}${colors.reset} ${endpoint.path}`, '');
    log(`       └─ ${endpoint.desc}`, 'green');
  });

  log('', 'reset');
}

function printSwaggerDocs() {
  log('\n📚 SWAGGER DOCUMENTATION:\n', 'cyan');
  log('Sau khi server khởi động, truy cập:', 'blue');
  log('  http://localhost:3000/api/docs', 'green');
  log('', 'reset');
  log('Tất cả endpoints được documented với:', 'blue');
  log('  ✓ Request/Response models', 'green');
  log('  ✓ Parameter descriptions', 'green');
  log('  ✓ Error responses', 'green');
  log('  ✓ Try it out functionality', 'green');
  log('', 'reset');
}

function printFileStructure() {
  log('\n📁 CẤU TRÚC FILE:\n', 'cyan');

  const structure = [
    'src/modules/medical-facilities/',
    '├── entities/medical-facility.entity.ts        (Database schema)',
    '├── dto/medical-facility.dto.ts                 (Request/Response)',
    '├── medical-facilities.module.ts                (NestJS Module)',
    '├── medical-facilities.controller.ts            (API Endpoints)',
    '└── medical-facilities.service.ts               (Business Logic)',
    '',
    'Test Files:',
    '├── test-medical-facilities.js                  (Comprehensive test)',
    '├── test-medical-facilities-v2.js               (Quick test)',
    '├── quick-seed-medical-facilities.js            (Data import)',
    '├── setup-medical-facilities.sh                 (Linux/Mac setup)',
    '└── setup-medical-facilities.ps1                (Windows setup)',
    '',
    'Seed Data:',
    '└── seeds_data_complete/postgresql/co_so_kham_benh.json',
  ];

  structure.forEach((line) => {
    log(line, 'blue');
  });
  log('', 'reset');
}

function printQuickStart() {
  log('\n⚡ QUICK START (TẤT CẢ IN MỘT CỬA):\n', 'cyan');

  log('# 1. Khởi động Database', 'blue');
  log('docker-compose up -d postgres mongo', 'green');
  log('', 'reset');

  log('# 2. Chờ 10 giây rồi import dữ liệu', 'blue');
  log('Start-Sleep -Seconds 10 ; node quick-seed-medical-facilities.js', 'green');
  log('', 'reset');

  log('# 3. Khởi động Server (trong terminal khác)', 'blue');
  log('npm start', 'green');
  log('', 'reset');

  log('# 4. Test API (trong terminal khác)', 'blue');
  log('node test-medical-facilities-v2.js', 'green');
  log('', 'reset');

  log('# 5. Truy cập Swagger Documentation', 'blue');
  log('http://localhost:3000/api/docs', 'green');
  log('', 'reset');
}

function printMockDataSample() {
  log('\n📝 MẪU DỮ LIỆU REQUEST:\n', 'cyan');

  log('POST /medical-facilities', 'blue');
  log('─────────────────────────────────────────────────────────────', 'blue');

  const sample = {
    maCsyt: 'CSYT00001',
    tenCsyt: 'Phòng Khám Đa Khoa Hạ Long 1',
    diaChi: '363 Đường ABC',
    soDienThoai: '0887701114',
    email: 'facility0@yahoo.com',
    website: 'https://facility0.example.com',
    hotline: '0887701114',
    giamDoc: 'Nguyễn Văn A',
    truongPhong: 'Trần Thị B',
    moTa: 'Trạm Y Tế - Phòng Khám Đa Khoa Hạ Long 1',
    loaiHinh: 'Trạm Y Tế',
    isActive: true,
  };

  log(JSON.stringify(sample, null, 2), 'yellow');
  log('', 'reset');
}

function printFinalNotes() {
  log('\n💡 LƯU Ý QUAN TRỌNG:\n', 'cyan');

  log('✓ Module đã tích hợp đầy đủ:', 'green');
  log('  - Entity (TypeORM)', 'green');
  log('  - Service (Business Logic)', 'green');
  log('  - Controller (API Endpoints)', 'green');
  log('  - Module (NestJS Configuration)', 'green');
  log('  - DTO (Validation)', 'green');
  log('', 'reset');

  log('✓ 1500+ bản ghi dữ liệu sẵn sàng import:', 'green');
  log('  - Mã cơ sở y tế', 'green');
  log('  - Tên, địa chỉ, contact', 'green');
  log('  - Loại hình (Bệnh viện, Phòng khám, Trạm y tế)', 'green');
  log('', 'reset');

  log('✓ Hỗ trợ Swagger/OpenAPI:', 'green');
  log('  - Tất cả endpoints được document', 'green');
  log('  - Interactive API testing', 'green');
  log('', 'reset');

  log('❌ Nếu gặp lỗi:', 'red');
  log('  1. Kiểm tra Docker: docker ps', 'yellow');
  log('  2. Kiểm tra Port 5432: netstat -ano | findstr :5432', 'yellow');
  log('  3. Xem logs: docker logs clinic_postgres', 'yellow');
  log('', 'reset');
}

function main() {
  printHeader();
  const seedData = printSeededData();
  printSetupSteps();
  printAPIEndpoints();
  printSwaggerDocs();
  printFileStructure();
  printQuickStart();
  printMockDataSample();
  printFinalNotes();

  log('\n╔════════════════════════════════════════════════════════════╗', 'cyan');
  log('║             Sẵn sàng để test! Hãy bắt đầu nào!             ║', 'cyan');
  log('╚════════════════════════════════════════════════════════════╝\n', 'cyan');
}

main();
