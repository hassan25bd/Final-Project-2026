import { ShieldCheck, Users, Headset, CalendarClock } from "lucide-react";
import { Container } from "@/components/layout/Container";

const features = [
  {
    icon: ShieldCheck,
    title: "Best Price Guarantee",
    description: "Transparent pricing with no hidden fees — find it cheaper and we'll match it.",
  },
  {
    icon: Users,
    title: "Expert Local Guides",
    description: "Every trip is led by vetted, experienced guides who know the destination inside out.",
  },
  {
    icon: Headset,
    title: "24/7 Traveler Support",
    description: "Round-the-clock support before, during and after your trip, wherever you are.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Rescheduling",
    description: "Plans change — reschedule your tour up to 7 days before departure at no cost.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-slate-900">Why Choose Wanderly</h2>
          <p className="mt-3 text-slate-500">
            We handle the logistics so you can focus on the moments that matter.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
            >
              <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <Icon size={22} />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-500">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
