import { CheckCircle2, ShieldCheck, Target, Trophy } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function WelcomeStrip() {
  const corporateValues = [
    {
      title: "Integrity",
      desc: "Transparent contracting, ethical procurement, and verifiable project telemetry.",
      icon: ShieldCheck,
    },
    {
      title: "Quality",
      desc: "IS-compliant structural designs, in-situ concrete testing, and precision casting.",
      icon: CheckCircle2,
    },
    {
      title: "Safety",
      desc: "Zero-Harm site culture with daily toolbox sessions and rigorous safety protocols.",
      icon: Target,
    },
    {
      title: "Results",
      desc: "Committed timeline adherence across heavy municipal and transit packages.",
      icon: Trophy,
    },
  ];

  return (
    <section className="border-b border-[#E5E7EB] bg-[#FAFAFA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          {/* Centered Editorial Header */}
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E65100]">
              WELCOME TO JAI MAA VINDHYAVASINI ENGINEERING INFRA
            </p>
            <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              Engineering India's Infrastructure Landscape
            </h2>
            {/* Subtle Divider: 40px Horizontal Line in JMV Orange */}
            <div className="mx-auto mt-4 h-1 w-10 bg-[#E65100]" aria-hidden="true" />
          </div>

          {/* 2-Column Brief Narrative */}
          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Civil Execution Capability */}
            <div className="flex flex-col justify-between border-l-2 border-[#E65100] bg-white p-7 shadow-sm sm:p-9">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                  EXECUTION CAPABILITY // SCALE
                </span>
                <h3 className="mt-3 font-sans text-xl font-bold tracking-tight text-[#18181B]">
                  Multi-Disciplinary Delivery Across High-Density Sectors
                </h3>
                <p className="mt-4 text-sm leading-7 text-neutral-600 sm:text-base">
                  From major arterial road widenings and high-tonnage railway foot overbridge launching to heavy RCC box-culvert flood mitigation and turnkey industrial plants, JMV Infra integrates advanced engineering methodologies with relentless site discipline.
                </p>
                <p className="mt-4 text-sm leading-7 text-neutral-600 sm:text-base">
                  Operating with a specialized fleet of earthmovers, laser-guided pavers, and testing apparatus, we partner with premier municipal corporations, public works departments, and private developers to build infrastructure that endures.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-[#E5E7EB]">
                {["IRC:37 Roads", "RDSO Rail FOBs", "BMC Urban SWD", "Turnkey Campuses"].map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-neutral-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Corporate Values */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {corporateValues.map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="flex flex-col border border-[#E5E7EB] bg-white p-6 transition-all duration-300 hover:border-[#E65100]/50 hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E65100]/25 bg-[#E65100]/10 text-[#E65100]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 font-sans text-base font-bold uppercase tracking-tight text-[#18181B]">
                      {val.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
