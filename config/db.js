
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error('MONGO_URI environment variable is missing');
    }

    // Debug MongoDB URI without exposing credentials
    try {
      const parsed = new URL(uri);

      console.log('MongoDB URI diagnostics:');
      console.log('Hostname:', parsed.hostname);
      console.log('Database:', parsed.pathname);
      console.log('Username present:', Boolean(parsed.username));
      console.log('Password present:', Boolean(parsed.password));
    } catch (parseError) {
      console.error('MongoDB URI parsing failed:', parseError.message);
      throw parseError;
    }

    const conn = await mongoose.connect(uri);

    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
