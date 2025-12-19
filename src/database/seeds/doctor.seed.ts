import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from '../../modules/doctors/entities/doctor.entity';

@Injectable()
export class DoctorSeeder {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepository: Repository<Doctor>,
  ) {}

  async seed() {
    const doctors = [
      {
        fullName: 'Dr. John Smith',
        specialization: 'Cardiology',
        licenseNumber: 'LIC-001',
        phone: '123-456-7892',
        email: 'john@clinic.com',
      },
      {
        fullName: 'Dr. Jane Doe',
        specialization: 'Orthopedics',
        licenseNumber: 'LIC-002',
        phone: '123-456-7893',
        email: 'jane@clinic.com',
      },
    ];

    for (const doctor of doctors) {
      const existing = await this.doctorRepository.findOne({
        where: { licenseNumber: doctor.licenseNumber },
      });
      if (!existing) {
        await this.doctorRepository.save(doctor);
      }
    }
  }
}
