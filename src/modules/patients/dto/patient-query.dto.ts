export class PatientQueryDto {
  page?: number = 1;
  limit?: number = 10;
  search?: string;
  gender?: string;
  sortBy?: string = 'createdAt';
  sortOrder?: 'ASC' | 'DESC' = 'DESC';
}
