import { Router } from "express";

import { asyncHandler } from "../../middleware/async-handler.js";
import { commentController } from "./comment.controller.js";

export const commentRouter = Router({ mergeParams: true });

commentRouter.get("/", asyncHandler(commentController.listByTicket));
commentRouter.post("/", asyncHandler(commentController.create));