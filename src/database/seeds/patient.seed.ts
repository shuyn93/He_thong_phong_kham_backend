import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from '../../modules/patients/entities/patient.entity';

@Injectable()
export class PatientSeeder {
  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
  ) {}

  async seed() {
    const patients = [
      {
        fullName: 'Patient One',
        phone: '123-456-7894',
        email: 'patient1@clinic.com',
        address: '123 Main St',
        dateOfBirth: new Date('1990-01-15'),
        gender: 'Male',
      },
      {
        fullName: 'Patient Two',
        phone: '123-456-7895',
        email: 'patient2@clinic.com',
        address: '456 Oak Ave',
        dateOfBirth: new Date('1985-05-20'),
        gender: 'Female',
      },
    ];

    for (const patient of patients) {
      const existing = await this.patientRepository.findOne({
        where: { email: patient.email },
      });
      if (!existing) {
        await this.patientRepository.save(patient);
      }
    }
  }
}
