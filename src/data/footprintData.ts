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
    featuredProjectSlugs: ["western-railway-fob", "bmc-swd-corridor", "mmrda-transit-hub"],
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
    featuredProjectSlugs: ["amc-arterial-corridor", "ahmedabad-educational-campus"],
  },
];
