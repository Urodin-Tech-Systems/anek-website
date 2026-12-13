export interface ProjectDef {
  slug: string;
  title: string;
  category: string;
  status: "completed" | "ongoing";
  location: string;
  client?: string;
  summary: string;
  description: string;
  scope: string[];
  image: string;
  imageAlt: string;
  imageKind: "illustration" | "photograph";
  featured: boolean;
  published: boolean;
}

export interface ServiceDef {
  slug: string;
  title: string;
  short: string;
  description: string;
  includes: string[];
  image: string;
  imageAlt: string;
  order: number;
  published: boolean;
}

export interface TeamDef {
  name: string;
  role: string;
  bio: string;
  image: string;
  order: number;
  published: boolean;
}

export const company = {
  name: "Anek Construction",
  tagline: "Building Malawi's infrastructure with excellence and reliability.",
  founded: 2008,
  registration: "Registered with the National Construction Industry Council (NCIC).",
  mission:
    "To safely deliver projects on time and within budget while benefiting customers, employees, and communities.",
  vision:
    "To be Malawi's most trusted construction partner, known for excellence, innovation, and reliability.",
  address: "P.O. Box X92, Lilongwe, Malawi",
  phones: ["+265 999 300 826", "+265 888 917 233"],
  email: "info@anek.mw",
  hours: "Mondayâ€“Friday, 08:00â€“17:00 CAT",
  latitude: -13.9568278,
  longitude: 33.7629555,
  mapsUrl:
    "https://www.google.com/maps/place/Anek+Construction/@-13.9568226,33.7603806,17z/data=!3m1!4b1!4m6!3m5!1s0x1921d3002f708893:0xc8b8cf33e7799060!8m2!3d-13.9568278!4d33.7629555!16s%2Fg%2F11mcnks567?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  values: [
    { title: "Safety first", text: "Safe delivery is non-negotiable â€” for our people, clients and communities." },
    { title: "On time, on budget", text: "Disciplined planning and cost control on every engagement." },
    { title: "Quality workmanship", text: "Durable construction that serves Malawi for decades." },
    { title: "Integrity", text: "Clear communication and honest dealing with every partner." },
  ],
};

export const services: ServiceDef[] = [
  {
    slug: "civil-works",
    title: "Civil Works",
    short: "Earthworks, concrete works, sewer systems, roads and bridges.",
    description:
      "Comprehensive civil engineering delivered across Malawi â€” from earthworks and concrete structures to sewer systems, roads and bridges. Anek combines disciplined site management with practical engineering to produce infrastructure that lasts.",
    includes: ["Earthworks", "Concrete works", "Sewer systems", "Roads and bridges"],
    image: "/images/services/civil.svg",
    imageAlt: "Illustration of civil engineering works with an excavator and drainage infrastructure",
    order: 1,
    published: true,
  },
  {
    slug: "building-construction",
    title: "Building Construction",
    short: "Commercial buildings, schools and institutional infrastructure.",
    description:
      "Construction of commercial buildings, schools and institutional infrastructure â€” buildings designed for their communities and built to serve for generations.",
    includes: ["Commercial buildings", "Schools", "Institutional infrastructure"],
    image: "/images/services/building.svg",
    imageAlt: "Illustration of a school and institutional building under construction",
    order: 2,
    published: true,
  },
  {
    slug: "steel-container-installations",
    title: "Steel Container Installations",
    short: "Plinth construction and steel container installation.",
    description:
      "Construction of plinths and installation of steel containers for facilities such as data centres â€” precise civil foundations with reliable installation.",
    includes: ["Plinth construction", "Steel container installation"],
    image: "/images/services/container.svg",
    imageAlt: "Illustration of a steel container being installed on a concrete plinth",
    order: 3,
    published: true,
  },
  {
    slug: "road-maintenance",
    title: "Road Maintenance",
    short: "Drainage, grading and road repairs that keep routes passable.",
    description:
      "Routine and preventive road maintenance including drainage, grading and repairs â€” keeping trunk and district roads safe and passable for the communities that depend on them.",
    includes: ["Drainage", "Grading", "Road repairs"],
    image: "/images/services/road.svg",
    imageAlt: "Illustration of road grading and maintenance works",
    order: 4,
    published: true,
  },
  {
    slug: "supply-and-installation",
    title: "Supply and Installation",
    short: "Quarry stone, sand and structural components, supplied and installed.",
    description:
      "Supply of construction materials such as quarry stone, sand and structural components, with installation where required â€” a dependable link in Malawi's construction supply chain.",
    includes: ["Quarry stone", "Sand", "Structural components"],
    image: "/images/services/supply.svg",
    imageAlt: "Illustration of quarry materials and construction supply yard",
    order: 5,
    published: true,
  },
];

export const projects: ProjectDef[] = [
  {
    slug: "lilongwe-water-board-data-center",
    title: "Lilongwe Water Board Data Center",
    category: "Steel Container Installations",
    status: "completed",
    location: "Lilongwe",
    client: "Lilongwe Water Board",
    summary: "Steel container plinth for a data-centre facility.",
    description:
      "Construction of a durable steel container plinth designed to support high-performance data infrastructure for the Lilongwe Water Board Data Center.",
    scope: ["Steel container plinth construction"],
    image: "/images/projects/lwb-data-center.svg",
    imageAlt: "Illustration of a steel container on a concrete plinth at a data-centre site",
    imageKind: "illustration",
    featured: true,
    published: true,
  },
  {
    slug: "sewerage-network-projects",
    title: "Sewerage Network Projects",
    category: "Civil Works",
    status: "completed",
    location: "Malawi",
    summary: "Sewer lines and drainage infrastructure.",
    description:
      "Development of efficient sewerage systems including pipeline installation and drainage infrastructure, supporting healthier communities.",
    scope: ["Sewer pipeline installation", "Drainage infrastructure"],
    image: "/images/projects/sewerage.svg",
    imageAlt: "Illustration of sewer pipeline and drainage works",
    imageKind: "illustration",
    featured: true,
    published: true,
  },
  {
    slug: "girls-secondary-school-chiwembu",
    title: "Girls Secondary School at Chiwembu Village",
    category: "Building Construction",
    status: "completed",
    location: "Chiwembu Village",
    summary: "Construction of a girls' secondary school facility.",
    description:
      "Construction of modern educational facilities aimed at improving access to quality education for girls at Chiwembu Village.",
    scope: ["Educational facility construction"],
    image: "/images/projects/girls-school.svg",
    imageAlt: "Illustration of a girls' secondary school building",
    imageKind: "illustration",
    featured: true,
    published: true,
  },
  {
    slug: "kasungu-trunk-and-district-roads",
    title: "Kasungu Trunk and District Roads",
    category: "Road Maintenance",
    status: "completed",
    location: "Kasungu",
    summary: "Maintenance of trunk and district roads in Kasungu.",
    description:
      "Road maintenance works on trunk and district roads serving Kasungu, including drainage, grading and repairs that keep routes passable.",
    scope: ["Drainage", "Grading", "Road repairs"],
    image: "/images/projects/kasungu-roads.svg",
    imageAlt: "Illustration of road maintenance works in Kasungu",
    imageKind: "illustration",
    featured: true,
    published: true,
  },
];

export const team: TeamDef[] = [
  {
    name: "Andy Koloko",
    role: "Managing Director",
    bio: "Leads strategic direction and ensures high-quality project delivery.",
    image: "/images/team/andy-koloko.svg",
    order: 1,
    published: true,
  },
  {
    name: "Allan Kaukonde",
    role: "Quantity Surveyor",
    bio: "Handles cost estimation and project budgeting efficiently.",
    image: "/images/team/allan-kaukonde.svg",
    order: 2,
    published: true,
  },
  {
    name: "Emmanuel Thawani",
    role: "Contracts Manager",
    bio: "Oversees contracts and ensures compliance and execution.",
    image: "/images/team/emmanuel-thawani.svg",
    order: 3,
    published: true,
  },
  {
    name: "Evance Nkorongo",
    role: "Quantity Surveyor",
    bio: "Manages project costs and financial efficiency.",
    image: "/images/team/evance-nkorongo.svg",
    order: 4,
    published: true,
  },
];

export const testimonials: { quote: string; attribution: string; published: boolean }[] = [];

