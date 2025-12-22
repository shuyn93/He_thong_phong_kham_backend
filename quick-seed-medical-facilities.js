#!/usr/bin/env node

/**
 * Quick Medical Facilities Seeder
 * Không cần TypeORM, trực tiếp import vào database PostgreSQL
 */

const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

const args = process.argv.slice(2);
const seedDataPath = path.join(
  __dirname,
  'seeds_data_complete',
  'postgresql',
  'co_so_kham_benh.json',
);

async function seed() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║        MEDICAL FACILITIES QUICK SEEDER                     ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  // PostgreSQL connection
  const client = new Client({
    user: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'clinic_db',
  });

  try {
    console.log('🔌 Kết nối đến PostgreSQL...');
    await client.connect();
    console.log('✓ Kết nối thành công\n');

    // Kiểm tra file seed data
    console.log('📂 Tìm kiếm file seed data...');
    if (!fs.existsSync(seedDataPath)) {
      console.error(`\n❌ File không tìm thấy: ${seedDataPath}\n`);
      process.exit(1);
    }
    console.log(`✓ Tìm thấy file: ${seedDataPath}\n`);

    // Đọc seed data
    console.log('📖 Đọc dữ liệu...');
    const rawData = fs.readFileSync(seedDataPath, 'utf-8');
    const facilities = JSON.parse(rawData);
    console.log(`✓ Đọc ${facilities.length} cơ sở y tế\n`);

    // Kiểm tra bảng
    console.log('🗄️  Kiểm tra bảng co_so_kham_benh...');
    const tableCheckResult = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'co_so_kham_benh'
      )
    `);

    if (!tableCheckResult.rows[0].exists) {
      console.log('⚠️  Bảng chưa tồn tại, tạo bảng...');
      await client.query(`
        CREATE TABLE IF NOT EXISTS co_so_kham_benh (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          "maCsyt" VARCHAR NOT NULL UNIQUE,
          "tenCsyt" VARCHAR NOT NULL,
          "diaChi" VARCHAR,
          "soDienThoai" VARCHAR,
          email VARCHAR,
          website VARCHAR,
          hotline VARCHAR,
          "giamDoc" VARCHAR,
          "truongPhong" VARCHAR,
          "moTa" TEXT,
          "loaiHinh" VARCHAR,
          "isActive" BOOLEAN DEFAULT true,
          "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        
        CREATE INDEX idx_ma_csyt ON co_so_kham_benh("maCsyt");
        CREATE INDEX idx_ten_csyt ON co_so_kham_benh("tenCsyt");
      `);
      console.log('✓ Bảng được tạo thành công\n');
    } else {
      console.log('✓ Bảng đã tồn tại\n');
    }

    // Kiểm tra số lượng bản ghi hiện tại
    const countResult = await client.query(
      'SELECT COUNT(*) FROM co_so_kham_benh'
    );
    const existingCount = parseInt(countResult.rows[0].count);
    console.log(`📊 Hiện tại database có ${existingCount} bản ghi\n`);

    if (existingCount > 0) {
      if (args.includes('--force')) {
        console.log('⚠️  Chế độ --force, xóa dữ liệu cũ...');
        await client.query('DELETE FROM co_so_kham_benh');
        console.log('✓ Dữ liệu cũ đã xóa\n');
      } else {
        console.log('⚠️  Database đã có dữ liệu!');
        console.log('   Dùng: node quick-seed-medical-facilities.js --force\n');
        await client.end();
        process.exit(0);
      }
    }

    // Import dữ liệu
    console.log('🌱 Bắt đầu import dữ liệu...\n');

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < facilities.length; i++) {
      try {
        const facility = facilities[i];

        // Transform dữ liệu từ format cũ
        const insertQuery = `
          INSERT INTO co_so_kham_benh (
            "maCsyt", "tenCsyt", "diaChi", "soDienThoai", 
            email, hotline, "giamDoc", "truongPhong", "moTa", 
            "loaiHinh", "isActive"
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
          ON CONFLICT ("maCsyt") DO NOTHING
        `;

        const values = [
          facility.code || `CSYT${facility.id.toString().padStart(5, '0')}`,
          facility.name,
          facility.address,
          facility.phone,
          facility.email,
          facility.phone,
          'Tba',
          'Tba',
          `${facility.type} - ${facility.name}`,
          facility.type,
          facility.status === 'ACTIVE',
        ];

        const result = await client.query(insertQuery, values);

        if (result.rowCount > 0) {
          successCount++;
        }

        // Log progress
        if ((i + 1) % 100 === 0) {
          console.log(`  ⏳ Đã xử lý ${i + 1}/${facilities.length}`);
        }
      } catch (error) {
        errorCount++;
        console.error(`  ❌ Lỗi: ${error.message}`);
      }
    }

    console.log(`\n✅ Hoàn thành import!\n`);
    console.log('📊 Kết quả:');
    console.log(`   ✓ Thành công: ${successCount} bản ghi`);
    console.log(`   ✗ Lỗi: ${errorCount} bản ghi`);
    console.log(`   ⏭️  Bỏ qua: ${facilities.length - successCount - errorCount}\n`);

    // Lấy thống kê
    const finalResult = await client.query(
      'SELECT COUNT(*) FROM co_so_kham_benh'
    );
    const finalCount = parseInt(finalResult.rows[0].count);
    console.log(`📈 Tổng số cơ sở y tế: ${finalCount}\n`);

    console.log('🚀 Bước tiếp theo:');
    console.log('   1. npm start');
    console.log('   2. node test-medical-facilities-v2.js\n');
  } catch (error) {
    console.error('\n❌ Lỗi:', error.message, '\n');
    process.exit(1);
  } finally {
    await client.end();
  }
}

// Run seeder
seed();
