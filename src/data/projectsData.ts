export type ProjectStatus = "Ongoing" | "Completed" | "Upcoming";

export type ProjectPrimaryCategory =
  | "Buildings"
  | "Infrastructure"
  | "Turnkey Solutions"
  | "Consulting & Auditing";

export type ProjectSegment =
  | "Roads & FOBs"
  | "Airport & Cargo"
  | "SWD & Drainage"
  | "Educational Inst."
  | "Industrial RCC";

export type ProjectHub = "Mumbai" | "Ahmedabad" | "Delhi NCR" | "Bengaluru";

export type ProjectItem = {
  slug: string;
  title: string;
  category: "Road" | "Airport" | "Railway" | "Urban Infra" | "PWD" | "BMC" | "AMC" | "Schools" | "Turnkey" | ProjectPrimaryCategory;
  primaryCategory: ProjectPrimaryCategory;
  segment: ProjectSegment;
  authority: string;
  cityHub: ProjectHub;
  scopeLine: string;
  valueBand: string;
  featured?: boolean;
  serviceSlug: string;
  status: ProjectStatus;
  location: string;
  year: string;
  summary: string;
  metrics: string[];
  client: string;
  role: string;
  scopeOfExecution: string[];
  engineeringChallenges: string[];
  gallery: string[];
};

export const projectsData: ProjectItem[] = [
  {
    slug: "mmrda-transit-hub",
    title: "MMRDA Multi-Modal Transit Hub Substructure",
    category: "Infrastructure",
    primaryCategory: "Infrastructure",
    segment: "Roads & FOBs",
    authority: "MMRDA",
    cityHub: "Mumbai",
    scopeLine: "Structural steel FOB fabrication and deep pile foundation works for grade-separated transit corridor.",
    valueBand: "₹120 Cr+",
    featured: true,
    serviceSlug: "road-construction",
    status: "Ongoing",
    location: "Mumbai, Maharashtra",
    year: "2025",
    summary: "Heavy civil infrastructure contract encompassing large-diameter bored pile foundations, grade-separated commuter access subways, and modular structural steel skywalk linkages.",
    metrics: ["1,200 mm bored piles", "750 MT structural steel", "Live transit corridor"],
    client: "Mumbai Metropolitan Region Development Authority (MMRDA)",
    role: "EPC Civil & Substructure Contractor",
    scopeOfExecution: [
      "Deep foundation cast-in-situ bored piles through weathered basalt rock",
      "RCC crash barriers, retaining diaphragm walls, and subway approach ramps",
      "Precision structural steel skybridge assembly during dedicated night-window blocks",
      "High-durability anti-carbonation coatings on all exposed substructure elements"
    ],
    engineeringChallenges: [
      "Maintaining non-disrupted vehicular traffic flow of over 60,000 PCUs daily on adjoining arterial lanes",
      "Dewatering in high water-table marine strata adjacent to creek tidal margins"
    ],
    gallery: ["/src/assets/project-1.jpg", "/src/assets/project-2.jpg"],
  },
  {
    slug: "bmc-swd-corridor",
    title: "BMC Urban Storm Water Drain & Culvert Network",
    category: "Infrastructure",
    primaryCategory: "Infrastructure",
    segment: "SWD & Drainage",
    authority: "BMC",
    cityHub: "Mumbai",
    scopeLine: "Heavy micro-tunneling and RCC box-culvert construction for high-capacity monsoon flood mitigation.",
    valueBand: "₹85 Cr+",
    featured: true,
    serviceSlug: "mmrd",
    status: "Ongoing",
    location: "Mumbai, Maharashtra",
    year: "2025",
    summary: "Augmentation and execution of critical municipal storm water drains, box culverts, and high-discharge drainage outfalls across congested urban catchments.",
    metrics: ["3.8 km RCC Box Drain", "M40 Grade Concrete", "Monsoon Readiness"],
    client: "Brihanmumbai Municipal Corporation (BMC)",
    role: "Specialist Civil Works Partner",
    scopeOfExecution: [
      "Twin-cell RCC box-culvert casting with sulphate-resistant cement formulations",
      "Utility diversion and subterranean shoring along densely populated road margins",
      "Integration of automated sluice gates and silt-retention sediment traps",
      "Rapid-setting micro-concrete restoration of road surfaces above drain trenches"
    ],
    engineeringChallenges: [
      "Negotiating dense subterranean web of legacy water, telecom, and gas utility lines",
      "Strict zero-slump quality control under tight monsoon delivery deadlines"
    ],
    gallery: ["/src/assets/project-2.jpg", "/src/assets/project-3.jpg"],
  },
  {
    slug: "western-railway-fob",
    title: "Western Railway Elevated Pedestrian FOBs",
    category: "Infrastructure",
    primaryCategory: "Infrastructure",
    segment: "Roads & FOBs",
    authority: "Western Railway",
    cityHub: "Mumbai",
    scopeLine: "Night-block girder launching, precision structural steel assembly, and high-volume commuter decks.",
    valueBand: "₹38 Cr+",
    featured: true,
    serviceSlug: "railway-projects",
    status: "Completed",
    location: "Mumbai Suburban, Maharashtra",
    year: "2024",
    summary: "Turnkey structural fabrication, foundation pier casting, and precision crane launching of 6m-wide passenger foot overbridges over electrified tracks.",
    metrics: ["36m Span Girders", "Zero Train Stoppage", "Heavy Rail Clearance"],
    client: "Western Railway / Municipal Coordination",
    role: "Steel Fabrication & Launching Contractor",
    scopeOfExecution: [
      "Fabrication of heavy tubular and plate girder assemblies in off-site yard",
      "Night rail-traffic-power blocks: 250-tonne crane launches",
      "Granolithic anti-skid flooring, stainless steel tactile guides, and safety mesh",
      "Corrosion-resistant metalizing and epoxy polyurethane 3-coat protective envelope"
    ],
    engineeringChallenges: [
      "Executing high-tonnage girder lifts strictly within 120-minute electrified track possession windows",
      "Rigid adherence to Research Designs and Standards Organisation (RDSO) tolerances"
    ],
    gallery: ["/src/assets/project-3.jpg", "/src/assets/project-4.jpg"],
  },
  {
    slug: "amc-arterial-corridor",
    title: "AMC Urban Arterial Road & Corridor Network",
    category: "Infrastructure",
    primaryCategory: "Infrastructure",
    segment: "Roads & FOBs",
    authority: "AMC",
    cityHub: "Ahmedabad",
    scopeLine: "Sub-base stabilization, dense bituminous macadam pavement, and integrated utility ducts.",
    valueBand: "₹62 Cr+",
    featured: true,
    serviceSlug: "road-construction",
    status: "Ongoing",
    location: "Ahmedabad, Gujarat",
    year: "2025",
    summary: "Reconstruction and widening of 6-lane urban arterial corridors with reinforced sub-base, mastic asphalt junctions, and dedicated utility corridor trenches.",
    metrics: ["14.2 Lane-km", "Polymer Modified Bitumen", "IRC:37 Compliant"],
    client: "Ahmedabad Municipal Corporation (AMC)",
    role: "Principal Paving & Civil Contractor",
    scopeOfExecution: [
      "In-situ soil cement stabilization and wet mix macadam base laying",
      "Dense Bituminous Macadam (DBM) and Bituminous Concrete (BC) resurfacing",
      "Precast concrete kerbs, pedestrian sidewalks, and LED-ready cable ducting",
      "Laser-guided slope grading for rapid sheet runoff into stormwater catch-pits"
    ],
    engineeringChallenges: [
      "High daytime ambient temperatures requiring temperature-controlled bitumen paving",
      "Coordinated staged diversions along commercial and mixed-use transport belts"
    ],
    gallery: ["/src/assets/project-4.jpg", "/src/assets/project-1.jpg"],
  },
  {
    slug: "ahmedabad-educational-campus",
    title: "Turnkey Institutional Campus Superstructure",
    category: "Buildings",
    primaryCategory: "Buildings",
    segment: "Educational Inst.",
    authority: "AMC",
    cityHub: "Ahmedabad",
    scopeLine: "Multi-storey RCC framed institutional blocks, seismic-resistant superstructure, and full MEP fit-out.",
    valueBand: "₹52 Cr+",
    featured: true,
    serviceSlug: "school-projects",
    status: "Completed",
    location: "Ahmedabad, Gujarat",
    year: "2024",
    summary: "Turnkey delivery of modern academic blocks including engineering laboratories, auditoriums, seismic Zone-III structural frame, and thermal-insulated facade envelope.",
    metrics: ["180,000 sq.ft Built-up", "M35 Self-Compacting RCC", "G+5 Elevation"],
    client: "Ahmedabad Municipal Corporation / Education Dept",
    role: "Turnkey General Contractor",
    scopeOfExecution: [
      "Earthwork, raft foundation casting, and seismic moment-resisting framed structure",
      "Aluminium formwork slab pours delivering fair-faced concrete finish",
      "Complete MEP installations, acoustic auditorium paneling, and fire-suppression systems",
      "Solar rooftop integration and rainwater harvesting recharge borewells"
    ],
    engineeringChallenges: [
      "Rigid 14-month completion schedule ahead of the academic admissions cycle",
      "Precision casting of 18-meter clear-span auditorium transfer beams"
    ],
    gallery: ["/src/assets/project-1.jpg", "/src/assets/project-3.jpg"],
  },
  {
    slug: "western-airport-cargo-terminal",
    title: "Western Region Airport Cargo & EPC Terminal",
    category: "Buildings",
    primaryCategory: "Buildings",
    segment: "Airport & Cargo",
    authority: "AAI",
    cityHub: "Mumbai",
    scopeLine: "Wide-span portal frame steel logistics terminal, heavy-duty apron paving, and airside civil interface.",
    valueBand: "₹95 Cr+",
    featured: true,
    serviceSlug: "airport-epc",
    status: "Completed",
    location: "Western Region, Maharashtra",
    year: "2024",
    summary: "Airside logistics facility featuring 45m clear-span pre-engineered steel portal frames, laser-screeded vacuum dewatered industrial flooring, and cold chain handling bays.",
    metrics: ["45m Clear Span", "8 T/sq.m Floor Load", "Airside Security Protocol"],
    client: "Airports Authority of India (AAI) / Logistics Partner",
    role: "EPC Building & Apron Contractor",
    scopeOfExecution: [
      "Cast-in-situ stub columns and grade slab with steel-fibre reinforced concrete",
      "Heavy PEB portal frame erection with standing seam insulated roof cladding",
      "High-spec docking bays with hydraulic levelers and overhead sectional shutters",
      "Perimeter security RCC walling with crash-rated vehicular gates and blast protection"
    ],
    engineeringChallenges: [
      "Operating within high-security airside operational envelope with strict height crane clearances",
      "Super-flat floor flatness tolerance (FM2 special) for high-reach material stackers"
    ],
    gallery: ["/src/assets/project-2.jpg", "/src/assets/project-4.jpg"],
  },
  {
    slug: "delhi-airport-advisory",
    title: "Delhi NCR Strategic Airport EPC Civil Package",
    category: "Turnkey Solutions",
    primaryCategory: "Turnkey Solutions",
    segment: "Airport & Cargo",
    authority: "AAI",
    cityHub: "Delhi NCR",
    scopeLine: "Civil groundwork planning, runway substructure engineering, and apron drainage optimization.",
    valueBand: "₹140 Cr+",
    featured: false,
    serviceSlug: "airport-epc",
    status: "Ongoing",
    location: "Delhi NCR",
    year: "2025",
    summary: "Specialized civil engineering advisory and turnkey substructure execution for auxiliary airport support buildings, GSE parking aprons, and high-velocity stormwater conduits.",
    metrics: ["120,000 sq.m Apron Area", "PQC Concrete", "Turnkey Advisory"],
    client: "National Airport Infrastructure Development Consortium",
    role: "Civil Engineering & Turnkey Associate",
    scopeOfExecution: [
      "Rigid pavement design analysis utilizing heavy-duty PQC (Pavement Quality Concrete)",
      "High-capacity sub-surface perforated French drainage networks",
      "Precast blast deflector barriers and airfield ground lighting utility trunking",
      "Automated quality assurance monitoring for sub-grade dry lean concrete compaction"
    ],
    engineeringChallenges: [
      "Stringent DGCA aviation safety envelope restrictions during daytime mobilization",
      "Expansive clay soil condition requiring lime-stabilized subgrade capping"
    ],
    gallery: ["/src/assets/project-3.jpg", "/src/assets/project-1.jpg"],
  },
  {
    slug: "bengaluru-structural-audits",
    title: "Bengaluru Tech Corridor Structural Diagnostic Audits",
    category: "Consulting & Auditing",
    primaryCategory: "Consulting & Auditing",
    segment: "Industrial RCC",
    authority: "PWD",
    cityHub: "Bengaluru",
    scopeLine: "Non-destructive rebound hammer tests, ultrasonic pulse velocity audits, and retrofitting schematics.",
    valueBand: "₹18 Cr+",
    featured: false,
    serviceSlug: "turnkey-solutions",
    status: "Ongoing",
    location: "Bengaluru, Karnataka",
    year: "2025",
    summary: "Comprehensive structural health monitoring, seismic vulnerability analysis, and carbon-fiber retrofitting design for commercial RCC campus superstructures.",
    metrics: ["32 Structural Blocks", "NDT Ultrasonics", "IS 15988 Compliance"],
    client: "State Infrastructure & Industrial Development Board",
    role: "Structural Engineering Audit Partner",
    scopeOfExecution: [
      "Core extraction, compressive strength testing, and carbonation depth profiling",
      "Ultrasonic pulse velocity and cover meter rebar mapping for deep column grids",
      "Structural 3D finite-element modelling for lateral seismic load redistributions",
      "Specification of CFRP composite wrapping and epoxy injection grout schemes"
    ],
    engineeringChallenges: [
      "Conducting extensive non-destructive diagnostics without disrupting round-the-clock IT campus operations",
      "Developing micro-retrofitting methodologies for congested basement parking substructures"
    ],
    gallery: ["/src/assets/project-4.jpg", "/src/assets/project-2.jpg"],
  },
  {
    slug: "industrial-rcc-complex",
    title: "Navi Mumbai Heavy RCC Industrial Plant",
    category: "Turnkey Solutions",
    primaryCategory: "Turnkey Solutions",
    segment: "Industrial RCC",
    authority: "BMC",
    cityHub: "Mumbai",
    scopeLine: "Heavy-duty industrial slab casting, heavy crane gantry RCC columns, and chemical barrier floors.",
    valueBand: "₹74 Cr+",
    featured: false,
    serviceSlug: "turnkey-solutions",
    status: "Completed",
    location: "Navi Mumbai, Maharashtra",
    year: "2024",
    summary: "Turnkey civil execution of heavy chemical manufacturing plant, reinforced machine foundation pits, 20-tonne crane corbels, and protective polyurea floor coatings.",
    metrics: ["24,000 sq.m Footprint", "Heavy Crane Corbels", "M45 Heavy RCC"],
    client: "Industrial Chemical & Polymer Infrastructure Corp",
    role: "EPC Turnkey Industrial Contractor",
    scopeOfExecution: [
      "Vibration-isolated dynamic machine foundations with multi-layer heavy rebar mats",
      "Tall RCC columns with cast-in-place crane rail embedments",
      "Effluent containment sumps with acid-resistant brick and epoxy lining",
      "High-durability chemical-resistant polyurea floor coating systems"
    ],
    engineeringChallenges: [
      "Precision alignment of anchor bolt clusters within ±1.5 mm tolerance for European heavy machinery",
      "Monolithic mass pour of 800 cu.m foundation raft with continuous cooling monitoring"
    ],
    gallery: ["/src/assets/project-1.jpg", "/src/assets/project-4.jpg"],
  },
  // Legacy slug compatibility:
  {
    slug: "road-infrastructure",
    title: "Road Infrastructure Upgrades",
    category: "Infrastructure",
    primaryCategory: "Infrastructure",
    segment: "Roads & FOBs",
    authority: "MMRDA",
    cityHub: "Mumbai",
    scopeLine: "Corridor pavement strengthening, grade separation, and utility relocation works.",
    valueBand: "₹45 Cr+",
    serviceSlug: "road-construction",
    status: "Ongoing",
    location: "Mumbai Metropolitan Region",
    year: "2025",
    summary: "Major road strengthening and access works improving traffic flow and civic utility reliability.",
    metrics: ["5.4 km corridor", "Drainage upgrades", "Live execution"],
    client: "Mumbai Metropolitan Infrastructure Authority",
    role: "General Civil Contractor",
    scopeOfExecution: [
      "Subgrade stabilization and dense bituminous macadam overlay",
      "Concrete roadside gutters and stormwater drainage box structures",
      "Traffic signage, retroreflective thermoplastic road markings, and median curbs"
    ],
    engineeringChallenges: [
      "Maintaining continuous live traffic throughout heavy excavation phases",
      "Relocating underground medium-voltage electric cables safely"
    ],
    gallery: ["/src/assets/project-1.jpg", "/src/assets/project-2.jpg"],
  },
  {
    slug: "airport-works",
    title: "Airport Works Package",
    category: "Buildings",
    primaryCategory: "Buildings",
    segment: "Airport & Cargo",
    authority: "AAI",
    cityHub: "Mumbai",
    scopeLine: "Civil works and supporting infrastructure for operational readiness and aviation logistics.",
    valueBand: "₹55 Cr+",
    serviceSlug: "airport-epc",
    status: "Completed",
    location: "Western India",
    year: "2024",
    summary: "Civil works and supporting infrastructure for operational readiness and aviation logistics support.",
    metrics: ["Terminal support", "Utility integration", "Quality compliance"],
    client: "Western Airports Development Authority",
    role: "EPC Substructure & Utilities Partner",
    scopeOfExecution: [
      "Reinforced concrete pavement for airside maintenance GSE bays",
      "Stormwater drainage channels and underground retention tank",
      "Structural steel building facade supports and terminal canopy cladding"
    ],
    engineeringChallenges: [
      "Working under active airside security and Foreign Object Debris (FOD) restrictions",
      "Fast-track delivery schedule with 24/7 supervised execution"
    ],
    gallery: ["/src/assets/project-2.jpg", "/src/assets/project-3.jpg"],
  },
  {
    slug: "railway-infra",
    title: "Railway Infrastructure Expansion",
    category: "Infrastructure",
    primaryCategory: "Infrastructure",
    segment: "Roads & FOBs",
    authority: "Western Railway",
    cityHub: "Mumbai",
    scopeLine: "Transit corridor expansion, commuter overbridge substructures, and platform civil works.",
    valueBand: "₹40 Cr+",
    serviceSlug: "railway-projects",
    status: "Upcoming",
    location: "Regional Corridor",
    year: "2026",
    summary: "Planned transit support packages designed for expansion and increased asset resilience.",
    metrics: ["Infrastructure planning", "Safety-first approach", "Stakeholder coordination"],
    client: "Indian Railways / Regional Transit Division",
    role: "Civil Engineering Partner",
    scopeOfExecution: [
      "Deep foundation piles for multi-track overhead transit gantries",
      "Cast-in-situ retaining structures along track formations",
      "Passenger circulation concourse paving and accessibility ramps"
    ],
    engineeringChallenges: [
      "Executing deep excavations within close proximity of active high-speed rail tracks",
      "Vibration mitigation and stringent continuous settlement monitoring"
    ],
    gallery: ["/src/assets/project-3.jpg", "/src/assets/project-4.jpg"],
  },
  {
    slug: "urban-works",
    title: "Urban Civic Works",
    category: "Infrastructure",
    primaryCategory: "Infrastructure",
    segment: "SWD & Drainage",
    authority: "AMC",
    cityHub: "Ahmedabad",
    scopeLine: "Public utility works, arterial storm drains, and civic environment enhancements.",
    valueBand: "₹35 Cr+",
    serviceSlug: "mmrd",
    status: "Ongoing",
    location: "Ahmedabad, Gujarat",
    year: "2025",
    summary: "Urban development execution supporting utilities, public corridors, and built environment performance.",
    metrics: ["Municipal coordination", "Public utility works", "Progress monitoring"],
    client: "Ahmedabad Municipal Authority",
    role: "Urban Civil Infrastructure Contractor",
    scopeOfExecution: [
      "Precast stormwater culvert placement across key arterial junctions",
      "Interlocking paver block sidewalks with tactile guides for universal access",
      "Underground chamber construction for fiber-optic and power utility conduits"
    ],
    engineeringChallenges: [
      "Managing municipal clearances and rapid reinstatement of traffic diversions",
      "Heavy groundwater seepage during pre-monsoon trench excavation"
    ],
    gallery: ["/src/assets/project-4.jpg", "/src/assets/project-1.jpg"],
  },
];
