/**
 * Seed Data Export Script
 * Generates JSON files with 1000 realistic Vietnamese healthcare records
 * 
 * Usage: node dist/database/seeds/export-seed-data.js
 * Output: Files in dist/database/seeds/data/ directory
 */

import * as fs from 'fs';
import * as path from 'path';
import {
  generateAllSeedData,
} from './vietnamese-healthcare-seed';

async function exportSeedData() {
  console.log('');
  console.log('╔═══════════════════════════════════════════════════════╗');
  console.log('║   Vietnamese Healthcare Seed Data Generator          ║');
  console.log('║          Generating 1000 records per table            ║');
  console.log('╚═══════════════════════════════════════════════════════╝');
  console.log('');

  try {
    // Generate all seed data
    console.log('📊 Generating seed data...');
    const seedData = generateAllSeedData(1000);
    console.log('✅ Seed data generated successfully!');
    console.log('');

    // Create output directory
    const outputDir = path.join(process.cwd(), 'dist', 'database', 'seeds', 'data');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
      console.log(`📁 Created directory: ${outputDir}`);
    }

    // Export each data type to JSON file
    const fileMapping = {
      doctors: 'doctors.json',
      patients: 'patients.json',
      appointments: 'appointments.json',
      prescriptions: 'prescriptions.json',
      medicalRecords: 'medical-records.json',
      invoices: 'invoices.json',
      activityLogs: 'activity-logs.json',
      facilities: 'facilities.json',
    };

    console.log('💾 Exporting data to JSON files...');
    console.log('');

    for (const [key, filename] of Object.entries(fileMapping)) {
      const data = seedData[key];
      const filepath = path.join(outputDir, filename);
      fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf-8');
      console.log(`   ✓ ${filename.padEnd(25)} (${data.length} records)`);
    }

    console.log('');
    console.log('╔═══════════════════════════════════════════════════════╗');
    console.log('║                  Export Summary                       ║');
    console.log('╚═══════════════════════════════════════════════════════╝');
    console.log('');

    let totalRecords = 0;
    Object.entries(fileMapping).forEach(([key]) => {
      totalRecords += seedData[key].length;
    });

    console.log(`📊 Total Records Generated: ${totalRecords}`);
    console.log('');
    console.log('📁 Output Location:');
    console.log(`   ${outputDir}`);
    console.log('');
    console.log('📋 Generated Files:');
    Object.entries(fileMapping).forEach(([key, filename]) => {
      console.log(`   • ${filename} (${seedData[key].length} records)`);
    });

    console.log('');
    console.log('✅ Success! Data files ready for database import');
    console.log('');
    console.log('🚀 Next Steps:');
    console.log('   1. Set up database (PostgreSQL or MongoDB)');
    console.log('   2. Create database entities');
    console.log('   3. Run migrations: npm run migration:run');
    console.log('   4. Import seed data into database');
    console.log('');
    console.log('📚 Sample Data Features:');
    console.log('   ✓ Realistic Vietnamese names, addresses, phone numbers');
    console.log('   ✓ Proper ID card numbers (CCCD format)');
    console.log('   ✓ Valid insurance numbers');
    console.log('   ✓ Vietnamese medical specialties & diagnoses');
    console.log('   ✓ Real Vietnamese medications & dosages');
    console.log('   ✓ Proper relationships between tables');
    console.log('   ✓ Timestamps and audit information');
    console.log('');
    console.log('💡 Database Schema:');
    console.log('   • Users (Doctors): 1000 records');
    console.log('   • Patients: 1000 records');
    console.log('   • Appointments: 1000 records');
    console.log('   • Prescriptions: 1000 records (avg 3 medicines per prescription)');
    console.log('   • Medical Records: 1000 records');
    console.log('   • Invoices: 1000 records');
    console.log('   • Activity Logs: 1000 records');
    console.log('   • Medical Facilities: 10 records');
    console.log('');

  } catch (error) {
    console.error('❌ Error during export:', error.message);
    process.exit(1);
  }
}

// Run the export
exportSeedData().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
