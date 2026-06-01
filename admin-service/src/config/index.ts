import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config();

const requiredEnv = [
  'MONGODB_URI',
  'JWT_SECRET',
  'AZURE_STORAGE_CONNECTION_STRING'
];

// Validate required environment variables in production
if (process.env.NODE_ENV === 'production') {
  for (const env of requiredEnv) {
    if (!process.env[env]) {
      throw new Error(`CRITICAL CONFIG ERROR: Missing required environment variable '${env}'`);
    }
  }
}

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/hermes-admin',
  jwtSecret: process.env.JWT_SECRET || 'fallback-local-jwt-secret-key-do-not-use-in-prod',
  azureStorageConnectionString: process.env.AZURE_STORAGE_CONNECTION_STRING || '',
  azureStorageContainer: process.env.AZURE_STORAGE_CONTAINER || 'insurance-documents',
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000'
};
