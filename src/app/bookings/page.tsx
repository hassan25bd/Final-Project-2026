import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { BookingsClient } from "@/components/tours/BookingsClient";

export const metadata: Metadata = {
  title: "My Bookings — Wanderly",
};

export default function BookingsPage() {
  return (
    <div className="py-10 sm:py-14">
      <Container className="max-w-4xl">
        <h1 className="text-3xl font-bold text-slate-900">My Bookings</h1>
        <p className="mt-2 text-slate-500">A history of every tour you&apos;ve booked through Wanderly.</p>
        <div className="mt-8">
          <BookingsClient />
        </div>
      </Container>
    </div>
  );
}
