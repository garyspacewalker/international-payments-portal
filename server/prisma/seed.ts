import { PrismaClient, Role } from '@prisma/client';
import argon2 from 'argon2';


const prisma = new PrismaClient();


async function run() {
const password = await argon2.hash('Dev@Password123!');


await prisma.user.upsert({
where: { idNumber: '8001015009087' },
update: {},
create: {
fullName: 'Staff Member',
idNumber: '8001015009087',
accountNumber: '999999999999',
passwordHash: password,
role: Role.STAFF,
},
});


await prisma.user.upsert({
where: { idNumber: '9001015009088' },
update: {},
create: {
fullName: 'Example Customer',
idNumber: '9001015009088',
accountNumber: '123456789012',
passwordHash: password,
role: Role.CUSTOMER,
},
});


console.log('Seed complete');
}


run().finally(() => prisma.$disconnect());