"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Users, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { bookingSchema, type BookingInput } from "@/lib/validators";
import type { Tour } from "@/types";

export function BookingCard({ tour }: { tour: Tour }) {
  const { user } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { tourId: tour._id, travelers: 2, travelDate: tour.startDate.slice(0, 10) },
  });

  const openModal = () => {
    if (!user) {
      router.push(`/login?redirect=/tours/${tour.slug}`);
      return;
    }
    setSuccess(false);
    setServerError("");
    setOpen(true);
  };

  const onSubmit = async (values: BookingInput) => {
    setServerError("");
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      setServerError(data.error ?? "Something went wrong");
      return;
    }
    setSuccess(true);
    reset();
  };

  return (
    <>
      <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-teal-700">${tour.price}</span>
          <span className="text-sm text-slate-400">/ person</span>
        </div>
        <dl className="mt-4 flex flex-col gap-2 text-sm text-slate-600">
          <div className="flex items-center justify-between">
            <dt className="flex items-center gap-2 text-slate-500">
              <CalendarDays size={15} /> Next departure
            </dt>
            <dd className="font-medium">
              {new Date(tour.startDate).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="flex items-center gap-2 text-slate-500">
              <Users size={15} /> Max group size
            </dt>
            <dd className="font-medium">{tour.maxGroupSize} people</dd>
          </div>
        </dl>
        <Button onClick={openModal} fullWidth className="mt-6">
          Book This Tour
        </Button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={`Book ${tour.title}`}>
        {success ? (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <CheckCircle2 size={40} className="text-emerald-500" />
            <p className="text-sm font-medium text-slate-700">
              Booking confirmed! You can view it anytime on your{" "}
              <a href="/bookings" className="font-semibold text-teal-700">
                My Bookings
              </a>{" "}
              page.
            </p>
            <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <input type="hidden" {...register("tourId")} />
            <Input
              type="number"
              min={1}
              max={20}
              label="Number of travelers"
              error={errors.travelers?.message}
              {...register("travelers", { valueAsNumber: true })}
            />
            <Input
              type="date"
              label="Travel date"
              error={errors.travelDate?.message}
              {...register("travelDate")}
            />
            {serverError && <p className="text-xs text-red-600">{serverError}</p>}
            <Button type="submit" loading={isSubmitting} fullWidth>
              Confirm Booking
            </Button>
          </form>
        )}
      </Modal>
    </>
  );
}
