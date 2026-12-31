export interface SayruoCategory {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  applications: string[];
  availabilityNote: string;
}

export const SAYRUO_CATEGORIES: SayruoCategory[] = [
  {
    slug: "decking",
    title: "SAYRUO Decking",
    shortTitle: "Decking",
    subtitle: "Wood-Plastic Composite Outdoor Flooring",
    description:
      "Composite decking profiles made in Malaysia and stocked by Redfort in the UAE for contemporary terraces, boardwalks, and poolside environments.",
    image: "/images/decking-pool-loungers.webp",
    imageAlt: "Contemporary outdoor decking overlooking the beach",
    applications: [
      "Poolside terraces",
      "Coastal walkways & boardwalks",
      "Hospitality outdoor lounges",
      "Residential garden decks",
    ],
    availabilityNote:
      "Official profile dimensions, finish swatches, and warranty conditions will be added upon receipt of the SAYRUO PDF brochure.",
  },
  {
    slug: "cladding",
    title: "SAYRUO Wall Cladding",
    shortTitle: "Wall Cladding",
    subtitle: "Exterior Architectural Facade Profiles",
    description:
      "Modern composite wall cladding designed to introduce warm timber-inspired vertical and horizontal rhythm to contemporary exteriors.",
    image: "/images/cladding-sunset-pavilion.webp",
    imageAlt: "Illuminated exterior vertical wall cladding pavilion at sunset",
    applications: [
      "Feature building facades",
      "Hospitality exterior walls",
      "Outdoor pavilion elevations",
      "Landscape architectural screens",
    ],
    availabilityNote:
      "Official profile dimensions, finish swatches, and warranty conditions will be added upon receipt of the SAYRUO PDF brochure.",
  },
  {
    slug: "fencing",
    title: "SAYRUO Fencing",
    shortTitle: "Fencing",
    subtitle: "Perimeter & Privacy Boundary Systems",
    description:
      "Clean-lined composite fencing solutions suited for coastal promenades, villa perimeters, and landscaped outdoor zones.",
    image: "/images/detail-fencing-posts.webp",
    imageAlt: "Architectural perimeter fencing and timber boardwalk",
    applications: [
      "Residential villa boundaries",
      "Coastal & promenade borders",
      "Pool & garden enclosures",
      "Commercial outdoor zoning",
    ],
    availabilityNote:
      "Official profile dimensions, finish swatches, and warranty conditions will be added upon receipt of the SAYRUO PDF brochure.",
  },
  {
    slug: "tubes",
    title: "SAYRUO WPC Tubes",
    shortTitle: "WPC Tubes",
    subtitle: "Architectural Louver & Screen Profiles",
    description:
      "Versatile wood-plastic composite tube profiles intended for pergolas, architectural screens, overhead battens, and shaded outdoor structures.",
    image: "/images/detail-tubes-pergola.webp",
    imageAlt: "Architectural timber pergola framing and exterior battens",
    applications: [
      "Pergola rafters & battens",
      "Vertical privacy screens",
      "Exterior architectural louvers",
      "Canopy & shade detailing",
    ],
    availabilityNote:
      "Official profile dimensions, finish swatches, and warranty conditions will be added upon receipt of the SAYRUO PDF brochure.",
  },
];
