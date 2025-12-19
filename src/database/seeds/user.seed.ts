import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../modules/users/entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserSeeder {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async seed() {
    const users = [
      {
        email: 'admin@clinic.com',
        password: await bcrypt.hash('Admin@123', 10),
        fullName: 'Admin User',
        roles: ['admin'],
        isActive: true,
      },
      {
        email: 'doctor@clinic.com',
        password: await bcrypt.hash('Doctor@123', 10),
        fullName: 'Dr. John Doe',
        roles: ['doctor'],
        isActive: true,
      },
    ];

    for (const user of users) {
      const existing = await this.userRepository.findOne({
        where: { email: user.email },
      });
      if (!existing) {
        await this.userRepository.save(user);
      }
    }
  }
}
