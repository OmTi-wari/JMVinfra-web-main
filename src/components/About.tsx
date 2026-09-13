import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import luxuryOfficeImage from "@/assets/luxury-office.jpg";
import { Reveal } from "@/components/Reveal";

export function About() {
  const metrics = [
    { value: "45+", label: "Completed Projects", detail: "Verified public & private works" },
    { value: "1.2M+", label: "Infrastructure Footprint", detail: "Square feet engineered" },
    { value: "2", label: "Core Regional Hubs", detail: "Mumbai HQ & Ahmedabad Hub" },
    { value: "100%", label: "Quality & Safety Compliance", detail: "Strict IS-Code zero-harm culture" },
  ];

  return (
    <section id="about" className="border-b border-[#E5E7EB] bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: High-Impact Site Photo with Thin Orange Corner Bracket Lines */}
          <Reveal className="lg:col-span-5">
            <div className="relative p-3">
              {/* Corner Bracket Lines */}
              <div
                aria-hidden="true"
                className="absolute -top-1 -left-1 h-8 w-8 border-t-2 border-l-2 border-[#E65100]"
              />
              <div
                aria-hidden="true"
                className="absolute -top-1 -right-1 h-8 w-8 border-t-2 border-r-2 border-[#E65100]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-1 -left-1 h-8 w-8 border-b-2 border-l-2 border-[#E65100]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 h-8 w-8 border-b-2 border-r-2 border-[#E65100]"
              />

              {/* Photo Container */}
              <div className="relative overflow-hidden border border-[#E5E7EB] bg-[#271E18] shadow-lg">
                <img
                  src={luxuryOfficeImage}
                  alt="JMV Infra Executive Engineering & Corporate Operations Office"
                  width={1200}
                  height={1408}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 border border-white/20 bg-black/60 p-3 backdrop-blur-sm">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#E65100]">
                    CORPORATE OPERATIONS
                  </span>
                  <p className="font-mono text-xs font-semibold text-white">
                    Executive Engineering & Regional HQ
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Narrative Block */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
                <span className="h-1.5 w-1.5 bg-[#E65100]" />
                <span>ABOUT JMV INFRA</span>
              </div>

              <h2 className="mt-4 font-mono text-3xl font-black uppercase leading-[1.08] tracking-tight text-[#18181B] sm:text-4xl lg:text-[2.75rem]">
                Building Through
                <span className="block text-[#E65100]">Practical Engineering.</span>
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-7 text-neutral-600 sm:text-base">
                <p>
                  Established in 2019, <strong>Jai Maa Vindhyavasini Engineering Infra</strong> (JMV Infra) is an engineering and construction firm involved in civil construction and infrastructure works. The company is currently operating in Mumbai and Ahmedabad, working on projects across buildings, transportation infrastructure, municipal works and other civil construction requirements.
                </p>
                <p>
                  Since its establishment, JMV Infra has been involved in different types of construction work, adapting its execution to the requirements of each project and site. The company's work ranges from building construction and structural works to roads, railway infrastructure, drainage systems and public infrastructure. Each project brings its own site conditions, drawings, specifications and execution requirements, and the work is planned around these practical requirements.
                </p>
              </div>

              {/* Explore More CTA */}
              <div className="mt-8 flex items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 bg-[#E65100] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#2C1D11] hover:shadow-md"
                >
                  <span>Explore More</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="h-px flex-1 bg-[#E5E7EB]" aria-hidden="true" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Live Counter Strip: 4 Prominent Metrics */}
        <Reveal delay={200}>
          <div className="mt-16 grid grid-cols-2 gap-4 border-y border-[#E5E7EB] bg-[#FAFAFA] py-8 md:grid-cols-4 md:divide-x md:divide-[#E5E7EB]">
            {metrics.map((m, idx) => (
              <div key={m.label} className={`px-4 sm:px-6 ${idx > 0 ? "max-md:border-t max-md:border-[#E5E7EB] max-md:pt-4" : ""}`}>
                <div className="font-mono text-3xl font-black tracking-tight text-[#18181B] sm:text-4xl lg:text-5xl">
                  <span className="text-[#E65100]">{m.value}</span>
                </div>
                <div className="mt-2 font-sans text-xs font-bold uppercase tracking-wider text-[#18181B]">
                  {m.label}
                </div>
                <div className="mt-1 text-[11px] text-neutral-500">
                  {m.detail}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
