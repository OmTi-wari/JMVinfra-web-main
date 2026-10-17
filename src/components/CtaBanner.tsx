import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { contact } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryBtnText?: string;
  primaryBtnTo?: string;
  showSecondaryBtn?: boolean;
  secondaryBtnText?: string;
  secondaryBtnTo?: string;
  wrapperClassName?: string;
}

export function CtaBanner({
  eyebrow = "PROJECT ENQUIRY",
  title = "Have a Project in Mind?",
  description = "Tell us about your construction, infrastructure or engineering requirement. Our technical teams coordinate civil execution, equipment fleets, and project management across India.",
  primaryBtnText = "DISCUSS YOUR PROJECT",
  primaryBtnTo = "/contact",
  showSecondaryBtn = true,
  secondaryBtnText = "EXPLORE PORTFOLIO",
  secondaryBtnTo = "/projects",
  wrapperClassName = "bg-white border-t border-neutral-200",
}: CtaBannerProps) {
  return (
    <section className={cn("py-12 sm:py-16 lg:py-20", wrapperClassName)}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#E65100] via-[#EF6C00] to-[#D84315] p-8 sm:p-12 lg:p-14 text-white shadow-2xl shadow-black/20">
            {/* Subtle Architectural Grid Pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-10"
              style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1.2px, transparent 0)",
                backgroundSize: "20px 20px",
              }}
              aria-hidden="true"
            />

            {/* Glowing Accent Arc */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:gap-14 items-center">
              {/* Left Column: Heading and Context */}
              <div className="lg:col-span-7">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-white/85 bg-black/15 px-3 py-1 rounded-sm">
                  {eyebrow}
                </span>
                <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                  {description}
                </p>

                {/* Verified Contact Details Strip */}
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs text-white/90 border-t border-white/20 pt-6">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-white" />
                    <span>MUMBAI · AHMEDABAD · DELHI · UP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-white" />
                    <a
                      href={`tel:${(contact.phones[0] ?? "").replace(/\s/g, "")}`}
                      className="hover:underline transition-all"
                    >
                      {contact.phones[0] ?? ""}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-white" />
                    <a
                      href={`mailto:${contact.email}`}
                      className="hover:underline transition-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Direct CTA Actions */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
                <Link
                  to={primaryBtnTo}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E65100] shadow-md transition-all hover:bg-neutral-900 hover:text-white"
                >
                  <span>{primaryBtnText}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {showSecondaryBtn && (
                  <Link
                    to={secondaryBtnTo}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-white hover:text-[#E65100]"
                  >
                    <span>{secondaryBtnText}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
