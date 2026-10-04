export type ProjectStatus = "Ongoing" | "Completed" | "Upcoming";

export type ProjectPrimaryCategory =
  | "Buildings"
  | "Infrastructure"
  | "Turnkey Solutions"
  | "Consulting & Auditing"
  | "Plants & Machinery";

export type ProjectSegment =
  | "Roads & FOBs"
  | "Airport & Cargo"
  | "SWD & Drainage"
  | "Educational Inst."
  | "Industrial RCC"
  | "Residential RCC"
  | "Plants & Machinery";

export type ProjectHub = "Mumbai" | "Ahmedabad";

export interface MachinerySpecs {
  plantType: "RMC Plant" | "Road Plant" | "Crusher Plant" | "Paving Fleet";
  capacityHeadline: string; // e.g. "90 m³/hr", "160 TPH", "250 TPH"
  capacityDetail: string; // e.g. "Continuous Output Capacity"
  batchingControl?: string; // e.g. "Full SCADA / PLC Automated Weigh-Batching"
  mixerOrDrumSpec?: string; // e.g. "Twin-Shaft Planetary Mixer (2.0 m³ batch)"
  tphRating?: string; // e.g. "250 TPH"
  aggregateProcessing?: string[]; // e.g. ["0-10mm Aggregates", "10-20mm Concrete", "M-Sand"]
  operationalStatus: "Fully Operational" | "Active Deployment" | "Standby Reserve";
  locationBase: string; // e.g. "Panvel Hub, Navi Mumbai"
  complianceAudit: string; // e.g. "NABL Calibrated • BMC Approved"
  powerDrive: string; // e.g. "160 HP Electric Drive + Standby Genset"
}

export interface MachineryNarrative {
  openingHook: string;
  technicalMechanics: string;
  constructionApplications: string;
  reliabilityDeployment: string;
}

export type ProjectItem = {
  slug: string;
  title: string;
  shortTitle?: string;
  shortDescription?: string;
  capacityOrFact?: string;
  category: "Road" | "Airport" | "Railway" | "Urban Infra" | "PWD" | "BMC" | "AMC" | "Schools" | "Turnkey" | "Plants & Machinery" | ProjectPrimaryCategory;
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
  machinerySpecs?: MachinerySpecs;
  narrative?: MachineryNarrative;
};

export const projectsData: ProjectItem[] = [
  {
    slug: "orchid-school-masjid-bandar",
    title: "Orchids The International School, Masjid Bandar",
    shortTitle: "Orchid School, Masjid Bandar",
    shortDescription: "Turnkey educational infrastructure and modern institutional campus construction delivered in South Mumbai.",
    capacityOrFact: "G+6 Academic Campus",
    category: "Buildings",
    primaryCategory: "Buildings",
    segment: "Educational Inst.",
    authority: "Orchids The International School",
    cityHub: "Mumbai",
    scopeLine: "Reinforced concrete moment frames, seismic engineering, acoustic partitions, and turnkey educational MEP fit-out.",
    valueBand: "₹32 Cr+",
    featured: true,
    serviceSlug: "school-projects",
    status: "Completed",
    location: "Masjid Bandar, Mumbai",
    year: "2023",
    summary: "Comprehensive structural execution and architectural civil fit-out of an urban multi-storey educational facility in South Mumbai, featuring specialized composite classrooms, science laboratories, and high-safety fire evacuation envelopes.",
    metrics: ["G+6 Institutional Frame", "Smart Learning Infrastructure", "IS 1893 Seismic Compliance"],
    client: "Orchids The International School",
    role: "Principal Civil & Structural Contractor",
    scopeOfExecution: [
      "Deep foundation piling and raft construction in congested South Mumbai urban terrain",
      "Reinforced concrete moment-resisting frame casting with high-durability M35 grade concrete",
      "Acoustic partition installation, non-slip granolithic corridors, and low-VOC interior finishes",
      "Fire suppression riser network, emergency egress stairwells, and child-safety balcony barriers"
    ],
    engineeringChallenges: [
      "Executing continuous ready-mix concrete pours within dense urban South Mumbai access lanes with strict night transit restrictions",
      "Subterranean utility protection and zero-vibration construction adjacent to heritage and commercial neighbor structures"
    ],
    gallery: ["/src/assets/orchid-masjid.png", "/src/assets/project-1.jpg"]
  },
  {
    slug: "orchid-school-seawood",
    title: "Orchids The International School, Seawoods",
    shortTitle: "Orchid School, Seawood",
    shortDescription: "Modern educational campus development featuring multi-storey academic wings, indoor sports arenas, and structural civil works.",
    capacityOrFact: "G+5 Academic Complex",
    category: "Buildings",
    primaryCategory: "Buildings",
    segment: "Educational Inst.",
    authority: "Orchids The International School",
    cityHub: "Mumbai",
    scopeLine: "Wide-span auditorium beams, thermal-efficient facade envelope, and turnkey institutional infrastructure.",
    valueBand: "₹42 Cr+",
    featured: true,
    serviceSlug: "school-projects",
    status: "Completed",
    location: "Seawoods, Navi Mumbai",
    year: "2023",
    summary: "Turnkey delivery of a premier international school campus in Seawoods, Navi Mumbai, encompassing advanced robotics labs, Olympic-standard indoor sports facilities, seismic-resistant structural frames, and energy-efficient building envelopes.",
    metrics: ["75,000 sq.ft Built-up Area", "16m Clear-Span Beams", "Green Building Standards"],
    client: "Orchids The International School",
    role: "Turnkey Civil Engineering Contractor",
    scopeOfExecution: [
      "Precision casting of 16-meter clear-span prestressed beams for the multi-purpose sports complex",
      "Fast-track aluminium formwork construction of standard classroom wings ahead of the academic admissions deadline",
      "Rooftop solar photovoltaic integration and rainwater percolation harvesting trenches",
      "Thermal-insulated exterior facade rendering reducing interior cooling loads under coastal humidity"
    ],
    engineeringChallenges: [
      "Managing high marine moisture subsoil conditions through sulphate-resistant foundation footings",
      "Compressed 12-month turnkey handover schedule to allow administrative setup prior to academic session opening"
    ],
    gallery: ["/src/assets/orchid-seawood.png", "/src/assets/project-2.jpg"]
  },
  {
    slug: "orchid-school-vikhroli-tiger-nagar",
    title: "Orchids The International School, Vikhroli (Tiger Nagar)",
    shortTitle: "Orchid School, Vikhroli Tiger Nagar",
    shortDescription: "High-capacity academic infrastructure delivery with seismic Zone III RCC structural frame, science auditoriums, and child-safe architecture.",
    capacityOrFact: "G+7 Modern Campus",
    category: "Buildings",
    primaryCategory: "Buildings",
    segment: "Educational Inst.",
    authority: "Orchids The International School",
    cityHub: "Mumbai",
    scopeLine: "Multi-storey reinforced concrete educational block, modern laboratories, and specialized acoustic auditorium.",
    valueBand: "₹38 Cr+",
    featured: true,
    serviceSlug: "school-projects",
    status: "Completed",
    location: "Tiger Nagar, Vikhroli, Mumbai",
    year: "2024",
    summary: "Fast-track civil execution and architectural superstructure delivery of an expansive G+7 educational facility in Tiger Nagar, Vikhroli, designed to accommodate over 2,000 students with dedicated STEM laboratories, indoor activity centers, and advanced structural safety systems.",
    metrics: ["G+7 Multi-Storey Block", "2,000+ Student Capacity", "Fast-Track 11-Month Delivery"],
    client: "Orchids The International School",
    role: "Principal Civil & Substructure Contractor",
    scopeOfExecution: [
      "Deep bored pile foundation anchor grid through hard basalt rock layers",
      "Monolithic slab and shear wall casting delivering flat, fair-faced architectural finishes",
      "Customized acoustic wall claddings and specialized science laboratory drainage manifolds",
      "Full civil compliance with National Building Code (NBC 2016) institutional safety standards"
    ],
    engineeringChallenges: [
      "Steep terrain rock cutting and slope stabilization on hillside margins of Vikhroli",
      "Maintaining zero-incident safety protocols while operating tower cranes adjacent to live residential zones"
    ],
    gallery: ["/src/assets/orchid-vikhroli.png", "/src/assets/project-3.jpg", "/src/assets/project-4.jpg"]
  },
  {
    slug: "laxmi-heights",
    title: "Laxmi Heights High-Rise Residential Tower",
    shortTitle: "Laxmi Heights",
    shortDescription: "Modern high-rise residential tower featuring cantilevered balcony architecture, seismic Zone III RCC structural frame, and designer facade.",
    capacityOrFact: "G+14 Residential Tower",
    category: "Buildings",
    primaryCategory: "Buildings",
    segment: "Residential RCC",
    authority: "MCGM / Urban Planning Authority",
    cityHub: "Mumbai",
    scopeLine: "High-rise RCC framed superstructure, staggered cantilevered balconies, multi-tier shear walls, and turnkey architectural finishes.",
    valueBand: "₹45 Cr+",
    featured: true,
    serviceSlug: "industrial-construction",
    status: "Completed",
    location: "Mumbai, Maharashtra",
    year: "2024",
    summary: "Complete structural civil execution and architectural exterior delivery of Laxmi Heights, a modern G+14 residential tower in Mumbai. Designed with earthquake-resistant reinforced concrete frames, cantilevered balcony geometries, and precision monolithic slab casting.",
    metrics: ["G+14 Storey Tower", "Cantilever Balcony Geometry", "IS 1893 Seismic Compliance"],
    client: "Laxmi Developers",
    role: "Principal Civil & Structural Contractor",
    scopeOfExecution: [
      "Deep cast-in-situ bored piling and high-durability raft foundation anchored into hard basalt strata",
      "Reinforced concrete shear wall and column frame construction utilizing computer-batched M40 grade concrete",
      "Precision casting of staggered cantilevered balcony slabs with integrated crystalline damp-proofing membranes",
      "Architectural textured facade plastering, weather-resistant silicone exterior coating, and designer fenestrations",
      "Dual pressurized fire exit staircases, firefighting dry risers, and rooftop water distribution network"
    ],
    engineeringChallenges: [
      "Executing high-elevation cantilevered balconies with specialized modular shoring systems within dense urban setback boundaries",
      "Coordinating continuous ready-mix concrete pump delivery under tight nocturnal traffic windows in urban Mumbai"
    ],
    gallery: ["/src/assets/laxmiheights1.png", "/src/assets/laxmiheights2.png"]
  },
  {
    slug: "laxmi-sanskruti",
    title: "Laxmi Sanskruti Residential Complex",
    shortTitle: "Laxmi Sanskruti",
    shortDescription: "Gated multi-storey residential enclave engineered with earthquake-resistant RCC frame, landscaped entrance gate, and contemporary exterior architecture.",
    capacityOrFact: "G+9 Residential Enclave",
    category: "Buildings",
    primaryCategory: "Buildings",
    segment: "Residential RCC",
    authority: "MCGM / Municipal Authority",
    cityHub: "Mumbai",
    scopeLine: "Earthquake-resistant RCC superstructure, ground stilt parking, ornamental gated entrance, and turnkey facade finishes.",
    valueBand: "₹32 Cr+",
    featured: true,
    serviceSlug: "industrial-construction",
    status: "Completed",
    location: "Mumbai Metropolitan Region, Maharashtra",
    year: "2023",
    summary: "Turnkey civil structural construction of Laxmi Sanskruti, a contemporary mid-rise residential complex featuring G+9 floors, landscaped community entry portal, covered stilt parking, and thermally insulated exterior wall envelopes.",
    metrics: ["G+9 Storey Complex", "Gated Community Infrastructure", "IS 456 & NBC Compliant"],
    client: "Laxmi Group",
    role: "EPC Civil & Structural Contractor",
    scopeOfExecution: [
      "Isolated and combined column footing foundations with anti-termite and damp-proofing barriers",
      "Monolithic RCC slab and beam frame cast using computerized weigh-batched high-strength concrete",
      "Architectural compound wall, security checkpoint, and automatic sliding gate portal civil works",
      "Rainwater percolation harvesting chambers and integrated subterranean stormwater drainage network",
      "High-performance exterior acrylic silicone paint system offering UV and monsoon resilience"
    ],
    engineeringChallenges: [
      "Maintaining stringent vibration control while completing foundation excavations adjacent to active residential zones",
      "Accelerated vertical formwork cycle delivering one slab floor every 12 days to meet possession commitments"
    ],
    gallery: ["/src/assets/laxmisanskruti.png"]
  },
  {
    slug: "laxmi-callista",
    title: "Laxmi Callista Luxury High-Rise Tower",
    shortTitle: "Laxmi Callista",
    shortDescription: "Signature high-rise residential tower featuring an ornamental multi-tier wave-pattern podium, panoramic glass balconies, and premium civil engineering.",
    capacityOrFact: "G+18 Luxury Tower",
    category: "Buildings",
    primaryCategory: "Buildings",
    segment: "Residential RCC",
    authority: "MCGM / RERA Registered",
    cityHub: "Mumbai",
    scopeLine: "High-rise structural tower, multi-level wave-facade podium parking, clear-view glass balustrades, and high-speed elevator shafts.",
    valueBand: "₹68 Cr+",
    featured: true,
    serviceSlug: "industrial-construction",
    status: "Completed",
    location: "Mumbai, Maharashtra",
    year: "2024",
    summary: "Landmark high-rise residential execution comprising G+18 storeys with a distinctive multi-level podium featuring custom precast wave-pattern ventilation screens, full-height architectural fenestrations, glass-railed viewing balconies, and advanced seismic safety engineering.",
    metrics: ["G+18 High-Rise Tower", "Multi-Tier Wave Podium", "Premium Glass Balconies"],
    client: "Laxmi Group",
    role: "Principal EPC Civil Contractor",
    scopeOfExecution: [
      "Heavy raft foundation resting on socketed rock piles for superior overturning stability and zero differential settlement",
      "Multi-level parking podium construction with custom precast architectural wave screening",
      "High-strength M45 grade concrete core shear walls with automated jump-form system",
      "Toughened glass balcony railing anchoring with corrosion-resistant SS316 fittings",
      "Complete MEP service risers, dual-pump fire hydrant networks, and rooftop recreational terrace"
    ],
    engineeringChallenges: [
      "Complex geometry and alignment of the signature wave-pattern precast facade elements across the multi-level podium",
      "Wind tunnel and dynamic lateral load dampening for G+18 elevation facing high-velocity coastal drafts"
    ],
    gallery: ["/src/assets/laxmicallista2.png", "/src/assets/laxmicallista.png"]
  },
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
    status: "Ongoing",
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
    status: "Ongoing",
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
    slug: "ahmedabad-airport-cargo-terminal",
    title: "Ahmedabad International Airport Cargo Terminal & Logistics Complex",
    shortTitle: "Ahmedabad Airport Cargo Terminal",
    shortDescription: "Specialized airside cargo terminal construction comprising heavy-duty RCC superstructure, automated freight bays, and airside logistics infrastructure at SVPIA.",
    capacityOrFact: "Airside Cargo Logistics Hub",
    category: "Infrastructure",
    primaryCategory: "Infrastructure",
    segment: "Airport & Cargo",
    authority: "AAI / SVPIA Airport Authority",
    cityHub: "Ahmedabad",
    scopeLine: "Airside multi-tier cargo logistics terminal, heavy RCC framed superstructure, automated freight bays, and airside pavement civil works.",
    valueBand: "₹95 Cr+",
    featured: true,
    serviceSlug: "cargo-logistics",
    status: "Ongoing",
    location: "Sardar Vallabhbhai Patel International Airport (SVPIA), Ahmedabad, Gujarat",
    year: "2024 - 2025",
    summary: "Comprehensive airside civil execution and structural superstructure construction of the Ahmedabad International Airport Cargo Terminal at SVPIA. Engineered for high-throughput freight operations, the complex features multi-tier reinforced concrete cargo processing blocks, automated Unit Load Device (ULD) storage floors, heavy crane gantry supports, temperature-controlled cold chain facilities, and airside aircraft circulation aprons.",
    metrics: ["Airside Cargo Complex", "Heavy RCC Superstructure", "BCAS & AAI Compliant"],
    client: "Airports Authority of India (AAI) / Ahmedabad Airport Terminal Operations",
    role: "Principal Airside Civil & Superstructure Contractor",
    scopeOfExecution: [
      "Deep foundation bored piling and high-durability raft foundations anchored to withstand heavy static and dynamic freight loads",
      "Reinforced concrete moment-resisting framed superstructure with heavy column bays and multi-level floor casting",
      "Specialized airside GSE (Ground Support Equipment) circulation aprons, high-strength PQC pavements, and security perimeter fencing",
      "Integrated temperature-controlled cold storage zones, hazardous material containment cells, and automated ULD sorting bays",
      "Airside stormwater drainage channels, subterranean fuel interceptor chambers, and high-mast apron lighting civils"
    ],
    engineeringChallenges: [
      "Executing deep foundation piling, heavy formwork, and tower crane operations within active airside operational zones under strict height clearances and zero-FOD (Foreign Object Debris) security protocols",
      "Pouring high-strength monolithic industrial floor slabs with strict FM2 surface flatness tolerances to facilitate high-reach automated cargo stackers and heavy forklift operations"
    ],
    gallery: ["/src/assets/cargo.png", "/src/assets/cargo2.png"]
  },
  {
    slug: "gujarat-highway-epc",
    title: "Gujarat State Highway Widening & Cross-Drainage Package",
    category: "Infrastructure",
    primaryCategory: "Infrastructure",
    segment: "Roads & FOBs",
    authority: "Gujarat PWD",
    cityHub: "Ahmedabad",
    scopeLine: "4-lane state highway expansion, sub-base stabilization, and precast box culvert installation.",
    valueBand: "₹140 Cr+",
    featured: false,
    serviceSlug: "road-construction",
    status: "Upcoming",
    location: "Ahmedabad - Sanand Industrial Corridor, Gujarat",
    year: "2026",
    summary: "Planned multi-lane highway strengthening package engineered to IRC:37 standards, incorporating stabilized subgrade and heavy stormwater cross-drainage.",
    metrics: ["28 Lane-km Expansion", "IRC:37 Compliant", "Precast Box Culverts"],
    client: "Roads & Buildings Department, Gujarat",
    role: "EPC Highway Contractor",
    scopeOfExecution: [
      "Subgrade lime stabilization and high-density Wet Mix Macadam base compaction",
      "Dense Bituminous Macadam (DBM) and Bituminous Concrete (BC) wearing courses",
      "Hydraulic precast box culverts across agricultural drainage channels",
      "Thermoplastic road marking and high-visibility solar road studs"
    ],
    engineeringChallenges: [
      "Executing heavy earthwork along live industrial freight routes",
      "High salinity subsoil management requiring anti-corrosive concrete additives"
    ],
    gallery: ["/src/assets/project-3.jpg", "/src/assets/project-1.jpg"],
  },
  {
    slug: "mumbai-metro-structural-audits",
    title: "Mumbai Urban Transit Structural Diagnostic Audits",
    category: "Consulting & Auditing",
    primaryCategory: "Consulting & Auditing",
    segment: "Industrial RCC",
    authority: "MMRDA",
    cityHub: "Mumbai",
    scopeLine: "Non-destructive rebound hammer tests, ultrasonic pulse velocity audits, and retrofitting schematics.",
    valueBand: "₹24 Cr+",
    featured: false,
    serviceSlug: "turnkey-solutions",
    status: "Ongoing",
    location: "Mumbai Metropolitan Region, Maharashtra",
    year: "2024",
    summary: "Comprehensive structural health monitoring, seismic vulnerability analysis, and carbon-fiber retrofitting design for key transit substructures.",
    metrics: ["18 Transit Pier Blocks", "NDT Ultrasonics", "IS 15988 Compliance"],
    client: "Mumbai Metropolitan Region Development Authority",
    role: "Structural Engineering Audit Partner",
    scopeOfExecution: [
      "Core extraction, compressive strength testing, and carbonation depth profiling",
      "Ultrasonic pulse velocity and cover meter rebar mapping for deep column grids",
      "Structural 3D finite-element modelling for lateral seismic load redistributions",
      "Specification of CFRP composite wrapping and epoxy injection grout schemes"
    ],
    engineeringChallenges: [
      "Conducting extensive non-destructive diagnostics during limited night windows",
      "Developing micro-retrofitting methodologies for high-vibration bridge piers"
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
    status: "Ongoing",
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
    status: "Ongoing",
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
  {
    slug: "rmc-batching-plant-panvel",
    title: "90 m³/hr Automated RMC Concrete Batching Plant",
    shortTitle: "Automated RMC Batching Plant",
    shortDescription: "Automated concrete batching facility supporting high-volume infrastructure and construction requirements.",
    capacityOrFact: "90 m³/hr capacity",
    category: "Plants & Machinery",
    primaryCategory: "Plants & Machinery",
    segment: "Plants & Machinery",
    authority: "JMV Plants Div.",
    cityHub: "Mumbai",
    scopeLine: "Fully automated SCADA-controlled twin-shaft planetary batching plant supporting high-strength M10-M80 certified civil mixes.",
    valueBand: "Asset ₹18 Cr",
    featured: true,
    serviceSlug: "industrial-construction",
    status: "Completed",
    location: "Panvel Hub, Navi Mumbai",
    year: "2023",
    summary: "High-capacity ready mix concrete production facility engineered for heavy municipal, transit FOB, and commercial infrastructure packages across the Mumbai Metropolitan Region.",
    metrics: ["90 m³/hr Output", "SCADA Micro-Batching", "Twin-Shaft Planetary"],
    client: "JMV In-House Fleet / BMC Certified",
    role: "Plant Owner & Production Operator",
    scopeOfExecution: [
      "Continuous pneumatic aggregate loading with 4-compartment 120-tonne storage hoppers",
      "Twin-shaft planetary high-shear mixing ensuring homogeneous slump consistency within 45 seconds",
      "Automated micro-silica, GGBS, and fly-ash slurry dosing for high-performance durability specs",
      "Dedicated on-site NABL quality control testing laboratory with 28-day digital compression testing"
    ],
    engineeringChallenges: [
      "Strict slump retention management during high-traffic 90-minute transit windows to urban Mumbai sites",
      "Zero-effluent recycling circuit recovering 100% of mixer wash water and aggregate fines"
    ],
    gallery: ["/src/assets/rmc-plant.jpg"],
    machinerySpecs: {
      plantType: "RMC Plant",
      capacityHeadline: "90 m³/hr",
      capacityDetail: "Rated Concrete Output",
      batchingControl: "Full SCADA / PLC Automated Weigh-Batching (±1% IS 4926 Accuracy)",
      mixerOrDrumSpec: "Twin-Shaft Planetary Mixer (2.0 m³ Batch Volume)",
      operationalStatus: "Fully Operational",
      locationBase: "Panvel Industrial Hub, Navi Mumbai",
      complianceAudit: "NABL Calibrated • BMC & MMRDA Mix Approved",
      powerDrive: "160 HP Electric Motor Drive + 250 kVA Standby Diesel Genset",
    },
    narrative: {
      openingHook: "Operating directly out of our strategic Panvel logistics hub, JMV's 90 cubic meter per hour computerized ready mix concrete plant serves as the production backbone for major civil infrastructure contracts across Navi Mumbai, Thane, and the surrounding industrial corridors. Designed for round-the-clock structural pours without thermal or slump degradation, the installation gives our project engineers end-to-end control over mix proportioning, from high-early-strength bridge piers to heavy foundation rafts. Maintaining this dedicated in-house batching capacity completely removes commercial vendor delays and guarantees that every batch arriving on site satisfies exacting structural tolerances.",
      technicalMechanics: "At the mechanical core of the plant is a high-torque twin-shaft planetary mixer designed to achieve complete aggregate coating and homogeneous slump uniformity in under forty-five seconds. The batching sequence is governed by automated programmable logic controllers linked to digital shear-beam load cells that measure cement, graded stone, fly ash, and micro-silica slurries with precision within one percent of target design weights. High-accuracy moisture probes embedded in the aggregate hoppers continuously monitor surface dampness in real time, automatically compensating the water batcher before discharge gates release the fresh concrete into awaiting transit mixers.",
      constructionApplications: "The plant produces a versatile spectrum of certified formulations ranging from M10 lean concrete for sub-base levelling up to specialized M80 self-compacting mixes required for heavily reinforced transit pylons, precast deck girders, and monolithic storm water box culverts. Dual automated chemical admixture dispensers allow our technicians to formulate custom retarder and superplasticizer packages, ensuring that concrete retains required workability across ninety-minute traffic transit windows without requiring unauthorized site water addition. The plant also supports rapid-setting pavement quality concrete designed for overnight highway restorations and airport taxiway repairs.",
      reliabilityDeployment: "Uncompromising quality verification is maintained through an on-site laboratory where certified quality engineers conduct continuous slump testing, temperature verification, and digital compression testing at seven and twenty-eight days in strict compliance with IS 4926 and IS 516. To ensure uninterrupted delivery during massive continuous raft pours, the yard is equipped with a dedicated 250 kVA diesel generator backup and bulk storage silos containing over two hundred metric tonnes of certified cementitious materials. Government bodies, EPC contractors, and development authorities can engage JMV's fleet of transit mixers and high-reach boom pumps for scheduled infrastructure pours across the Western corridor.",
    },
  },
  {
    slug: "asphalt-drum-mix-plant-ahmedabad",
    title: "160 TPH Electronic Continuous Asphalt Hot Drum Mix Plant",
    shortTitle: "Asphalt Hot Mix Plant",
    shortDescription: "Continuous asphalt hot mix production facility engineered for highway expansions and municipal road surfacing.",
    capacityOrFact: "160 TPH capacity",
    category: "Plants & Machinery",
    primaryCategory: "Plants & Machinery",
    segment: "Plants & Machinery",
    authority: "JMV Highways Unit",
    cityHub: "Ahmedabad",
    scopeLine: "Continuous electronic asphalt drum mix facility engineered for high-tonnage DBM and Bituminous Concrete highway surfacing.",
    valueBand: "Asset ₹22 Cr",
    featured: true,
    serviceSlug: "road-construction",
    status: "Completed",
    location: "Vastral Zone, Ahmedabad",
    year: "2022",
    summary: "High-output automated asphalt production facility serving state highway expansions, municipal arterial corridors, and express transit paving across Gujarat.",
    metrics: ["160 TPH Mix Capacity", "High-Efficiency Baghouse", "MoRTH Section 500 Spec"],
    client: "JMV Highway Asset Division",
    role: "Plant Engineering & Paving Supplier",
    scopeOfExecution: [
      "Continuous parallel-flow thermo-drum drying with high-precision bitumen injection pumps",
      "Multi-stage pulse-jet baghouse filtration arresting particulate matter below 25 mg/Nm³",
      "Insulated 50-tonne surge storage silo equipped with thermic oil heating jackets",
      "Calibrated computerized control cabin providing real-time batch logging and temperature tracking"
    ],
    engineeringChallenges: [
      "Strict temperature regulation between 150°C - 165°C across 40 km transit delivery radii",
      "Zero downtime burner operation during 24-hour continuous municipal night-paving cycles"
    ],
    gallery: ["/src/assets/asphalt-plant.jpg"],
    machinerySpecs: {
      plantType: "Road Plant",
      capacityHeadline: "160 TPH",
      capacityDetail: "Asphalt Hot Mix Throughput",
      batchingControl: "Electronic Continuous Load-Cell Sizing with Automated Bitumen Metering",
      mixerOrDrumSpec: "Counter-Flow Thermo Drying Drum with Low-NOx Heavy Oil Burner",
      operationalStatus: "Fully Operational",
      locationBase: "Vastral Industrial Zone, Ahmedabad",
      complianceAudit: "MoRTH Section 500 & Gujarat Pollution Control Board (GPCB) Certified",
      powerDrive: "220 HP Integrated Power System + Dual Genset Redundancy",
    },
    narrative: {
      openingHook: "Positioned directly within the Vastral industrial belt of Ahmedabad, JMV's 160 tonne per hour continuous asphalt drum mix facility supplies premium bituminous paving mixtures for major highway widening schemes, ring roads, and municipal transit corridors across Gujarat. Engineered for uninterrupted thermal efficiency and precise asphalt binder coating, the installation provides the sustained production volume needed to pave multi-lane expressways within tight contractual timeframes. Owning this strategic highway asset gives our paving crews full independence over material temperature, bitumen grades, and paving schedules.",
      technicalMechanics: "The facility operates through an elongated counter-flow thermo drying drum driven by a modulating low-NOx burner that transfers radiant and convective heat through falling aggregate curtains. Sized mineral aggregates are drawn from four independent cold feed hoppers equipped with variable-speed electronic belt feeders calibrated by precision weight sensors. Liquid bitumen is pumped from thermic fluid-heated storage tanks directly into the mixing zone through computerized positive-displacement metering pumps, ensuring that every stone particle receives an exact, uniform binder film before being elevated into the storage silo.",
      constructionApplications: "This high-output plant manufactures specialized hot mix designs including Dense Bituminous Macadam (DBM), Bituminous Concrete (BC), and Stone Matrix Asphalt formulated to resist rutting and surface cracking under intense commercial traffic. Equipped with an insulated sixty-tonne hydraulic surge silo, hot mix is stored at stable laying temperatures between one hundred fifty and one hundred sixty-five degrees Celsius. This sustained temperature retention enables our insulated tipper trucks to haul hot mix across sixty-kilometer delivery radiuses without premature binder cooling or viscosity loss.",
      reliabilityDeployment: "Environmental stewardship and statutory compliance are integrated into every stage of production through a multi-stage pulse-jet baghouse collector that traps airborne fines and returns recovered mineral filler back into the drum, maintaining ambient exhaust emissions well below twenty-five milligrams per cubic meter. Every batch conforms strictly to Ministry of Road Transport and Highways (MoRTH) Section 500 standards and is validated by daily bitumen extraction, gradation, and Marshall stability evaluations. Highway authorities and EPC contractors can partner with JMV for dedicated hot mix supply, contract paving equipment, and full turnkey asphalt surfacing packages.",
    },
  },
  {
    slug: "aggregate-crusher-screening-plant-mumbai",
    title: "250 TPH 3-Stage Stationary Basalt Crusher Plant",
    shortTitle: "Basalt Crusher Plant",
    shortDescription: "Stationary aggregate crushing and screening installation producing certified structural aggregates and manufactured sand.",
    capacityOrFact: "250 TPH capacity",
    category: "Plants & Machinery",
    primaryCategory: "Plants & Machinery",
    segment: "Plants & Machinery",
    authority: "JMV Quarry Division",
    cityHub: "Mumbai",
    scopeLine: "Heavy-duty 3-stage Jaw, Cone, and VSI crushing installation producing premium cubical aggregate fractions and M-Sand.",
    valueBand: "Asset ₹26 Cr",
    featured: true,
    serviceSlug: "turnkey-solutions",
    status: "Completed",
    location: "Taloja-Raigad Quarry Basin",
    year: "2021",
    summary: "Strategic aggregate processing facility supplying graded basalt aggregates, Granular Sub-Base (GSB), and manufactured sand for high-strength infrastructure.",
    metrics: ["250 TPH Rating", "3-Stage Jaw-Cone-VSI", "4-Deck Graded Screening"],
    client: "JMV Material Procurement & Quarry Unit",
    role: "Quarry Processing & Screening Asset",
    scopeOfExecution: [
      "Primary heavy-duty jaw crusher handling run-of-quarry basalt blocks up to 750 mm feed size",
      "Secondary hydraulic cone crusher achieving balanced intermediate size reduction",
      "Tertiary Vertical Shaft Impact (VSI) shaping chamber producing superior cubical aggregate indices",
      "High-frequency 4-deck vibrating screens classifying 0-10mm, 10-20mm, 20-40mm, and M-Sand fractions"
    ],
    engineeringChallenges: [
      "Maintaining aggregate flakiness and elongation indices below 15% to satisfy RDSO and NHAI structural standards",
      "Comprehensive dust encapsulation and water sprinkler arrays controlling ambient quarry particulate"
    ],
    gallery: ["/src/assets/crusher-plant.jpg"],
    machinerySpecs: {
      plantType: "Crusher Plant",
      capacityHeadline: "250 TPH",
      capacityDetail: "Basalt Aggregate Processing Rating",
      batchingControl: "PLC Automated Vibratory Feeders with Metal Detection Protection",
      tphRating: "250 Tons Per Hour (Continuous Basalt Feed)",
      aggregateProcessing: ["0-10mm Aggregates", "10-20mm Structural RCC", "20-40mm Railway Ballast", "Manufactured M-Sand", "GSB Sub-Base"],
      operationalStatus: "Fully Operational",
      locationBase: "Taloja-Raigad Quarry Basin, Mumbai",
      complianceAudit: "IS 383:2016 Compliant Aggregates • Certified Flakiness < 15%",
      powerDrive: "380 HP Combined Electric Drives with Heavy-Duty Planetary Gearboxes",
    },
    narrative: {
      openingHook: "Situated in the hard-rock basalt formations of the Taloja-Raigad quarry belt, JMV's 250 tonne per hour stationary crushing and screening plant produces the certified stone aggregates and manufactured sand that form the bedrock of our civil infrastructure portfolio. In an industry where commercial quarry materials often suffer from excessive flakiness and inconsistent grading, our dedicated processing facility guarantees structural purity and reliable supply. The installation processes hard Deccan trap basalt into precision-graded aggregates that comfortably satisfy rigid railway, highway, and structural concrete criteria.",
      technicalMechanics: "The crushing circuit utilizes a balanced three-stage mechanical reduction process designed to produce ideal cubical particle shapes. Large run-of-quarry boulders up to seven hundred fifty millimeters are fed into a heavy-duty primary jaw crusher that breaks the stone down to intermediate sizes. The rock then passes through a secondary hydraulic cone crusher before entering a high-speed Vertical Shaft Impact (VSI) chamber where rock-on-rock collision shears off sharp edges, producing premium cubical stone with combined flakiness and elongation indices held reliably below fifteen percent.",
      constructionApplications: "Crushed stone is sorted across inclined multi-deck vibrating screens that classify multiple commercial fractions simultaneously, including ten-millimeter and twenty-millimeter structural concrete aggregates, forty-millimeter track ballast for railway embankments, and Granular Sub-Base road stone. The plant also features an advanced dry classification unit that manufactures engineered M-Sand, washing out excess micro-fines to create a sustainable, high-workability alternative to natural river sand that improves compressive strength without driving up water requirements.",
      reliabilityDeployment: "Environmental protection is maintained through comprehensive water-misting arrays that suppress dust at every transfer chute, screen deck, and stockpile bay. Every production shift is monitored by our on-site testing facility, conducting regular sieve analyses, Los Angeles abrasion checks, and aggregate impact value tests under Bureau of Indian Standards code IS 383. JMV supplies bulk aggregate consignments for regional infrastructure contractors, ready mix producers, and railway siding projects across the greater Mumbai and Konkan corridors, backed by computerized weighbridge ticketing and twenty-four-hour fleet dispatch.",
    },
  },
];
