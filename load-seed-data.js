#!/usr/bin/env node

/**
 * Simple Comprehensive Seed Loader
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const os = require('os');

async function seed() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║     LOAD SEED DATA - SIMPLE VERSION                       ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  try {
    const seedDir = path.join(__dirname, 'seeds_data_complete', 'postgresql');

    // 1. Load co_so_kham_benh
    console.log('📄 Loading co_so_kham_benh (Medical Facilities)...');
    const csytData = JSON.parse(fs.readFileSync(path.join(seedDir, 'co_so_kham_benh.json'), 'utf-8'));
    
    let sql = '';
    for (const f of csytData) {
      const maCsyt = (f.code || '').replace(/'/g, "''");
      const tenCsyt = (f.name || '').replace(/'/g, "''");
      const diaChi = (f.address || '').replace(/'/g, "''");
      const soDienThoai = (f.phone || '').replace(/'/g, "''");
      const email = (f.email || '').replace(/'/g, "''");
      const loaiHinh = (f.type || '').replace(/'/g, "''");
      const isActive = f.status === 'ACTIVE' ? 'true' : 'false';
      
      sql += `INSERT INTO co_so_kham_benh ("maCsyt", "tenCsyt", "diaChi", "soDienThoai", "email", "loaiHinh", "isActive", "createdAt", "updatedAt") VALUES ('${maCsyt}', '${tenCsyt}', '${diaChi}', '${soDienThoai}', '${email}', '${loaiHinh}', ${isActive}, NOW(), NOW());\n`;
    }
    
    executeSQL(sql);
    const count1 = getCount('co_so_kham_benh');
    console.log(`✅ Loaded ${count1} medical facilities\n`);

    // 2. Load chuyen_khoa (departments)
    console.log('📄 Loading chuyen_khoa (Departments)...');
    const deptData = JSON.parse(fs.readFileSync(path.join(seedDir, 'chuyen_khoa.json'), 'utf-8'));
    
    sql = '';
    for (const d of deptData) {
      const name = (d.name || '').replace(/'/g, "''");
      const description = (d.description || '').replace(/'/g, "''");
      
      sql += `INSERT INTO departments ("name", "description", "createdAt", "updatedAt") VALUES ('${name}', '${description}', NOW(), NOW());\n`;
    }
    
    executeSQL(sql);
    const count2 = getCount('departments');
    console.log(`✅ Loaded ${count2} departments\n`);

    // 3. Load bac_si (doctors)
    console.log('📄 Loading bac_si (Doctors)...');
    const docData = JSON.parse(fs.readFileSync(path.join(seedDir, 'bac_si.json'), 'utf-8'));
    
    sql = '';
    for (const d of docData) {
      const fullName = (d.fullName || d.name || '').replace(/'/g, "''");
      const specialization = (d.specialization || d.specialty || '').replace(/'/g, "''");
      const licenseNumber = (d.licenseNumber || d.license || '').replace(/'/g, "''");
      const phone = (d.phone || '').replace(/'/g, "''");
      const email = (d.email || '').replace(/'/g, "''");
      
      sql += `INSERT INTO doctors ("fullName", "specialization", "licenseNumber", "phone", "email", "createdAt", "updatedAt") VALUES ('${fullName}', '${specialization}', '${licenseNumber}', '${phone}', '${email}', NOW(), NOW());\n`;
    }
    
    executeSQL(sql);
    const count3 = getCount('doctors');
    console.log(`✅ Loaded ${count3} doctors\n`);

    // 4. Load ho_so_benh_nhan (patients)
    console.log('📄 Loading ho_so_benh_nhan (Patients)...');
    const patData = JSON.parse(fs.readFileSync(path.join(seedDir, 'ho_so_benh_nhan.json'), 'utf-8'));
    
    sql = '';
    for (const p of patData) {
      const fullName = (p.fullName || p.name || '').replace(/'/g, "''");
      const phone = (p.phone || '').replace(/'/g, "''");
      const email = (p.email || '').replace(/'/g, "''");
      const address = (p.address || '').replace(/'/g, "''");
      const gender = (p.gender || '').replace(/'/g, "''");
      
      sql += `INSERT INTO patients ("fullName", "phone", "email", "address", "gender", "createdAt", "updatedAt") VALUES ('${fullName}', '${phone}', '${email}', '${address}', '${gender}', NOW(), NOW());\n`;
    }
    
    executeSQL(sql);
    const count4 = getCount('patients');
    console.log(`✅ Loaded ${count4} patients\n`);

    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log(`║✅ Seed data completed!                                     ║`);
    console.log(`║   Medical Facilities: ${count1}`);
    console.log(`║   Departments: ${count2}`);
    console.log(`║   Doctors: ${count3}`);
    console.log(`║   Patients: ${count4}`);
    console.log('╚════════════════════════════════════════════════════════════╝\n');

  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

function executeSQL(sql) {
  const result = spawnSync(
    'docker',
    ['exec', '-i', 'clinic_postgres', 'psql', '-U', 'postgres', '-d', 'clinic_db'],
    { input: sql, encoding: 'utf-8' },
  );

  if (result.error) {
    throw new Error(`SQL execution error: ${result.error.message}`);
  }

  if (result.stderr && !result.stderr.includes('INSERT')) {
    console.error('SQL Error:', result.stderr);
  }
}

function getCount(tableName) {
  const result = spawnSync('docker', [
    'exec', 'clinic_postgres', 'psql', '-U', 'postgres', '-d', 'clinic_db', '-t',
    '-c', `SELECT COUNT(*) FROM ${tableName}`
  ]);

  return parseInt(result.stdout?.toString().trim() || '0');
}

seed().catch(err => {
  console.error('❌ Error:', err);
  process.exit(1);
});
