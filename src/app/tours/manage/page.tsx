import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";
import { ManageToursClient } from "@/components/tours/ManageToursClient";

export const metadata: Metadata = {
  title: "Manage Tours — Wanderly",
};

export default function ManageToursPage() {
  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Manage Tours</h1>
            <p className="mt-2 text-slate-500">View, track and remove the tour packages you&apos;ve listed.</p>
          </div>
          <LinkButton href="/tours/add" variant="accent">
            Add New Tour
          </LinkButton>
        </div>

        <ManageToursClient />
      </Container>
    </div>
  );
}
