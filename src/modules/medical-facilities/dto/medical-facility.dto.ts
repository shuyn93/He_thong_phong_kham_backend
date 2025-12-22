import { IsString, IsOptional, IsPhoneNumber, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMedicalFacilityDto {
  @ApiProperty()
  @IsString()
  maCsyt: string;

  @ApiProperty()
  @IsString()
  tenCsyt: string;

  @ApiProperty()
  @IsString()
  diaChi: string;

  @ApiProperty()
  @IsPhoneNumber('VN')
  soDienThoai: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  website?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  hotline?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  giamDoc?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  truongPhong?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  moTa?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  loaiHinh?: string;

  @ApiProperty({ required: false, default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateMedicalFacilityDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  tenCsyt?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  diaChi?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsPhoneNumber('VN')
  soDienThoai?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  website?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  hotline?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  giamDoc?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  truongPhong?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  moTa?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  loaiHinh?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class SetCurrentFacilityDto {
  @ApiProperty()
  @IsString()
  coSoYTeId: string;
}

export class MedicalFacilityResponseDto {
  id: string;
  maCsyt: string;
  tenCsyt: string;
  diaChi: string;
  soDienThoai: string;
  email?: string;
  website?: string;
  hotline?: string;
  giamDoc?: string;
  truongPhong?: string;
  moTa?: string;
  loaiHinh?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
