import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Layers } from "lucide-react";

import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import { type ProjectItem } from "@/data/projectsData";

const imageMap: Record<string, string> = {
  "/src/assets/project-1.jpg": project1,
  "/src/assets/project-2.jpg": project2,
  "/src/assets/project-3.jpg": project3,
  "/src/assets/project-4.jpg": project4,
};

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
  isPriority?: boolean;
}

export function ProjectCard({ project, className = "", isPriority = false }: ProjectCardProps) {
  const imageSrc = imageMap[project.gallery[0]] ?? project.gallery[0];
  const isOngoing = project.status === "Ongoing";

  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className={`group relative flex flex-col justify-between overflow-hidden border border-[#E4E4E7] bg-white text-[#18181B] transition-all duration-300 hover:border-[#E65100]/60 hover:shadow-xl ${className}`}
    >
      <div>
        {/* Fixed Aspect Ratio Image Container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#18181B]">
          <img
            src={imageSrc}
            alt={project.title}
            loading={isPriority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

          {/* Floating Semi-Transparent Dark Chips */}
          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
            {/* Authority Chip */}
            <span className="inline-flex items-center gap-1.5 border border-white/20 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur-md">
              <Building2 className="h-3 w-3 text-[#E65100]" />
              {project.authority}
            </span>

            {/* Status Chip */}
            <span
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] shadow-sm backdrop-blur-md ${
                isOngoing
                  ? "border-[#E65100]/60 bg-black/75 text-[#E65100]"
                  : "border-emerald-500/60 bg-black/75 text-emerald-400"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isOngoing ? "animate-pulse bg-[#E65100]" : "bg-emerald-400"
                }`}
              />
              {project.status.toUpperCase()}
            </span>
          </div>

          {/* Bottom Overlay Tag: Segment */}
          <div className="absolute bottom-3 left-3.5">
            <span className="inline-flex items-center gap-1 border border-white/20 bg-black/70 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-neutral-200 backdrop-blur-sm">
              <Layers className="h-2.5 w-2.5 text-[#E65100]" />
              {project.segment}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 sm:p-6">
          {/* Meta Header */}
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E65100]">
            <span>{project.primaryCategory.toUpperCase()}</span>
            <span className="text-neutral-400">//</span>
            <span className="text-neutral-500">{project.location.toUpperCase()}</span>
          </div>

          {/* Structured Display Typography Title */}
          <h3 className="mt-2.5 font-sans text-xl font-semibold tracking-tight text-neutral-900 transition-colors group-hover:text-amber-700">
            {project.title}
          </h3>

          {/* 1-Sentence Technical Scope Line */}
          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-neutral-600 sm:text-sm">
            {project.scopeLine || project.summary}
          </p>

          {/* Technical Scope Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.metrics.slice(0, 2).map((m) => (
              <span
                key={m}
                className="border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-neutral-600"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer: Hairline Border Separator */}
      <div className="mt-4 flex items-center justify-between border-t border-[#E4E4E7] bg-[#FAFAFA]/70 px-5 py-3 font-mono text-[11px] text-neutral-500 sm:px-6">
        <span className="tracking-widest">YEAR // {project.year}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#E65100] transition-transform duration-300 group-hover:translate-x-1.5">
          <span>SPEC</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
