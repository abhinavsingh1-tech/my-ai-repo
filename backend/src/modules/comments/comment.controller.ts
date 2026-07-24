import type { Request, Response } from "express";

import { commentService } from "./comment.service.js";
import { createCommentSchema } from "./comment.validation.js";

export const commentController = {
  async create(request: Request, response: Response) {
    const ticketId = Number(request.params.ticketId);
    const payload = createCommentSchema.parse(request.body);
    const comment = await commentService.create(ticketId, payload);
    response.status(201).json(comment);
  },

  async listByTicket(request: Request, response: Response) {
    const ticketId = Number(request.params.ticketId);
    const comments = await commentService.listByTicket(ticketId);
    response.status(200).json(comments);
  },
};