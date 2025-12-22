import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { getRepository } from 'typeorm';
import { MedicalFacility } from '../../modules/medical-facilities/entities/medical-facility.entity';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Medical Facilities Seeder
 * Imports data từ co_so_kham_benh.json vào database
 */

async function seedMedicalFacilities() {
  const app = await NestFactory.create(AppModule);
  const medicalFacilityRepository = app.get('MedicalFacilityRepository');

  try {
    console.log('\n🌱 Bắt đầu import dữ liệu cơ sở y tế...\n');

    // Đọc file seed data
    const seedDataPath = path.join(
      __dirname,
      '../../..',
      'seeds_data_complete',
      'postgresql',
      'co_so_kham_benh.json',
    );

    if (!fs.existsSync(seedDataPath)) {
      console.error(`❌ File không tìm thấy: ${seedDataPath}`);
      await app.close();
      return;
    }

    const rawData = fs.readFileSync(seedDataPath, 'utf-8');
    const facilities = JSON.parse(rawData);

    console.log(`📊 Tìm thấy ${facilities.length} cơ sở y tế trong file seed data\n`);

    // Kiểm tra xem đã có dữ liệu chưa
    const existingCount = await medicalFacilityRepository.count();
    console.log(`✓ Hiện tại database có ${existingCount} cơ sở y tế\n`);

    if (existingCount > 0) {
      console.log('⚠️  Database đã có dữ liệu. Bỏ qua import để tránh trùng lặp.\n');
      console.log('Nếu muốn import lại, vui lòng xóa dữ liệu cũ trước.\n');
      await app.close();
      return;
    }

    // Transform dữ liệu từ format cũ sang format mới
    const transformedFacilities = facilities.map((facility: any) => ({
      maCsyt: facility.code || `CSYT${facility.id.toString().padStart(5, '0')}`,
      tenCsyt: facility.name,
      diaChi: facility.address,
      soDienThoai: facility.phone,
      email: facility.email,
      hotline: facility.phone, // Sử dụng phone làm hotline nếu không có
      giamDoc: 'Tba', // Mặc định, có thể cập nhật sau
      truongPhong: 'Tba',
      moTa: `${facility.type} - ${facility.name}`,
      loaiHinh: facility.type,
      isActive: facility.status === 'ACTIVE',
    }));

    // Import từng cơ sở y tế
    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < transformedFacilities.length; i++) {
      try {
        const facility = transformedFacilities[i];

        // Kiểm tra xem mã cơ sở đã tồn tại chưa
        const existingFacility = await medicalFacilityRepository.findOne({
          where: { maCsyt: facility.maCsyt },
        });

        if (!existingFacility) {
          const newFacility = medicalFacilityRepository.create(facility);
          await medicalFacilityRepository.save(newFacility);
          successCount++;
        }

        // In log mỗi 50 bản ghi
        if ((i + 1) % 50 === 0) {
          console.log(`  ✓ Đã xử lý ${i + 1}/${transformedFacilities.length} bản ghi`);
        }
      } catch (error) {
        errorCount++;
        console.error(`  ✗ Lỗi khi import: ${error.message}`);
      }
    }

    console.log('\n✅ Hoàn thành import dữ liệu cơ sở y tế!\n');
    console.log('📊 Kết quả:');
    console.log(`   ✓ Thành công: ${successCount} bản ghi`);
    console.log(`   ✗ Lỗi: ${errorCount} bản ghi`);
    console.log(`   ⏭️  Bỏ qua: ${transformedFacilities.length - successCount - errorCount} bản ghi (đã tồn tại)\n`);

    // Lấy thống kê cuối cùng
    const finalCount = await medicalFacilityRepository.count();
    console.log(`📈 Tổng số cơ sở y tế trong database: ${finalCount}\n`);
  } catch (error) {
    console.error('\n❌ Lỗi khi seed database:', error);
  } finally {
    await app.close();
  }
}

// Run seeder
seedMedicalFacilities().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
