import { DocumentBuilder } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
  .setTitle('Clinic Management API')
  .setDescription('API documentation for Clinic Management System')
  .setVersion('1.0')
  .addBearerAuth()
  .build();
