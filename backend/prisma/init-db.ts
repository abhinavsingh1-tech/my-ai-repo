import { PrismaClient } from "@prisma/client";
import { getDatabaseUrl } from "../src/lib/database-url.js";

export async function initializeDatabase(prisma: PrismaClient) {
  await prisma.$executeRawUnsafe("PRAGMA foreign_keys = ON");

  await prisma.$executeRawUnsafe('DROP TABLE IF EXISTS "Comment";');
  await prisma.$executeRawUnsafe('DROP TABLE IF EXISTS "Ticket";');
  await prisma.$executeRawUnsafe('DROP TABLE IF EXISTS "User";');

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "User" (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL DEFAULT 'CUSTOMER' CHECK (role IN ('AGENT', 'CUSTOMER')),
      createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Ticket" (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      priority TEXT NOT NULL DEFAULT 'MEDIUM' CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH', 'URGENT')),
      status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'CANCELLED')),
      assignedToId INTEGER,
      createdById INTEGER NOT NULL,
      createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (assignedToId) REFERENCES "User"(id) ON DELETE SET NULL,
      FOREIGN KEY (createdById) REFERENCES "User"(id) ON DELETE RESTRICT
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Comment" (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticketId INTEGER NOT NULL,
      message TEXT NOT NULL,
      createdById INTEGER NOT NULL,
      createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (ticketId) REFERENCES "Ticket"(id) ON DELETE CASCADE,
      FOREIGN KEY (createdById) REFERENCES "User"(id) ON DELETE RESTRICT
    );
  `);

  await prisma.$executeRawUnsafe(
    'CREATE INDEX IF NOT EXISTS "idx_ticket_status" ON "Ticket"(status);'
  );
  await prisma.$executeRawUnsafe(
    'CREATE INDEX IF NOT EXISTS "idx_comment_ticket_id" ON "Comment"(ticketId);'
  );
}

async function main() {
  const prisma = new PrismaClient({
    datasources: {
      db: {
        url: getDatabaseUrl(),
      },
    },
  });
  await initializeDatabase(prisma);
  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});