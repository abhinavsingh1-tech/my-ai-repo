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

    const validFirst = await request(app)
      .patch(`/api/tickets/${createResponse.body.id}`)
      .send({ status: TicketStatus.IN_PROGRESS });

    expect(validFirst.status).toBe(200);

    const validSecond = await request(app)
      .patch(`/api/tickets/${createResponse.body.id}`)
      .send({ status: TicketStatus.RESOLVED });

    expect(validSecond.status).toBe(200);

    const validThird = await request(app)
      .patch(`/api/tickets/${createResponse.body.id}`)
      .send({ status: TicketStatus.CLOSED });

    expect(validThird.status).toBe(200);

    const invalidTransition = await request(app)
      .patch(`/api/tickets/${createResponse.body.id}`)
      .send({ status: TicketStatus.OPEN });

    expect(invalidTransition.status).toBe(409);
    expect(invalidTransition.body.error.code).toBe("INVALID_STATUS_TRANSITION");
  });

  it("allows cancellation only from OPEN or IN_PROGRESS", async () => {
    const users = await seedUsers();

    const openTicket = await request(app).post("/api/tickets").send({
      title: "Cancel from open",
      description: "open can cancel",
      createdById: users[0].id,
    });

    const cancelFromOpen = await request(app)
      .patch(`/api/tickets/${openTicket.body.id}`)
      .send({ status: TicketStatus.CANCELLED });
    expect(cancelFromOpen.status).toBe(200);

    const progressTicket = await request(app).post("/api/tickets").send({
      title: "Cancel from progress",
      description: "in progress can cancel",
      createdById: users[0].id,
    });

    const moveToProgress = await request(app)
      .patch(`/api/tickets/${progressTicket.body.id}`)
      .send({ status: TicketStatus.IN_PROGRESS });
    expect(moveToProgress.status).toBe(200);

    const cancelFromProgress = await request(app)
      .patch(`/api/tickets/${progressTicket.body.id}`)
      .send({ status: TicketStatus.CANCELLED });
    expect(cancelFromProgress.status).toBe(200);

    const resolvedTicket = await request(app).post("/api/tickets").send({
      title: "No cancel from resolved",
      description: "resolved cannot cancel",
      createdById: users[0].id,
    });

    await request(app)
      .patch(`/api/tickets/${resolvedTicket.body.id}`)
      .send({ status: TicketStatus.IN_PROGRESS });
    await request(app)
      .patch(`/api/tickets/${resolvedTicket.body.id}`)
      .send({ status: TicketStatus.RESOLVED });

    const cancelFromResolved = await request(app)
      .patch(`/api/tickets/${resolvedTicket.body.id}`)
      .send({ status: TicketStatus.CANCELLED });
    expect(cancelFromResolved.status).toBe(409);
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

  it("searches tickets by keyword", async () => {
    const users = await seedUsers();

    await request(app).post("/api/tickets").send({
      title: "Password recovery",
      description: "User lost access",
      createdById: users[0].id,
      status: TicketStatus.OPEN,
    });

    await request(app).post("/api/tickets").send({
      title: "Billing correction",
      description: "Invoice mismatch",
      createdById: users[1].id,
      status: TicketStatus.IN_PROGRESS,
    });

    const response = await request(app).get("/api/tickets").query({ keyword: "Password" });

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].title).toBe("Password recovery");
  });

  it("filters tickets by status", async () => {
    const users = await seedUsers();

    await request(app).post("/api/tickets").send({
      title: "Open ticket",
      description: "Open state",
      createdById: users[0].id,
      status: TicketStatus.OPEN,
    });

    await request(app).post("/api/tickets").send({
      title: "Resolved ticket",
      description: "Resolved state",
      createdById: users[1].id,
      status: TicketStatus.RESOLVED,
    });

    const response = await request(app).get("/api/tickets").query({ status: "RESOLVED" });

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].status).toBe("RESOLVED");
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

  it("rejects invalid ticket create payload", async () => {
    const users = await seedUsers();

    const response = await request(app).post("/api/tickets").send({
      title: "",
      description: "Invalid because title is empty",
      createdById: users[0].id,
    });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("rejects invalid status filter value", async () => {
    const response = await request(app).get("/api/tickets").query({ status: "INVALID" });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("rejects invalid comment payload", async () => {
    const users = await seedUsers();

    const ticket = await request(app).post("/api/tickets").send({
      title: "Comment validation",
      description: "Check comment payload",
      createdById: users[0].id,
    });

    const response = await request(app)
      .post(`/api/tickets/${ticket.body.id}/comments`)
      .send({ body: "", authorId: users[1].id });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("VALIDATION_ERROR");
  });
});