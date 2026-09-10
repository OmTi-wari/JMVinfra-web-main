export interface FootprintHub {
  id: string;
  cityName: string;
  state: string;
  badge: string;
  tag: string;
  lat: number;
  lng: number;
  svgX: number; // calibrated percentage in India SVG coordinate space
  svgY: number;
  status: "active" | "expansion" | "advisory";
  statusText: string;
  description: string;
  focusSectors: string[];
  metrics: {
    totalWorks: string;
    valueBand: string;
    keyClients: string;
  };
  clientAuthorities: string[];
  featuredProjectSlugs: string[];
}

export const footprintHubs: FootprintHub[] = [
  {
    id: "mumbai",
    cityName: "Mumbai",
    state: "Maharashtra",
    badge: "Primary Operations Center",
    tag: "MUMBAI // 19.0760° N",
    lat: 19.0760,
    lng: 72.8777,
    svgX: 16.80,
    svgY: 61.66,
    status: "active",
    statusText: "Operational Command & Heavy Engineering",
    description: "Centrally commands heavy urban substructure works, storm water culvert augmentation, and high-frequency railway pedestrian overbridge execution.",
    focusSectors: [
      "MMRDA Metro corridors",
      "BMC Storm Water Drains",
      "Western Railway FOBs",
      "Industrial RCC Complexes",
    ],
    metrics: {
      totalWorks: "18+ Packages",
      valueBand: "₹350 Cr+ Portfolio",
      keyClients: "BMC, MMRDA, Western Railway",
    },
    clientAuthorities: ["BMC", "MMRDA", "Western Railway", "MIDC"],
    featuredProjectSlugs: ["road-infrastructure", "railway-infra", "airport-works"],
  },
  {
    id: "ahmedabad",
    cityName: "Ahmedabad",
    state: "Gujarat",
    badge: "Regional Execution Hub",
    tag: "AHMEDABAD // 23.0225° N",
    lat: 23.0225,
    lng: 72.5714,
    svgX: 15.84,
    svgY: 49.69,
    status: "active",
    statusText: "Civic Infrastructure & Turnkey Superstructures",
    description: "Regional base powering municipal arterial road widening, institutional campuses, stormwater conduits, and industrial floor engineering across Gujarat.",
    focusSectors: [
      "AMC Urban Infrastructure",
      "Arterial Road Networks",
      "Turnkey Educational Campuses",
    ],
    metrics: {
      totalWorks: "12+ Packages",
      valueBand: "₹180 Cr+ Portfolio",
      keyClients: "AMC, Gujarat PWD, Education Dept",
    },
    clientAuthorities: ["AMC", "Gujarat PWD", "AUDA"],
    featuredProjectSlugs: ["urban-works", "road-infrastructure"],
  },
  {
    id: "delhi-ncr",
    cityName: "Delhi NCR",
    state: "National Capital Region",
    badge: "Strategic Expansion / Advisory",
    tag: "DELHI NCR // 28.6139° N",
    lat: 28.6139,
    lng: 77.2090,
    svgX: 30.45,
    svgY: 32.73,
    status: "expansion",
    statusText: "Strategic Expansion / Airport EPC Advisory",
    description: "Specialized advisory desk for strategic airport civil packages, runway auxiliary structures, and high-density stormwater master planning.",
    focusSectors: [
      "Airport EPC Advisory",
      "Capital Region Civil Packages",
      "Airside Logistics Support",
    ],
    metrics: {
      totalWorks: "2 Strategic Advisory Packages",
      valueBand: "₹140 Cr+ Advisory Scope",
      keyClients: "AAI, National EPC Consortiums",
    },
    clientAuthorities: ["AAI", "National Airport Consortium"],
    featuredProjectSlugs: ["airport-works"],
  },
  {
    id: "bengaluru",
    cityName: "Bengaluru",
    state: "Karnataka",
    badge: "Technical Audit & Retrofit",
    tag: "BENGALURU // 12.9716° N",
    lat: 12.9716,
    lng: 77.5946,
    svgX: 31.66,
    svgY: 80.18,
    status: "advisory",
    statusText: "Tech Infrastructure & Structural Audits",
    description: "Technical audit arm delivering non-destructive testing (NDT), structural health diagnostics, seismic audits, and retrofitting design for commercial campuses.",
    focusSectors: [
      "Tech Infrastructure Audits",
      "Non-Destructive Testing (NDT)",
      "Seismic Retrofitting Schematics",
    ],
    metrics: {
      totalWorks: "4 Diagnostic Audits",
      valueBand: "₹30 Cr+ Evaluation & Scope",
      keyClients: "PWD, Commercial IT Consortia",
    },
    clientAuthorities: ["PWD", "Industrial Tech Parks"],
    featuredProjectSlugs: ["railway-infra"],
  },
];
