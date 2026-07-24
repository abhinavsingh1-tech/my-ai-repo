import { PrismaClient } from "@prisma/client";
import { initializeDatabase } from "./init-db.js";

const prisma = new PrismaClient();

async function main() {
  await initializeDatabase(prisma);

  const users = [
    { name: "Alice Agent", email: "alice@example.com" },
    { name: "Bob Builder", email: "bob@example.com" },
    { name: "Cara Customer", email: "cara@example.com" },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      create: user,
      update: { name: user.name },
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });