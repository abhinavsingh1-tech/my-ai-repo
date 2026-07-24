export type TicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "RESOLVED"
  | "CLOSED"
  | "CANCELLED";

export type User = {
  id: number;
  name: string;
  email: string;
};

export type Ticket = {
  id: number;
  title: string;
  description: string;
  status: TicketStatus;
  createdById: number;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
};

export type Comment = {
  id: number;
  body: string;
  ticketId: number;
  authorId: number;
  createdAt: string;
  author: User;
};

export type ApiError = {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};