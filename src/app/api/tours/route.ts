import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Tour from "@/models/Tour";
import { getSessionUser } from "@/lib/auth";
import { tourSchema } from "@/lib/validators";
import { serialize } from "@/lib/serialize";
import { slugify } from "@/lib/slugify";
import { CATEGORY_DEFAULT_IMAGE } from "@/lib/constants";
import type { Tour as TourType, PaginatedResult } from "@/types";

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);

  const q = searchParams.get("q")?.trim();
  const category = searchParams.get("category");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const sort = searchParams.get("sort") ?? "newest";
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = Math.min(24, Math.max(1, Number(searchParams.get("limit") ?? 8)));

  const filter: Record<string, unknown> = {};

  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { location: { $regex: q, $options: "i" } },
    ];
  }
  if (category && category !== "all") {
    filter.category = category;
  }
  if (minPrice || maxPrice) {
    filter.price = {
      ...(minPrice ? { $gte: Number(minPrice) } : {}),
      ...(maxPrice ? { $lte: Number(maxPrice) } : {}),
    };
  }

  const sortMap: Record<string, Record<string, 1 | -1>> = {
    "price-asc": { price: 1 },
    "price-desc": { price: -1 },
    rating: { ratingAvg: -1 },
    newest: { createdAt: -1 },
  };
  const sortQuery = sortMap[sort] ?? sortMap.newest;

  const [items, total] = await Promise.all([
    Tour.find(filter)
      .sort(sortQuery)
      .skip((page - 1) * limit)
      .limit(limit),
    Tour.countDocuments(filter),
  ]);

  const result: PaginatedResult<TourType> = {
    items: serialize(items),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };

  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "You must be logged in to add a tour" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = tourSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  await connectDB();

  const baseSlug = slugify(parsed.data.title);
  let slug = baseSlug;
  let suffix = 1;
  while (await Tour.findOne({ slug })) {
    slug = `${baseSlug}-${suffix++}`;
  }

  const images = parsed.data.images.length > 0
    ? parsed.data.images
    : [CATEGORY_DEFAULT_IMAGE[parsed.data.category as keyof typeof CATEGORY_DEFAULT_IMAGE]];

  const tour = await Tour.create({
    ...parsed.data,
    images,
    slug,
    startDate: new Date(parsed.data.startDate),
    createdBy: user.id,
  });

  return NextResponse.json({ tour: serialize<TourType>(tour) }, { status: 201 });
}
