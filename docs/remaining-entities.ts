// =====================================================
// EXAMINATION INFO (Thông tin khám)
// =====================================================

// src/modules/examinations/entities/examination.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { MedicalRecord } from '../../medical-records/entities/medical-record.entity';
import { User } from '../../users/entities/user.entity';

@Entity('examinations')
export class Examination {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'ho_so_benh_an_id' })
  hoSoBenhAnId: number;

  @Column({ name: 'bac_si_kham_id' })
  bacSiKhamId: number;

  @Column({ type: 'timestamp', name: 'ngay_kham' })
  ngayKham: Date;

  @Column({ type: 'text', name: 'trieu_chung' })
  trieuChung: string;

  @Column({ type: 'text', nullable: true, name: 'chan_doan_so_bo' })
  chanDoanSoBo: string;

  @Column({ type: 'text', nullable: true, name: 'chan_doan_xac_dinh' })
  chanDoanXacDinh: string;

  @Column({ type: 'text', nullable: true, name: 'huong_dieu_tri' })
  huongDieuTri: string;

  @Column({ type: 'text', nullable: true, name: 'ghi_chu_bac_si' })
  ghiChuBacSi: string;

  // Vital Signs
  @Column({ length: 20, nullable: true, name: 'huyet_ap' })
  huyetAp: string; // e.g., "120/80"

  @Column({ type: 'decimal', precision: 4, scale: 1, nullable: true, name: 'nhiet_do' })
  nhietDo: number; // Celsius

  @Column({ type: 'int', nullable: true, name: 'nhip_tim' })
  nhipTim: number; // beats per minute

  @Column({ type: 'int', nullable: true, name: 'nhip_tho' })
  nhipTho: number; // breaths per minute

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true, name: 'can_nang' })
  canNang: number; // kg

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true, name: 'chieu_cao' })
  chieuCao: number; // cm

  @Column({ type: 'decimal', precision: 4, scale: 1, nullable: true, name: 'bmi' })
  bmi: number;

  @Column({ type: 'int', nullable: true, name: 'spo2' })
  spo2: number; // oxygen saturation %

  @Column({ type: 'text', nullable: true, name: 'kham_toan_than' })
  khamToanThan: string;

  @Column({ type: 'text', nullable: true, name: 'kham_cac_bo_phan' })
  khamCacBoPhan: string;

  @Column({ type: 'text', nullable: true, name: 'ket_luan' })
  ketLuan: string;

  @Column({ type: 'text', nullable: true, name: 'loi_dan' })
  loiDan: string;

  @Column({ type: 'date', nullable: true, name: 'ngay_tai_kham' })
  ngayTaiKham: Date;

  @ManyToOne(() => MedicalRecord)
  @JoinColumn({ name: 'ho_so_benh_an_id' })
  hoSoBenhAn: MedicalRecord;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'bac_si_kham_id' })
  bacSiKham: User;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// =====================================================
// MEDICINE (Thuốc)
// =====================================================

// src/modules/medicines/entities/medicine.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('medicines')
export class Medicine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200, name: 'ten_thuoc' })
  tenThuoc: string;

  @Column({ length: 200, nullable: true, name: 'ten_hoat_chat' })
  tenHoatChat: string;

  @Column({ length: 100, nullable: true, name: 'nong_do' })
  nongDo: string;

  @Column({ length: 100, nullable: true, name: 'don_vi_tinh' })
  donViTinh: string;

  @Column({ length: 100, nullable: true, name: 'duong_dung' })
  duongDung: string; // Oral, Injection, Topical, etc.

  @Column({ type: 'text', nullable: true, name: 'chi_dinh' })
  chiDinh: string;

  @Column({ type: 'text', nullable: true, name: 'chong_chi_dinh' })
  chongChiDinh: string;

  @Column({ type: 'text', nullable: true, name: 'tac_dung_phu' })
  tacDungPhu: string;

  @Column({ length: 100, nullable: true, name: 'hang_san_xuat' })
  hangSanXuat: string;

  @Column({ length: 50, nullable: true, name: 'nuoc_san_xuat' })
  nuocSanXuat: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true, name: 'gia_nhap' })
  giaNhap: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true, name: 'gia_ban' })
  giaBan: number;

  @Column({ type: 'int', default: 0, name: 'ton_kho' })
  tonKho: number;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// =====================================================
// PRESCRIPTION (Đơn thuốc)
// =====================================================

// src/modules/prescriptions/entities/prescription.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Examination } from '../../examinations/entities/examination.entity';
import { User } from '../../users/entities/user.entity';

@Entity('prescriptions')
export class Prescription {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'thong_tin_kham_id' })
  thongTinKhamId: number;

  @Column({ name: 'benh_nhan_id' })
  benhNhanId: number;

  @Column({ name: 'bac_si_id' })
  bacSiId: number;

  @Column({ length: 50, unique: true, name: 'ma_don_thuoc' })
  maDonThuoc: string;

  @Column({ type: 'date', name: 'ngay_ke_don' })
  ngayKeDon: Date;

  @Column({ type: 'text', nullable: true, name: 'chan_doan' })
  chanDoan: string;

  @Column({ type: 'text', nullable: true, name: 'loi_dan' })
  loiDan: string;

  @Column({ type: 'text', nullable: true, name: 'ghi_chu' })
  ghiChu: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0, name: 'tong_tien' })
  tongTien: number;

  @Column({ type: 'boolean', default: false, name: 'da_thanh_toan' })
  daThanhToan: boolean;

  @Column({ type: 'boolean', default: false, name: 'da_cap_thuoc' })
  daCapThuoc: boolean;

  @ManyToOne(() => Examination)
  @JoinColumn({ name: 'thong_tin_kham_id' })
  thongTinKham: Examination;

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
}

// =====================================================
// PRESCRIPTION MEDICINE (Thuốc của đơn - Junction Table)
// =====================================================

// src/modules/prescriptions/entities/prescription-medicine.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Prescription } from './prescription.entity';
import { Medicine } from '../../medicines/entities/medicine.entity';

@Entity('prescription_medicines')
export class PrescriptionMedicine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'don_thuoc_id' })
  donThuocId: number;

  @Column({ name: 'thuoc_id' })
  thuocId: number;

  @Column({ type: 'int', name: 'so_luong' })
  soLuong: number;

  @Column({ length: 200, name: 'lieu_dung' })
  lieuDung: string; // e.g., "1 viên x 3 lần/ngày"

  @Column({ length: 200, nullable: true, name: 'cach_dung' })
  cachDung: string; // e.g., "Uống sau khi ăn"

  @Column({ type: 'int', nullable: true, name: 'so_ngay_dung' })
  soNgayDung: number;

  @Column({ type: 'text', nullable: true, name: 'ghi_chu' })
  ghiChu: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, name: 'don_gia' })
  donGia: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, name: 'thanh_tien' })
  thanhTien: number;

  @ManyToOne(() => Prescription)
  @JoinColumn({ name: 'don_thuoc_id' })
  donThuoc: Prescription;

  @ManyToOne(() => Medicine)
  @JoinColumn({ name: 'thuoc_id' })
  thuoc: Medicine;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}

// =====================================================
// SERVICE (Dịch vụ)
// =====================================================

// src/modules/services/entities/service.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('services')
export class Service {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200, name: 'ten_dich_vu' })
  tenDichVu: string;

  @Column({ length: 100, nullable: true, name: 'ma_dich_vu' })
  maDichVu: string;

  @Column({ type: 'text', nullable: true, name: 'mo_ta' })
  moTa: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, name: 'gia_dich_vu' })
  giaDichVu: number;

  @Column({ length: 50, nullable: true, name: 'don_vi_tinh' })
  donViTinh: string;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// =====================================================
// SERVICE DETAIL (Chi tiết dịch vụ)
// =====================================================

// src/modules/services/entities/service-detail.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Examination } from '../../examinations/entities/examination.entity';
import { Service } from './service.entity';

@Entity('service_details')
export class ServiceDetail {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'thong_tin_kham_id' })
  thongTinKhamId: number;

  @Column({ name: 'dich_vu_id' })
  dichVuId: number;

  @Column({ type: 'int', default: 1, name: 'so_luong' })
  soLuong: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, name: 'don_gia' })
  donGia: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, name: 'thanh_tien' })
  thanhTien: number;

  @Column({ type: 'text', nullable: true, name: 'ghi_chu' })
  ghiChu: string;

  @Column({ type: 'boolean', default: false, name: 'da_thanh_toan' })
  daThanhToan: boolean;

  @ManyToOne(() => Examination)
  @JoinColumn({ name: 'thong_tin_kham_id' })
  thongTinKham: Examination;

  @ManyToOne(() => Service)
  @JoinColumn({ name: 'dich_vu_id' })
  dichVu: Service;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}

// =====================================================
// TEST RESULT (Hồi quái xét nghiệm)
// =====================================================

// src/modules/test-results/entities/test-result.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Examination } from '../../examinations/entities/examination.entity';
import { User } from '../../users/entities/user.entity';

export enum TestStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

@Entity('test_results')
export class TestResult {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'thong_tin_kham_id' })
  thongTinKhamId: number;

  @Column({ name: 'benh_nhan_id' })
  benhNhanId: number;

  @Column({ name: 'bac_si_chi_dinh_id' })
  bacSiChiDinhId: number;

  @Column({ length: 50, unique: true, name: 'ma_xet_nghiem' })
  maXetNghiem: string;

  @Column({ length: 200, name: 'ten_xet_nghiem' })
  tenXetNghiem: string;

  @Column({ type: 'text', nullable: true, name: 'mo_ta' })
  moTa: string;

  @Column({ type: 'date', name: 'ngay_chi_dinh' })
  ngayChiDinh: Date;

  @Column({ type: 'date', nullable: true, name: 'ngay_lay_mau' })
  ngayLayMau: Date;

  @Column({ type: 'date', nullable: true, name: 'ngay_tra_ket_qua' })
  ngayTraKetQua: Date;

  @Column({ type: 'enum', enum: TestStatus, default: TestStatus.PENDING, name: 'trang_thai' })
  trangThai: TestStatus;

  @Column({ type: 'text', nullable: true, name: 'ket_qua' })
  ketQua: string;

  @Column({ type: 'text', nullable: true, name: 'nhan_xet' })
  nhanXet: string;

  @Column({ type: 'text', nullable: true, name: 'ket_luan' })
  ketLuan: string;

  @Column({ name: 'bac_si_doc_ket_qua_id', nullable: true })
  bacSiDocKetQuaId: number;

  @ManyToOne(() => Examination)
  @JoinColumn({ name: 'thong_tin_kham_id' })
  thongTinKham: Examination;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'benh_nhan_id' })
  benhNhan: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'bac_si_chi_dinh_id' })
  bacSiChiDinh: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'bac_si_doc_ket_qua_id' })
  bacSiDocKetQua: User;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

// =====================================================
// TEST DOCUMENT (Tài liệu xét nghiệm)
// =====================================================

// src/modules/test-results/entities/test-document.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { TestResult } from './test-result.entity';

@Entity('test_documents')
export class TestDocument {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'xet_nghiem_id' })
  xetNghiemId: number;

  @Column({ length: 200, name: 'ten_file' })
  tenFile: string;

  @Column({ length: 500, name: 'duong_dan' })
  duongDan: string;

  @Column({ length: 50, nullable: true, name: 'loai_file' })
  loaiFile: string; // PDF, JPG, PNG, etc.

  @Column({ type: 'bigint', nullable: true, name: 'kich_thuoc' })
  kichThuoc: number; // bytes

  @Column({ type: 'text', nullable: true, name: 'ghi_chu' })
  ghiChu: string;

  @ManyToOne(() => TestResult)
  @JoinColumn({ name: 'xet_nghiem_id' })
  xetNghiem: TestResult;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}

// =====================================================
// REVIEW (Đánh giá)
// =====================================================

// src/modules/reviews/entities/review.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'benh_nhan_id' })
  benhNhanId: number;

  @Column({ name: 'bac_si_id' })
  bacSiId: number;

  @Column({ type: 'int', name: 'diem_so' })
  diemSo: number; // 1-5 stars

  @Column({ type: 'text', nullable: true, name: 'noi_dung' })
  noiDung: string;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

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
}