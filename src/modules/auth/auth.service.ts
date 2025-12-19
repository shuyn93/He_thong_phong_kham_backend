import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(loginDto: LoginDto) {
    // Implement login logic
    const payload = { sub: 'userId', username: loginDto.email };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(registerDto: any) {
    // Implement register logic
    return { message: 'User registered successfully' };
  }

  async refresh(refreshToken: string) {
    // Implement refresh token logic
    return { access_token: this.jwtService.sign({ sub: 'userId' }) };
  }
}
