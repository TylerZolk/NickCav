"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { TourDate } from "@/data/tourDates";

type ShowFormValues = Omit<TourDate, "id">;

const CATEGORY_LABEL: Record<TourDate["category"], string> = {
  headline: "HEADLINE",
  festival: "FESTIVAL",
  both: "HEADLINE + FESTIVAL",
  support: "SUPPORT",
};

const EMPTY_FORM: ShowFormValues = {
  date: "",
  city: "",
  venue: "",
  supportingActs: undefined,
  ticketStatus: "coming-soon",
  ticketUrl: "",
  category: "headline",
};

export function AdminDashboard({ initialShows }: { initialShows: TourDate[] }) {
  const router = useRouter();
  const [shows, setShows] = useState(initialShows);
  const [addingOpen, setAddingOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    const res = await fetch("/api/admin/shows");
    const data = await res.json();
    setShows(data.shows);
    router.refresh();
  };

  const handleCreate = async (values: ShowFormValues) => {
    setError(null);
    const res = await fetch("/api/admin/shows", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to create show.");
      return;
    }
    setAddingOpen(false);
    await refresh();
  };

  const handleUpdate = async (id: string, values: ShowFormValues) => {
    setError(null);
    const res = await fetch(`/api/admin/shows/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to update show.");
      return;
    }
    setEditingId(null);
    await refresh();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this show?")) return;
    setError(null);
    const res = await fetch(`/api/admin/shows/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Failed to delete show.");
      return;
    }
    await refresh();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <main className="min-h-screen bg-ink px-4 py-10 text-bone sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          <h1 className="text-display text-3xl">UPCOMING SHOWS</h1>
          <button
            type="button"
            onClick={handleLogout}
            className="text-tag border border-bone/25 px-4 py-2 text-xs text-bone-dim transition-colors hover:border-acid hover:text-acid"
          >
            LOG OUT
          </button>
        </div>

        {error && (
          <p className="mt-4 border border-red-400/40 bg-red-400/10 px-4 py-2 text-sm text-red-300">{error}</p>
        )}

        <div className="mt-8">
          {addingOpen ? (
            <ShowForm
              initial={EMPTY_FORM}
              submitLabel="ADD SHOW"
              onCancel={() => setAddingOpen(false)}
              onSubmit={handleCreate}
            />
          ) : (
            <button
              type="button"
              onClick={() => setAddingOpen(true)}
              className="text-tag border border-bone/25 px-4 py-2 text-xs text-bone transition-colors hover:border-acid hover:text-acid"
            >
              + ADD SHOW
            </button>
          )}
        </div>

        <div className="mt-10 border-t border-bone/15">
          {shows.length === 0 && <p className="text-tag py-6 text-sm text-bone-dim">No shows yet.</p>}
          {shows.map((show) =>
            editingId === show.id ? (
              <div key={show.id} className="border-b border-bone/15 py-6">
                <ShowForm
                  initial={show}
                  submitLabel="SAVE"
                  onCancel={() => setEditingId(null)}
                  onSubmit={(values) => handleUpdate(show.id, values)}
                />
              </div>
            ) : (
              <div key={show.id} className="flex items-center justify-between gap-4 border-b border-bone/15 py-4">
                <div>
                  <p className="text-display text-lg">
                    {show.date} — {show.city}
                  </p>
                  <p className="text-tag text-xs text-bone-dim">
                    {show.venue} &middot; {CATEGORY_LABEL[show.category]} &middot; {show.ticketStatus.toUpperCase()}
                    {show.supportingActs && show.supportingActs.length > 0
                      ? ` · WITH ${show.supportingActs.join(", ")}`
                      : ""}
                  </p>
                </div>
                <div className="flex shrink-0 gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingId(show.id)}
                    className="text-tag text-xs text-bone-dim hover:text-acid"
                  >
                    EDIT
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(show.id)}
                    className="text-tag text-xs text-bone-dim hover:text-red-400"
                  >
                    DELETE
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </main>
  );
}

function ShowForm({
  initial,
  submitLabel,
  onCancel,
  onSubmit,
}: {
  initial: ShowFormValues;
  submitLabel: string;
  onCancel: () => void;
  onSubmit: (values: ShowFormValues) => void | Promise<void>;
}) {
  const [date, setDate] = useState(initial.date);
  const [city, setCity] = useState(initial.city);
  const [venue, setVenue] = useState(initial.venue);
  const [supportingActs, setSupportingActs] = useState((initial.supportingActs ?? []).join(", "));
  const [ticketStatus, setTicketStatus] = useState(initial.ticketStatus);
  const [ticketUrl, setTicketUrl] = useState(initial.ticketUrl ?? "");
  const [category, setCategory] = useState(initial.category);
  const [submitting, setSubmitting] = useState(false);

  const inputClass =
    "w-full border border-bone/25 bg-ink px-3 py-2 text-sm text-bone outline-none focus:border-acid";
  const labelClass = "text-tag mb-1 block text-[10px] text-bone-dim";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await onSubmit({
      date,
      city,
      venue,
      supportingActs: supportingActs
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean),
      ticketStatus,
      ticketUrl: ticketUrl.trim() || undefined,
      category,
    });
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 border border-bone/15 p-5 sm:grid-cols-2">
      <div>
        <label className={labelClass}>DATE</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>CITY</label>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Charleston, SC"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>VENUE</label>
        <input
          type="text"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          placeholder="TRIO"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>SUPPORTING ACTS (COMMA-SEPARATED)</label>
        <input
          type="text"
          value={supportingActs}
          onChange={(e) => setSupportingActs(e.target.value)}
          placeholder="Nightbrkr, Vulk"
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>TICKET STATUS</label>
        <select
          value={ticketStatus}
          onChange={(e) => setTicketStatus(e.target.value as ShowFormValues["ticketStatus"])}
          className={inputClass}
        >
          <option value="coming-soon">Coming soon</option>
          <option value="on-sale">On sale</option>
          <option value="sold-out">Sold out</option>
        </select>
      </div>
      <div>
        <label className={labelClass}>CATEGORY</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as ShowFormValues["category"])}
          className={inputClass}
        >
          <option value="headline">Headline</option>
          <option value="festival">Festival</option>
          <option value="both">Headline + Festival</option>
          <option value="support">Support</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>TICKET URL (OPTIONAL)</label>
        <input
          type="url"
          value={ticketUrl}
          onChange={(e) => setTicketUrl(e.target.value)}
          placeholder="https://tickets.example.com/..."
          className={inputClass}
        />
      </div>

      <div className="flex gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={submitting}
          className="text-tag border border-bone/25 bg-acid px-5 py-2 text-xs text-ink transition-colors hover:bg-bone disabled:opacity-50"
        >
          {submitting ? "SAVING…" : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="text-tag border border-bone/25 px-5 py-2 text-xs text-bone-dim hover:text-bone"
        >
          CANCEL
        </button>
      </div>
    </form>
  );
}
