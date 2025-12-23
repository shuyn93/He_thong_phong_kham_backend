#!/usr/bin/env node

/**
 * Docker Medical Facilities Seeder (CLI Approach)
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const os = require('os');

async function seed() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║        MEDICAL FACILITIES SEEDER (DOCKER)                 ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  try {
    // Load seed data
    const seedDataPath = path.join(
      __dirname,
      'seeds_data_complete',
      'postgresql',
      'co_so_kham_benh.json',
    );

    if (!fs.existsSync(seedDataPath)) {
      throw new Error(`File không tồn tại: ${seedDataPath}`);
    }

    const data = JSON.parse(fs.readFileSync(seedDataPath, 'utf-8'));
    console.log(`📄 Đã tải ${data.length} medical facilities từ file JSON\n`);

    // Check Docker container
    console.log('🐳 Kiểm tra Docker container...');
    const checkResult = spawnSync('docker', ['ps', '-q', '-f', 'name=clinic_postgres'], {
      encoding: 'utf-8',
    });

    if (!checkResult.stdout.trim()) {
      throw new Error('Docker container clinic_postgres không chạy!');
    }
    console.log('✅ Container clinic_postgres đang chạy\n');

    // Clear existing data
    console.log('🗑️  Xóa dữ liệu cũ...');
    spawnSync('docker', [
      'exec',
      'clinic_postgres',
      'psql',
      '-U',
      'postgres',
      '-d',
      'clinic_db',
      '-c',
      'TRUNCATE TABLE co_so_kham_benh',
    ]);
    console.log('✅ Đã xóa dữ liệu cũ\n');

    // Create SQL file
    console.log('📝 Tạo SQL script...');
    let sqlStatements = [];

    for (let i = 0; i < data.length; i++) {
      const f = data[i];
      const sql = `INSERT INTO co_so_kham_benh (maCsyt, tenCsyt, diaChi, soDienThoai, email, website, hotline, giamDoc, truongPhong, moTa, loaiHinh, isActive, createdAt, updatedAt) VALUES ('${(f.maCsyt || '').replace(/'/g, "''")}', '${(f.tenCsyt || '').replace(/'/g, "''")}', '${(f.diaChi || '').replace(/'/g, "''")}', '${(f.soDienThoai || '').replace(/'/g, "''")}', '${(f.email || '').replace(/'/g, "''")}', '${(f.website || '').replace(/'/g, "''")}', '${(f.hotline || '').replace(/'/g, "''")}', '${(f.giamDoc || '').replace(/'/g, "''")}', '${(f.truongPhong || '').replace(/'/g, "''")}', '${(f.moTa || '').replace(/'/g, "''")}', '${(f.loaiHinh || 'Phòng khám').replace(/'/g, "''")}', true, NOW(), NOW());`;
      sqlStatements.push(sql);
    }

    const sqlFile = path.join(os.tmpdir(), 'seed-facilities.sql');
    fs.writeFileSync(sqlFile, sqlStatements.join('\n'));
    console.log(`✅ Tạo SQL script: ${sqlFile}\n`);

    // Execute SQL
    console.log('📝 Đang thêm dữ liệu...');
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
      ],
      {
        input: fs.readFileSync(sqlFile, 'utf-8'),
        encoding: 'utf-8',
      },
    );

    if (result.error) {
      console.error('❌ Lỗi khi thực thi SQL:', result.error.message);
    }

    console.log(`✅ Đã thêm ${data.length} medical facilities\n`);

    // Verify
    console.log('📊 Kiểm tra dữ liệu...');
    const verifyResult = spawnSync('docker', [
      'exec',
      'clinic_postgres',
      'psql',
      '-U',
      'postgres',
      '-d',
      'clinic_db',
      '-c',
      'SELECT COUNT(*) FROM co_so_kham_benh',
    ]);

    console.log('✅ Seed data hoàn thành!\n');

    // Cleanup
    fs.unlinkSync(sqlFile);
  } catch (err) {
    console.error('❌ Lỗi:', err.message);
    process.exit(1);
  }
}

seed().catch((err) => {
  console.error('❌ Lỗi:', err);
  process.exit(1);
});
