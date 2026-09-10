import { Compass, Quote, Shield, Target } from "lucide-react";

import pushpaImage from "@/assets/Pushpa.png";
import santoshImage from "@/assets/santosh.jpeg";
import { Reveal } from "@/components/Reveal";

export function LeadershipFounders() {
  return (
    <section className="border-b border-[#E5E7EB] bg-[#F8F6F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          {/* Section Header (HG Infra Style) */}
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#E65100]">
              INSPIRING MINDS
            </p>
            <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl lg:text-5xl">
              Our Visionary Leadership
            </h2>
            {/* Orange Underline Divider */}
            <div className="mt-4 h-1 w-16 bg-[#E65100]" aria-hidden="true" />
            <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
              Steered by industry experience, technological innovation, and an uncompromising commitment to structural integrity.
            </p>
          </div>

          {/* Two-Column Leadership Showcase */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Column 1: Founder & Leadership Profile */}
            <div className="flex flex-col border border-[#E5E7EB] bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                {/* Arch-Framed Portrait Container with Subtle Warm Wood/Amber Glow */}
                <div className="relative shrink-0">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-t-[5rem] rounded-b-xl bg-gradient-to-b from-[#E65100]/20 to-[#271E18]/10 blur-md"
                  />
                  <div className="relative h-44 w-36 overflow-hidden rounded-t-[4.5rem] rounded-b-lg border-2 border-[#E65100] bg-[#271E18] shadow-md sm:h-52 sm:w-40">
                    <img
                      src={santoshImage}
                      alt="Santosh Omprakash Pandey, Founder & Managing Director"
                      className="h-full w-full object-cover object-top filter saturate-[1.05]"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Profile Details */}
                <div>
                  <div className="inline-flex items-center gap-1.5 border border-[#E65100]/30 bg-[#E65100]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E65100]">
                    FOUNDER & MANAGING DIRECTOR
                  </div>
                  <h3 className="mt-3 font-mono text-2xl font-bold uppercase tracking-tight text-[#18181B] sm:text-3xl">
                    Santosh Omprakash Pandey
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-neutral-500">
                    B.E. (Civil), PGDM
                  </p>
                  <p className="mt-2 text-xs font-medium text-neutral-600">
                    Direction, Turnkey EPC Execution & Strategic Operations
                  </p>
                </div>
              </div>

              {/* Message from the Desk */}
              <div className="relative mt-8 border-t border-[#E5E7EB] pt-6">
                <Quote className="h-8 w-8 text-[#E65100]/20 absolute right-2 top-4" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E65100]">
                  MESSAGE FROM THE DESK
                </span>
                <blockquote className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base italic">
                  "At JMV, we believe every meter of transit corridor, every foundation pile, and every municipal drain is an enduring pact with public safety and economic resilience. We build with zero compromises on engineering discipline, bringing technical precision, qualified site vigilance, and timeline accountability to India’s most demanding civil works."
                </blockquote>
              </div>
            </div>

            {/* Column 2: Strategic Partners & Advisory */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              {/* Partner Card: Pushpa Omprakash Pandey */}
              <div className="border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md border border-[#E5E7EB] bg-[#271E18]">
                    <img
                      src={pushpaImage}
                      alt="Pushpa Omprakash Pandey, Partner & Administrative Director"
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#E65100]">
                      EXECUTIVE PARTNER
                    </span>
                    <h4 className="mt-1 font-mono text-lg font-bold uppercase text-[#18181B]">
                      Pushpa Omprakash Pandey
                    </h4>
                    <p className="text-xs font-medium text-neutral-500">
                      Partner & Administrative Director
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-600">
                      Corporate Governance, Financial Planning & Administrative Strategy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Vision Highlight Card */}
              <div className="border-l-4 border-[#E65100] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E65100]">
                  <Compass className="h-4 w-4" />
                  <span>CORPORATE VISION</span>
                </div>
                <h4 className="mt-2 font-mono text-base font-bold text-[#18181B]">
                  Scalable EPC Delivery Powering National Corridors
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  To be recognized as Western India's most dependable mid-to-large scale infrastructure partner, delivering complex civil and transit projects that foster sustained economic growth.
                </p>
              </div>

              {/* Mission Highlight Card */}
              <div className="border-l-4 border-[#271E18] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#271E18]">
                  <Target className="h-4 w-4 text-[#E65100]" />
                  <span>CORPORATE MISSION</span>
                </div>
                <h4 className="mt-2 font-mono text-base font-bold text-[#18181B]">
                  Structural Precision & Zero-Harm Site Culture
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  Creating enduring infrastructure through strict IS-code adherence, in-situ material diagnostics, uncompromising job-site safety, and total timeline governance.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
