"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <div key={item.q} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            aria-expanded={open === i}
          >
            <span className="text-sm font-semibold text-slate-900">{item.q}</span>
            <ChevronDown
              size={18}
              className={cn("shrink-0 text-slate-400 transition-transform", open === i && "rotate-180 text-teal-700")}
            />
          </button>
          {open === i && (
            <p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">{item.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}
