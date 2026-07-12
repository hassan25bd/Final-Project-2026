"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { TOUR_CATEGORIES } from "@/lib/constants";

export function Hero() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category !== "all") params.set("category", category);
    router.push(`/tours?${params.toString()}`);
  };

  return (
    <section className="relative flex h-[65vh] min-h-[480px] w-full items-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2069&auto=format&fit=crop"
        alt="Aerial view of a turquoise coastline with mountains"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-slate-900/30" />

      <Container className="relative z-10">
        <div className="max-w-2xl animate-fade-in-up">
          <span className="inline-block rounded-full bg-orange-500/90 px-3 py-1 text-xs font-semibold tracking-wide text-white">
            22 curated destinations worldwide
          </span>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Explore the world, <span className="text-orange-400">one journey</span> at a time.
          </h1>
          <p className="mt-4 max-w-lg text-base text-slate-200 sm:text-lg">
            Handpicked adventure, beach, mountain, cultural, wildlife and cruise tours — planned by
            experts, loved by travelers.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="mt-8 flex w-full max-w-2xl flex-col gap-2 rounded-2xl bg-white/95 p-2.5 shadow-lg backdrop-blur sm:flex-row sm:items-center"
        >
          <div className="flex flex-1 items-center gap-2 px-3">
            <MapPin size={18} className="shrink-0 text-teal-700" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Where do you want to go?"
              className="w-full bg-transparent py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 focus:outline-none sm:border-0 sm:border-l sm:border-slate-200 sm:bg-transparent sm:rounded-none"
          >
            <option value="all">All categories</option>
            {TOUR_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            <Search size={16} />
            Search Tours
          </button>
        </form>
      </Container>
    </section>
  );
}
