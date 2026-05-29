const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');

dotenv.config();
connectDB();

const seed = async () => {
  try {
    const existing = await Admin.findOne({ email: 'admin@swiftwheels.com' });
    if (existing) {
      console.log('Admin already exists');
      process.exit(0);
    }
    await Admin.create({
      username: 'admin',
      email: 'admin@swiftwheels.com',
      password: 'admin123',
    });
    console.log('Admin seeded: admin@swiftwheels.com / admin123');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
