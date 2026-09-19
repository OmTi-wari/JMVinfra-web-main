import { ArrowRight } from "lucide-react";
import { Link, Outlet, useLocation } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceCard } from "@/components/ServiceCard";
import { servicesData, type ServiceDetail } from "@/data/servicesData";
import heroImg from "@/assets/about.jpg";

// Exact client service order for Construction & Buildings (8 verticals)
const constructionSlugs = [
  "industrial-construction",
  "railway-projects",
  "school-projects",
  "airport-epc",
  "cargo-logistics",
  "bmc-projects",
  "amc-projects",
  "mmrd",
];

// Exact client service order for Infra & Solutions (6 verticals)
const infraSlugs = [
  "platforms-fobs",
  "road-construction",
  "swd-drainage",
  "turnkey-solutions",
  "rcc-design-audits",
  "pwd-projects",
];

export default function ServicesPage() {
  const location = useLocation();

  // Preserve TanStack Router nested routing for /services/$slug
  if (location.pathname !== "/services") {
    return <Outlet />;
  }

  const constructionServices = constructionSlugs
    .map((slug) => servicesData.find((s) => s.slug === slug || s.id === slug))
    .filter((s): s is ServiceDetail => Boolean(s));

  const infraServices = infraSlugs
    .map((slug) => servicesData.find((s) => s.slug === slug || s.id === slug))
    .filter((s): s is ServiceDetail => Boolean(s));

  return (
    <div className="bg-[#FAFAFA] text-[#18181B]">
      {/* =========================================================================
          1. HERO
          Compact, professional introduction.
          No metric cards or statistics strip.
         ========================================================================= */}
      <section className="relative isolate overflow-hidden bg-[#241C16] py-16 text-white sm:py-20 lg:py-24 border-b border-white/10">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImg}
            alt="JMV Infra engineering and infrastructure capabilities"
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1510]/95 via-[#241C16]/85 to-[#241C16]/70" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
            ENGINEERING & INFRASTRUCTURE
          </p>

          <h1 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Engineering & Infrastructure Services
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            JMV Infra undertakes civil construction, transportation, municipal and industrial works across Mumbai, Ahmedabad and surrounding project locations.
          </p>
        </div>
      </section>

      {/* Navigation Breadcrumb Bar */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-3 lg:px-10">
          <Breadcrumbs />
        </div>
      </div>

      {/* =========================================================================
          2. EDITORIAL INTRODUCTION
          Natural paragraphs explaining the range of capabilities without marketing hype.
         ========================================================================= */}
      <section className="border-b border-neutral-200 bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                OUR SERVICES
              </span>
              <h2 className="mt-3 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">
                Built Around the Requirements of Each Project
              </h2>
            </div>

            <div className="space-y-4 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8 lg:col-span-8">
              <p>
                JMV Infra provides a range of construction and infrastructure services, with individual capabilities covering buildings, transportation infrastructure, municipal works, industrial projects and engineering support. Rather than treating construction as an off-the-shelf product, our operations are organized around the practical site conditions and operational schedules of each project.
              </p>
              <p>
                With permanent engineering teams stationed in Mumbai and Ahmedabad, we coordinate heavy equipment, quality-tested materials, and direct site supervision to deliver durable structures on time and to specification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. CONSTRUCTION & BUILDINGS (8 Services)
          Clean 3-column service preview directory.
         ========================================================================= */}
      <section id="construction-buildings" className="scroll-mt-12 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Section Header */}
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
              SERVICE DIRECTORY
            </span>
            <h2 className="mt-2 font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#18181B]">
              Construction & Buildings
            </h2>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-neutral-600">
              Our construction capabilities cover industrial, institutional, railway, airport and logistics-related facilities, along with municipal building works.
            </p>
          </div>

          {/* 8-Card Grid: Desktop 3-col / Tablet 2-col / Mobile 1-col */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {constructionServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. INFRA & SOLUTIONS (6 Services)
          Clean 3-column service preview directory.
         ========================================================================= */}
      <section id="infra-solutions" className="scroll-mt-12 border-t border-neutral-200 bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Section Header */}
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
              SERVICE DIRECTORY
            </span>
            <h2 className="mt-2 font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#18181B]">
              Infra & Solutions
            </h2>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-neutral-600">
              Our infrastructure and engineering solutions cover transportation corridors, stormwater drainage networks, turnkey EPC packages, and technical structural consulting.
            </p>
          </div>

          {/* 6-Card Grid: Desktop 3-col / Tablet 2-col / Mobile 1-col */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {infraServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. SHORT CTA
          Clean, direct, and authoritative bottom consultation banner.
         ========================================================================= */}
      <section className="bg-[#241C16] py-16 text-white sm:py-20 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
                HAVE A PROJECT IN MIND?
              </p>
              <h2 className="mt-3 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Discuss your requirements with JMV Infra.
              </h2>
              <p className="mt-3 text-sm text-neutral-300">
                Coordinating civil execution, plant machinery, and engineering oversight across Mumbai, Ahmedabad and surrounding project locations.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 bg-[#E65100] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#BF360C]"
            >
              <span>DISCUSS YOUR PROJECT</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
