/// <reference types="node" />
// Cria (ou promove) o primeiro GYM_LEADER, que é quem pode alterar papéis.
// Rodar com: npx prisma db seed   (usa SEED_ADMIN_* do .env)
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!email || !password || password.length < 8) {
    throw new Error(
      'Defina SEED_ADMIN_EMAIL e SEED_ADMIN_PASSWORD (mín. 8 caracteres) no .env',
    );
  }

  const leader = await prisma.trainer.upsert({
    where: { email },
    update: { role: 'GYM_LEADER' },
    create: {
      name: process.env.SEED_ADMIN_NAME ?? 'Brock',
      email,
      city: process.env.SEED_ADMIN_CITY ?? 'Pewter City',
      passwordHash: await bcrypt.hash(password, 10),
      role: 'GYM_LEADER',
    },
  });

  console.log(`GYM_LEADER pronto: ${leader.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
