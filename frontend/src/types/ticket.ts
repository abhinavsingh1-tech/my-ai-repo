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
  role: "AGENT" | "CUSTOMER";
};

export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type Ticket = {
  id: number;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedToId: number | null;
  assignedTo: User | null;
  createdById: number;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
};

export type Comment = {
  id: number;
  ticketId: number;
  message: string;
  createdById: number;
  createdAt: string;
  createdBy: User;
};

export type ApiError = {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};