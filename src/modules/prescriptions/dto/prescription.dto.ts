import { IsString, IsOptional, IsDateString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum PrescriptionStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  FILLED = 'FILLED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export class CreatePrescriptionDto {
  @ApiProperty()
  @IsString()
  patientId: string;

  @ApiProperty()
  @IsString()
  appointmentId: string;

  @ApiProperty()
  @IsString()
  diagnosis: string;

  @ApiProperty()
  @IsString()
  treatment: string;

  @ApiProperty()
  @IsString()
  medicines: string; // JSON array

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdatePrescriptionDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  diagnosis?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  treatment?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  medicines?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(PrescriptionStatus)
  status?: PrescriptionStatus;
}

export class PrescriptionResponseDto {
  id: string;
  maDonThuoc: string;
  patient: {
    id: string;
    hoTen: string;
  };
  doctor: {
    id: string;
    hoTen: string;
  };
  diagnosis: string;
  treatment: string;
  medicines: any[];
  status: PrescriptionStatus;
  createdAt: string;
}
