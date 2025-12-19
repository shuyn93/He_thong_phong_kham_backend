import { IsString, IsOptional, IsDateString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum AppointmentStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW',
}

export class CreateAppointmentDto {
  @ApiProperty()
  @IsString()
  patientId: string;

  @ApiProperty()
  @IsString()
  doctorId: string;

  @ApiProperty()
  @IsDateString()
  ngayKham: string;

  @ApiProperty()
  @IsString()
  gioKham: string;

  @ApiProperty()
  @IsString()
  phongKham: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  lyDoCham?: string;
}

export class UpdateAppointmentDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  ngayKham?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  gioKham?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  phongKham?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(AppointmentStatus)
  status?: AppointmentStatus;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  lyDoCham?: string;
}

export class AppointmentResponseDto {
  id: string;
  patient: {
    id: string;
    hoTen: string;
  };
  doctor: {
    id: string;
    hoTen: string;
  };
  ngayKham: string;
  gioKham: string;
  phongKham: string;
  status: AppointmentStatus;
  lyDoCham?: string;
}

export class AppointmentHistoryDto {
  id: string;
  ngayKham: string;
  bacSi: {
    hoTen: string;
  };
  chanDoan: string;
  donThuocId: string;
}
