"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { TOUR_CATEGORIES } from "@/lib/constants";

export interface TourFilterState {
  q: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
}

export function TourFilters({
  filters,
  onChange,
}: {
  filters: TourFilterState;
  onChange: (next: Partial<TourFilterState>) => void;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input
            value={filters.q}
            onChange={(e) => onChange({ q: e.target.value })}
            placeholder="Search by title or location"
            className="pl-10"
            aria-label="Search tours"
          />
        </div>

        <Select
          value={filters.category}
          onChange={(e) => onChange({ category: e.target.value })}
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          {TOUR_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>

        <Input
          type="number"
          min={0}
          value={filters.minPrice}
          onChange={(e) => onChange({ minPrice: e.target.value })}
          placeholder="Min price"
          aria-label="Minimum price"
        />

        <Input
          type="number"
          min={0}
          value={filters.maxPrice}
          onChange={(e) => onChange({ maxPrice: e.target.value })}
          placeholder="Max price"
          aria-label="Maximum price"
        />

        <Select
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
          aria-label="Sort tours"
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </Select>
      </div>
    </div>
  );
}
