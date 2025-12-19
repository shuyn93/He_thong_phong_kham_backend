export class CreateAppointmentDto {
  patientId: string;
  doctorId: string;
  appointmentDate: Date;
  status: string;
  notes?: string;
}
