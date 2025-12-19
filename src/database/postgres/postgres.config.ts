import { databaseConfig } from '../../config/database.config';

export const postgresConfig = {
  type: 'postgres' as const,
  host: databaseConfig.postgres.host,
  port: databaseConfig.postgres.port,
  username: databaseConfig.postgres.username,
  password: databaseConfig.postgres.password,
  database: databaseConfig.postgres.database,
  synchronize: process.env.NODE_ENV !== 'production',
  logging: process.env.NODE_ENV !== 'production',
};
