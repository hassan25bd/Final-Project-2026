import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ExploreClient } from "@/components/tours/ExploreClient";

export const metadata: Metadata = {
  title: "Explore Tours — Wanderly",
  description: "Search, filter and sort handpicked tour packages across the globe.",
};

export default function ToursPage() {
  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Explore Tours</h1>
          <p className="mt-2 text-slate-500">
            Search and filter through our full catalog of adventure, beach, mountain, cultural,
            wildlife and cruise packages.
          </p>
        </div>

        <Suspense fallback={<div className="h-96" />}>
          <ExploreClient />
        </Suspense>
      </Container>
    </div>
  );
}
