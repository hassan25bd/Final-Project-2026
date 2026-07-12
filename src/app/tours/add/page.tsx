import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { AddTourForm } from "@/components/tours/AddTourForm";

export const metadata: Metadata = {
  title: "Add a Tour — Wanderly",
};

export default function AddTourPage() {
  return (
    <div className="py-10 sm:py-14">
      <Container className="max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900">Add a New Tour</h1>
        <p className="mt-2 text-slate-500">
          List a tour package for travelers to discover and book on Wanderly.
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <AddTourForm />
        </div>
      </Container>
    </div>
  );
}
