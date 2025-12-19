import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import compression from 'compression';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Handle uncaught exceptions
  process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
    process.exit(1);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  });

  // Security
  app.use(helmet());
  app.use(compression());

  // CORS
  app.enableCors({
    origin: configService.get('CORS_ORIGIN')?.split(',') || '*',
    credentials: configService.get('CORS_CREDENTIALS') === 'true',
  });

  // Global prefix
  const apiPrefix = configService.get('API_PREFIX') || 'api/v1';
  app.setGlobalPrefix(apiPrefix);

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger Documentation
  if (configService.get('SWAGGER_ENABLED') !== 'false') {
    const config = new DocumentBuilder()
      .setTitle(configService.get('SWAGGER_TITLE') || 'Clinic Management API')
      .setDescription(
        configService.get('SWAGGER_DESCRIPTION') ||
          'Production-ready clinic management system API',
      )
      .setVersion(configService.get('SWAGGER_VERSION') || '1.0')
      .addBearerAuth()
      .addTag('Authentication', 'Authentication and authorization endpoints')
      .addTag('Users', 'User management endpoints')
      .addTag('Patients', 'Patient management endpoints')
      .addTag('Doctors', 'Doctor management endpoints')
      .addTag('Departments', 'Department management endpoints')
      .addTag('Appointments', 'Appointment scheduling endpoints')
      .addTag('Medical Records', 'Medical record management endpoints')
      .addTag('Prescriptions', 'Prescription management endpoints')
      .addTag('Invoices', 'Invoice and payment endpoints')
      .addTag('Dashboard', 'Analytics and statistics endpoints')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(`${apiPrefix}/docs`, app, document, {
      swaggerOptions: {
        persistAuthorization: true,
        tagsSorter: 'alpha',
        operationsSorter: 'alpha',
      },
    });

    console.log(`📚 Swagger Documentation: http://localhost:${configService.get('PORT')}/${apiPrefix}/docs`);
  }

  // Start server
  const port = configService.get('PORT') || 3000;
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}/${apiPrefix}`);
  console.log(`📊 Environment: ${configService.get('NODE_ENV')}`);
  console.log(`🗄️  PostgreSQL: ${configService.get('POSTGRES_HOST')}:${configService.get('POSTGRES_PORT')}`);
  console.log(`🍃 MongoDB: ${configService.get('MONGODB_URI')?.split('@')[1]?.split('/')[0] || 'localhost:27017'}`);
}

bootstrap().catch(err => {
  console.error('❌ Application failed to start:', err);
  process.exit(1);
});