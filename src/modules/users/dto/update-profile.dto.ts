import { IsString, IsEmail, IsPhoneNumber, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserProfileDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  hoTen?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsPhoneNumber('VN')
  soDienThoai?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  bangCap?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  maDinhDanh?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  matKhauLienThong?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  maTinh?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  maHuyen?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  maXa?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  diaChiChiTiet?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  anhDaiDien?: string;
}

export class UserProfileResponseDto {
  id: number;
  email: string;
  hoTen: string;
  soDienThoai: string;
  vaiTro: string;
  bangCap: string;
  maDinhDanh: string;
  diaChi: {
    tinh: string;
    huyen: string;
    xa: string;
    diaChiChiTiet: string;
  };
  chuyenKhoa?: {
    id: number;
    tenChuyenKhoa: string;
  };
  anhDaiDien?: string;
}
