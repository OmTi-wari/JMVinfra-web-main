import { useState } from "react";
import { ArrowRight, Building2, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { Link, Outlet, useLocation } from "@tanstack/react-router";

import { ServiceCard } from "@/components/ServiceCard";
import { servicesData } from "@/data/servicesData";
import { cn } from "@/lib/utils";

type FilterCategory = "All" | "Construction & Buildings" | "Infra & Solutions";

export default function ServicesPage() {
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("All");

  if (location.pathname !== "/services") {
    return <Outlet />;
  }

  const filteredServices = servicesData.filter((service) => {
    if (selectedCategory === "All") return true;
    return service.category === selectedCategory;
  });

  return (
    <div className="bg-[#FAFAFA] text-[#18181B]">
      {/* =========================================================================
          HERO BANNER: L&T / HG Infra Architectural Header
         ========================================================================= */}
      <section className="relative isolate overflow-hidden bg-[#271E18] text-white py-20 lg:py-28">
        <div className="absolute inset-0 -z-10 opacity-15 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-[#E65100]/20 blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E65100]/40 bg-[#E65100]/10 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#E65100]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                CAPABILITY PORTFOLIO // 14 VERTICALS
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineering Capability Across Critical Infrastructure Sectors.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              We execute heavy civil substructures, transit corridors, aerodrome facilities, and municipal water networks with single-point accountability and zero-defect precision.
            </p>
          </div>

          {/* Architectural Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-black text-[#E65100]">14</p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-neutral-400">Engineering Verticals</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-black text-white">IRC / MoRTH</p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-neutral-400">Quality Benchmark</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-black text-white">2 Hubs</p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-neutral-400">Mumbai & Ahmedabad</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-black text-[#E65100]">100%</p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-neutral-400">In-House Mobilization</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FILTER TABS & VERTICALS GRID
         ========================================================================= */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Category Filter Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-neutral-200 pb-6 mb-12">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E65100]">
                Explore by Specialization
              </span>
              <h2 className="text-2xl font-extrabold text-[#18181B]">
                Active Infrastructure Divisions
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(["All", "Construction & Buildings", "Infra & Solutions"] as const).map((cat) => {
                const count = cat === "All"
                  ? servicesData.length
                  : servicesData.filter((s) => s.category === cat).length;
                const isSelected = selectedCategory === cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200",
                      isSelected
                        ? "bg-[#E65100] text-white shadow-md shadow-orange-950/20"
                        : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50",
                    )}
                  >
                    <span>{cat}</span>
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[10px] font-mono",
                        isSelected ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-500",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Elevated Services Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          {/* Bottom Architectural Callout Banner */}
          <div className="mt-20 rounded-2xl border border-neutral-200 bg-[#271E18] p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-[#E65100]/15 blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#E65100]">
                CUSTOM EPC DELIVERY
              </span>
              <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Require a Custom Turnkey or Multi-Disciplinary Scope?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                JMV structures custom joint-venture models, item-rate subcontracts, and design-build engineering accords tailored to municipal, state, and private infrastructure scopes.
              </p>
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E65100] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#271E18]"
                >
                  <span>Discuss Project Requirements</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
