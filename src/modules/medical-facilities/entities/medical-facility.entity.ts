import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';

@Entity('co_so_kham_benh')
export class MedicalFacility {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  maCsyt: string;

  @Column()
  tenCsyt: string;

  @Column({ nullable: true })
  diaChi: string;

  @Column({ nullable: true })
  soDienThoai: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  website: string;

  @Column({ nullable: true })
  hotline: string;

  @Column({ nullable: true })
  giamDoc: string;

  @Column({ nullable: true })
  truongPhong: string;

  @Column({ type: 'text', nullable: true })
  moTa: string;

  @Column({ nullable: true })
  loaiHinh: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
