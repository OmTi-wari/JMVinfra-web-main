import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import aboutHeroImg from "@/assets/about.jpg";
import statementImg from "@/assets/statement.jpg";
import siteImg from "@/assets/hero.jpg";
import orchidSeawoodImg from "@/assets/orchid-seawood.png";
import orchidMasjidImg from "@/assets/orchid-masjid.png";
import project1Img from "@/assets/project-1.jpg";
import santoshImg from "@/assets/santosh.jpeg";
import pushpaImg from "@/assets/Pushpa.png";
import crewImg from "@/assets/crew.png";
import { leadershipMembers } from "@/data/teamData";

export default function AboutPage() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const elem = document.getElementById(id);
      if (elem) {
        setTimeout(() => {
          elem.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);
  return (
    <div className="bg-[#FAFAFA] text-[#18181B]">
      {/* =========================================================================
          1. HERO
          Compact, focused, photography-backed with subtle dark overlay.
          No metric cards, badges, or dashboard statistics.
         ========================================================================= */}
      <section className="relative isolate overflow-hidden bg-[#241C16] py-16 text-white sm:py-20 lg:py-24 border-b border-white/10">
        <div className="absolute inset-0 -z-10">
          <img
            src={aboutHeroImg}
            alt="Civil infrastructure and engineering operations"
            className="h-full w-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1510]/95 via-[#241C16]/85 to-[#241C16]/70" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
            ENGINEERING & INFRASTRUCTURE
          </p>

          <h1 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Building Through Practical Engineering.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            JMV Infra delivers civil construction, infrastructure and engineering services across Mumbai, Ahmedabad and surrounding markets.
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
          2. ABOUT JMV INFRA
          Large editorial two-column section with substantial company storytelling.
         ========================================================================= */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Heading & Year */}
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                COMPANY PROFILE
              </span>
              <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
                About JMV Infra
              </h2>
              <p className="mt-2 font-sans text-xl font-semibold text-[#E65100]">
                Established in 2019.
              </p>

              <div className="mt-6 border-t border-neutral-200 pt-6">
                <div className="space-y-3 font-sans text-sm text-neutral-600">
                  <p>
                    <strong className="font-semibold text-[#18181B]">Entity:</strong> Engineering & Construction Partnership Firm
                  </p>
                  <p>
                    <strong className="font-semibold text-[#18181B]">Operating Bases:</strong> Mumbai & Ahmedabad
                  </p>
                  <p>
                    <strong className="font-semibold text-[#18181B]">Core Scope:</strong> Civil Works, Superstructures & Infrastructure
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Long-Form Company Storytelling */}
            <div className="space-y-6 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8 lg:col-span-8">
              <p className="text-lg font-medium leading-relaxed text-[#18181B] sm:text-xl sm:leading-8">
                Established in 2019, Jai Maa Vindhyavasini Engineering Infra (JMV Infra) is an engineering and construction partnership firm working across civil construction, infrastructure and related engineering services. The company operates across Mumbai and Ahmedabad, supporting projects that range from building construction and transportation infrastructure to municipal and industrial works.
              </p>

              <p>
                The firm was founded by qualified civil engineering and management professionals to deliver disciplined, hands-on physical execution for complex urban and industrial projects. Our work covers institutional campuses, commercial and industrial superstructures, railway service buildings, municipal arterial roads, and stormwater mitigation systems. Rather than operating as a distant administrative entity, JMV Infra maintains active engineering oversight directly on project sites.
              </p>

              <p>
                JMV Infra combines construction execution with engineering, surveying, consulting, auditing and turnkey capabilities. This comprehensive technical grounding enables our project teams to interface effectively with municipal corporations, statutory authorities, and institutional clients from the earliest phases of site assessment through structural casting and formal project completion.
              </p>

              <p>
                By maintaining direct supervision over plant machinery, quality testing, and sequence coordination, our teams ensure that every package is delivered strictly according to structural drawings, Indian Standard (IS) specifications, and committed handover schedules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          IMAGE BREAK 1: Large Editorial Photography
          Gives visual breath and grounds the company in real site operations.
         ========================================================================= */}
      <section className="border-y border-neutral-200 bg-neutral-100">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-10 lg:py-8">
          <div className="overflow-hidden bg-[#241C16]">
            <img
              src={statementImg}
              alt="JMV Infra heavy civil engineering and structural execution in progress"
              className="h-[380px] w-full object-cover object-center sm:h-[460px] lg:h-[540px]"
              loading="lazy"
            />
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
            Field execution // Civil structural casting and site operations
          </p>
        </div>
      </section>

      {/* =========================================================================
          3. COMPANY STORY / BACKGROUND
          Large paragraph-based development narrative since 2019.
          No timeline cards or milestone boxes.
         ========================================================================= */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                DEVELOPMENT & EVOLUTION
              </span>
              <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
                Our Story
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                How JMV Infra developed from targeted civil packages into a trusted engineering delivery partner across Western India.
              </p>
            </div>

            <div className="space-y-6 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8 lg:col-span-8">
              <p>
                JMV Infra was established in 2019 with an objective rooted in practical engineering: to bridge the gap between technical design drawings and physical on-site construction. In urban infrastructure and civil works, drawings frequently encounter unforeseen site conditions, dense utilities, and rigorous municipal constraints. The company was structured around direct, qualified engineering supervision that addresses these realities on the ground.
              </p>

              <p>
                Beginning with targeted civil packages and municipal contracts, the firm steadily developed its execution scope. Over subsequent years, JMV Infra expanded into institutional campus development, high-traffic arterial road networks, railway platforms, foot overbridges, and reinforced concrete stormwater drain corridors. As project requirements grew, the company backed its site teams with dedicated plant assets—including ready-mix concrete batching plants, asphalt mixing facilities, and aggregate processing units—ensuring direct control over material quality and supply timelines.
              </p>

              <p>
                Today, operating across major commercial centers in Mumbai and Ahmedabad, JMV Infra maintains focused site teams experienced in coordinating with public authorities such as the Brihanmumbai Municipal Corporation (BMC), Ahmedabad Municipal Corporation (AMC), MMRDA, and Western Railway. The company continues to advance through the practical work it delivers, prioritizing engineering integrity and accountable execution above all else.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. OUR WORK & CAPABILITIES
          Three large editorial content blocks separated by clean horizontal lines.
          No small bordered cards or SaaS boxes.
         ========================================================================= */}
      <section className="border-t border-neutral-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Section Header */}
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
              CORE SCOPE OF EXECUTION
            </span>
            <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
              Our Work
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg">
              JMV Infra works across a range of civil, infrastructure and engineering requirements, with project scopes varying from building construction and transportation infrastructure to municipal and industrial works.
            </p>
          </div>

          {/* Three Large Editorial Content Blocks */}
          <div className="mt-16 space-y-16 lg:mt-20 lg:space-y-20">
            {/* 01 CONSTRUCTION */}
            <div className="border-t border-neutral-200 pt-10 lg:pt-14">
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-3xl font-extrabold text-[#E65100] sm:text-4xl">
                    01
                  </span>
                  <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">
                    Construction & Building Works
                  </h3>
                  <p className="mt-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Industrial · Educational · Railway · Municipal
                  </p>
                </div>

                <div className="space-y-5 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8 lg:col-span-8">
                  <p>
                    Our construction work covers a range of building requirements, including industrial facilities, railway buildings, educational buildings, airport and cargo facilities, and municipal buildings. Depending on the project, our scope can extend from civil construction to broader turnkey execution. We manage both conventional reinforced cement concrete (RCC) framed superstructures and pre-engineered steel buildings, taking packages from initial earthwork and deep foundation piling through to structural framing and final finishes.
                  </p>
                  <p>
                    In educational and institutional campuses—such as our work for Orchids The International School facilities in Mumbai and Navi Mumbai—our teams coordinate specialized clear-span sports framing, acoustic auditorium requirements, modern laboratory spaces, and child-safe architecture. Works are scheduled with precision formwork cycles to ensure readiness ahead of academic calendar openings.
                  </p>
                </div>
              </div>
            </div>

            {/* 02 INFRASTRUCTURE */}
            <div className="border-t border-neutral-200 pt-10 lg:pt-14">
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-3xl font-extrabold text-[#E65100] sm:text-4xl">
                    02
                  </span>
                  <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">
                    Infrastructure & Civic Works
                  </h3>
                  <p className="mt-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Roads · Bridges · Drainage · Transit Linkages
                  </p>
                </div>

                <div className="space-y-5 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8 lg:col-span-8">
                  <p>
                    Our infrastructure projects cover municipal roadways, transit corridors, and heavy civil structures engineered to perform under demanding operational conditions. We execute road and highway construction encompassing sub-grade stabilization, wet mix macadam, dense bituminous macadam, and rigid pavement casting for municipal and arterial corridors.
                  </p>
                  <p>
                    Within railway and urban transit environments, our teams construct high-tonnage passenger platforms, structural steel foot overbridges (FOB), and pedestrian interchange conduits. In addition, we execute critical municipal stormwater drainage (SWD) networks, large-span RCC box culverts, and canal retention structures that safeguard dense urban centers against heavy monsoon flooding.
                  </p>
                </div>
              </div>
            </div>

            {/* 03 ENGINEERING & SUPPORT SERVICES */}
            <div className="border-t border-neutral-200 pt-10 lg:pt-14">
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-3xl font-extrabold text-[#E65100] sm:text-4xl">
                    03
                  </span>
                  <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">
                    Engineering & Support Services
                  </h3>
                  <p className="mt-3 font-mono text-xs uppercase tracking-wider text-neutral-500">
                    Consulting · Surveying · Auditing · Turnkey EPC
                  </p>
                </div>

                <div className="space-y-5 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8 lg:col-span-8">
                  <p>
                    Our capabilities extend across construction, infrastructure development, turnkey execution, engineering consulting, surveying and auditing. This allows JMV Infra to support projects at different stages, from initial technical requirements and site assessment through execution and completion.
                  </p>
                  <p>
                    Our engineering services division conducts detailed topographical total-station surveys, quantity surveying, structural health audits, and constructability reviews. By resolving engineering constraints, verifying levels, and aligning drawing details prior to physical pouring, we eliminate execution bottlenecks and ensure adherence to statutory municipal codes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          IMAGE BREAK 2: Site Oversight & Operations
         ========================================================================= */}
      <section className="border-y border-neutral-200 bg-neutral-100">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-10 lg:py-8">
          <div className="overflow-hidden bg-[#241C16]">
            <img
              src={siteImg}
              alt="JMV Infra site engineering, plant coordination, and infrastructure execution"
              className="h-[340px] w-full object-cover object-center sm:h-[420px] lg:h-[480px]"
              loading="lazy"
            />
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
            Site logistics // Material batching, plant coordination, and active field operations
          </p>
        </div>
      </section>

      {/* =========================================================================
          5. OUR APPROACH
          Strong heading and substantial prose paragraphs.
          No 4–6 mini cards or bullet lists.
         ========================================================================= */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                EXECUTION DISCIPLINE
              </span>
              <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
                Our Approach
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                Grounding project execution in practical coordination, technical drawings, and disciplined site supervision.
              </p>
            </div>

            <div className="space-y-6 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8 lg:col-span-8">
              <p className="text-lg font-medium leading-relaxed text-[#18181B] sm:text-xl sm:leading-8">
                Every project begins with understanding the site, scope and practical requirements. Our engineering and site teams coordinate the work from planning through execution, with attention to quality, safety, resources and project schedules.
              </p>

              <p>
                Construction projects inevitably involve multiple interdependent activities taking place simultaneously. Our approach centers on methodical work sequencing so that site mobilization, excavation, foundation piling, reinforced concrete casting, drainage networks, and finishing works proceed without conflict. Drawings, material grades, and specifications are verified by our site engineers before work begins on any individual section.
              </p>

              <p>
                A central component of our execution discipline is managing work within active urban and transport corridors. Working alongside operating railway lines, busy municipal roads, and congested city lanes requires careful coordination with civic bodies, traffic authorities, and utility providers. JMV Infra organizes night concrete pours, barricaded work zones, and scheduled heavy crane lifts to maintain steady progress while ensuring the safety of the workforce and the public.
              </p>

              <p>
                From initial site mobilization to final handover, our focus remains straightforward: build strictly to drawing specifications, comply with applicable IS standards, maintain direct site communication, and deliver reliable infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. WHERE WE WORK (AREAS OF OPERATION)
          Clean editorial presentation of Mumbai & Ahmedabad operations.
          Simple visual treatment, no SaaS dashboard cards.
         ========================================================================= */}
      <section className="border-t border-neutral-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
              AREAS OF OPERATION
            </span>
            <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
              Where We Work
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg">
              JMV Infra currently operates across Mumbai and Ahmedabad, with projects and capabilities spanning building construction, transportation infrastructure, municipal works and industrial requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-8 border-t border-neutral-200 pt-10 sm:mt-16 sm:pt-12 md:grid-cols-2 lg:gap-16">
            {/* Mumbai Region */}
            <div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#E65100]" />
                <h3 className="font-sans text-2xl font-bold tracking-tight text-[#18181B]">
                  Mumbai & Navi Mumbai
                </h3>
              </div>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                Maharashtra // Primary Operations Hub
              </p>
              <p className="mt-4 font-sans text-base leading-relaxed text-neutral-700">
                Operations across the Mumbai Metropolitan Region (MMR) encompass high-density municipal infrastructure, storm water drain (SWD) widening and culverts, arterial road widening, structural railway foot overbridges, and modern multi-storey institutional campuses. Projects are executed in compliance with BMC, MMRDA, Western Railway, and institutional client standards.
              </p>
            </div>

            {/* Ahmedabad Region */}
            <div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[#E65100]" />
                <h3 className="font-sans text-2xl font-bold tracking-tight text-[#18181B]">
                  Ahmedabad
                </h3>
              </div>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-500">
                Gujarat // Regional Engineering Base
              </p>
              <p className="mt-4 font-sans text-base leading-relaxed text-neutral-700">
                Operations centered in Ahmedabad cover civic infrastructure, municipal arterial roads, industrial facilities, academic campuses, and state highway works. Projects are planned and delivered in coordination with the Ahmedabad Municipal Corporation (AMC), Gujarat Public Works Department (PWD), and regional development authorities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. LEADERSHIP & GOVERNANCE
          Understated, highly editorial profile of the founding partners.
          Credible, professional, no SaaS badges.
         ========================================================================= */}
      <section id="leadership" className="scroll-mt-16 border-t border-neutral-200 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
              PARTNERSHIP LEADERSHIP
            </span>
            <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
              Company Leadership
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg">
              JMV Infra is guided by partners with civil engineering qualifications and extensive background in project planning, turnkey execution, and operational governance.
            </p>
          </div>

          <div className="mt-12 grid gap-10 border-t border-neutral-200 pt-10 sm:mt-16 sm:pt-12 md:grid-cols-2 lg:gap-14">
            {/* Santosh Omprakash Pandey */}
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="w-36 h-48 shrink-0 overflow-hidden bg-neutral-100 border border-neutral-200">
                <img
                  src={santoshImg}
                  alt="Santosh Omprakash Pandey - Partner & Executive Director"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div>
                <h3 className="font-sans text-xl font-bold text-[#18181B]">
                  Santosh Omprakash Pandey
                </h3>
                <p className="font-sans text-sm font-semibold text-[#E65100]">
                  Partner & Executive Director
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 mt-1">
                  B.E. (Civil), PGDM
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  Leads technical engineering direction, turnkey EPC execution, project planning, and site mobilization across all civil infrastructure and superstructure contracts.
                </p>
              </div>
            </div>

            {/* Pushpa Omprakash Pandey */}
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="w-36 h-48 shrink-0 overflow-hidden bg-neutral-100 border border-neutral-200">
                <img
                  src={pushpaImg}
                  alt="Pushpa Omprakash Pandey - Partner & Administrative Director"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div>
                <h3 className="font-sans text-xl font-bold text-[#18181B]">
                  Pushpa Omprakash Pandey
                </h3>
                <p className="font-sans text-sm font-semibold text-[#E65100]">
                  Partner & Administrative Director
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 mt-1">
                  Executive Partner
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  Oversees corporate governance, financial planning, statutory compliance, resource deployment, and stakeholder management across operating regions.
                </p>
              </div>
            </div>
          </div>

          {/* Operational Engineering & Site Leadership */}
          <div className="mt-14 border-t border-neutral-200 pt-10">
            <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E65100]">
              PROJECT ENGINEERING & SITE MANAGEMENT
            </h4>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {leadershipMembers.map((member) => (
                <div key={member.name} className="flex gap-4 items-start border border-neutral-200/80 bg-white p-5 shadow-xs">
                  <div className="w-20 h-24 shrink-0 overflow-hidden bg-neutral-100 border border-neutral-200">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h5 className="font-sans text-base font-bold text-[#18181B]">
                      {member.name}
                    </h5>
                    <p className="font-sans text-xs font-semibold text-[#E65100] mt-0.5">
                      {member.designation}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      {member.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* 100+ On-Ground Operations & Machinery Crew Banner */}
            <div className="mt-10 border border-neutral-200 bg-[#241C16] p-6 text-white sm:p-8">
              <div className="grid gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5 overflow-hidden border border-white/10 aspect-[16/11]">
                  <img
                    src={crewImg}
                    alt="JMV Infra 100+ Operations Crew"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="md:col-span-7">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                    FIELD EXECUTION FORCE
                  </span>
                  <h5 className="mt-1 font-sans text-xl font-bold text-white sm:text-2xl">
                    100+ On-Ground Plant & Machinery Operations Crew
                  </h5>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                    Behind our project leadership is a battle-tested workforce of more than 100 certified heavy machinery operators, batching technicians, concrete pump specialists, mechanics, and site safety stewards driving continuous round-the-clock infrastructure delivery.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-neutral-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                      100+ Active Crew
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-neutral-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                      24/7 Shift Mobilization
                    </span>
                    <span className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-neutral-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                      100% PPE & IS Compliant
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. PROJECT EXPERIENCE
          Connecting About page to Projects with 3 large real project photos.
         ========================================================================= */}
      <section className="border-t border-neutral-200 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                DELIVERED RECORD
              </span>
              <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
                Project Experience
              </h2>
              <p className="mt-3 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg">
                Our work spans building construction, roads, railway infrastructure, municipal works, industrial facilities and specialised plant operations.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E65100] transition-colors hover:text-[#BF360C]"
            >
              <span>VIEW ALL PROJECTS</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 3 Real Project Showcases */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 sm:mt-16">
            {/* Project 1: Orchid School Seawoods */}
            <Link
              to="/projects/$slug"
              params={{ slug: "orchid-school-seawood" }}
              className="group flex flex-col border border-neutral-200 bg-[#FAFAFA] transition-all duration-300 hover:border-[#E65100]/60 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-200">
                <img
                  src={orchidSeawoodImg}
                  alt="Orchids The International School, Seawoods"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Seawoods, Navi Mumbai · Educational Campus
                </span>
                <h3 className="mt-2 font-sans text-lg font-bold text-[#18181B] transition-colors group-hover:text-[#E65100]">
                  Orchids The International School, Seawoods
                </h3>
                <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3 font-mono text-xs text-neutral-500">
                  <span>Completed · 2023</span>
                  <span className="font-semibold text-[#E65100] group-hover:underline">
                    View Project →
                  </span>
                </div>
              </div>
            </Link>

            {/* Project 2: Orchid School Masjid Bandar */}
            <Link
              to="/projects/$slug"
              params={{ slug: "orchid-school-masjid-bandar" }}
              className="group flex flex-col border border-neutral-200 bg-[#FAFAFA] transition-all duration-300 hover:border-[#E65100]/60 hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-200">
                <img
                  src={orchidMasjidImg}
                  alt="Orchids The International School, Masjid Bandar"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Masjid Bandar, Mumbai · Institutional Building
                </span>
                <h3 className="mt-2 font-sans text-lg font-bold text-[#18181B] transition-colors group-hover:text-[#E65100]">
                  Orchids The International School, Masjid Bandar
                </h3>
                <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3 font-mono text-xs text-neutral-500">
                  <span>Completed · 2024</span>
                  <span className="font-semibold text-[#E65100] group-hover:underline">
                    View Project →
                  </span>
                </div>
              </div>
            </Link>

            {/* Project 3: AMC Arterial Corridor */}
            <Link
              to="/projects/$slug"
              params={{ slug: "amc-arterial-corridor" }}
              className="group flex flex-col border border-neutral-200 bg-[#FAFAFA] transition-all duration-300 hover:border-[#E65100]/60 hover:shadow-md sm:col-span-2 lg:col-span-1"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-200">
                <img
                  src={project1Img}
                  alt="AMC Arterial Road Infrastructure Package"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Ahmedabad, Gujarat · Road Infrastructure
                </span>
                <h3 className="mt-2 font-sans text-lg font-bold text-[#18181B] transition-colors group-hover:text-[#E65100]">
                  AMC Arterial Road Infrastructure Package
                </h3>
                <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3 font-mono text-xs text-neutral-500">
                  <span>Completed · 2023</span>
                  <span className="font-semibold text-[#E65100] group-hover:underline">
                    View Project →
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. CONTACT CTA: Orange Card with Rounded Corners
         ========================================================================= */}
      <CtaBanner
        eyebrow="HAVE A PROJECT IN MIND?"
        title="Talk to JMV Infra about your next project."
        description="Operating across Mumbai, Ahmedabad, Delhi NCR, and Uttar Pradesh with dedicated civil engineering, heavy plant resources, and site execution teams."
        primaryBtnText="DISCUSS YOUR PROJECT"
        primaryBtnTo="/contact"
        showSecondaryBtn={true}
        secondaryBtnText="EXPLORE ALL PROJECTS"
        secondaryBtnTo="/projects"
        wrapperClassName="bg-white border-t border-neutral-200"
      />
    </div>
  );
}
