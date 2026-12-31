export interface NavItem {
  label: string;
  href: string;
  megaMenu?: {
    eyebrow: string;
    description: string;
    previewImage: string;
    previewAlt: string;
    links: { label: string; href: string; detail: string }[];
  };
}

export const SITE_NAME = "REDFORT";
export const LEGAL_NAME = "REDFORT WOOD WORKS LLC OPC";

export const NAV_ITEMS: NavItem[] = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Traditional Works",
    href: "/traditional-works",
    megaMenu: {
      eyebrow: "Signature Craft",
      description:
        "Woven architectural pavilions, traditional pergolas, timber roofing, and rope-bound coastal columns crafted for enduring outdoor spaces.",
      previewImage: "/images/traditional-pergola-dusk.webp",
      previewAlt: "Illuminated traditional timber pergola with woven roof and rope-bound columns",
      links: [
        {
          label: "Traditional Works Overview",
          href: "/traditional-works",
          detail: "Architectural forms and natural timber structures",
        },
        {
          label: "Woven Architectural Structures",
          href: "/projects?category=woven-structures",
          detail: "Curved woven pavilions and sculptural canopies",
        },
        {
          label: "Pergolas & Shade Structures",
          href: "/projects?category=pergolas",
          detail: "Coastal shade sails, timber roofing, and seating pavilions",
        },
      ],
    },
  },
  {
    label: "Decking",
    href: "/decking",
    megaMenu: {
      eyebrow: "Outdoor Surfaces",
      description:
        "Beachfront boardwalks, resort pool decks, and custom coastal walkways engineered for refined outdoor environments.",
      previewImage: "/images/decking-pool-loungers.webp",
      previewAlt: "Beachfront timber pool deck with sunken loungers overlooking the sea",
      links: [
        {
          label: "Premium Outdoor Decking",
          href: "/decking",
          detail: "Architectural timber decking and boardwalks",
        },
        {
          label: "SAYRUO WPC Decking",
          href: "/sayruo/decking",
          detail: "Wood-plastic composite decking made in Malaysia",
        },
        {
          label: "Decking Projects",
          href: "/projects?category=decking",
          detail: "Selected beachfront and hospitality installations",
        },
      ],
    },
  },
  {
    label: "SAYRUO",
    href: "/sayruo",
    megaMenu: {
      eyebrow: "UAE Stockist · Made in Malaysia",
      description:
        "A contemporary wood-plastic composite material collection supplied through Redfort across four core architectural categories.",
      previewImage: "/images/cladding-sunset-pavilion.webp",
      previewAlt: "Exterior vertical cladding pavilion illuminated at sunset",
      links: [
        {
          label: "Decking",
          href: "/sayruo/decking",
          detail: "Composite outdoor decking boards",
        },
        {
          label: "Wall Cladding",
          href: "/sayruo/cladding",
          detail: "Exterior vertical and horizontal facade cladding",
        },
        {
          label: "Fencing",
          href: "/sayruo/fencing",
          detail: "Architectural perimeter and privacy systems",
        },
        {
          label: "WPC Tubes",
          href: "/sayruo/tubes",
          detail: "Structural-look louver and screen profiles",
        },
      ],
    },
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Resources",
    href: "/resources",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const FOOTER_LINKS = {
  company: [
    { label: "About Redfort", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Industries", href: "/industries" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Traditional Works", href: "/traditional-works" },
    { label: "Premium Decking", href: "/decking" },
    { label: "Woven Structures", href: "/projects/woven-architectural-pavilion" },
    { label: "Pergolas & Shade", href: "/projects/coastal-pergola-pavilion" },
  ],
  sayruo: [
    { label: "SAYRUO Overview", href: "/sayruo" },
    { label: "Decking", href: "/sayruo/decking" },
    { label: "Wall Cladding", href: "/sayruo/cladding" },
    { label: "Fencing", href: "/sayruo/fencing" },
    { label: "WPC Tubes", href: "/sayruo/tubes" },
  ],
  resources: [
    { label: "Technical Resources", href: "/resources" },
    { label: "SAYRUO Brochure", href: "/resources#brochure" },
    { label: "Project Enquiries", href: "/contact" },
  ],
};
