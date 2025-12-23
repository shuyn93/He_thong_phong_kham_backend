export class AppointmentQueryDto {
  page?: number = 1;
  limit?: number = 10;
  patientId?: string;
  doctorId?: string;
  status?: string;
  startDate?: Date;
  endDate?: Date;
  sortBy?: string = 'appointmentDate';
  sortOrder?: 'ASC' | 'DESC' = 'DESC';
}
