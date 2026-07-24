import { TicketStatus } from "@prisma/client";

import { AppError } from "../../shared/errors/app-error.js";

const ALLOWED_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  OPEN: [TicketStatus.IN_PROGRESS, TicketStatus.CLOSED],
  IN_PROGRESS: [TicketStatus.RESOLVED, TicketStatus.CLOSED],
  RESOLVED: [TicketStatus.CLOSED, TicketStatus.IN_PROGRESS],
  CLOSED: [TicketStatus.IN_PROGRESS],
};

export function assertValidStatusTransition(
  from: TicketStatus,
  to: TicketStatus
) {
  if (from === to) {
    return;
  }

  const nextStates = ALLOWED_TRANSITIONS[from];
  if (!nextStates.includes(to)) {
    throw new AppError(
      `Invalid status transition from ${from} to ${to}`,
      409,
      "INVALID_STATUS_TRANSITION"
    );
  }
}

export const TicketStatuses = Object.values(TicketStatus);