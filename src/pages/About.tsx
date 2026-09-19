import { Building2, Compass, HardHat, Layers, MapPin, ShieldCheck, Wrench } from "lucide-react";
import { motion } from "framer-motion";

import { PageLayout } from "@/components/PageLayout";
import { leadershipMembers, partnerProfiles } from "@/data/teamData";

const metrics = [
  { label: "ESTABLISHED", value: "2019 • Civil & Infra Firm" },
  { label: "CREDENTIALS", value: "B.E. Civil & PGDM Led Leadership" },
  { label: "FOOTPRINT", value: "Mumbai, Ahmedabad, Delhi & UP Operations" },
  { label: "GOVERNANCE", value: "BMC, AMC, MMRDA & PWD Compliance" },
] as const;

const pillars = [
  {
    id: "01",
    title: "DRAWING & SPEC COMPLIANCE",
    text: "Meticulous adherence to structural drawings, IS codes, and engineering specifications for every physical installation.",
  },
  {
    id: "02",
    title: "STRUCTURED WORK SEQUENCE",
    text: "Coordinating multi-disciplinary teams so earthwork, RCC, drainage, and structural works proceed in systematic progression.",
  },
  {
    id: "03",
    title: "ACTIVE URBAN COORDINATION",
    text: "Navigating adjacent transit corridors, live roads, existing utilities, and municipal interfaces with disciplined site protocols.",
  },
  {
    id: "04",
    title: "END-TO-END EXECUTION",
    text: "Accountable management from initial site mobilization and foundation casting to final structural handover.",
  },
] as const;

const workSectors = [
  {
    category: "Building Segment",
    desc: "Civil and structural construction tailored to facility purpose and operational load requirements.",
    icon: Building2,
    items: [
      "Industrial Buildings & PEB Plants",
      "Railway Facilities & Service Buildings",
      "School & Institutional Campuses",
      "Airport-Related Construction",
      "Cargo & Logistics Facilities",
      "Municipal Buildings & Civic Centers",
    ],
  },
  {
    category: "Infrastructure Segment",
    desc: "Heavy civic and transit infrastructure engineered around active site conditions and specifications.",
    icon: Layers,
    items: [
      "Road & Highway Construction (Earthwork, Asphalt & Concrete)",
      "High-Tonnage Railway Platforms",
      "Structural Steel Foot Overbridges (FOB)",
      "Storm Water Drainage (SWD) Systems",
      "RCC Box Culverts & Water Flow Mitigation",
      "Urban Transit Link Works",
    ],
  },
  {
    category: "Municipal & Statutory Works",
    desc: "Rigorous execution adhering to municipal authority tenders, technical codes, and governance norms.",
    icon: ShieldCheck,
    items: [
      "Brihanmumbai Municipal Corporation (BMC) Urban Projects",
      "Ahmedabad Municipal Corporation (AMC) Civic Infrastructure",
      "Mumbai Metropolitan Region Development Authority (MMRDA)",
      "Public Works Department (PWD) Roads & Superstructures",
      "Quality Assurance & In-Situ Audits",
      "Zero-Harm Safety Protocol Compliance",
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

export default function AboutPage() {
  return (
    <PageLayout
      eyebrow="ABOUT JMV INFRA"
      title="Building Through Practical Engineering."
      description="Established in 2019, Jai Maa Vindhyavasini Engineering Infra (JMV Infra) is an engineering and construction firm involved in civil construction and infrastructure works across Mumbai and Ahmedabad."
    >
      {/* SECTION 1: Top Metrics Bar */}
      <motion.section {...fadeUp} className="border border-neutral-200 bg-[#FAFAFA]">
        <div className="grid divide-y divide-neutral-200 md:grid-cols-4 md:divide-x md:divide-y-0">
          {metrics.map((metric) => (
            <div key={metric.label} className="px-5 py-6 md:px-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2C1D11]/60">
                {metric.label}
              </p>
              <p className="mt-3 font-sans text-sm font-bold leading-6 text-[#18181B]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 2: Company Overview & Background */}
      <motion.section {...fadeUp} className="mt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
              <span className="h-1.5 w-1.5 bg-[#E65100]" />
              <span>01 // COMPANY OVERVIEW</span>
            </div>
            <h2 className="mt-4 font-mono text-3xl font-black uppercase leading-tight tracking-tight text-[#18181B] sm:text-4xl">
              About JMV Infra
              <span className="block text-[#E65100]">Est. 2019.</span>
            </h2>
            <div className="mt-4 h-1 w-12 bg-[#E65100]" aria-hidden="true" />
            <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Operations in Mumbai & Ahmedabad
            </p>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-neutral-700 lg:col-span-7">
            <p className="text-lg font-medium leading-relaxed text-[#2C1D11]">
              Established in 2019, <strong>Jai Maa Vindhyavasini Engineering Infra (JMV Infra)</strong> is an engineering and construction firm involved in civil construction and infrastructure works. The company is currently operating in Mumbai and Ahmedabad, working on projects across buildings, transportation infrastructure, municipal works and other civil construction requirements.
            </p>
            <p>
              Since its establishment, JMV Infra has been involved in different types of construction work, adapting its execution to the requirements of each project and site. The company's work ranges from building construction and structural works to roads, railway infrastructure, drainage systems and public infrastructure. Each project brings its own site conditions, drawings, specifications and execution requirements, and the work is planned around these practical requirements.
            </p>
          </div>
        </div>
      </motion.section>

      {/* SECTION 3: Our Work (Building & Infrastructure Segments) */}
      <motion.section {...fadeUp} className="mt-24 border-t border-neutral-200 pt-20">
        <div className="mb-12 max-w-3xl">
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
            <span className="h-1.5 w-1.5 bg-[#E65100]" />
            <span>02 // SCOPE & SECTORS</span>
          </div>
          <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl">
            Our Work
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            JMV Infra undertakes construction work across both building and infrastructure projects, partnering with municipal corporations, public departments, and private developers.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {workSectors.map((sector) => {
            const Icon = sector.icon;
            return (
              <div
                key={sector.category}
                className="flex flex-col border border-neutral-200 bg-white p-7 shadow-sm transition-all duration-200 hover:border-[#E65100]/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#E65100]/25 bg-[#E65100]/10 text-[#E65100]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-mono text-lg font-bold uppercase tracking-tight text-[#18181B]">
                  {sector.category}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  {sector.desc}
                </p>

                <div className="mt-6 border-t border-neutral-100 pt-5">
                  <ul className="space-y-2.5">
                    {sector.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-neutral-700">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#E65100]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 border border-neutral-200 bg-[#FAFAFA] p-6 text-sm leading-relaxed text-neutral-700">
          <p>
            Along with these activities, the company works on projects related to <strong>BMC, AMC, MMRDA and PWD requirements</strong>, depending on the scope of the individual project. These works cover municipal and public infrastructure such as roads, drainage, structural works and other civil construction activities.
          </p>
        </div>
      </motion.section>

      {/* SECTION 4: From Site Work to Project Completion */}
      <motion.section {...fadeUp} className="mt-24 border-t border-neutral-200 pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
              <span className="h-1.5 w-1.5 bg-[#E65100]" />
              <span>03 // EXECUTION DISCIPLINE</span>
            </div>
            <h2 className="mt-3 font-mono text-3xl font-black uppercase leading-tight tracking-tight text-[#18181B] sm:text-4xl">
              From Site Work to Project Completion
            </h2>
            <div className="mt-4 h-1 w-12 bg-[#E65100]" aria-hidden="true" />
            <p className="mt-6 text-sm leading-relaxed text-neutral-600">
              Coordinating multi-faceted activities in complex, live urban environments with structural discipline.
            </p>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-neutral-700 lg:col-span-7">
            <p>
              Construction is not limited to the physical work carried out on site. It also involves understanding the project drawings, arranging the required activities, coordinating different teams and ensuring that the work progresses in the correct sequence. JMV Infra approaches its projects with attention to these practical aspects of construction.
            </p>
            <p>
              The company's engineering and site teams are involved in coordinating civil, structural and related construction activities according to the requirements of each project. From initial site preparation and earthwork to concrete, structural, drainage and finishing works, the scope is handled according to the nature of the project and the responsibilities assigned to the company.
            </p>
            <p className="border-l-2 border-[#E65100] bg-[#FAFAFA] p-4 text-sm text-neutral-800">
              Working in active urban and infrastructure environments also requires consideration of surrounding roads, railway facilities, existing structures, drainage networks and other services. JMV Infra carries out its work with these site conditions in mind, coordinating activities as required during execution.
            </p>
          </div>
        </div>
      </motion.section>

      {/* SECTION 5: Working Across Mumbai and Ahmedabad */}
      <motion.section {...fadeUp} className="mt-24 border-t border-neutral-200 pt-20">
        <div className="mb-10 max-w-3xl">
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
            <span className="h-1.5 w-1.5 bg-[#E65100]" />
            <span>04 // STRATEGIC PRESENCE</span>
          </div>
          <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl">
            Working Across Mumbai & Ahmedabad
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            JMV Infra currently operates in Mumbai, Maharashtra, and Ahmedabad, Gujarat. Both cities have a wide range of construction and infrastructure requirements, from urban development and municipal works to transportation, industrial and institutional projects.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Mumbai Hub */}
          <div className="border border-neutral-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-2 text-[#E65100]">
              <MapPin className="h-5 w-5" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">REGIONAL HQ</span>
            </div>
            <h3 className="mt-3 font-mono text-2xl font-bold uppercase tracking-tight text-[#18181B]">
              Mumbai, Maharashtra
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Operations centered around high-density metropolitan infrastructure, municipal storm water drain networks, road widenings, structural foot overbridges, and rapid response urban works aligned with BMC and MMRDA standards.
            </p>
          </div>

          {/* Ahmedabad Hub */}
          <div className="border border-neutral-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-2 text-[#E65100]">
              <MapPin className="h-5 w-5" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">REGIONAL HUB</span>
            </div>
            <h3 className="mt-3 font-mono text-2xl font-bold uppercase tracking-tight text-[#18181B]">
              Ahmedabad, Gujarat
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Operations spanning civic infrastructure, industrial facilities, state highway works, academic campuses, and municipal contracts aligned with AMC and Gujarat PWD requirements.
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-neutral-600">
          The company takes up projects based on their individual scope and requirements rather than following a single type of construction. This allows its work to cover different environments and project categories while keeping the focus on civil construction and infrastructure execution.
        </p>
      </motion.section>

      {/* SECTION 6: Our Approach */}
      <motion.section {...fadeUp} className="mt-24 border-t border-neutral-200 pt-20">
        <div className="mb-10 max-w-3xl">
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
            <span className="h-1.5 w-1.5 bg-[#E65100]" />
            <span>05 // METHODOLOGY</span>
          </div>
          <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl">
            Our Approach
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            At JMV Infra, the focus is on understanding the work involved in a project and carrying it out according to the required drawings, specifications and site conditions. Construction projects often involve several activities taking place together, and proper coordination between engineers, site teams, contractors and other project participants is an important part of the process.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            The company aims to maintain a practical approach to project execution, with attention given to the actual requirements of the site and the work assigned. Whether the project involves a building, road, railway facility, drainage system or municipal infrastructure, the execution is planned around the nature and conditions of that particular project.
          </p>
        </div>

        <div className="grid gap-6 border-t border-neutral-200 pt-8 md:grid-cols-2 xl:grid-cols-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="border-neutral-200 pt-4"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E65100]">
                {pillar.id} / {pillar.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 7: Growing Through Construction */}
      <motion.section {...fadeUp} className="mt-24 bg-[#2C1D11] p-8 text-white md:p-12 lg:p-16">
        <div className="max-w-4xl">
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E65100]">
            <span className="h-1.5 w-1.5 bg-[#E65100]" />
            <span>06 // VISION & EXPANSION</span>
          </div>
          <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
            Growing Through Construction
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/85 sm:text-lg">
            Since 2019, JMV Infra has continued to build its work around civil construction and infrastructure projects. With its operations currently centred in Mumbai and Ahmedabad, the company works across a range of construction requirements while developing experience through the projects it undertakes.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
            The objective is simple: to take up construction work that requires practical engineering, organised site execution and coordination from the beginning of the project through to completion. As JMV Infra continues to take on new projects, its focus remains on expanding its work across buildings, transportation infrastructure, municipal works and other areas of civil construction.
          </p>
        </div>
      </motion.section>

      {/* SECTION 8: Company Leadership & Partners */}
      <motion.section {...fadeUp} className="mt-24 border-t border-neutral-200 pt-20">
        <div className="mb-10 max-w-3xl">
          <p className="eyebrow text-[#E65100]">LEADERSHIP & PARTNERS</p>
          <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl">
            Company Leadership & Partners
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            Guided by Civil Engineering Expertise & Strategic Governance.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {partnerProfiles.map((partner) => (
            <motion.article key={partner.name} {...fadeUp} className="border border-neutral-200 bg-white">
              <div className="border-b border-neutral-200 px-5 py-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E65100]">
                  Partner Profile
                </p>
              </div>

              <div className="grid md:grid-cols-[0.92fr_1.08fr]">
                <div className="p-4">
                  <div className="overflow-hidden border-2 border-[#E65100] bg-[#F3F4F6] p-1">
                    <img
                      src={partner.image}
                      alt={partner.name}
                      className="h-[420px] w-full object-cover transition duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center border-t border-neutral-200 p-6 md:border-l md:border-t-0">
                  <h3 className="font-mono text-2xl font-bold uppercase tracking-tight text-[#18181B] md:text-[2.1rem]">
                    {partner.name}
                  </h3>

                  <div className="mt-4 border-y border-neutral-200 py-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2C1D11]/60">
                      {partner.designation}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="border border-neutral-200 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2C1D11]">
                        {partner.credentials}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2C1D11]/60">
                      Key Responsibilities
                    </p>
                    <div className="mt-3 space-y-2 text-sm leading-6 text-[#18181B]/80">
                      {partner.focus.split(",").map((item) => (
                        <div key={item} className="border-b border-neutral-200 pb-2 last:border-b-0 last:pb-0">
                          {item.trim()}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* SECTION 9: Founders' statement */}
      <motion.section {...fadeUp} className="mt-20 bg-[#2C1D11] px-6 py-12 text-[#FAFAFA] md:px-10 md:py-16">
        <p className="eyebrow text-[#E65100]">Founders' Statement</p>
        <blockquote className="mt-6 max-w-5xl font-sans text-2xl font-medium leading-relaxed tracking-tight text-[#FAFAFA] md:text-3xl">
          "Engineering progress is built on unyielding quality, absolute safety, and execution integrity."
        </blockquote>
        <p className="mt-6 max-w-4xl text-base leading-8 text-[#FAFAFA]/75">
          By combining technical civil engineering expertise with strategic management, JMV ensures each project across roads, railways, airports, and municipal infrastructure is delivered to specification, on schedule, and with accountable governance from site mobilisation to completion.
        </p>
      </motion.section>

      {/* SECTION 10: Engineering & Site Execution Division */}
      <motion.section {...fadeUp} className="mt-20">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-[#E65100]">Operations</p>
            <h2 className="mt-3 font-mono text-3xl font-black uppercase tracking-tight text-[#18181B] sm:text-4xl">
              Engineering & Site Execution Division
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {leadershipMembers.map((member) => (
            <motion.article key={member.name} {...fadeUp} className="flex flex-col border border-neutral-200 bg-white hover:-translate-y-1 transition-transform">
              <div className="overflow-hidden border-b border-neutral-200 bg-[#F3F4F6]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-80 w-full object-cover object-top transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E65100]">
                  {member.designation}
                </p>
                <h3 className="mt-2.5 font-mono text-2xl font-bold uppercase tracking-tight text-[#2C1D11] min-h-[3.75rem] flex items-center">
                  {member.name}
                </h3>
                <div className="mt-3 border-t border-neutral-200 pt-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2C1D11]/60">
                    {member.credentials}
                  </p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#18181B]/75">
                  {member.focus}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>
    </PageLayout>
  );
}
