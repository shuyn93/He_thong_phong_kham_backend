import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from '../../config/database.config';
import { User } from '../../modules/users/entities/user.entity';
import { Patient } from '../../modules/patients/entities/patient.entity';
import { Doctor } from '../../modules/doctors/entities/doctor.entity';
import { Appointment } from '../../modules/appointments/entities/appointment.entity';
import { Invoice } from '../../modules/invoices/entities/invoice.entity';
import { Department } from '../../modules/departments/entities/department.entity';
import { MedicalFacility } from '../../modules/medical-facilities/entities/medical-facility.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: databaseConfig.postgres.host,
      port: databaseConfig.postgres.port,
      username: databaseConfig.postgres.username,
      password: databaseConfig.postgres.password,
      database: databaseConfig.postgres.database,
      entities: [
        User,
        Patient,
        Doctor,
        Appointment,
        Invoice,
        Department,
        MedicalFacility,
      ],
      synchronize: process.env.NODE_ENV !== 'production',
      logging: process.env.NODE_ENV !== 'production',
    }),
  ],
})
export class PostgresModule {}
