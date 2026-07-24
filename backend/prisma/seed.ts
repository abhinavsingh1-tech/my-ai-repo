import { PrismaClient } from "@prisma/client";
import { getDatabaseUrl } from "../src/lib/database-url.js";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: getDatabaseUrl(),
    },
  },
});

async function main() {
  const users = [
    { name: "Alice Agent", email: "alice@example.com", role: "AGENT" as const },
    { name: "Bob Builder", email: "bob@example.com", role: "AGENT" as const },
    { name: "Cara Customer", email: "cara@example.com", role: "CUSTOMER" as const },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      create: user,
      update: { name: user.name, role: user.role },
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