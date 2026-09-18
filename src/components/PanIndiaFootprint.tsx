import { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Crosshair,
  Maximize2,
  Minimize2,
  Radio,
  Truck,
  Building,
  Activity,
  MapPin,
} from "lucide-react";

import { footprintHubs, type FootprintHub } from "@/data/footprintData";
import { INDIA_SVG_PATH, INDIA_SVG_VIEWBOX } from "./IndiaFootprintMap/indiaMapPath";
import { EngineeringDossier } from "./IndiaFootprintMap/EngineeringDossier";
import { Reveal } from "@/components/Reveal";

export function PanIndiaFootprint() {
  const [selectedHub, setSelectedHub] = useState<FootprintHub | null>(null);
  const [hoveredHub, setHoveredHub] = useState<FootprintHub | null>(null);
  const [zoomedIn, setZoomedIn] = useState(false);

  const getTransform = () => {
    if (selectedHub && zoomedIn) {
      const originX = `${selectedHub.svgX}%`;
      const originY = `${selectedHub.svgY}%`;
      return {
        scale: 1.35,
        originX,
        originY,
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
    <section className="relative overflow-hidden bg-[#271E18] py-24 text-white lg:py-32">
      {/* Blueprint Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          {/* Section Header (HG Infra Style) */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 border border-[#E65100]/40 bg-[#E65100]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
              <Radio className="h-3 w-3 animate-pulse" />
              <span>PAN INDIA PRESENCE</span>
            </div>
            <h2 className="mt-4 font-mono text-3xl font-black uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              JMV - PAN India Footprint
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 bg-[#E65100]" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Engineering excellence across urban municipal corridors, railways, and industrial networks.
            </p>
          </div>
        </Reveal>

        {/* 3-Column Layout: Left Stats, Center Interactive Map, Right Stats */}
        <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Flanking Stats */}
          <div className="space-y-6 lg:col-span-3">
            {/* Stat 1: 3000+ */}
            <div className="border border-white/10 bg-[#1E1B18]/90 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#E65100]">
                <span>FLEET & MACHINERY</span>
                <Truck className="h-4 w-4" />
              </div>
              <div className="mt-3 font-mono text-4xl font-black text-white sm:text-5xl">
                3000<span className="text-[#E65100]">+</span>
              </div>
              <div className="mt-1 font-sans text-xs font-bold uppercase tracking-wider text-neutral-200">
                Equipment & Fleet Assets
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-neutral-400">
                Earthmovers, transit mixers, laser screeds, and heavy vibratory rollers mobilized on active sites.
              </p>
            </div>

            {/* Stat 2: 45+ */}
            <div className="border border-white/10 bg-[#1E1B18]/90 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#E65100]">
                <span>DELIVERED PACKAGES</span>
                <Building className="h-4 w-4" />
              </div>
              <div className="mt-3 font-mono text-4xl font-black text-white sm:text-5xl">
                45<span className="text-[#E65100]">+</span>
              </div>
              <div className="mt-1 font-sans text-xs font-bold uppercase tracking-wider text-neutral-200">
                Executed Landmarks
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-neutral-400">
                Transit hubs, storm water drains, railway overbridges, and industrial complexes delivered.
              </p>
            </div>
          </div>

          {/* Center Display: Interactive SVG Map of India */}
          <div className="relative overflow-hidden border border-white/10 bg-[#1E1B18] shadow-2xl lg:col-span-6">
            {/* Top HUD Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#171412] px-4 py-2.5 font-mono text-[10px] text-neutral-300">
              <div className="flex items-center gap-2">
                <Crosshair className="h-3.5 w-3.5 text-[#E65100]" />
                <span className="font-bold text-white">INTERACTIVE GEODETIC GRID</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-neutral-400">
                  <Compass className="h-3 w-3 text-[#E65100]" />
                  <span>TRUE NORTH</span>
                </div>
                <button
                  onClick={() => setZoomedIn(!zoomedIn)}
                  type="button"
                  className="hidden items-center gap-1 border border-white/15 px-2 py-0.5 text-neutral-300 hover:text-white sm:inline-flex"
                >
                  {zoomedIn ? <Minimize2 className="h-2.5 w-2.5" /> : <Maximize2 className="h-2.5 w-2.5" />}
                  <span>{zoomedIn ? "Reset" : "Focus"}</span>
                </button>
              </div>
            </div>

            {/* Map Canvas */}
            <div className="relative flex h-[480px] w-full items-center justify-center p-3 sm:h-[540px]">
              {/* Radial Coordinate Overlay */}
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
                {/* India SVG */}
                <svg
                  viewBox={INDIA_SVG_VIEWBOX}
                  className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)]"
                  preserveAspectRatio="xMidYMid meet"
                  aria-label="Interactive India Map"
                >
                  <defs>
                    <linearGradient id="panIndiaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2F251E" />
                      <stop offset="50%" stopColor="#241C16" />
                      <stop offset="100%" stopColor="#1B1511" />
                    </linearGradient>
                  </defs>

                  <path
                    d={INDIA_SVG_PATH}
                    fill="url(#panIndiaGrad)"
                    stroke="#44352C"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    className="transition-colors duration-500 hover:fill-[#382B22]"
                  />
                </svg>

                {/* Radar Pins */}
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
                        aria-label={`Open engineering dossier for ${hub.cityName}`}
                      >
                        {/* Concentric Dual Radar Pulse */}
                        <span className="relative flex h-7 w-7 items-center justify-center">
                          <motion.span
                            animate={{ scale: [1, 2.2], opacity: [0.85, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                            className="absolute h-7 w-7 rounded-full border border-[#E65100] bg-[#E65100]/20"
                          />
                          <motion.span
                            animate={{ scale: [1, 2.2], opacity: [0.85, 0] }}
                            transition={{ duration: 2, delay: 0.6, repeat: Infinity, ease: "easeOut" }}
                            className="absolute h-7 w-7 rounded-full border border-[#E65100]/60"
                          />
                          <span
                            className={`absolute h-4 w-4 rounded-full border transition-all ${
                              isSelected || isHovered
                                ? "scale-125 border-[#E65100] bg-[#E65100]/30"
                                : "border-white/30"
                            }`}
                          />
                          <span className="relative z-10 h-2 w-2 rounded-full bg-[#E65100] shadow-[0_0_8px_#E65100]" />
                        </span>

                        {/* Monospace Tag Label */}
                        <div
                          className={`pointer-events-none absolute ${
                            hub.labelPosition === "left"
                              ? "right-full mr-1.5"
                              : "left-full ml-1.5"
                          } flex items-center whitespace-nowrap transition-all duration-300 ${
                            isSelected || isHovered
                              ? "opacity-100 scale-105"
                              : "opacity-85 group-hover:opacity-100"
                          }`}
                        >
                          <div className="flex items-center gap-1 border border-white/15 bg-black/80 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white backdrop-blur-sm">
                            <span className="h-1 w-1 rounded-full bg-[#E65100]" />
                            <span>{hub.tag}</span>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* Bottom Quick-Switch Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#171412] px-4 py-2.5 font-mono text-[10px]">
              <span className="text-neutral-400">CLICK PIN TO VIEW REGIONAL DOSSIER</span>
              <div className="flex flex-wrap gap-2">
                {footprintHubs.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => handleSelectHub(h)}
                    className="border border-white/15 bg-white/5 px-2 py-0.5 text-neutral-300 hover:border-[#E65100] hover:text-white"
                  >
                    {h.cityName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Flanking Stats */}
          <div className="space-y-6 lg:col-span-3">
            {/* Stat 3: 25+ */}
            <div className="border border-white/10 bg-[#1E1B18]/90 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#E65100]">
                <span>ONGOING SITES</span>
                <Activity className="h-4 w-4" />
              </div>
              <div className="mt-3 font-mono text-4xl font-black text-white sm:text-5xl">
                25<span className="text-[#E65100]">+</span>
              </div>
              <div className="mt-1 font-sans text-xs font-bold uppercase tracking-wider text-neutral-200">
                Active Sites
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-neutral-400">
                Concurrent execution across urban arterial roads, railway tracksides, and airport packages.
              </p>
            </div>

            {/* Stat 4: 4 */}
            <div className="border border-white/10 bg-[#1E1B18]/90 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#E65100]">
                <span>COMMAND BASES</span>
                <MapPin className="h-4 w-4" />
              </div>
              <div className="mt-3 font-mono text-4xl font-black text-white sm:text-5xl">
                4
              </div>
              <div className="mt-1 font-sans text-xs font-bold uppercase tracking-wider text-neutral-200">
                Strategic Regional Hubs
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-neutral-400">
                Direct operations command and project execution footprint across Maharashtra, Gujarat, Delhi (NCR), and Uttar Pradesh.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Dossier Slide-Over Drawer */}
      <EngineeringDossier hub={selectedHub} onClose={handleCloseDossier} />
    </section>
  );
}
