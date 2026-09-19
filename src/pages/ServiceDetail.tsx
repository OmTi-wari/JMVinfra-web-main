import { ArrowRight, ChevronRight } from "lucide-react";
import { Link, useParams } from "@tanstack/react-router";

import { ServiceCard } from "@/components/ServiceCard";
import { servicesData } from "@/data/servicesData";

export default function ServiceDetailPage() {
  const { slug } = useParams({ from: "/services/$slug" });
  const service = servicesData.find((item) => item.slug === slug || item.id === slug);

  if (!service) {
    return (
      <div className="min-h-[70vh] bg-[#FAFAFA] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-2xl border border-neutral-200 bg-white p-10 text-center shadow-sm">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E65100]">
            SERVICE DIRECTORY
          </span>
          <h1 className="mt-3 font-sans text-3xl font-extrabold text-[#18181B]">
            Service Not Found
          </h1>
          <p className="mt-4 text-sm text-neutral-600">
            The requested service <code className="rounded bg-neutral-100 px-2 py-1 font-mono text-[#E65100]">{slug}</code> could not be found in our directory.
          </p>
          <div className="mt-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-[#E65100] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#BF360C]"
            >
              <span>← Back to All Services</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const displayTitle = service.shortTitle ?? service.title;

  // Prioritize related services from same broad category
  const relatedServices = servicesData
    .filter((item) => item.id !== service.id && item.slug !== service.slug)
    .sort((a, b) => (a.category === service.category ? -1 : 1))
    .slice(0, 3);

  return (
    <div className="bg-[#FAFAFA] text-[#18181B]">
      {/* =========================================================================
          1. HEADER & INTRODUCTION
          Clean, authoritative service profile introduction.
         ========================================================================= */}
      <section className="border-b border-neutral-200 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Breadcrumbs Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono text-xs tracking-wider text-neutral-500">
            <Link to="/" className="transition hover:text-[#E65100]">HOME</Link>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <Link to="/services" className="transition hover:text-[#E65100]">SERVICES</Link>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="font-bold text-[#E65100] uppercase">{displayTitle}</span>
          </nav>

          {/* Service Category & Title */}
          <div className="max-w-4xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
              {service.category}
            </span>
            <h1 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl lg:text-5xl">
              {displayTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg sm:leading-8">
              {service.summary || service.shortDescription}
            </p>
          </div>

          {/* =====================================================================
              2. IMAGE GALLERY
              4 site execution photos presented in a balanced photographic showcase.
             ===================================================================== */}
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {service.collageImages.map((img, idx) => (
              <div key={idx} className="overflow-hidden bg-neutral-900 border border-neutral-200/90 shadow-xs">
                <img
                  src={img}
                  alt={`${displayTitle} execution photography ${idx + 1}`}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. WHAT WE DO
          Editorial explanation of the service capability and site requirements.
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                CAPABILITY OVERVIEW
              </span>
              <h2 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">
                What We Do
              </h2>
            </div>

            <div className="space-y-5 font-sans text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8 lg:col-span-8">
              {service.aboutStory.slice(0, 3).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. WHAT THE SERVICE COVERS
          3–4 concise capability items without technical clutter.
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
              SCOPE OF WORK
            </span>
            <h2 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">
              What the Service Covers
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600">
              Key operational capabilities delivered across physical project sites.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.applications.slice(0, 4).map((app, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between border border-neutral-200/90 bg-white p-6 shadow-xs"
              >
                <span className="font-mono text-xs font-bold text-[#E65100]">
                  0{idx + 1}.
                </span>
                <h3 className="mt-4 font-sans text-base font-bold text-[#18181B]">
                  {app}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. WHY IT MATTERS & OUR APPROACH
          Clean dual-column editorial section with direct headings.
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Column 1: Engineering Considerations */}
            <div className="space-y-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                ENGINEERING CONSIDERATIONS
              </span>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-[#18181B]">
                Engineering Requirements
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-neutral-700">
                {service.whyItFails.paragraphs.slice(0, 2).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Column 2: Our Approach */}
            <div className="space-y-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                METHODOLOGY
              </span>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-[#18181B]">
                Our Approach
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-neutral-700">
                {service.whyChooseJmv.paragraphs.slice(0, 2).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. RELATED SERVICES
          3 clean service directory cards.
         ========================================================================= */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                SERVICE DIRECTORY
              </span>
              <h2 className="mt-2 font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B]">
                Related Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#E65100] transition-colors hover:text-[#BF360C]"
            >
              <span>View All 14 Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {relatedServices.map((related) => (
              <ServiceCard key={related.slug} service={related} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. CONTACT CTA
          Direct consultation banner.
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
