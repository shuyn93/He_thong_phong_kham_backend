import { IsString, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExaminationDto {
  @ApiProperty()
  @IsString()
  patientId: string;

  @ApiProperty()
  @IsString()
  appointmentId: string;

  @ApiProperty()
  @IsString()
  chanDoan: string;

  @ApiProperty()
  @IsString()
  phuongPhapDieuTri: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  ghiChu?: string;

  @ApiProperty()
  @IsString()
  trieuChungKham: string;

  @ApiProperty()
  @IsString()
  ketQuaKham: string;
}

export class UpdateExaminationDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  chanDoan?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  phuongPhapDieuTri?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  ghiChu?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  trieuChungKham?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  ketQuaKham?: string;
}

export class ExaminationHistoryResponseDto {
  id: string;
  ngayKham: string;
  bacSi: {
    hoTen: string;
  };
  chanDoan: string;
  phuongPhapDieuTri: string;
  trieuChungKham: string;
  ketQuaKham: string;
  donThuocId?: string;
}
