import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import project1 from "@/assets/project-1.jpg";
import highwayImg from "@/assets/highway.jpg";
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
import airportImg from "@/assets/airport.jpeg";
import drainageImg from "@/assets/drainage.jpeg";
import industrialImg from "@/assets/industrail.jpeg";
import platformImg from "@/assets/platform.png";
import pwdImg from "@/assets/pwd.png";
import railwaysImg from "@/assets/railways.jpeg";
import rccImg from "@/assets/rcc.png";
import turnkeyImg from "@/assets/turnkey.jpeg";
import mmrdaImg from "@/assets/mmrda.png";
import amcImg from "@/assets/amc.png";
import bmcImg from "@/assets/bmc.png";
import { type ProjectItem } from "@/data/projectsData";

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
  "/src/assets/airport.jpeg": airportImg,
  "/src/assets/drainage.jpeg": drainageImg,
  "/src/assets/industrail.jpeg": industrialImg,
  "/src/assets/platform.png": platformImg,
  "/src/assets/pwd.png": pwdImg,
  "/src/assets/railways.jpeg": railwaysImg,
  "/src/assets/rcc.png": rccImg,
  "/src/assets/turnkey.jpeg": turnkeyImg,
  "/src/assets/mmrda.png": mmrdaImg,
  "/src/assets/amc.png": amcImg,
  "/src/assets/bmc.png": bmcImg,
  "/src/assets/project-1.jpg": project1,
  "/src/assets/highway.jpg": highwayImg,
  "/src/assets/project-2.jpg": highwayImg,
  "/src/assets/project-3.jpg": project3,
  "/src/assets/project-4.jpg": project4,
  "/src/assets/rmc-plant.jpg": rmcPlantImg,
  "/src/assets/asphalt-plant.jpg": asphaltPlantImg,
  "/src/assets/crusher-plant.jpg": crusherPlantImg,
};

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
  isPriority?: boolean;
  ctaText?: string;
}

export function ProjectCard({
  project,
  className = "",
  isPriority = false,
  ctaText = "VIEW PROJECT",
}: ProjectCardProps) {
  const galleryCover = project.gallery[0] ?? "";
  const imageSrc = imageMap[galleryCover] ?? galleryCover;

  // 1. Metadata line: PROJECT TYPE · LOCATION
  const rawType =
    project.machinerySpecs?.plantType ||
    (project.segment === "Educational Inst."
      ? "Institutional"
      : project.segment === "Residential RCC"
      ? "Residential"
      : project.segment) ||
    project.category;
  const projectType = rawType.toUpperCase();
  const rawLocation = project.machinerySpecs?.locationBase
    ? (project.machinerySpecs.locationBase.split(",")[0] ?? "")
        .replace(/Industrial Hub|Zone|Quarry Basin|Basin|Hub/gi, "")
        .trim()
    : project.location.includes("Navi Mumbai")
    ? "Navi Mumbai"
    : project.cityHub || (project.location.split(",")[0] ?? "").trim();
  const projectLocation = rawLocation.toUpperCase();

  // 2. Short Human-Readable Project Name
  const displayTitle =
    project.shortTitle ||
    project.title
      .replace(/^\d+\s*(?:m³\/hr|TPH)\s*/i, "")
      .replace(/Electronic Continuous /i, "")
      .replace(/3-Stage Stationary /i, "")
      .trim();

  // 3. 1–2 Line Project Description
  const displayDescription =
    project.shortDescription || project.scopeLine || project.summary;

  // 4. Capacity / One useful project fact
  const displayCapacityOrFact =
    project.capacityOrFact ||
    (project.machinerySpecs?.capacityHeadline
      ? `${project.machinerySpecs.capacityHeadline} capacity`
      : (project.metrics && project.metrics[0]) ?? project.valueBand);

  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className={`group flex flex-col justify-between overflow-hidden border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg ${className}`}
    >
      <div>
        {/* Large Project Image - Clean, no dashboard overlays */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
          <img
            src={imageSrc}
            alt={displayTitle}
            loading={isPriority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Card Body */}
        <div className="p-6">
          {/* Metadata Line: PROJECT TYPE · LOCATION */}
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
            <span>{projectType}</span>
            <span className="mx-2 text-neutral-300">·</span>
            <span className="text-neutral-700">{projectLocation}</span>
          </p>

          {/* Short Project Name */}
          <h3 className="mt-2.5 font-sans text-xl font-bold tracking-tight text-[#18181B] transition-colors group-hover:text-[#E65100]">
            {displayTitle}
          </h3>

          {/* 1–2 line project description */}
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-neutral-600">
            {displayDescription}
          </p>

          {/* Capacity / One useful project fact */}
          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-neutral-500">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
            <span>{displayCapacityOrFact}</span>
          </div>
        </div>
      </div>

      {/* Clean Bottom CTA */}
      <div className="border-t border-neutral-100 px-6 py-4">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#E65100] transition-colors group-hover:text-[#271E18]">
          <span>{ctaText}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
