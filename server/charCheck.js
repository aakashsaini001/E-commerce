const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const email = 'sainiaakash@871@gmail.com';
  const user = await prisma.user.findUnique({ where: { email } });
  if (user) {
    console.log(`Length: ${user.email.length}`);
    console.log(`Email: [${user.email}]`);
    for (let i = 0; i < user.email.length; i++) {
        console.log(`${i}: ${user.email[i]} (${user.email.charCodeAt(i)})`);
    }
  } else {
    console.log('Not found');
  }
}

check().finally(() => prisma.$disconnect());
