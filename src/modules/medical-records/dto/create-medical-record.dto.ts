export class CreateMedicalRecordDto {
  patientId: string;
  appointmentId: string;
  diagnosis: string;
  treatment: string;
  notes?: string;
}
