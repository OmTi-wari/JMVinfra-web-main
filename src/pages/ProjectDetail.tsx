import { useState } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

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
import { ImageLightbox } from "@/components/ImageLightbox";
import { ProjectCard } from "@/components/ProjectCard";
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

export default function ProjectDetailPage() {
  const { slug } = useParams({ from: "/projects/$slug" });
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-white px-6 py-24">
        <div className="max-w-md text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E65100]">
            404 // NOT FOUND
          </p>
          <h1 className="mt-3 font-sans text-3xl font-bold tracking-tight text-[#18181B]">
            Project Profile Unavailable
          </h1>
          <p className="mt-3 text-sm text-neutral-600">
            The requested project profile could not be found or may have been relocated.
          </p>
          <div className="mt-6">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border border-neutral-300 bg-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:border-[#E65100] hover:text-[#E65100] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const specs = project.machinerySpecs;

  // 1. Short Human-Readable Title
  const displayTitle =
    project.shortTitle ||
    project.title
      .replace(/^\d+\s*(?:m³\/hr|TPH)\s*/i, "")
      .replace(/Electronic Continuous /i, "")
      .replace(/3-Stage Stationary /i, "")
      .trim();

  // 2. Category / Eyebrow
  const categoryLabel = specs
    ? `${specs.plantType.toUpperCase()}`
    : `${project.segment.toUpperCase()}`;

  // 3. Subtitle
  const capacityFact =
    project.capacityOrFact ||
    specs?.capacityHeadline ||
    (project.metrics && project.metrics[0]) ||
    project.valueBand;

  const heroSubtitle = `${capacityFact} · ${project.location}`;

  // 4. Hero Background Image
  const primaryCover = project.gallery[0] ?? "";
  const heroImageSrc = imageMap[primaryCover] ?? primaryCover;

  // 5. Application Label
  const applicationDisplay =
    specs?.plantType === "RMC Plant"
      ? "Structural Concrete"
      : specs?.plantType === "Road Plant"
        ? "Asphalt Production"
        : specs?.plantType === "Crusher Plant"
          ? "Aggregate Processing"
          : project.segment;

  // 6. Section 01: Overview Heading & Paragraphs
  const overviewHeading =
    specs?.plantType === "Road Plant"
      ? "Asphalt Production for Road Infrastructure"
      : specs?.plantType === "RMC Plant"
        ? "Automated Ready Mix Batching for Civil Infrastructure"
        : specs?.plantType === "Crusher Plant"
          ? "Precision Basalt Crushing & Aggregate Processing"
          : `${displayTitle} Overview`;

  // Clean concise overview copy (no marketing buzzwords)
  const overviewParagraphs = specs
    ? [
        `Located in ${specs.locationBase}, this ${specs.plantType.toLowerCase()} serves as an essential in-house manufacturing asset for JMV Infra's civil infrastructure contracts. The facility provides dedicated production capacity to supply scheduled materials without relying on third-party commercial vendors.`,
        `The plant operates with automated computerized control systems and precision load cells, maintaining consistent mix proportions and material grading to satisfy ${specs.complianceAudit.split("•")[0]?.trim() || "exacting project standards"}. With ${specs.powerDrive.toLowerCase()}, the installation maintains continuous output during major infrastructure pours and scheduled night paving windows.`,
      ]
    : [
        project.summary,
        project.scopeLine ||
          `Executed under the supervision of ${project.authority}, this package required strict adherence to quality specifications, coordinated site logistics, and sustained civil engineering performance.`,
      ];

  // 7. Where It Is Used: Simple 3-item list
  const applicationItems = specs
    ? specs.plantType === "Road Plant"
      ? [
          {
            title: "Highway Construction",
            desc: "Continuous Dense Bituminous Macadam (DBM) and Bituminous Concrete (BC) for state highway widening and expressways.",
          },
          {
            title: "Urban Arterial Roads",
            desc: "High-temperature asphalt mix supply for municipal road corridors, junctions, and rapid overnight resurfacing.",
          },
          {
            title: "Municipal Infrastructure",
            desc: "Dedicated paving support for municipal corporations, civic ring roads, and industrial logistics corridors.",
          },
        ]
      : specs.plantType === "RMC Plant"
        ? [
            {
              title: "Transit & Bridge Substructures",
              desc: "High-strength structural concrete for deep foundation bored piles, bridge piers, and elevated skywalks.",
            },
            {
              title: "Monolithic Drainage & Culverts",
              desc: "Sulphate-resistant and self-compacting mixes for urban storm water box drains and retention culverts.",
            },
            {
              title: "Industrial Rigid Pavements",
              desc: "Pavement quality concrete (PQC) and heavy industrial floors supporting high axle loads and logistics freight.",
            },
          ]
        : [
            {
              title: "Concrete Aggregates",
              desc: "Precision 10mm and 20mm cubical basalt aggregates maintaining combined flakiness and elongation under 15%.",
            },
            {
              title: "Road Sub-Base Materials",
              desc: "Granular Sub-Base (GSB) and wet mix macadam stone for highway embankment stabilization.",
            },
            {
              title: "Manufactured Sand (M-Sand)",
              desc: "Engineered sand classification providing sustainable, clean aggregates for high-strength structural concrete.",
            },
          ]
    : [
        {
          title: "Primary Civil Execution",
          desc: project.scopeOfExecution[0] ?? "Core civil engineering construction and substructure installation.",
        },
        {
          title: "Infrastructure Support",
          desc: project.scopeOfExecution[1] ?? "Supporting civic utilities, approach structures, and perimeter infrastructure.",
        },
        {
          title: "Quality & Compliance",
          desc: `Engineered strictly to ${project.authority} standards with verified structural integrity.`,
        },
      ];

  // 8. Related Projects: Filter out current, prefer same category/type
  const relatedProjects = projectsData
    .filter((item) => item.slug !== project.slug)
    .filter((item) =>
      specs
        ? item.category === "Plants & Machinery" || item.machinerySpecs
        : item.category !== "Plants & Machinery" && !item.machinerySpecs
    )
    .slice(0, 3);

  // Fallback if related list is small
  const finalRelated =
    relatedProjects.length >= 2
      ? relatedProjects
      : projectsData.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <article className="min-h-screen bg-white text-[#18181B]">
      {/* =========================================================================
          1. HERO SECTION: Clean, Photographic & Editorial
         ========================================================================= */}
      <section className="relative min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] flex items-end overflow-hidden bg-[#1E1712]">
        {/* Actual Project Image as Hero Background */}
        <img
          src={heroImageSrc}
          alt={displayTitle}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />

        {/* Hero Content Container */}
        <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8 pb-12 sm:pb-16 pt-32 w-full">
          {/* Subtle Breadcrumb Navigation */}
          <nav className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-white/60">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/40">/</span>
            <Link to="/projects" className="hover:text-white transition-colors">
              Portfolio
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white/90 truncate">{displayTitle}</span>
          </nav>

          {/* Small Category */}
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E65100]">
            {categoryLabel}
          </p>

          {/* Clean Main Title (Title Case, No Excessive Tech Strings) */}
          <h1 className="mt-3 font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {displayTitle}
          </h1>

          {/* Subtitle: Capacity · Location */}
          <p className="mt-3 font-mono text-sm sm:text-base text-neutral-300 tracking-wide">
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* =========================================================================
          2. PROJECT FACTS: Clean Horizontal Project-Information Strip
         ========================================================================= */}
      <section className="border-b border-neutral-200 bg-[#FAFAFA]">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200 py-6 sm:py-7">
            {/* Fact 1: Capacity */}
            <div className="pb-4 sm:pb-0 sm:pr-6">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Capacity
              </span>
              <p className="mt-1 font-sans text-base sm:text-lg font-bold text-neutral-900">
                {specs?.capacityHeadline || capacityFact}
              </p>
            </div>

            {/* Fact 2: Location */}
            <div className="pt-4 pb-4 sm:pt-0 sm:pb-0 sm:px-6">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Location
              </span>
              <p className="mt-1 font-sans text-base sm:text-lg font-bold text-neutral-900 truncate">
                {project.location.split(",")[0]?.trim() || project.location}
              </p>
            </div>

            {/* Fact 3: Project Type */}
            <div className="pt-4 pb-4 sm:pt-0 sm:pb-0 sm:px-6">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Project Type
              </span>
              <p className="mt-1 font-sans text-base sm:text-lg font-bold text-neutral-900 truncate">
                {specs?.plantType || project.segment}
              </p>
            </div>

            {/* Fact 4: Application */}
            <div className="pt-4 sm:pt-0 sm:pl-6">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Application
              </span>
              <p className="mt-1 font-sans text-base sm:text-lg font-bold text-neutral-900 truncate">
                {applicationDisplay}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          MAIN EDITORIAL CONTENT CONTAINER (Full Width, No Sidebar)
         ========================================================================= */}
      <div className="mx-auto max-w-5xl px-6 lg:px-8 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* =========================================================================
            4. PROJECT OVERVIEW: Clean Editorial Section
           ========================================================================= */}
        <section className="space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E65100]">
            01 / PROJECT OVERVIEW
          </p>
          <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            {overviewHeading}
          </h2>
          <div className="pt-2 text-base sm:text-lg leading-relaxed text-neutral-700 space-y-4">
            {overviewParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {/* =========================================================================
            5. KEY PROJECT DETAILS: Clean Simple Text/Value Pairs (No Heavy Cards)
           ========================================================================= */}
        <section className="border-t border-neutral-200 pt-12 sm:pt-16">
          <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
            Project Details
          </h2>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Capacity
              </dt>
              <dd className="mt-1 text-sm font-semibold text-neutral-900">
                {specs?.capacityHeadline || capacityFact}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Location
              </dt>
              <dd className="mt-1 text-sm font-semibold text-neutral-900">
                {specs?.locationBase || project.location}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Classification
              </dt>
              <dd className="mt-1 text-sm font-semibold text-neutral-900">
                {specs?.plantType || project.segment}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Primary Application
              </dt>
              <dd className="mt-1 text-sm font-semibold text-neutral-900">
                {applicationDisplay}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Client / Authority
              </dt>
              <dd className="mt-1 text-sm font-semibold text-neutral-900">
                {project.client || project.authority}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Timeline / Commissioning
              </dt>
              <dd className="mt-1 text-sm font-semibold text-neutral-900">
                {project.year} ({project.status})
              </dd>
            </div>
          </dl>
        </section>

        {/* =========================================================================
            6. TECHNICAL OVERVIEW: Clean Scannable Specification List
           ========================================================================= */}
        <section className="border-t border-neutral-200 pt-12 sm:pt-16">
          <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
            Technical Overview
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Core mechanical and operational specifications verified under engineering testing protocols.
          </p>

          <div className="mt-6 border-t border-neutral-200 divide-y divide-neutral-200">
            {specs ? (
              <>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-mono text-xs text-neutral-500">Plant Type</span>
                  <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                    {specs.plantType}
                  </span>
                </div>

                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-mono text-xs text-neutral-500">Rated Output</span>
                  <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                    {specs.capacityHeadline} ({specs.capacityDetail})
                  </span>
                </div>

                {specs.mixerOrDrumSpec && (
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="font-mono text-xs text-neutral-500">Core Mechanical Unit</span>
                    <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                      {specs.mixerOrDrumSpec}
                    </span>
                  </div>
                )}

                {specs.tphRating && (
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="font-mono text-xs text-neutral-500">Processing Rating</span>
                    <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                      {specs.tphRating}
                    </span>
                  </div>
                )}

                {specs.batchingControl && (
                  <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="font-mono text-xs text-neutral-500">Control Automation</span>
                    <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                      {specs.batchingControl}
                    </span>
                  </div>
                )}

                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-mono text-xs text-neutral-500">Power & Redundancy</span>
                  <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                    {specs.powerDrive}
                  </span>
                </div>

                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-mono text-xs text-neutral-500">Standard & Calibration</span>
                  <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                    {specs.complianceAudit}
                  </span>
                </div>

                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-mono text-xs text-neutral-500">Operational Workforce</span>
                  <span className="text-sm font-semibold text-[#E65100] sm:text-right">
                    100+ On-Ground Crew & Certified Plant Operators
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-mono text-xs text-neutral-500">Package Segment</span>
                  <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                    {project.segment}
                  </span>
                </div>

                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-mono text-xs text-neutral-500">Contract Role</span>
                  <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                    {project.role}
                  </span>
                </div>

                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-mono text-xs text-neutral-500">Key Engineering Metric</span>
                  <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                    {project.metrics.join(" · ")}
                  </span>
                </div>

                <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="font-mono text-xs text-neutral-500">Execution Standard</span>
                  <span className="text-sm font-semibold text-neutral-900 sm:text-right">
                    IRC, MoRTH & Municipal Specifications
                  </span>
                </div>
              </>
            )}
          </div>
        </section>

        {/* =========================================================================
            7. WHERE IT IS USED: Project Application
           ========================================================================= */}
        <section className="border-t border-neutral-200 pt-12 sm:pt-16">
          <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
            Where It Is Used
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-neutral-600 max-w-3xl">
            {specs
              ? `This installation supplies verified materials for road widening schemes, bridge substructures, and municipal drainage corridors across Western India.`
              : `This civil infrastructure package addresses vital urban transit, drainage capacity, and commercial transport connectivity requirements.`}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {applicationItems.map((item, idx) => (
              <div key={idx} className="border-l-2 border-[#E65100]/40 pl-4 py-1">
                <h3 className="font-sans text-base font-bold text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            8. PROJECT GALLERY: Strong Editorial Photography
           ========================================================================= */}
        <section className="border-t border-neutral-200 pt-12 sm:pt-16">
          <div className="flex items-center justify-between">
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
              Project Gallery
            </h2>
            <span className="font-mono text-xs text-neutral-400">
              {project.gallery.length} Verified {project.gallery.length === 1 ? "Photo" : "Photos"}
            </span>
          </div>

          <div className="mt-6">
            <ImageLightbox
              images={project.gallery.map((img) => imageMap[img] ?? img)}
              title={displayTitle}
            />
          </div>
        </section>

        {/* =========================================================================
            9. PROJECT HIGHLIGHT / COMPACT CTA: Understated & Professional
           ========================================================================= */}
        <section className="border border-neutral-200 bg-[#FAFAFA] p-8 sm:p-10">
          <div className="max-w-3xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h3 className="font-sans text-xl sm:text-2xl font-bold text-neutral-900">
                Have a similar infrastructure requirement?
              </h3>
              <p className="mt-1.5 text-sm text-neutral-600">
                Discuss your project specifications, material requirements, or tender mobilization with JMV Infra.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 whitespace-nowrap bg-[#E65100] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white hover:bg-[#271E18] transition-colors self-start sm:self-auto"
            >
              <span>Contact JMV Infra</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* =========================================================================
            10. RELATED PROJECTS: Clean Cards
           ========================================================================= */}
        <section className="border-t border-neutral-200 pt-12 sm:pt-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
                Related Projects
              </h2>
              <p className="mt-1 text-xs text-neutral-500 font-mono">
                Explore more civil packages and industrial assets.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#E65100] hover:text-[#271E18] transition-colors"
            >
              <span>All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {finalRelated.map((rel) => (
              <ProjectCard key={rel.slug} project={rel} />
            ))}
          </div>
        </section>

        {/* Return to Portfolio Link */}
        <div className="pt-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-[#E65100] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects Portfolio</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
