// =====================================================
// LOCATION ENTITIES (Địa chỉ hành chính)
// =====================================================

// src/modules/locations/entities/province.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { District } from './district.entity';

@Entity('provinces')
export class Province {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, name: 'ten_tinh' })
  tenTinh: string;

  @OneToMany(() => District, (district) => district.province)
  districts: District[];
}

// src/modules/locations/entities/district.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Province } from './province.entity';
import { Ward } from './ward.entity';

@Entity('districts')
export class District {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'ma_tinh' })
  maTinh: number;

  @Column({ length: 100, name: 'ten_huyen' })
  tenHuyen: string;

  @ManyToOne(() => Province, (province) => province.districts)
  @JoinColumn({ name: 'ma_tinh' })
  province: Province;

  @OneToMany(() => Ward, (ward) => ward.district)
  wards: Ward[];
}

// src/modules/locations/entities/ward.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { District } from './district.entity';

@Entity('wards')
export class Ward {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'ma_huyen' })
  maHuyen: number;

  @Column({ length: 100, name: 'ten_xa' })
  tenXa: string;

  @ManyToOne(() => District, (district) => district.wards)
  @JoinColumn({ name: 'ma_huyen' })
  district: District;
}

// =====================================================
// MEDICAL FACILITY (Cơ sở khám bệnh)
// =====================================================

// src/modules/medical-facilities/entities/medical-facility.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';

@Entity('medical_facilities')
export class MedicalFacility {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200, name: 'ten_csyt' })
  tenCsyt: string;

  @Column({ type: 'text', name: 'dia_chi' })
  diaChi: string;

  @Column({ length: 20, name: 'so_dien_thoai' })
  soDienThoai: string;

  @Column({ length: 100, nullable: true })
  email: string;

  @Column({ type: 'text', nullable: true, name: 'mo_ta' })
  moTa: string;

  @Column({ name: 'ma_so_thue', length: 50, nullable: true })
  maSoThue: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// =====================================================
// USER ENTITY (Người dùng - with roles)
// =====================================================

// src/modules/users/entities/user.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index, OneToOne, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';

export enum UserRole {
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  RECEPTIONIST = 'RECEPTIONIST',
  PATIENT = 'PATIENT',
}

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

@Entity('users')
@Index(['email'], { unique: true })
@Index(['soDienThoai'])
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 100 })
  email: string;

  @Column({ length: 255 })
  @Exclude()
  password: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.PATIENT, name: 'vai_tro' })
  vaiTro: UserRole;

  @Column({ length: 100, name: 'ho_ten' })
  hoTen: string;

  @Column({ length: 20, name: 'so_dien_thoai' })
  soDienThoai: string;

  @Column({ type: 'date', nullable: true, name: 'ngay_sinh' })
  ngaySinh: Date;

  @Column({ type: 'enum', enum: Gender, nullable: true, name: 'gioi_tinh' })
  gioiTinh: Gender;

  @Column({ type: 'text', nullable: true, name: 'dia_chi' })
  diaChi: string;

  @Column({ nullable: true, name: 'ma_tinh' })
  maTinh: number;

  @Column({ nullable: true, name: 'ma_huyen' })
  maHuyen: number;

  @Column({ nullable: true, name: 'ma_xa' })
  maXa: number;

  @Column({ nullable: true, length: 500, name: 'anh_dai_dien' })
  anhDaiDien: string;

  @Column({ default: true, name: 'is_active' })
  isActive: boolean;

  @Column({ nullable: true, name: 'last_login_at' })
  lastLoginAt: Date;

  @Column({ nullable: true, length: 500, name: 'refresh_token' })
  @Exclude()
  refreshToken: string;

  // Thông tin bác sĩ (nếu role = DOCTOR)
  @Column({ nullable: true, name: 'chuyen_khoa_id' })
  chuyenKhoaId: number;

  @Column({ nullable: true, length: 50, name: 'bang_cap' })
  bangCap: string;

  @Column({ nullable: true, type: 'int', name: 'nam_kinh_nghiem' })
  namKinhNghiem: number;

  @Column({ nullable: true, type: 'text', name: 'mo_ta_bac_si' })
  moTaBacSi: string;

  @Column({ nullable: true, name: 'ma_dinh_danh' })
  maDinhDanh: string;

  // Thông tin bệnh nhân (nếu role = PATIENT)
  @Column({ nullable: true, name: 'ma_bao_hiem_id' })
  maBaoHiemId: number;

  @Column({ nullable: true, name: 'so_bao_hiem', length: 50 })
  soBaoHiem: string;

  @Column({ nullable: true, type: 'text', name: 'tien_su_benh' })
  tienSuBenh: string;

  @Column({ nullable: true, type: 'text', name: 'di_ung' })
  diUng: string;

  @Column({ nullable: true, length: 10, name: 'nhom_mau' })
  nhomMau: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;
}

// =====================================================
// INSURANCE (Bảo hiểm)
// =====================================================

// src/modules/insurance/entities/insurance.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('insurance')
export class Insurance {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, name: 'ten_bao_hiem' })
  tenBaoHiem: string;

  @Column({ type: 'text', nullable: true, name: 'mo_ta' })
  moTa: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, name: 'ty_le_thanh_toan' })
  tyLeThanhToan: number;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// =====================================================
// SPECIALTY (Chuyên khoa)
// =====================================================

// src/modules/specialties/entities/specialty.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('specialties')
export class Specialty {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, name: 'ten_chuyen_khoa' })
  tenChuyenKhoa: string;

  @Column({ type: 'text', nullable: true, name: 'mo_ta' })
  moTa: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// =====================================================
// WORK SCHEDULE (Lịch làm việc)
// =====================================================

// src/modules/schedules/entities/work-schedule.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('work_schedules')
export class WorkSchedule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'bac_si_id' })
  bacSiId: number;

  @Column({ type: 'date', name: 'ngay_lam_viec' })
  ngayLamViec: Date;

  @Column({ type: 'time', name: 'gio_bat_dau' })
  gioBatDau: string;

  @Column({ type: 'time', name: 'gio_ket_thuc' })
  gioKetThuc: string;

  @Column({ type: 'int', default: 30, name: 'thoi_gian_kham' })
  thoiGianKham: number; // minutes per patient

  @Column({ type: 'boolean', default: true, name: 'is_available' })
  isAvailable: boolean;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'bac_si_id' })
  bacSi: User;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// =====================================================
// APPOINTMENT (Lịch hẹn khám)
// =====================================================

// src/modules/appointments/entities/appointment.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToOne, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum AppointmentStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CHECKED_IN = 'CHECKED_IN',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW',
}

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'benh_nhan_id' })
  benhNhanId: number;

  @Column({ name: 'bac_si_id' })
  bacSiId: number;

  @Column({ type: 'timestamp', name: 'ngay_gio_hen' })
  ngayGioHen: Date;

  @Column({ type: 'enum', enum: AppointmentStatus, default: AppointmentStatus.PENDING, name: 'trang_thai' })
  trangThai: AppointmentStatus;

  @Column({ type: 'text', nullable: true, name: 'ly_do_kham' })
  lyDoKham: string;

  @Column({ type: 'text', nullable: true, name: 'ghi_chu' })
  ghiChu: string;

  @Column({ type: 'timestamp', nullable: true, name: 'thoi_gian_check_in' })
  thoiGianCheckIn: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'thoi_gian_bat_dau' })
  thoiGianBatDau: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'thoi_gian_ket_thuc' })
  thoiGianKetThuc: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'benh_nhan_id' })
  benhNhan: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'bac_si_id' })
  bacSi: User;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;
}

// =====================================================
// MEDICAL RECORD (Hồ sơ bệnh án)
// =====================================================

// src/modules/medical-records/entities/medical-record.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Appointment } from '../../appointments/entities/appointment.entity';

@Entity('medical_records')
export class MedicalRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'benh_nhan_id' })
  benhNhanId: number;

  @Column({ name: 'lich_hen_id', nullable: true })
  lichHenId: number;

  @Column({ length: 50, unique: true, name: 'ma_ho_so' })
  maHoSo: string;

  @Column({ type: 'date', name: 'ngay_tao' })
  ngayTao: Date;

  @Column({ type: 'text', nullable: true, name: 'tien_su_benh_gia_dinh' })
  tienSuBenhGiaDinh: string;

  @Column({ type: 'text', nullable: true, name: 'tien_su_benh_ban_than' })
  tienSuBenhBanThan: string;

  @Column({ type: 'text', nullable: true, name: 'di_ung_thuoc' })
  diUngThuoc: string;

  @Column({ type: 'text', nullable: true, name: 'ghi_chu' })
  ghiChu: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'benh_nhan_id' })
  benhNhan: User;

  @ManyToOne(() => Appointment)
  @JoinColumn({ name: 'lich_hen_id' })
  lichHen: Appointment;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// Continue in next artifact...