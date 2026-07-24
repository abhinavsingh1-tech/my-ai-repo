import cors from "cors";
import express from "express";

import { commentRouter } from "./modules/comments/comment.routes.js";
import { ticketRouter } from "./modules/tickets/ticket.routes.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_request, response) => {
    response.status(200).json({ status: "ok" });
  });

  app.use("/api/tickets", ticketRouter);
  app.use("/api/tickets/:ticketId/comments", commentRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}