import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Tour from "@/models/Tour";
import { getSessionUser } from "@/lib/auth";
import { bookingSchema } from "@/lib/validators";
import { serialize } from "@/lib/serialize";
import type { Booking as BookingType } from "@/types";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const bookings = await Booking.find({ userId: user.id })
    .sort({ createdAt: -1 })
    .populate("tourId");

  const shaped = bookings.map((b) => {
    const obj = b.toObject();
    return { ...obj, tour: obj.tourId, tourId: obj.tourId?._id };
  });

  return NextResponse.json({ bookings: serialize<BookingType[]>(shaped) });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "You must be logged in to book a tour" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  await connectDB();
  const tour = await Tour.findById(parsed.data.tourId);
  if (!tour) {
    return NextResponse.json({ error: "Tour not found" }, { status: 404 });
  }

  const booking = await Booking.create({
    tourId: tour._id,
    userId: user.id,
    travelers: parsed.data.travelers,
    travelDate: new Date(parsed.data.travelDate),
    status: "confirmed",
  });

  return NextResponse.json({ booking: serialize<BookingType>(booking) }, { status: 201 });
}
