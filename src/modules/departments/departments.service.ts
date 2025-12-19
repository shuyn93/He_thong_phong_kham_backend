import { Injectable } from '@nestjs/common';

@Injectable()
export class DepartmentsService {
  async findAll() {
    return [];
  }

  async findOne(id: string) {
    return null;
  }

  async create(createDepartmentDto: any) {
    return { message: 'Department created successfully' };
  }

  async update(id: string, updateDepartmentDto: any) {
    return { message: 'Department updated successfully' };
  }

  async remove(id: string) {
    return { message: 'Department deleted successfully' };
  }
}
