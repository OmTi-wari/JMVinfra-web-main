import { useState } from "react";
import { motion } from "framer-motion";

import { footprintHubs, type FootprintHub } from "@/data/footprintData";
import { INDIA_SVG_PATH, INDIA_SVG_VIEWBOX } from "./IndiaFootprintMap/indiaMapPath";
import { EngineeringDossier } from "./IndiaFootprintMap/EngineeringDossier";
import { cn } from "@/lib/utils";

interface PanIndiaFootprintProps {
  id?: string;
  className?: string;
}

// Operational and expanding locations
const activeAndExpandingHubs = footprintHubs.filter(
  (hub) => ["mumbai", "ahmedabad", "delhi", "uttar-pradesh"].includes(hub.id)
);

export function PanIndiaFootprint({
  id = "pan-india-map",
  className = "",
}: PanIndiaFootprintProps) {
  const [selectedHub, setSelectedHub] = useState<FootprintHub | null>(null);
  const [hoveredHub, setHoveredHub] = useState<FootprintHub | null>(null);

  const handleSelectHub = (hub: FootprintHub) => {
    setSelectedHub(hub);
  };

  const handleCloseDossier = () => {
    setSelectedHub(null);
  };

  return (
    <section
      id={id}
      className={cn(
        "border-t border-neutral-800 bg-[#201814] py-16 text-white sm:py-20 lg:py-24",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Heading, Narrative, and 4 Operating & Expanding Locations */}
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
              WHERE WE WORK
            </span>
            <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Engineering Across Strategic Indian States
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
              Established across Maharashtra and Gujarat, JMV Infra is actively expanding operations into Delhi NCR and Uttar Pradesh, bringing turnkey engineering and civil infrastructure execution to key national growth corridors.
            </p>

            {/* Operational & Expanding Hubs Cards */}
            <div className="mt-8 space-y-3.5">
              {activeAndExpandingHubs.map((hub) => {
                const isExpansion = hub.id === "delhi" || hub.id === "uttar-pradesh";
                const isSelected = selectedHub?.id === hub.id;
                const isHovered = hoveredHub?.id === hub.id;

                return (
                  <div
                    key={hub.id}
                    onClick={() => handleSelectHub(hub)}
                    onMouseEnter={() => setHoveredHub(hub)}
                    onMouseLeave={() => setHoveredHub(null)}
                    className={cn(
                      "cursor-pointer border p-4.5 transition-all",
                      isSelected || isHovered
                        ? "border-[#E65100] bg-white/10"
                        : "border-white/10 bg-white/5 hover:border-white/25"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E65100]">
                        {hub.state.toUpperCase()}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-xs",
                          isExpansion
                            ? "border border-[#E65100]/60 bg-[#E65100]/20 text-orange-200"
                            : "border border-white/20 bg-white/10 text-neutral-300"
                        )}
                      >
                        {isExpansion ? "EXPANDING TO STATE" : "OPERATIONAL BASE"}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <h3 className="font-sans text-lg font-bold text-white">
                        {hub.cityName}
                      </h3>
                      <span className="font-mono text-[10px] text-neutral-400 group-hover:text-white">
                        View Dossier →
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                      {hub.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Clean India SVG Map with Location Markers */}
          <div className="relative overflow-hidden border border-white/10 bg-[#171310] p-6 lg:col-span-7">
            <div className="relative flex h-[390px] sm:h-[450px] lg:h-[500px] w-full items-center justify-center">
              {/* Subtle Grid Pattern */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: "radial-gradient(circle at 1px 1px, #E65100 1.2px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
                aria-hidden="true"
              />

              <div className="relative aspect-[666.67/777.33] h-full max-h-full">
                <svg
                  viewBox={INDIA_SVG_VIEWBOX}
                  className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                  preserveAspectRatio="xMidYMid meet"
                  aria-label="Map of India showing JMV Infra operating and expanding states"
                >
                  <defs>
                    <linearGradient id="panIndiaMapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2A211B" />
                      <stop offset="100%" stopColor="#1E1712" />
                    </linearGradient>
                  </defs>

                  <path
                    d={INDIA_SVG_PATH}
                    fill="url(#panIndiaMapGrad)"
                    stroke="#44352C"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Markers for Core & Expanding Hubs */}
                {activeAndExpandingHubs.map((hub) => {
                  const isSelected = selectedHub?.id === hub.id;
                  const isHovered = hoveredHub?.id === hub.id;
                  const isExpansion = hub.id === "delhi" || hub.id === "uttar-pradesh";
                  const isLeftLabel = hub.labelPosition === "left";

                  return (
                    <div
                      key={hub.id}
                      style={{
                        left: `${hub.svgX}%`,
                        top: `${hub.svgY}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectHub(hub)}
                        onMouseEnter={() => setHoveredHub(hub)}
                        onMouseLeave={() => setHoveredHub(null)}
                        className="group relative flex items-center focus:outline-none"
                        aria-label={`View ${hub.cityName} details`}
                      >
                        <span className="relative flex h-7 w-7 items-center justify-center">
                          <span
                            className={cn(
                              "absolute h-6 w-6 rounded-full border transition-all duration-300",
                              isSelected || isHovered
                                ? "scale-125 border-[#E65100] bg-[#E65100]/30 animate-ping"
                                : isExpansion
                                ? "border-amber-500/60 animate-pulse"
                                : "border-[#E65100]/50"
                            )}
                          />
                          <span
                            className={cn(
                              "relative z-10 h-2.5 w-2.5 rounded-full shadow-[0_0_10px_#E65100]",
                              isExpansion ? "bg-amber-500" : "bg-[#E65100]"
                            )}
                          />
                        </span>

                        <div
                          className={cn(
                            "pointer-events-none absolute flex items-center whitespace-nowrap transition-all duration-200 z-30",
                            isLeftLabel ? "right-full mr-2" : "left-full ml-2",
                            isSelected || isHovered
                              ? "opacity-100 scale-105"
                              : "opacity-85 group-hover:opacity-100"
                          )}
                        >
                          <span className="flex items-center gap-1.5 border border-white/20 bg-black/90 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-white backdrop-blur-sm">
                            <span>{hub.cityName.toUpperCase()}</span>
                            {isExpansion && (
                              <span className="text-[8px] text-amber-400 font-semibold">(EXPANDING)</span>
                            )}
                          </span>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[10px] font-mono text-neutral-400">
              <span>EXPANDING STATE FOOTPRINT: MAHARASHTRA · GUJARAT · DELHI NCR · UTTAR PRADESH</span>
              <span>CLICK ANY LOCATION FOR DOSSIER</span>
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Dossier Modal */}
      <EngineeringDossier hub={selectedHub} onClose={handleCloseDossier} />
    </section>
  );
}
