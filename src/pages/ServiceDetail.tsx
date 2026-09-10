import { Check, CheckCircle2, ChevronRight, Layers } from "lucide-react";
import { Link, useParams } from "@tanstack/react-router";

import { ServiceCard } from "@/components/ServiceCard";
import { servicesData } from "@/data/servicesData";

export default function ServiceDetailPage() {
  const { slug } = useParams({ from: "/services/$slug" });
  const service = servicesData.find((item) => item.slug === slug || item.id === slug);

  if (!service) {
    return (
      <div className="min-h-[70vh] bg-[#FAFAFA] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-2xl rounded-2xl border border-neutral-200 bg-white p-10 text-center shadow-lg">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E65100]">
            Vertical Undefined
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-[#271E18]">
            Service Not Found
          </h1>
          <p className="mt-4 text-sm text-neutral-600">
            The requested service slug <code className="rounded bg-neutral-100 px-2 py-1 font-mono text-[#E65100]">{slug}</code> is not cataloged in our engineering verticals.
          </p>
          <div className="mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#E65100] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#271E18]"
            >
              <span>← Back to All Services</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const otherServices = servicesData
    .filter((item) => item.id !== service.id && item.slug !== service.slug)
    .slice(0, 3);

  return (
    <div className="bg-white text-[#18181B]">
      {/* =========================================================================
          SECTION 1: ABOUT (Reference Screenshot 1)
          Multi-photo mosaic collage on the left, editorial story + 4 application pills on the right
         ========================================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        {/* Subtle Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-xs font-mono tracking-wider text-neutral-500">
          <Link to="/" className="transition hover:text-[#E65100]">HOME</Link>
          <ChevronRight className="h-3 w-3 text-neutral-400" />
          <Link to="/services" className="transition hover:text-[#E65100]">SERVICES</Link>
          <ChevronRight className="h-3 w-3 text-neutral-400" />
          <span className="text-[#E65100] font-bold uppercase">{service.shortTitle ?? service.title}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: 4-Photo Collage Mosaic (5 Cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="space-y-3">
              <div className="overflow-hidden rounded-xl border border-neutral-200/80 shadow-sm">
                <img
                  src={service.collageImages[0]}
                  alt={`${service.title} execution on site`}
                  className="h-44 w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-neutral-200/80 shadow-sm">
                <img
                  src={service.collageImages[1]}
                  alt={`${service.title} machinery`}
                  className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>
            <div className="space-y-3 pt-4">
              <div className="overflow-hidden rounded-xl border border-neutral-200/80 shadow-sm">
                <img
                  src={service.collageImages[2]}
                  alt={`${service.title} construction team`}
                  className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-neutral-200/80 shadow-sm">
                <img
                  src={service.collageImages[3]}
                  alt={`${service.title} finished work`}
                  className="h-44 w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Title, Story, and 4 Application Pills (7 Cols) */}
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#271E18] tracking-tight leading-tight">
              {service.aboutTitle ?? `${service.title} in India`}
            </h1>

            {/* Editorial Story (3-4 readable paragraphs) */}
            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-neutral-700">
              {service.aboutStory.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* 2x2 Application Pills (Screenshot 1 matching) */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {service.applications.map((app) => (
                <div
                  key={app}
                  className="flex items-center gap-3 rounded-xl border border-neutral-200/80 bg-[#F8F6F2] p-3.5 transition-colors hover:bg-[#F2EFE9]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#271E18] text-white shadow-xs">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#271E18]">
                    {app}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: WHY IT FAILS vs. WHY CHOOSE JMV (Reference Screenshot 3)
          Two-column side-by-side layout detailing root causes & trust checkmarks
         ========================================================================= */}
      <section className="border-t border-neutral-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            {/* Left Column: Why Projects Fail */}
            <div className="lg:border-r lg:border-neutral-200/80 lg:pr-12">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E65100]">
                IMPORTANT
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#271E18] leading-snug">
                {service.whyItFails.title}
              </h2>
              <div className="mt-3 mb-6 h-[2px] w-12 bg-[#E65100]" />

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-neutral-700">
                {service.whyItFails.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            {/* Right Column: Why Choose JMV for Service in India */}
            <div className="lg:pl-4">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                WHY JMV INFRA
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#271E18] leading-snug">
                {service.whyChooseJmv.title}
              </h2>
              <div className="mt-3 mb-6 h-[2px] w-12 bg-[#271E18]" />

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-neutral-700">
                {service.whyChooseJmv.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* 2x2 Trust Checkmark Badges */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t border-neutral-100">
                {service.whyChooseJmv.badges.map((badge) => (
                  <div key={badge} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#E65100] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-[#271E18]">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: OUR SOLUTIONS (Reference Screenshot 2)
          Centered title + solutions card grid with real site photography
         ========================================================================= */}
      <section className="border-t border-neutral-200/80 bg-[#FAFAFA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Centered Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#E65100]">
              OUR SOLUTIONS
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#271E18] leading-tight">
              {service.solutionsHeadline}
            </h2>
            <div className="mx-auto mt-4 mb-4 h-[2px] w-14 bg-[#E65100]" />
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
              {service.solutionsSubtext}
            </p>
          </div>

          {/* Solution Cards Grid */}
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {service.solutions.map((solution) => (
              <div
                key={solution.title}
                className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#E65100]/40"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start gap-2">
                    <Layers className="h-4 w-4 text-[#E65100] shrink-0 mt-1" />
                    <h3 className="text-base sm:text-lg font-bold text-[#271E18] leading-snug group-hover:text-[#E65100] transition-colors">
                      {solution.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-neutral-600">
                    {solution.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: EXPLORE OTHER SERVICES
          Light grey background, 3-column responsive card grid
         ========================================================================= */}
      <section className="border-t border-neutral-200 bg-[#F4F4F5] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#E65100]">
                DIVERSE PORTFOLIO
              </span>
              <h2 className="mt-2 font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18181B]">
                Explore Other Engineering Verticals
              </h2>
            </div>
            <Link
              to="/services"
              className="text-xs font-bold uppercase tracking-wider text-[#E65100] hover:text-[#271E18] transition-colors"
            >
              View All 14 Verticals →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((other) => (
              <ServiceCard key={other.slug} service={other} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
