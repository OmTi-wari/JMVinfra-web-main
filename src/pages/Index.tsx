import { About } from "@/components/About";
import { CtaBanner } from "@/components/CtaBanner";
import { Hero } from "@/components/Hero";
import { LeadershipFounders } from "@/components/LeadershipFounders";
import { PanIndiaFootprint } from "@/components/PanIndiaFootprint";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { WelcomeStrip } from "@/components/WelcomeStrip";

export default function IndexPage() {
  return (
    <>
      {/* SECTION 1: Hero Banner */}
      <Hero />

      {/* SECTION 2: Welcome to JMV Infra (Introduction Strip) */}
      <WelcomeStrip />

      {/* SECTION 3: About the Company (Scale & Capabilities) */}
      <About />

      {/* SECTION 4: Visionary Leadership & Founders */}
      <LeadershipFounders />

      {/* SECTION 5: Infinite Horizontal Services Marquee */}
      <ServicesMarquee />

      {/* SECTION 6: Pan-India Footprint & Interactive Hubs */}
      <PanIndiaFootprint />

      {/* SECTION 7: Dependable Infrastructure Partner Card */}
      <CtaBanner />
    </>
  );
}
