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
  { label: "Waterproofing Solutions", to: "/services/waterproofing", sub: "Membrane roofing & brick coba" },
  { label: "Land Surveying", to: "/services/land-surveying", sub: "Topography, DGPS & boundary mapping" },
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
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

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
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-transform duration-300 ease-in-out will-change-transform",
          hidden ? "-translate-y-full" : "translate-y-0",
        )}
      >
        {/* Utility bar: hidden on mobile phone view, visible on md: and above */}
        <div className="hidden md:block border-b border-white/10 bg-[#2C1D11] text-neutral-300">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs tracking-wide lg:px-10">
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
                        <span className="text-[11px] font-medium text-neutral-500">16 Specialized Infrastructure Verticals</span>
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
    </header>

    {/* Mobile Navigation Backdrop */}
    <div
      className={cn(
        "fixed inset-0 z-[90] bg-black/60 backdrop-blur-xs transition-opacity duration-300 lg:hidden",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
      )}
      onClick={() => setOpen(false)}
      aria-hidden="true"
    />

    {/* Mobile Navigation Drawer */}
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className={cn(
        "fixed inset-y-0 right-0 z-[100] flex w-full max-w-[400px] flex-col bg-[#FAFAFA] shadow-2xl transition-transform duration-300 ease-out lg:hidden",
        open ? "translate-x-0" : "translate-x-full",
      )}
    >
      {/* Mobile Drawer Top Bar */}
      <div className="flex h-20 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-5 sm:px-6">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3 py-1"
          aria-label={company.legalName}
        >
          <img
            src={jmvLogo}
            alt={`${company.legalName} logo`}
            className="h-12 w-12 shrink-0 rounded-full border border-neutral-200/90 bg-white object-contain p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col justify-center">
            <span className="text-base font-extrabold leading-tight text-[#2C1D11] transition-colors group-hover:text-[#E65100]">
              Jai Maa Vindhyavasini
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#E65100] mt-0.5">
              ENGINEERING INFRA
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#2C1D11] hover:bg-neutral-100 hover:text-[#E65100] transition-colors shadow-xs"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Drawer Navigation Items */}
      <nav
        className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-1.5"
        aria-label="Mobile navigation"
      >
        {/* Home Link */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className={cn(
            "flex items-center justify-between rounded-lg px-3.5 py-3 text-[15px] font-semibold transition-colors",
            location.pathname === "/"
              ? "bg-orange-50 text-[#E65100] font-bold"
              : "text-[#2C1D11] hover:bg-neutral-100/70 hover:text-[#E65100]",
          )}
        >
          <span>Home</span>
          {location.pathname === "/" && <ArrowRight className="h-4 w-4 text-[#E65100]" />}
        </Link>

        {/* About Link */}
        <Link
          to="/about"
          onClick={() => setOpen(false)}
          className={cn(
            "flex items-center justify-between rounded-lg px-3.5 py-3 text-[15px] font-semibold transition-colors",
            isPathMatch("/about")
              ? "bg-orange-50 text-[#E65100] font-bold"
              : "text-[#2C1D11] hover:bg-neutral-100/70 hover:text-[#E65100]",
          )}
        >
          <span>About</span>
          {isPathMatch("/about") && <ArrowRight className="h-4 w-4 text-[#E65100]" />}
        </Link>

        {/* Services Dropdown */}
        <div className="rounded-lg border border-neutral-200/80 bg-white overflow-hidden my-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setMobileSection(mobileSection === "services" ? null : "services")}
            className={cn(
              "flex w-full items-center justify-between px-3.5 py-3 text-left text-[15px] font-semibold transition-colors",
              isPathMatch("/services") ? "text-[#E65100]" : "text-[#2C1D11]",
            )}
          >
            <div className="flex items-center gap-2">
              <span>Services</span>
              <span className="rounded-full bg-orange-100/80 px-2 py-0.5 font-mono text-[10px] font-bold text-[#E65100]">
                16 Verticals
              </span>
            </div>
            <ChevronDown
              className={cn(
                "h-4 w-4 text-neutral-500 transition-transform duration-200",
                mobileSection === "services" && "rotate-180 text-[#E65100]",
              )}
            />
          </button>

          {mobileSection === "services" && (
            <div className="border-t border-neutral-100 bg-[#FAFAFA] px-3.5 py-3 space-y-4">
              <Link
                to="/services"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg bg-orange-50/90 px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[#E65100] transition-colors hover:bg-orange-100/80"
              >
                <span>All Services Overview</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              {/* Construction & Buildings */}
              <div>
                <div className="mb-2 flex items-center gap-1.5 px-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#E65100]">
                    Construction & Buildings
                  </span>
                </div>
                <div className="space-y-1">
                  {constructionBuildingServices.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-lg px-2.5 py-1.5 text-xs transition-colors hover:bg-orange-50/60 hover:text-[#E65100]",
                        isPathMatch(item.to)
                          ? "bg-orange-50 font-bold text-[#E65100]"
                          : "text-neutral-700",
                      )}
                    >
                      <div className="font-medium leading-snug">{item.label}</div>
                      <div className="text-[10px] text-neutral-400 mt-0.5 leading-tight">{item.sub}</div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Infra & Solutions */}
              <div>
                <div className="mb-2 flex items-center gap-1.5 px-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E65100]" />
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#E65100]">
                    Infra & Solutions
                  </span>
                </div>
                <div className="space-y-1">
                  {infraSolutionsServices.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-lg px-2.5 py-1.5 text-xs transition-colors hover:bg-orange-50/60 hover:text-[#E65100]",
                        isPathMatch(item.to)
                          ? "bg-orange-50 font-bold text-[#E65100]"
                          : "text-neutral-700",
                      )}
                    >
                      <div className="font-medium leading-snug">{item.label}</div>
                      <div className="text-[10px] text-neutral-400 mt-0.5 leading-tight">{item.sub}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Portfolio & Projects Dropdown */}
        <div className="rounded-lg border border-neutral-200/80 bg-white overflow-hidden my-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setMobileSection(mobileSection === "projects" ? null : "projects")}
            className={cn(
              "flex w-full items-center justify-between px-3.5 py-3 text-left text-[15px] font-semibold transition-colors",
              isPathMatch("/projects") ? "text-[#E65100]" : "text-[#2C1D11]",
            )}
          >
            <div className="flex items-center gap-2">
              <span>Portfolio & Projects</span>
              <span className="rounded-full bg-orange-100/80 px-2 py-0.5 font-mono text-[10px] font-bold text-[#E65100]">
                Explore
              </span>
            </div>
            <ChevronDown
              className={cn(
                "h-4 w-4 text-neutral-500 transition-transform duration-200",
                mobileSection === "projects" && "rotate-180 text-[#E65100]",
              )}
            />
          </button>

          {mobileSection === "projects" && (
            <div className="border-t border-neutral-100 bg-[#FAFAFA] px-3.5 py-3 space-y-2">
              <Link
                to="/projects"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg bg-orange-50/90 px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[#E65100] transition-colors hover:bg-orange-100/80"
              >
                <span>All Projects Overview</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <div className="space-y-1">
                <a
                  href="/projects#completed-projects"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#E65100] transition-colors"
                >
                  <span>Completed Projects</span>
                  <ArrowRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <a
                  href="/projects#pan-india-map"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#E65100] transition-colors"
                >
                  <span>Operational Footprints</span>
                  <ArrowRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <a
                  href="/projects#plant-machinery-assets"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#E65100] transition-colors"
                >
                  <span>Plant & Machinery Assets</span>
                  <ArrowRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <a
                  href="/projects#upcoming-projects"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-[#E65100] transition-colors"
                >
                  <span>Upcoming Projects</span>
                  <ArrowRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Contact Link */}
        <Link
          to="/contact"
          onClick={() => setOpen(false)}
          className={cn(
            "flex items-center justify-between rounded-lg px-3.5 py-3 text-[15px] font-semibold transition-colors",
            isPathMatch("/contact")
              ? "bg-orange-50 text-[#E65100] font-bold"
              : "text-[#2C1D11] hover:bg-neutral-100/70 hover:text-[#E65100]",
          )}
        >
          <span>Contact Us</span>
          {isPathMatch("/contact") && <ArrowRight className="h-4 w-4 text-[#E65100]" />}
        </Link>
      </nav>

      {/* Drawer Bottom Bar: Contact Info & CTA */}
      <div className="shrink-0 border-t border-neutral-200 bg-white p-5 space-y-3">
        {/* Call & Email buttons */}
        <div className="grid grid-cols-2 gap-2 text-xs font-medium">
          <a
            href={`tel:${(contact.phones[0] ?? "").replace(/\s/g, "")}`}
            className="flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-[#2C1D11] transition-colors hover:border-[#E65100] hover:text-[#E65100]"
          >
            <Phone className="h-3.5 w-3.5 text-[#E65100] shrink-0" />
            <span className="truncate">Call Office</span>
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-[#2C1D11] transition-colors hover:border-[#E65100] hover:text-[#E65100]"
          >
            <Mail className="h-3.5 w-3.5 text-[#E65100] shrink-0" />
            <span className="truncate">Email Us</span>
          </a>
        </div>

        {/* Locations Indicator */}
        <div className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
          <MapPin className="h-3 w-3 text-[#E65100]" />
          <span>Mumbai</span>
          <span className="text-neutral-300">•</span>
          <span>Ahmedabad</span>
        </div>

        {/* Big ENQUIRE NOW CTA */}
        <Link
          to="/contact"
          onClick={() => setOpen(false)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E65100] px-4 py-3 text-center text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-md shadow-orange-500/20 transition-all hover:bg-[#2C1D11] active:scale-[0.98]"
        >
          <span>ENQUIRE NOW</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </>
);
}
