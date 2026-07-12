"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { TourCard } from "@/components/tours/TourCard";
import { TourFilters, type TourFilterState } from "@/components/tours/TourFilters";
import { SkeletonCard } from "@/components/ui/SkeletonCard";
import { Pagination } from "@/components/ui/Pagination";
import type { PaginatedResult, Tour } from "@/types";

const PAGE_SIZE = 8;

export function ExploreClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<TourFilterState>({
    q: searchParams.get("q") ?? "",
    category: searchParams.get("category") ?? "all",
    minPrice: searchParams.get("minPrice") ?? "",
    maxPrice: searchParams.get("maxPrice") ?? "",
    sort: searchParams.get("sort") ?? "newest",
  });
  const [page, setPage] = useState(Number(searchParams.get("page") ?? 1));

  // Track the query each response belongs to, so "loading" can be derived
  // instead of tracked with a separate, racy setState-in-effect flag.
  const [response, setResponse] = useState<{ query: string; data: PaginatedResult<Tour> } | null>(null);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (filters.category !== "all") params.set("category", filters.category);
    if (filters.minPrice) params.set("minPrice", filters.minPrice);
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
    params.set("sort", filters.sort);
    params.set("page", String(page));
    params.set("limit", String(PAGE_SIZE));
    return params.toString();
  }, [filters, page]);

  useEffect(() => {
    router.replace(`/tours?${queryString}`, { scroll: false });
  }, [queryString, router]);

  useEffect(() => {
    let ignore = false;
    fetch(`/api/tours?${queryString}`)
      .then((res) => res.json())
      .then((data) => {
        if (!ignore) setResponse({ query: queryString, data });
      });
    return () => {
      ignore = true;
    };
  }, [queryString]);

  const loading = response?.query !== queryString;
  const result = response?.data ?? null;

  const handleFilterChange = (next: Partial<TourFilterState>) => {
    setFilters((prev) => ({ ...prev, ...next }));
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-6">
      <TourFilters filters={filters} onChange={handleFilterChange} />

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : result && result.items.length > 0 ? (
        <>
          <p className="text-sm text-slate-500">
            Showing {result.items.length} of {result.total} tour{result.total === 1 ? "" : "s"}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {result.items.map((tour) => (
              <TourCard key={tour._id} tour={tour} />
            ))}
          </div>
          <div className="pt-4">
            <Pagination page={result.page} totalPages={result.totalPages} onChange={setPage} />
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 py-20 text-center">
          <SearchX size={32} className="text-slate-300" />
          <p className="text-sm font-medium text-slate-600">No tours match your filters.</p>
          <p className="text-xs text-slate-400">Try adjusting your search or price range.</p>
        </div>
      )}
    </div>
  );
}
