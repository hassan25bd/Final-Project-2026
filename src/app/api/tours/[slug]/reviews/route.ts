import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Tour from "@/models/Tour";
import { getSessionUser } from "@/lib/auth";
import { reviewSchema } from "@/lib/validators";
import { serialize } from "@/lib/serialize";
import type { Tour as TourType } from "@/types";
import type { TourReviewDoc } from "@/models/Tour";

type Params = { params: Promise<{ slug: string }> };

export async function POST(req: NextRequest, { params }: Params) {
  const { slug } = await params;
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "You must be logged in to leave a review" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  await connectDB();
  const tour = await Tour.findOne({ slug });
  if (!tour) {
    return NextResponse.json({ error: "Tour not found" }, { status: 404 });
  }

  tour.reviews.push({
    userId: user.id,
    userName: user.name,
    rating: parsed.data.rating,
    comment: parsed.data.comment,
    createdAt: new Date(),
  } as never);

  tour.ratingCount = tour.reviews.length;
  tour.ratingAvg =
    Math.round(
      (tour.reviews.reduce((sum: number, r: TourReviewDoc) => sum + r.rating, 0) / tour.ratingCount) * 10
    ) / 10;

  await tour.save();

  return NextResponse.json({ tour: serialize<TourType>(tour) }, { status: 201 });
}
