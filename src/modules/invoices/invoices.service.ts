import { Injectable } from '@nestjs/common';

@Injectable()
export class InvoicesService {
  async findAll() {
    return [];
  }

  async findOne(id: string) {
    return null;
  }

  async create(createInvoiceDto: any) {
    return { message: 'Invoice created successfully' };
  }

  async update(id: string, updateInvoiceDto: any) {
    return { message: 'Invoice updated successfully' };
  }

  async remove(id: string) {
    return { message: 'Invoice deleted successfully' };
  }
}
