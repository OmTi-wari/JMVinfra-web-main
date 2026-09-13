import { useState, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Filter,
  Layers,
  MapPin,
  Route,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { PanIndiaFootprint } from "@/components/PanIndiaFootprint";
import {
  projectsData,
  type ProjectItem,
  type ProjectSegment,
} from "@/data/projectsData";
import { cn } from "@/lib/utils";

import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const imageMap: Record<string, string> = {
  "/src/assets/project-1.jpg": project1,
  "/src/assets/project-2.jpg": project2,
  "/src/assets/project-3.jpg": project3,
  "/src/assets/project-4.jpg": project4,
};

const segments: { label: string; value: "All" | ProjectSegment }[] = [
  { label: "All Works", value: "All" },
  { label: "Roads & FOBs", value: "Roads & FOBs" },
  { label: "Airport & Cargo", value: "Airport & Cargo" },
  { label: "SWD & Drainage", value: "SWD & Drainage" },
  { label: "Educational Inst.", value: "Educational Inst." },
  { label: "Industrial RCC", value: "Industrial RCC" },
];

const locations = [
  { label: "All Hubs", value: "All" },
  { label: "Mumbai", value: "Mumbai" },
  { label: "Ahmedabad", value: "Ahmedabad" },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: "easeOut" },
};

export default function ProjectsPage() {
  const [selectedSegment, setSelectedSegment] = useState<"All" | ProjectSegment>("All");
  const [selectedLocation, setSelectedLocation] = useState<string>("All");

  // Filter completed projects
  const completedProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const isCompleted = project.status === "Completed";
      if (!isCompleted) return false;

      const matchesSegment =
        selectedSegment === "All" || project.segment === selectedSegment;

      const matchesLocation =
        selectedLocation === "All" || project.cityHub === selectedLocation;

      return matchesSegment && matchesLocation;
    });
  }, [selectedSegment, selectedLocation]);

  // Upcoming projects (scheduled pipeline)
  const upcomingProjects = useMemo(() => {
    return projectsData.filter(
      (project) => project.status === "Upcoming" || project.status === "Ongoing"
    );
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#18181B]">
      {/* =========================================================================
          HERO: Minimalist Architectural Portfolio Header
         ========================================================================= */}
      <section className="relative isolate overflow-hidden bg-[#271E18] py-20 text-white lg:py-28 border-b border-[#E65100]/30">
        <div className="absolute inset-0 -z-10 opacity-15 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="absolute right-0 top-0 -z-10 h-96 w-96 rounded-full bg-[#E65100]/20 blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Breadcrumb Navigation */}
          <nav className="mb-6 flex items-center gap-2 text-xs font-mono tracking-wider text-neutral-400">
            <Link to="/" className="hover:text-[#E65100] transition-colors">HOME</Link>
            <span className="text-neutral-600">/</span>
            <span className="text-[#E65100] font-bold uppercase">PORTFOLIO</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-[#E65100]/40 bg-[#E65100]/10 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#E65100]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#E65100]">
                PORTFOLIO // JMV ENGINEERING INFRA
              </span>
            </div>

            <h1 className="mt-5 font-mono text-3xl font-black uppercase leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineering Portfolio &
              <span className="block text-[#E65100]">Project Showcase.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              A comprehensive showcase of verified civil infrastructure packages, heavy municipal works, and transit superstructures executed with uncompromising structural discipline across Western India.
            </p>
          </div>

          {/* Quick Stats Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-black text-[#E65100]">45+</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-400">
                Delivered Packages
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-black text-white">₹850 Cr+</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-400">
                Combined Valuation
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-black text-white">2 Hubs</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-400">
                Mumbai & Ahmedabad
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-black text-[#E65100]">100%</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-neutral-400">
                Compliance Adherence
              </p>
            </div>
          </div>

          {/* Flow Anchors Navigation */}
          <div className="mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-6">
            <a
              href="#completed-projects"
              className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs text-neutral-300 transition-colors hover:border-[#E65100] hover:text-white"
            >
              <span>01. Completed Projects</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E65100]" />
            </a>
            <a
              href="#pan-india-map"
              className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs text-neutral-300 transition-colors hover:border-[#E65100] hover:text-white"
            >
              <span>02. Pan-India Footprint (Mumbai & Ahmedabad)</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E65100]" />
            </a>
            <a
              href="#upcoming-projects"
              className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs text-neutral-300 transition-colors hover:border-[#E65100] hover:text-white"
            >
              <span>03. Upcoming Projects</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E65100]" />
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: COMPLETED PROJECTS (FIRST IN FLOW)
         ========================================================================= */}
      <section id="completed-projects" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div {...fadeUp} className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
              <span className="h-1.5 w-1.5 bg-[#E65100]" />
              <span>01 // DELIVERED INFRASTRUCTURE</span>
            </div>
            <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl">
              Completed Projects
            </h2>
            <div className="mt-3 h-1 w-12 bg-[#E65100]" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Verified civil engineering packages delivered to municipal corporations, railway authorities, and industrial leaders across Maharashtra and Gujarat.
            </p>
          </motion.div>

          {/* Minimalist Filter Bar */}
          <div className="mt-10 flex flex-col gap-4 border-y border-neutral-200 py-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Segment Filters */}
            <div className="flex flex-wrap items-center gap-2">
              {segments.map((seg) => {
                const isSelected = selectedSegment === seg.value;
                return (
                  <button
                    key={seg.value}
                    type="button"
                    onClick={() => setSelectedSegment(seg.value)}
                    className={cn(
                      "border px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors",
                      isSelected
                        ? "border-[#E65100] bg-[#E65100] text-white"
                        : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-[#18181B]",
                    )}
                  >
                    {seg.label}
                  </button>
                );
              })}
            </div>

            {/* Hub Filters (Mumbai & Ahmedabad only) */}
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                HUB:
              </span>
              {locations.map((loc) => {
                const isSelected = selectedLocation === loc.value;
                return (
                  <button
                    key={loc.value}
                    type="button"
                    onClick={() => setSelectedLocation(loc.value)}
                    className={cn(
                      "border px-3 py-1 font-mono text-xs transition-colors",
                      isSelected
                        ? "border-[#2C1D11] bg-[#2C1D11] text-white"
                        : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300",
                    )}
                  >
                    {loc.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Completed Projects Grid */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {completedProjects.map((project) => {
              const imageSrc = imageMap[project.gallery[0]] ?? project.gallery[0];
              return (
                <motion.article
                  key={project.slug}
                  {...fadeUp}
                  className="group flex flex-col justify-between border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E65100]/60 hover:shadow-xl"
                >
                  <div>
                    {/* Aspect-Ratio Photo Container */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#271E18]">
                      <img
                        src={imageSrc}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Floating Badges */}
                      <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                        <span className="border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                          {project.authority}
                        </span>

                        <span className="border border-emerald-500/40 bg-black/70 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-400 backdrop-blur-md">
                          COMPLETED • {project.year}
                        </span>
                      </div>

                      {/* Location Chip */}
                      <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 border border-white/20 bg-black/70 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-neutral-200 backdrop-blur-sm">
                        <MapPin className="h-3 w-3 text-[#E65100]" />
                        <span>{project.cityHub}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-3 font-mono text-[10px] text-neutral-500">
                        <span className="uppercase tracking-wider text-[#E65100] font-bold">
                          {project.segment}
                        </span>
                        <span className="font-bold text-[#18181B]">{project.valueBand}</span>
                      </div>

                      <h3 className="mt-3 font-mono text-xl font-bold leading-snug tracking-tight text-[#18181B] transition-colors group-hover:text-[#E65100]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-neutral-600">
                        {project.scopeLine || project.summary}
                      </p>

                      {/* Technical Spec Metrics */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.metrics.slice(0, 3).map((m) => (
                          <span
                            key={m}
                            className="border border-neutral-200 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-neutral-700"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Link */}
                  <div className="border-t border-neutral-100 bg-[#FAFAFA] px-6 py-3.5">
                    <Link
                      to="/projects/$slug"
                      params={{ slug: project.slug }}
                      className="inline-flex items-center justify-between w-full font-mono text-xs font-bold uppercase tracking-wider text-[#E65100] transition-colors hover:text-[#2C1D11]"
                    >
                      <span>Explore Technical Dossier</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {completedProjects.length === 0 && (
            <div className="mt-12 rounded-xl border border-neutral-200 bg-white p-12 text-center">
              <p className="font-mono text-sm uppercase tracking-wider text-neutral-500">
                No completed projects match the selected filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSegment("All");
                  setSelectedLocation("All");
                }}
                className="mt-4 border border-[#E65100] bg-[#E65100] px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: PAN-INDIA MAP (MUMBAI & AHMEDABAD ONLY)
         ========================================================================= */}
      <section id="pan-india-map" className="border-t border-neutral-200">
        <PanIndiaFootprint />
      </section>

      {/* =========================================================================
          SECTION 3: UPCOMING PROJECTS (THIRD IN FLOW)
         ========================================================================= */}
      <section id="upcoming-projects" className="py-20 lg:py-28 border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div {...fadeUp} className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
              <span className="h-1.5 w-1.5 bg-[#E65100]" />
              <span>03 // FUTURE INFRASTRUCTURE PIPELINE</span>
            </div>
            <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl">
              Upcoming Projects & Pipeline
            </h2>
            <div className="mt-3 h-1 w-12 bg-[#E65100]" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Scheduled mobilizations, highway widenings, and transit infrastructure packages currently in pre-construction engineering, geotechnical survey, and procurement phases.
            </p>
          </motion.div>

          <div className="mt-12 space-y-6">
            {upcomingProjects.map((project, index) => {
              const imageSrc = imageMap[project.gallery[0]] ?? project.gallery[0];
              return (
                <motion.article
                  key={project.slug}
                  {...fadeUp}
                  className="group border border-neutral-200 bg-[#FAFAFA] p-6 transition-all duration-300 hover:border-[#E65100] hover:bg-white hover:shadow-lg sm:p-8"
                >
                  <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                    {/* Thumbnail Preview */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden border border-neutral-200 bg-[#271E18] lg:col-span-4">
                      <img
                        src={imageSrc}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40" />
                      <div className="absolute top-3 left-3 flex items-center gap-1 border border-white/20 bg-black/70 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#E65100] backdrop-blur-sm">
                        <Clock className="h-3 w-3" />
                        <span>PIPELINE // {project.year}</span>
                      </div>
                      <div className="absolute bottom-3 left-3 font-mono text-[9px] uppercase text-white">
                        {project.authority}
                      </div>
                    </div>

                    {/* Details Column */}
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="border border-[#E65100]/30 bg-[#E65100]/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#E65100]">
                            {project.segment}
                          </span>
                          <span className="flex items-center gap-1 font-mono text-[10px] text-neutral-500">
                            <MapPin className="h-3 w-3 text-[#E65100]" />
                            {project.location}
                          </span>
                        </div>
                        <span className="font-mono text-sm font-bold text-[#18181B]">
                          {project.valueBand}
                        </span>
                      </div>

                      <h3 className="mt-3 font-mono text-xl font-bold uppercase tracking-tight text-[#18181B] transition-colors group-hover:text-[#E65100] sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                        {project.summary}
                      </p>

                      {/* Scope Items */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.scopeOfExecution.slice(0, 2).map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-1.5 border border-neutral-200 bg-white px-3 py-1 font-sans text-xs text-neutral-700"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-4">
                        <Link
                          to="/projects/$slug"
                          params={{ slug: project.slug }}
                          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#E65100] hover:underline"
                        >
                          <span>View Pipeline Specification</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>

                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 border border-[#2C1D11] bg-white px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#2C1D11] transition-colors hover:bg-[#2C1D11] hover:text-white"
                        >
                          <span>Inquire / Partner</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: CUSTOM TENDER & ALLIANCE CTA
         ========================================================================= */}
      <section className="bg-[#271E18] py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#E65100]">
            PARTNER WITH JMV INFRA
          </span>
          <h2 className="mt-4 font-mono text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
            Have a Project Requirement in Mumbai or Gujarat?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            Reach out to our engineering procurement desk for item-rate tenders, joint ventures, and turnkey EPC execution.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 bg-[#E65100] px-8 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#271E18]"
            >
              <span>Submit Project Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
