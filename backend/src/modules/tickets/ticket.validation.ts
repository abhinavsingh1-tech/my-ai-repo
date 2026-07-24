import { z } from "zod";

const statusEnum = z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED", "CANCELLED"]);

export const createTicketSchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().min(1).max(5000),
  createdById: z.coerce.number().int().positive(),
  status: statusEnum.optional(),
});

export const updateTicketSchema = z
  .object({
    title: z.string().min(1).max(120).optional(),
    description: z.string().min(1).max(5000).optional(),
    status: statusEnum.optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided",
  });

export const listTicketsQuerySchema = z.object({
  keyword: z.string().trim().min(1).optional(),
  status: statusEnum.optional(),
});