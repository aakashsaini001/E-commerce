const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkUser() {
  try {
    const email = 'sainiaakash@871@gmail.com';
    const user = await prisma.user.findUnique({
      where: { email }
    });
    
    if (user) {
      console.log('User found:');
      console.log('ID:', user.id);
      console.log('Email:', user.email);
      console.log('Role:', user.role);
      console.log('Hashed Password:', user.password);
    } else {
      console.log('User NOT found with email:', email);
    }
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await prisma.$disconnect();
  }
}

checkUser();
