import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Tour from "@/models/Tour";
import { getSessionUser } from "@/lib/auth";
import { tourSchema } from "@/lib/validators";
import { serialize } from "@/lib/serialize";
import type { Tour as TourType } from "@/types";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const { slug } = await params;
  await connectDB();

  const tour = await Tour.findOne({ slug });
  if (!tour) {
    return NextResponse.json({ error: "Tour not found" }, { status: 404 });
  }

  return NextResponse.json({ tour: serialize<TourType>(tour) });
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const { slug } = await params;
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const tour = await Tour.findOne({ slug });
  if (!tour) {
    return NextResponse.json({ error: "Tour not found" }, { status: 404 });
  }
  if (tour.createdBy.toString() !== user.id && user.role !== "admin") {
    return NextResponse.json({ error: "You do not have permission to edit this tour" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = tourSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  Object.assign(tour, parsed.data);
  if (parsed.data.startDate) tour.startDate = new Date(parsed.data.startDate);
  await tour.save();

  return NextResponse.json({ tour: serialize<TourType>(tour) });
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const { slug } = await params;
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const tour = await Tour.findOne({ slug });
  if (!tour) {
    return NextResponse.json({ error: "Tour not found" }, { status: 404 });
  }
  if (tour.createdBy.toString() !== user.id && user.role !== "admin") {
    return NextResponse.json({ error: "You do not have permission to delete this tour" }, { status: 403 });
  }

  await tour.deleteOne();
  return NextResponse.json({ success: true });
}
