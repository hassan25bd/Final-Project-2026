"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

const faqs = [
  {
    q: "How far in advance should I book a tour?",
    a: "We recommend booking at least 4-6 weeks before your travel date to guarantee availability, especially for small-group tours during peak season.",
  },
  {
    q: "Can I reschedule or cancel my booking?",
    a: "Yes. Bookings can be rescheduled free of charge up to 7 days before departure. Reach out through your account or the Contact page to make changes.",
  },
  {
    q: "What's included in the tour price?",
    a: "Each tour lists exactly what's included and excluded on its details page — typically accommodation, guided activities and transport are included, while flights and personal expenses are not.",
  },
  {
    q: "Do I need to create an account to browse tours?",
    a: "No — browsing and viewing tour details is open to everyone. You'll only need an account to book a tour, leave a review, or list your own tour package.",
  },
];

export function FaqPreview() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="mt-3 text-slate-500">Quick answers to the questions we hear most.</p>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={open === i}
              >
                <span className="text-sm font-semibold text-slate-900">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={cn("shrink-0 text-slate-400 transition-transform", open === i && "rotate-180 text-teal-700")}
                />
              </button>
              {open === i && (
                <p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Still have questions?{" "}
          <Link href="/faq" className="font-semibold text-teal-700 hover:text-teal-800">
            Visit our full FAQ
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-teal-700 hover:text-teal-800">
            contact us
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
