import { AppError } from "../../shared/errors/app-error.js";
import { prisma } from "../../lib/prisma.js";
import { commentRepository } from "./comment.repository.js";

export const commentService = {
  async create(ticketId: number, input: { body: string; authorId: number }) {
    const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });
    if (!ticket) {
      throw new AppError("Ticket not found", 404, "TICKET_NOT_FOUND");
    }

    const author = await prisma.user.findUnique({ where: { id: input.authorId } });
    if (!author) {
      throw new AppError("Seeded user not found", 404, "USER_NOT_FOUND");
    }

    return commentRepository.create({
      ticketId,
      body: input.body,
      authorId: input.authorId,
    });
  },

  async listByTicket(ticketId: number) {
    const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });
    if (!ticket) {
      throw new AppError("Ticket not found", 404, "TICKET_NOT_FOUND");
    }

    return commentRepository.listByTicket(ticketId);
  },
};