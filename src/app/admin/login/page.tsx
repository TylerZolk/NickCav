"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Login failed.");
      setSubmitting(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <h1 className="text-display text-3xl text-bone">NICK CAV ADMIN</h1>
        <p className="text-tag mt-2 text-xs text-bone-dim">ENTER PASSWORD TO CONTINUE</p>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
          className="mt-6 w-full border border-bone/25 bg-ink px-4 py-3 text-bone outline-none focus:border-acid"
          placeholder="Password"
        />

        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="text-tag mt-6 w-full border border-bone/25 bg-acid px-4 py-3 text-sm text-ink transition-colors hover:bg-bone disabled:opacity-50"
        >
          {submitting ? "CHECKING…" : "LOG IN"}
        </button>
      </form>
    </main>
  );
}
