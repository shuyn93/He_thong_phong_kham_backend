import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  OneToOne,
  Index,
} from 'typeorm';
import { Patient } from '../../patients/entities/patient.entity';
import { Appointment } from '../../appointments/entities/appointment.entity';
import { PaymentStatus } from '../../../common/enums/payment-status.enum';

@Entity('invoices')
@Index(['invoiceNumber'], { unique: true })
@Index(['patientId'])
@Index(['status'])
export class Invoice {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true, name: 'invoice_number' })
  invoiceNumber: string;

  @Column({ name: 'patient_id' })
  patientId: string;

  @Column({ name: 'appointment_id', nullable: true })
  appointmentId: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0, name: 'paid_amount' })
  paidAmount: number;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  status: PaymentStatus;

  @Column({ type: 'simple-json', nullable: true })
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];

  @Column({ length: 50, nullable: true, name: 'payment_method' })
  paymentMethod: string;

  @Column({ length: 100, nullable: true, name: 'transaction_id' })
  transactionId: string;

  @Column({ type: 'date', nullable: true, name: 'due_date' })
  dueDate: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'paid_at' })
  paidAt: Date;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relations
  // @ManyToOne(() => Patient, (patient) => patient.invoices)
  // @JoinColumn({ name: 'patient_id' })
  // patient: Patient;

  // @OneToOne(() => Appointment, (appointment) => appointment.invoice)
  // @JoinColumn({ name: 'appointment_id' })
  // appointment: Appointment;
}