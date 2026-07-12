import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-20">
      <Image
        src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
        alt="Traveler looking out over a mountain valley at sunrise"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-slate-900/70" />
      <Container className="relative z-10 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready for your next adventure?</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-200">
          Browse 22+ curated tours across six categories and start planning the trip you&apos;ll talk
          about for years.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <LinkButton href="/tours" variant="accent" size="lg">
            Explore Tours
          </LinkButton>
          <LinkButton href="/register" variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10">
            Create Free Account
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
