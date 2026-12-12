import roadImage from "@/assets/highway.jpg";
import airportImage from "@/assets/airport.jpeg";
import railwayImage from "@/assets/railways.jpeg";
import brickImage from "@/assets/brick.png";
import membraneImage from "@/assets/membrane.png";
import landsurvey1Image from "@/assets/landsurvey1.png";
import landsurvey2Image from "@/assets/landsurvey2.png";
import industrialImage from "@/assets/industrail.jpeg";
import bmcImage from "@/assets/bmc.png";
import amcImage from "@/assets/amc.png";
import mmrdaImage from "@/assets/mmrda.png";
import cargoImage from "@/assets/cargo.png";
import luxuryOfficeImage from "@/assets/luxury-office.jpg";
import platformImage from "@/assets/platform.png";
import drainageImage from "@/assets/drainage.jpeg";
import turnkeyImage from "@/assets/turnkey.jpeg";
import rccImage from "@/assets/rcc.png";
import pwdImage from "@/assets/pwd.png";

export type ServiceSolution = {
  title: string;
  description: string;
  image: string;
};

export type ServiceDetail = {
  id: string;
  slug: string;
  title: string;
  shortTitle?: string;
  eyebrow: string;
  category: "Construction & Buildings" | "Infra & Solutions";
  shortDescription: string;
  summary: string;
  heroImage: string;
  aboutTitle?: string;
  aboutStory: string[];
  applications: string[];
  whyItFails: {
    title: string;
    paragraphs: string[];
  };
  whyChooseJmv: {
    title: string;
    paragraphs: string[];
    badges: string[];
  };
  solutionsHeadline: string;
  solutionsSubtext: string;
  solutions: ServiceSolution[];
  collageImages: [string, string, string, string];
  quickSpecs: {
    primaryDelivery: string;
    executionAuthorities: string;
    qualityStandard: string;
    turnaround: string;
  };
  scopeItems: Array<{ title: string; description: string; metric?: string }>;
};

export const servicesData: ServiceDetail[] = [
  // 1. Road & Highway Construction
  {
    id: "road-construction",
    slug: "road-construction",
    title: "Road & Highway Construction",
    shortTitle: "Road & Highway Construction",
    eyebrow: "INFRASTRUCTURE // HIGHWAYS & ARTERIALS",
    category: "Infra & Solutions",
    shortDescription: "Road and highway works supporting urban, state and regional infrastructure.",
    summary: "JMV delivers durable highway corridors, city arterial roads, and industrial pavements engineered to IRC & MoRTH specifications with zero-defect execution.",
    heroImage: roadImage,
    aboutTitle: "Road & Highway Construction in India",
    aboutStory: [
      "Road construction services in India are often sought when severe rutting, potholes, edge breaking, or subgrade settlement has already compromised transit safety. What begins as minor surface hairline cracking can rapidly deteriorate into structural foundation collapse under heavy monsoon downpours and overloaded multi-axle commercial freight.",
      "The primary challenge is not simply spreading asphalt or pouring concrete — it is engineering the correct layer depth, compaction density, and moisture drainage for specific site soil conditions. Many corridors undergo repeated resurfacing every two seasons because the underlying geotechnical failure was never addressed.",
      "At JMV Engineering Infra, road projects are engineered to eliminate these failures from the subgrade upward. Instead of cosmetic top-dressing, we focus on high-density granular sub-base stabilization, polymer-modified bituminous mixes, and integrated cross-drainage that withstand Indian climate extremes, heavy monsoons, and thermal variations.",
      "From high-speed national highways and city arterial corridors to heavy industrial estate pavements and urban ring roads, every project is delivered with a singular objective: long-term structural durability and minimum lifecycle maintenance.",
    ],
    applications: [
      "Highway & Arterial Corridors",
      "PQC Rigid Concrete Pavements",
      "Dense Bituminous (DBM & BC) Roads",
      "Storm Water Integrated Drains",
    ],
    whyItFails: {
      title: "Why Road Construction Projects Fail — And How to Avoid It",
      paragraphs: [
        "Most road failures in India occur due to inadequate subgrade preparation or poor compaction control. Laying bituminous wearing courses directly over poorly compacted or un-stabilized soil inevitably causes differential settlement, leading to longitudinal cracks and severe water entrapment.",
        "Another major factor is the absence of integrated drainage and improper material selection. When surface water cannot drain swiftly into culverts, it penetrates the asphalt layers, strips the bitumen-aggregate bond, and causes rapid structural potholes within weeks of heavy rainfall.",
        "JMV Engineering Infra addresses these critical root causes through rigorous California Bearing Ratio (CBR) soil testing, computerized sensor-paver laying, and laser-guided leveling. We ensure sub-bases and wearing courses achieve 98%+ modified Proctor density before commissioning.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Road Construction in India",
      paragraphs: [
        "Selecting the right civil contractor is crucial for long-lasting infrastructure. JMV provides dependable road and highway execution across Maharashtra and Gujarat, combining modern heavy machinery with deep compliance with MoRTH and IRC standards.",
        "With experience spanning high-traffic municipal corridors, industrial logistics estates, and state highway packages, our execution methodology is built around delivering pavements that perform reliably under intense real-world traffic.",
        "Our goal is not just to pave surfaces, but to protect public capital by engineering roads that resist water ingress, eliminate recurring patch repairs, and provide smooth transit for decades.",
      ],
      badges: [
        "ISO 9001:2015 Certified",
        "15+ Years Track Record",
        "IRC & MoRTH Compliant",
        "In-House Heavy Fleet",
      ],
    },
    solutionsHeadline: "Road Infrastructure That Withstands Extreme Axle Loads, Water Ingress, and Subgrade Settlement",
    solutionsSubtext: "In many road projects, surface potholes are merely a symptom. The real failure lies deeper — uncompacted subgrade, trapped moisture, or poor asphalt grading. JMV provides specialized road solutions engineered to solve these root challenges.",
    solutions: [
      {
        title: "Dense Bituminous Macadam (DBM) & Concrete Pavements",
        description: "Sensor-paver laid bituminous concrete with polymer-modified binders designed to resist high temperature rutting and heavy axle loads.",
        image: roadImage,
      },
      {
        title: "Subgrade Stabilization & Granular Sub-base (GSB)",
        description: "Mechanical soil stabilization, lime/cement stabilization, and moisture-controlled heavy compaction achieving optimal CBR values.",
        image: pwdImage,
      },
      {
        title: "Precast Box Culvert & Cross-Drainage Integration",
        description: "Engineered roadside storm drains, culvert crossings, and anti-scour aprons that evacuate peak monsoon runoff immediately.",
        image: drainageImage,
      },
    ],
    collageImages: [roadImage, pwdImage, mmrdaImage, drainageImage],
    quickSpecs: {
      primaryDelivery: "EPC / Item-Rate Turnkey",
      executionAuthorities: "PWD / MoRTH / BMC / AMC",
      qualityStandard: "IRC:37 & MoRTH Compliant",
      turnaround: "Fast-Track Night Blocks",
    },
    scopeItems: [
      { title: "Sub-base & Earthwork Stabilization", description: "Laser-graded compaction & granular sub-base.", metric: "CBR > 10%" },
      { title: "Bituminous & Concrete Overlay", description: "Dense Bituminous Macadam & PQC wearing courses.", metric: "MoRTH 5th Rev" },
    ],
  },

  // 2. Airport EPC
  {
    id: "airport-epc",
    slug: "airport-epc",
    title: "Airport EPC",
    shortTitle: "Airport EPC",
    eyebrow: "AVIATION // AIRSIDE & TERMINAL WORKS",
    category: "Construction & Buildings",
    shortDescription: "Turnkey aviation civil works, apron bays, taxiway extensions, and terminal building utilities.",
    summary: "Delivering high-precision airside civil works, taxiway expansions, and terminal support structures within high-security aerodrome operating environments.",
    heroImage: airportImage,
    aboutTitle: "Airport Civil Infrastructure & Airside EPC in India",
    aboutStory: [
      "Airport airside and terminal civil works demand millimeter precision, zero foreign object debris (FOD) tolerance, and strict compliance with international aviation safety criteria. In active aerodromes, any pavement defect or schedule delay can ground commercial flight operations.",
      "The engineering challenge is executing heavy structural concrete and utility duct banks within tight 4-hour night NOTAM (Notice to Airmen) windows while adhering to rigorous security protocols and zero-vibration constraints near sensitive navigation radars.",
      "At JMV Engineering Infra, our aviation civil services are structured for live aerodrome environments. We deploy high-early-strength concrete mixes, laser screed pavers, and disciplined FOD-clearing sweepers that return active taxiways to operational readiness before morning runway reopenings.",
      "From aircraft parking aprons and rapid-exit taxiway fillets to terminal drainage channels and GSE maintenance yards, our aviation packages guarantee structural longevity and flawless compliance with DGCA and ICAO standards.",
    ],
    applications: [
      "Aircraft Parking Aprons (PQC M40)",
      "Taxiway Links & Fillet Extensions",
      "Airfield Ground Lighting (AGL) Ducts",
      "Terminal Support GSE Facilities",
    ],
    whyItFails: {
      title: "Why Airside Infrastructure Projects Fail — And How to Avoid It",
      paragraphs: [
        "Airside pavements fail prematurely when concrete mix designs fail to account for high localized wheel loads from aircraft landing gear, or when joint cutting is delayed, causing uncontrolled sub-surface shrinkage cracks.",
        "Another critical failure point is poor interface management between civil trenching and sensitive underground Airfield Ground Lighting (AGL) conduits, resulting in water seepage into high-voltage primary series circuits.",
        "JMV prevents these risks by utilizing automated slipform concrete pavers, continuous laser level verification, elastomeric polysulphide joint sealants, and IP68-sealed concrete duct chambers tested under simulated hydrostatic heads.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Airport EPC in India",
      paragraphs: [
        "Airport execution demands contractors with proven security credentials and absolute schedule discipline. JMV's engineering teams possess extensive airside protocol experience, operating seamlessly alongside aerodrome operations.",
        "We maintain specialized mechanized machinery capable of executing complete pavement sections, curing, joint sawing, and FOD clearance within designated curfew windows.",
        "Our track record ensures zero-incident execution, strict adherence to ICAO Annex 14 criteria, and prompt DGCA safety certification.",
      ],
      badges: [
        "BCAS Badged Supervisory Teams",
        "ICAO Annex 14 Compliant",
        "NOTAM Window Precision",
        "High-Early-Strength PQC",
      ],
    },
    solutionsHeadline: "Aviation Infrastructure Engineered for Extreme Wheel Loads and Zero-Downtime Operations",
    solutionsSubtext: "Airfield pavements cannot afford failures. JMV delivers specialized concrete engineering, certified joint systems, and rapid airside execution designed to sustain commercial aircraft traffic.",
    solutions: [
      {
        title: "Pavement Quality Concrete (PQC) Apron Bays",
        description: "Heavy-duty M40/M45 PQC slabs engineered for high Pavement Classification Numbers (PCN), with dowel bar inserters and joint sealants.",
        image: airportImage,
      },
      {
        title: "Airfield Ground Lighting (AGL) Encasement",
        description: "Subterranean concrete encasement for primary series circuits, cable handholes, and transformer housings protected from jet blast.",
        image: airportImage,
      },
      {
        title: "Terminal GSE Maintenance & Storage Yards",
        description: "High-wear industrial concrete aprons equipped with fuel separator sumps and perimeter storm water retention drains.",
        image: cargoImage,
      },
    ],
    collageImages: [airportImage, cargoImage, industrialImage, roadImage],
    quickSpecs: {
      primaryDelivery: "Aviation EPC / Subcontract",
      executionAuthorities: "AAI / BCAS / Private Operators",
      qualityStandard: "ICAO Annex 14 & DGCA Guidelines",
      turnaround: "Strict NOTAM Curfew Windows",
    },
    scopeItems: [
      { title: "Aircraft Parking Bays", description: "PQC M40/M45 designed for high axle loads.", metric: "PCN > 70" },
      { title: "AGL Cable Ducts", description: "Underground encased duct banks and manholes.", metric: "IP68 Sealed" },
    ],
  },

  // 3. Railway Projects & FOBs
  {
    id: "railway-projects",
    slug: "railway-projects",
    title: "Railway Infrastructure",
    shortTitle: "Railway Infrastructure",
    eyebrow: "TRANSIT // CORRIDORS & EARTHWORKS",
    category: "Construction & Buildings",
    shortDescription: "Track formation, embankment earthworks, station circulating areas, and heavy rail substructure works.",
    summary: "Dedicated railway civil works partner for zonal railways and dedicated freight corridors, executing earthworks, bridge substructures, and track formations.",
    heroImage: railwayImage,
    aboutTitle: "Railway Civil Infrastructure & Corridor Works in India",
    aboutStory: [
      "Railway corridor works in India require robust geotechnical engineering to support 25T to 32.5T heavy axle loads under continuous express and freight traffic. Unstable track formations cause severe speed restrictions, rail gauge distortion, and continuous ballast loss.",
      "Working within live rail corridors presents hazardous conditions: 25kV overhead electrical traction (OHE) cables, narrow clearances between operating tracks, and strictly enforced 2 to 3 hour railway traffic and power mega-blocks.",
      "JMV Engineering Infra specializes in railway substructure and formation engineering. We construct mechanical blanketing layers, high-density track embankments, retaining walls, and station circulating facilities that strictly comply with RDSO GE-0014 specifications.",
      "Our disciplined site crews operate with certified railway safety lookouts, modern earthmoving equipment, and precast modular culverts, enabling rapid installation without disrupting essential commuter and freight timetables.",
    ],
    applications: [
      "Track Formation & Blanketing (RDSO)",
      "Minor Bridges & RCC Box Jacking",
      "Station Platform Extensions & Coping",
      "Slope Protection & Retaining Walls",
    ],
    whyItFails: {
      title: "Why Railway Earthworks & Formations Fail — And How to Avoid It",
      paragraphs: [
        "Railway formation failures primarily stem from inadequate soil blanket layers over poor subgrade soils. Swelling expansive clays (like black cotton soil) lose shear strength when wet, pumping mud upward into the ballast cushion and causing severe track dip.",
        "Another major cause of trackside failure is insufficient cross-drainage and non-functional side drains, allowing storm water to pool along the track embankment toe, eroding the embankment slope.",
        "JMV overcomes these hazards by placing precision-graded granular blanketing over non-woven geotextile separation membranes, backed by continuous concrete trapezoidal side drains that discharge water far from track formations.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Railway Projects in India",
      paragraphs: [
        "Navigating Indian Railways projects demands seasoned teams with a deep understanding of Divisional Railway Manager (DRM) approvals, track possession windows, and OHE safety protocols.",
        "JMV deploys experienced railway civil engineers and heavy machinery operators trained specifically for trackside environments, ensuring zero ballast fouling and total safety compliance.",
        "From Dedicated Freight Corridor connections to suburban station enhancements, our solutions guarantee structural stability and rapid engineering handover.",
      ],
      badges: [
        "RDSO GE-0014 Compliant",
        "Trained Rail Safety Marshals",
        "Mega-Block Precision",
        "IRS Bridge Code Certified",
      ],
    },
    solutionsHeadline: "Track Formations and Transit Substructures Built for Heavy 25T Axle Loads",
    solutionsSubtext: "Rail corridors demand zero-settlement foundations. JMV provides engineered blanketing, track drainage, and structural earthworks designed for continuous high-speed transit.",
    solutions: [
      {
        title: "Mechanized Track Blanketing & Geotextile Layering",
        description: "Strictly graded crushed stone blanketing over high-tensile geotextiles to eliminate mud-pumping and track settlement.",
        image: railwayImage,
      },
      {
        title: "RCC Box Culverts & Push-Through Jacking",
        description: "Monolithic and precast box culverts pushed through embankments during scheduled rail blocks without cutting active tracks.",
        image: drainageImage,
      },
      {
        title: "Platform Surfacing & Passenger Circulating Areas",
        description: "High-level platform height raising, tactile paving, heavy anti-skid granite, and passenger shelter foundation columns.",
        image: platformImage,
      },
    ],
    collageImages: [railwayImage, platformImage, drainageImage, roadImage],
    quickSpecs: {
      primaryDelivery: "Zonal Rail Subcontract / EPC",
      executionAuthorities: "Indian Railways / DFCCIL / MRVC",
      qualityStandard: "RDSO GE-0014 & IRS Concrete Code",
      turnaround: "Traffic Block Precision",
    },
    scopeItems: [
      { title: "Track Formation Blanketing", description: "Mechanized earthwork compaction to RDSO standards.", metric: "GE-0014" },
      { title: "Minor Rail Bridges", description: "Cast-in-situ RCC abutments and pier caps.", metric: "IRS Bridge Code" },
    ],
  },

  // 4. Platforms & Foot Over Bridges (FOBs)
  {
    id: "platforms-fobs",
    slug: "platforms-fobs",
    title: "Platforms & FOBs",
    shortTitle: "Platforms & FOBs",
    eyebrow: "TRANSIT // STEEL & RCC BRIDGES",
    category: "Infra & Solutions",
    shortDescription: "Composite steel girder FOBs, high-level platform extensions, skywalks, and passenger circulation hubs.",
    summary: "Specialized in structural steel fabrication, crane girder erection across live railway tracks, and heavy-duty passenger platform construction.",
    heroImage: platformImage,
    aboutTitle: "Foot Over Bridges (FOBs) & Platform Engineering in India",
    aboutStory: [
      "Foot Over Bridges and skywalks across high-density commuter rail lines represent critical urban safety infrastructure. With thousands of passengers crossing every rush hour, these elevated structures must sustain heavy dynamic pedestrian loads and lateral wind shears.",
      "The paramount construction challenge is erecting heavy structural steel plate girders directly above live 25,000-volt railway traction lines. Girder placement must be completed flawlessly within tightly coordinated midnight mega-blocks when rail power is shut off.",
      "JMV Engineering Infra delivers end-to-end FOB and platform infrastructure. We manage foundation piling on crowded platforms, fabricate certified steel trusses in controlled workshop environments, and deploy 250-ton heavy telescopic cranes for rapid night-block girder launching.",
      "From commuter stairways and ADA-compliant ramp enclosures to escalator structural shafts and weather-proof polycarbonate roofing, we create safe, high-capacity pedestrian corridors that streamline transit connectivity.",
    ],
    applications: [
      "Composite Steel Girder FOBs",
      "Urban Skywalk Transit Bridges",
      "High-Level Platform Extensions",
      "Elevator & Escalator Structural Shafts",
    ],
    whyItFails: {
      title: "Why Pedestrian Bridge Projects Fail — And How to Avoid It",
      paragraphs: [
        "FOB projects frequently fail due to substandard welding quality and uncertified steel fabrication, leading to weld fatigue fractures and rapid atmospheric corrosion in humid coastal rail corridors.",
        "Another common pitfall is miscalculated crane lift planning during midnight rail blocks. Insufficient outrigger ground bearing capacity or unexpected girder deflection can abort launches, causing severe rail delays and penalty costs.",
        "JMV prevents these failures through 100% Non-Destructive Testing (NDT) including ultrasonic weld inspection, multi-coat zinc-epoxy polyurethane coatings, and computer-modeled tandem crane lift simulation certified by structural engineers.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for FOB & Platform Projects in India",
      paragraphs: [
        "Erecting steel across operating rail lines requires exceptional precision and flawless coordination with railway safety inspectors. JMV has an unblemished record of safe, on-time girder launches.",
        "Our in-house structural fabrication supervision ensures all bridge components adhere strictly to IRS B1 welded steel specifications and Commissioner of Railway Safety (CRS) guidelines.",
        "We prioritize commuter ergonomics: slip-resistant stair treads, wide landings that eliminate human stampedes, and robust overhead canopies built to withstand monsoon gales.",
      ],
      badges: [
        "IRS B1 Welded Fabrication",
        "250T Heavy Crane Lift Certified",
        "CRS Safety Approved Detailing",
        "Corrosion-Resistant Coatings",
      ],
    },
    solutionsHeadline: "Structural Steel Bridges and Station Platforms Engineered for High Commuter Densities",
    solutionsSubtext: "Pedestrian infrastructure must balance high load capacity with rapid, safe night-time erection. JMV delivers turnkey FOB solutions from foundation piling to final bridge commissioning.",
    solutions: [
      {
        title: "Certified Structural Steel Girder Fabrication & Launch",
        description: "Plate girders and bowstring arches fabricated to RDSO B1 specs, launched via high-capacity mobile cranes during planned night blocks.",
        image: platformImage,
      },
      {
        title: "Station Platform Extensions & Surface Modernization",
        description: "Precast platform coping, anti-skid heavy granite, safety tactile paving, and structural columns for commuter shelters.",
        image: railwayImage,
      },
      {
        title: "Urban Skywalks & Commuter Feeder Bridges",
        description: "Multi-span elevated skywalks connecting suburban railway platforms to municipal metro lines and bus terminals.",
        image: platformImage,
      },
    ],
    collageImages: [platformImage, railwayImage, mmrdaImage, roadImage],
    quickSpecs: {
      primaryDelivery: "Turnkey Structural EPC",
      executionAuthorities: "MRVC / Central & Western Railway",
      qualityStandard: "IRS & RDSO B1 Welded Codes",
      turnaround: "Night Mega-Block Erection",
    },
    scopeItems: [
      { title: "Steel Girder Launching", description: "Heavy plate girders erected via 250T mobile cranes.", metric: "RDSO B1 Welded" },
      { title: "Platform Concreting", description: "High-level platform extensions with tactile tiles.", metric: "Universal Access" },
    ],
  },

  // 5. Industrial Construction
  {
    id: "industrial-construction",
    slug: "industrial-construction",
    title: "Industrial Construction",
    shortTitle: "Industrial Construction",
    eyebrow: "MANUFACTURING // WAREHOUSES & PLANTS",
    category: "Construction & Buildings",
    shortDescription: "Industrial plants, factory buildings and supporting civil infrastructure.",
    summary: "End-to-end industrial construction delivering robust PEB sheds, vibration-damped machine foundations, and high-load vacuum dewatered floors.",
    heroImage: industrialImage,
    aboutTitle: "Industrial Plants & Factory Civil Infrastructure in India",
    aboutStory: [
      "Industrial manufacturing plants and warehousing logistics parks operate under punishing conditions: dynamic vibrations from high-tonnage stamping presses, high-frequency forklift wheel traffic, chemical exposure, and intense floor loads.",
      "The key challenge is engineering high-tolerance industrial floors and heavy foundation pedestals with zero settlement. Even minor millimeter floor unevenness causes forklift mast sway, warehouse operational bottlenecks, and accelerated machinery wear.",
      "At JMV Engineering Infra, our industrial civil works are engineered around operational efficiency. We integrate pre-engineered steel buildings (PEB) with vibration-damped machine foundation blocks, laser screed FM2 industrial flooring, and heavy-duty utility trenches.",
      "Whether delivering new manufacturing facilities in MIDC and GIDC industrial corridors or expanding active processing plants, our turnkey civil solutions are built to maximize factory uptime and structural longevity.",
    ],
    applications: [
      "Pre-Engineered Building (PEB) Civils",
      "Laser Screed & FM2 Industrial Floors",
      "Heavy Machine Vibration Foundations",
      "Effluent & Utility Trench Networks",
    ],
    whyItFails: {
      title: "Why Industrial Flooring & Factory Foundations Fail — And How to Avoid It",
      paragraphs: [
        "Industrial concrete floors frequently fail due to improper sub-base preparation, inadequate joint spacing, or lack of surface hardeners, resulting in curling joints, dusting, and spalling under steel wheel traffic.",
        "Another critical failure occurs in machine foundation blocks where dynamic resonance frequencies are not calculated, transmitting heavy machine vibrations into surrounding building columns and causing structural fatigue.",
        "JMV eliminates these problems by utilizing laser screed concrete spreading, dry-shake non-metallic surface hardeners, and elastomeric vibration damping pads beneath heavy dynamic machinery foundations.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Industrial Construction in India",
      paragraphs: [
        "Industrial clients require rapid project turnover without compromising structural precision. JMV combines automated floor finishing equipment with experienced structural engineers.",
        "We coordinate closely with PEB fabricators and machine import vendors to ensure 100% anchor bolt template alignment and smooth utility trench routing.",
        "Our proven track record across industrial estates in Mumbai, Thane, Pune, and Ahmedabad ensures seamless statutory compliance and dependable factory commissioning.",
      ],
      badges: [
        "Laser Screed FM2 Floors",
        "10T/m² Load Bearing Slabs",
        "IS:456 & IS:800 Compliant",
        "MIDC & GIDC Experienced",
      ],
    },
    solutionsHeadline: "Factory Civils and High-Load Floors Built for Relentless Manufacturing Operations",
    solutionsSubtext: "Industrial structures must withstand extreme point loads, chemical spills, and non-stop operational traffic. JMV delivers specialized civil engineering tailored to modern manufacturing.",
    solutions: [
      {
        title: "High-Tolerance Laser Screed & VDF Floors",
        description: "Steel-fiber reinforced concrete slabs finished with power trowels and quartz surface hardeners meeting FM2 flatness standards.",
        image: industrialImage,
      },
      {
        title: "Heavy Equipment Isolated Machine Foundations",
        description: "Mass concrete foundation blocks decoupled with elastomeric cork pads to isolate dynamic stamping and press vibrations.",
        image: industrialImage,
      },
      {
        title: "Pre-Engineered Steel Shed Pedestal Packages",
        description: "Anchor bolt templates set with laser verification, perimeter drainage, and automated dock leveler pit civils.",
        image: cargoImage,
      },
    ],
    collageImages: [industrialImage, cargoImage, turnkeyImage, roadImage],
    quickSpecs: {
      primaryDelivery: "EPC Turnkey Industrial",
      executionAuthorities: "MIDC / GIDC / Industrial Authorities",
      qualityStandard: "IS:456 & TR34 FM2 Codes",
      turnaround: "Pre-Engineered Speed",
    },
    scopeItems: [
      { title: "Laser Screed Flooring", description: "High-flatness industrial slabs with surface hardeners.", metric: "FM2 High Tolerance" },
      { title: "Machine Foundations", description: "Vibration-damped mass concrete blocks.", metric: "Dynamic Isolated" },
    ],
  },

  // 6. School & Institutional Projects
  {
    id: "school-projects",
    slug: "school-projects",
    title: "School & Institutional",
    shortTitle: "School & Institutional",
    eyebrow: "INSTITUTIONAL // EDUCATION & PUBLIC SPACES",
    category: "Construction & Buildings",
    shortDescription: "Multi-story academic blocks, campus auditoriums, sports infrastructure, and child-safe institutional civil packages.",
    summary: "Creating enduring educational environments with disciplined architectural finishes, robust safety fire infrastructure, and acoustically optimized learning spaces.",
    heroImage: luxuryOfficeImage,
    aboutTitle: "School & Educational Campus Infrastructure in India",
    aboutStory: [
      "Educational institutions require specialized infrastructure that balances flexible, open learning environments with rigorous child safety, barrier-free access, and fire evacuation standards.",
      "The primary execution challenge is completing major structural and civil refurbishment within short 60-day summer vacation windows to ensure zero disruption to academic calendars and student safety.",
      "JMV Engineering Infra builds turnkey educational infrastructure: earthquake-resistant RCC academic blocks, acoustic auditoriums, sports arenas, and hygienic utility systems that meet National Building Code standards.",
      "Our institutional civil packages prioritize natural light, ventilation, non-toxic finishes, and durable materials that withstand high-density student movement year after year.",
    ],
    applications: [
      "Academic Blocks & Classrooms",
      "Acoustic Auditoriums & Sports Halls",
      "Fire Egress & Accessibility Ramps",
      "Campus Drainage & Water Treatment",
    ],
    whyItFails: {
      title: "Why Institutional Building Projects Fail — And How to Avoid It",
      paragraphs: [
        "School construction projects often suffer from schedule overruns that spill into the academic session, creating hazardous dust and noise conditions for returning students.",
        "Another critical failure is cutting corners on acoustic isolation and fire safety compartmentalization, resulting in loud echo-filled classrooms and non-compliant evacuation stairways.",
        "JMV avoids these failures through pre-planned vacation sprint schedules, pre-cast modular partitions, ductile seismic detailing (IS:13920), and strict NBC fire code compliance.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for School Projects in India",
      paragraphs: [
        "Trust councils and educational institutions choose JMV for our reliable delivery timelines and meticulous attention to student safety standards.",
        "We coordinate all civil, MEP, and safety trades under single-point supervision, ensuring transparent billing and strict budget adherence.",
        "Our educational campus solutions create inspiring, safe, and long-lasting environments for the next generation.",
      ],
      badges: [
        "NBC 2016 Compliant",
        "IS:13920 Ductile Detailing",
        "Vacation Sprint Mastery",
        "Child-Safe Architecture",
      ],
    },
    solutionsHeadline: "Educational Campuses Engineered for Student Safety, Acoustics, and Durability",
    solutionsSubtext: "Institutional buildings require safety-centric civil architecture. JMV delivers academic blocks and campus infrastructure built to inspire learning.",
    solutions: [
      {
        title: "Multi-Story Academic Blocks & Laboratories",
        description: "Ductile reinforced concrete frames with AAC block masonry, high thermal insulation, and acid-resistant laboratory benches.",
        image: luxuryOfficeImage,
      },
      {
        title: "Campus Auditoriums & Sports Infrastructure",
        description: "Clear-span structural steel roof trusses, acoustic wall paneling, and heavy-duty multi-purpose sports surfaces.",
        image: turnkeyImage,
      },
      {
        title: "Barrier-Free Ramps & Fire Safety Civils",
        description: "Pressurized fire escape towers, textured non-skid ramp corridors, and wide anti-panic exit doors.",
        image: rccImage,
      },
    ],
    collageImages: [luxuryOfficeImage, turnkeyImage, rccImage, roadImage],
    quickSpecs: {
      primaryDelivery: "Turnkey Institutional EPC",
      executionAuthorities: "State Edu Boards / Trust Councils",
      qualityStandard: "NBC 2016 Institutional Class B",
      turnaround: "Vacation-Window Phasing",
    },
    scopeItems: [
      { title: "Academic Blocks", description: "RCC framed multi-story blocks with acoustic insulation.", metric: "NBC 2016" },
      { title: "Fire Safety Systems", description: "Pressurized staircases and emergency exits.", metric: "Life Safety" },
    ],
  },

  // 7. Cargo & Logistics Hubs
  {
    id: "cargo-logistics",
    slug: "cargo-logistics",
    title: "Cargo & Logistics Hubs",
    shortTitle: "Cargo & Logistics Hubs",
    eyebrow: "LOGISTICS // FREIGHT & WAREHOUSING",
    category: "Construction & Buildings",
    shortDescription: "High-throughput logistics parks, container freight stations, heavy container yards, and automated dock terminals.",
    summary: "Specialist in high-load industrial pavements, high-bay warehouse superstructures, and container stacking aprons for national logistics operators.",
    heroImage: cargoImage,
    aboutTitle: "Cargo Terminals & Container Yards in India",
    aboutStory: [
      "Modern freight hubs, container freight stations (CFS), and inland container depots (ICD) operate under colossal dynamic loading from 100-ton loaded reach stackers, container corner castings, and heavy trailer fleets.",
      "The fundamental civil challenge is preventing pavement punch-through and differential settlement under multi-tier stacked container blocks. Conventional asphalt pavements deform rapidly under intense static point loads.",
      "JMV Engineering Infra builds high-tonnage freight infrastructure: 80mm/100mm M50 interlocking concrete block pavements (ICBP), heavy PQC aprons, and automated loading dock civil infrastructure.",
      "We design comprehensive internal circulation road networks, weighbridge foundation pits, and rapid storm water disposal channels that keep freight logistics flowing around the clock.",
    ],
    applications: [
      "Heavy Container Stacking Yards",
      "Automated Hydraulic Dock Pits",
      "High-Bay Clear-Span Warehouses",
      "Dynamic Weighbridge Civils",
    ],
    whyItFails: {
      title: "Why Logistics Yards & Freight Pavements Fail — And How to Avoid It",
      paragraphs: [
        "Container yards frequently fail due to localized shear failure where container corner posts exert over 25 tons of concentrated load on tiny surface contact areas, causing deep depression pockets.",
        "Inadequate sub-base drainage causes water to accumulate beneath heavy paver blocks, pumping the bedding sand out through joints and creating wavy, un-drivable surfaces.",
        "JMV prevents these failures through engineered cement-stabilized sub-bases, geogrid interlocks, high-strength M50 paver blocks with polymer joint sands, and laser-graded perimeter drain networks.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Cargo & Logistics Hubs in India",
      paragraphs: [
        "Logistics operators demand durable yards that handle massive throughput with zero pavement rutting. JMV brings proven specialized experience in heavy yard paving across port and highway hubs.",
        "Our specialized fleet of mechanized block-laying machinery and heavy vibratory rollers ensures rapid yard commissioning to meet aggressive freight targets.",
        "We guarantee surfaces that withstand heavy reach stacker turning friction and continuous trailer traffic.",
      ],
      badges: [
        "M50 High-Strength Pavers",
        "100T Reach Stacker Ready",
        "IRC:SP:63 Heavy Yard Spec",
        "Automated Dock Leveling",
      ],
    },
    solutionsHeadline: "Freight Infrastructure Built to Endure Massive Container Loads and Non-Stop Traffic",
    solutionsSubtext: "Logistics yards require extreme load resilience. JMV delivers specialized container stacking aprons and automated warehousing civils designed for continuous throughput.",
    solutions: [
      {
        title: "Interlocking Concrete Block Pavement (M50 ICBP)",
        description: "Heavy 80mm/100mm high-strength paver blocks laid on stabilized granular sub-bases to distribute massive container corner loads.",
        image: cargoImage,
      },
      {
        title: "Automated Hydraulic Dock Leveler Pits",
        description: "Precision-cast reinforced concrete dock pits equipped with bumper anchors and weather seals for rapid loading and unloading.",
        image: industrialImage,
      },
      {
        title: "Heavy-Duty Dynamic Weigh-in-Motion Pits",
        description: "High-rigidity concrete foundation pits for electronic weighbridges that resist vehicle impact and braking forces.",
        image: turnkeyImage,
      },
    ],
    collageImages: [cargoImage, industrialImage, turnkeyImage, roadImage],
    quickSpecs: {
      primaryDelivery: "EPC Turnkey Logistics",
      executionAuthorities: "Port Trusts / Logistics Authorities",
      qualityStandard: "IRC:SP:63 & Heavy Pavement Specs",
      turnaround: "High-Throughput Focus",
    },
    scopeItems: [
      { title: "Container Stacking Yards", description: "M50 grade interlocking block paving.", metric: "100-Ton Axle Load" },
      { title: "Loading Dock Pits", description: "Recessed pits for hydraulic dock levelers.", metric: "Hydraulic Ready" },
    ],
  },

  // 8. BMC Municipal Infrastructure
  {
    id: "bmc-projects",
    slug: "bmc-projects",
    title: "BMC Municipal Works",
    shortTitle: "BMC Municipal Works",
    eyebrow: "MUNICIPAL // MUMBAI URBAN WORKS",
    category: "Construction & Buildings",
    shortDescription: "Dense urban utility corridors, road resurfacing, micro-tunneling access shafts, and public works for BMC.",
    summary: "Proven municipal contractor delivering vital civic infrastructure inside the complex, hyper-dense urban fabric of Mumbai with minimal disruption.",
    heroImage: bmcImage,
    aboutTitle: "BMC Municipal Works & Urban Infrastructure in Mumbai",
    aboutStory: [
      "Operating inside Mumbai requires navigating hyper-dense vehicular traffic, century-old subterranean utilities, high monsoon rainfall, and strict municipal deadlines. Construction in this dense urban fabric leaves zero room for error.",
      "The central challenge is completing deep excavation and concrete road laying without causing catastrophic traffic gridlocks or severing high-voltage power and gas lines buried beneath street surfaces.",
      "JMV Engineering Infra has decades of trusted working familiarity with BMC Ward offices and Central Engineering departments. We deploy silent hydraulic breakers, ground-penetrating radar utility scanners, and nighttime rapid-setting concrete pours.",
      "From M40 city street concreting and major nullah widening to micro-tunneling access shafts and pedestrian realm improvements, we deliver civic infrastructure that keeps Mumbai moving.",
    ],
    applications: [
      "City Road Concreting (M40 CC)",
      "Storm Water Nullah Widening",
      "Micro-Tunneling Access Shafts",
      "Pedestrian Footpath Upgrades",
    ],
    whyItFails: {
      title: "Why Urban Municipal Projects Fail — And How to Avoid It",
      paragraphs: [
        "Municipal road and drain projects in Mumbai frequently fail due to blind excavation that strikes unmapped water or electrical utilities, halting work and flooding trenches.",
        "Another major cause of failure is using slow-curing concrete on narrow city lanes, tempting early traffic loading that shatters fresh slabs before design strength is attained.",
        "JMV prevents these problems using pre-excavation Ground Penetrating Radar (GPR) mapping, high-early-strength M40 concrete mixes that cure in 48 hours, and round-the-clock traffic marshaling.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for BMC Municipal Works in Mumbai",
      paragraphs: [
        "Working inside Mumbai demands contractors with intimate knowledge of ward boundaries, local permissions, and tidal nullah behaviors. JMV provides that proven local expertise.",
        "We maintain dedicated fleets of silent equipment and dewatering pumps ready for pre-monsoon storm emergencies.",
        "Our strict compliance with BMC Quality Control Vigiliance audits guarantees transparent billing and durable public infrastructure.",
      ],
      badges: [
        "BMC USR Specification Compliant",
        "Mumbai Ward Level Presence",
        "GPR Utility Mapping",
        "Monsoon Emergency Ready",
      ],
    },
    solutionsHeadline: "Civic Infrastructure Built for the World's Densest Urban Environment",
    solutionsSubtext: "Mumbai's infrastructure requires silent night execution, rapid curing concrete, and flood-proof drainage. JMV delivers dependable municipal engineering.",
    solutions: [
      {
        title: "M40 Rigid Concrete Road Conversion",
        description: "Replacing failing asphalt streets with durable reinforced concrete slabs integrated with utility chambers and paver footpaths.",
        image: roadImage,
      },
      {
        title: "Major Nullah Training & Widening",
        description: "Deep reinforced concrete retaining walls and anti-scour bed paving to expand storm water discharge capacity before monsoon arrival.",
        image: drainageImage,
      },
      {
        title: "Trenchless Micro-Tunneling Shafts",
        description: "Circular reinforced concrete launch and reception pits for underground sewer and water pipe jacking under major junctions.",
        image: bmcImage,
      },
    ],
    collageImages: [bmcImage, drainageImage, roadImage, rccImage],
    quickSpecs: {
      primaryDelivery: "Municipal Item-Rate EPC",
      executionAuthorities: "Brihanmumbai Municipal Corporation",
      qualityStandard: "BMC Engineering Department Specs",
      turnaround: "Monsoon Deadline Priority",
    },
    scopeItems: [
      { title: "Road Concreting", description: "M40 concrete with utility chambers.", metric: "BMC USR Spec" },
      { title: "Storm Water Drains", description: "Nullah channelization and retaining walls.", metric: "Tide-Resistant" },
    ],
  },

  // 9. AMC Municipal Infrastructure
  {
    id: "amc-projects",
    slug: "amc-projects",
    title: "AMC Municipal Works",
    shortTitle: "AMC Municipal Works",
    eyebrow: "MUNICIPAL // AHMEDABAD URBAN WORKS",
    category: "Construction & Buildings",
    shortDescription: "Smart city civil packages, road corridor improvements, drainage pumping stations, and AMC civic contracts.",
    summary: "Reliable engineering partner for Ahmedabad Municipal Corporation, executing urban arterial roads, civic utility networks, and municipal maintenance.",
    heroImage: amcImage,
    aboutTitle: "AMC Municipal Works & Civic Infrastructure in Ahmedabad",
    aboutStory: [
      "Ahmedabad's rapid growth as Gujarat's commercial powerhouse requires modern, high-capacity urban infrastructure: wide arterial roads, organized utility networks, and flood-free drainage systems.",
      "The municipal challenge is executing large-scale civic works across growing urban zones while ensuring continuous water supply, smooth transit, and compliance with Smart Cities standards.",
      "JMV Engineering Infra operates a dedicated regional office in Naroda, Ahmedabad, providing rapid mobilization for AMC municipal contracts, road widening, pipeline networks, and civic utility stations.",
      "Our local engineering teams understand Ahmedabad's alluvial soil, seasonal weather patterns, and municipal regulations, delivering projects that stand up to intense civic usage.",
    ],
    applications: [
      "Urban Arterial & BRTS Corridors",
      "Stormwater Networks & Percolation",
      "Water Supply Pipeline Trenching",
      "Civic Buildings & Ward Offices",
    ],
    whyItFails: {
      title: "Why Municipal Infrastructure Projects Fail — And How to Avoid It",
      paragraphs: [
        "Civic road and drainage projects often fail due to poor trench backfilling after pipeline installation, causing sunken trenches and cracked asphalt when vehicles drive over them.",
        "Another failure mode is inadequate gradient profiling in storm water pipes, resulting in silt accumulation and chronic waterlogging during heavy monsoon cloudbursts.",
        "JMV prevents these failures through laser-guided pipe laying, vibratory trench compaction, and continuous hydraulic flow testing before road reinstatement.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for AMC Municipal Works in Ahmedabad",
      paragraphs: [
        "Our permanent presence in Ahmedabad allows us to deploy heavy excavators, compactors, and supervisory staff within hours of contract award.",
        "We work seamlessly with AMC zonal engineers to ensure timely inspections, public safety cordoning, and rapid road reopening.",
        "JMV's commitment to quality ensures durable civic infrastructure that serves Ahmedabad's growing population.",
      ],
      badges: [
        "AMC Standard Specs Compliant",
        "Local Ahmedabad Machinery Yard",
        "Laser Pipe Leveling",
        "Rapid Trench Backfilling",
      ],
    },
    solutionsHeadline: "Smart Civic Infrastructure Engineered for Ahmedabad's Dynamic Growth",
    solutionsSubtext: "From arterial road corridors to water transmission networks, JMV provides reliable municipal civil solutions backed by our local Ahmedabad machinery base.",
    solutions: [
      {
        title: "Arterial Road Modernization & Resurfacing",
        description: "Heavy asphalt and concrete paving with segregated utility ducts, curb stones, and pedestrian footpaths.",
        image: roadImage,
      },
      {
        title: "Stormwater Drainage & Percolation Well Systems",
        description: "Underground RCC drainage network connected to rainwater percolation wells to recharge ground aquifers and prevent flooding.",
        image: drainageImage,
      },
      {
        title: "Water Distribution Pipeline Infrastructure",
        description: "Trench excavation, DI/MS pipeline laying, valve chambers, and high-pressure hydrostatic testing.",
        image: amcImage,
      },
    ],
    collageImages: [amcImage, drainageImage, roadImage, pwdImage],
    quickSpecs: {
      primaryDelivery: "Municipal EPC / Item-Rate",
      executionAuthorities: "Ahmedabad Municipal Corporation",
      qualityStandard: "AMC & Gujarat PWD Codes",
      turnaround: "Rapid Corridor Delivery",
    },
    scopeItems: [
      { title: "Arterial Roads", description: "Rigid concrete and high-grade asphalt paving.", metric: "Smart Corridor" },
      { title: "Stormwater Drainage", description: "RCC pipe networks and percolation wells.", metric: "Zero Waterlogging" },
    ],
  },

  // 10. MMRDA Regional Infrastructure
  {
    id: "mmrd",
    slug: "mmrd",
    title: "MMRDA Regional Infrastructure",
    shortTitle: "MMRDA Regional Infrastructure",
    eyebrow: "REGIONAL // METRO & ARTERIAL CONNECTORS",
    category: "Construction & Buildings",
    shortDescription: "Elevated transit corridor civils, regional highway links, multi-modal interchanges, and utility diversions for MMRDA.",
    summary: "Supporting Mumbai Metropolitan Region Development Authority in building wide arterial connectors, metro alignment civils, and regional transit links.",
    heroImage: mmrdaImage,
    aboutTitle: "MMRDA Regional Infrastructure & Highway Connectors",
    aboutStory: [
      "The Mumbai Metropolitan Region (MMR) spans over 6,000 square kilometers, demanding major elevated transit corridors, bypass expressways, and multi-modal interchanges to connect satellite cities.",
      "The engineering challenge involves managing massive earthwork volumes, deep foundation piling in complex marine clay geology, and diverting vital cross-city municipal water and power mains.",
      "JMV Engineering Infra supports MMRDA regional infrastructure packages with heavy mechanized fleets, experienced geotechnical engineers, and seasoned traffic management planners.",
      "From Reinforced Earth (RE) approach walls for grade separators to major arterial bypasses, we deliver large-scale regional connectivity with strict milestone compliance.",
    ],
    applications: [
      "Regional Highway Connectors",
      "Reinforced Earth (RE) Flyover Walls",
      "Major Utility Trunk Diversions",
      "Multi-Modal Commuter Plazas",
    ],
    whyItFails: {
      title: "Why Regional Transit Projects Fail — And How to Avoid It",
      paragraphs: [
        "Regional infrastructure projects frequently face delays and structural failure due to unforeseen underground utility conflicts and foundation settlement in coastal mudflats.",
        "Another major risk is poor compaction behind high Reinforced Earth (RE) walls, causing panel bulging, misalignment, and potential wall collapse.",
        "JMV eliminates these hazards through deep borehole geotechnical profiling, rigorous backfill compaction testing behind RE panels, and laser-guided panel placement.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for MMRDA Projects in India",
      paragraphs: [
        "MMRDA projects require contractors capable of mobilizing massive equipment fleets and managing multi-agency clearances across municipal and state jurisdictions.",
        "JMV brings the equipment muscle, technical expertise, and regulatory fluency needed to execute complex regional infrastructure on schedule.",
        "Our work connects communities and accelerates economic growth across the greater Mumbai region.",
      ],
      badges: [
        "Heavy Rotary Piling Fleet",
        "Reinforced Earth (RE) Certified",
        "MoRTH 5th Rev Bridge Standards",
        "Multi-Agency Approvals Fluency",
      ],
    },
    solutionsHeadline: "High-Capacity Regional Arteries and Structural Transit Connections",
    solutionsSubtext: "Regional transit demands large-scale mobilization and zero-settlement foundations. JMV delivers high-capacity highway connectors and grade separators across the Mumbai region.",
    solutions: [
      {
        title: "Reinforced Earth (RE) Walls & Bridge Approaches",
        description: "Precast architectural concrete fascia panels with high-tenacity geosynthetic strips engineered for high flyover approaches.",
        image: mmrdaImage,
      },
      {
        title: "High-Speed Highway Bypass Corridors",
        description: "Multi-lane high-load asphalt and concrete corridors connecting suburban satellite hubs with grade-separated junctions.",
        image: roadImage,
      },
      {
        title: "Major Utility Trunk Diversion Civils",
        description: "Deep subterranean diversion of major water transmission pipelines and high-voltage electrical corridors.",
        image: platformImage,
      },
    ],
    collageImages: [mmrdaImage, roadImage, platformImage, pwdImage],
    quickSpecs: {
      primaryDelivery: "EPC Subcontract / Package",
      executionAuthorities: "MMRDA / MSRDC",
      qualityStandard: "MMRDA & MoRTH High-Spec Standards",
      turnaround: "Major Corridor Scale",
    },
    scopeItems: [
      { title: "Highway Connectors", description: "Multi-lane highway stretches and bypasses.", metric: "6-Lane Capacity" },
      { title: "RE Wall Systems", description: "Reinforced Earth retaining walls and approaches.", metric: "RE Wall Certified" },
    ],
  },

  // 11. Storm Water Drainage (SWD)
  {
    id: "swd-drainage",
    slug: "swd-drainage",
    title: "SWD & Drainage Networks",
    shortTitle: "SWD & Drainage Networks",
    eyebrow: "HYDRAULICS // URBAN FLOOD PREVENTION",
    category: "Infra & Solutions",
    shortDescription: "RCC box culverts, canal widening, tidal flood gates, retention ponds, and high-volume urban drainage systems.",
    summary: "Mitigating urban flooding through hydraulic canal widening, pre-cast and cast-in-situ RCC culverts, and high-capacity drainage arteries.",
    heroImage: drainageImage,
    aboutTitle: "Storm Water Drainage (SWD) & Flood Mitigation in India",
    aboutStory: [
      "In India's coastal and urban centers, intense monsoon deluges compounded by high tides routinely paralyze city life, submerge road networks, and flood residential basements.",
      "The engineering challenge is constructing deep reinforced concrete storm channels through waterlogged soil without collapsing adjoining roads or disrupting live subterranean sewer lines.",
      "JMV Engineering Infra builds high-capacity stormwater arteries: cast-in-situ and pre-cast RCC box culverts, canal widening retaining walls, tidal flood gates, and anti-scour retention channels.",
      "We design drainage systems around hydrological catchment data and hydrodynamic flow modeling, ensuring rapid gravity evacuation of torrential rainfall into coastal and river outlets.",
    ],
    applications: [
      "RCC Box Culvert Networks",
      "Major Canal & Nullah Training",
      "Tidal Flap Gates & Sluice Valves",
      "Roadside High-Flow Catch Basins",
    ],
    whyItFails: {
      title: "Why Storm Water Drainage Projects Fail — And How to Avoid It",
      paragraphs: [
        "Drainage projects fail when hydraulic cross-sections are undersized for peak cloudburst events, or when poor slope gradients cause silt and debris to settle, reducing flow capacity by half.",
        "Another major failure occurs at concrete construction joints where waterstop seals are missing or poorly installed, allowing groundwater seepage to undermine drain walls from the outside.",
        "JMV prevents these failures through hydrodynamic slope profiling, installation of heavy PVC and hydrophilic waterstops at every joint, and smooth cementitious internal linings that resist silt buildup.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Storm Water Drainage in India",
      paragraphs: [
        "Municipalities and infrastructure developers trust JMV for our capacity to execute deep dewatered excavations and monolithic concrete casting ahead of monsoon deadlines.",
        "We operate heavy sheet-piling rigs, wellpoint dewatering sets, and mobile concrete pumps that keep deep drain trenches dry during pouring.",
        "Our drainage solutions safeguard urban centers from flooding, protecting infrastructure and public safety.",
      ],
      badges: [
        "CPHEEO Hydraulic Design",
        "Hydrophilic Joint Waterstops",
        "Heavy Dewatering Fleets",
        "Anti-Scour Bed Concreting",
      ],
    },
    solutionsHeadline: "Hydraulic Drainage Infrastructure Engineered for Rapid Cloudburst Evacuation",
    solutionsSubtext: "Urban flooding requires engineered hydraulic capacity, not temporary pumping. JMV delivers permanent reinforced concrete drainage arteries designed to evacuate peak monsoon discharge.",
    solutions: [
      {
        title: "Monolithic & Precast RCC Box Culverts",
        description: "Engineered high-flow concrete box drains designed for peak storm runoff, resistant to earth pressure and traffic wheel loads.",
        image: drainageImage,
      },
      {
        title: "Canal Widening & Cantilever Retaining Walls",
        description: "Heavy reinforced concrete channelization walls preventing bank erosion and tripling flow velocity into discharge outlets.",
        image: drainageImage,
      },
      {
        title: "Automated Tidal Flap Gates & Sluice Structures",
        description: "Corrosion-resistant flap gates preventing high-tide sea water backflow while allowing stormwater gravity discharge during low tide.",
        image: bmcImage,
      },
    ],
    collageImages: [drainageImage, bmcImage, amcImage, roadImage],
    quickSpecs: {
      primaryDelivery: "Hydraulic Civil Package",
      executionAuthorities: "Municipal Corps / PWD / Irrigation",
      qualityStandard: "CPHEEO & IRC Hydraulic Design",
      turnaround: "Pre-Monsoon Flood Prep",
    },
    scopeItems: [
      { title: "Box Culvert Networks", description: "High-flow RCC drains designed for peak discharge.", metric: "Peak Flow Capacity" },
      { title: "Canal Retaining Walls", description: "Anti-scour bed and bank channelization.", metric: "Scour-Proof" },
    ],
  },

  // 12. Turnkey Solutions
  {
    id: "turnkey-solutions",
    slug: "turnkey-solutions",
    title: "Turnkey EPC Projects",
    shortTitle: "Turnkey EPC Projects",
    eyebrow: "INTEGRATED // SINGLE-POINT ACCOUNTABILITY",
    category: "Infra & Solutions",
    shortDescription: "Comprehensive EPC project delivery from architectural design coordination and procurement to construction and commissioning.",
    summary: "Single-point delivery model consolidating design, statutory approvals, supply chain, civil construction, and MEP handover under one contract.",
    heroImage: turnkeyImage,
    aboutTitle: "Turnkey EPC & Design-Build Execution in India",
    aboutStory: [
      "Fragmented contracting — where architectural designers, civil builders, and MEP subcontractors operate independently — inevitably causes finger-pointing, coordination clashes, schedule delays, and cost overruns.",
      "The primary challenge for project owners is managing multiple interfaces, reconciling design discrepancies on site, and bearing the financial risk of scope gaps between separate vendors.",
      "JMV's Turnkey Solutions model assumes total single-point accountability from project inception to final commissioning. We orchestrate architectural planning, statutory clearances, bulk procurement, and multi-disciplinary site execution.",
      "This consolidated design-build approach compresses project delivery schedules by up to 25%, ensures predictable budgets, and delivers fully functional, defect-free infrastructure ready for immediate occupancy.",
    ],
    applications: [
      "Single-Point Design-Build EPC",
      "Statutory Municipal Approvals",
      "Integrated Civil & MEP Packages",
      "Fast-Track Commissioning & Handover",
    ],
    whyItFails: {
      title: "Why Multi-Contractor Projects Fail — And How to Avoid It",
      paragraphs: [
        "Traditional multi-vendor projects fail when civil contractors cast structural slabs before MEP sleeves are coordinated, requiring destructive hacking of structural columns and beams later.",
        "Another major pitfall is scope ambiguity between trade contracts, leaving critical items like joint sealants or drainage connections unowned until water leaks appear.",
        "JMV eliminates these failures through integrated 3D BIM coordination, direct supply chain procurement of certified materials, and unified QA/QC governance over every on-site trade.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Turnkey Solutions in India",
      paragraphs: [
        "Clients choose JMV's turnkey delivery to eliminate coordination headaches and secure financial predictability through transparent lump-sum contracts.",
        "Our experienced project directors oversee all engineering disciplines, ensuring design fidelity, structural safety, and fast statutory sign-offs.",
        "We deliver complete infrastructure solutions that allow clients to focus on their core business while we handle the build.",
      ],
      badges: [
        "Single-Point Responsibility",
        "Cost & Schedule Predictability",
        "Integrated QA/QC Governance",
        "Turnkey Statutory Clearances",
      ],
    },
    solutionsHeadline: "Turnkey Project Delivery with Guaranteed Cost, Schedule, and Quality Certainty",
    solutionsSubtext: "Eliminate vendor clashes and scope gaps. JMV integrates architectural design, structural engineering, procurement, and construction under a single accountable contract.",
    solutions: [
      {
        title: "Integrated Design-Build EPC Contracts",
        description: "Unified delivery from conceptual architectural design and structural modeling through to final building commissioning and occupancy certificate.",
        image: turnkeyImage,
      },
      {
        title: "Value Engineering & Material Sourcing",
        description: "Optimizing structural steel and concrete quantities while securing direct mill procurement to protect clients from price escalation.",
        image: industrialImage,
      },
      {
        title: "Multi-Disciplinary Testing & Commissioning",
        description: "Comprehensive testing of electrical substations, HVAC, fire systems, and plumbing before formal keys-in-hand client handover.",
        image: turnkeyImage,
      },
    ],
    collageImages: [turnkeyImage, industrialImage, luxuryOfficeImage, roadImage],
    quickSpecs: {
      primaryDelivery: "Lump-Sum Turnkey / EPC",
      executionAuthorities: "Public & Private Infrastructure Owners",
      qualityStandard: "Unified QA/QC Project Governance",
      turnaround: "Fast-Track Single Authority",
    },
    scopeItems: [
      { title: "Design-Build Integration", description: "BIM 3D modeling and clash detection.", metric: "BIM Coordinated" },
      { title: "Turnkey Clearances", description: "Fire, environmental, and municipal permits.", metric: "100% Clearances" },
    ],
  },

  // 13. RCC Design & Structural Repair Audits
  {
    id: "rcc-design-audits",
    slug: "rcc-design-audits",
    title: "RCC Design & Audits",
    shortTitle: "RCC Design & Audits",
    eyebrow: "STRUCTURAL // ENGINEERING & RETROFITTING",
    category: "Infra & Solutions",
    shortDescription: "Non-Destructive Testing (NDT), structural rehabilitation, micro-concreting, carbon fiber jacketing, and RCC design.",
    summary: "Comprehensive structural engineering covering advanced RCC design, building health audits, ultrasonic pulse testing, and seismic retrofitting.",
    heroImage: rccImage,
    aboutTitle: "RCC Design & Structural Repair Audits in India",
    aboutStory: [
      "Aging concrete infrastructure exposed to coastal salinity, industrial chemicals, carbonation, or overloaded usage suffers from rebar corrosion, spalling concrete, and load-bearing micro-fractures.",
      "The grave danger is that visual surface cracking is merely a late-stage symptom. Underlying rebar may have already lost 40% of its cross-sectional area to rust expansion, putting the building at risk of structural collapse.",
      "JMV Engineering Infra provides scientific structural health assessments and specialized rehabilitation: Non-Destructive Testing (NDT), Ultrasonic Pulse Velocity (UPV), and seismic retrofitting.",
      "We design and execute advanced structural strengthening solutions: polymer-modified micro-concrete jacketing, high-tensile carbon fiber (CFRP) wrapping, and epoxy pressure injection to restore building safety.",
    ],
    applications: [
      "Non-Destructive Testing (NDT) Audits",
      "Column & Beam Micro-Crete Jacketing",
      "Carbon Fiber (CFRP) Structural Wrapping",
      "Epoxy Pressure Crack Grouting",
    ],
    whyItFails: {
      title: "Why Structural Repair Projects Fail — And How to Avoid It",
      paragraphs: [
        "Structural repairs fail when contractors apply cosmetic plaster over corroded rebar without neutralizing rust or applying passivating zinc primers. Within a year, rust expansion pushes the plaster off, worsening the structural damage.",
        "Another failure is using incompatible standard mortar for column jacketing instead of non-shrink polymer micro-concrete, causing shrinkage gaps that prevent the new jacket from sharing column loads.",
        "JMV prevents these failures through scientific surface chipping to sound concrete, rust conversion coatings, shear dowel anchorage, and pressure pumping of non-shrink micro-concrete.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Structural Audits & Repairs in India",
      paragraphs: [
        "Structural rehabilitation requires licensed structural engineers, forensic testing tools, and certified repair chemical applicators. JMV provides that specialized technical rigor.",
        "We issue legally valid Structural Stability Certificates formatted for municipal corporation bylaws and banking audits.",
        "Our non-intrusive strengthening techniques allow commercial and residential buildings to undergo structural retrofitting while remaining safely occupied.",
      ],
      badges: [
        "IS:13311 NDT Certified",
        "Licensed Structural Engineers",
        "CFRP & Micro-Crete Specialist",
        "Stability NOC Certification",
      ],
    },
    solutionsHeadline: "Structural Rehabilitation and Seismic Retrofitting Built on Scientific NDT Diagnostics",
    solutionsSubtext: "Never plaster over corroding concrete. JMV uses forensic testing and advanced structural composites to restore and enhance building load capacity.",
    solutions: [
      {
        title: "Non-Destructive Testing (NDT) Building Audits",
        description: "Rebound hammer, Ultrasonic Pulse Velocity, rebar cover scanning, core extraction, and carbonation depth profiling to establish structural health.",
        image: rccImage,
      },
      {
        title: "Column & Beam Micro-Concrete Jacketing",
        description: "Enlarging structural sections using shear dowels, additional TMT reinforcement, and non-shrink polymer micro-concrete to restore load capacity.",
        image: rccImage,
      },
      {
        title: "Carbon Fiber (CFRP) Structural Strengthening",
        description: "High-tensile carbon fiber sheet wrapping to increase shear and flexural strength without adding dead weight or altering room dimensions.",
        image: rccImage,
      },
    ],
    collageImages: [rccImage, drainageImage, platformImage, roadImage],
    quickSpecs: {
      primaryDelivery: "Engineering & Retrofit EPC",
      executionAuthorities: "Registered Structural Engineers / Municipalities",
      qualityStandard: "IS:13311 & IS:15988 Seismic Codes",
      turnaround: "Diagnostic Precision",
    },
    scopeItems: [
      { title: "NDT Building Audits", description: "UPV, rebound hammer, and rebar scanning.", metric: "IS:13311 Certified" },
      { title: "CFRP Wrapping", description: "Carbon fiber reinforced polymer strengthening.", metric: "High-Modulus" },
    ],
  },

  // 14. PWD Infrastructure & Highways
  {
    id: "pwd-projects",
    slug: "pwd-projects",
    title: "PWD Infrastructure",
    shortTitle: "PWD Infrastructure",
    eyebrow: "PUBLIC WORKS // HIGHWAYS & BRIDGES",
    category: "Infra & Solutions",
    shortDescription: "State highway construction, major bridge approaches, district connectivity roads, and public works infrastructure.",
    summary: "Decades of trusted execution for state Public Works Departments, delivering durable roads, bypasses, bridge approaches, and institutional works.",
    heroImage: pwdImage,
    aboutTitle: "State PWD Infrastructure & Highway Projects in India",
    aboutStory: [
      "Public Works Department (PWD) infrastructure connects remote districts, agricultural corridors, and growing industrial towns to state arterial highways.",
      "The engineering challenge requires executing long road corridors and bridge approaches through diverse terrain — black cotton soil, rock cuttings, and river floodplains — while complying with government technical specifications and audit registers.",
      "JMV Engineering Infra brings decades of trusted execution for state Public Works Departments. We combine modern mechanized paving and earthwork machinery with seasoned public tender compliance teams.",
      "From major district roads (MDR) and state highway widening to Hume pipe cross-drainage and bridge approaches, our execution ensures maximum longevity with minimal lifecycle maintenance.",
    ],
    applications: [
      "State Highway Widening & Realignment",
      "Major District Roads (MDR) Paving",
      "Hume Pipe & Box Culvert Crossings",
      "Bridge Approach Embankments & Aprons",
    ],
    whyItFails: {
      title: "Why Public Road Infrastructure Fails — And How to Avoid It",
      paragraphs: [
        "Public roads often fail prematurely when contractors skip required compaction passes on granular sub-bases, leading to pavement rutting during the very first monsoon season.",
        "Another major cause of failure is inadequate hume pipe drainage along culverts, causing water to pool behind approach embankments and wash away road shoulders.",
        "JMV prevents these failures through strict compliance with MoRTH 5th Revision standards, nuclear density compaction verification, and high-capacity Class NP4 hume pipe culverts with concrete headwalls.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for PWD Projects in India",
      paragraphs: [
        "State departments choose JMV for our uncompromised material quality, computerized batching records, and timely project milestone handovers.",
        "We maintain transparent measurement book records, third-party laboratory test reports, and strict site safety signage.",
        "Our roads are engineered to sustain heavy agricultural freight and overloaded commercial vehicles for years to come.",
      ],
      badges: [
        "MoRTH 5th Rev Specification",
        "Class NP4 Culvert Certified",
        "Automated Batching Records",
        "State PWD Experienced",
      ],
    },
    solutionsHeadline: "Public Highway and Bridge Infrastructure Built to MoRTH Specifications",
    solutionsSubtext: "Public infrastructure must withstand heavy regional freight. JMV delivers highway corridors and bridge approaches engineered for generational durability.",
    solutions: [
      {
        title: "State Highway Widening & Bituminous Paving",
        description: "Granular sub-base, Wet Mix Macadam (WMM), Dense Bituminous Macadam (DBM), and Bituminous Concrete wearing courses.",
        image: pwdImage,
      },
      {
        title: "Class NP4 Hume Pipe Culverts & Headwalls",
        description: "Heavy reinforced concrete cross-drainage culverts with energy dissipation aprons to prevent road washout during flash floods.",
        image: roadImage,
      },
      {
        title: "Bridge Approach Slabs & Retaining Structures",
        description: "Compacted embankment approaches, friction slabs, and W-beam crash barriers ensuring seamless transition onto bridge decks.",
        image: pwdImage,
      },
    ],
    collageImages: [pwdImage, roadImage, mmrdaImage, drainageImage],
    quickSpecs: {
      primaryDelivery: "Item-Rate / EPC Public Tender",
      executionAuthorities: "State Public Works Departments (PWD)",
      qualityStandard: "MoRTH & State PWD Blue Book",
      turnaround: "Strict Milestone Handover",
    },
    scopeItems: [
      { title: "State Highway Paving", description: "WMM and Bituminous Concrete wearing courses.", metric: "MoRTH 5th Rev" },
      { title: "Bridge Approaches", description: "Compacted embankments and friction slabs.", metric: "IRC Bridge Spec" },
    ],
  },

  // 15. Waterproofing Solutions
  {
    id: "waterproofing",
    slug: "waterproofing",
    title: "Waterproofing Solutions",
    shortTitle: "Waterproofing Solutions",
    eyebrow: "PROTECTION // MEMBRANE & BRICK COBA",
    category: "Infra & Solutions",
    shortDescription: "Torch-on APP/SBS membrane roofing, multi-layer brick bat coba, PU coatings, and structural leakage prevention.",
    summary: "Comprehensive structural waterproofing delivering heavy-duty torch-applied bituminous membrane roofing, traditional brick bat coba with china mosaic finishes, elastomeric PU coatings, and basement injection grouting.",
    heroImage: membraneImage,
    aboutTitle: "Structural Waterproofing & Membrane Roofing in India",
    aboutStory: [
      "In India's tropical climate, torrential monsoon downpours combined with scorching summer heat create intense thermal expansion and contraction cycles in concrete roof slabs. Minor shrinkage hairline cracks rapidly develop into severe capillary seepage paths, corroding internal steel rebar, weakening structural slabs, causing ceiling dampness, and peeling interior finishes.",
      "Membrane Roofing Technology: We deploy advanced Atactic Polypropylene (APP) and Styrene-Butadiene-Styrene (SBS) polymer-modified bituminous membranes. Reinforced with high-tensile non-woven spunbond polyester mats, these 3mm to 4mm sheets are torch-welded over high-penetration bituminous primers using LPG flame torches. The heat-fused 100mm side overlaps and 150mm end overlaps create a seamless, impenetrable, and elastomeric water barrier capable of bridging building movement cracks with over 300% elongation.",
      "Brick Membrane & Brick Bat Coba: A time-tested, proven waterproofing and thermal insulation methodology widely trusted across India. The system comprises a rich polymer-modified cement slurry coat, hand-packed thoroughly soaked well-burnt clay brick bats (50mm to 120mm) embedded in waterproof cement mortar (1:4), and finished with a smooth cementitious grouting. Topped with white or colored china mosaic tiles, it provides dual benefits: superior solar heat reflection that cools top-floor interiors and flawless gravity drainage slopes (minimum 1:80) directing torrential storm runoff toward rainwater downspouts.",
      "At JMV Engineering Infra, our waterproofing packages are engineered for generational durability. From surface scarification, high-pressure dust vacuuming, and 45-degree angle parapet coving fillets to puddle flange pipe penetration encasement and mandatory 72-hour continuous flood ponding tests, we guarantee leak-free protection for residential towers, commercial podiums, and industrial plants.",
    ],
    applications: [
      "Torch-Applied APP Membrane Roofing",
      "Brick Bat Coba with China Mosaic",
      "Podium & Terrace Slab Sealing",
      "Basement Retaining Wall Waterproofing",
    ],
    whyItFails: {
      title: "Why Waterproofing Projects Fail — And How to Avoid It",
      paragraphs: [
        "Waterproofing projects frequently fail at horizontal-to-vertical parapet wall junctions where movement joints are omitted, or when contractors torch membranes over unprimed, damp, or dusty concrete, resulting in adhesion blisters, trapped moisture vapor, and seam separation.",
        "In traditional brick bat coba installations, failure occurs when contractors use dry or unsoaked porous bricks that suck water out of the bonding mortar, or when insufficient drainage slopes (less than 1:100) allow water to pond indefinitely, gradually penetrating micro-fractures into the RCC slab.",
        "JMV prevents these failures through 45-degree polymer-modified mortar fillet coving at all 90° corners, double-coat solvent-based primer application, laser-leveled 1:80 gradient screeding, and mandatory 72-hour hydrostatic ponding inspections before applying protective screeds or mosaic tiles.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Waterproofing Solutions in India",
      paragraphs: [
        "JMV deploys certified applicators skilled in both modern torch-on polymer bituminous membranes and traditional multi-tier brick bat coba execution across residential developments, industrial sheds, and commercial terraces.",
        "We source industrial-grade materials from ISO-certified manufacturers: high-GSM polyester-reinforced APP/SBS membranes, crystalline bonding slurries, and elastomeric polyurethane hybrid coatings.",
        "Every project is backed by comprehensive leak diagnosis, rigorous QA/QC documentation, and long-term leak-free structural performance warranties.",
      ],
      badges: [
        "IS:1346 & IS:2645 Compliant",
        "72-Hour Pond Testing Certified",
        "Torch-On Membrane Specialists",
        "10+ Year Leak-Free Warranty",
      ],
    },
    solutionsHeadline: "Engineered Waterproofing Systems Built for Tropical Monsoons and Extreme Thermal Cycles",
    solutionsSubtext: "Water ingress destroys concrete foundations and corrodes internal rebar. JMV delivers specialized membrane roofing and brick coba systems designed for permanent leak protection.",
    solutions: [
      {
        title: "Torch-On APP & SBS Bituminous Membrane Roofing",
        description: "Heavy-duty 3mm/4mm polymer-modified bituminous membranes reinforced with non-woven spunbond polyester. Heat-welded using LPG torches over primed RCC slabs, creating a seamless, elastomeric barrier with superior crack-bridging and UV resistance.",
        image: membraneImage,
      },
      {
        title: "Brick Bat Coba & Brick Membrane System",
        description: "Time-tested multi-layer waterproofing and insulation utilizing soaked high-density brick bats embedded in waterproof cement mortar (1:4), complete with parapet coving fillets and reflective china mosaic tiles for heat reflection and positive slope drainage.",
        image: brickImage,
      },
      {
        title: "Liquid Applied Elastomeric PU & Injection Grouting",
        description: "Seamless liquid polyurethane elastomeric membranes for complex geometric terraces and service areas, combined with high-pressure polyurethane and epoxy injection grouting for negative-side basement wall cracks and expansion joint sealing.",
        image: membraneImage,
      },
    ],
    collageImages: [membraneImage, brickImage, membraneImage, brickImage],
    quickSpecs: {
      primaryDelivery: "Turnkey Waterproofing / Subcontract",
      executionAuthorities: "PWD / BMC / Private Developers",
      qualityStandard: "IS:1346, IS:2645 & IS:3067 Standards",
      turnaround: "Surface Prep & 72-Hr Pond Testing",
    },
    scopeItems: [
      { title: "APP Membrane Roofing", description: "Torch-on 3mm/4mm polyester-reinforced membrane.", metric: "4mm APP Membrane" },
      { title: "Brick Bat Coba", description: "Graded brick bats, waterproof mortar & china mosaic.", metric: "1:80 Gradient Slope" },
    ],
  },

  // 16. Land Surveying & Geomatics
  {
    id: "land-surveying",
    slug: "land-surveying",
    title: "Land Surveying & Geomatics",
    shortTitle: "Land Surveying",
    eyebrow: "GEOMATICS // TOPOGRAPHY & BOUNDARY MAPPING",
    category: "Infra & Solutions",
    shortDescription: "High-precision total station topographical surveys, DGPS geodetic mapping, boundary demarcation, and contour analysis.",
    summary: "Precision engineering surveys delivering millimeter-accurate topography, contour mapping, boundary demarcation, and cadastral verifications using modern electronic Total Stations, RTK-DGPS, and digital elevation modeling.",
    heroImage: landsurvey1Image,
    aboutTitle: "Engineering Land Surveying & Geomatics in India",
    aboutStory: [
      "Every major civil, highway, residential, and industrial project begins with accurate ground data. Inaccurate initial site surveys or ambiguous boundary demarcations lead to catastrophic construction revisions, property boundary disputes, earthwork cut-and-fill calculation errors, and chronic drainage failure across finished sites.",
      "Electronic Total Station & Topographical Surveys: JMV deploys modern electronic Total Stations equipped with high-precision optical lenses, EDM (Electronic Distance Measurement), and dual-axis compensators. Our experienced surveying engineers capture millimeter-accurate 3D coordinates (Northing, Easting, Elevation) of natural ground profiles, existing structures, utility lines, tree locations, and road centerlines.",
      "Boundary Demarcation & Perimeter Alignment: Reconciling revenue maps, CTS survey numbers, 7/12 extracts, and municipal master plan alignments on physical terrain. We establish permanent benchmark monuments, layout reference grids, boundary fencing coordinates, and sports field perimeters, ensuring structural excavation aligns perfectly with architectural master plans and statutory setback clearances.",
      "Digital Deliverables & Volumetric Modeling: Field data is converted into comprehensive AutoCAD DWG topographical drawings, 0.5m-interval contour maps, Digital Elevation Models (DEM), and cut-and-fill volumetric estimations. This empowers structural planners and earthmoving contractors to calculate excavation volumes with mathematical certainty, optimizing budget and schedule.",
    ],
    applications: [
      "Topographical & Contour Surveys",
      "Boundary Demarcation & CTS Verification",
      "Earthwork Cut & Fill Volumetric Calculations",
      "Construction Grid & Column Alignment Layout",
    ],
    whyItFails: {
      title: "Why Land Surveying Projects Fail — And How to Avoid It",
      paragraphs: [
        "Surveying inaccuracies typically stem from uncalibrated optical instruments, inadequate closed-loop traverse verification, or failure to apply atmospheric temperature and pressure corrections over long sightlines, resulting in cumulative coordinate drift.",
        "Another common hazard is relying on unverified local benchmarks rather than Survey of India (SOI) GTS benchmarks or DGPS geodetic networks, creating boundary discrepancies with adjacent plots or municipal road widening reservations.",
        "JMV eliminates these hazards through double-traverse closed loops with angular closures under 5 seconds, daily electronic total station collimation calibration, and geodetic RTK-DGPS control networks tied to national spatial datum.",
      ],
    },
    whyChooseJmv: {
      title: "Why Choose JMV for Land Surveying in India",
      paragraphs: [
        "JMV's survey division pairs licensed geomatics engineers with modern electronic Total Stations, auto-levels, and dual-frequency RTK GNSS/DGPS systems capable of sub-centimeter field repeatability.",
        "We operate across Maharashtra and Gujarat, providing rapid mobilization for infrastructure alignments, industrial plot demarcations, sports complexes, and commercial township layouts.",
        "All survey deliverables include detailed CAD drawings, GIS layers, boundary coordinates, and signed statutory verification reports formatted for municipal and revenue authorities.",
      ],
      badges: [
        "Sub-Centimeter RTK Precision",
        "Survey of India Benchmark Tied",
        "AutoCAD & GIS Native Deliverables",
        "Fast 48-Hour Field Mobilization",
      ],
    },
    solutionsHeadline: "Precision Geomatics and Topographical Mapping for Flawless Project Execution",
    solutionsSubtext: "A successful project starts with zero-error ground measurement. JMV provides complete geodetic surveying, contour profiling, and boundary demarcation tailored for civil engineering.",
    solutions: [
      {
        title: "Total Station Topographical & Contour Surveys",
        description: "High-density 3D coordinate acquisition using electronic Total Stations. Capturing physical site features, natural gradients, spot elevations, and contour intervals (0.5m to 1.0m) for site grading and architectural planning.",
        image: landsurvey1Image,
      },
      {
        title: "Boundary Demarcation & Perimeter Layout Surveys",
        description: "Reconciling revenue records with physical site boundaries. Setting permanent RCC boundary pillars, perimeter fencing coordinates, sports turf layouts, and construction grid lines with millimeter repeatability.",
        image: landsurvey2Image,
      },
      {
        title: "DGPS Geodetic Control & Earthwork Volumetrics",
        description: "Dual-frequency RTK-DGPS positioning tied to WGS84/UTM coordinates, combined with volumetric cut-and-fill earthwork calculations to optimize excavation quantities and haulage logistics.",
        image: roadImage,
      },
    ],
    collageImages: [landsurvey1Image, landsurvey2Image, roadImage, landsurvey1Image],
    quickSpecs: {
      primaryDelivery: "Geomatic Survey & CAD Package",
      executionAuthorities: "Revenue Dept / Municipal Corps / Industrial Authorities",
      qualityStandard: "Survey of India Specs & RTK GNSS Standards",
      turnaround: "Fast 48-Hour Field Turnaround",
    },
    scopeItems: [
      { title: "Topographical Surveys", description: "Total Station 3D spot levels and contour generation.", metric: "±2mm Accuracy" },
      { title: "Boundary Demarcation", description: "Perimeter layout and permanent benchmark setting.", metric: "Cadastral Verified" },
    ],
  },
];

export type ServiceSlug = (typeof servicesData)[number]["id"];
