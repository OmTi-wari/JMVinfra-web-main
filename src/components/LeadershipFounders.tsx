import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import santoshImage from "@/assets/santosh.jpeg";
import pushpaImage from "@/assets/Pushpa.png";
import { Reveal } from "@/components/Reveal";

export function LeadershipFounders() {
  return (
    <section className="border-b border-neutral-200 bg-[#F8F6F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          {/* Section Heading */}
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
              OUR LEADERSHIP
            </span>
            <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
              Practical Experience Behind Every Project
            </h2>
            <p className="mt-3 text-base text-neutral-600 sm:text-lg">
              Steered by direct site vigilance, technical engineering background, and hands-on operational leadership.
            </p>
          </div>
        </Reveal>

        {/* Calm Editorial Leadership Grid */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Primary Leader: Santosh Omprakash Pandey (7 Cols) */}
          <Reveal delay={80} className="lg:col-span-7">
            <div className="border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex flex-col sm:flex-row gap-6 sm:items-center">
                <div className="relative shrink-0 overflow-hidden bg-[#241C16] border border-neutral-200 w-32 h-40 sm:w-36 sm:h-44">
                  <img
                    src={santoshImage}
                    alt="Santosh Omprakash Pandey, Founder & Managing Director"
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>

                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E65100]">
                    FOUNDER & MANAGING DIRECTOR
                  </span>
                  <h3 className="mt-1 font-sans text-2xl font-bold tracking-tight text-[#18181B]">
                    Santosh Omprakash Pandey
                  </h3>
                  <p className="mt-1 font-mono text-xs text-neutral-500 font-semibold">
                    B.E. (Civil), PGDM
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-600">
                    Direct oversight across turnkey civil execution, heavy equipment coordination, and technical site compliance.
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-neutral-100 pt-5 space-y-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
                <p>
                  With a formal background in civil engineering and decades of hands-on field experience, Santosh Pandey leads JMV Infra's operations from the project site inward. His approach centers on active engineering supervision, verifying drawings, material testing protocols, and safety compliance across every stage of physical construction.
                </p>
                <p>
                  Under his direction, JMV Infra has developed direct coordination mechanisms between design engineers, heavy machinery operators, and statutory authorities across municipal and state jurisdictions.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Secondary Leadership Profile: Pushpa Omprakash Pandey (5 Cols) */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-5">
                <div className="relative shrink-0 overflow-hidden bg-[#241C16] border border-neutral-200 w-24 h-28">
                  <img
                    src={pushpaImage}
                    alt="Pushpa Omprakash Pandey, Executive Partner"
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>

                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E65100]">
                    EXECUTIVE PARTNER
                  </span>
                  <h4 className="mt-1 font-sans text-xl font-bold text-[#18181B]">
                    Pushpa Omprakash Pandey
                  </h4>
                  <p className="text-xs text-neutral-500">
                    Administrative & Corporate Governance
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-neutral-100 pt-4 text-sm leading-relaxed text-neutral-700">
                <p>
                  Manages firm administration, financial planning, statutory compliances, and organizational strategy, ensuring structured procurement and reliable project governance across Mumbai and Ahmedabad hubs.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* View More Leadership Button */}
        <Reveal delay={150}>
          <div className="mt-12 flex justify-center">
            <Link
              to="/about"
              hash="leadership"
              className="inline-flex items-center gap-2 border border-[#18181B] bg-white px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#18181B] shadow-xs transition-all hover:bg-[#18181B] hover:text-white"
            >
              <span>VIEW MORE</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
