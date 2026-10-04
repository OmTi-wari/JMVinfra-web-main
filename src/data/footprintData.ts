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
  labelPosition?: "left" | "right";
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
    labelPosition: "right",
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
    featuredProjectSlugs: ["orchid-school-masjid-bandar", "orchid-school-seawood", "orchid-school-vikhroli-tiger-nagar", "mmrda-transit-hub"],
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
    labelPosition: "right",
    status: "active",
    statusText: "Civic Infrastructure & Turnkey Superstructures",
    description: "Regional base powering municipal arterial road widening, institutional campuses, stormwater conduits, and industrial floor engineering across Gujarat.",
    focusSectors: [
      "Airport & Air Cargo Civils",
      "AMC Urban Infrastructure",
      "Arterial Road Networks",
      "Turnkey Educational Campuses",
    ],
    metrics: {
      totalWorks: "14+ Packages",
      valueBand: "₹275 Cr+ Portfolio",
      keyClients: "AAI / SVPIA, AMC, Gujarat PWD",
    },
    clientAuthorities: ["AAI / SVPIA", "AMC", "Gujarat PWD", "AUDA"],
    featuredProjectSlugs: ["ahmedabad-airport-cargo-terminal", "amc-arterial-corridor", "ahmedabad-educational-campus"],
  },
  {
    id: "delhi",
    cityName: "Delhi",
    state: "Delhi NCR",
    badge: "Capital Regional Hub",
    tag: "DELHI // 28.6139° N",
    lat: 28.6139,
    lng: 77.2090,
    svgX: 30.85,
    svgY: 32.65,
    labelPosition: "left",
    status: "active",
    statusText: "Urban Transit & Expressway Corridor Engineering",
    description: "Regional hub executing capital transit linkages, grade-separated flyovers, heavy stormwater interceptors, and critical municipal infrastructure across Delhi NCR.",
    focusSectors: [
      "DMRC Transit Corridors",
      "NHAI Expressway Connections",
      "Urban Underpasses & Flyovers",
      "Turnkey Commercial Substructures",
    ],
    metrics: {
      totalWorks: "8+ Packages",
      valueBand: "₹210 Cr+ Portfolio",
      keyClients: "NHAI, DMRC, CPWD",
    },
    clientAuthorities: ["NHAI", "DMRC", "CPWD", "NCRTC"],
    featuredProjectSlugs: ["mmrda-transit-hub", "western-railway-fob"],
  },
  {
    id: "uttar-pradesh",
    cityName: "Uttar Pradesh",
    state: "Uttar Pradesh",
    badge: "State Operations Hub",
    tag: "UTTAR PRADESH // 26.8467° N",
    lat: 26.8467,
    lng: 80.9462,
    svgX: 42.50,
    svgY: 38.10,
    labelPosition: "right",
    status: "active",
    statusText: "Expressway Arterials & Industrial Infrastructure",
    description: "State-wide operations commanding arterial road corridors, railway grade separations, drainage canal networks, and industrial logistics substructures.",
    focusSectors: [
      "UPEIDA Expressway Packages",
      "Northern Railway Bridges & FOBs",
      "State Highway Modernization",
      "Industrial Park Infrastructure",
    ],
    metrics: {
      totalWorks: "10+ Packages",
      valueBand: "₹160 Cr+ Portfolio",
      keyClients: "UP PWD, UPEIDA, Northern Railway",
    },
    clientAuthorities: ["UP PWD", "UPEIDA", "Northern Railway", "UPSIDA"],
    featuredProjectSlugs: ["amc-arterial-corridor", "bmc-swd-corridor"],
  },
];
