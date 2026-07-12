import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MapPin, Clock, Users, Calendar, Tag, Check, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { RatingStars } from "@/components/ui/RatingStars";
import { TourGallery } from "@/components/tours/TourGallery";
import { ItineraryList } from "@/components/tours/ItineraryList";
import { ReviewList } from "@/components/tours/ReviewList";
import { ReviewForm } from "@/components/tours/ReviewForm";
import { BookingCard } from "@/components/tours/BookingCard";
import { TourCard } from "@/components/tours/TourCard";
import { connectDB } from "@/lib/db";
import TourModel from "@/models/Tour";
import { serialize } from "@/lib/serialize";
import type { Tour } from "@/types";

export const dynamic = "force-dynamic";

async function getTour(slug: string) {
  await connectDB();
  const tour = await TourModel.findOne({ slug });
  return tour ? serialize<Tour>(tour) : null;
}

async function getRelatedTours(category: string, excludeId: string) {
  await connectDB();
  const tours = await TourModel.find({ category, _id: { $ne: excludeId } }).limit(4);
  return serialize<Tour[]>(tours);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTour(slug);
  if (!tour) return { title: "Tour Not Found — Wanderly" };
  return {
    title: `${tour.title} — Wanderly`,
    description: tour.shortDescription,
  };
}

export default async function TourDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = await getTour(slug);
  if (!tour) notFound();

  const related = await getRelatedTours(tour.category, tour._id);

  const specs = [
    { icon: Clock, label: "Duration", value: `${tour.durationDays} Days / ${tour.durationNights} Nights` },
    { icon: Users, label: "Group Size", value: `Up to ${tour.maxGroupSize} people` },
    {
      icon: Calendar,
      label: "Next Departure",
      value: new Date(tour.startDate).toLocaleDateString(undefined, {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    },
    { icon: Tag, label: "Category", value: tour.category },
  ];

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Badge tone="accent">{tour.category}</Badge>
          <div className="flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin size={14} /> {tour.location}
          </div>
          <div className="flex items-center gap-1.5 text-sm text-slate-500">
            <RatingStars rating={tour.ratingAvg} size={14} />
            {tour.ratingAvg.toFixed(1)} ({tour.ratingCount} reviews)
          </div>
        </div>

        <h1 className="mb-6 text-3xl font-bold text-slate-900 sm:text-4xl">{tour.title}</h1>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="flex flex-col gap-10 lg:col-span-2">
            <TourGallery images={tour.images} title={tour.title} />

            <section>
              <h2 className="mb-3 text-xl font-bold text-slate-900">Overview</h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                {tour.fullDescription}
              </p>
              {tour.highlights.length > 0 && (
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {tour.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check size={16} className="mt-0.5 shrink-0 text-teal-600" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-slate-900">Key Information</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="rounded-2xl border border-slate-200 p-4">
                    <Icon size={18} className="text-teal-700" />
                    <p className="mt-2 text-xs text-slate-400">{label}</p>
                    <p className="text-sm font-semibold text-slate-900">{value}</p>
                  </div>
                ))}
              </div>
            </section>

            {(tour.included.length > 0 || tour.excluded.length > 0) && (
              <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {tour.included.length > 0 && (
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">Included</h3>
                    <ul className="flex flex-col gap-2">
                      {tour.included.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                          <Check size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {tour.excluded.length > 0 && (
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">Excluded</h3>
                    <ul className="flex flex-col gap-2">
                      {tour.excluded.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                          <X size={16} className="mt-0.5 shrink-0 text-red-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {tour.itinerary.length > 0 && (
              <section>
                <h2 className="mb-3 text-xl font-bold text-slate-900">Itinerary</h2>
                <ItineraryList itinerary={tour.itinerary} />
              </section>
            )}

            <section>
              <h2 className="mb-4 text-xl font-bold text-slate-900">
                Reviews &amp; Ratings ({tour.ratingCount})
              </h2>
              <div className="mb-6">
                <ReviewForm slug={tour.slug} />
              </div>
              <ReviewList reviews={tour.reviews} />
            </section>
          </div>

          <div className="lg:col-span-1">
            <BookingCard tour={tour} />
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">Related Tours</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((t) => (
                <TourCard key={t._id} tour={t} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
