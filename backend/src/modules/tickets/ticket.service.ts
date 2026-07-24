import { TicketStatus } from "@prisma/client";

import { AppError } from "../../shared/errors/app-error.js";
import { assertValidStatusTransition } from "../../domain/ticket-status/state-machine.js";
import { prisma } from "../../lib/prisma.js";
import { ticketRepository } from "./ticket.repository.js";

type CreateTicketInput = {
  title: string;
  description: string;
  createdById: number;
  status?: TicketStatus;
};

type UpdateTicketInput = {
  title?: string;
  description?: string;
  status?: TicketStatus;
};

export const ticketService = {
  async create(input: CreateTicketInput) {
    const author = await prisma.user.findUnique({ where: { id: input.createdById } });
    if (!author) {
      throw new AppError("Seeded user not found", 404, "USER_NOT_FOUND");
    }

    return ticketRepository.create({
      title: input.title,
      description: input.description,
      createdById: input.createdById,
      status: input.status ?? TicketStatus.OPEN,
    });
  },

  list(filters: { keyword?: string; status?: TicketStatus }) {
    return ticketRepository.list(filters);
  },

  async getById(id: number) {
    const ticket = await ticketRepository.findById(id);
    if (!ticket) {
      throw new AppError("Ticket not found", 404, "TICKET_NOT_FOUND");
    }
    return ticket;
  },

  async update(id: number, input: UpdateTicketInput) {
    const current = await ticketRepository.findById(id);
    if (!current) {
      throw new AppError("Ticket not found", 404, "TICKET_NOT_FOUND");
    }

    if (input.status) {
      assertValidStatusTransition(current.status, input.status);
    }

    return ticketRepository.update(id, {
      title: input.title,
      description: input.description,
      status: input.status,
    });
  },

  async remove(id: number) {
    const current = await ticketRepository.findById(id);
    if (!current) {
      throw new AppError("Ticket not found", 404, "TICKET_NOT_FOUND");
    }
    await ticketRepository.remove(id);
  },
};