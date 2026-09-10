import { Instagram, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";

import jmvLogo from "@/assets/jmv-logo.jpg";
import { company, contact, navLinks } from "@/data/site";

const constructionServices = [
  { label: "Industrial Construction", href: "/services/industrial-construction" },
  { label: "Railway Infrastructure", href: "/services/railway-projects" },
  { label: "School & Institutional", href: "/services/school-projects" },
  { label: "Airport EPC", href: "/services/airport-epc" },
  { label: "Cargo & Logistics Hubs", href: "/services/cargo-logistics" },
  { label: "BMC Municipal Works", href: "/services/bmc-projects" },
  { label: "AMC Municipal Works", href: "/services/amc-projects" },
  { label: "MMRDA Regional Infra", href: "/services/mmrd" },
];

const infraServices = [
  { label: "Platforms & FOBs", href: "/services/platforms-fobs" },
  { label: "Road & Highway Construction", href: "/services/road-construction" },
  { label: "SWD & Drainage Networks", href: "/services/swd-drainage" },
  { label: "Turnkey EPC Projects", href: "/services/turnkey-solutions" },
  { label: "RCC Design & Audits", href: "/services/rcc-design-audits" },
  { label: "PWD Infrastructure", href: "/services/pwd-projects" },
];

export function Footer() {
  return (
    <footer className="bg-[#2C1D11] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_2fr_0.8fr_1.1fr]">
          {/* Company Brand Column */}
          <div className="border-r border-white/10 pr-6">
            <Link to="/" className="group flex items-center gap-3" aria-label={company.legalName}>
              <img
                src={jmvLogo}
                alt={`${company.legalName} logo`}
                className="h-14 w-14 rounded-none border border-white/10 object-cover"
              />
              <div>
                <p className="text-lg font-extrabold leading-snug tracking-tight text-white transition-colors group-hover:text-[#E65100]">
                  {company.legalName}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">{company.tagline}</p>
          </div>

          {/* Fast Links */}
          <nav aria-label="Footer quick links" className="lg:pl-4">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E65100]">
              <span className="h-1.5 w-1.5 bg-[#E65100]" />
              <span>Fast links</span>
            </div>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-white/80 transition-colors hover:text-[#E65100]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services (Updated with New Given Verticals Categorized) */}
          <div className="lg:pl-4">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E65100]">
              <span className="h-1.5 w-1.5 bg-[#E65100]" />
              <span>Services</span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {/* Construction & Buildings */}
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white/40 mb-2.5">
                  Construction & Buildings
                </p>
                <ul className="space-y-2.5 text-sm text-white/80">
                  {constructionServices.map((service) => (
                    <li key={service.href} className="border-l border-white/10 pl-2.5">
                      <Link
                        to={service.href}
                        className="block text-xs sm:text-sm text-white/80 transition-colors hover:text-[#E65100]"
                      >
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Infra & Solutions */}
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white/40 mb-2.5">
                  Infra & Solutions
                </p>
                <ul className="space-y-2.5 text-sm text-white/80">
                  {infraServices.map((service) => (
                    <li key={service.href} className="border-l border-white/10 pl-2.5">
                      <Link
                        to={service.href}
                        className="block text-xs sm:text-sm text-white/80 transition-colors hover:text-[#E65100]"
                      >
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Locations */}
          <div className="lg:pl-4">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E65100]">
              <span className="h-1.5 w-1.5 bg-[#E65100]" />
              <span>Locations</span>
            </div>
            <ul className="mt-5 space-y-4 text-sm text-white/80">
              <li className="border-l border-white/10 pl-3">
                <Link
                  to="/locations"
                  className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-[#E65100]"
                >
                  <MapPin className="h-4 w-4 text-[#E65100]" />
                  <span>Mumbai</span>
                </Link>
              </li>
              <li className="border-l border-white/10 pl-3">
                <Link
                  to="/locations"
                  className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-[#E65100]"
                >
                  <MapPin className="h-4 w-4 text-[#E65100]" />
                  <span>Ahmedabad</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:pl-4">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E65100]">
              <span className="h-1.5 w-1.5 bg-[#E65100]" />
              <span>Contact</span>
            </div>
            <ul className="mt-5 space-y-4 text-sm text-white/80">
              <li className="flex items-center gap-2 border-l border-white/10 pl-3">
                <Phone className="h-4 w-4 text-[#E65100] shrink-0" />
                <div className="flex flex-wrap items-center gap-1">
                  {contact.phones.map((phone, idx) => (
                    <span key={phone} className="inline-flex items-center">
                      <a
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="text-white/80 transition-colors hover:text-[#E65100]"
                      >
                        {phone}
                      </a>
                      {idx < contact.phones.length - 1 && (
                        <span className="mx-1 text-white/40">/</span>
                      )}
                    </span>
                  ))}
                </div>
              </li>
              <li className="border-l border-white/10 pl-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="text-white/80 transition-colors hover:text-[#E65100]"
                >
                  {contact.email}
                </a>
              </li>
              <li className="border-l border-white/10 pl-3">
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-[#E65100]"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{contact.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-xs text-white/60">
            © 2026 {company.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
