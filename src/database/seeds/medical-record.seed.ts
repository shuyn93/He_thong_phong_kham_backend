import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MedicalRecord } from '../../modules/medical-records/schemas/medical-record.schema';

@Injectable()
export class MedicalRecordSeeder {
  constructor(@InjectModel(MedicalRecord.name) private model: Model<MedicalRecord>) {}

  async seed() {
    const records = [
      {
        patientId: '1',
        appointmentId: '1',
        diagnosis: 'Hypertension',
        treatment: 'Prescribed medication',
        notes: 'Follow-up in 2 weeks',
      },
    ];

    for (const record of records) {
      const existing = await this.model.findOne({ patientId: record.patientId });
      if (!existing) {
        await this.model.create(record);
      }
    }
  }
}
