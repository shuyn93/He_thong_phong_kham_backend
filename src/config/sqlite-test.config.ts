import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const getSqliteTestConfig = (): TypeOrmModuleOptions => ({
  type: 'sqlite',
  database: ':memory:',
  entities: [__dirname + '/../../**/*.entity{.ts,.js}'],
  synchronize: true,
  logging: false,
  dropSchema: true,
});
