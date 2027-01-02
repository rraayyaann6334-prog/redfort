export interface CameraProfile {
  scale: number;
  rotateX: number;
  rotateY: number;
  entryScale: number;
  entryX: number;
  entryY: number;
}

export interface VillaVariant {
  id: string;
  name: string;
  image: string;
  thumb: string;
  isOriginal?: boolean;
}

export interface VillaCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  originalImage: string;
  x: number;
  y: number;
  camera: CameraProfile;
  variants: VillaVariant[];
}

export const VILLA_MASTER_SRC = "/villa-experience-v3/villa-main.webp";

export const VILLA_CATEGORIES: VillaCategory[] = [
  {
    id: "entrance",
    title: "Traditional Wooden Entrance",
    shortTitle: "Entrance",
    description:
      "Handcrafted carved double doors framed in natural timber poles, palm-leaf thatch, and warm lantern lighting.",
    originalImage: "/villa-experience-v3/entrance.webp",
    x: 50,
    y: 44,
    camera: { scale: 2.8, rotateX: 3.5, rotateY: 0, entryScale: 1.22, entryX: 0, entryY: 3 },
    variants: [
      { id: "original", name: "Original Design", image: "/villa-experience-v3/entrance.webp", thumb: "/villa-experience-v3/entrance.webp", isOriginal: true },
      { id: "heritage-thatch", name: "Heritage Thatch Door", image: "/villa-configurator/entrance/heritage-thatch.webp", thumb: "/villa-configurator/entrance/thumb-heritage-thatch.webp" },
      { id: "warm-lantern", name: "Warm Lantern Entrance", image: "/villa-configurator/entrance/warm-lantern.webp", thumb: "/villa-configurator/entrance/thumb-warm-lantern.webp" },
      { id: "symmetrical-resort", name: "Symmetrical Resort Door", image: "/villa-configurator/entrance/symmetrical-resort.webp", thumb: "/villa-configurator/entrance/thumb-symmetrical-resort.webp" },
      { id: "dark-walnut", name: "Dark Walnut Door", image: "/villa-configurator/entrance/dark-walnut.webp", thumb: "/villa-configurator/entrance/thumb-dark-walnut.webp" },
      { id: "luxury-arch", name: "Luxury Carved Entrance", image: "/villa-configurator/entrance/luxury-arch.webp", thumb: "/villa-configurator/entrance/thumb-luxury-arch.webp" },
      { id: "rustic-garden", name: "Rustic Garden Door", image: "/villa-configurator/entrance/rustic-garden.webp", thumb: "/villa-configurator/entrance/thumb-rustic-garden.webp" },
    ],
  },
  {
    id: "pergola",
    title: "Pergola & Thatching",
    shortTitle: "Pergola",
    description:
      "Covered seating pavilion on the left side of the villa crafted with layered palm-leaf roofing and traditional timber rafters.",
    originalImage: "/villa-experience-v3/pergola.webp",
    x: 28,
    y: 48,
    camera: { scale: 2.75, rotateX: 3, rotateY: -3.5, entryScale: 1.24, entryX: -4, entryY: 2 },
    variants: [
      { id: "original", name: "Original Design", image: "/villa-experience-v3/pergola.webp", thumb: "/villa-experience-v3/pergola.webp", isOriginal: true },
      { id: "barasti-canopy", name: "Barasti Canopy Patio", image: "/villa-configurator/pergola/barasti-canopy.webp", thumb: "/villa-configurator/pergola/thumb-barasti-canopy.webp" },
      { id: "woven-palm", name: "Woven Palm Pergola", image: "/villa-configurator/pergola/woven-palm.webp", thumb: "/villa-configurator/pergola/thumb-woven-palm.webp" },
      { id: "traditional-barasti", name: "Traditional Barasti Pergola", image: "/villa-configurator/pergola/traditional-barasti.webp", thumb: "/villa-configurator/pergola/thumb-traditional-barasti.webp" },
      { id: "layered-thatch", name: "Layered Thatch Pergola", image: "/villa-configurator/pergola/layered-thatch.webp", thumb: "/villa-configurator/pergola/thumb-layered-thatch.webp" },
      { id: "rustic-barasti", name: "Rustic Barasti Canopy", image: "/villa-configurator/pergola/rustic-barasti.webp", thumb: "/villa-configurator/pergola/thumb-rustic-barasti.webp" },
      { id: "rope-bound", name: "Rope-Bound Pergola", image: "/villa-configurator/pergola/rope-bound.webp", thumb: "/villa-configurator/pergola/thumb-rope-bound.webp" },
    ],
  },
  {
    id: "pool-decking",
    title: "Swimming Pool Decking",
    shortTitle: "Pool Deck",
    description:
      "Precision-aligned coastal hardwood decking surrounding the swimming pool terrace.",
    originalImage: "/villa-experience-v3/pool-decking.webp",
    x: 62,
    y: 55,
    camera: { scale: 2.8, rotateX: 4, rotateY: 3, entryScale: 1.22, entryX: 4, entryY: 2 },
    variants: [
      { id: "original", name: "Original Design", image: "/villa-experience-v3/pool-decking.webp", thumb: "/villa-experience-v3/pool-decking.webp", isOriginal: true },
      { id: "golden-pool", name: "Golden Teak", image: "/villa-configurator/pool-decking/golden-pool.webp", thumb: "/villa-configurator/pool-decking/thumb-golden-pool.webp" },
      { id: "warm-honeywood", name: "Warm Honeywood", image: "/villa-configurator/pool-decking/warm-honeywood.webp", thumb: "/villa-configurator/pool-decking/thumb-warm-honeywood.webp" },
      { id: "luxury-resort", name: "Natural Resort Oak", image: "/villa-configurator/pool-decking/luxury-resort.webp", thumb: "/villa-configurator/pool-decking/thumb-luxury-resort.webp" },
      { id: "walnut-deck", name: "Rich Walnut", image: "/villa-configurator/pool-decking/walnut-deck.webp", thumb: "/villa-configurator/pool-decking/thumb-walnut-deck.webp" },
      { id: "light-oak", name: "Light Oak", image: "/villa-configurator/pool-decking/light-oak.webp", thumb: "/villa-configurator/pool-decking/thumb-light-oak.webp" },
      { id: "tropical-oak", name: "Tropical Oak", image: "/villa-configurator/pool-decking/tropical-oak.webp", thumb: "/villa-configurator/pool-decking/thumb-tropical-oak.webp" },
      { id: "gray-washed", name: "Grey Washed", image: "/villa-configurator/pool-decking/gray-washed.webp", thumb: "/villa-configurator/pool-decking/thumb-gray-washed.webp" },
      { id: "cool-grey", name: "Silver Grey", image: "/villa-configurator/pool-decking/cool-grey.webp", thumb: "/villa-configurator/pool-decking/thumb-cool-grey.webp" },
      { id: "reddish-teak", name: "Copper Teak", image: "/villa-configurator/pool-decking/reddish-teak.webp", thumb: "/villa-configurator/pool-decking/thumb-reddish-teak.webp" },
      { id: "warm-teak", name: "Warm Teak", image: "/villa-configurator/pool-decking/warm-teak.webp", thumb: "/villa-configurator/pool-decking/thumb-warm-teak.webp" },
      { id: "espresso-deck", name: "Dark Espresso", image: "/villa-configurator/pool-decking/espresso-deck.webp", thumb: "/villa-configurator/pool-decking/thumb-espresso-deck.webp" },
      { id: "thatched-swing-deck", name: "Coastal Sand Deck", image: "/villa-configurator/pool-decking/thatched-swing-deck.webp", thumb: "/villa-configurator/pool-decking/thumb-thatched-swing-deck.webp" },
    ],
  },
  {
    id: "beach-decking",
    title: "Seaway Boardwalk Decking",
    shortTitle: "Boardwalk",
    description:
      "Central elevated timber boardwalk and platform extending directly towards the sea.",
    originalImage: "/villa-experience-v3/beach-decking.webp",
    x: 50,
    y: 80,
    camera: { scale: 2.65, rotateX: 4.5, rotateY: 0, entryScale: 1.2, entryX: 0, entryY: 4 },
    variants: [
      { id: "original", name: "Original Design", image: "/villa-experience-v3/beach-decking.webp", thumb: "/villa-experience-v3/beach-decking.webp", isOriginal: true },
      { id: "luxury-boardwalk", name: "Luxury Resort Teak", image: "/villa-configurator/beach-decking/luxury-boardwalk.webp", thumb: "/villa-configurator/beach-decking/thumb-luxury-boardwalk.webp" },
      { id: "teak-boardwalk", name: "Classic Teak", image: "/villa-configurator/beach-decking/teak-boardwalk.webp", thumb: "/villa-configurator/beach-decking/thumb-teak-boardwalk.webp" },
      { id: "golden-oak", name: "Golden Oak", image: "/villa-configurator/beach-decking/golden-oak.webp", thumb: "/villa-configurator/beach-decking/thumb-golden-oak.webp" },
      { id: "golden-hour", name: "Honey Brown", image: "/villa-configurator/beach-decking/golden-hour.webp", thumb: "/villa-configurator/beach-decking/thumb-golden-hour.webp" },
      { id: "dusk-boardwalk", name: "Aged Dusk Timber", image: "/villa-configurator/beach-decking/dusk-boardwalk.webp", thumb: "/villa-configurator/beach-decking/thumb-dusk-boardwalk.webp" },
      { id: "symmetrical-boardwalk", name: "Coastal Sand", image: "/villa-configurator/beach-decking/symmetrical-boardwalk.webp", thumb: "/villa-configurator/beach-decking/thumb-symmetrical-boardwalk.webp" },
      { id: "weathered-grey", name: "Weathered Grey", image: "/villa-configurator/beach-decking/weathered-grey.webp", thumb: "/villa-configurator/beach-decking/thumb-weathered-grey.webp" },
      { id: "dark-wood", name: "Dark Walnut", image: "/villa-configurator/beach-decking/dark-wood.webp", thumb: "/villa-configurator/beach-decking/thumb-dark-wood.webp" },
      { id: "sunset-boardwalk", name: "Warm Sunset Cedar", image: "/villa-configurator/beach-decking/sunset-boardwalk.webp", thumb: "/villa-configurator/beach-decking/thumb-sunset-boardwalk.webp" },
      { id: "golden-cedar", name: "Golden Cedar", image: "/villa-configurator/beach-decking/golden-cedar.webp", thumb: "/villa-configurator/beach-decking/thumb-golden-cedar.webp" },
      { id: "merbau-dusk", name: "Rich Merbau", image: "/villa-configurator/beach-decking/merbau-dusk.webp", thumb: "/villa-configurator/beach-decking/thumb-merbau-dusk.webp" },
      { id: "entrance-walk", name: "Natural Barasti Walk", image: "/villa-configurator/beach-decking/entrance-walk.webp", thumb: "/villa-configurator/beach-decking/thumb-entrance-walk.webp" },
    ],
  },
  {
    id: "barasti-fencing",
    title: "Barasti Fencing",
    shortTitle: "Fencing",
    description:
      "Traditional woven palm-stem fencing along the front of the property with glowing architectural lanterns.",
    originalImage: "/villa-experience-v3/barasti-fencing.webp",
    x: 36,
    y: 66,
    camera: { scale: 2.7, rotateX: 2.5, rotateY: -2.5, entryScale: 1.22, entryX: -3, entryY: 3 },
    variants: [
      { id: "original", name: "Original Design", image: "/villa-experience-v3/barasti-fencing.webp", thumb: "/villa-experience-v3/barasti-fencing.webp", isOriginal: true },
      { id: "bamboo-lantern", name: "Lantern Bamboo Fence", image: "/villa-configurator/barasti-fencing/bamboo-lantern.webp", thumb: "/villa-configurator/barasti-fencing/thumb-bamboo-lantern.webp" },
      { id: "rustic-bamboo", name: "Rustic Garden Fence", image: "/villa-configurator/barasti-fencing/rustic-bamboo.webp", thumb: "/villa-configurator/barasti-fencing/thumb-rustic-bamboo.webp" },
      { id: "woven-gate", name: "Woven Bamboo Gate", image: "/villa-configurator/barasti-fencing/woven-gate.webp", thumb: "/villa-configurator/barasti-fencing/thumb-woven-gate.webp" },
      { id: "tropical-bamboo", name: "Classic Barasti Screen", image: "/villa-configurator/barasti-fencing/tropical-bamboo.webp", thumb: "/villa-configurator/barasti-fencing/thumb-tropical-bamboo.webp" },
      { id: "woven-reed", name: "Woven Reed & Greenery", image: "/villa-configurator/barasti-fencing/woven-reed.webp", thumb: "/villa-configurator/barasti-fencing/thumb-woven-reed.webp" },
      { id: "rustic-reed", name: "Heritage Reed Fence", image: "/villa-configurator/barasti-fencing/rustic-reed.webp", thumb: "/villa-configurator/barasti-fencing/thumb-rustic-reed.webp" },
    ],
  },
  {
    id: "cabana-swing",
    title: "Cabana Swing",
    shortTitle: "Swing",
    description:
      "Suspended wooden swing underneath the thatched canopy nestled beside the villa pool.",
    originalImage: "/villa-experience-v3/cabana-swing.webp",
    x: 78,
    y: 48,
    camera: { scale: 2.9, rotateX: 3, rotateY: 4, entryScale: 1.26, entryX: 5, entryY: 2 },
    variants: [
      { id: "original", name: "Original Design", image: "/villa-experience-v3/cabana-swing.webp", thumb: "/villa-experience-v3/cabana-swing.webp", isOriginal: true },
      { id: "poolside-retreat", name: "Classic Poolside Swing", image: "/villa-configurator/cabana-swing/poolside-retreat.webp", thumb: "/villa-configurator/cabana-swing/thumb-poolside-retreat.webp" },
      { id: "resort-patio", name: "Resort Patio Swing", image: "/villa-configurator/cabana-swing/resort-patio.webp", thumb: "/villa-configurator/cabana-swing/thumb-resort-patio.webp" },
      { id: "rustic-luxury", name: "Rustic Luxury Swing", image: "/villa-configurator/cabana-swing/rustic-luxury.webp", thumb: "/villa-configurator/cabana-swing/thumb-rustic-luxury.webp" },
      { id: "architectural-swing", name: "Architectural Timber Swing", image: "/villa-configurator/cabana-swing/architectural-swing.webp", thumb: "/villa-configurator/cabana-swing/thumb-architectural-swing.webp" },
      { id: "swing-gazebo", name: "Thatched Swing Gazebo", image: "/villa-configurator/cabana-swing/swing-gazebo.webp", thumb: "/villa-configurator/cabana-swing/thumb-swing-gazebo.webp" },
      { id: "dusk-swing", name: "Dusk Canopy Swing", image: "/villa-configurator/cabana-swing/dusk-swing.webp", thumb: "/villa-configurator/cabana-swing/thumb-dusk-swing.webp" },
    ],
  },
];
