import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { MedicalFacility } from './entities/medical-facility.entity';
import {
  CreateMedicalFacilityDto,
  UpdateMedicalFacilityDto,
} from './dto/medical-facility.dto';

@Injectable()
export class MedicalFacilitiesService {
  constructor(
    @InjectRepository(MedicalFacility)
    private readonly medicalFacilityRepository: Repository<MedicalFacility>,
  ) {}

  async create(
    createMedicalFacilityDto: CreateMedicalFacilityDto,
  ): Promise<MedicalFacility> {
    const existingFacility = await this.medicalFacilityRepository.findOne({
      where: { maCsyt: createMedicalFacilityDto.maCsyt },
    });

    if (existingFacility) {
      throw new ConflictException(
        'Medical facility with this code already exists',
      );
    }

    const medicalFacility = this.medicalFacilityRepository.create(
      createMedicalFacilityDto,
    );
    return await this.medicalFacilityRepository.save(medicalFacility);
  }

  async findAll(skip: number = 0, take: number = 10) {
    const [data, total] = await this.medicalFacilityRepository.findAndCount({
      skip,
      take,
      order: { createdAt: 'DESC' },
    });

    return {
      data,
      total,
      skip,
      take,
    };
  }

  async findOne(id: string): Promise<MedicalFacility> {
    const medicalFacility = await this.medicalFacilityRepository.findOne({
      where: { id },
    });

    if (!medicalFacility) {
      throw new NotFoundException(`Medical facility with ID ${id} not found`);
    }

    return medicalFacility;
  }

  async findByCode(maCsyt: string): Promise<MedicalFacility> {
    const medicalFacility = await this.medicalFacilityRepository.findOne({
      where: { maCsyt },
    });

    if (!medicalFacility) {
      throw new NotFoundException(
        `Medical facility with code ${maCsyt} not found`,
      );
    }

    return medicalFacility;
  }

  async search(keyword: string): Promise<MedicalFacility[]> {
    return await this.medicalFacilityRepository.find({
      where: [
        { tenCsyt: Like(`%${keyword}%`) },
        { diaChi: Like(`%${keyword}%`) },
        { maCsyt: Like(`%${keyword}%`) },
      ],
    });
  }

  async update(
    id: string,
    updateMedicalFacilityDto: UpdateMedicalFacilityDto,
  ): Promise<MedicalFacility> {
    const medicalFacility = await this.findOne(id);

    Object.assign(medicalFacility, updateMedicalFacilityDto);
    return await this.medicalFacilityRepository.save(medicalFacility);
  }

  async remove(id: string): Promise<void> {
    const medicalFacility = await this.findOne(id);
    await this.medicalFacilityRepository.remove(medicalFacility);
  }

  async updateStatus(id: string, isActive: boolean): Promise<MedicalFacility> {
    const medicalFacility = await this.findOne(id);
    medicalFacility.isActive = isActive;
    return await this.medicalFacilityRepository.save(medicalFacility);
  }

  async getStatistics() {
    const total = await this.medicalFacilityRepository.count();
    const active = await this.medicalFacilityRepository.count({
      where: { isActive: true },
    });

    return {
      total,
      active,
      inactive: total - active,
    };
  }
}
