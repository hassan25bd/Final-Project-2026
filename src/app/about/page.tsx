import type { Metadata } from "next";
import Image from "next/image";
import { Compass, HeartHandshake, Globe2, Leaf } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us — Wanderly",
  description: "Learn about Wanderly's mission, story and the team curating our tour packages.",
};

const values = [
  {
    icon: Compass,
    title: "Curated, Not Generic",
    description: "Every tour on Wanderly is reviewed by our travel team before it goes live — no auto-generated listings.",
  },
  {
    icon: HeartHandshake,
    title: "Fair to Local Operators",
    description: "We partner directly with local guides and small operators, keeping more of every booking in the destinations we visit.",
  },
  {
    icon: Globe2,
    title: "Global, Grounded Locally",
    description: "From Bali to the Serengeti, our itineraries are built by people who have actually walked the routes.",
  },
  {
    icon: Leaf,
    title: "Responsible Travel",
    description: "We favor small-group sizes and operators with credible sustainability practices wherever we can.",
  },
];

const team = [
  { name: "Nabila Chowdhury", role: "Co-Founder & CEO", initials: "NC" },
  { name: "Ethan Brooks", role: "Head of Partnerships", initials: "EB" },
  { name: "Priya Natarajan", role: "Lead Travel Curator", initials: "PN" },
  { name: "Omar Farouk", role: "Customer Experience Lead", initials: "OF" },
];

export default function AboutPage() {
  return (
    <div className="pb-16">
      <section className="relative flex h-72 items-center justify-center overflow-hidden sm:h-80">
        <Image
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2069&auto=format&fit=crop"
          alt="Traveler standing on a cliff overlooking a valley"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/60" />
        <Container className="relative z-10 text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">About Wanderly</h1>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            We started Wanderly to make it simple to find tours worth taking — and easy to book them.
          </p>
        </Container>
      </section>

      <Container className="mt-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Our Story</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Wanderly began in 2014 when our founders, tired of sifting through outdated brochures and
              unreliable booking agents, set out to build a single place to discover trustworthy tour
              packages. What started as a spreadsheet of favorite local guides across Southeast Asia has
              grown into a platform covering six categories of travel across dozens of countries.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Today, our small team works with independent guides and boutique operators to vet every
              listing on the platform. We still believe the best trips are planned by people who know the
              destination personally — so that&apos;s who we work with.
            </p>
            <div className="mt-6">
              <LinkButton href="/tours">Browse Our Tours</LinkButton>
            </div>
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl sm:h-96">
            <Image
              src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1974&auto=format&fit=crop"
              alt="Group of travelers hiking together on a mountain trail"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Container>

      <section className="mt-16 bg-slate-50 py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-slate-900">What We Stand For</h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="mt-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-slate-900">Meet the Team</h2>
          <p className="mt-3 text-slate-500">The people behind the itineraries.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-teal-700 text-lg font-semibold text-white">
                {member.initials}
              </span>
              <p className="mt-3 text-sm font-semibold text-slate-900">{member.name}</p>
              <p className="text-xs text-slate-500">{member.role}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
