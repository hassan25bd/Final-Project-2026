import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/Container";

const destinations = [
  {
    name: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Swiss Alps, Switzerland",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Santorini, Greece",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Kyoto, Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Serengeti, Tanzania",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
  },
];

export function TopDestinations() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-slate-900">Top Destinations</h2>
          <p className="mt-3 text-slate-500">The places our travelers can&apos;t stop talking about.</p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {destinations.map((dest, i) => (
            <Link
              key={dest.name}
              href={`/tours?q=${encodeURIComponent(dest.name.split(",")[0])}`}
              className={`group relative block overflow-hidden rounded-2xl shadow-sm ${
                i === 0 ? "col-span-2 h-64 sm:col-span-1 sm:row-span-2 sm:h-full" : "h-40 sm:h-52"
              }`}
            >
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
              <span className="absolute bottom-3 left-4 text-sm font-semibold text-white sm:text-base">
                {dest.name}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
