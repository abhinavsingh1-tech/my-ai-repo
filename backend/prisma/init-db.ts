import { PrismaClient } from "@prisma/client";

export async function initializeDatabase(prisma: PrismaClient) {
  await prisma.$executeRawUnsafe("PRAGMA foreign_keys = ON");

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS User (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS Ticket (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'CANCELLED')),
      createdById INTEGER NOT NULL,
      createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (createdById) REFERENCES User(id) ON DELETE RESTRICT
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS Comment (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      body TEXT NOT NULL,
      ticketId INTEGER NOT NULL,
      authorId INTEGER NOT NULL,
      createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (ticketId) REFERENCES Ticket(id) ON DELETE CASCADE,
      FOREIGN KEY (authorId) REFERENCES User(id) ON DELETE RESTRICT
    );
  `);

  await prisma.$executeRawUnsafe(
    "CREATE INDEX IF NOT EXISTS idx_ticket_status ON Ticket(status);"
  );
  await prisma.$executeRawUnsafe(
    "CREATE INDEX IF NOT EXISTS idx_comment_ticket_id ON Comment(ticketId);"
  );

  // Rebuild Ticket table to ensure status constraint includes CANCELLED for existing databases.
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS Ticket_new (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'CANCELLED')),
      createdById INTEGER NOT NULL,
      createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (createdById) REFERENCES User(id) ON DELETE RESTRICT
    );
  `);
  await prisma.$executeRawUnsafe(`
    INSERT INTO Ticket_new (id, title, description, status, createdById, createdAt, updatedAt)
    SELECT id, title, description, status, createdById, createdAt, updatedAt
    FROM Ticket;
  `);
  await prisma.$executeRawUnsafe("DROP TABLE Ticket;");
  await prisma.$executeRawUnsafe("ALTER TABLE Ticket_new RENAME TO Ticket;");
  await prisma.$executeRawUnsafe(
    "CREATE INDEX IF NOT EXISTS idx_ticket_status ON Ticket(status);"
  );
}

async function main() {
  const prisma = new PrismaClient();
  await initializeDatabase(prisma);
  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});