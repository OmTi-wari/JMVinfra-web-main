import { Hero } from "@/components/Hero";
import { WelcomeStrip } from "@/components/WelcomeStrip";
import { About } from "@/components/About";
import { LeadershipFounders } from "@/components/LeadershipFounders";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { PanIndiaFootprint } from "@/components/PanIndiaFootprint";
import { CtaBanner } from "@/components/CtaBanner";

export default function IndexPage() {
  return (
    <div className="bg-[#FAFAFA] text-[#18181B] selection:bg-[#E65100] selection:text-white">
      {/* 1. HERO */}
      <Hero />

      {/* 2. WELCOME */}
      <WelcomeStrip />

      {/* 3. ABOUT JMV INFRA */}
      <About />

      {/* 4. LEADERSHIP */}
      <LeadershipFounders />

      {/* 5. SERVICES — INFINITE HORIZONTAL SCROLL */}
      <ServicesMarquee />

      {/* 6. FOOTPRINT */}
      <PanIndiaFootprint />

      {/* 7. CONTACT / PROJECT ENQUIRY */}
      <CtaBanner />
    </div>
  );
}
