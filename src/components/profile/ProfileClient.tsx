"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Compass, CalendarCheck, LogOut, Mail, ShieldCheck } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { LinkButton, Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function ProfileClient() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [tourCount, setTourCount] = useState<number | null>(null);
  const [bookingCount, setBookingCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/tours/mine")
      .then((res) => res.json())
      .then((data) => setTourCount(data.tours?.length ?? 0));
    fetch("/api/bookings")
      .then((res) => res.json())
      .then((data) => setBookingCount(data.bookings?.length ?? 0));
  }, []);

  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-teal-700 text-2xl font-semibold text-white">
            {initials}
          </span>
          <div className="flex-1">
            <div className="flex flex-col items-center gap-2 sm:flex-row">
              <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
              <Badge tone={user.role === "admin" ? "accent" : "brand"}>
                {user.role === "admin" ? "Admin" : "Traveler"}
              </Badge>
            </div>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-slate-500 sm:justify-start">
              <Mail size={14} />
              {user.email}
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="shrink-0">
            <LogOut size={15} />
            Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <Compass size={20} />
          </span>
          <div>
            <p className="text-2xl font-bold text-slate-900">{tourCount ?? "–"}</p>
            <p className="text-sm text-slate-500">
              {user.role === "admin" ? "Tours listed on Wanderly" : "Tours you've listed"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
            <CalendarCheck size={20} />
          </span>
          <div>
            <p className="text-2xl font-bold text-slate-900">{bookingCount ?? "–"}</p>
            <p className="text-sm text-slate-500">Tours you&apos;ve booked</p>
          </div>
        </div>
      </div>

      {user.role === "admin" && (
        <div className="flex items-start gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-800">
          <ShieldCheck size={18} className="mt-0.5 shrink-0" />
          <p>
            You&apos;re signed in as an admin. You can view and manage every tour listed on Wanderly from
            the Manage Tours page, not just your own.
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <LinkButton href="/tours/manage" variant="outline">
          Manage Tours
        </LinkButton>
        <LinkButton href="/bookings" variant="outline">
          My Bookings
        </LinkButton>
        <LinkButton href="/tours/add" variant="accent">
          Add a Tour
        </LinkButton>
      </div>
    </div>
  );
}
