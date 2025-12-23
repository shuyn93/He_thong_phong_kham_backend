import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Patient } from './entities/patient.entity';
import { User } from '../users/entities/user.entity';
import { CreatePatientDto, UpdatePatientDto, PatientQueryDto } from './dto/patient.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createPatientDto: CreatePatientDto) {
    const { email, password, fullName, phone, ...patientData } = createPatientDto;

    const existingUser = await this.userRepository.findOne({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.userRepository.create({
      email,
      password: hashedPassword,
      fullName,
      phone,
      role: 'PATIENT',
      isActive: true,
    });

    const savedUser = await this.userRepository.save(user);

    const patient = this.patientRepository.create({
      userId: savedUser.id,
      ...patientData,
    });

    const savedPatient = await this.patientRepository.save(patient);

    return this.findOne(savedPatient.id);
  }

  async findAll(query: PatientQueryDto) {
    const { page = 1, limit = 10, search, gender, sortBy = 'createdAt', sortOrder = 'DESC' } = query;

    const queryBuilder = this.patientRepository
      .createQueryBuilder('patient')
      .leftJoinAndSelect('patient.user', 'user')
      .skip((page - 1) * limit)
      .take(limit);

    if (search) {
      queryBuilder.where(
        '(user.fullName ILIKE :search OR user.email ILIKE :search OR user.phone ILIKE :search OR patient.insuranceNumber ILIKE :search)',
        { search: `%${search}%` },
      );
    }

    if (gender) {
      queryBuilder.andWhere('patient.gender = :gender', { gender });
    }

    queryBuilder.orderBy(`patient.${sortBy}`, sortOrder as 'ASC' | 'DESC');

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

  async findOne(id: string) {
    const patient = await this.patientRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }

    return patient;
  }

  async findByUserId(userId: string) {
    const patient = await this.patientRepository.findOne({
      where: { userId },
      relations: ['user'],
    });

    if (!patient) {
      throw new NotFoundException(`Patient with user ID ${userId} not found`);
    }

    return patient;
  }

  async update(id: string, updatePatientDto: UpdatePatientDto) {
    const patient = await this.findOne(id);

    const { fullName, phone, email, ...patientData } = updatePatientDto;

    if (fullName || phone || email) {
      const userUpdate: any = {};
      if (fullName) userUpdate.fullName = fullName;
      if (phone) userUpdate.phone = phone;
      if (email) {
        const existingUser = await this.userRepository.findOne({
          where: { email },
        });
        if (existingUser && existingUser.id !== patient.userId) {
          throw new ConflictException('Email already exists');
        }
        userUpdate.email = email;
      }

      await this.userRepository.update(patient.userId, userUpdate);
    }

    await this.patientRepository.update(id, patientData);

    return this.findOne(id);
  }

  async remove(id: string) {
    const patient = await this.findOne(id);
    await this.patientRepository.softDelete(id);
    await this.userRepository.softDelete(patient.userId);

    return { message: 'Patient deleted successfully' };
  }

  async getMedicalHistory(id: string) {
    const patient = await this.findOne(id);
    return {
      patientId: patient.id,
      medicalHistory: patient.medicalHistory,
      allergies: patient.allergies,
      currentMedications: patient.currentMedications,
      bloodType: patient.bloodType,
    };
  }
}