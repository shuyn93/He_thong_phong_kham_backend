export class CreateUserDto {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  roles?: string[];
}
