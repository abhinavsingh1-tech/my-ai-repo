import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

import {
  createTicket,
  createTicketComment,
  getTicketComments,
  getTickets,
  updateTicketStatus,
} from "./services/api";
import type { Comment, Ticket, TicketStatus } from "./types/ticket";
import "./App.css";

const STATUSES: TicketStatus[] = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED", "CANCELLED"];
type ToastKind = "success" | "error" | "info";

type Toast = {
  message: string;
  kind: ToastKind;
};

function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | TicketStatus>("ALL");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [creatorId, setCreatorId] = useState("1");

  const [commentText, setCommentText] = useState("");
  const [commentAuthorId, setCommentAuthorId] = useState("2");

  const selectedTicketId = selectedTicket?.id;

  function showToast(message: string, kind: ToastKind = "info") {
    setToast({ message, kind });
  }

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 2800);

    return () => {
      window.clearTimeout(timer);
    };
  }, [toast]);

  async function loadTickets() {
    setLoading(true);
    setErrorMessage(null);
    try {
      const data = await getTickets({
        keyword: keyword.trim() || undefined,
        status: statusFilter === "ALL" ? undefined : statusFilter,
      });
      setTickets(data);

      if (selectedTicketId) {
        const refreshed = data.find((ticket) => ticket.id === selectedTicketId) ?? null;
        setSelectedTicket(refreshed);
      }

      return data;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to load tickets";
      setErrorMessage(message);
      showToast(message, "error");
      return [];
    } finally {
      setLoading(false);
    }
  }

  async function loadComments(ticketId: number) {
    try {
      const data = await getTicketComments(ticketId);
      setComments(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to load comments";
      setErrorMessage(message);
      showToast(message, "error");
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadTickets();
    }, 250);

    return () => {
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyword, statusFilter]);

  const ticketStats = useMemo(() => {
    const counts: Record<TicketStatus, number> = {
      OPEN: 0,
      IN_PROGRESS: 0,
      RESOLVED: 0,
      CLOSED: 0,
      CANCELLED: 0,
    };

    for (const ticket of tickets) {
      counts[ticket.status] += 1;
    }

    return counts;
  }, [tickets]);

  async function onCreateTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    try {
      await createTicket({
        title: title.trim(),
        description: description.trim(),
        createdBy: Number(creatorId),
      });

      setTitle("");
      setDescription("");
      await loadTickets();
      showToast("Ticket created", "success");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create ticket";
      setErrorMessage(message);
      showToast(message, "error");
    }
  }

  async function onChangeTicketStatus(ticket: Ticket, nextStatus: TicketStatus) {
    setErrorMessage(null);
    try {
      const fromStatus = ticket.status;
      await updateTicketStatus(ticket.id, nextStatus);
      const updatedList = await loadTickets();
      if (selectedTicket?.id === ticket.id) {
        const updated = updatedList.find((item) => item.id === ticket.id);
        setSelectedTicket(updated ?? null);
      }
      showToast(`Status updated: ${fromStatus} -> ${nextStatus}`, "success");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to update ticket status";
      setErrorMessage(message);
      showToast(message, "error");
    }
  }

  async function onSelectTicket(ticket: Ticket) {
    setSelectedTicket(ticket);
    setCommentText("");
    await loadComments(ticket.id);
  }

  async function onCreateComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedTicket) {
      return;
    }

    setErrorMessage(null);

    try {
      await createTicketComment(selectedTicket.id, {
        message: commentText.trim(),
        createdBy: Number(commentAuthorId),
      });
      setCommentText("");
      await loadComments(selectedTicket.id);
      showToast("Comment added", "success");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to add comment";
      setErrorMessage(message);
      showToast(message, "error");
    }
  }

  return (
    <main className="layout">
      <header className="hero">
        <p className="kicker">Support Ticket Core</p>
        <h1>Support Command Desk</h1>
        <p className="subtext">Track, resolve, and discuss support tickets with seeded users only.</p>
      </header>

      {errorMessage ? <div className="error-banner">{errorMessage}</div> : null}
      {toast ? <div className={`toast toast-${toast.kind}`}>{toast.message}</div> : null}

      <section className="grid">
        <article className="panel">
          <h2>Create Ticket</h2>
          <form onSubmit={onCreateTicket} className="stack">
            <label>
              Title
              <input value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={120} />
            </label>
            <label>
              Description
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                required
                maxLength={5000}
              />
            </label>
            <label>
              Creator ID
              <input
                type="number"
                min="1"
                value={creatorId}
                onChange={(event) => setCreatorId(event.target.value)}
                required
              />
            </label>
            <button type="submit">Create</button>
          </form>
        </article>

        <article className="panel">
          <h2>Search and Filter</h2>
          <div className="filters">
            <label>
              Keyword
              <input value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Billing, login..." />
            </label>
            <label>
              Status
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value as "ALL" | TicketStatus)}
              >
                <option value="ALL">All</option>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="toolbar">
            <button type="button" onClick={loadTickets} disabled={loading}>
              {loading ? "Refreshing..." : "Apply"}
            </button>
          </div>
          <div className="stats">
            {STATUSES.map((status) => (
              <span key={status} className="chip">
                {status}: {ticketStats[status]}
              </span>
            ))}
          </div>
        </article>
      </section>

      <section className="grid two-col">
        <article className="panel">
          <h2>Tickets</h2>
          <ul className="ticket-list">
            {tickets.map((ticket) => (
              <li
                key={ticket.id}
                className={`ticket ${selectedTicket?.id === ticket.id ? "selected" : ""}`}
                onClick={() => onSelectTicket(ticket)}
              >
                <div>
                  <strong>#{ticket.id}</strong> {ticket.title}
                  <p>{ticket.description}</p>
                  <small>By {ticket.createdBy.name}</small>
                </div>
                <label>
                  Status
                  <select
                    value={ticket.status}
                    onChange={(event) => onChangeTicketStatus(ticket, event.target.value as TicketStatus)}
                    onClick={(event) => event.stopPropagation()}
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
              </li>
            ))}
          </ul>
        </article>

        <article className="panel">
          <h2>Comments</h2>
          {selectedTicket ? (
            <>
              <p className="selected-ticket-title">Ticket #{selectedTicket.id}: {selectedTicket.title}</p>
              <form onSubmit={onCreateComment} className="stack">
                <label>
                  Comment
                  <textarea
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                    required
                    maxLength={3000}
                  />
                </label>
                <label>
                  Author ID
                  <input
                    type="number"
                    min="1"
                    value={commentAuthorId}
                    onChange={(event) => setCommentAuthorId(event.target.value)}
                    required
                  />
                </label>
                <button type="submit">Add Comment</button>
              </form>

              <ul className="comment-list">
                {comments.map((comment) => (
                  <li key={comment.id}>
                    <p>{comment.message}</p>
                    <small>
                      {comment.createdBy.name} ({comment.createdBy.email})
                    </small>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>Select a ticket to view and add comments.</p>
          )}
        </article>
      </section>
    </main>
  );
}

export default App;
