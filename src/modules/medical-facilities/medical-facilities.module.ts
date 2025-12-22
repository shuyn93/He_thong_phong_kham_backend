import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicalFacilitiesService } from './medical-facilities.service';
import { MedicalFacilitiesController } from './medical-facilities.controller';
import { MedicalFacility } from './entities/medical-facility.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MedicalFacility])],
  controllers: [MedicalFacilitiesController],
  providers: [MedicalFacilitiesService],
  exports: [MedicalFacilitiesService],
})
export class MedicalFacilitiesModule {}
