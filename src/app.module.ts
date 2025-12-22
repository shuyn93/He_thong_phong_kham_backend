import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PostgresModule } from './database/postgres/postgres.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { MedicalFacilitiesModule } from './modules/medical-facilities/medical-facilities.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PostgresModule,
    DashboardModule,
    MedicalFacilitiesModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
