import { Router } from "express";

import { asyncHandler } from "../../middleware/async-handler.js";
import { ticketController } from "./ticket.controller.js";

export const ticketRouter = Router();

ticketRouter.post("/", asyncHandler(ticketController.create));
ticketRouter.get("/", asyncHandler(ticketController.list));
ticketRouter.get("/:ticketId", asyncHandler(ticketController.getById));
ticketRouter.patch("/:ticketId", asyncHandler(ticketController.update));
ticketRouter.delete("/:ticketId", asyncHandler(ticketController.remove));