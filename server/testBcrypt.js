const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testPassword() {
  const email = 'sainiaakash@871@gmail.com';
  const password = 'Aakash@2004';
  
  const user = await prisma.user.findUnique({ where: { email } });
  if (user) {
    const isMatch = await bcrypt.compare(password, user.password);
    console.log('Password match:', isMatch);
  } else {
    console.log('User not found');
  }
}

testPassword();
