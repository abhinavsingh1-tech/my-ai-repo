import { AppError } from "../../shared/errors/app-error.js";
import { prisma } from "../../lib/prisma.js";
import { commentRepository } from "./comment.repository.js";

export const commentService = {
  async create(ticketId: number, input: { message: string; createdBy: number }) {
    const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });
    if (!ticket) {
      throw new AppError("Ticket not found", 404, "TICKET_NOT_FOUND");
    }

    const author = await prisma.user.findUnique({ where: { id: input.createdBy } });
    if (!author) {
      throw new AppError("Seeded user not found", 404, "USER_NOT_FOUND");
    }

    return commentRepository.create({
      ticketId,
      message: input.message,
      createdById: input.createdBy,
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