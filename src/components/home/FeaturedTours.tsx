import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { TourCard } from "@/components/tours/TourCard";
import { connectDB } from "@/lib/db";
import Tour from "@/models/Tour";
import { serialize } from "@/lib/serialize";
import type { Tour as TourType } from "@/types";

async function getFeaturedTours() {
  await connectDB();
  const tours = await Tour.find({ featured: true }).sort({ ratingAvg: -1 }).limit(8);
  return serialize<TourType[]>(tours);
}

export async function FeaturedTours() {
  const tours = await getFeaturedTours();
  if (tours.length === 0) return null;

  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Featured Tours</h2>
            <p className="mt-3 max-w-lg text-slate-500">
              Our highest-rated packages, handpicked by the Wanderly team this season.
            </p>
          </div>
          <Link
            href="/tours"
            className="flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            View all tours <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tours.map((tour) => (
            <TourCard key={tour._id} tour={tour} />
          ))}
        </div>
      </Container>
    </section>
  );
}
