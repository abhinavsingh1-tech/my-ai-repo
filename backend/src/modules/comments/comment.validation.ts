import { z } from "zod";

export const createCommentSchema = z.object({
  body: z.string().min(1).max(3000),
  authorId: z.coerce.number().int().positive(),
});