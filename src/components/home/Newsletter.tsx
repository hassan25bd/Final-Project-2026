"use client";

import { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatus("error");
      setError(data.error ?? "Something went wrong");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl bg-gradient-to-br from-teal-700 to-teal-900 px-6 py-14 text-center shadow-lg sm:px-14">
          <span className="flex size-12 items-center justify-center rounded-full bg-white/10 text-white">
            <Mail size={22} />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Get Travel Deals in Your Inbox</h2>
            <p className="mt-3 text-sm text-teal-100 sm:text-base">
              Subscribe for early access to new tours and subscriber-only discounts. No spam, unsubscribe anytime.
            </p>
          </div>

          {status === "success" ? (
            <p className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium text-white">
              <CheckCircle2 size={18} /> You&apos;re subscribed! Watch your inbox for upcoming deals.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border-0 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <Button type="submit" variant="accent" loading={status === "loading"} className="shrink-0">
                Subscribe
              </Button>
            </form>
          )}
          {status === "error" && <p className="text-sm text-orange-200">{error}</p>}
        </div>
      </Container>
    </section>
  );
}
