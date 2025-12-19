import { Injectable } from '@nestjs/common';

@Injectable()
export class AppointmentsService {
  async findAll() {
    return [];
  }

  async findOne(id: string) {
    return null;
  }

  async create(createAppointmentDto: any) {
    return { message: 'Appointment created successfully' };
  }

  async update(id: string, updateAppointmentDto: any) {
    return { message: 'Appointment updated successfully' };
  }

  async remove(id: string) {
    return { message: 'Appointment deleted successfully' };
  }
}
