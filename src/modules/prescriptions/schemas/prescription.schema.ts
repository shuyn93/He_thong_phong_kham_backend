import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Prescription extends Document {
  @Prop({ required: true })
  medicalRecordId: string;

  @Prop({ required: true })
  medicine: string;

  @Prop()
  dosage: string;

  @Prop()
  frequency: string;

  @Prop()
  duration: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const PrescriptionSchema = SchemaFactory.createForClass(Prescription);
