import mongoose from 'mongoose';
import app from './app';
import { config } from './config';

const startServer = async () => {
  try {
    console.log('Connecting to MongoDB Database...');
    await mongoose.connect(config.mongoUri);
    console.log('Successfully connected to MongoDB Database.');

    app.listen(config.port, () => {
      console.log(`================================================`);
      console.log(`  Hermes Admin Service microservice holds active  `);
      console.log(`  Express listener on port: ${config.port}           `);
      console.log(`  Environment: ${config.nodeEnv}                     `);
      console.log(`================================================`);
    });
  } catch (err) {
    console.error('CRITICAL ERROR: Failed to boot microservice server:', err);
    process.exit(1);
  }
};

startServer();
