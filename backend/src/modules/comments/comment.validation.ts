import { z } from "zod";

export const createCommentSchema = z.object({
  message: z.string().min(1).max(3000),
  createdBy: z.coerce.number().int().positive(),
});