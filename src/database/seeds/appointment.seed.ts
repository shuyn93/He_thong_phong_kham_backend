import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from '../../modules/appointments/entities/appointment.entity';

@Injectable()
export class AppointmentSeeder {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepository: Repository<Appointment>,
  ) {}

  async seed() {
    const appointments = [
      {
        patientId: '1',
        doctorId: '1',
        appointmentDate: new Date('2025-01-20 10:00:00'),
        status: 'confirmed',
        notes: 'Regular checkup',
      },
    ];

    for (const appointment of appointments) {
      const existing = await this.appointmentRepository.findOne({
        where: { appointmentDate: appointment.appointmentDate },
      });
      if (!existing) {
        await this.appointmentRepository.save(appointment);
      }
    }
  }
}
