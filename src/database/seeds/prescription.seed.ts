import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Prescription } from '../../modules/prescriptions/schemas/prescription.schema';

@Injectable()
export class PrescriptionSeeder {
  constructor(@InjectModel(Prescription.name) private model: Model<Prescription>) {}

  async seed() {
    const prescriptions = [
      {
        medicalRecordId: '1',
        medicine: 'Amlodipine',
        dosage: '5mg',
        frequency: 'Once daily',
        duration: '30 days',
      },
    ];

    for (const prescription of prescriptions) {
      const existing = await this.model.findOne({
        medicalRecordId: prescription.medicalRecordId,
      });
      if (!existing) {
        await this.model.create(prescription);
      }
    }
  }
}
