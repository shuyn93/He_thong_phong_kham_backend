import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MedicalRecord } from './schemas/medical-record.schema';

@Injectable()
export class MedicalRecordsService {
  constructor(@InjectModel(MedicalRecord.name) private model: Model<MedicalRecord>) {}

  async findAll() {
    return this.model.find().exec();
  }

  async findOne(id: string) {
    return this.model.findById(id).exec();
  }

  async create(createMedicalRecordDto: any) {
    return this.model.create(createMedicalRecordDto);
  }

  async update(id: string, updateMedicalRecordDto: any) {
    return this.model.findByIdAndUpdate(id, updateMedicalRecordDto).exec();
  }

  async remove(id: string) {
    return this.model.findByIdAndDelete(id).exec();
  }
}
