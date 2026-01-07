import mongoose from 'mongoose';

export const connectDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/auth_system';
    await mongoose.connect(mongoUri);
    console.log('✓ Conectado a MongoDB');
  } catch (error) {
    console.error('✗ Error al conectar a MongoDB:', error);
    process.exit(1);
  }
};
