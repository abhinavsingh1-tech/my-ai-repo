import type { Request, Response } from "express";

import {
  createTicketSchema,
  listTicketsQuerySchema,
  updateTicketSchema,
} from "./ticket.validation.js";
import { ticketService } from "./ticket.service.js";

export const ticketController = {
  async create(request: Request, response: Response) {
    const payload = createTicketSchema.parse(request.body);
    const ticket = await ticketService.create(payload);
    response.status(201).json(ticket);
  },

  async list(request: Request, response: Response) {
    const query = listTicketsQuerySchema.parse(request.query);
    const tickets = await ticketService.list(query);
    response.status(200).json(tickets);
  },

  async getById(request: Request, response: Response) {
    const id = Number(request.params.ticketId);
    const ticket = await ticketService.getById(id);
    response.status(200).json(ticket);
  },

  async update(request: Request, response: Response) {
    const id = Number(request.params.ticketId);
    const payload = updateTicketSchema.parse(request.body);
    const ticket = await ticketService.update(id, payload);
    response.status(200).json(ticket);
  },

  async remove(request: Request, response: Response) {
    const id = Number(request.params.ticketId);
    await ticketService.remove(id);
    response.status(204).send();
  },
};