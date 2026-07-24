import { prisma } from "../../lib/prisma.js";

export const commentRepository = {
  create(input: { ticketId: number; body: string; authorId: number }) {
    return prisma.comment.create({
      data: input,
      include: {
        author: true,
      },
    });
  },

  listByTicket(ticketId: number) {
    return prisma.comment.findMany({
      where: { ticketId },
      include: {
        author: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    });
  },
};