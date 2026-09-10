import { ArrowRight, Building2, HardHat, Landmark, Plane, Route, School, ShieldCheck, TrainFront, Wrench, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";

import type { ServiceDetail } from "@/data/servicesData";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  "road-construction": Route,
  "airport-epc": Plane,
  "railway-projects": TrainFront,
  "platforms-fobs": Layers,
  "industrial-construction": Building2,
  "school-projects": School,
  "cargo-logistics": HardHat,
  "bmc-projects": HardHat,
  "amc-projects": Wrench,
  mmrd: Landmark,
  "swd-drainage": Layers,
  "turnkey-solutions": ShieldCheck,
  "rcc-design-audits": Building2,
  "pwd-projects": Route,
};

type ServiceCardProps = {
  service: ServiceDetail;
  className?: string;
};

export function ServiceCard({ service, className }: ServiceCardProps) {
  const Icon = iconMap[service.slug] ?? Building2;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#E65100]/60 hover:shadow-xl",
        className,
      )}
    >
      {/* 16:9 Image container with desaturated base tint and hover zoom */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#271E18]">
        <img
          src={service.heroImage}
          alt={service.title}
          className="h-full w-full object-cover opacity-90 filter grayscale-[35%] transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
          <span>{service.category}</span>
        </div>

        {/* Floating Quick Spec Pill */}
        <div className="absolute bottom-3 right-4 text-[10px] font-mono text-white/80 backdrop-blur-sm bg-black/40 px-2.5 py-0.5 rounded border border-white/10">
          {service.quickSpecs.primaryDelivery}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-[#E65100] transition-colors group-hover:bg-[#E65100] group-hover:text-white">
            <Icon className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#E65100]">
            {service.shortTitle ?? service.title}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-[#18181B] transition-colors group-hover:text-[#E65100]">
          {service.title}
        </h3>

        <p className="mt-2.5 text-xs leading-relaxed text-[#18181B]/70 line-clamp-2">
          {service.shortDescription}
        </p>

        {/* Structured Scope Deliverables Mini-List */}
        <div className="mt-5 border-t border-neutral-100 pt-4">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-400">
            Key Deliverables
          </p>
          <ul className="mt-2.5 space-y-1.5 text-xs text-neutral-600">
            {service.scopeItems.slice(0, 2).map((item) => (
              <li key={item.title} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#E65100]" />
                <span className="truncate">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom CTA with animated sliding arrow */}
        <div className="mt-auto pt-6 border-t border-neutral-100 flex items-center justify-between">
          <span className="text-xs font-semibold text-neutral-600 transition-colors group-hover:text-[#E65100]">
            Explore Vertical
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 transition-all duration-300 group-hover:bg-[#E65100] group-hover:text-white group-hover:translate-x-1.5">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      {/* Clickable Overlay Link */}
      <Link
        to="/services/$slug"
        params={{ slug: service.slug }}
        className="absolute inset-0 z-10"
        aria-label={`Explore ${service.title}`}
      />
    </article>
  );
}
