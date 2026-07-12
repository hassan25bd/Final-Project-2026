import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Subscriber from "@/models/Subscriber";
import { newsletterSchema } from "@/lib/validators";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  await connectDB();
  await Subscriber.updateOne(
    { email: parsed.data.email },
    { $setOnInsert: { email: parsed.data.email, createdAt: new Date() } },
    { upsert: true }
  );

  return NextResponse.json({ success: true }, { status: 201 });
}
