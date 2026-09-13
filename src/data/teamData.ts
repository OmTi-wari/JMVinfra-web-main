import santoshImage from "@/assets/santosh.jpeg";
import pushpaImage from "@/assets/Pushpa.png";
import pravinImage from "@/assets/pravin.png";
import prabhakarImage from "@/assets/prabhakar.png";
import jeevaImage from "@/assets/Jeeva.jpeg";

export interface PartnerProfile {
  name: string;
  designation: string;
  credentials: string;
  focus: string;
  image: string;
}

export interface LeadershipMember {
  name: string;
  designation: string;
  credentials: string;
  focus: string;
  image: string;
}

export const partnerProfiles: PartnerProfile[] = [
  {
    name: "Santosh Omprakash Pandey",
    designation: "Partner & Executive Director",
    credentials: "B.E. (Civil), PGDM",
    focus:
      "Engineering Direction, Project Planning, Turnkey EPC Execution & Strategic Operations.",
    image: santoshImage,
  },
  {
    name: "Pushpa Omprakash Pandey",
    designation: "Partner & Administrative Director",
    credentials: "Executive Partner",
    focus:
      "Corporate Planning, Financial Governance, Stakeholder Management & Operational Strategy.",
    image: pushpaImage,
  },
];

export const leadershipMembers: LeadershipMember[] = [
  {
    name: "Pravin Chamakle",
    designation: "Chief Project Engineer - Infrastructure",
    credentials: "Project Engineering",
    focus: "Roadways, rail systems, and integrated execution coordination.",
    image: pravinImage,
  },
  {
    name: "Prabhakar Bamane",
    designation: "Head of Safety & Quality Control",
    credentials: "B.E. (Engineering)",
    focus: "Quality control, site audits, safety systems, and process compliance.",
    image: prabhakarImage,
  },
  {
    name: "Jeeva Pal",
    designation: "Senior Site Operations Manager",
    credentials: "Operations Control",
    focus: "Mobilization planning, resource deployment, and site productivity.",
    image: jeevaImage,
  },
];
