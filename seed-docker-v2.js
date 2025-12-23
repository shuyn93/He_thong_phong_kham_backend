#!/usr/bin/env node

/**
 * Medical Facilities Seeder with Proper Mapping
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const os = require('os');

async function seed() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║        MEDICAL FACILITIES SEEDER v2 (with Mapping)        ║');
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

    // Create SQL file with proper mapping
    console.log('📝 Tạo SQL script với mapping dữ liệu...');
    let sqlStatements = [];

    for (let i = 0; i < data.length; i++) {
      const f = data[i];
      // Map JSON fields to database columns
      const maCsyt = (f.code || `CSYT${String(i).padStart(5, '0')}`).replace(/'/g, "''");
      const tenCsyt = (f.name || 'Unknown Facility').replace(/'/g, "''");
      const diaChi = (f.address || '').replace(/'/g, "''");
      const soDienThoai = (f.phone || '').replace(/'/g, "''");
      const email = (f.email || '').replace(/'/g, "''");
      const website = (f.website || '').replace(/'/g, "''");
      const hotline = (f.hotline || '').replace(/'/g, "''");
      const giamDoc = (f.director || '').replace(/'/g, "''");
      const truongPhong = (f.head || '').replace(/'/g, "''");
      const moTa = (f.description || '').replace(/'/g, "''");
      const loaiHinh = (f.type || 'Phòng khám').replace(/'/g, "''");
      const isActive = f.status === 'ACTIVE' ? 'true' : 'false';

      const sql = `INSERT INTO co_so_kham_benh (maCsyt, tenCsyt, diaChi, soDienThoai, email, website, hotline, giamDoc, truongPhong, moTa, loaiHinh, isActive, createdAt, updatedAt) VALUES ('${maCsyt}', '${tenCsyt}', '${diaChi}', '${soDienThoai}', '${email}', '${website}', '${hotline}', '${giamDoc}', '${truongPhong}', '${moTa}', '${loaiHinh}', ${isActive}, NOW(), NOW()) ON CONFLICT (maCsyt) DO NOTHING;`;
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
      '-t',
      '-c',
      'SELECT COUNT(*) FROM co_so_kham_benh',
    ]);

    const count = verifyResult.stdout?.trim() || '0';
    console.log(`✅ Tổng số medical facilities trong database: ${count}\n`);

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
