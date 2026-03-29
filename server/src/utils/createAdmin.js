const dotenv = require('dotenv');
dotenv.config({ path: './.env' });
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');

dotenv.config({ path: './.env' });

const createAdmin = async () => {
  try {
    await prisma.$connect();
    console.log('Connected to MySQL via Prisma for admin creation...');

    const existingAdmin = await prisma.user.findUnique({ where: { email: 'sainiaakash@gmail.com' } });
    if (existingAdmin) {
      console.log('Admin already exists.');
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Aakash@2004', salt);

    await prisma.user.create({
      data: {
        name: 'System Admin',
        email: 'sainiaakash@gmail.com',
        password: hashedPassword,
        role: 'admin'
      }
    });

    console.log('Admin created: sainiaakash@gmail.com / Aakash@2004');
    process.exit(0);
  } catch (error) {
    console.error('Admin creation failed:', error);
    process.exit(1);
  }
};

createAdmin();
