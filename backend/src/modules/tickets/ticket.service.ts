import { TicketPriority, TicketStatus } from "@prisma/client";

import { AppError } from "../../shared/errors/app-error.js";
import { assertValidStatusTransition } from "../../domain/ticket-status/state-machine.js";
import { prisma } from "../../lib/prisma.js";
import { ticketRepository } from "./ticket.repository.js";

type CreateTicketInput = {
  title: string;
  description: string;
  priority?: TicketPriority;
  status?: TicketStatus;
  assignedTo?: number;
  createdBy: number;
};

type UpdateTicketInput = {
  title?: string;
  description?: string;
  priority?: TicketPriority;
  status?: TicketStatus;
  assignedTo?: number | null;
};

export const ticketService = {
  async create(input: CreateTicketInput) {
    const author = await prisma.user.findUnique({ where: { id: input.createdBy } });
    if (!author) {
      throw new AppError("Seeded user not found", 404, "USER_NOT_FOUND");
    }

    if (input.assignedTo) {
      const assignee = await prisma.user.findUnique({ where: { id: input.assignedTo } });
      if (!assignee) {
        throw new AppError("Assigned user not found", 404, "ASSIGNED_USER_NOT_FOUND");
      }
    }

    return ticketRepository.create({
      title: input.title,
      description: input.description,
      priority: input.priority ?? TicketPriority.MEDIUM,
      status: input.status ?? TicketStatus.OPEN,
      assignedToId: input.assignedTo,
      createdById: input.createdBy,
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

    if (input.assignedTo) {
      const assignee = await prisma.user.findUnique({ where: { id: input.assignedTo } });
      if (!assignee) {
        throw new AppError("Assigned user not found", 404, "ASSIGNED_USER_NOT_FOUND");
      }
    }

    if (input.status) {
      assertValidStatusTransition(current.status, input.status);
    }

    return ticketRepository.update(id, {
      title: input.title,
      description: input.description,
      priority: input.priority,
      status: input.status,
      assignedToId: input.assignedTo,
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