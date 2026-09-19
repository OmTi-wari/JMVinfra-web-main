import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import jmvLogo from "@/assets/jmv-logo.jpg";
import { company, contact, navLinks } from "@/data/site";
import { cn } from "@/lib/utils";

const constructionBuildingServices = [
  { label: "Industrial Construction", to: "/services/industrial-construction", sub: "Plants, PEB sheds & factory civils" },
  { label: "Railway Infrastructure", to: "/services/railway-projects", sub: "Track corridors & earthworks" },
  { label: "School & Institutional", to: "/services/school-projects", sub: "Academic campuses & public halls" },
  { label: "Airport EPC", to: "/services/airport-epc", sub: "Airside bays, taxiways & terminals" },
  { label: "Cargo & Logistics Hubs", to: "/services/cargo-logistics", sub: "Heavy container yards & CFS" },
  { label: "BMC Municipal Works", to: "/services/bmc-projects", sub: "Mumbai urban roads & nullahs" },
  { label: "AMC Municipal Works", to: "/services/amc-projects", sub: "Ahmedabad civic infrastructure" },
  { label: "MMRDA Regional Infrastructure", to: "/services/mmrd", sub: "Transit links & utility diversions" },
];

const infraSolutionsServices = [
  { label: "Platforms & FOBs", to: "/services/platforms-fobs", sub: "Steel girder bridges & skywalks" },
  { label: "Road & Highway Construction", to: "/services/road-construction", sub: "High-capacity asphalt & concrete" },
  { label: "SWD & Drainage Networks", to: "/services/swd-drainage", sub: "RCC box culverts & flood control" },
  { label: "Turnkey EPC Projects", to: "/services/turnkey-solutions", sub: "Single-point design-build delivery" },
  { label: "RCC Design & Audits", to: "/services/rcc-design-audits", sub: "NDT tests & seismic retrofitting" },
  { label: "PWD Infrastructure", to: "/services/pwd-projects", sub: "State highways & district roads" },
];

const projectLinks = [
  { label: "Ongoing", to: "/projects", search: { filter: "ongoing" } },
  { label: "Completed", to: "/projects", search: { filter: "completed" } },
  { label: "Upcoming", to: "/projects", search: { filter: "upcoming" } },
  { label: "Road", to: "/projects", search: { category: "road" } },
  { label: "Airport", to: "/projects", search: { category: "airport" } },
  { label: "Railway", to: "/projects", search: { category: "railway" } },
  { label: "Urban", to: "/projects", search: { category: "urban" } },
];

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 12);

      if (open) return;

      if (currentScrollY <= 60) {
        setHidden(false);
      } else if (currentScrollY > lastScrollY.current && currentScrollY - lastScrollY.current > 4) {
        // Scrolling down into the page: slide navbar up off-screen
        setHidden(true);
      } else if (currentScrollY < lastScrollY.current && lastScrollY.current - currentScrollY > 4) {
        // Scrolling back up: reveal navbar
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  const isPathMatch = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const renderNavLink = (link: { label: string; href: string }) => {
    const active = isPathMatch(link.href);
    return (
      <Link
        key={link.href}
        to={link.href}
        className={cn(
          "inline-flex items-center text-[15px] font-semibold tracking-normal transition-colors py-2",
          active ? "text-[#E65100]" : "text-[#2C1D11] hover:text-[#E65100]",
        )}
      >
        {link.label}
      </Link>
    );
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-in-out will-change-transform",
        hidden ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="border-b border-white/10 bg-[#2C1D11] text-neutral-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs tracking-wide md:hidden">
          <a
            href={`tel:${(contact.phones[0] ?? "").replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            {contact.phones[0]}
          </a>
          <span className="inline-flex items-center gap-1.5 uppercase">
            <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            Mumbai
          </span>
        </div>

        <div className="mx-auto hidden max-w-7xl items-center justify-between px-6 py-2 text-xs tracking-wide md:flex lg:px-10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              {contact.email}
            </a>
            <span className="hidden h-3 w-px bg-white/20 lg:block" aria-hidden="true" />
            <a
              href={`tel:${(contact.phones[0] ?? "").replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              {contact.phones.join(" / ")}
            </a>
          </div>

          <div className="inline-flex items-center gap-3 font-medium uppercase tracking-[0.08em]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
              Mumbai
            </span>
            <span className="text-white/40">|</span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
              Ahmedabad
            </span>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-[#E5E7EB] transition-all duration-300",
          scrolled ? "bg-[#FAFAFA]/95 shadow-sm backdrop-blur-md" : "bg-[#FAFAFA]",
        )}
      >
        <div className="mx-auto flex h-20 sm:h-24 lg:h-[104px] max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link
            to="/"
            className="group flex items-center gap-3.5 sm:gap-4 lg:gap-4.5 py-1"
            aria-label={company.legalName}
          >
            <img
              src={jmvLogo}
              alt={`${company.legalName} logo`}
              className="h-14 w-14 sm:h-18 sm:w-18 lg:h-[78px] lg:w-[78px] shrink-0 rounded-full border border-neutral-200/90 bg-white object-contain p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex flex-col justify-center">
              <span className="text-base sm:text-xl lg:text-[1.55rem] xl:text-[1.72rem] font-extrabold leading-tight sm:leading-none tracking-tight text-[#2C1D11] transition-colors group-hover:text-[#E65100]">
                Jai Maa Vindhyavasini
              </span>
              <span className="text-[10px] sm:text-xs lg:text-[12.5px] font-bold uppercase tracking-[0.28em] text-[#E65100] mt-1 sm:mt-1.5">
                ENGINEERING INFRA
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => {
              if (link.label === "Services") {
                const active = isPathMatch(link.href);
                return (
                  <div key={link.href} className="group relative">
                    <Link
                      to="/services"
                      className={cn(
                        "inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-normal transition-colors py-2",
                        active ? "text-[#E65100]" : "text-[#2C1D11] hover:text-[#E65100]",
                      )}
                    >
                      {link.label}
                      <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" strokeWidth={2.2} />
                    </Link>
                    
                    {/* Architectural Flyout Mega-Menu */}
                    <div className="invisible absolute -left-28 top-full z-50 pt-1.5 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                      <div className="relative w-[680px] rounded-xl border border-neutral-200/80 bg-white p-6 shadow-2xl">
                        {/* Top 2px JMV Orange accent line */}
                        <div className="absolute inset-x-0 -top-px h-[2px] rounded-t-xl bg-[#E65100]" />

                      <div className="grid grid-cols-2 gap-6 divide-x divide-neutral-100">
                        {/* Left Column: Construction & Buildings */}
                        <div className="pr-4">
                          <div className="mb-3 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E65100]">
                              Construction & Buildings
                            </span>
                          </div>
                          <div className="space-y-1">
                            {constructionBuildingServices.map((item) => (
                              <Link
                                key={item.to}
                                to={item.to}
                                className={cn(
                                   "group/item flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#18181B] transition-all duration-150 hover:translate-x-1 hover:bg-orange-50/60 hover:text-[#E65100]",
                                   isPathMatch(item.to) && "bg-orange-50/80 text-[#E65100] font-semibold",
                                )}
                              >
                                <div className="pr-2">
                                  <p className="font-medium leading-snug">{item.label}</p>
                                  <p className="text-[11px] text-neutral-500 group-hover/item:text-neutral-700">{item.sub}</p>
                                </div>
                                <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-all duration-150 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 text-[#E65100]" />
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* Right Column: Infra & Solutions */}
                        <div className="pl-6">
                          <div className="mb-3 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E65100]">
                              Infra & Solutions
                            </span>
                          </div>
                          <div className="space-y-1">
                            {infraSolutionsServices.map((item) => (
                              <Link
                                key={item.to}
                                to={item.to}
                                className={cn(
                                   "group/item flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#18181B] transition-all duration-150 hover:translate-x-1 hover:bg-orange-50/60 hover:text-[#E65100]",
                                   isPathMatch(item.to) && "bg-orange-50/80 text-[#E65100] font-semibold",
                                )}
                              >
                                <div className="pr-2">
                                  <p className="font-medium leading-snug">{item.label}</p>
                                  <p className="text-[11px] text-neutral-500 group-hover/item:text-neutral-700">{item.sub}</p>
                                </div>
                                <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-all duration-150 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 text-[#E65100]" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Mega Menu Footer Bar */}
                      <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3">
                        <span className="text-[11px] font-medium text-neutral-500">14 Specialized Infrastructure Verticals</span>
                        <Link
                          to="/services"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E65100] hover:underline"
                        >
                          <span>View All Verticals</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

              if (link.label === "Projects" || link.label === "Portfolio") {
                const active = isPathMatch(link.href);
                return (
                  <div key={link.href} className="group relative">
                    <Link
                      to="/projects"
                      className={cn(
                        "inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-normal transition-colors py-2",
                        active ? "text-[#E65100]" : "text-[#2C1D11] hover:text-[#E65100]",
                      )}
                    >
                      {link.label}
                      <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" strokeWidth={2.2} />
                    </Link>
                    <div className="invisible absolute -left-4 top-full z-40 pt-1.5 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                      <div className="relative w-[220px] rounded-lg border border-neutral-200/90 bg-white py-1.5 px-1 shadow-xl">
                        <div className="absolute inset-x-0 -top-px h-[2px] rounded-t-lg bg-[#E65100]" />
                        <a
                          href="/projects#completed-projects"
                          className="block rounded-md px-3.5 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50 hover:text-[#E65100]"
                        >
                          Completed Projects
                        </a>
                        <a
                          href="/projects#pan-india-map"
                          className="block rounded-md px-3.5 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50 hover:text-[#E65100]"
                        >
                          Operational Footprints
                        </a>
                        <a
                          href="/projects#plant-machinery-assets"
                          className="block rounded-md px-3.5 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50 hover:text-[#E65100]"
                        >
                          Plant & Machinery Assets
                        </a>
                        <a
                          href="/projects#upcoming-projects"
                          className="block rounded-md px-3.5 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50 hover:text-[#E65100]"
                        >
                          Upcoming Projects
                        </a>
                      </div>
                    </div>
                  </div>
                );
              }

              return renderNavLink(link);
            })}

            <Link
              to="/contact"
              className={cn(
                "inline-flex items-center justify-center font-bold text-xs uppercase tracking-[0.1em] px-6 py-2.5 transition-all duration-200 shadow-sm ml-2",
                isPathMatch("/contact")
                  ? "bg-[#2C1D11] text-white border border-[#2C1D11]"
                  : "bg-[#E65100] text-white border border-[#E65100] hover:bg-[#2C1D11] hover:border-[#2C1D11]",
              )}
            >
              ENQUIRE NOW
            </Link>
          </nav>

          <button
            type="button"
            suppressHydrationWarning={true}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center border border-[#E5E7EB] bg-white text-[#2C1D11] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-0 z-40 bg-jmv-ivory transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-border px-6 py-5">
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3.5">
              <img
                src={jmvLogo}
                alt={`${company.legalName} logo`}
                className="h-14 w-14 shrink-0 rounded-full border border-neutral-200/90 bg-white object-contain p-0.5 shadow-sm"
              />
              <div className="flex flex-col justify-center">
                <span className="text-base font-extrabold leading-tight text-[#2C1D11]">
                  Jai Maa Vindhyavasini
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#E65100] mt-0.5">
                  ENGINEERING INFRA
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-jmv-brown"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            className="flex-1 space-y-2 overflow-y-auto px-6 py-6"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => {
              const active = isPathMatch(link.href);

              if (link.label === "Services") {
                return (
                  <div key={link.href} className="border-b border-border pb-3">
                    <button
                      type="button"
                      suppressHydrationWarning={true}
                      onClick={() =>
                        setMobileSection(mobileSection === "services" ? null : "services")
                      }
                      className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-jmv-brown"
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          mobileSection === "services" && "rotate-180",
                        )}
                      />
                    </button>
                    {mobileSection === "services" && (
                      <div className="space-y-4 pb-2 pt-1">
                        <Link
                          to="/services"
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded-lg bg-orange-50/80 px-3 py-2 text-sm font-bold text-[#E65100]"
                        >
                          <span>All Services Overview</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <div>
                          <p className="px-3 pb-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#E65100]">
                            Construction & Buildings
                          </p>
                          <div className="space-y-1">
                            {constructionBuildingServices.map((item) => (
                              <Link
                                key={item.to}
                                to={item.to}
                                onClick={() => setOpen(false)}
                                className={cn(
                                  "block rounded-lg px-3 py-2 text-sm text-jmv-charcoal transition-colors hover:bg-orange-50 hover:text-[#E65100]",
                                  isPathMatch(item.to) && "bg-orange-50 text-[#E65100] font-semibold",
                                )}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="px-3 pb-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#E65100]">
                            Infra & Solutions
                          </p>
                          <div className="space-y-1">
                            {infraSolutionsServices.map((item) => (
                              <Link
                                key={item.to}
                                to={item.to}
                                onClick={() => setOpen(false)}
                                className={cn(
                                  "block rounded-lg px-3 py-2 text-sm text-jmv-charcoal transition-colors hover:bg-orange-50 hover:text-[#E65100]",
                                  isPathMatch(item.to) && "bg-orange-50 text-[#E65100] font-semibold",
                                )}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (link.label === "Projects" || link.label === "Portfolio") {
                return (
                  <div key={link.href} className="border-b border-border pb-3">
                    <button
                      type="button"
                      suppressHydrationWarning={true}
                      onClick={() =>
                        setMobileSection(mobileSection === "projects" ? null : "projects")
                      }
                      className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-jmv-brown"
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          mobileSection === "projects" && "rotate-180",
                        )}
                      />
                    </button>
                    {mobileSection === "projects" && (
                      <div className="space-y-2 pb-2 pt-1">
                        <Link
                          to="/projects"
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded-lg bg-orange-50/80 px-3 py-2 text-sm font-bold text-[#E65100]"
                        >
                          <span>All Projects & Portfolio</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <div className="space-y-1 pl-1">
                          <a
                            href="/projects#completed-projects"
                            onClick={() => setOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-orange-50 hover:text-[#E65100]"
                          >
                            Completed Projects
                          </a>
                        <a
                          href="/projects#pan-india-map"
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-orange-50 hover:text-[#E65100]"
                        >
                          Operational Footprints
                        </a>
                        <a
                          href="/projects#plant-machinery-assets"
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-orange-50 hover:text-[#E65100]"
                        >
                          Plant & Machinery Assets
                        </a>
                        <a
                          href="/projects#upcoming-projects"
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-neutral-800 hover:bg-orange-50 hover:text-[#E65100]"
                        >
                          Upcoming Projects
                        </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block border-b border-border py-3 text-base font-semibold",
                    active ? "text-jmv-orange" : "text-jmv-brown",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 block rounded-full bg-jmv-orange px-5 py-3 text-center text-sm font-semibold text-white"
            >
              ENQUIRE NOW
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
