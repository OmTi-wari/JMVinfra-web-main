import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers, MapPin, Minus, Plus } from "lucide-react";

import { footprintHubs, type FootprintHub } from "@/data/footprintData";
import { INDIA_MAP_LOCATIONS, INDIA_SVG_VIEWBOX } from "./IndiaFootprintMap/indiaMapPath";
import { cn } from "@/lib/utils";

interface PanIndiaFootprintProps {
  id?: string;
  className?: string;
}

const SVG_WIDTH = 612;
const SVG_HEIGHT = 696;

const HUB_CONNECTIONS: ReadonlyArray<readonly [string, string]> = [
  ["ahmedabad", "delhi"],
  ["delhi", "uttar-pradesh"],
  ["ahmedabad", "mumbai"],
  ["mumbai", "bengaluru"],
];

const OPERATING_STATE_IDS = new Set(footprintHubs.map((hub) => hub.stateId));

export function PanIndiaFootprint({
  id = "pan-india-map",
  className = "",
}: PanIndiaFootprintProps) {
  const [selectedId, setSelectedId] = useState<string>("ahmedabad");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeHubId = hoveredId ?? selectedId;
  const activeHub: FootprintHub | undefined =
    footprintHubs.find((hub) => hub.id === activeHubId) ?? footprintHubs[0];

  const handleSelectHub = (hubId: string) => {
    setSelectedId(hubId);
  };

  return (
    <section
      id={id}
      className={cn(
        "border-y border-neutral-200 bg-[#F7F5F0] py-16 text-[#18181B] sm:py-20 lg:py-24",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Two-Column Editorial Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
              <span className="h-2 w-2 rounded-full bg-[#E65100]" />
              <span>WHERE WE WORK</span>
            </div>
            <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
              Engineering Across
              <span className="block">Strategic Indian States</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:text-right">
            <p className="max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base lg:ml-auto">
              JMV Infra operates across Maharashtra, Gujarat, Karnataka, Delhi NCR, and Uttar
              Pradesh, executing civil construction, infrastructure, and engineering projects across
              these regions.
            </p>
          </div>
        </div>

        {/* Split Layout: Accurate India Map (Left) + Operating Regions Accordion (Right) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* LEFT: Clean Interactive India Map */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-neutral-200/90 bg-[#F3F0E7] p-4 shadow-xs sm:p-6">
              {/* Subtle Architectural Grid Backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(120,105,85,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(120,105,85,0.08)_1px,transparent_1px)] [background-size:28px_28px]"
              />

              <div className="relative mx-auto aspect-[612/696] w-full max-w-[520px]">
                <svg
                  viewBox={INDIA_SVG_VIEWBOX}
                  className="relative z-10 h-full w-full drop-shadow-[0_6px_14px_rgba(44,29,17,0.08)]"
                  preserveAspectRatio="xMidYMid meet"
                  role="img"
                  aria-label="Map of India showing JMV Infra working locations in Maharashtra, Gujarat, Karnataka, Delhi NCR, and Uttar Pradesh"
                >
                  {INDIA_MAP_LOCATIONS.map((location) => {
                    const matchedHub = footprintHubs.find((hub) => hub.stateId === location.id);
                    const isOperatingState = OPERATING_STATE_IDS.has(location.id);
                    const isHighlighted = matchedHub?.id === activeHub?.id;

                    return (
                      <path
                        key={location.id}
                        d={location.path}
                        onClick={matchedHub ? () => handleSelectHub(matchedHub.id) : undefined}
                        onMouseEnter={matchedHub ? () => setHoveredId(matchedHub.id) : undefined}
                        onMouseLeave={matchedHub ? () => setHoveredId(null) : undefined}
                        fill={isHighlighted ? "#F59E64" : isOperatingState ? "#D5CFC2" : "#E2DDD2"}
                        stroke={
                          isHighlighted ? "#D84315" : isOperatingState ? "#9D9587" : "#C9C2B5"
                        }
                        strokeWidth={isHighlighted ? 1.35 : isOperatingState ? 1.0 : 0.65}
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        className={cn(
                          "transition-colors duration-200",
                          matchedHub && "cursor-pointer hover:fill-[#EEA879]",
                        )}
                      >
                        <title>{location.name}</title>
                      </path>
                    );
                  })}

                  {/* Dashed Corridor Connection Lines */}
                  <g className="pointer-events-none">
                    {HUB_CONNECTIONS.map(([fromId, toId]) => {
                      const fromHub = footprintHubs.find((h) => h.id === fromId);
                      const toHub = footprintHubs.find((h) => h.id === toId);
                      if (!fromHub || !toHub) return null;

                      return (
                        <line
                          key={`${fromId}-${toId}`}
                          x1={(fromHub.svgX / 100) * SVG_WIDTH}
                          y1={(fromHub.svgY / 100) * SVG_HEIGHT}
                          x2={(toHub.svgX / 100) * SVG_WIDTH}
                          y2={(toHub.svgY / 100) * SVG_HEIGHT}
                          stroke="#E65100"
                          strokeOpacity={0.45}
                          strokeWidth={1.15}
                          strokeDasharray="3.5 3.5"
                        />
                      );
                    })}
                  </g>
                </svg>

                {/* Interactive City Pins & Pill Labels */}
                {footprintHubs.map((hub) => {
                  const isActive = activeHub?.id === hub.id;
                  const isLeftLabel = hub.labelPosition === "left";

                  return (
                    <div
                      key={hub.id}
                      style={{ left: `${hub.svgX}%`, top: `${hub.svgY}%` }}
                      className={cn(
                        "absolute -translate-x-1/2 -translate-y-1/2",
                        isActive ? "z-30" : "z-20",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectHub(hub.id)}
                        onMouseEnter={() => setHoveredId(hub.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        aria-label={`Select ${hub.cityName}, ${hub.state}`}
                        aria-pressed={selectedId === hub.id}
                        className="group relative flex items-center focus:outline-none"
                      >
                        <span className="relative flex h-6 w-6 items-center justify-center">
                          {isActive && (
                            <span className="absolute h-5 w-5 animate-ping rounded-full bg-[#E65100]/35" />
                          )}
                          <span
                            className={cn(
                              "relative z-10 rounded-full border-2 border-white shadow-sm transition-transform duration-200",
                              isActive
                                ? "h-3 w-3 scale-110 bg-[#E65100]"
                                : "h-2.5 w-2.5 bg-[#E65100]/85 group-hover:scale-110 group-hover:bg-[#E65100]",
                            )}
                          />
                        </span>

                        <span
                          className={cn(
                            "pointer-events-none absolute whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] shadow-xs transition-all duration-200 sm:text-[10px]",
                            isLeftLabel ? "right-full mr-1.5" : "left-full ml-1.5",
                            isActive
                              ? "border-[#E65100] bg-white text-[#18181B] shadow-sm"
                              : "border-neutral-300/90 bg-white/95 text-neutral-700 group-hover:border-[#E65100]/60 group-hover:text-[#18181B]",
                          )}
                        >
                          {hub.cityName}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Map Card Footer Strip */}
              <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-300/70 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                <span className="text-neutral-500">
                  MAHARASHTRA · GUJARAT · KARNATAKA · DELHI NCR · UTTAR PRADESH
                </span>
                <span className="text-[#E65100]">CLICK STATE OR PIN</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Regional Network Accordion List */}
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between border-b border-neutral-200/90 pb-3.5">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-500">
                  REGIONAL NETWORK
                </span>
                <h3 className="mt-1 font-sans text-lg font-extrabold tracking-tight text-[#18181B] sm:text-xl">
                  JMV Infra — Operating Regions
                </h3>
              </div>
              <span className="font-mono text-xs font-semibold text-neutral-500">
                {String(footprintHubs.length).padStart(2, "0")} Regions
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              {footprintHubs.map((hub) => {
                const isSelected = selectedId === hub.id;

                return (
                  <div
                    key={hub.id}
                    onMouseEnter={() => setHoveredId(hub.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={cn(
                      "relative overflow-hidden rounded-2xl border bg-white transition-all duration-200",
                      isSelected
                        ? "border-[#E65100]/75 shadow-[0_14px_34px_-18px_rgba(44,29,17,0.28)] ring-1 ring-[#E65100]/20"
                        : "border-[#E2DCD0] hover:border-[#E65100]/50 hover:shadow-xs",
                    )}
                  >
                    {isSelected && (
                      <div
                        aria-hidden="true"
                        className="h-1 w-full bg-gradient-to-r from-[#E65100] via-[#F46E24] to-[#BF360C]"
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => handleSelectHub(hub.id)}
                      aria-expanded={isSelected}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 px-5 text-left focus:outline-none sm:px-6",
                        isSelected ? "pb-3.5 pt-4.5" : "py-4",
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={cn(
                            "mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-colors",
                            isSelected
                              ? "bg-[#E65100] ring-4 ring-[#E65100]/15"
                              : "bg-[#E65100]/75",
                          )}
                        />
                        <div>
                          <span
                            className={cn(
                              "block font-mono text-[10px] font-bold uppercase tracking-[0.18em]",
                              isSelected ? "text-[#E65100]" : "text-neutral-500",
                            )}
                          >
                            {hub.state} · {hub.cityName}
                          </span>
                          <span className="mt-0.5 block font-sans text-base font-extrabold tracking-tight text-[#18181B] sm:text-lg">
                            {hub.title}
                          </span>
                          {isSelected && (
                            <span className="mt-0.5 block text-xs font-medium text-neutral-500">
                              {hub.subtitle}
                            </span>
                          )}
                        </div>
                      </div>

                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                          isSelected
                            ? "border-[#E65100]/40 bg-[#FFF5EE] text-[#E65100]"
                            : "border-[#E2DCD0] bg-[#F6F3EC] text-neutral-600",
                        )}
                        aria-hidden="true"
                      >
                        {isSelected ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          key={`${hub.id}-body`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#ECE7DD] px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                            <p className="text-sm leading-relaxed text-neutral-600">
                              {hub.description}
                            </p>

                            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {[
                                {
                                  Icon: MapPin,
                                  label: hub.detailPrimaryLabel,
                                  value: hub.detailPrimaryValue,
                                },
                                {
                                  Icon: Layers,
                                  label: hub.detailSecondaryLabel,
                                  value: hub.detailSecondaryValue,
                                },
                              ].map(({ Icon, label, value }) => (
                                <div
                                  key={label}
                                  className="rounded-xl border border-[#DED7CA] bg-[#F4F0E8] p-3.5 sm:p-4"
                                >
                                  <div className="flex items-center gap-2">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#E65100]/12 text-[#E65100]">
                                      <Icon className="h-3.5 w-3.5" />
                                    </span>
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#5A514D]">
                                      {label}
                                    </span>
                                  </div>
                                  <span className="mt-2 block text-xs font-semibold leading-relaxed text-[#18181B]">
                                    {value}
                                  </span>
                                </div>
                              ))}
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2">
                              {hub.focusSectors.map((sector) => (
                                <span
                                  key={sector}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DCD0] bg-[#FAF8F4] px-3 py-1.5 text-[11px] font-semibold text-[#2C1D11]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-[#E65100]"
                                  />
                                  <span>{sector}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
