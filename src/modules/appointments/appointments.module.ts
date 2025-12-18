import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, LessThan, MoreThan } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { CreateAppointmentDto, UpdateAppointmentDto, AppointmentQueryDto } from './dto/appointment.dto';
import { AppointmentStatus } from '../../common/enums/appointment-status.enum';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepository: Repository<Appointment>,
  ) {}

  async create(createAppointmentDto: CreateAppointmentDto) {
    const { patientId, doctorId, appointmentDate, duration = 30 } = createAppointmentDto;

    // Check for conflicts
    const conflictingAppointment = await this.checkConflict(
      doctorId,
      new Date(appointmentDate),
      duration,
    );

    if (conflictingAppointment) {
      throw new ConflictException('Doctor already has an appointment at this time');
    }

    const appointment = this.appointmentRepository.create({
      ...createAppointmentDto,
      status: AppointmentStatus.SCHEDULED,
    });

    const savedAppointment = await this.appointmentRepository.save(appointment);
    return this.findOne(savedAppointment.id);
  }

  async findAll(query: AppointmentQueryDto) {
    const {
      page = 1,
      limit = 10,
      patientId,
      doctorId,
      status,
      startDate,
      endDate,
      sortBy = 'appointmentDate',
      sortOrder = 'DESC',
    } = query;

    const queryBuilder = this.appointmentRepository
      .createQueryBuilder('appointment')
      .leftJoinAndSelect('appointment.patient', 'patient')
      .leftJoinAndSelect('patient.user', 'patientUser')
      .leftJoinAndSelect('appointment.doctor', 'doctor')
      .leftJoinAndSelect('doctor.user', 'doctorUser')
      .leftJoinAndSelect('doctor.department', 'department')
      .skip((page - 1) * limit)
      .take(limit);

    if (patientId) {
      queryBuilder.andWhere('appointment.patientId = :patientId', { patientId });
    }

    if (doctorId) {
      queryBuilder.andWhere('appointment.doctorId = :doctorId', { doctorId });
    }

    if (status) {
      queryBuilder.andWhere('appointment.status = :status', { status });
    }

    if (startDate && endDate) {
      queryBuilder.andWhere(
        'appointment.appointmentDate BETWEEN :startDate AND :endDate',
        { startDate, endDate },
      );
    } else if (startDate) {
      queryBuilder.andWhere('appointment.appointmentDate >= :startDate', {
        startDate,
      });
    } else if (endDate) {
      queryBuilder.andWhere('appointment.appointmentDate <= :endDate', {
        endDate,
      });
    }

    queryBuilder.orderBy(`appointment.${sortBy}`, sortOrder as 'ASC' | 'DESC');

    const [data, total] = await queryBuilder.getManyAndCount();

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const appointment = await this.appointmentRepository.findOne({
      where: { id },
      relations: ['patient', 'patient.user', 'doctor', 'doctor.user', 'doctor.department'],
    });

    if (!appointment) {
      throw new NotFoundException(`Appointment with ID ${id} not found`);
    }

    return appointment;
  }

  async update(id: number, updateAppointmentDto: UpdateAppointmentDto) {
    const appointment = await this.findOne(id);

    // If rescheduling, check for conflicts
    if (updateAppointmentDto.appointmentDate || updateAppointmentDto.duration) {
      const newDate = updateAppointmentDto.appointmentDate
        ? new Date(updateAppointmentDto.appointmentDate)
        : appointment.appointmentDate;
      const newDuration = updateAppointmentDto.duration || appointment.duration;

      const conflictingAppointment = await this.checkConflict(
        appointment.doctorId,
        newDate,
        newDuration,
        id,
      );

      if (conflictingAppointment) {
        throw new ConflictException('Doctor already has an appointment at this time');
      }
    }

    await this.appointmentRepository.update(id, updateAppointmentDto);
    return this.findOne(id);
  }

  async updateStatus(id: number, status: AppointmentStatus) {
    const appointment = await this.findOne(id);

    const updateData: any = { status };

    switch (status) {
      case AppointmentStatus.IN_PROGRESS:
        updateData.startedAt = new Date();
        break;
      case AppointmentStatus.COMPLETED:
        updateData.completedAt = new Date();
        break;
      case AppointmentStatus.CANCELLED:
        updateData.cancelledAt = new Date();
        break;
    }

    await this.appointmentRepository.update(id, updateData);
    return this.findOne(id);
  }

  async cancel(id: number, reason: string) {
    await this.findOne(id);

    await this.appointmentRepository.update(id, {
      status: AppointmentStatus.CANCELLED,
      cancellationReason: reason,
      cancelledAt: new Date(),
    });

    return { message: 'Appointment cancelled successfully' };
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.appointmentRepository.softDelete(id);
    return { message: 'Appointment deleted successfully' };
  }

  async getTodayAppointments(doctorId?: number) {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const queryBuilder = this.appointmentRepository
      .createQueryBuilder('appointment')
      .leftJoinAndSelect('appointment.patient', 'patient')
      .leftJoinAndSelect('patient.user', 'patientUser')
      .leftJoinAndSelect('appointment.doctor', 'doctor')
      .leftJoinAndSelect('doctor.user', 'doctorUser')
      .where('appointment.appointmentDate BETWEEN :startOfDay AND :endOfDay', {
        startOfDay,
        endOfDay,
      });

    if (doctorId) {
      queryBuilder.andWhere('appointment.doctorId = :doctorId', { doctorId });
    }

    queryBuilder.orderBy('appointment.appointmentDate', 'ASC');

    return queryBuilder.getMany();
  }

  async getUpcomingAppointments(patientId: number) {
    return this.appointmentRepository.find({
      where: {
        patientId,
        appointmentDate: MoreThan(new Date()),
        status: AppointmentStatus.SCHEDULED,
      },
      relations: ['doctor', 'doctor.user', 'doctor.department'],
      order: { appointmentDate: 'ASC' },
      take: 5,
    });
  }

  private async checkConflict(
    doctorId: number,
    appointmentDate: Date,
    duration: number,
    excludeAppointmentId?: number,
  ): Promise<boolean> {
    const startTime = new Date(appointmentDate);
    const endTime = new Date(appointmentDate.getTime() + duration * 60000);

    const queryBuilder = this.appointmentRepository
      .createQueryBuilder('appointment')
      .where('appointment.doctorId = :doctorId', { doctorId })
      .andWhere('appointment.status NOT IN (:...statuses)', {
        statuses: [AppointmentStatus.CANCELLED, AppointmentStatus.COMPLETED],
      })
      .andWhere(
        '(appointment.appointmentDate < :endTime AND ' +
          '(appointment.appointmentDate + (appointment.duration * INTERVAL \'1 minute\')) > :startTime)',
        { startTime, endTime },
      );

    if (excludeAppointmentId) {
      queryBuilder.andWhere('appointment.id != :excludeAppointmentId', {
        excludeAppointmentId,
      });
    }

    const conflict = await queryBuilder.getOne();
    return !!conflict;
  }
}