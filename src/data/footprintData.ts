import { company } from "@/data/site";

export interface FootprintHub {
  id: string;
  stateId: string;
  cityName: string;
  state: string;
  title: string;
  subtitle: string;
  svgX: number; // percentage X in 612x696 India SVG coordinate space
  svgY: number; // percentage Y in 612x696 India SVG coordinate space
  labelPosition: "left" | "right";
  description: string;
  detailPrimaryLabel: string;
  detailPrimaryValue: string;
  detailSecondaryLabel: string;
  detailSecondaryValue: string;
  focusSectors: string[];
}

export const footprintHubs: FootprintHub[] = [
  {
    id: "mumbai",
    stateId: "mh",
    cityName: "Mumbai",
    state: "Maharashtra",
    title: "Mumbai Operations Hub",
    subtitle: "Head Office & Civil Execution",
    svgX: 16.08,
    svgY: 61.74,
    labelPosition: "right",
    description:
      "Commands institutional campus construction, high-rise residential civil works, municipal stormwater drains, and railway platform & FOB packages across the Mumbai Metropolitan Region.",
    detailPrimaryLabel: "MUMBAI OFFICE",
    detailPrimaryValue: company.offices.mumbai,
    detailSecondaryLabel: "WORK SCOPE",
    detailSecondaryValue: "Buildings, BMC/MMRDA Works & Railway Infra",
    focusSectors: ["Institutional Campuses", "BMC & MMRDA Works", "Railway Platforms & FOBs"],
  },
  {
    id: "ahmedabad",
    stateId: "gj",
    cityName: "Ahmedabad",
    state: "Gujarat",
    title: "Ahmedabad Regional Office",
    subtitle: "Gujarat Engineering & Civic Base",
    svgX: 15.03,
    svgY: 48.97,
    labelPosition: "right",
    description:
      "Supports municipal road corridors, stormwater drainage, institutional buildings, and industrial civil construction across Ahmedabad and Gujarat.",
    detailPrimaryLabel: "AHMEDABAD OFFICE",
    detailPrimaryValue: company.offices.ahmedabad,
    detailSecondaryLabel: "WORK SCOPE",
    detailSecondaryValue: "AMC Civic Works, Roads & Industrial Buildings",
    focusSectors: ["AMC Civic Works", "Road & Highway Works", "Industrial & Cargo Civils"],
  },
  {
    id: "bengaluru",
    stateId: "ka",
    cityName: "Bengaluru",
    state: "Karnataka",
    title: "Bengaluru Operations",
    subtitle: "Karnataka Civil & Engineering Works",
    svgX: 32.22,
    svgY: 80.92,
    labelPosition: "right",
    description:
      "Delivers civil construction, commercial & industrial building structures, and turnkey infrastructure execution in Bengaluru and surrounding Karnataka regions.",
    detailPrimaryLabel: "OPERATING REGION",
    detailPrimaryValue: "Bengaluru, Karnataka",
    detailSecondaryLabel: "WORK SCOPE",
    detailSecondaryValue: "Civil Construction, Industrial & Turnkey Execution",
    focusSectors: ["Civil Construction", "Industrial & Commercial", "Turnkey Engineering"],
  },
  {
    id: "delhi",
    stateId: "dl",
    cityName: "Delhi NCR",
    state: "Delhi NCR",
    title: "Delhi NCR Operations",
    subtitle: "Northern Region Civil & Infra Works",
    svgX: 30.9,
    svgY: 30.21,
    labelPosition: "left",
    description:
      "Undertakes civil construction, infrastructure development, and engineering execution across project locations in the Delhi NCR region.",
    detailPrimaryLabel: "OPERATING REGION",
    detailPrimaryValue: "Delhi NCR",
    detailSecondaryLabel: "WORK SCOPE",
    detailSecondaryValue: "Civil Infrastructure, Roads & Engineering Services",
    focusSectors: ["Infrastructure Works", "Civil Execution", "Engineering Services"],
  },
  {
    id: "uttar-pradesh",
    stateId: "up",
    cityName: "Uttar Pradesh",
    state: "Uttar Pradesh",
    title: "Uttar Pradesh Operations",
    subtitle: "Regional Civil & Infrastructure Works",
    svgX: 43.69,
    svgY: 36.24,
    labelPosition: "right",
    description:
      "Executes civil construction, road & drainage infrastructure, and industrial facility works across project corridors in Uttar Pradesh.",
    detailPrimaryLabel: "OPERATING REGION",
    detailPrimaryValue: "Uttar Pradesh",
    detailSecondaryLabel: "WORK SCOPE",
    detailSecondaryValue: "Roads, Drainage & Industrial Civil Execution",
    focusSectors: ["Road & Drainage Works", "Industrial Facilities", "Civil Execution"],
  },
];
