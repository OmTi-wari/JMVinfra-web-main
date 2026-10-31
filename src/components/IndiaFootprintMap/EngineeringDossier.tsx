import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Crosshair,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react";

import project1 from "@/assets/project-1.jpg";
import highwayImg from "@/assets/highway.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import orchidMasjidImg from "@/assets/orchid-masjid.png";
import orchidSeawoodImg from "@/assets/orchid-seawood.png";
import orchidVikhroliImg from "@/assets/orchid-vikhroli.png";
import laxmiHeights1Img from "@/assets/laxmiheights1.png";
import laxmiHeights2Img from "@/assets/laxmiheights2.png";
import laxmiSanskrutiImg from "@/assets/laxmisanskruti.png";
import laxmiCallistaImg from "@/assets/laxmicallista.png";
import laxmiCallista2Img from "@/assets/laxmicallista2.png";
import cargoImg from "@/assets/cargo.png";
import cargo2Img from "@/assets/cargo2.png";
import { type FootprintHub } from "@/data/footprintData";
import { projectsData } from "@/data/projectsData";

const imageMap: Record<string, string> = {
  "/src/assets/orchid-masjid.png": orchidMasjidImg,
  "/src/assets/orchid-seawood.png": orchidSeawoodImg,
  "/src/assets/orchid-vikhroli.png": orchidVikhroliImg,
  "/src/assets/laxmiheights1.png": laxmiHeights1Img,
  "/src/assets/laxmiheights2.png": laxmiHeights2Img,
  "/src/assets/laxmisanskruti.png": laxmiSanskrutiImg,
  "/src/assets/laxmicallista.png": laxmiCallistaImg,
  "/src/assets/laxmicallista2.png": laxmiCallista2Img,
  "/src/assets/cargo.png": cargoImg,
  "/src/assets/cargo2.png": cargo2Img,
  "/src/assets/project-1.jpg": project1,
  "/src/assets/highway.jpg": highwayImg,
  "/src/assets/project-2.jpg": highwayImg,
  "/src/assets/project-3.jpg": project3,
  "/src/assets/project-4.jpg": project4,
};

interface EngineeringDossierProps {
  hub: FootprintHub | null;
  onClose: () => void;
}

export function EngineeringDossier({ hub, onClose }: EngineeringDossierProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!hub) return null;

  const regionalProjects = hub.featuredProjectSlugs
    .map((slug) => projectsData.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          key="dossier-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          aria-hidden="true"
        />

        {/* Panel Container */}
        <motion.aside
          key="dossier-panel"
          initial={{ x: "100%", y: 0 }}
          animate={{ x: 0, y: 0 }}
          exit={{ x: "100%", y: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 260 }}
          className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-[#1E1B18] text-neutral-100 shadow-2xl max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:h-[88vh] max-md:rounded-t-2xl max-md:border-t"
          role="dialog"
          aria-labelledby="dossier-title"
          aria-modal="true"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#171412] px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#E65100]/40 bg-[#E65100]/10 text-[#E65100]">
                <Crosshair className="h-4 w-4" />
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                <span className="text-[#E65100]">REGIONAL HUD</span> // ID: JMV-{hub.id.toUpperCase()}
              </div>
            </div>
            <button
              onClick={onClose}
              type="button"
              className="group flex h-8 w-8 items-center justify-center rounded-sm border border-white/10 text-neutral-400 transition hover:border-[#E65100] hover:bg-[#E65100]/10 hover:text-white"
              aria-label="Close dossier panel"
            >
              <X className="h-4 w-4 transition group-hover:rotate-90" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-2 border border-[#E65100]/40 bg-[#E65100]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E65100]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E65100]" />
                {hub.badge}
              </div>

              <h2
                id="dossier-title"
                className="mt-3 font-mono text-2xl font-black uppercase tracking-tight text-white sm:text-3xl"
              >
                {hub.cityName} Operations Dossier
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-neutral-400">
                <span className="flex items-center gap-1.5 text-neutral-300">
                  <MapPin className="h-3.5 w-3.5 text-[#E65100]" />
                  {hub.lat.toFixed(4)}° N, {hub.lng.toFixed(4)}° E
                </span>
                <span className="text-neutral-600">|</span>
                <span>STATE: {hub.state.toUpperCase()}</span>
                <span className="text-neutral-600">|</span>
                <span>DATUM: WGS-84</span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                {hub.description}
              </p>
            </div>

            {/* Metric Strip */}
            <div className="mt-6 grid grid-cols-3 gap-2 border-y border-white/10 py-5">
              <div className="border-r border-white/10 pr-2">
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-400">
                  Total Works
                </span>
                <span className="mt-1 block font-mono text-xs font-bold text-white sm:text-sm">
                  {hub.metrics.totalWorks}
                </span>
              </div>
              <div className="border-r border-white/10 px-2">
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-400">
                  Value Band
                </span>
                <span className="mt-1 block font-mono text-xs font-bold text-[#E65100] sm:text-sm">
                  {hub.metrics.valueBand}
                </span>
              </div>
              <div className="pl-2">
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-400">
                  Authorities
                </span>
                <span className="mt-1 block truncate font-mono text-xs font-bold text-white sm:text-sm" title={hub.metrics.keyClients}>
                  {hub.clientAuthorities.slice(0, 2).join(", ")}
                </span>
              </div>
            </div>

            {/* Focus Sectors */}
            <div className="mt-6">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                <span>Core Execution Sectors</span>
                <ShieldCheck className="h-3.5 w-3.5 text-[#E65100]" />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {hub.focusSectors.map((sector) => (
                  <span
                    key={sector}
                    className="border border-white/10 bg-[#272320] px-2.5 py-1 font-mono text-[10px] tracking-wide text-neutral-200"
                  >
                    + {sector}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Stack */}
            <div className="mt-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                  Featured Regional Works ({regionalProjects.length})
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#E65100]">
                  Verified Records
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {regionalProjects.map((project) => {
                  if (!project) return null;
                  const galleryCover = project.gallery[0] ?? "";
                  const thumb = imageMap[galleryCover] ?? galleryCover;

                  return (
                    <article
                      key={project.slug}
                      className="group relative overflow-hidden border border-white/10 bg-[#241F1C] p-4 transition-all duration-300 hover:border-[#E65100]/60 hover:bg-[#2C2622]"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-black">
                        <img
                          src={thumb}
                          alt={project.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18] via-transparent to-black/30" />

                        <div className="absolute left-3 top-3">
                          {project.status === "Ongoing" ? (
                            <span className="inline-flex items-center gap-1.5 border border-[#E65100]/60 bg-black/75 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#E65100]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                              ONGOING
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 border border-emerald-500/60 bg-black/75 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              COMPLETED
                            </span>
                          )}
                        </div>

                        <div className="absolute right-3 top-3">
                          <span className="border border-white/20 bg-black/75 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-neutral-300">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3">
                        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                          <span>CLIENT: {project.client}</span>
                          <span>{project.year}</span>
                        </div>

                        <h3 className="mt-1 font-sans text-base font-semibold tracking-tight text-white transition group-hover:text-[#E65100]">
                          {project.title}
                        </h3>

                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-300">
                          {project.summary}
                        </p>

                        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                          <span className="font-mono text-[10px] text-neutral-400">
                            ROLE: <strong className="text-white">{project.role}</strong>
                          </span>

                          <Link
                            to="/projects/$slug"
                            params={{ slug: project.slug }}
                            onClick={onClose}
                            className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#E65100] transition group-hover:translate-x-1"
                          >
                            View Full Engineering Scope
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Panel Footer */}
          <div className="flex items-center justify-between border-t border-white/10 bg-[#171412] px-6 py-4">
            <Link
              to="/projects"
              onClick={onClose}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-neutral-300 transition hover:text-[#E65100]"
            >
              Filter All {hub.cityName} Projects
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span className="font-mono text-[9px] text-neutral-400">
              JMV INFRASTRUCTURE GROUP
            </span>
          </div>
        </motion.aside>
      </div>
    </AnimatePresence>
  );
}
