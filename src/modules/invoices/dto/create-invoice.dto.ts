export class CreateInvoiceDto {
  appointmentId: string;
  amount: number;
  paymentStatus: string;
  paymentDate?: Date;
}
