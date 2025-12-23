#!/usr/bin/env node

/**
 * Comprehensive Seed Data Loader
 * Load all seed data từ seeds_data_complete/postgresql vào database
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const os = require('os');

// Mapping giữa JSON file names và database table names
const tableMapping = {
  'co_so_kham_benh.json': {
    table: 'co_so_kham_benh',
    fieldMapping: {
      code: 'maCsyt',
      name: 'tenCsyt',
      address: 'diaChi',
      phone: 'soDienThoai',
      email: 'email',
      website: 'website',
      hotline: 'hotline',
      director: 'giamDoc',
      head: 'truongPhong',
      description: 'moTa',
      type: 'loaiHinh',
      status: 'isActive', // need to convert ACTIVE -> true
    },
  },
  'bac_si.json': {
    table: 'doctors',
    fieldMapping: {
      id: 'id',
      fullName: 'fullName',
      specialization: 'specialization',
      licenseNumber: 'licenseNumber',
      phone: 'phone',
      email: 'email',
    },
  },
  'ho_so_benh_nhan.json': {
    table: 'patients',
    fieldMapping: {
      id: 'id',
      fullName: 'fullName',
      phone: 'phone',
      email: 'email',
      address: 'address',
      dateOfBirth: 'dateOfBirth',
      gender: 'gender',
      healthInsuranceNumber: 'healthInsuranceNumber',
    },
  },
  'don_thuoc.json': {
    table: 'invoices',
    fieldMapping: {
      id: 'id',
      invoiceNumber: 'invoice_number',
      amount: 'amount',
      status: 'status',
    },
  },
  'chuyen_khoa.json': {
    table: 'departments',
    fieldMapping: {
      id: 'id',
      name: 'name',
      description: 'description',
    },
  },
};

async function seed() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║     COMPREHENSIVE SEED DATA LOADER v1.0                   ║');
  console.log('║     Loading from seeds_data_complete/postgresql            ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  try {
    const seedDir = path.join(__dirname, 'seeds_data_complete', 'postgresql');

    // Check Docker container
    console.log('🐳 Kiểm tra Docker container...');
    const checkResult = spawnSync('docker', ['ps', '-q', '-f', 'name=clinic_postgres'], {
      encoding: 'utf-8',
    });

    if (!checkResult.stdout.trim()) {
      throw new Error('Docker container clinic_postgres không chạy!');
    }
    console.log('✅ Container clinic_postgres đang chạy\n');

    // Load co_so_kham_benh first (primary data)
    console.log('📚 BẮT ĐẦU NẠP DỮ LIỆU...\n');

    let totalLoaded = 0;

    // Load co_so_kham_benh
    const coSoKhamBenhPath = path.join(seedDir, 'co_so_kham_benh.json');
    if (fs.existsSync(coSoKhamBenhPath)) {
      const count = await loadTableData(coSoKhamBenhPath, 'co_so_kham_benh', 'Medical Facilities');
      totalLoaded += count;
    }

    // Load bac_si (doctors)
    const bacSiPath = path.join(seedDir, 'bac_si.json');
    if (fs.existsSync(bacSiPath)) {
      const count = await loadTableData(bacSiPath, 'doctors', 'Doctors', {
        id: 'id',
        fullName: 'fullName',
        specialization: 'specialization',
        licenseNumber: 'licenseNumber',
        phone: 'phone',
        email: 'email',
      });
      totalLoaded += count;
    }

    // Load ho_so_benh_nhan (patients)
    const hoSoBenhNhanPath = path.join(seedDir, 'ho_so_benh_nhan.json');
    if (fs.existsSync(hoSoBenhNhanPath)) {
      const count = await loadTableData(hoSoBenhNhanPath, 'patients', 'Patients', {
        id: 'id',
        fullName: 'fullName',
        phone: 'phone',
        email: 'email',
        address: 'address',
        dateOfBirth: 'dateOfBirth',
        gender: 'gender',
      });
      totalLoaded += count;
    }

    // Load chuyen_khoa (departments)
    const chuyenKhoaPath = path.join(seedDir, 'chuyen_khoa.json');
    if (fs.existsSync(chuyenKhoaPath)) {
      const count = await loadTableData(chuyenKhoaPath, 'departments', 'Departments', {
        id: 'id',
        name: 'name',
        description: 'description',
      });
      totalLoaded += count;
    }

    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log(`║✅ Đã nạp thành công ${totalLoaded} records                                    ║`);
    console.log('╚════════════════════════════════════════════════════════════╝\n');

  } catch (err) {
    console.error('❌ Lỗi:', err.message);
    process.exit(1);
  }
}

async function loadTableData(filePath, tableName, displayName, fieldMapping) {
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    console.log(`📄 ${displayName}: ${data.length} records`);

    if (!Array.isArray(data) || data.length === 0) {
      console.log(`⚠️  Không có dữ liệu để nạp\n`);
      return 0;
    }

    // Build SQL statements
    const sqlStatements = [];
    let fields = [];
    let placeholders = [];

    // Detect fields from first record
    if (fieldMapping) {
      fields = Object.values(fieldMapping);
    } else {
      fields = Object.keys(data[0]).filter(k => k !== 'id' && k !== 'createdAt' && k !== 'updatedAt');
    }

    for (let i = 0; i < data.length; i++) {
      const record = data[i];
      const values = [];

      if (fieldMapping) {
        for (const [jsonField, dbField] of Object.entries(fieldMapping)) {
          let value = record[jsonField];

          // Handle special cases
          if (dbField === 'isActive' && value !== undefined) {
            value = value === 'ACTIVE' || value === true ? 'true' : 'false';
            values.push(value);
          } else if (value === undefined || value === null) {
            values.push('NULL');
          } else if (typeof value === 'string') {
            values.push(`'${value.replace(/'/g, "''")}'`);
          } else if (typeof value === 'boolean') {
            values.push(value ? 'true' : 'false');
          } else if (typeof value === 'number') {
            values.push(value);
          } else {
            values.push(`'${String(value).replace(/'/g, "''")}'`);
          }
        }
      } else {
        for (const field of fields) {
          let value = record[field];
          if (value === undefined || value === null) {
            values.push('NULL');
          } else if (typeof value === 'string') {
            values.push(`'${value.replace(/'/g, "''")}'`);
          } else if (typeof value === 'boolean') {
            values.push(value ? 'true' : 'false');
          } else if (typeof value === 'number') {
            values.push(value);
          } else {
            values.push(`'${String(value).replace(/'/g, "''")}'`);
          }
        }
      }

      const sql = `INSERT INTO ${tableName} (${fields.join(', ')}, createdAt, updatedAt) VALUES (${values.join(', ')}, NOW(), NOW());`;
      sqlStatements.push(sql);
    }

    // Save to temp file
    const sqlFile = path.join(os.tmpdir(), `seed-${tableName}.sql`);
    fs.writeFileSync(sqlFile, sqlStatements.join('\n'));

    // Execute SQL
    const result = spawnSync(
      'docker',
      [
        'exec',
        '-i',
        'clinic_postgres',
        'psql',
        '-U',
        'postgres',
        '-d',
        'clinic_db',
        '-q',
      ],
      {
        input: fs.readFileSync(sqlFile, 'utf-8'),
        encoding: 'utf-8',
      },
    );

    if (result.stderr && !result.stderr.includes('INSERT')) {
      console.warn(`⚠️  Warning: ${result.stderr.substring(0, 100)}`);
    }

    // Verify
    const countResult = spawnSync('docker', [
      'exec',
      'clinic_postgres',
      'psql',
      '-U',
      'postgres',
      '-d',
      'clinic_db',
      '-t',
      '-c',
      `SELECT COUNT(*) FROM ${tableName}`,
    ]);

    const count = parseInt(countResult.stdout?.toString().trim() || '0');
    console.log(`✅ Đã nạp ${count} records vào bảng ${tableName}\n`);

    // Cleanup
    fs.unlinkSync(sqlFile);
    return count;
  } catch (err) {
    console.error(`❌ Lỗi khi nạp ${displayName}:`, err.message);
    return 0;
  }
}

seed().catch((err) => {
  console.error('❌ Lỗi:', err);
  process.exit(1);
});
