export class CreatePatientDto {
  fullName: string;
  phone?: string;
  email?: string;
  address?: string;
  dateOfBirth?: Date;
  gender?: string;
  healthInsuranceNumber?: string;
  bloodType?: string;
  medicalHistory?: string;
  allergies?: string;
  currentMedications?: string;
  password: string;
}
