import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Prescription } from './schemas/prescription.schema';

@Injectable()
export class PrescriptionsService {
  constructor(@InjectModel(Prescription.name) private model: Model<Prescription>) {}

  async findAll() {
    return this.model.find().exec();
  }

  async findOne(id: string) {
    return this.model.findById(id).exec();
  }

  async create(createPrescriptionDto: any) {
    return this.model.create(createPrescriptionDto);
  }

  async update(id: string, updatePrescriptionDto: any) {
    return this.model.findByIdAndUpdate(id, updatePrescriptionDto).exec();
  }

  async remove(id: string) {
    return this.model.findByIdAndDelete(id).exec();
  }
}
