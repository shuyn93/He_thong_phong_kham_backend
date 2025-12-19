import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Department } from '../../modules/departments/entities/department.entity';

@Injectable()
export class DepartmentSeeder {
  constructor(
    @InjectRepository(Department)
    private readonly departmentRepository: Repository<Department>,
  ) {}

  async seed() {
    const departments = [
      {
        name: 'Cardiology',
        description: 'Heart and cardiovascular diseases',
        phone: '123-456-7890',
        location: 'Floor 2',
      },
      {
        name: 'Orthopedics',
        description: 'Bone and joint diseases',
        phone: '123-456-7891',
        location: 'Floor 3',
      },
    ];

    for (const dept of departments) {
      const existing = await this.departmentRepository.findOne({
        where: { name: dept.name },
      });
      if (!existing) {
        await this.departmentRepository.save(dept);
      }
    }
  }
}
