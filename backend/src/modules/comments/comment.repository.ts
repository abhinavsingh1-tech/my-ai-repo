import { prisma } from "../../lib/prisma.js";

export const commentRepository = {
  create(input: { ticketId: number; message: string; createdById: number }) {
    return prisma.comment.create({
      data: input,
      include: {
        createdBy: true,
      },
    });
  },

  listByTicket(ticketId: number) {
    return prisma.comment.findMany({
      where: { ticketId },
      include: {
        createdBy: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    });
  },
};