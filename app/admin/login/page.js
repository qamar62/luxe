"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.push("/admin");
        router.refresh();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Login failed.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blush-50 via-ivory to-blush-100 px-6">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-3xl bg-ivory/90 p-8 shadow-soft ring-1 ring-gold/20 backdrop-blur"
      >
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-blush-100 text-gold-dark">
            <Lock size={22} />
          </div>
          <h1 className="font-serif text-2xl font-semibold text-charcoal">
            Luxe <span className="text-gold-gradient">By Rahmah</span>
          </h1>
          <p className="mt-1 text-sm text-charcoal/60">Admin sign in</p>
        </div>

        <label className="block text-sm font-medium text-charcoal/80">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
          className="mt-2 w-full rounded-xl border border-gold/30 bg-white px-4 py-3 text-charcoal outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
          placeholder="Enter admin password"
        />

        {error && (
          <p className="mt-3 rounded-lg bg-blush-100 px-3 py-2 text-sm text-blush-500">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-5 w-full rounded-full bg-gradient-to-r from-gold-dark to-gold py-3 text-sm font-medium text-ivory transition hover:scale-[1.02] disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
