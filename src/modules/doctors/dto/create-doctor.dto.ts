export class CreateDoctorDto {
  fullName: string;
  specialization: string;
  licenseNumber: string;
  phone?: string;
  email?: string;
  departmentId?: string;
}
