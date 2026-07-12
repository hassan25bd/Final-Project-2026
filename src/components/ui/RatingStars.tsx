"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function RatingStars({
  rating,
  size = 16,
  interactive = false,
  onChange,
}: {
  rating: number;
  size?: number;
  interactive?: boolean;
  onChange?: (value: number) => void;
}) {
  return (
    <div className="flex items-center gap-0.5" role={interactive ? "radiogroup" : undefined}>
      {[1, 2, 3, 4, 5].map((value) => {
        const filled = value <= Math.round(rating);
        return (
          <button
            key={value}
            type="button"
            disabled={!interactive}
            onClick={() => onChange?.(value)}
            className={cn(!interactive && "cursor-default")}
            aria-label={`${value} star${value > 1 ? "s" : ""}`}
          >
            <Star
              size={size}
              className={filled ? "fill-orange-400 text-orange-400" : "fill-none text-slate-300"}
            />
          </button>
        );
      })}
    </div>
  );
}
