export class CreateAppointmentDto {
  patientId: string;
  doctorId: string;
  appointmentDate: Date;
  duration?: number;
  status?: string;
  notes?: string;
}

