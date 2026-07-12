import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { FeaturedTours } from "@/components/home/FeaturedTours";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Stats } from "@/components/home/Stats";
import { TopDestinations } from "@/components/home/TopDestinations";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqPreview } from "@/components/home/FaqPreview";
import { Newsletter } from "@/components/home/Newsletter";
import { CtaBanner } from "@/components/home/CtaBanner";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedTours />
      <WhyChooseUs />
      <Stats />
      <TopDestinations />
      <Testimonials />
      <FaqPreview />
      <Newsletter />
      <CtaBanner />
    </>
  );
}
