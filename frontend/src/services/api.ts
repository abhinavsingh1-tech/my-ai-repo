import type { ApiError, Comment, Ticket, TicketStatus } from "../types/ticket";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api";

class HttpError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.code = code;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!response.ok) {
    let errorBody: ApiError | undefined;
    try {
      errorBody = (await response.json()) as ApiError;
    } catch {
      errorBody = undefined;
    }

    throw new HttpError(
      errorBody?.error.message ?? "Request failed",
      response.status,
      errorBody?.error.code
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export function getTickets(params: { keyword?: string; status?: TicketStatus }) {
  const query = new URLSearchParams();
  if (params.keyword) query.set("keyword", params.keyword);
  if (params.status) query.set("status", params.status);
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return request<Ticket[]>(`/tickets${suffix}`);
}

export function createTicket(payload: {
  title: string;
  description: string;
  createdBy: number;
  assignedTo?: number;
  priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
}) {
  return request<Ticket>("/tickets", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateTicketStatus(ticketId: number, status: TicketStatus) {
  return request<Ticket>(`/tickets/${ticketId}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export function getTicketComments(ticketId: number) {
  return request<Comment[]>(`/tickets/${ticketId}/comments`);
}

export function createTicketComment(ticketId: number, payload: { message: string; createdBy: number }) {
  return request<Comment>(`/tickets/${ticketId}/comments`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}