require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log(`MySQL Connected via Prisma`);
  } catch (error) {
    console.error(`Error connecting natively: ${error.message}`);
    // DO NOT process.exit so we can at least try other methods, but we'll leave it as is.
    console.error(`Please ensure MySQL is running on localhost:3306 and has DB nextcart3d or check connection string`);
  }
};

module.exports = { connectDB, prisma };
