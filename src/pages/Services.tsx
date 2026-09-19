import { ArrowRight } from "lucide-react";
import { Link, Outlet, useLocation } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import heroImg from "@/assets/about.jpg";
import orchidSeawoodImg from "@/assets/orchid-seawood.png";
import roadImg from "@/assets/project-1.jpg";
import municipalImg from "@/assets/statement.jpg";
import industrialImg from "@/assets/hero.jpg";
import engineeringImg from "@/assets/luxury-office.jpg";

export default function ServicesPage() {
  const location = useLocation();

  // Preserve TanStack Router nested routing for /services/$slug
  if (location.pathname !== "/services") {
    return <Outlet />;
  }

  return (
    <div className="bg-[#FAFAFA] text-[#18181B]">
      {/* =========================================================================
          1. HERO
          Compact, focused, photography-backed with subtle dark overlay.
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

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            JMV Infra delivers civil construction, transportation, municipal and industrial infrastructure services across Mumbai, Ahmedabad and surrounding project locations.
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
          2. INTRODUCTION & SUBTLE SERVICE NAVIGATION
          Editorial intro with natural company language and anchor links.
         ========================================================================= */}
      <section className="border-b border-neutral-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                WHAT WE DO
              </span>
              <h2 className="mt-3 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">
                Built Around the Requirements of the Project
              </h2>
            </div>

            <div className="space-y-5 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8 lg:col-span-8">
              <p>
                JMV Infra undertakes civil construction and infrastructure work across buildings, roads, transportation facilities and municipal projects. The scope of work varies according to the project and can include civil execution, site coordination, engineering support and turnkey delivery.
              </p>
              <p>
                Rather than treating construction as an off-the-shelf product, our operations are organized around the practical requirements of each site. With project teams stationed in Mumbai and Ahmedabad, we coordinate heavy equipment, engineering drawings, and direct site supervision to deliver durable structures on time and to specification.
              </p>

              {/* Subtle Text Anchor Links */}
              <div className="border-t border-neutral-200 pt-6">
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-3">
                  Major Service Divisions:
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-sm font-semibold text-[#18181B]">
                  <a href="#civil-construction" className="hover:text-[#E65100] transition-colors">
                    01. Civil Construction
                  </a>
                  <span className="text-neutral-300">·</span>
                  <a href="#transportation-infrastructure" className="hover:text-[#E65100] transition-colors">
                    02. Transportation Infrastructure
                  </a>
                  <span className="text-neutral-300">·</span>
                  <a href="#municipal-infrastructure" className="hover:text-[#E65100] transition-colors">
                    03. Municipal Infrastructure
                  </a>
                  <span className="text-neutral-300">·</span>
                  <a href="#industrial-epc" className="hover:text-[#E65100] transition-colors">
                    04. Industrial & EPC
                  </a>
                  <span className="text-neutral-300">·</span>
                  <a href="#engineering-technical" className="hover:text-[#E65100] transition-colors">
                    05. Engineering & Technical
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. SERVICE DIVISION 01 — CIVIL CONSTRUCTION
          IMAGE LEFT / TEXT RIGHT
         ========================================================================= */}
      <section id="civil-construction" className="scroll-mt-12 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Image Left */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden bg-[#241C16] border border-neutral-200">
                <img
                  src={orchidSeawoodImg}
                  alt="Civil and structural building construction by JMV Infra"
                  className="aspect-[4/3] w-full object-cover object-center transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Text Right */}
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                01 / CIVIL CONSTRUCTION
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
                Civil Construction
              </h2>

              <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8">
                <p>
                  JMV Infra undertakes civil construction and structural execution across a wide range of building categories. Our building portfolio encompasses industrial facilities, railway operational structures, institutional and educational campuses, airport ancillary buildings, and civic municipal centers. We execute packages from initial site preparation and subterranean piling through to reinforced concrete framing, masonry, and architectural finishes.
                </p>
                <p>
                  Depending on the operational requirements of the project, our scope can range from specialized structural packages to comprehensive turnkey civil delivery. In institutional works—such as multi-storey school campuses delivered across Mumbai and Navi Mumbai—our teams coordinate complex clear-span framing for auditoriums and sports halls, acoustic partitioning, and child-safe finishes, scheduling execution cycles to meet rigid academic handover dates.
                </p>
                <p>
                  Every project is supervised directly by qualified site engineers who verify structural drawings, monitor material testing, and enforce Indian Standard (IS) code compliance, ensuring that physical structures meet long-term durability and safety requirements.
                </p>
              </div>

              {/* Supporting Metadata Line */}
              <div className="mt-8 border-t border-neutral-200 pt-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Core Activities & Facilities
                </p>
                <p className="mt-2 font-sans text-sm text-[#18181B]">
                  Industrial Buildings · Railway Buildings · Schools · Airports · Cargo Facilities · Municipal Buildings
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. SERVICE DIVISION 02 — TRANSPORTATION INFRASTRUCTURE
          TEXT LEFT / IMAGE RIGHT (Alternating Layout)
         ========================================================================= */}
      <section id="transportation-infrastructure" className="scroll-mt-12 border-t border-neutral-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Text Left */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                02 / TRANSPORTATION INFRASTRUCTURE
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
                Transportation Infrastructure
              </h2>

              <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8">
                <p>
                  Our transportation infrastructure work spans arterial road corridors, highways, railway transit interfaces, and aviation civil facilities designed to withstand continuous, high-volume operational loads. We execute road construction encompassing subgrade stabilization, granular sub-base preparation, dense bituminous macadam (DBM), and rigid pavement quality concrete (PQC) casting for municipal and highway corridors.
                </p>
                <p>
                  In railway and public transit environments, JMV Infra constructs high-tonnage passenger platforms, circulating areas, and structural steel foot overbridges (FOB). Working adjacent to active railway tracks and 25kV overhead electrical traction (OHE) cables, our teams operate within strictly scheduled traffic and power block windows, ensuring commuter safety and zero disruption to railway operations.
                </p>
                <p>
                  Our capabilities also include airport airside civil works, taxiway extensions, apron parking bays, and transit connectivity routes, delivering smooth, durable transport linkages engineered to IRC, MoRTH, and RDSO specifications.
                </p>
              </div>

              {/* Supporting Metadata Line */}
              <div className="mt-8 border-t border-neutral-200 pt-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Core Activities & Facilities
                </p>
                <p className="mt-2 font-sans text-sm text-[#18181B]">
                  Roads · Highways · Railway Platforms · FOBs · Airport Infrastructure · Transit Works
                </p>
              </div>
            </div>

            {/* Image Right */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden bg-[#241C16] border border-neutral-200">
                <img
                  src={roadImg}
                  alt="Transportation infrastructure and highway corridor engineering"
                  className="aspect-[4/3] w-full object-cover object-center transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. SERVICE DIVISION 03 — MUNICIPAL INFRASTRUCTURE
          IMAGE LEFT / TEXT RIGHT (Alternating Layout)
         ========================================================================= */}
      <section id="municipal-infrastructure" className="scroll-mt-12 border-t border-neutral-200 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Image Left */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden bg-[#241C16] border border-neutral-200">
                <img
                  src={municipalImg}
                  alt="Municipal stormwater drainage and urban infrastructure works"
                  className="aspect-[4/3] w-full object-cover object-center transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Text Right */}
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                03 / MUNICIPAL INFRASTRUCTURE
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
                Municipal Infrastructure
              </h2>

              <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8">
                <p>
                  JMV Infra delivers critical municipal and urban infrastructure works that protect urban centers and support public utilities. Our municipal operations are centered on stormwater drainage (SWD) networks, large-aperture reinforced concrete box culverts, canal widening, and flood mitigation channels engineered to evacuate peak monsoon surface runoff across high-density urban areas in Mumbai and Ahmedabad.
                </p>
                <p>
                  We execute municipal arterial roads, urban street improvements, utility duct encasements, and civic infrastructure contracts in close coordination with statutory bodies including the Brihanmumbai Municipal Corporation (BMC), Ahmedabad Municipal Corporation (AMC), and MMRDA.
                </p>
                <p>
                  Executing deep underground drainage and utility works in dense urban neighborhoods requires proactive traffic diversion planning, night excavation, and subterranean utility protection. JMV Infra coordinates these complex physical interfaces to minimize civic disruption while delivering resilient municipal assets.
                </p>
              </div>

              {/* Supporting Metadata Line */}
              <div className="mt-8 border-t border-neutral-200 pt-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Core Activities & Facilities
                </p>
                <p className="mt-2 font-sans text-sm text-[#18181B]">
                  Storm-Water Drainage · Flood Mitigation · Municipal Roads · Urban Development · BMC & AMC Works
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. SERVICE DIVISION 04 — INDUSTRIAL & EPC SOLUTIONS
          TEXT LEFT / IMAGE RIGHT (Alternating Layout)
         ========================================================================= */}
      <section id="industrial-epc" className="scroll-mt-12 border-t border-neutral-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Text Left */}
            <div className="order-2 lg:order-1 lg:col-span-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                04 / INDUSTRIAL & EPC
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
                Industrial & EPC Solutions
              </h2>

              <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8">
                <p>
                  For industrial clients, developers, and logistics operators, JMV Infra delivers turnkey engineering, procurement, and construction (EPC) solutions. Our scope spans industrial manufacturing facilities, factory substructures, heavy machinery foundations, multi-modal logistics parks, and air-cargo warehousing complexes.
                </p>
                <p>
                  Industrial construction demands specialized structural engineering—including high-tolerance floor screeds to withstand heavy forklift traffic, wide-span pre-engineered steel building (PEB) superstructures, and vibration-damped concrete footings for heavy manufacturing equipment. We manage the complete physical execution lifecycle, coordinating earthwork, structural steel erection, industrial flooring, and utility integration.
                </p>
                <p>
                  Backed by captive heavy plant assets—including ready-mix concrete batching plants, asphalt drum facilities, and aggregate crushing plants—JMV Infra maintains direct control over concrete supply, quality consistency, and fast-track industrial delivery milestones.
                </p>
              </div>

              {/* Supporting Metadata Line */}
              <div className="mt-8 border-t border-neutral-200 pt-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Core Activities & Facilities
                </p>
                <p className="mt-2 font-sans text-sm text-[#18181B]">
                  Industrial Plants · Factory Infrastructure · Turnkey Solutions · Design-Build EPC · Logistics Parks · Cargo Terminals
                </p>
              </div>
            </div>

            {/* Image Right */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden bg-[#241C16] border border-neutral-200">
                <img
                  src={industrialImg}
                  alt="Industrial plants, heavy equipment, and turnkey EPC solutions"
                  className="aspect-[4/3] w-full object-cover object-center transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. SERVICE DIVISION 05 — ENGINEERING & TECHNICAL SERVICES
          IMAGE LEFT / TEXT RIGHT (Alternating Layout)
         ========================================================================= */}
      <section id="engineering-technical" className="scroll-mt-12 border-t border-neutral-200 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Image Left */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden bg-[#241C16] border border-neutral-200">
                <img
                  src={engineeringImg}
                  alt="Engineering consultancy, surveying, and technical structural assessment"
                  className="aspect-[4/3] w-full object-cover object-center transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Text Right */}
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                05 / ENGINEERING & TECHNICAL SERVICES
              </span>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
                Engineering & Technical Services
              </h2>

              <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8">
                <p>
                  Beyond physical site execution, JMV Infra provides dedicated engineering support and technical consulting services. Our capabilities extend across reinforced concrete (RCC) structural design, structural health audits, non-destructive testing (NDT), building retrofitting, and total-station topographical surveying.
                </p>
                <p>
                  Our engineering division conducts detailed site condition assessments, constructability reviews, and quantity surveying. By verifying levels, identifying drawing discrepancies, and evaluating soil bearing capacities before concrete is poured, we help clients prevent costly on-site delays, eliminate material waste, and ensure compliance with statutory engineering codes.
                </p>
                <p>
                  Whether evaluating an existing structure for distress and retrofitting or conducting comprehensive pre-construction topographical surveys for a new corridor, our engineering teams provide clear, actionable technical documentation grounded in real-world construction feasibility.
                </p>
              </div>

              {/* Supporting Metadata Line */}
              <div className="mt-8 border-t border-neutral-200 pt-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Core Activities & Facilities
                </p>
                <p className="mt-2 font-sans text-sm text-[#18181B]">
                  RCC Design · Structural Repair · Structural Audits · Surveying · Engineering Consultancy · Technical Assessment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. COMPACT CTA
          Clean, authoritative, compact bottom banner.
         ========================================================================= */}
      <section className="bg-[#241C16] py-16 text-white sm:py-20 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
                HAVE A PROJECT IN MIND?
              </p>
              <h2 className="mt-3 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Talk to JMV Infra about your next construction, infrastructure or engineering requirement.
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
