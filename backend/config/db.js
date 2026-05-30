const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce';
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection FAILED: ${error.message}`);
    console.error('👉 Make sure MongoDB is running! Start it with: mongod');
    process.exit(1);
  }
};

module.exports = connectDB;
