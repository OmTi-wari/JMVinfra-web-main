import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Droplets,
  FileCheck,
  Footprints,
  GraduationCap,
  Landmark,
  Layers,
  Plane,
  Route,
  Train,
  Wrench,
} from "lucide-react";

import { Reveal } from "@/components/Reveal";

interface ServiceMarqueeItem {
  id: string;
  title: string;
  tag: string;
  category: string;
  slug: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const marqueeServices: ServiceMarqueeItem[] = [
  {
    id: "industrial-buildings",
    title: "Industrial Buildings",
    tag: "INDUSTRIAL EPC",
    category: "Heavy Civil",
    slug: "turnkey-solutions",
    icon: Building2,
    description: "Heavy structural RCC foundations, pre-engineered steel envelopes, and crane corbels.",
  },
  {
    id: "railway-stations",
    title: "Railway Stations & Platforms",
    tag: "TRANSIT INFRA",
    category: "Transit",
    slug: "railway-projects",
    icon: Train,
    description: "Passenger concourse decks, platform resurfacing, and trackside civil structures.",
  },
  {
    id: "airport-terminals",
    title: "Airport Terminals & Security Towers",
    tag: "AVIATION CIVIL",
    category: "Aviation",
    slug: "airport-epc",
    icon: Plane,
    description: "Airside security checkpoints, auxiliary terminal buildings, and logistics aprons.",
  },
  {
    id: "urban-works",
    title: "BMC & AMC Urban Works",
    tag: "CIVIC UTILITIES",
    category: "Municipal",
    slug: "mmrd",
    icon: Landmark,
    description: "Municipal utility trenches, arterial corridor road improvements, and civic outfalls.",
  },
  {
    id: "fob-bridges",
    title: "Foot Over Bridges (FOB)",
    tag: "STRUCTURAL STEEL",
    category: "Bridges",
    slug: "railway-projects",
    icon: Layers,
    description: "Night-block crane girder launches, pedestrian decks, and corrosion-resistant metalizing.",
  },
  {
    id: "road-highways",
    title: "Road & Highway Construction",
    tag: "TRANSPORTATION",
    category: "Roadways",
    slug: "road-construction",
    icon: Route,
    description: "IRC:37 compliant sub-base stabilization, DBM paving, and laser-guided grading.",
  },
  {
    id: "swd-drainage",
    title: "SWD & Drainage Networks",
    tag: "HYDRAULIC & FLOOD",
    category: "Drainage",
    slug: "bmc-projects",
    icon: Droplets,
    description: "High-discharge RCC twin-cell box culverts, retention channels, and micro-tunneling.",
  },
  {
    id: "runway-repair",
    title: "Runway Repair Engineering",
    tag: "AIRSIDE EPC",
    category: "Airside",
    slug: "airport-epc",
    icon: Wrench,
    description: "Pavement quality concrete (PQC), rapid airfield joint resealing, and laser friction profiling.",
  },
  {
    id: "turnkey-schools",
    title: "Turnkey School Projects",
    tag: "INSTITUTIONAL",
    category: "Education",
    slug: "school-projects",
    icon: GraduationCap,
    description: "Multi-storey seismic Zone-III academic complexes, auditoriums, and complete MEP fit-outs.",
  },
  {
    id: "rcc-audits",
    title: "Industrial RCC Design & Audits",
    tag: "CONSULTING & AUDITS",
    category: "Consulting",
    slug: "pwd-projects",
    icon: FileCheck,
    description: "Non-destructive ultrasonic pulse testing, core diagnostics, and CFRP retrofitting.",
  },
];

export function ServicesMarquee() {
  // Duplicate array once for seamless infinite loop
  const doubleMarquee = [...marqueeServices, ...marqueeServices];

  return (
    <section className="border-b border-[#E5E7EB] bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
                <span className="h-1.5 w-1.5 bg-[#E65100]" />
                <span>CORE EXECUTION PILLARS</span>
              </div>
              <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl lg:text-5xl">
                Engineering Services Marquee
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Continuous delivery capability spanning Western India's transit corridors, municipal networks, and institutional superstructures.
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
              <span className="h-2 w-2 rounded-full bg-[#E65100] animate-pulse" />
              <span>HOVER CARD TO PAUSE & EXPLORE</span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Infinite Horizontal Marquee Track */}
      <div className="relative mt-12 w-full overflow-hidden border-y border-[#E5E7EB] bg-[#FAFAFA] py-6">
        {/* Left & Right Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAFAFA] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAFAFA] to-transparent sm:w-28"
        />

        <div className="animate-marquee flex gap-5 px-4">
          {doubleMarquee.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.id}-${index}`}
                className="group relative flex w-[300px] shrink-0 flex-col justify-between border border-[#E5E7EB] bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#E65100] hover:shadow-xl sm:w-[330px]"
              >
                <div>
                  {/* Top Bar: Icon + Category Tag */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#E5E7EB] bg-[#FAFAFA] text-[#18181B] transition-colors group-hover:border-[#E65100] group-hover:bg-[#E65100] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-400 group-hover:text-[#E65100]">
                      {item.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 font-sans text-lg font-bold tracking-tight text-[#18181B] transition-colors group-hover:text-[#E65100]">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </div>

                {/* Footer Action Link */}
                <div className="mt-5 border-t border-[#E5E7EB] pt-3">
                  <Link
                    to="/services/$slug"
                    params={{ slug: item.slug }}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500 transition-colors group-hover:text-[#E65100]"
                  >
                    <span>Explore Scope</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
