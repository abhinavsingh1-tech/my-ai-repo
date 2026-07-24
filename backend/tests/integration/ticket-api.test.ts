import { TicketStatus } from "@prisma/client";
import request from "supertest";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";

import { prisma } from "../../src/lib/prisma.js";
import { createApp } from "../../src/app.js";
import { initializeDatabase } from "../../prisma/init-db.js";

const app = createApp();

async function seedUsers() {
  await prisma.user.createMany({
    data: [
      { name: "Alice Agent", email: "alice.test@example.com" },
      { name: "Bob Builder", email: "bob.test@example.com" },
    ],
  });

  return prisma.user.findMany({
    orderBy: { id: "asc" },
  });
}

describe("Ticket API", () => {
  beforeAll(async () => {
    await initializeDatabase(prisma);
  });

  beforeEach(async () => {
    await prisma.comment.deleteMany();
    await prisma.ticket.deleteMany();
    await prisma.user.deleteMany();
  });

  it("creates and reads a ticket", async () => {
    const users = await seedUsers();

    const createResponse = await request(app).post("/api/tickets").send({
      title: "Cannot login",
      description: "I am blocked from logging in",
      createdById: users[0].id,
    });

    expect(createResponse.status).toBe(201);
    expect(createResponse.body.status).toBe("OPEN");

    const getResponse = await request(app).get(`/api/tickets/${createResponse.body.id}`);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.title).toBe("Cannot login");
  });

  it("enforces status transitions", async () => {
    const users = await seedUsers();

    const createResponse = await request(app).post("/api/tickets").send({
      title: "Crash issue",
      description: "The app crashes",
      createdById: users[0].id,
    });

    const invalidTransition = await request(app)
      .patch(`/api/tickets/${createResponse.body.id}`)
      .send({ status: TicketStatus.RESOLVED });

    expect(invalidTransition.status).toBe(409);
    expect(invalidTransition.body.error.code).toBe("INVALID_STATUS_TRANSITION");
  });

  it("supports keyword search and status filter", async () => {
    const users = await seedUsers();

    await request(app).post("/api/tickets").send({
      title: "Billing mismatch",
      description: "Invoice amount is wrong",
      createdById: users[0].id,
      status: TicketStatus.OPEN,
    });

    await request(app).post("/api/tickets").send({
      title: "Closed request",
      description: "Resolved already",
      createdById: users[1].id,
      status: TicketStatus.CLOSED,
    });

    const response = await request(app).get("/api/tickets").query({ keyword: "Billing", status: "OPEN" });
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].title).toContain("Billing");
  });

  it("adds and lists comments", async () => {
    const users = await seedUsers();

    const ticket = await request(app).post("/api/tickets").send({
      title: "Password reset",
      description: "Need reset link",
      createdById: users[0].id,
    });

    const comment = await request(app)
      .post(`/api/tickets/${ticket.body.id}/comments`)
      .send({ body: "Looking into this now", authorId: users[1].id });

    expect(comment.status).toBe(201);

    const list = await request(app).get(`/api/tickets/${ticket.body.id}/comments`);
    expect(list.status).toBe(200);
    expect(list.body).toHaveLength(1);
    expect(list.body[0].body).toBe("Looking into this now");
  });
});