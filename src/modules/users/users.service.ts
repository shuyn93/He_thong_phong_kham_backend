import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  async findAll() {
    return [];
  }

  async findOne(id: string) {
    return null;
  }

  async create(createUserDto: any) {
    return { message: 'User created successfully' };
  }

  async update(id: string, updateUserDto: any) {
    return { message: 'User updated successfully' };
  }

  async remove(id: string) {
    return { message: 'User deleted successfully' };
  }
}
