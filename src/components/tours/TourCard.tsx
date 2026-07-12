import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock } from "lucide-react";
import { RatingStars } from "@/components/ui/RatingStars";
import { Badge } from "@/components/ui/Badge";
import type { Tour } from "@/types";

export function TourCard({ tour }: { tour: Tour }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/tours/${tour.slug}`} className="relative block h-48 w-full shrink-0 overflow-hidden">
        <Image
          src={tour.images[0]}
          alt={tour.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
        <Badge tone="accent" className="absolute left-3 top-3 bg-white/95 shadow-sm">
          {tour.category}
        </Badge>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <MapPin size={13} />
          <span>{tour.location}</span>
        </div>

        <Link href={`/tours/${tour.slug}`}>
          <h3 className="line-clamp-2 text-base font-semibold text-slate-900 hover:text-teal-700">
            {tour.title}
          </h3>
        </Link>

        <p className="line-clamp-2 text-sm text-slate-500">{tour.shortDescription}</p>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock size={13} />
          <span>
            {tour.durationDays}D / {tour.durationNights}N
          </span>
          <span className="text-slate-300">•</span>
          <RatingStars rating={tour.ratingAvg} size={13} />
          <span>({tour.ratingCount})</span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div>
            <span className="text-lg font-bold text-teal-700">${tour.price}</span>
            <span className="text-xs text-slate-400"> /person</span>
          </div>
          <Link
            href={`/tours/${tour.slug}`}
            className="rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
