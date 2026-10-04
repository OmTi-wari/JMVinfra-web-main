import { useState, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Clock } from "lucide-react";

import {
  projectsData,
  type ProjectItem,
  type ProjectSegment,
} from "@/data/projectsData";
import { PanIndiaFootprint } from "@/components/PanIndiaFootprint";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBanner } from "@/components/CtaBanner";
import { cn } from "@/lib/utils";

import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import rmcPlantImg from "@/assets/rmc-plant.jpg";
import asphaltPlantImg from "@/assets/asphalt-plant.jpg";
import crusherPlantImg from "@/assets/crusher-plant.jpg";
import orchidMasjidImg from "@/assets/orchid-masjid.png";
import orchidSeawoodImg from "@/assets/orchid-seawood.png";
import orchidVikhroliImg from "@/assets/orchid-vikhroli.png";
import laxmiHeights1Img from "@/assets/laxmiheights1.png";
import laxmiHeights2Img from "@/assets/laxmiheights2.png";
import laxmiSanskrutiImg from "@/assets/laxmisanskruti.png";
import laxmiCallistaImg from "@/assets/laxmicallista.png";
import laxmiCallista2Img from "@/assets/laxmicallista2.png";
import crewImg from "@/assets/crew.png";
import cargoImg from "@/assets/cargo.png";
import cargo2Img from "@/assets/cargo2.png";

const imageMap: Record<string, string> = {
  "/src/assets/orchid-masjid.png": orchidMasjidImg,
  "/src/assets/orchid-seawood.png": orchidSeawoodImg,
  "/src/assets/orchid-vikhroli.png": orchidVikhroliImg,
  "/src/assets/laxmiheights1.png": laxmiHeights1Img,
  "/src/assets/laxmiheights2.png": laxmiHeights2Img,
  "/src/assets/laxmisanskruti.png": laxmiSanskrutiImg,
  "/src/assets/laxmicallista.png": laxmiCallistaImg,
  "/src/assets/laxmicallista2.png": laxmiCallista2Img,
  "/src/assets/crew.png": crewImg,
  "/src/assets/cargo.png": cargoImg,
  "/src/assets/cargo2.png": cargo2Img,
  "/src/assets/project-1.jpg": project1,
  "/src/assets/project-2.jpg": project2,
  "/src/assets/project-3.jpg": project3,
  "/src/assets/project-4.jpg": project4,
  "/src/assets/rmc-plant.jpg": rmcPlantImg,
  "/src/assets/asphalt-plant.jpg": asphaltPlantImg,
  "/src/assets/crusher-plant.jpg": crusherPlantImg,
};

const segments: { label: string; value: "All" | ProjectSegment }[] = [
  { label: "All Works", value: "All" },
  { label: "Residential Towers", value: "Residential RCC" },
  { label: "Educational Campuses", value: "Educational Inst." },
  { label: "Roads & FOBs", value: "Roads & FOBs" },
  { label: "Airport & Cargo", value: "Airport & Cargo" },
  { label: "SWD & Drainage", value: "SWD & Drainage" },
  { label: "Industrial RCC", value: "Industrial RCC" },
];

const locations = [
  { label: "All Hubs", value: "All" },
  { label: "Mumbai", value: "Mumbai" },
  { label: "Ahmedabad", value: "Ahmedabad" },
];

export default function ProjectsPage() {
  const [selectedSegment, setSelectedSegment] = useState<"All" | ProjectSegment>("All");
  const [selectedLocation, setSelectedLocation] = useState<string>("All");

  // 1. Completed Civil Projects (strictly completed, excluding heavy machinery)
  const completedProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const isCompleted = project.status === "Completed";
      if (!isCompleted) return false;
      if (
        project.category === "Plants & Machinery" ||
        project.segment === "Plants & Machinery" ||
        project.machinerySpecs
      ) {
        return false;
      }

      const matchesSegment =
        selectedSegment === "All" || project.segment === selectedSegment;

      const matchesLocation =
        selectedLocation === "All" || project.cityHub === selectedLocation;

      return matchesSegment && matchesLocation;
    });
  }, [selectedSegment, selectedLocation]);

  // 2. Dedicated Plant & Machinery Assets
  const machineryAssets = useMemo(() => {
    return projectsData.filter(
      (project) => project.category === "Plants & Machinery" || project.machinerySpecs
    );
  }, []);

  // 3. Projects in Progress & Pipeline (ongoing & upcoming)
  const pipelineProjects = useMemo(() => {
    return projectsData.filter(
      (project) =>
        (project.status === "Upcoming" || project.status === "Ongoing") &&
        project.featured &&
        project.category !== "Plants & Machinery" &&
        !project.machinerySpecs
    );
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#18181B]">
      {/* =========================================================================
          1. HERO: Clean, Compact Engineering Portfolio Header
         ========================================================================= */}
      <section className="relative isolate overflow-hidden bg-[#241C16] py-16 text-white lg:py-20 border-b border-white/10">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #ffffff 1px, transparent 1px),
              linear-gradient(to bottom, #ffffff 1px, transparent 1px)
            `,
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
            CIVIL · INFRASTRUCTURE · INDUSTRIAL · MUNICIPAL
          </p>

          <h1 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Projects & Capabilities
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Engineering and infrastructure work delivered across Mumbai, Ahmedabad and key project locations.
          </p>
        </div>
      </section>

      {/* =========================================================================
          2. COMPLETED PROJECTS: Main Portfolio Grid with Simplified Filter Bar
         ========================================================================= */}
      <section id="completed-projects" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
              DELIVERED WORK
            </span>
            <h2 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl lg:text-4xl">
              Completed Projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Selected engineering and infrastructure projects delivered across our operating regions.
            </p>
          </div>

          {/* Simplified, Clean Filter Bar */}
          <div className="mt-8 flex flex-col gap-4 border-b border-neutral-200 pb-4 md:flex-row md:items-center md:justify-between">
            {/* Horizontal Text/Tabs for Segments */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
              {segments.map((seg) => {
                const isSelected = selectedSegment === seg.value;
                return (
                  <button
                    key={seg.value}
                    type="button"
                    onClick={() => setSelectedSegment(seg.value)}
                    className={cn(
                      "px-3 py-1.5 text-xs font-semibold tracking-normal transition-colors",
                      isSelected
                        ? "bg-[#18181B] text-white"
                        : "text-neutral-600 hover:text-[#18181B] hover:bg-neutral-200/60"
                    )}
                  >
                    {seg.label}
                  </button>
                );
              })}
            </div>

            {/* Subtle Hub Location Selector */}
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                HUB:
              </span>
              <div className="flex items-center gap-1">
                {locations.map((loc) => {
                  const isSelected = selectedLocation === loc.value;
                  return (
                    <button
                      key={loc.value}
                      type="button"
                      onClick={() => setSelectedLocation(loc.value)}
                      className={cn(
                        "px-2.5 py-1 font-mono text-xs transition-colors",
                        isSelected
                          ? "font-bold text-[#E65100] border-b-2 border-[#E65100]"
                          : "text-neutral-500 hover:text-neutral-900"
                      )}
                    >
                      {loc.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3-Column Completed Projects Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {completedProjects.map((project) => (
              <div key={project.slug} className="flex">
                <ProjectCard project={project} className="w-full" />
              </div>
            ))}
          </div>

          {completedProjects.length === 0 && (
            <div className="mt-12 border border-neutral-200 bg-white p-12 text-center">
              <p className="font-mono text-sm text-neutral-500">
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
          3. OUR FOOTPRINT: Clean Split Layout (Narrative Left, India Map Right)
         ========================================================================= */}
      <PanIndiaFootprint id="pan-india-map" />

      {/* =========================================================================
          4. PLANT & MACHINERY: Three Selected Equipment Assets (No Duplicate Boxes)
         ========================================================================= */}
      <section id="plant-machinery-assets" className="border-t border-neutral-200 bg-[#FAFAFA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
              PRODUCTION FLEET
            </span>
            <h2 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl lg:text-4xl">
              Plant & Machinery
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Selected equipment supporting our infrastructure operations.
            </p>
          </div>

          {/* 3-Column Asset Cards Matching Completed Projects Style */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {machineryAssets.map((plant) => (
              <div key={plant.slug} className="flex">
                <ProjectCard
                  project={plant}
                  className="w-full"
                  ctaText="VIEW PROJECT"
                />
              </div>
            ))}
          </div>

          {/* Dedicated Operations & Equipment Crew Section */}
          <div className="mt-16 sm:mt-20 border-t border-neutral-200/80 pt-12 lg:pt-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Photo Column */}
              <div className="lg:col-span-6">
                <div className="group relative overflow-hidden border border-neutral-300 bg-neutral-900 shadow-md">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-800">
                    <img
                      src={crewImg}
                      alt="JMV Plant & Machinery Operations Crew - Over 100 Members"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  {/* Overlay Banner */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 text-white">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#E65100] animate-pulse" />
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300">
                        ACTIVE SITE MOBILIZATION
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-neutral-200 leading-relaxed">
                      Daily safety toolbox briefing and heavy machinery coordination at central infrastructure yard.
                    </p>
                  </div>
                </div>
              </div>

              {/* Narrative & Metrics Column */}
              <div className="lg:col-span-6">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
                  OPERATIONAL WORKFORCE // 100+ CREW
                </span>
                <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl">
                  Plant & Machinery Operations Crew
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  Behind our production fleet is a dedicated workforce of more than 100 certified on-ground crew members. From automated SCADA concrete batching operators and asphalt drum technicians to heavy excavator pilots, mechanics, and site safety stewards, our disciplined crew guarantees continuous round-the-clock infrastructure delivery.
                </p>

                {/* 2x2 Key Metric Grid */}
                <div className="mt-6 grid grid-cols-2 gap-4 border-y border-neutral-200 py-6">
                  <div>
                    <span className="font-mono text-2xl font-black text-[#18181B] sm:text-3xl">
                      100<span className="text-[#E65100]">+</span>
                    </span>
                    <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                      Crew Members
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Plant operators, technicians & site crew
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-2xl font-black text-[#18181B] sm:text-3xl">
                      24/7
                    </span>
                    <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                      Shift Readiness
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Round-the-clock continuous pours & paving
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-2xl font-black text-[#18181B] sm:text-3xl">
                      100%
                    </span>
                    <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                      Safety Compliant
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Daily toolbox talks, PPE & IS safety protocols
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-2xl font-black text-[#18181B] sm:text-3xl">
                      15<span className="text-[#E65100]">+</span>
                    </span>
                    <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                      Specialist Operators
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      RMC, crusher, transit mixer & sensor pavers
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 border border-neutral-200 bg-white px-3 py-1.5 font-mono text-[11px] text-neutral-700 shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                    Zero Lost-Time Injury Target
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-neutral-200 bg-white px-3 py-1.5 font-mono text-[11px] text-neutral-700 shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                    Rapid Regional Mobilization
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-neutral-200 bg-white px-3 py-1.5 font-mono text-[11px] text-neutral-700 shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                    In-House Equipment Maintenance
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. PROJECTS IN PROGRESS & PIPELINE: Clean Editorial Project List
         ========================================================================= */}
      <section id="upcoming-projects" className="border-t border-neutral-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
              ACTIVE EXECUTION & MOBILIZATION
            </span>
            <h2 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#18181B] sm:text-3xl lg:text-4xl">
              Projects in Progress & Pipeline
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Major engineering contracts currently under active construction, site mobilization, and pre-construction engineering.
            </p>
          </div>

          {/* Clean Editorial Rows */}
          <div className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
            {pipelineProjects.map((project) => {
              const galleryCover = project.gallery[0] ?? "";
              const imageSrc = imageMap[galleryCover] ?? galleryCover;
              const displayTitle = project.shortTitle || project.title;
              const displayDescription = project.shortDescription || project.summary;
              const statusText = project.status === "Ongoing" ? "ACTIVE EXECUTION" : "SCHEDULED PIPELINE";

              return (
                <article
                  key={project.slug}
                  className="group py-8 transition-colors duration-200 sm:py-10"
                >
                  <div className="grid gap-6 md:grid-cols-12 md:items-center lg:gap-8">
                    {/* Project Image */}
                    <div className="md:col-span-4">
                      <Link
                        to="/projects/$slug"
                        params={{ slug: project.slug }}
                        className="block overflow-hidden bg-neutral-100 aspect-[16/10]"
                      >
                        <img
                          src={imageSrc}
                          alt={displayTitle}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </Link>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-8">
                      {/* Category & Status */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E65100]">
                          {project.segment.toUpperCase()}
                        </span>
                        <span className="text-neutral-300">·</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                          <Clock className="h-3 w-3" />
                          {statusText}
                        </span>
                      </div>

                      {/* Project Name */}
                      <h3 className="mt-2 font-sans text-xl font-bold tracking-tight text-[#18181B] transition-colors group-hover:text-[#E65100] sm:text-2xl">
                        <Link to="/projects/$slug" params={{ slug: project.slug }}>
                          {displayTitle}
                        </Link>
                      </h3>

                      {/* Location · Project Type */}
                      <p className="mt-1 font-mono text-xs text-neutral-500">
                        <span>{project.location}</span>
                        <span className="mx-2 text-neutral-300">·</span>
                        <span>{project.authority}</span>
                      </p>

                      {/* Short Description */}
                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                        {displayDescription}
                      </p>

                      {/* Clean Text Link */}
                      <div className="mt-4">
                        <Link
                          to="/projects/$slug"
                          params={{ slug: project.slug }}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#E65100] transition-colors hover:text-[#18181B]"
                        >
                          <span>VIEW PROJECT</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. CTA: Orange Card with Rounded Corners
         ========================================================================= */}
      <CtaBanner
        eyebrow="HAVE A PROJECT IN MIND?"
        title="Have a project in mind?"
        description="Talk to our technical engineering team about your next civil, infrastructure or industrial requirement across India."
        primaryBtnText="CONTACT JMV INFRA"
        primaryBtnTo="/contact"
        showSecondaryBtn={true}
        secondaryBtnText="VIEW ALL SERVICES"
        secondaryBtnTo="/services"
        wrapperClassName="bg-white border-t border-neutral-200"
      />
    </div>
  );
}
