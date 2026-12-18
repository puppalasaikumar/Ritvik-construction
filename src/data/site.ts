export const SITE = {
  name: "Ritvik House Construction",
  shortName: "RITVIK",
  tagline: "HOUSE CONSTRUCTION",
  locationShort: "Nirmal, Telangana",
  locationFull: "Nirmal, Telangana – 504106",
  city: "Nirmal",
  state: "Telangana",
  postalCode: "504106",
  country: "IN",
  phoneDisplay: "+91 93909 41878",
  phoneHref: "tel:+919390941878",
  email: "ritvikconstruction.nirmal@gmail.com",
  emailHref: "mailto:ritvikconstruction.nirmal@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/nZCYwDd5Yv6XwyTq7",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Nirmal%2C+Telangana+504106&t=&z=14&ie=UTF8&iwloc=&output=embed",
  copyrightYear: 2026,
  description:
    "High-quality, affordable, and modern house construction services in Nirmal, Telangana. Complete solutions from architectural design and approvals to turnkey handover.",
} as const;

export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", href: "https://instagram.com" },
  { id: "facebook", label: "Facebook", href: "https://facebook.com" },
  { id: "youtube", label: "YouTube", href: "https://youtube.com" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
] as const;

export const HERO_STATS = [
  {
    id: "projects",
    value: "100+",
    label: "Projects Completed",
  },
  {
    id: "families",
    value: "100+",
    label: "Happy Families",
  },
  {
    id: "experience",
    value: "10+",
    label: "Years of Experience",
  },
] as const;

export interface ServiceGalleryItem {
  image: string;
  alt: string;
  caption: string;
}

export interface ServiceStepItem {
  number: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  shortDesc: string;
  highlights: string[];
  heroImage: string;
  heroAlt: string;
  overviewParagraphs: string[];
  quickFacts: { label: string; value: string }[];
  included: string[];
  gallery: ServiceGalleryItem[];
  steps: ServiceStepItem[];
  faqs: ServiceFaqItem[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "house-construction",
    title: "House Construction",
    tagline: "Independent Homes & Duplexes Built for Generations",
    shortDesc:
      "End-to-end independent home and duplex construction built with strong structural engineering and trusted materials.",
    highlights: [
      "Soil testing & solid RCC foundation work",
      "Quality cement, steel, and branded fittings",
      "Daily site supervision with photo updates",
    ],
    heroImage: "/images/hero-house.jpg",
    heroAlt: "Modern two-story independent residence constructed in Nirmal at twilight",
    overviewParagraphs: [
      "Building your family home is a once-in-a-lifetime investment. At Ritvik House Construction, we construct independent houses, G+1 and G+2 duplex residences, and modern villas across Nirmal, Telangana with strict structural standards and transparent execution.",
      "From excavation and plinth protection to brickwork, plastering, waterproofing, electrical, plumbing, flooring, and final elevation painting, every stage is supervised by experienced site engineers and communicated clearly with photo updates and stage-wise billing.",
    ],
    quickFacts: [
      { label: "Ideal For", value: "Independent Homes & Duplexes" },
      { label: "Construction Type", value: "RCC Framed Structure" },
      { label: "Service Area", value: "Nirmal, Telangana" },
      { label: "Pricing Model", value: "Transparent BOQ / Stage-wise" },
    ],
    included: [
      "Site layout marking, soil assessment & RCC foundation work",
      "Columns, beams, slabs & lintels using specified cement and TMT steel",
      "Quality red brick / AAC block masonry with smooth internal & external plaster",
      "Concealed electrical wiring, CPVC/UPVC plumbing & sanitary fixtures",
      "Waterproofing for bathrooms, sump, overhead tank & terrace slab",
      "Flooring, doors/windows, interior painting & modern front elevation finishes",
    ],
    gallery: [
      {
        image: "/images/services/hc-site-2.jpg",
        alt: "Construction engineers inspecting concrete slab steel reinforcement and conduits",
        caption: "Slab reinforcement, conduit routing & engineer quality inspection",
      },
      {
        image: "/images/services/hc-site-3.jpg",
        alt: "Construction workers cutting and tying steel rebar columns on site",
        caption: "Precision steel rebar fabrication for RCC columns and beams",
      },
      {
        image: "/images/services/hc-site-1.jpg",
        alt: "Aerial view of active concrete residential construction site with crew",
        caption: "Supervised concrete slab and structural framing progress",
      },
    ],
    steps: [
      { number: "01", title: "Site Visit & Requirements", description: "Inspect your plot in Nirmal and understand rooms, Vastu, and budget." },
      { number: "02", title: "Plan & Written Quote", description: "Finalize 2D/3D layout and an itemized stage-wise cost estimate." },
      { number: "03", title: "Supervised Construction", description: "Execute foundation through finishing with regular progress photos." },
      { number: "04", title: "Quality Check & Handover", description: "Complete walkthrough inspection and deliver your ready home on time." },
    ],
    faqs: [
      {
        question: "Do you offer both material-contract and labor-contract options?",
        answer: "Yes. We discuss the best arrangement during consultation and provide a clear written scope detailing every material brand, grade, and stage payment before work begins.",
      },
      {
        question: "How long does a typical G+1 house take to build in Nirmal?",
        answer: "Most G+1 independent homes take approximately 8 to 12 months depending on built-up area, design complexity, weather, and finish selections.",
      },
      {
        question: "Can I get regular site updates if I live outside Nirmal?",
        answer: "Absolutely. We share regular milestone photos and updates over phone/WhatsApp so you always know exactly how construction is progressing.",
      },
    ],
  },
  {
    id: "architectural-designs",
    title: "Architectural Designs",
    tagline: "Vastu-Compliant Floor Plans & Modern 3D Elevations",
    shortDesc:
      "Functional, Vastu-aligned floor plans and realistic 3D front elevations crafted around your family's lifestyle.",
    highlights: [
      "Custom 2D floor plans with Vastu planning",
      "Photorealistic 3D exterior elevations",
      "Structural, electrical & plumbing drawings",
    ],
    heroImage: "/images/services/arch-plan-1.jpg",
    heroAlt: "Architect sketching detailed residential floor plan drawings with a scale ruler on a wooden desk",
    overviewParagraphs: [
      "Great homes start on paper. Our architectural design service blends natural ventilation, daylight, practical room circulation, and Vastu alignment with striking contemporary facades tailored to Telangana's warm climate.",
      "Before a single brick is laid, you can visualize your home in photorealistic 3D views—making layout adjustments effortless and avoiding costly on-site changes during construction.",
    ],
    quickFacts: [
      { label: "Deliverables", value: "2D, 3D & Working Drawings" },
      { label: "Planning Style", value: "Vastu-Aligned Modern" },
      { label: "Revisions", value: "Collaborative Concept Review" },
      { label: "Execution Ready", value: "Structural & MEP Plans" },
    ],
    included: [
      "Plot measurement review, setback planning & orientation study",
      "Custom 2D floor plans with practical furniture placement",
      "Vastu-compliant kitchen, pooja, bedroom & staircase zoning",
      "Photorealistic 3D front & corner exterior elevation views",
      "Structural column, footing, beam & slab reinforcement drawings",
      "Electrical point layout, lighting plan & plumbing schematic drawings",
    ],
    gallery: [
      {
        image: "/images/why-choose-house.jpg",
        alt: "Minimalist cantilevered white box villa elevation with warm recessed lighting",
        caption: "3D-inspired cantilevered elevation concept with warm wood soffits",
      },
      {
        image: "/images/project-3.jpg",
        alt: "Minimalist pavilion home with deep shaded balconies and vertical wood louvers",
        caption: "Deep overhanging slabs engineered for Telangana summer shade",
      },
      {
        image: "/images/project-4.jpg",
        alt: "Contemporary grey concrete and white stucco family residence",
        caption: "Balanced concrete-and-timber facade design with corner glazing",
      },
    ],
    steps: [
      { number: "01", title: "Discovery Brief", description: "Gather plot size, road facing, family needs, and style preferences." },
      { number: "02", title: "2D Space Planning", description: "Develop efficient Vastu-friendly floor plans for your review." },
      { number: "03", title: "3D Elevation Design", description: "Create realistic daylight and twilight facade visuals." },
      { number: "04", title: "Working Drawings", description: "Issue structural, electrical & plumbing blueprints for site execution." },
    ],
    faqs: [
      {
        question: "Are all floor plans aligned with Vastu principles?",
        answer: "Yes. We incorporate traditional Vastu preferences—entrance orientation, kitchen, master bedroom, pooja room, and staircase positioning—without sacrificing ventilation or usability.",
      },
      {
        question: "Can we modify the 3D exterior design before finalization?",
        answer: "Yes. We review concepts with your family and refine colors, cladding, railings, and balcony proportions until you are fully confident in the final elevation.",
      },
      {
        question: "Do you provide architectural designs even if we haven't finalized construction?",
        answer: "Yes. You can engage us purely for 2D/3D design and estimation, or continue seamlessly into full construction.",
      },
    ],
  },
  {
    id: "building-approval",
    title: "Building Approval",
    tagline: "Hassle-Free TS-bPASS & Municipal Plan Documentation",
    shortDesc:
      "Complete municipal documentation and plan submission assistance to keep your Nirmal build fully compliant.",
    highlights: [
      "TS-bPASS / municipal drawing preparation",
      "Document checklist & application support",
      "Setback and zoning regulation guidance",
    ],
    heroImage: "/images/services/approval-sign.jpg",
    heroAlt: "Signing official residential building approval and contract paperwork with a pen",
    overviewParagraphs: [
      "Securing local municipal permission is essential for a stress-free, legally compliant home build. Our team prepares accurate approval drawings aligned with Telangana municipal guidelines and supports you through the documentation and submission process in Nirmal.",
      "We help verify plot boundaries, road-width norms, setback requirements, and parking provisions early—preventing rejections, penalties, or delays before construction starts.",
    ],
    quickFacts: [
      { label: "Framework", value: "TS-bPASS / Local Municipal" },
      { label: "Coverage", value: "Residential Plots & Duplexes" },
      { label: "Location", value: "Nirmal Municipality & Surroundings" },
      { label: "Support", value: "Drawings & Filing Assistance" },
    ],
    included: [
      "Site inspection & plot boundary dimension verification",
      "Preparation of approval-format CAD drawings & floor area statements",
      "Guidance on mandatory front, rear, and side setback norms",
      "Complete document checklist preparation for owner verification",
      "Online submission support aligned with TS-bPASS portal requirements",
      "Coordination support for minor drawing clarifications if raised",
    ],
    gallery: [
      {
        image: "/images/services/arch-plan-1.jpg",
        alt: "Preparing scaled architectural approval drawings and floor area plans",
        caption: "Scaled municipal-format drawing preparation and setback review",
      },
      {
        image: "/images/project-1.jpg",
        alt: "Contemporary residence with well-planned setbacks and compound wall",
        caption: "Approved residential layout with compliant setbacks and frontage",
      },
      {
        image: "/images/project-2.jpg",
        alt: "Properly zoned two-story duplex residence with covered parking",
        caption: "Zoned G+2 residence with dedicated covered parking bay",
      },
    ],
    steps: [
      { number: "01", title: "Document Review", description: "Check link documents, plot survey dimensions, and road facing details." },
      { number: "02", title: "Compliance Check", description: "Verify permissible floors, height, FAR, and setback rules." },
      { number: "03", title: "Approval Drawings", description: "Prepare clean municipal-format plans ready for upload." },
      { number: "04", title: "Filing Support", description: "Assist with portal submission and respond to technical queries." },
    ],
    faqs: [
      {
        question: "Are government approval fees included in the drawing service?",
        answer: "Official municipal fees and statutory charges are paid directly by the plot owner to the government portal. We clearly outline our documentation service scope upfront.",
      },
      {
        question: "How long does building permission take?",
        answer: "Timelines depend on plot category, document completeness, and municipal verification under TS-bPASS. Accurate drawings and clean documents help minimize delays.",
      },
      {
        question: "What basic documents do I need to get started?",
        answer: "Typically registered sale deed/title document, link documents, recent encumbrance certificate (EC), property tax or layout copy, and owner ID proof.",
      },
    ],
  },
  {
    id: "renovation-remodeling",
    title: "Renovation & Remodeling",
    tagline: "Modern Upgrades, Floor Additions & Facade Makeovers",
    shortDesc:
      "Modern upgrades, floor additions, facade makeovers, and structural strengthening for existing homes.",
    highlights: [
      "Elevation upgrades & structural extensions",
      "Waterproofing, plumbing & rewiring upgrades",
      "Clean execution with minimal disruption",
    ],
    heroImage: "/images/services/reno-paint.jpg",
    heroAlt: "Skilled carpenter measuring and cutting solid wood beams during home remodeling",
    overviewParagraphs: [
      "Love your neighborhood in Nirmal but outgrown your old home? Whether you want a fresh modern elevation, an additional first floor, expanded kitchen and living spaces, or essential waterproofing and rewiring, our team transforms older houses into comfortable modern residences.",
      "We begin with a practical structural inspection before recommending changes—ensuring every extension and remodeling upgrade is safe, durable, and thoughtfully budgeted.",
    ],
    quickFacts: [
      { label: "Services", value: "Extensions, Facades & Repairs" },
      { label: "Safety First", value: "Structural Inspection Before Work" },
      { label: "Execution", value: "Clean & Scheduled Phases" },
      { label: "Area", value: "Nirmal, Telangana" },
    ],
    included: [
      "Structural evaluation prior to additional floor or wall alterations",
      "Room reconfiguration, kitchen expansion & bathroom modernization",
      "Contemporary front elevation makeovers (cladding, louvers, lighting, railings)",
      "Roof terrace & wet-area waterproofing and dampness treatment",
      "Complete electrical rewiring, DB upgrades & CPVC plumbing replacement",
      "New tile/granite flooring, door/window upgrades & fresh exterior/interior painting",
    ],
    gallery: [
      {
        image: "/images/services/reno-wall.jpg",
        alt: "Paint roller applying fresh matte blue finish on smooth interior wall",
        caption: "Interior wall repainting, putty leveling & fresh color makeovers",
      },
      {
        image: "/images/services/reno-tile.jpg",
        alt: "Modern remodeled bathroom featuring glass shower enclosure and wood-framed mirror",
        caption: "Complete bathroom remodeling with glass shower & modern vanity",
      },
      {
        image: "/images/project-2.jpg",
        alt: "Modernized duplex exterior facade with slate stone cladding and glass railings",
        caption: "Exterior elevation makeover with stone cladding and glass parapets",
      },
    ],
    steps: [
      { number: "01", title: "Home Assessment", description: "Inspect existing walls, slab strength, plumbing, and seepage issues." },
      { number: "02", title: "Upgrade Proposal", description: "Recommend layout/facade improvements with transparent cost options." },
      { number: "03", title: "Phased Remodeling", description: "Carry out demolition, civil upgrades, and finishing cleanly." },
      { number: "04", title: "Final Inspection", description: "Verify waterproofing, electrical safety, and paint finish before wrap-up." },
    ],
    faqs: [
      {
        question: "Can we add a new floor on top of our existing house?",
        answer: "In many cases yes, subject to a structural strength check of the existing foundation and columns. We always inspect the structure first before quoting an extension.",
      },
      {
        question: "Can you fix recurring roof leakage and wall dampness?",
        answer: "Yes. We identify the underlying seepage source—terrace cracks, plumbing joints, or external plaster—and apply proper waterproofing before repainting.",
      },
      {
        question: "Do you handle partial renovations like only the kitchen or front elevation?",
        answer: "Yes. We take on both targeted upgrades (front elevation, kitchen, bathrooms, waterproofing) and full-home remodeling.",
      },
    ],
  },
  {
    id: "interior-works",
    title: "Interior Works",
    tagline: "Warm, Functional Interiors Tailored to Daily Living",
    shortDesc:
      "Warm, modern interiors combining modular kitchens, false ceilings, wardrobes, and thoughtful lighting.",
    highlights: [
      "Modular kitchens & custom woodwork",
      "False ceiling & ambient LED lighting",
      "Tile, flooring & premium paint finishes",
    ],
    heroImage: "/images/services/interior-modern.jpg",
    heroAlt: "Modern wood-paneled living room opening into sleek island kitchen and patio glass doors",
    overviewParagraphs: [
      "Thoughtful interiors turn a solid structure into a warm, inviting home. We design and execute modern residential interiors that balance smart storage, easy maintenance, and timeless warmth—matching the architectural character of your house.",
      "From modular kitchens and floor-to-ceiling wardrobes to gypsum/wooden false ceilings, TV units, and layered LED cove lighting, our team coordinates finishes cleanly under one roof.",
    ],
    quickFacts: [
      { label: "Focus", value: "Modular Kitchens, Woodwork & Ceilings" },
      { label: "Materials", value: "Termite-Resistant Ply & Branded Hardware" },
      { label: "Lighting", value: "False Ceiling & Warm LED Design" },
      { label: "Coordination", value: "Seamless Finish Integration" },
    ],
    included: [
      "L-shaped, U-shaped, and parallel modular kitchen cabinets with soft-close hardware",
      "Custom bedroom wardrobes, lofts, study tables & dresser units",
      "Living room TV feature panels, foyer partitions & pooja room woodwork",
      "Gypsum / POP false ceiling design with recessed warm LED & cove lighting",
      "Wall textures, premium emulsion painting, accent stone & mirror paneling",
      "Electrical switchboard coordination, lighting fixtures & final deep clean",
    ],
    gallery: [
      {
        image: "/images/services/interior-kitchen.jpg",
        alt: "Sleek white and grey modular kitchen with marble countertop and built-in oven",
        caption: "Modular kitchen with soft-close cabinets & built-in appliances",
      },
      {
        image: "/images/services/interior-living.jpg",
        alt: "Bright modern living room with warm leather sofa, wooden table, and indoor plants",
        caption: "Warm sunlit living room styling with natural wood & neutral finishes",
      },
      {
        image: "/images/services/interior-dining.jpg",
        alt: "Open contemporary living area featuring floating wood staircase and tall glass walls",
        caption: "Double-height living interior with floating timber staircase",
      },
    ],
    steps: [
      { number: "01", title: "Lifestyle Consultation", description: "Understand storage needs, color palette, lighting mood, and budget." },
      { number: "02", title: "Material & Finish Selection", description: "Finalize laminates, plywood grades, hardware, and ceiling designs." },
      { number: "03", title: "Fabrication & Execution", description: "Precision carpentry, false ceiling, electrical & painting installation." },
      { number: "04", title: "Styling & Handover", description: "Hardware alignment, lighting check, and spotless room-by-room handover." },
    ],
    faqs: [
      {
        question: "Can I choose laminate colors, granite, and hardware brands?",
        answer: "Yes. We present curated material options during planning and confirm every brand and finish with you before fabrication begins.",
      },
      {
        question: "Do you handle interiors for newly purchased homes built by others?",
        answer: "Yes. We execute complete interior packages for both homes we construct and existing apartments or independent houses in Nirmal.",
      },
      {
        question: "How long do full home interior works usually take?",
        answer: "Typical 2BHK or 3BHK interior execution takes about 6 to 10 weeks depending on woodwork volume and material selections.",
      },
    ],
  },
  {
    id: "turnkey-projects",
    title: "Turnkey Projects",
    tagline: "One Team. One Contract. From Empty Plot to Key Handover.",
    shortDesc:
      "Single-point responsibility from initial soil excavation to final key handover with transparent stage pricing.",
    highlights: [
      "Fixed-scope BOQ with no hidden costs",
      "Procurement, labor & quality managed in-house",
      "On-schedule handover ready to move in",
    ],
    heroImage: "/images/services/turnkey-keys.jpg",
    heroAlt: "Silver house keys beside a miniature residential home symbolizing turnkey key handover",
    overviewParagraphs: [
      "Want a stress-free home build without coordinating architects, masons, electricians, plumbers, painters, and material suppliers separately? Our Turnkey Projects package places single-point responsibility with Ritvik House Construction from day one until we hand over the keys.",
      "You get one clear contract, one itemized Bill of Quantities (BOQ), one dedicated site team, transparent stage payments, and a move-in-ready home built to agreed quality and schedule standards.",
    ],
    quickFacts: [
      { label: "Responsibility", value: "Single-Point End-to-End" },
      { label: "Scope", value: "Design + Build + Finishing" },
      { label: "Pricing", value: "Clear Fixed-Scope BOQ" },
      { label: "Best For", value: "Busy Families & NRI Owners" },
    ],
    included: [
      "Complete architectural 2D floor plans, Vastu planning & 3D elevations",
      "Municipal approval drawing & documentation support",
      "Full civil construction: excavation, RCC structure, masonry, plaster & waterproofing",
      "Complete electrical, plumbing, sanitaryware, flooring & tile installation",
      "Doors, windows, railings, interior/exterior painting & front compound wall (as agreed)",
      "Final walkthrough checklist, cleaning & move-in-ready key handover",
    ],
    gallery: [
      {
        image: "/images/services/turnkey-home.jpg",
        alt: "Move-in-ready modern timber and glass home illuminated at dusk with green lawn",
        caption: "Complete move-in-ready home delivered with landscaping & lighting",
      },
      {
        image: "/images/services/turnkey-room.jpg",
        alt: "Spotless finished open-plan dining and living room ready for family move-in",
        caption: "Finished interior dining & living rooms handed over spotless",
      },
      {
        image: "/images/services/hc-site-2.jpg",
        alt: "Single-point supervised construction site team inspecting slab work",
        caption: "Single-point site management from excavation through final handover",
      },
    ],
    steps: [
      { number: "01", title: "Consultation & Estimate", description: "Align plot requirements, floor count, finishes, and target budget." },
      { number: "02", title: "Design & Fixed BOQ", description: "Sign off on 2D/3D plans, exact material brands, and stage schedule." },
      { number: "03", title: "Single-Point Build", description: "We manage procurement, workforce, supervision & milestone updates." },
      { number: "04", title: "Move-In Handover", description: "Joint final inspection and smooth key handover on schedule." },
    ],
    faqs: [
      {
        question: "Why choose turnkey instead of hiring separate contractors?",
        answer: "Turnkey eliminates blame-shifting between trades, prevents material wastage, saves dozens of hours of vendor coordination, and gives you clear single-point accountability for quality and timelines.",
      },
      {
        question: "Can we upgrade specific tiles, fixtures, or wood later?",
        answer: "Yes. Any optional upgrade outside the agreed BOQ allowance is quoted clearly in writing as a Variation Order and executed only after your approval.",
      },
      {
        question: "Is turnkey suitable if I live in Hyderabad or abroad while building in Nirmal?",
        answer: "Yes. Turnkey projects are especially popular with families living away from Nirmal because we manage daily site execution and send clear photo and stage updates.",
      },
    ],
  },
];

export const WHY_CHOOSE_POINTS = [
  "Local Expertise in Nirmal",
  "Quality Construction & Premium Materials",
  "Transparent Pricing with No Hidden Costs",
  "On-Time Project Delivery",
  "End-to-End Support (Design to Handover)",
] as const;

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  type: string;
  area: string;
  floors: string;
  duration: string;
  image: string;
  alt: string;
  summary: string;
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "contemporary-courtyard-villa",
    title: "Contemporary Courtyard Villa",
    location: "Nirmal, Telangana",
    type: "Independent Villa",
    area: "2,850 sq.ft",
    floors: "G + 1 Duplex",
    duration: "10 Months",
    image: "/images/project-1.jpg",
    alt: "Modern two-story white and charcoal villa with warm teak balcony ceilings and landscaped lawn at twilight",
    summary:
      "A bright contemporary duplex balancing crisp white rectangular frames with rich teakwood soffits, frameless glass balconies, and a generous front garden.",
    highlights: [
      "Vastu-compliant east-facing layout",
      "Teakwood-finish balcony ceilings & LED coves",
      "Covered parking & landscaped lawn",
    ],
  },
  {
    id: "stone-clad-duplex-residence",
    title: "Stone-Clad Duplex Residence",
    location: "Nirmal, Telangana",
    type: "Turnkey Duplex",
    area: "3,100 sq.ft",
    floors: "G + 2 Residence",
    duration: "12 Months",
    image: "/images/project-2.jpg",
    alt: "Contemporary duplex house featuring dark charcoal stone cladding, white cantilevered upper floor, and warm wood accents at dusk",
    summary:
      "Bold slate stone masonry paired with a cantilevered white upper block and warm timber paneling, engineered for natural cross-ventilation and evening warmth.",
    highlights: [
      "Natural slate feature facade wall",
      "Open terrace garden with glass parapet",
      "Spacious double-height living core",
    ],
  },
  {
    id: "minimalist-pavilion-home",
    title: "Minimalist Pavilion Home",
    location: "Near Nirmal, Telangana",
    type: "Modern Family Home",
    area: "2,600 sq.ft",
    floors: "G + 1 Residence",
    duration: "9 Months",
    image: "/images/project-3.jpg",
    alt: "Minimalist white two-story modern home with wide horizontal roof slabs, wooden vertical louvers, and wrap-around glass balcony",
    summary:
      "Horizontal cantilevered slabs create deep shaded balconies suited to Telangana summers, complemented by vertical timber louvers and warm recessed lighting.",
    highlights: [
      "Deep sun-shading roof overhangs",
      "Wrap-around upper glass balcony",
      "Dual-car paved courtyard driveway",
    ],
  },
  {
    id: "concrete-timber-family-house",
    title: "Concrete & Timber Family Home",
    location: "Nirmal, Telangana",
    type: "Architectural Residence",
    area: "2,950 sq.ft",
    floors: "G + 1 Duplex",
    duration: "11 Months",
    image: "/images/project-4.jpg",
    alt: "Two-story modern concrete and white stucco family house with cedar ceiling strips and warm lit corner windows at twilight",
    summary:
      "Exposed architectural grey plaster upstairs floats effortlessly over crisp white ground-floor volumes, opening into cozy warmly lit family rooms.",
    highlights: [
      "Low-maintenance textured grey facade",
      "Double-glazed corner windows",
      "Custom metal slat compound gate",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    id: "consultation",
    title: "Consultation",
    description: "Understand your requirements",
  },
  {
    number: "02",
    id: "design",
    title: "Design & Plan",
    description: "Architectural design and estimation",
  },
  {
    number: "03",
    id: "construction",
    title: "Construction",
    description: "Quality construction with regular updates",
  },
  {
    number: "04",
    id: "handover",
    title: "Handover",
    description: "On-time delivery of your dream home",
  },
] as const;

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  image: string;
  alt: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "ravi-kumar",
    quote:
      "Ritvik House Construction built our dream home exactly as we envisioned. The team is professional, transparent and very supportive throughout the project.",
    author: "Ravi Kumar",
    location: "Nirmal",
    image: "/images/client-1.jpg",
    alt: "Portrait of homeowner Ravi Kumar from Nirmal",
  },
  {
    id: "lakshmi-reddy",
    quote:
      "From architectural drawings to final finishing, every stage was explained clearly with zero hidden surprises. Our family loves the quality and finish of our new house.",
    author: "Lakshmi Reddy",
    location: "Nirmal",
    image: "/images/client-2.jpg",
    alt: "Portrait of homeowner Lakshmi Reddy from Nirmal",
  },
  {
    id: "srinivas-rao",
    quote:
      "We chose Ritvik for a turnkey build in Nirmal and received regular progress photos and honest material updates. The home was handed over right on schedule.",
    author: "Srinivas Rao",
    location: "Nirmal",
    image: "/images/client-3.jpg",
    alt: "Portrait of homeowner Srinivas Rao from Nirmal",
  },
  {
    id: "karthik-goud",
    quote:
      "Their Vastu-friendly 3D design and transparent quotation made planning effortless. The structural work and exterior elevation turned out even better than expected.",
    author: "Karthik Goud",
    location: "Nirmal",
    image: "/images/client-4.jpg",
    alt: "Portrait of homeowner Karthik Goud from Nirmal",
  },
  {
    id: "anitha-devi",
    quote:
      "We hired Ritvik House Construction for interior works and remodeling. The finishing quality, polite crew, and clear timelines gave our family complete peace of mind.",
    author: "Anitha Devi",
    location: "Nirmal",
    image: "/images/client-5.jpg",
    alt: "Portrait of homeowner Anitha Devi from Nirmal",
  },
];

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services", hasDropdown: true },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "process", label: "Process", href: "#process" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const FOOTER_SERVICES = [
  "House Construction",
  "Architectural Designs",
  "Renovation & Remodeling",
  "Interior Works",
  "Turnkey Projects",
] as const;
