import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { FaqAccordion } from "@/components/misc/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ — Wanderly",
  description: "Answers to common questions about booking, payments, cancellations and accounts on Wanderly.",
};

const groups = [
  {
    title: "Booking",
    items: [
      {
        q: "How far in advance should I book a tour?",
        a: "We recommend booking at least 4-6 weeks before your travel date to guarantee availability, especially for small-group tours during peak season.",
      },
      {
        q: "How do I know a tour has availability?",
        a: "Each tour page shows the next scheduled departure date and maximum group size. If a date has already reached capacity, our team will contact you to reschedule.",
      },
      {
        q: "Can I book for a group?",
        a: "Yes — set the number of travelers when booking. For groups larger than the listed maximum, contact us directly and we'll arrange a private departure.",
      },
    ],
  },
  {
    title: "Payments & Pricing",
    items: [
      {
        q: "What's included in the tour price?",
        a: "Each tour lists exactly what's included and excluded on its details page — typically accommodation, guided activities and local transport are included, while flights and personal expenses are not.",
      },
      {
        q: "Are there any hidden fees?",
        a: "No. The price shown on each tour card and details page is the full per-person price before any optional add-ons you choose separately.",
      },
    ],
  },
  {
    title: "Cancellations & Changes",
    items: [
      {
        q: "Can I reschedule or cancel my booking?",
        a: "Yes. Bookings can be rescheduled free of charge up to 7 days before departure. Reach out through the Contact page with your booking details to make changes.",
      },
      {
        q: "What happens if a tour is cancelled by the operator?",
        a: "In the rare case an operator cancels a departure, we'll help you rebook an alternative date or tour of equivalent value.",
      },
    ],
  },
  {
    title: "Account & Listings",
    items: [
      {
        q: "Do I need an account to browse tours?",
        a: "No — browsing and viewing tour details is open to everyone. You'll only need an account to book a tour, leave a review, or list your own tour package.",
      },
      {
        q: "How do I list my own tour?",
        a: "Create a free account, then visit the Add Tour page from the navigation menu. Fill in the details and submit — your listing will be visible immediately under Manage Tours.",
      },
      {
        q: "Can I edit or remove a tour I've listed?",
        a: "Yes. Visit Manage Tours to view every package you've listed and remove any that are no longer available.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="py-10 sm:py-14">
      <Container className="max-w-3xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h1>
          <p className="mt-3 text-slate-500">Everything you need to know before booking with Wanderly.</p>
        </div>

        <div className="mt-10 flex flex-col gap-10">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-4 text-lg font-bold text-slate-900">{group.title}</h2>
              <FaqAccordion items={group.items} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
