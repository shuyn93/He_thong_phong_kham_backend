import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Invoice } from '../../modules/invoices/entities/invoice.entity';

@Injectable()
export class InvoiceSeeder {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
  ) {}

  async seed() {
    const invoices = [
      {
        appointmentId: '1',
        amount: 150.00,
        paymentStatus: 'completed',
        paymentDate: new Date(),
      },
    ];

    for (const invoice of invoices) {
      const existing = await this.invoiceRepository.findOne({
        where: { appointmentId: invoice.appointmentId },
      });
      if (!existing) {
        await this.invoiceRepository.save(invoice);
      }
    }
  }
}
