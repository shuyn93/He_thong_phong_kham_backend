import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { generateAllSeedData } from './vietnamese-healthcare-seed';

/**
 * Database seeder - Run with: npm run seed
 * Generates 1000 realistic Vietnamese healthcare records
 */
async function seed() {
  console.log('🌱 Starting database seeding...');
  console.log('');

  try {
    const app = await NestFactory.create(AppModule);

    // Generate seed data
    const seedData = generateAllSeedData(1000);

    console.log('');
    console.log('✅ Seed data generated successfully!');
    console.log('');
    console.log('📊 Summary:');
    console.log(`   Total records: ${
      seedData.doctors.length +
      seedData.patients.length +
      seedData.appointments.length +
      seedData.prescriptions.length +
      seedData.medicalRecords.length +
      seedData.invoices.length +
      seedData.activityLogs.length +
      seedData.facilities.length
    }`);

    console.log('');
    console.log('📁 Data files saved to:');
    console.log('   - Doctors: dist/database/seeds/data/doctors.json');
    console.log('   - Patients: dist/database/seeds/data/patients.json');
    console.log('   - Appointments: dist/database/seeds/data/appointments.json');
    console.log('   - Prescriptions: dist/database/seeds/data/prescriptions.json');
    console.log('   - Medical Records: dist/database/seeds/data/medical-records.json');
    console.log('   - Invoices: dist/database/seeds/data/invoices.json');
    console.log('   - Activity Logs: dist/database/seeds/data/activity-logs.json');
    console.log('   - Facilities: dist/database/seeds/data/facilities.json');

    console.log('');
    console.log('🎉 Database seeding completed!');
    console.log('');
    console.log('Next steps:');
    console.log('   1. Connect database (PostgreSQL or MongoDB)');
    console.log('   2. Create database entities with relationships');
    console.log('   3. Run migrations: npm run migration:run');
    console.log('   4. Import seed data into database');

    await app.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  }
}

seed();
