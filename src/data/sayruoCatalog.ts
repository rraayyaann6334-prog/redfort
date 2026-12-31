import rawProducts from "./sayruoProducts.json";
import rawResources from "./sayruoResources.json";

export type SayruoCategorySlug =
  | "decking"
  | "cladding"
  | "fencing"
  | "tubes"
  | "accessories";

export interface SayruoProduct {
  id: string;
  code: string;
  category: SayruoCategorySlug;
  group: string;
  dimensions: string | null;
  brochurePage: number;
  image: string;
  diagram: string | null;
}

export interface SayruoResource {
  category: string;
  brochurePage: number;
  image: string;
}

export const SAYRUO_PRODUCTS = rawProducts as SayruoProduct[];
export const SAYRUO_RESOURCES = rawResources as SayruoResource[];

export const SAYRUO_META = {
  brand: "SAYRUO",
  tagline: "Nature Inspired. Engineered for Living.",
  origin: "Made in Malaysia",
  manufacturer: "Sinon Bosen Group Holding Sdn Bhd",
  factoryAddress:
    "No. 11, Jalan TIAJ 3/2/1, Taman Industry Alam Jaya II, 42300 Bandar Puncak Alam, Selangor, Malaysia",
  stockist: "REDFORT Wood Works LLC OPC",
  stockistAddress: "P.O. Box 108211, Abu Dhabi, United Arab Emirates",
  tel: "+971 2 555 1336",
  mobile: "0508470065",
  email: "harison@redfort.ae",
  website: "www.redfortuae.com",
  catalogPdf: "/sayruo/catalogue.pdf",
  warrantyNote:
    "*25-year warranty applies to co-extruded products only. Terms and conditions apply.",
};

export const SAYRUO_COLLECTIONS = [
  {
    number: "01",
    slug: "decking" as const,
    title: "Decking",
    subtitle: "Hollow and solid profiles for outdoor terraces.",
    image: "/sayruo/covers/decking.webp",
    imageAlt: "SAYRUO outdoor decking architectural concept",
    profileCount: SAYRUO_PRODUCTS.filter((p) => p.category === "decking").length,
    pageRange: "pp. 07–13",
  },
  {
    number: "02",
    slug: "cladding" as const,
    title: "Wall Cladding",
    subtitle: "Flat and fluted profiles for exterior surfaces.",
    image: "/sayruo/covers/cladding.webp",
    imageAlt: "SAYRUO exterior wall cladding architectural concept",
    profileCount: SAYRUO_PRODUCTS.filter((p) => p.category === "cladding").length,
    pageRange: "pp. 14–19",
  },
  {
    number: "03",
    slug: "fencing" as const,
    title: "Fencing",
    subtitle: "Boards, posts and rails for private garden boundaries.",
    image: "/sayruo/covers/fencing.webp",
    imageAlt: "SAYRUO composite fencing architectural concept",
    profileCount: SAYRUO_PRODUCTS.filter((p) => p.category === "fencing").length,
    pageRange: "pp. 20–24",
  },
  {
    number: "04",
    slug: "tubes" as const,
    title: "WPC Tubes",
    subtitle: "Square and rectangular profiles for architectural screens.",
    image: "/sayruo/covers/tubes.webp",
    imageAlt: "SAYRUO WPC tubes and louvers architectural concept",
    profileCount: SAYRUO_PRODUCTS.filter((p) => p.category === "tubes").length,
    pageRange: "pp. 25–29",
  },
];

export const SAYRUO_FINISHES = SAYRUO_RESOURCES.filter(
  (r) => r.category === "finishes"
);
export const SAYRUO_INSTALLATION_IMAGES = SAYRUO_RESOURCES.filter(
  (r) => r.category === "installation"
);
export const SAYRUO_STANDARDS = {
  management: ["ISO 9001", "ISO 14001", "ISO 45001"],
  sourcing: ["FSC", "MyHIJAU", "BSCI"],
  testing: ["CE", "REACH", "SGS", "Intertek"],
};
