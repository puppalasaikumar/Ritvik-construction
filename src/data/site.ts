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

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "house-construction",
    title: "House Construction",
    shortDesc:
      "End-to-end independent home and duplex construction built with strong structural engineering and trusted materials.",
    highlights: [
      "Soil testing & solid RCC foundation work",
      "Quality cement, steel, and branded fittings",
      "Daily site supervision with photo updates",
    ],
  },
  {
    id: "architectural-designs",
    title: "Architectural Designs",
    shortDesc:
      "Functional, Vastu-aligned floor plans and realistic 3D front elevations crafted around your family's lifestyle.",
    highlights: [
      "Custom 2D floor plans with Vastu planning",
      "Photorealistic 3D exterior elevations",
      "Structural, electrical & plumbing drawings",
    ],
  },
  {
    id: "building-approval",
    title: "Building Approval",
    shortDesc:
      "Complete municipal documentation and plan submission assistance to keep your Nirmal build fully compliant.",
    highlights: [
      "TS-bPASS / municipal drawing preparation",
      "Document checklist & application support",
      "Setback and zoning regulation guidance",
    ],
  },
  {
    id: "renovation-remodeling",
    title: "Renovation & Remodeling",
    shortDesc:
      "Modern upgrades, floor additions, facade makeovers, and structural strengthening for existing homes.",
    highlights: [
      "Elevation upgrades & structural extensions",
      "Waterproofing, plumbing & rewiring upgrades",
      "Clean execution with minimal disruption",
    ],
  },
  {
    id: "interior-works",
    title: "Interior Works",
    shortDesc:
      "Warm, modern interiors combining modular kitchens, false ceilings, wardrobes, and thoughtful lighting.",
    highlights: [
      "Modular kitchens & custom woodwork",
      "False ceiling & ambient LED lighting",
      "Tile, flooring & premium paint finishes",
    ],
  },
  {
    id: "turnkey-projects",
    title: "Turnkey Projects",
    shortDesc:
      "Single-point responsibility from initial soil excavation to final key handover with transparent stage pricing.",
    highlights: [
      "Fixed-scope BOQ with no hidden costs",
      "Procurement, labor & quality managed in-house",
      "On-schedule handover ready to move in",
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
