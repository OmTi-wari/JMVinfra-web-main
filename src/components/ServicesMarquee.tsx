import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { servicesData } from "@/data/servicesData";

export function ServicesMarquee() {
  // Duplicate the 14 actual client service verticals for seamless infinite scroll
  const doubleMarquee = [...servicesData, ...servicesData];

  return (
    <section className="border-b border-neutral-200 bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
              OUR SERVICES
            </span>
            <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
              Engineering & Infrastructure Capabilities
            </h2>
            <p className="mt-3 text-base text-neutral-600 sm:text-lg">
              Construction and infrastructure capabilities covering buildings, transportation, municipal works, industrial facilities and engineering services.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Infinite Horizontal Service Rail */}
      <div className="relative mt-12 w-full overflow-hidden border-y border-neutral-200 bg-[#FAFAFA] py-6">
        {/* Left & Right Subtle Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#FAFAFA] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#FAFAFA] to-transparent sm:w-24"
        />

        <div className="animate-marquee flex gap-5 px-4">
          {doubleMarquee.map((service, index) => {
            const displayTitle = service.shortTitle ?? service.title;
            const itemNumber = String((index % servicesData.length) + 1).padStart(2, "0");

            return (
              <Link
                key={`${service.slug}-${index}`}
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="group flex w-[280px] sm:w-[320px] shrink-0 flex-col justify-between border border-neutral-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#E65100] hover:shadow-md"
              >
                <div>
                  {/* Item Number & Category */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#E65100]">
                      [{itemNumber}]
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400 group-hover:text-[#E65100] transition-colors">
                      {service.category === "Construction & Buildings" ? "BUILDINGS" : "INFRA"}
                    </span>
                  </div>

                  {/* Title Case Service Name */}
                  <h3 className="mt-4 font-sans text-base sm:text-lg font-bold tracking-tight text-[#18181B] transition-colors group-hover:text-[#E65100] leading-snug">
                    {displayTitle}
                  </h3>

                  {/* Short Phrase */}
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600 line-clamp-2">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Direct Arrow Link */}
                <div className="mt-5 border-t border-neutral-100 pt-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500 group-hover:text-[#E65100] transition-colors">
                    EXPLORE
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#E65100] transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* View All Services Link */}
      <div className="mt-10 text-center">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E65100] transition-colors hover:text-[#BF360C]"
        >
          <span>VIEW ALL SERVICES</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
