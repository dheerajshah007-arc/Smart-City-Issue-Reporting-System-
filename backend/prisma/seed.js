import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  /* Seed departments (skip if already exist) */
  const departments = ['Water', 'Electricity', 'Waste'];

  for (const name of departments) {
    const existing = await prisma.departments.findFirst({ where: { name } });
    if (!existing) {
      await prisma.departments.create({ data: { name } });
      console.log(`Created department: ${name}`);
    } else {
      console.log(`Department already exists: ${name}`);
    }
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
