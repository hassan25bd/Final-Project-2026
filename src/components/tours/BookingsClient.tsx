"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Users, PlaneTakeoff } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { Booking } from "@/types";

export function BookingsClient() {
  const [bookings, setBookings] = useState<Booking[] | null>(null);

  useEffect(() => {
    fetch("/api/bookings")
      .then((res) => res.json())
      .then((data) => setBookings(data.bookings ?? []));
  }, []);

  if (!bookings) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-100" />
        ))}
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 py-20 text-center">
        <PlaneTakeoff size={32} className="text-slate-300" />
        <p className="text-sm font-medium text-slate-600">You haven&apos;t booked any tours yet.</p>
        <LinkButton href="/tours" size="sm">
          Browse Tours
        </LinkButton>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {bookings.map((booking) => (
        <div
          key={booking._id}
          className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
        >
          {booking.tour && (
            <Link href={`/tours/${booking.tour.slug}`} className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl sm:w-36">
              <Image src={booking.tour.images[0]} alt={booking.tour.title} fill className="object-cover" />
            </Link>
          )}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={booking.tour ? `/tours/${booking.tour.slug}` : "#"}
                className="font-semibold text-slate-900 hover:text-teal-700"
              >
                {booking.tour?.title ?? "Tour no longer available"}
              </Link>
              <Badge tone={booking.status === "confirmed" ? "success" : "neutral"}>{booking.status}</Badge>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <CalendarDays size={13} />
                {new Date(booking.travelDate).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Users size={13} /> {booking.travelers} traveler{booking.travelers > 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
