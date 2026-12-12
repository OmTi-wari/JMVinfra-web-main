import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import officeImage from "@/assets/office.png";
import { Reveal } from "@/components/Reveal";

export function About() {
  const verifiedFacts = [
    { label: "ESTABLISHED", value: "2019" },
    { label: "OPERATING LOCATIONS", value: "Mumbai · Ahmedabad · Bengaluru · Delhi NCR · UP" },
    { label: "PROJECT TYPES", value: "Civil · Infrastructure · Industrial" },
  ];

  return (
    <section id="about" className="border-b border-neutral-200 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: JMV Infra Office Image */}
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden bg-[#241C16] border border-neutral-200 shadow-sm">
              <img
                src={officeImage}
                alt="JMV Infra engineering office workspace"
                width={750}
                height={750}
                loading="lazy"
                className="aspect-square w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>

          {/* Right Column: Editorial Narrative */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
                ABOUT JMV INFRA
              </span>

              <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
                Building Through Practical Engineering.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-700 sm:text-lg sm:leading-8">
                <p>
                  Established in 2019,{" "}
                  <strong>Jai Maa Vindhyavasini Engineering Infra (JMV Infra)</strong> is an
                  engineering and construction partnership firm working across civil construction,
                  infrastructure and related engineering services.
                </p>
                <p>
                  Based in Mumbai and Ahmedabad, the company undertakes work across buildings,
                  transportation infrastructure, municipal works, industrial facilities and
                  specialised engineering requirements.
                </p>
                <p>
                  Rather than treating construction as an off-the-shelf product, our operations are
                  organized around the practical requirements of each project. Our direct site teams
                  coordinate heavy machinery, engineering drawings, and quality-controlled materials
                  to deliver durable structures on time and to specification.
                </p>
              </div>

              {/* Read About Link */}
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E65100] transition-colors hover:text-[#BF360C]"
                >
                  <span>READ ABOUT JMV</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Horizontal Fact Row (No Large Dashboard Cards) */}
        <Reveal delay={150}>
          <div className="mt-16 border-t border-neutral-200 pt-8 sm:pt-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
              {verifiedFacts.map((fact, idx) => (
                <div key={fact.label} className={idx > 0 ? "pt-4 sm:pt-0 sm:pl-8" : ""}>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    {fact.label}
                  </p>
                  <p className="mt-1.5 font-sans text-base sm:text-lg font-bold text-[#18181B]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
