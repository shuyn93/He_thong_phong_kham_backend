import { Injectable } from '@nestjs/common';

@Injectable()
export class DoctorsService {
  async findAll() {
    return [];
  }

  async findOne(id: string) {
    return null;
  }

  async create(createDoctorDto: any) {
    return { message: 'Doctor created successfully' };
  }

  async update(id: string, updateDoctorDto: any) {
    return { message: 'Doctor updated successfully' };
  }

  async remove(id: string) {
    return { message: 'Doctor deleted successfully' };
  }
}
