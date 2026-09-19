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

export function PanIndiaFootprint({
  id = "pan-india-map",
  className = "",
}: PanIndiaFootprintProps) {
  const [selectedHub, setSelectedHub] = useState<FootprintHub | null>(null);
  const [hoveredHub, setHoveredHub] = useState<FootprintHub | null>(null);
  const [zoomedIn, setZoomedIn] = useState(false);

  const getTransform = () => {
    if (selectedHub && zoomedIn) {
      return {
        scale: 1.3,
        originX: `${selectedHub.svgX}%`,
        originY: `${selectedHub.svgY}%`,
      };
    }
    return {
      scale: 1,
      originX: "50%",
      originY: "50%",
    };
  };

  const handleSelectHub = (hub: FootprintHub) => {
    setSelectedHub(hub);
    setZoomedIn(true);
  };

  const handleCloseDossier = () => {
    setSelectedHub(null);
    setZoomedIn(false);
  };

  return (
    <section
      id={id}
      className={cn(
        "border-t border-neutral-200 bg-[#201814] py-16 text-white lg:py-24",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Short Heading, Narrative & Single Supporting Metric */}
          <div className="lg:col-span-5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
              OUR FOOTPRINT
            </span>
            <h2 className="mt-3 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Engineering across key infrastructure markets
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
              JMV Infra currently operates across Mumbai, Ahmedabad and other project locations, with capabilities spanning civil, infrastructure and industrial works.
            </p>

            {/* Single Compact Supporting Figure */}
            <div className="mt-8 border-l-2 border-[#E65100] pl-4">
              <div className="font-mono text-3xl font-extrabold text-white sm:text-4xl">
                4+
              </div>
              <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-300">
                Key operating locations
              </p>
              <p className="mt-1 text-xs text-neutral-400">
                Active project execution footprints spanning Maharashtra, Gujarat, Delhi NCR, and Uttar Pradesh.
              </p>
            </div>

            {/* Location Selectors */}
            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                SELECT REGIONAL BASE:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {footprintHubs.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => handleSelectHub(h)}
                    className={cn(
                      "border px-3 py-1.5 font-mono text-xs transition-colors",
                      selectedHub?.id === h.id
                        ? "border-[#E65100] bg-[#E65100] text-white"
                        : "border-white/15 bg-white/5 text-neutral-300 hover:border-white/30 hover:text-white"
                    )}
                  >
                    {h.cityName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Clean India SVG Map (No Bulky Flanking Metric Cards) */}
          <div className="relative overflow-hidden border border-white/10 bg-[#171310] p-4 lg:col-span-7">
            <div className="relative flex h-[380px] sm:h-[440px] lg:h-[480px] w-full items-center justify-center">
              {/* Subtle Grid Dots */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage: "radial-gradient(circle at 1px 1px, #E65100 1.2px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
                aria-hidden="true"
              />

              <motion.div
                animate={getTransform()}
                transition={{ type: "spring", damping: 30, stiffness: 200 }}
                className="relative aspect-[666.67/777.33] h-full max-h-full"
              >
                <svg
                  viewBox={INDIA_SVG_VIEWBOX}
                  className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                  preserveAspectRatio="xMidYMid meet"
                  aria-label="Map of India highlighting JMV operations"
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

                {/* Subtle Location Markers */}
                {footprintHubs.map((hub) => {
                  const isSelected = selectedHub?.id === hub.id;
                  const isHovered = hoveredHub?.id === hub.id;

                  return (
                    <div
                      key={hub.id}
                      style={{
                        left: `${hub.svgX}%`,
                        top: `${hub.svgY}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectHub(hub)}
                        onMouseEnter={() => setHoveredHub(hub)}
                        onMouseLeave={() => setHoveredHub(null)}
                        className="group relative flex items-center focus:outline-none"
                        aria-label={`View ${hub.cityName} engineering details`}
                      >
                        <span className="relative flex h-6 w-6 items-center justify-center">
                          <span
                            className={`absolute h-5 w-5 rounded-full border transition-all ${
                              isSelected || isHovered
                                ? "scale-125 border-[#E65100] bg-[#E65100]/30"
                                : "border-white/30"
                            }`}
                          />
                          <span className="relative z-10 h-2 w-2 rounded-full bg-[#E65100] shadow-[0_0_8px_#E65100]" />
                        </span>

                        <div
                          className={`pointer-events-none absolute ${
                            hub.labelPosition === "left"
                              ? "right-full mr-2"
                              : "left-full ml-2"
                          } flex items-center whitespace-nowrap transition-all duration-200 ${
                            isSelected || isHovered
                              ? "opacity-100 scale-105"
                              : "opacity-80 group-hover:opacity-100"
                          }`}
                        >
                          <span className="border border-white/15 bg-black/85 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white backdrop-blur-sm">
                            {hub.cityName.toUpperCase()}
                          </span>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono text-neutral-400">
              <span>CLICK PIN OR HUB TO VIEW DOSSIER</span>
              <span>WESTERN & NORTHERN HUBS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Engineering Dossier Modal */}
      <EngineeringDossier hub={selectedHub} onClose={handleCloseDossier} />
    </section>
  );
}
