import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Tour from "@/models/Tour";
import { getSessionUser } from "@/lib/auth";
import { serialize } from "@/lib/serialize";
import type { Tour as TourType } from "@/types";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const filter = user.role === "admin" ? {} : { createdBy: user.id };
  const tours = await Tour.find(filter).sort({ createdAt: -1 });

  return NextResponse.json({ tours: serialize<TourType[]>(tours) });
}
