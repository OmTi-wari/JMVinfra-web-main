import { useMemo } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { RefreshCw, SlidersHorizontal } from "lucide-react";

import { PageLayout } from "@/components/PageLayout";
import { ProjectCard } from "@/components/ProjectCard";
import {
  projectsData,
  type ProjectPrimaryCategory,
  type ProjectSegment,
  type ProjectStatus,
} from "@/data/projectsData";

const categories: { label: string; value: "All" | ProjectPrimaryCategory }[] = [
  { label: "All Projects", value: "All" },
  { label: "Buildings", value: "Buildings" },
  { label: "Infrastructure", value: "Infrastructure" },
  { label: "Turnkey Solutions", value: "Turnkey Solutions" },
  { label: "Consulting & Auditing", value: "Consulting & Auditing" },
];

const segments: { label: string; value: "All" | ProjectSegment }[] = [
  { label: "All Segments", value: "All" },
  { label: "Roads & FOBs", value: "Roads & FOBs" },
  { label: "Airport & Cargo", value: "Airport & Cargo" },
  { label: "SWD & Drainage", value: "SWD & Drainage" },
  { label: "Educational Inst.", value: "Educational Inst." },
  { label: "Industrial RCC", value: "Industrial RCC" },
];

const locations: { label: string; value: string }[] = [
  { label: "All India", value: "All India" },
  { label: "Mumbai", value: "Mumbai" },
  { label: "Ahmedabad", value: "Ahmedabad" },
  { label: "Delhi NCR", value: "Delhi NCR" },
  { label: "Bengaluru", value: "Bengaluru" },
];

const statuses: { label: string; value: "All" | ProjectStatus }[] = [
  { label: "All Statuses", value: "All" },
  { label: "Ongoing", value: "Ongoing" },
  { label: "Completed", value: "Completed" },
  { label: "Upcoming", value: "Upcoming" },
];

export default function ProjectsPage() {
  const search = useSearch({ from: "/projects" }) as {
    category?: string;
    segment?: string;
    location?: string;
    status?: string;
  };
  const navigate = useNavigate();

  const selectedCategory = search.category ?? "All";
  const selectedSegment = search.segment ?? "All";
  const selectedLocation = search.location ?? "All India";
  const selectedStatus = search.status ?? "All";

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.primaryCategory === selectedCategory ||
        project.category === selectedCategory;

      const matchesSegment =
        selectedSegment === "All" || project.segment === selectedSegment;

      const matchesLocation =
        selectedLocation === "All India" ||
        project.cityHub.toLowerCase().includes(selectedLocation.toLowerCase()) ||
        project.location.toLowerCase().includes(selectedLocation.toLowerCase());

      const matchesStatus =
        selectedStatus === "All" || project.status === selectedStatus;

      return matchesCategory && matchesSegment && matchesLocation && matchesStatus;
    });
  }, [selectedCategory, selectedSegment, selectedLocation, selectedStatus]);

  const getCategoryCount = (catValue: string) => {
    if (catValue === "All") return projectsData.length;
    return projectsData.filter(
      (p) => p.primaryCategory === catValue || p.category === catValue
    ).length;
  };

  const updateFilters = (newParams: Partial<typeof search>) => {
    navigate({
      to: "/projects",
      search: {
        category: newParams.category ?? selectedCategory,
        segment: newParams.segment ?? selectedSegment,
        location: newParams.location ?? selectedLocation,
        status: newParams.status ?? selectedStatus,
      },
    });
  };

  const isSubFilterActive =
    selectedSegment !== "All" ||
    selectedLocation !== "All India" ||
    selectedStatus !== "All";

  const clearAllFilters = () => {
    navigate({
      to: "/projects",
      search: {
        category: "All",
        segment: "All",
        location: "All India",
        status: "All",
      },
    });
  };

  return (
    <PageLayout
      eyebrow="ENGINEERING SHOWCASE // ARCHITECTURAL PORTFOLIO"
      title="Engineering Execution Shaped by Scale & Precision."
      description="Explore JMV's editorial project archive across civil transport corridors, heavy municipal drainage outfalls, airport logistics, and turnkey institutional superstructures."
    >
      {/* Sticky Minimalist Technical Filter Bar */}
      <div className="sticky top-16 z-30 -mx-4 border-y border-[#E4E4E7] bg-white/95 px-4 py-3 backdrop-blur-md transition-all sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-3">
          {/* Primary Category Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="mr-1 hidden font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400 md:inline">
                CATEGORY:
              </span>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.value;
                const count = getCategoryCount(cat.value);

                return (
                  <button
                    key={cat.value}
                    onClick={() => updateFilters({ category: cat.value })}
                    type="button"
                    className={`relative inline-flex items-center gap-2 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                      isActive
                        ? "border-b-2 border-[#E65100] text-[#18181B]"
                        : "border-b-2 border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-900"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`inline-flex items-center justify-center rounded-sm px-1.5 py-0.2 text-[10px] font-mono ${
                        isActive
                          ? "bg-[#E65100] text-white"
                          : "bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Clear Filters Reset */}
            {isSubFilterActive && (
              <button
                onClick={clearAllFilters}
                type="button"
                className="inline-flex items-center gap-1 border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-neutral-600 hover:border-[#E65100] hover:text-[#E65100]"
              >
                <RefreshCw className="h-3 w-3" />
                Reset Sub-Filters
              </button>
            )}
          </div>

          {/* Hairline Sub-Filter Strip */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E4E4E7]/80 pt-2.5 font-mono text-[11px]">
            {/* Segment Sub-Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400">
                SEGMENT:
              </span>
              {segments.map((seg) => {
                const isSelected = selectedSegment === seg.value;
                return (
                  <button
                    key={seg.value}
                    onClick={() => updateFilters({ segment: seg.value })}
                    type="button"
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-wider transition ${
                      isSelected
                        ? "bg-[#18181B] text-white"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                    }`}
                  >
                    {seg.label}
                  </button>
                );
              })}
            </div>

            {/* Location Sub-Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400">
                HUB:
              </span>
              {locations.map((loc) => {
                const isSelected = selectedLocation === loc.value;
                return (
                  <button
                    key={loc.value}
                    onClick={() => updateFilters({ location: loc.value })}
                    type="button"
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-wider transition ${
                      isSelected
                        ? "bg-[#18181B] text-white"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                    }`}
                  >
                    {loc.label}
                  </button>
                );
              })}
            </div>

            {/* Status Sub-Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] uppercase tracking-wider text-neutral-400">
                STATUS:
              </span>
              {statuses.map((st) => {
                const isSelected = selectedStatus === st.value;
                return (
                  <button
                    key={st.value}
                    onClick={() => updateFilters({ status: st.value })}
                    type="button"
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-wider transition ${
                      isSelected
                        ? "bg-[#E65100] text-white"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Telemetry Counter */}
      <div className="my-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4E7] pb-4 font-mono text-[11px] text-neutral-500">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
          <span>
            SHOWING <strong className="text-neutral-900">{filteredProjects.length}</strong> OF{" "}
            {projectsData.length} RECORDED PACKAGES
          </span>
        </div>
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-neutral-400 max-sm:hidden">
          <span>GOVERNANCE: IS-CODES / IRC:37 / RDSO</span>
          <span>//</span>
          <span>ACCORD: L&T / SHAH BENCHMARK</span>
        </div>
      </div>

      {/* Asymmetric 3-Column Architectural Grid System */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => {
              const isLeadCard = index === 0 && filteredProjects.length >= 4;

              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.97, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={`flex flex-col ${
                    isLeadCard ? "lg:col-span-2" : "col-span-1"
                  }`}
                >
                  <ProjectCard
                    project={project}
                    className="h-full"
                    isPriority={index < 3}
                  />
                </motion.div>
              );
            })
          ) : (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full border border-dashed border-[#E4E4E7] bg-[#FAFAFA] p-12 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-400">
                <SlidersHorizontal className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-mono text-base font-bold uppercase tracking-wider text-neutral-800">
                No matching engineering packages
              </h3>
              <p className="mt-2 text-xs text-neutral-500">
                No project records correspond to the selected category, segment, and hub filters.
              </p>
              <button
                onClick={clearAllFilters}
                type="button"
                className="mt-5 inline-flex items-center gap-2 border border-[#E65100] bg-[#E65100] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#bf360c]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset All Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </PageLayout>
  );
}
