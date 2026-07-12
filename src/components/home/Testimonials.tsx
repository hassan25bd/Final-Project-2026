import { Container } from "@/components/layout/Container";
import { RatingStars } from "@/components/ui/RatingStars";

const testimonials = [
  {
    name: "Ayesha Rahman",
    trip: "Bali Adventure Escape",
    quote:
      "Our guide knew every hidden waterfall on the island. The itinerary balanced adventure and downtime perfectly — best trip we've taken as a family.",
    rating: 5,
    initials: "AR",
  },
  {
    name: "Daniel Osei",
    trip: "Serengeti Wildlife Safari",
    quote:
      "Waking up to a lion pride fifty meters from camp is something I'll never forget. Wanderly's logistics were flawless from pickup to drop-off.",
    rating: 5,
    initials: "DO",
  },
  {
    name: "Marta Kowalski",
    trip: "Swiss Alps Trekking Trail",
    quote:
      "Booking was simple, the price matched what was advertised, and the mountain huts they arranged had incredible views. Already planning our next trip.",
    rating: 4,
    initials: "MK",
  },
  {
    name: "Hiroshi Tanaka",
    trip: "Kyoto Cultural Immersion",
    quote:
      "The tea ceremony and temple walks felt authentic, not touristy. Our guide spoke fluent English and clearly loved sharing local history.",
    rating: 5,
    initials: "HT",
  },
  {
    name: "Sofia Marchetti",
    trip: "Santorini Cruise & Coast",
    quote:
      "Sunset sail around the caldera was worth the whole trip on its own. Small group size made it feel personal rather than a packaged tour.",
    rating: 5,
    initials: "SM",
  },
  {
    name: "James Whitfield",
    trip: "Maldives Beach Retreat",
    quote:
      "Customer support rebooked our transfer within minutes when our flight was delayed. That kind of responsiveness is rare with travel companies.",
    rating: 4,
    initials: "JW",
  },
];

export function Testimonials() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-slate-900">What Our Travelers Say</h2>
          <p className="mt-3 text-slate-500">Real feedback from real trips booked through Wanderly.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <RatingStars rating={t.rating} size={15} />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-teal-700 text-sm font-semibold text-white">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.trip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
