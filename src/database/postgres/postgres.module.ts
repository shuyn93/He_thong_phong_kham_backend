import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from '../../config/database.config';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: databaseConfig.postgres.host,
      port: databaseConfig.postgres.port,
      username: databaseConfig.postgres.username,
      password: databaseConfig.postgres.password,
      database: databaseConfig.postgres.database,
      synchronize: process.env.NODE_ENV !== 'production',
      logging: process.env.NODE_ENV !== 'production',
    }),
  ],
})
export class PostgresModule {}
