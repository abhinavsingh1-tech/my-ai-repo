import type { Prisma, TicketStatus } from "@prisma/client";

import { prisma } from "../../lib/prisma.js";

export const ticketRepository = {
  create(data: Prisma.TicketUncheckedCreateInput) {
    return prisma.ticket.create({ data });
  },

  findById(id: number) {
    return prisma.ticket.findUnique({
      where: { id },
      include: { createdBy: true, assignedTo: true },
    });
  },

  list(filters: { keyword?: string; status?: TicketStatus }) {
    return prisma.ticket.findMany({
      where: {
        status: filters.status,
        OR: filters.keyword
          ? [
              { title: { contains: filters.keyword } },
              { description: { contains: filters.keyword } },
            ]
          : undefined,
      },
      include: {
        createdBy: true,
        assignedTo: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });
  },

  update(id: number, data: Prisma.TicketUpdateInput) {
    return prisma.ticket.update({ where: { id }, data });
  },

  remove(id: number) {
    return prisma.ticket.delete({ where: { id } });
  },
};