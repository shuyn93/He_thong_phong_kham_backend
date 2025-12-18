// =====================================================
// USER DTOs (Người dùng)
// =====================================================

// src/modules/users/dto/create-user.dto.ts
import { IsEmail, IsString, MinLength, IsEnum, IsOptional, IsDateString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole, Gender } from '../entities/user.entity';

export class CreateUserDto {
  @ApiProperty({ example: 'user@clinic.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123!', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ enum: UserRole, example: UserRole.PATIENT })
  @IsEnum(UserRole)
  vaiTro: UserRole;

  @ApiProperty({ example: 'Nguyễn Văn An' })
  @IsString()
  hoTen: string;

  @ApiProperty({ example: '0912345678' })
  @IsString()
  soDienThoai: string;

  @ApiProperty({ example: '1990-05-15', required: false })
  @IsOptional()
  @IsDateString()
  ngaySinh?: string;

  @ApiProperty({ enum: Gender, required: false })
  @IsOptional()
  @IsEnum(Gender)
  gioiTinh?: Gender;

  @ApiProperty({ example: '123 Đường ABC', required: false })
  @IsOptional()
  @IsString()
  diaChi?: string;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  maTinh?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  maHuyen?: number;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  maXa?: number;

  // Thông tin bác sĩ
  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  chuyenKhoaId?: number;

  @ApiProperty({ example: 'Bác sĩ Chuyên khoa I', required: false })
  @IsOptional()
  @IsString()
  bangCap?: string;

  @ApiProperty({ example: 10, required: false })
  @IsOptional()
  @IsNumber()
  namKinhNghiem?: number;

  @ApiProperty({ example: 'Chuyên về tim mạch', required: false })
  @IsOptional()
  @IsString()
  moTaBacSi?: string;

  @ApiProperty({ example: 'BS123456', required: false })
  @IsOptional()
  @IsString()
  maDinhDanh?: string;

  // Thông tin bệnh nhân
  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  maBaoHiemId?: number;

  @ApiProperty({ example: 'BH1234567890', required: false })
  @IsOptional()
  @IsString()
  soBaoHiem?: string;

  @ApiProperty({ example: 'Không có bệnh lý', required: false })
  @IsOptional()
  @IsString()
  tienSuBenh?: string;

  @ApiProperty({ example: 'Dị ứng Penicillin', required: false })
  @IsOptional()
  @IsString()
  diUng?: string;

  @ApiProperty({ example: 'O+', required: false })
  @IsOptional()
  @IsString()
  nhomMau?: string;
}

// =====================================================
// APPOINTMENT DTOs (Lịch hẹn)
// =====================================================

// src/modules/appointments/dto/create-appointment.dto.ts
import { IsNumber, IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AppointmentStatus } from '../entities/appointment.entity';

export class CreateAppointmentDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  benhNhanId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  bacSiId: number;

  @ApiProperty({ example: '2024-12-25T10:00:00Z' })
  @IsDateString()
  ngayGioHen: string;

  @ApiProperty({ example: 'Khám bệnh tổng quát', required: false })
  @IsOptional()
  @IsString()
  lyDoKham?: string;

  @ApiProperty({ example: 'Bệnh nhân đã khám lần trước', required: false })
  @IsOptional()
  @IsString()
  ghiChu?: string;
}

export class UpdateAppointmentStatusDto {
  @ApiProperty({ enum: AppointmentStatus })
  @IsEnum(AppointmentStatus)
  trangThai: AppointmentStatus;
}

// =====================================================
// EXAMINATION DTOs (Thông tin khám)
// =====================================================

// src/modules/examinations/dto/create-examination.dto.ts
import { IsNumber, IsString, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExaminationDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  hoSoBenhAnId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  bacSiKhamId: number;

  @ApiProperty({ example: '2024-12-20T10:00:00Z' })
  @IsDateString()
  ngayKham: string;

  @ApiProperty({ example: 'Sốt, ho, đau họng' })
  @IsString()
  trieuChung: string;

  @ApiProperty({ example: 'Viêm họng cấp', required: false })
  @IsOptional()
  @IsString()
  chanDoanSoBo?: string;

  @ApiProperty({ example: 'Viêm họng cấp do virus', required: false })
  @IsOptional()
  @IsString()
  chanDoanXacDinh?: string;

  @ApiProperty({ example: 'Nghỉ ngơi, uống thuốc theo đơn', required: false })
  @IsOptional()
  @IsString()
  huongDieuTri?: string;

  @ApiProperty({ example: 'Bệnh nhân cần theo dõi', required: false })
  @IsOptional()
  @IsString()
  ghiChuBacSi?: string;

  // Vital Signs
  @ApiProperty({ example: '120/80', required: false })
  @IsOptional()
  @IsString()
  huyetAp?: string;

  @ApiProperty({ example: 37.5, required: false })
  @IsOptional()
  @IsNumber()
  nhietDo?: number;

  @ApiProperty({ example: 80, required: false })
  @IsOptional()
  @IsNumber()
  nhipTim?: number;

  @ApiProperty({ example: 18, required: false })
  @IsOptional()
  @IsNumber()
  nhipTho?: number;

  @ApiProperty({ example: 65, required: false })
  @IsOptional()
  @IsNumber()
  canNang?: number;

  @ApiProperty({ example: 170, required: false })
  @IsOptional()
  @IsNumber()
  chieuCao?: number;

  @ApiProperty({ example: 98, required: false })
  @IsOptional()
  @IsNumber()
  spo2?: number;

  @ApiProperty({ example: 'Tỉnh táo, tiếp xúc tốt', required: false })
  @IsOptional()
  @IsString()
  khamToanThan?: string;

  @ApiProperty({ example: 'Phổi: trong, không ran', required: false })
  @IsOptional()
  @IsString()
  khamCacBoPhan?: string;

  @ApiProperty({ example: 'Viêm họng cấp, tiên lượng tốt', required: false })
  @IsOptional()
  @IsString()
  ketLuan?: string;

  @ApiProperty({ example: 'Uống đủ nước, nghỉ ngơi', required: false })
  @IsOptional()
  @IsString()
  loiDan?: string;

  @ApiProperty({ example: '2024-12-27', required: false })
  @IsOptional()
  @IsDateString()
  ngayTaiKham?: string;
}

// =====================================================
// PRESCRIPTION DTOs (Đơn thuốc)
// =====================================================

// src/modules/prescriptions/dto/create-prescription.dto.ts
import { IsNumber, IsString, IsOptional, IsDateString, IsArray, ValidateNested } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

class PrescriptionMedicineDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  thuocId: number;

  @ApiProperty({ example: 10 })
  @IsNumber()
  soLuong: number;

  @ApiProperty({ example: '1 viên x 3 lần/ngày' })
  @IsString()
  lieuDung: string;

  @ApiProperty({ example: 'Uống sau khi ăn', required: false })
  @IsOptional()
  @IsString()
  cachDung?: string;

  @ApiProperty({ example: 5, required: false })
  @IsOptional()
  @IsNumber()
  soNgayDung?: number;

  @ApiProperty({ example: 5000, required: false })
  @IsOptional()
  @IsNumber()
  donGia?: number;
}

export class CreatePrescriptionDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  thongTinKhamId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  benhNhanId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  bacSiId: number;

  @ApiProperty({ example: '2024-12-20' })
  @IsDateString()
  ngayKeDon: string;

  @ApiProperty({ example: 'Viêm họng cấp', required: false })
  @IsOptional()
  @IsString()
  chanDoan?: string;

  @ApiProperty({ example: 'Uống đủ nước, nghỉ ngơi', required: false })
  @IsOptional()
  @IsString()
  loiDan?: string;

  @ApiProperty({ type: [PrescriptionMedicineDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PrescriptionMedicineDto)
  danhSachThuoc: PrescriptionMedicineDto[];
}

// =====================================================
// MEDICINE DTOs (Thuốc)
// =====================================================

// src/modules/medicines/dto/create-medicine.dto.ts
import { IsString, IsNumber, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMedicineDto {
  @ApiProperty({ example: 'Paracetamol 500mg' })
  @IsString()
  tenThuoc: string;

  @ApiProperty({ example: 'Acetaminophen', required: false })
  @IsOptional()
  @IsString()
  tenHoatChat?: string;

  @ApiProperty({ example: '500mg', required: false })
  @IsOptional()
  @IsString()
  nongDo?: string;

  @ApiProperty({ example: 'Viên', required: false })
  @IsOptional()
  @IsString()
  donViTinh?: string;

  @ApiProperty({ example: 'Uống', required: false })
  @IsOptional()
  @IsString()
  duongDung?: string;

  @ApiProperty({ example: 'Giảm đau, hạ sốt', required: false })
  @IsOptional()
  @IsString()
  chiDinh?: string;

  @ApiProperty({ example: 'Suy gan, suy thận', required: false })
  @IsOptional()
  @IsString()
  chongChiDinh?: string;

  @ApiProperty({ example: 'Buồn nôn, chóng mặt', required: false })
  @IsOptional()
  @IsString()
  tacDungPhu?: string;

  @ApiProperty({ example: 'DHG Pharma', required: false })
  @IsOptional()
  @IsString()
  hangSanXuat?: string;

  @ApiProperty({ example: 'Việt Nam', required: false })
  @IsOptional()
  @IsString()
  nuocSanXuat?: string;

  @ApiProperty({ example: 3000, required: false })
  @IsOptional()
  @IsNumber()
  giaNhap?: number;

  @ApiProperty({ example: 5000, required: false })
  @IsOptional()
  @IsNumber()
  giaBan?: number;

  @ApiProperty({ example: 1000, required: false })
  @IsOptional()
  @IsNumber()
  tonKho?: number;
}

// =====================================================
// SERVICE DTOs (Dịch vụ)
// =====================================================

// src/modules/services/dto/create-service.dto.ts
import { IsString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'Khám nội tổng quát' })
  @IsString()
  tenDichVu: string;

  @ApiProperty({ example: 'DV001', required: false })
  @IsOptional()
  @IsString()
  maDichVu?: string;

  @ApiProperty({ example: 'Khám và tư vấn', required: false })
  @IsOptional()
  @IsString()
  moTa?: string;

  @ApiProperty({ example: 200000 })
  @IsNumber()
  giaDichVu: number;

  @ApiProperty({ example: 'Lần', required: false })
  @IsOptional()
  @IsString()
  donViTinh?: string;
}

// =====================================================
// TEST RESULT DTOs (Xét nghiệm)
// =====================================================

// src/modules/test-results/dto/create-test-result.dto.ts
import { IsNumber, IsString, IsDateString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TestStatus } from '../entities/test-result.entity';

export class CreateTestResultDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  thongTinKhamId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  benhNhanId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  bacSiChiDinhId: number;

  @ApiProperty({ example: 'Xét nghiệm máu tổng quát' })
  @IsString()
  tenXetNghiem: string;

  @ApiProperty({ example: 'Đếm số lượng hồng cầu, bạch cầu', required: false })
  @IsOptional()
  @IsString()
  moTa?: string;

  @ApiProperty({ example: '2024-12-20' })
  @IsDateString()
  ngayChiDinh: string;
}

export class UpdateTestResultDto {
  @ApiProperty({ example: '2024-12-21', required: false })
  @IsOptional()
  @IsDateString()
  ngayLayMau?: string;

  @ApiProperty({ example: '2024-12-22', required: false })
  @IsOptional()
  @IsDateString()
  ngayTraKetQua?: string;

  @ApiProperty({ enum: TestStatus, required: false })
  @IsOptional()
  @IsEnum(TestStatus)
  trangThai?: TestStatus;

  @ApiProperty({ example: 'Hồng cầu: 4.5, Bạch cầu: 7.2', required: false })
  @IsOptional()
  @IsString()
  ketQua?: string;

  @ApiProperty({ example: 'Các chỉ số trong giới hạn bình thường', required: false })
  @IsOptional()
  @IsString()
  nhanXet?: string;

  @ApiProperty({ example: 'Không có bất thường', required: false })
  @IsOptional()
  @IsString()
  ketLuan?: string;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  bacSiDocKetQuaId?: number;
}

// =====================================================
// REVIEW DTOs (Đánh giá)
// =====================================================

// src/modules/reviews/dto/create-review.dto.ts
import { IsNumber, IsString, IsOptional, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateReviewDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  benhNhanId: number;

  @ApiProperty({ example: 1 })
  @IsNumber()
  bacSiId: number;

  @ApiProperty({ example: 5, minimum: 1, maximum: 5 })
  @IsNumber()
  @Min(1)
  @Max(5)
  diemSo: number;

  @ApiProperty({ example: 'Bác sĩ nhiệt tình, tư vấn kỹ', required: false })
  @IsOptional()
  @IsString()
  noiDung?: string;
}