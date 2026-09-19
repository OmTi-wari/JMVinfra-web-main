import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import type { ServiceDetail } from "@/data/servicesData";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: ServiceDetail;
  className?: string;
};

export function ServiceCard({ service, className }: ServiceCardProps) {
  const displayTitle = service.shortTitle ?? service.title;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden bg-white border border-neutral-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-md",
        className,
      )}
    >
      {/* Large Photography Container with subtle hover zoom */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
        <img
          src={service.heroImage}
          alt={displayTitle}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
      </div>

      {/* Card Content with generous breathing room */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Small Category Label */}
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#E65100]">
          {service.category}
        </p>

        {/* Service Name */}
        <h3 className="mt-2.5 font-sans text-xl font-bold tracking-tight text-[#18181B] transition-colors group-hover:text-[#E65100]">
          {displayTitle}
        </h3>

        {/* One Short Description */}
        <p className="mt-3 text-sm leading-relaxed text-neutral-600 line-clamp-3">
          {service.shortDescription}
        </p>

        {/* Action Link: EXPLORE SERVICE → */}
        <div className="mt-auto pt-6">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E65100] transition-colors group-hover:text-[#BF360C]">
            <span>EXPLORE SERVICE</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>

      {/* Clickable Overlay Link covering the entire card */}
      <Link
        to="/services/$slug"
        params={{ slug: service.slug }}
        className="absolute inset-0 z-10"
        aria-label={`Explore ${displayTitle}`}
      />
    </article>
  );
}

