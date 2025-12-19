export const databaseConfig = {
  postgres: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'clinic_db',
  },
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/clinic_db',
  },
};
