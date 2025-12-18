import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MedicalRecordDocument = MedicalRecord & Document;

@Schema({ timestamps: true, collection: 'medical_records' })
export class MedicalRecord {
  @Prop({ required: true, type: Number, index: true })
  patientId: number;

  @Prop({ required: true, type: Number, index: true })
  doctorId: number;

  @Prop({ type: Number, index: true })
  appointmentId: number;

  @Prop({ required: true })
  diagnosis: string;

  @Prop({ type: [String] })
  symptoms: string[];

  @Prop({ type: Object })
  vitalSigns: {
    bloodPressure?: string;
    temperature?: number;
    pulse?: number;
    respiratoryRate?: number;
    weight?: number;
    height?: number;
    oxygenSaturation?: number;
  };

  @Prop({ type: Object })
  examination: {
    general?: string;
    cardiovascular?: string;
    respiratory?: string;
    abdominal?: string;
    neurological?: string;
    musculoskeletal?: string;
    other?: string;
  };

  @Prop()
  treatmentPlan: string;

  @Prop()
  followUpInstructions: string;

  @Prop({ type: Date })
  followUpDate: Date;

  @Prop({ type: [Object] })
  attachments: {
    type: string;
    url: string;
    name: string;
    uploadedAt: Date;
  }[];

  @Prop({ type: [Object] })
  labResults: {
    testName: string;
    result: string;
    unit: string;
    referenceRange: string;
    date: Date;
  }[];

  @Prop({ default: false })
  isConfidential: boolean;

  @Prop()
  notes: string;

  @Prop({ type: Date, default: Date.now })
  visitDate: Date;
}

export const MedicalRecordSchema = SchemaFactory.createForClass(MedicalRecord);

// Indexes
MedicalRecordSchema.index({ patientId: 1, visitDate: -1 });
MedicalRecordSchema.index({ doctorId: 1, visitDate: -1 });
MedicalRecordSchema.index({ appointmentId: 1 });
MedicalRecordSchema.index({ createdAt: -1 });