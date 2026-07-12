import Link from "next/link";
import { Flag, Umbrella, Mountain, Landmark, PawPrint, Ship } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { CATEGORY_DESCRIPTIONS, TOUR_CATEGORIES } from "@/lib/constants";
import type { TourCategory } from "@/types";

const icons: Record<TourCategory, React.ElementType> = {
  Adventure: Flag,
  Beach: Umbrella,
  Mountain: Mountain,
  Cultural: Landmark,
  Wildlife: PawPrint,
  Cruise: Ship,
};

export function Categories() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-slate-900">Browse by Category</h2>
          <p className="mt-3 text-slate-500">
            From cliffside treks to coral reefs — find the trip that matches your travel style.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {TOUR_CATEGORIES.map((category) => {
            const Icon = icons[category];
            return (
              <Link
                key={category}
                href={`/tours?category=${category}`}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-teal-200 hover:shadow-md"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-700 group-hover:text-white">
                  <Icon size={22} />
                </span>
                <span className="text-sm font-semibold text-slate-800">{category}</span>
                <span className="line-clamp-2 text-xs text-slate-500">
                  {CATEGORY_DESCRIPTIONS[category]}
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
