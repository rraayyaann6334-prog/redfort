export interface ProjectEntry {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  gallery: { src: string; alt: string }[];
  features: string[];
  aspectClass?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "woven-architectural-pavilion",
    title: "Curved Woven Architectural Pavilion",
    category: "Woven Architectural Structures",
    categorySlug: "woven-structures",
    summary:
      "A sweeping arched canopy featuring layered lattice timber weaving, forming an open-air gathering threshold framed by natural daylight and horizon views.",
    heroImage: "/images/hero-woven-pavilion.webp",
    heroAlt: "Large curved woven timber architectural pavilion photographed at sunset",
    gallery: [
      {
        src: "/images/hero-woven-pavilion.webp",
        alt: "Large curved woven timber architectural pavilion at sunset",
      },
    ],
    features: [
      "Curved lattice timber geometry",
      "Open-span shaded threshold",
      "Natural light filtering through woven ribs",
    ],
  },
  {
    slug: "coastal-pergola-pavilion",
    title: "Illuminated Traditional Pergola Pavilion",
    category: "Traditional Pergola Projects",
    categorySlug: "pergolas",
    summary:
      "A traditional shaded pavilion combining woven natural roofing, rope-bound vertical timber columns, and warm architectural uplighting against a dusk backdrop.",
    heroImage: "/images/traditional-pergola-dusk.webp",
    heroAlt: "Wide dusk view of an illuminated traditional pergola pavilion with rope-bound columns",
    gallery: [
      {
        src: "/images/traditional-pergola-dusk.webp",
        alt: "Wide dusk view of traditional pergola pavilion",
      },
      {
        src: "/images/traditional-pavilion-side.webp",
        alt: "Side elevation of illuminated pergola with rope fencing",
      },
      {
        src: "/images/cladding-sunset-pavilion.webp",
        alt: "Rear elevation with illuminated vertical exterior cladding at sunset",
      },
      {
        src: "/images/cladding-dusk-elevation.webp",
        alt: "Dusk architectural view of timber-clad pavilion and pergola",
      },
    ],
    features: [
      "Traditional woven roofing canopy",
      "Rope-bound architectural columns",
      "Integrated warm exterior uplighting",
      "Vertical timber facade cladding",
    ],
  },
  {
    slug: "beachfront-dining-pavilion",
    title: "Beachfront Hospitality Dining Pavilion",
    category: "Beachfront Outdoor Spaces",
    categorySlug: "beachfront",
    summary:
      "An open-air dining environment pairing draped natural fabric canopies, handwoven pendant lighting, and expansive timber decking overlooking the coastline.",
    heroImage: "/images/intro-dining-pavilion.webp",
    heroAlt: "Beachfront dining pavilion with draped fabric ceiling and woven pendant lights",
    gallery: [
      {
        src: "/images/intro-dining-pavilion.webp",
        alt: "Beachfront dining pavilion interior and coastal view",
      },
      {
        src: "/images/hospitality-dining-finish.webp",
        alt: "Timber decking surface finishing inside the beachfront pavilion",
      },
    ],
    features: [
      "Draped overhead shade sails",
      "Handwoven pendant luminaire composition",
      "Wide-format outdoor timber decking",
    ],
  },
  {
    slug: "curved-beachfront-boardwalk",
    title: "Curved Beachfront Timber Boardwalk",
    category: "Premium Decking",
    categorySlug: "decking",
    summary:
      "A continuous sweeping shoreline promenade constructed with linear outdoor timber decking and natural rope-linked bollard posts.",
    heroImage: "/images/decking-curved-boardwalk.webp",
    heroAlt: "Sweeping curved beachfront timber boardwalk with rope-linked bollard posts",
    gallery: [
      {
        src: "/images/decking-curved-boardwalk.webp",
        alt: "Curved beachfront timber boardwalk overlooking the sand",
      },
      {
        src: "/images/decking-rope-boardwalk.webp",
        alt: "Timber boardwalk edge detailing with natural rope fencing",
      },
      {
        src: "/images/decking-lawn-path.webp",
        alt: "Linear timber decking path curving between lawn and beach sand",
      },
    ],
    features: [
      "Curved coastal boardwalk geometry",
      "Timber bollard posts with rope detailing",
      "Transition zones between sand, stone, and landscape",
    ],
  },
  {
    slug: "mangrove-lookout-walkway",
    title: "Coastal Walkway & Mangrove Lookout Pergola",
    category: "Traditional Pergola Projects",
    categorySlug: "pergolas",
    summary:
      "An elevated timber walkway guiding visitors toward a quiet waterfront pergola built with woven roofing, rope-bound posts, and integrated bench seating.",
    heroImage: "/images/traditional-mangrove-pergola.webp",
    heroAlt: "Coastal timber pergola with rope-bound columns overlooking mangroves and sea",
    gallery: [
      {
        src: "/images/traditional-mangrove-pergola.webp",
        alt: "Coastal pergola overlooking mangrove shoreline",
      },
      {
        src: "/images/traditional-roof-detail.webp",
        alt: "Close-up of woven traditional roofing underside and timber columns",
      },
      {
        src: "/images/decking-coastal-walkway.webp",
        alt: "Elevated coastal timber walkway leading toward shade pergola",
      },
    ],
    features: [
      "Elevated timber access walkway",
      "Woven reed ceiling underside",
      "Rope-bound coastal timber columns",
      "Integrated outdoor timber seating",
    ],
  },
  {
    slug: "beachfront-pool-deck",
    title: "Beachfront Pool Deck & Resort Terrace",
    category: "Premium Decking",
    categorySlug: "decking",
    summary:
      "Refined horizontal timber decking surrounding a sunken beachfront water feature and poolside lounge terrace designed for calm visual continuity.",
    heroImage: "/images/decking-pool-loungers.webp",
    heroAlt: "Luxury beachfront timber pool deck with sunken loungers facing the sea",
    gallery: [
      {
        src: "/images/decking-pool-loungers.webp",
        alt: "Beachfront pool deck with sunken loungers",
      },
      {
        src: "/images/decking-resort-cabanas.webp",
        alt: "Poolside timber shade cabanas and loungers",
      },
    ],
    features: [
      "Flush poolside timber decking",
      "Integrated recessed lounge edges",
      "Direct visual alignment with coastal horizon",
    ],
  },
];

export const DECKING_GALLERY = [
  {
    src: "/images/decking-curved-boardwalk.webp",
    title: "Curved Shoreline Boardwalk",
    caption: "Sweeping linear timber decking with natural rope-linked posts.",
    alt: "Curved beachfront timber boardwalk overlooking the sand and palm trees",
  },
  {
    src: "/images/decking-pool-loungers.webp",
    title: "Beachfront Pool Terrace",
    caption: "Flush-mounted decking framing sunken loungers and coastal views.",
    alt: "Beachfront timber pool deck with sunken loungers",
  },
  {
    src: "/images/decking-coastal-walkway.webp",
    title: "Elevated Coastal Walkway",
    caption: "Approach decking leading toward a mangrove shade pergola.",
    alt: "Elevated coastal timber walkway with custom timber lamp post",
  },
  {
    src: "/images/decking-rope-boardwalk.webp",
    title: "Promenade Edge Detailing",
    caption: "Natural timber posts paired with braided rope perimeter lines.",
    alt: "Timber boardwalk edge detailing with rope fencing",
  },
  {
    src: "/images/decking-resort-cabanas.webp",
    title: "Poolside Lounge Deck",
    caption: "Architectural shade cabanas overlooking open resort waters.",
    alt: "Poolside timber shade cabanas and loungers",
  },
  {
    src: "/images/hospitality-dining-finish.webp",
    title: "Hospitality Floor Finish",
    caption: "Large-scale outdoor decking preparation inside a beachfront pavilion.",
    alt: "Timber decking surface finishing inside beachfront pavilion",
  },
];

export const CRAFTSMANSHIP_HOTSPOTS = [
  {
    id: "woven-roof",
    x: 52,
    y: 22,
    label: "Woven Roof Canopy",
    detail:
      "Layered natural reed and timber ceiling composition creating diffused shade and rhythmic overhead texture.",
  },
  {
    id: "rope-joint",
    x: 82,
    y: 50,
    label: "Rope-Bound Column Joint",
    detail:
      "Traditional natural rope lashing wrapping timber column junctions to express honest coastal craftsmanship.",
  },
  {
    id: "timber-beam",
    x: 24,
    y: 44,
    label: "Exposed Timber Beam",
    detail:
      "Rough-hewn natural timber framing aligned to preserve organic grain variation and warm tonal depth.",
  },
  {
    id: "deck-plinth",
    x: 42,
    y: 84,
    label: "Linear Decking Surface",
    detail:
      "Precision-spaced outdoor timber boards anchored to frame unobstructed shoreline and mangrove sightlines.",
  },
];

export const INDUSTRIES = [
  {
    title: "Hospitality & Resorts",
    description:
      "Outdoor pavilions, beachfront walkways, shade pergolas, and pool terrace architecture designed for memorable guest environments.",
    image: "/images/decking-resort-cabanas.webp",
    alt: "Resort poolside shade cabanas and loungers",
  },
  {
    title: "Restaurants & Beach Clubs",
    description:
      "Open-air dining canopies, timber bars, draped shade structures, and coastal decking tailored to relaxed yet refined atmospheres.",
    image: "/images/intro-dining-pavilion.webp",
    alt: "Beachfront dining pavilion with draped fabric ceiling",
  },
  {
    title: "Residential Villas",
    description:
      "Custom outdoor pergolas, garden decking, privacy fencing, and warm facade cladding crafted to extend interior living outward.",
    image: "/images/detail-timber-door.webp",
    alt: "Handcrafted vertical timber double doors with dark hardware",
  },
  {
    title: "Commercial & Public Spaces",
    description:
      "Durable boardwalks, sculptural woven canopies, shaded seating zones, and architectural timber features for public realms.",
    image: "/images/decking-curved-boardwalk.webp",
    alt: "Curved beachfront timber boardwalk promenade",
  },
  {
    title: "Architects & Developers",
    description:
      "Material supply, custom timber execution, and SAYRUO composite product support for design-led outdoor specifications.",
    image: "/images/cladding-dusk-elevation.webp",
    alt: "Contemporary illuminated timber-clad pavilion elevation at dusk",
  },
];
