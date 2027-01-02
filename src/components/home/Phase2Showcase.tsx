"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { SAYRUO_PRODUCTS } from "@/data/sayruoCatalog";

gsap.registerPlugin(ScrollTrigger);

interface ServiceCategory {
  id: string;
  label: string;
  shortLabel?: string;
  featuredTitle: string;
  description: string;
  ctaLabel: string;
  heroImage: string;
  heroAlt: string;
  featuredImage: string;
  featuredAlt: string;
  gallery: { src: string; alt: string }[];
  applications: string[];
  materials: string[];
  icon: (props: { className?: string }) => React.ReactNode;
}

const SERVICES: ServiceCategory[] = [
  {
    id: "traditional-works",
    label: "Traditional Works",
    featuredTitle: "Traditional Works",
    description:
      "Authentic Arabian wooden craftsmanship, including Barasti structures, palm-leaf shelters and traditional outdoor spaces that reflect timeless character.",
    ctaLabel: "Explore Traditional Works",
    heroImage: "/images/phase2/royal-barasti-villa.webp",
    heroAlt: "Royal traditional Barasti villa with carved wooden entrance, thatched pergola, cabana swing, swimming pool and timber decking",
    featuredImage: "/images/phase2/detail-heritage-rope.webp",
    featuredAlt: "Close-up of traditional rope-binding and timber joinery",
    gallery: [
      { src: "/images/traditional-pergola-dusk.webp", alt: "Illuminated traditional pergola pavilion at dusk" },
      { src: "/images/traditional-mangrove-pergola.webp", alt: "Coastal timber pergola overlooking mangroves" },
      { src: "/images/phase2/detail-heritage-rope.webp", alt: "Traditional rope-bound timber column detail" },
      { src: "/images/traditional-beach-shade.webp", alt: "Timber-framed beach shade structures" },
    ],
    applications: [
      "Barasti-inspired coastal pavilions",
      "Traditional shade shelters & majlis canopies",
      "Rope-bound timber columns & heritage detailing",
      "Handcrafted carved wooden entrances",
    ],
    materials: ["Natural timber poles", "Woven palm-leaf thatch", "Braided natural rope"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M5 14L18 6l13 8" />
        <path d="M8 12v14M28 12v14M4 26h28" />
        <path d="M18 6v20M12 14v12M24 14v12" />
      </svg>
    ),
  },
  {
    id: "pergolas",
    label: "Pergolas",
    featuredTitle: "Pergolas & Shade Structures",
    description:
      "Traditional and contemporary pergolas designed for coastal terraces, pool decks, hospitality lounges and shaded garden retreats.",
    ctaLabel: "Explore Pergolas",
    heroImage: "/images/services/02-pergolas.webp",
    heroAlt: "Concept visualization of luxury timber pergolas and shade structures",
    featuredImage: "/images/services/02-pergolas.webp",
    featuredAlt: "Side elevation of illuminated pergola with rope fencing",
    gallery: [
      { src: "/images/traditional-pergola-dusk.webp", alt: "Wide dusk view of pergola pavilion" },
      { src: "/images/traditional-pavilion-side.webp", alt: "Side elevation of timber pergola" },
      { src: "/images/traditional-mangrove-pergola.webp", alt: "Mangrove lookout pergola" },
      { src: "/images/decking-resort-cabanas.webp", alt: "Poolside timber shade cabanas" },
    ],
    applications: ["Poolside shade pergolas", "Hospitality dining canopies", "Residential garden pavilions", "Beachfront cabanas"],
    materials: ["Seasoned natural timber", "Draped shade fabric", "WPC architectural battens"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M4 9h28M6 9v17M30 9v17M6 13h24" />
        <path d="M12 6v3M18 6v3M24 6v3" />
      </svg>
    ),
  },
  {
    id: "thatching",
    label: "Thatching",
    featuredTitle: "Natural Thatching & Roofing",
    description:
      "Layered palm-leaf and woven reed roofing crafted to soften sunlight, reduce heat glare and add authentic organic texture overhead.",
    ctaLabel: "Explore Thatching",
    heroImage: "/images/services/03-thatching.webp",
    heroAlt: "Concept visualization of natural palm-leaf thatching and roofing",
    featuredImage: "/images/services/03-thatching.webp",
    featuredAlt: "Traditional woven reed roofing underside detail",
    gallery: [
      { src: "/images/traditional-roof-detail.webp", alt: "Woven roofing ceiling underside" },
      { src: "/images/traditional-mangrove-pergola.webp", alt: "Thatched coastal pergola" },
      { src: "/images/phase2/villa-courtyard-alt.webp", alt: "Thatched courtyard cabana" },
      { src: "/images/traditional-pergola-dusk.webp", alt: "Illuminated thatched roof edge" },
    ],
    applications: ["Coastal shelter roofs", "Gazebo & cabana canopies", "Hospitality walkway shade", "Heritage roof accents"],
    materials: ["Natural palm-leaf thatch", "Woven reed mats", "Timber batten substructure"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M18 8L4 22h28L18 8z" />
        <path d="M18 8l-6 14M18 8l6 14M18 8v14" />
      </svg>
    ),
  },
  {
    id: "decking",
    label: "Decking",
    featuredTitle: "Premium Outdoor Decking",
    description:
      "Precision-installed timber and SAYRUO wood-plastic composite decking for poolside terraces, beachfront boardwalks and refined outdoor walkways.",
    ctaLabel: "Explore Decking",
    heroImage: "/images/services/04-decking.webp",
    heroAlt: "Concept visualization of premium outdoor wooden and WPC decking",
    featuredImage: "/images/services/04-decking.webp",
    featuredAlt: "Close-up of wooden decking boards showcasing alignment and grain",
    gallery: [
      { src: "/images/decking-curved-boardwalk.webp", alt: "Curved beachfront timber boardwalk" },
      { src: "/images/decking-pool-loungers.webp", alt: "Luxury beachfront pool terrace" },
      { src: "/images/phase2/detail-precision-decking.webp", alt: "Decking board alignment detail" },
      { src: "/images/decking-coastal-walkway.webp", alt: "Elevated coastal timber walkway" },
    ],
    applications: ["Poolside terraces", "Beachfront promenades", "Resort lounge decks", "Private villa gardens"],
    materials: ["Natural hardwood decking", "SAYRUO WPC decking (Made in Malaysia)"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M5 18l13-7 13 7-13 7-13-7z" />
        <path d="M10 15.5l13 7M14 13.3l13 7M5 22l13 7 13-7" />
      </svg>
    ),
  },
  {
    id: "cladding",
    label: "Cladding",
    featuredTitle: "Architectural Wall Cladding",
    description:
      "Vertical and horizontal timber and composite facade cladding introducing crisp architectural rhythm, depth and warm natural tone.",
    ctaLabel: "Explore Cladding",
    heroImage: "/images/services/05-cladding.webp",
    heroAlt: "Concept visualization of architectural wooden wall cladding",
    featuredImage: "/images/services/05-cladding.webp",
    featuredAlt: "Contemporary vertical wooden wall cladding with palm shadows",
    gallery: [
      { src: "/images/phase2/detail-innovation-cladding.webp", alt: "Slatted vertical timber wall cladding" },
      { src: "/images/cladding-sunset-pavilion.webp", alt: "Sunset illuminated exterior cladding" },
      { src: "/images/cladding-dusk-elevation.webp", alt: "Dusk elevation of timber-clad pavilion" },
      { src: "/images/detail-timber-bar.webp", alt: "Timber-clad outdoor hospitality bar" },
    ],
    applications: ["Exterior feature façades", "Hospitality pavilion walls", "Privacy feature panels", "Outdoor bar & counter fronts"],
    materials: ["Solid timber cladding", "SAYRUO WPC wall cladding"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <rect x="7" y="6" width="4" height="20" />
        <rect x="13" y="6" width="4" height="20" />
        <rect x="19" y="6" width="4" height="20" />
        <rect x="25" y="6" width="4" height="20" />
      </svg>
    ),
  },
  {
    id: "fencing",
    label: "Fencing",
    featuredTitle: "Fencing & Privacy Screens",
    description:
      "Traditional wooden fencing, decorative partitions, natural rope-linked coastal borders and contemporary WPC privacy screens.",
    ctaLabel: "Explore Fencing",
    heroImage: "/images/services/06-fencing.webp",
    heroAlt: "Concept visualization of traditional wooden fencing and privacy screens",
    featuredImage: "/images/services/06-fencing.webp",
    featuredAlt: "Rope-linked timber perimeter fencing",
    gallery: [
      { src: "/images/decking-rope-boardwalk.webp", alt: "Coastal rope fencing and timber posts" },
      { src: "/images/decking-curved-boardwalk.webp", alt: "Curved boardwalk bollard perimeter" },
      { src: "/images/phase2/villa-courtyard-main.webp", alt: "Privacy timber fencing behind garden cabana" },
      { src: "/images/detail-timber-door.webp", alt: "Handcrafted timber gate and double doors" },
    ],
    applications: ["Coastal promenade borders", "Residential villa boundaries", "Garden privacy partitions", "Poolside enclosures"],
    materials: ["Natural timber posts & rope", "Traditional reed screening", "SAYRUO WPC fencing"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M6 26V11l2.5-3 2.5 3v15M15.5 26V11l2.5-3 2.5 3v15M25 26V11l2.5-3 2.5 3v15" />
        <path d="M4 16h28M4 22h28" />
      </svg>
    ),
  },
  {
    id: "tubes-sayruo",
    label: "Tubes",
    shortLabel: "(SAYRUO)",
    featuredTitle: "WPC Tubes (SAYRUO)",
    description:
      "Versatile wood-plastic composite tube profiles made in Malaysia and stocked by REDFORT in the UAE for louvers, battens and privacy screens.",
    ctaLabel: "Explore SAYRUO Tubes",
    heroImage: "/images/services/07-tubes-sayruo.webp",
    heroAlt: "Concept visualization of SAYRUO WPC tube profiles and louvers",
    featuredImage: "/images/services/07-tubes-sayruo.webp",
    featuredAlt: "Linear architectural tube and batten framing",
    gallery: [
      { src: "/images/detail-tubes-pergola.webp", alt: "Architectural pergola rafters and battens" },
      { src: "/images/phase2/detail-innovation-cladding.webp", alt: "Vertical screen rhythm" },
      { src: "/images/cladding-dusk-elevation.webp", alt: "Contemporary pavilion elevation" },
      { src: "/images/cladding-sunset-pavilion.webp", alt: "Exterior vertical facade illumination" },
    ],
    applications: ["Pergola rafters & battens", "Vertical privacy louvers", "Facade shading screens", "Decorative ceiling slats"],
    materials: ["SAYRUO WPC Tubes (Made in Malaysia · UAE Stockist)"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M7 20l15-10 7 4-15 10-7-4z" />
        <path d="M7 20v4l7 4 15-10v-4" />
      </svg>
    ),
  },
  {
    id: "timber-structures",
    label: "Timber Structures",
    featuredTitle: "Custom Timber Structures",
    description:
      "Elevated coastal walkways, sweeping curved boardwalks, timber bridges, balustrades and custom outdoor architectural frames.",
    ctaLabel: "Explore Structures",
    heroImage: "/images/services/08-timber-structures.webp",
    heroAlt: "Concept visualization of custom outdoor timber structures",
    featuredImage: "/images/services/08-timber-structures.webp",
    featuredAlt: "Curved lattice timber structure",
    gallery: [
      { src: "/images/hero-woven-pavilion.webp", alt: "Sculptural curved woven timber pavilion" },
      { src: "/images/decking-curved-boardwalk.webp", alt: "Curved shoreline timber boardwalk" },
      { src: "/images/decking-coastal-walkway.webp", alt: "Elevated coastal walkway" },
      { src: "/images/traditional-water-swings.webp", alt: "Coastal timber water swing structure" },
    ],
    applications: ["Curved woven pavilions", "Boardwalks & bridges", "Coastal lookout platforms", "Custom timber balustrades"],
    materials: ["Engineered outdoor timber", "Natural roundwood poles", "Traditional joinery & lashings"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M4 22c5-8 23-8 28 0" />
        <path d="M4 16c5-8 23-8 28 0" />
        <path d="M9 14v8M18 11v9M27 14v8" />
      </svg>
    ),
  },
  {
    id: "ceilings",
    label: "Ceilings",
    featuredTitle: "Decorative Timber Ceilings",
    description:
      "Warm overhead timber paneling, woven reed ceiling inlays and architectural soffits crafted to elevate indoor-outdoor transitions.",
    ctaLabel: "Explore Ceilings",
    heroImage: "/images/services/09-ceilings.webp",
    heroAlt: "Concept visualization of decorative architectural timber ceilings",
    featuredImage: "/images/services/09-ceilings.webp",
    featuredAlt: "Hospitality pavilion ceiling with draped fabric and woven pendants",
    gallery: [
      { src: "/images/traditional-roof-detail.webp", alt: "Woven reed ceiling underside" },
      { src: "/images/intro-dining-pavilion.webp", alt: "Draped ceiling with woven lighting" },
      { src: "/images/hospitality-dining-finish.webp", alt: "Open-air pavilion overhead structure" },
      { src: "/images/traditional-mangrove-pergola.webp", alt: "Coastal timber ceiling beams" },
    ],
    applications: ["Pergola soffits & undersides", "Hospitality dining pavilions", "Villa terrace ceilings", "Custom feature inlays"],
    materials: ["Woven natural reed", "Timber slats & beams", "Draped natural textiles"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M5 10h26M8 14h20M11 18h14M14 22h8" />
      </svg>
    ),
  },
  {
    id: "outdoor-living",
    label: "Outdoor Living",
    featuredTitle: "Outdoor Living Spaces",
    description:
      "Thatched cabanas, suspended wooden daybeds, shaded beachfront seating, outdoor timber bars and refined resort living environments.",
    ctaLabel: "Explore Outdoor Living",
    heroImage: "/images/services/10-outdoor-living.webp",
    heroAlt: "Concept visualization of luxury outdoor living spaces and cabanas",
    featuredImage: "/images/services/10-outdoor-living.webp",
    featuredAlt: "Beachfront hospitality dining pavilion",
    gallery: [
      { src: "/images/phase2/villa-courtyard-alt.webp", alt: "Courtyard cabana and lounge deck" },
      { src: "/images/intro-dining-pavilion.webp", alt: "Beachfront dining pavilion" },
      { src: "/images/detail-timber-bar.webp", alt: "Outdoor timber hospitality bar" },
      { src: "/images/detail-shaded-seating.webp", alt: "Shaded beachfront picnic seating" },
    ],
    applications: ["Cabanas & suspended daybeds", "Beachfront dining lounges", "Outdoor bars & counters", "Poolside seating decks"],
    materials: ["Natural solid timber", "Handwoven pendant lighting", "Outdoor performance fabrics"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M6 12h24M9 12v14M27 12v14" />
        <rect x="12" y="19" width="12" height="3.5" />
      </svg>
    ),
  },
  {
    id: "play-structures",
    label: "Play Structures",
    featuredTitle: "Timber Play Structures",
    description:
      "Natural coastal timber swings, shaded outdoor recreation elements and organic wooden features tailored to resorts and family spaces.",
    ctaLabel: "Explore Play Structures",
    heroImage: "/images/services/11-play-structures.webp",
    heroAlt: "Concept visualization of natural timber play structures",
    featuredImage: "/images/services/11-play-structures.webp",
    featuredAlt: "Rope-bound timber swing structure",
    gallery: [
      { src: "/images/traditional-water-swings.webp", alt: "Timber water swings in turquoise shallows" },
      { src: "/images/detail-surfboard-showers.webp", alt: "Custom surfboard timber outdoor showers" },
      { src: "/images/detail-beach-showers.webp", alt: "Beachfront wooden outdoor showers" },
      { src: "/images/traditional-beach-shade.webp", alt: "Shaded coastal activity zone" },
    ],
    applications: ["Coastal rope swings", "Resort beach features", "Outdoor timber shower stations", "Natural family recreation areas"],
    materials: ["Rounded outdoor timber", "Heavy braided natural rope", "Weather-finished timber planks"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M8 26l6-17 6 17M10 19h8M20 15h4l5 11" />
        <path d="M14 9h10v6" />
      </svg>
    ),
  },
  {
    id: "bespoke-solutions",
    label: "Bespoke Solutions",
    featuredTitle: "Bespoke Wooden Solutions",
    description:
      "Customized architectural timber features, statement doors, sculpted canopies and integrated outdoor concepts tailored to each project brief.",
    ctaLabel: "Explore Bespoke Solutions",
    heroImage: "/images/services/12-bespoke-solutions.webp",
    heroAlt: "Concept visualization of bespoke wooden architectural solutions",
    featuredImage: "/images/services/12-bespoke-solutions.webp",
    featuredAlt: "Custom sculptural surfboard wooden outdoor showers",
    gallery: [
      { src: "/images/detail-timber-door.webp", alt: "Handcrafted solid timber double doors" },
      { src: "/images/detail-surfboard-showers.webp", alt: "Custom surfboard wooden showers" },
      { src: "/images/hero-woven-pavilion.webp", alt: "Custom woven curved pavilion" },
      { src: "/images/cladding-sunset-pavilion.webp", alt: "Custom illuminated timber pavilion" },
    ],
    applications: ["Statement timber doors", "Sculptural outdoor showers", "Custom architectural pavilions", "Integrated landscape woodwork"],
    materials: ["Selected natural timbers", "Hand-finished ironwork", "SAYRUO composite profiles"],
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" fill="none" stroke="currentColor" strokeWidth="1.25" className={className} aria-hidden="true">
        <path d="M10 24L26 8M12 8l14 16" />
        <circle cx="18" cy="16" r="2.2" />
      </svg>
    ),
  },
];

export function Phase2Showcase() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>("traditional-works");
  const [galleryOffset, setGalleryOffset] = useState<number>(0);
  const [detailOpen, setDetailOpen] = useState<boolean>(false);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [lightboxVisible, setLightboxVisible] = useState<boolean>(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const savedScrollYRef = useRef<number>(0);

  const openLightbox = (photo: { src: string; alt: string }) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    savedScrollYRef.current = window.scrollY;
    setLightboxImage(photo);
    requestAnimationFrame(() => setLightboxVisible(true));
  };

  const closeLightbox = () => {
    setLightboxVisible(false);
    window.setTimeout(() => {
      setLightboxImage(null);
      window.scrollTo({ top: savedScrollYRef.current, behavior: "instant" as ScrollBehavior });
      lastFocusedRef.current?.focus();
    }, 250);
  };

  useEffect(() => {
    if (!lightboxImage) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxImage]);

  const activeIndex = SERVICES.findIndex((s) => s.id === activeId);
  const service = SERVICES[activeIndex] || SERVICES[0];

  // Preload adjacent service images to prevent white flashes or delays on switch
  useEffect(() => {
    const indices = [
      (activeIndex + 1) % SERVICES.length,
      (activeIndex - 1 + SERVICES.length) % SERVICES.length,
      (activeIndex + 2) % SERVICES.length,
    ];
    indices.forEach((idx) => {
      const preloadImg = new window.Image();
      preloadImg.decoding = "async";
      preloadImg.src = SERVICES[idx].heroImage;
    });
  }, [activeIndex]);

  const handleSelectService = (id: string) => {
    setActiveId(id);
    setGalleryOffset(0);
  };

  const rotateGallery = (dir: "prev" | "next") => {
    const len = service.gallery.length;
    setGalleryOffset((prev) =>
      dir === "next" ? (prev + 1) % len : (prev - 1 + len) % len
    );
  };

  const visibleGallery = [0, 1, 2].map(
    (i) => service.gallery[(galleryOffset + i) % service.gallery.length]
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".ws-hero-media", {
        clipPath: "inset(0% 6% 0% 0%)",
        duration: 1.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ws-top-showcase",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".ws-title-line", {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ws-top-showcase",
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".ws-nav-item", {
        y: 12,
        opacity: 0,
        duration: 0.55,
        stagger: 0.035,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".ws-service-nav",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".ws-featured-panel", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ws-featured-panel",
          start: "top 86%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="The Art of Wooden Craftsmanship"
      className="relative z-20 w-full overflow-x-clip text-[#352219]"
      style={{
        backgroundColor: "#F8EFE2",
        backgroundImage:
          "radial-gradient(ellipse at 82% 18%, rgba(234,217,194,0.75) 0%, rgba(248,239,226,0) 58%), radial-gradient(ellipse at 12% 90%, rgba(234,217,194,0.45) 0%, rgba(248,239,226,0) 55%)",
      }}
    >
      {/* =========================================================
          PAGE 02 — THE ART OF WOODEN CRAFTSMANSHIP + 12 CATEGORY TABS
          One complete full-screen viewport on desktop (accounting for 80px navbar)
          ========================================================= */}
      <div className="w-full lg:h-[100svh] lg:min-h-[680px] flex flex-col pt-0 lg:pt-20">
        <div className="ws-top-showcase relative flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Architectural Photograph — Stacked 600ms Cinematic Crossfade */}
          <div className="ws-hero-media relative lg:col-span-8 h-[260px] sm:h-[380px] lg:h-full overflow-hidden bg-[#EAD9C2]">
          {SERVICES.map((item) => {
            const isActive = item.id === activeId;
            return (
              <Image
                key={item.id}
                src={item.heroImage}
                alt={item.heroAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 67vw"
                className={`object-cover object-center transition-opacity duration-[600ms] ease-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              />
            );
          })}
          {/* Seamless soft fade into Warm Cream on the right (desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-48 pointer-events-none z-20"
            style={{
              background:
                "linear-gradient(90deg, rgba(248,239,226,0) 0%, rgba(248,239,226,0.78) 62%, #F8EFE2 100%)",
            }}
          />
          {/* Subtle bottom fade on mobile */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-x-0 bottom-0 h-20 pointer-events-none z-20"
            style={{
              background:
                "linear-gradient(180deg, rgba(248,239,226,0) 0%, #F8EFE2 100%)",
            }}
          />
        </div>

        {/* Right Brand Introduction */}
        <div className="lg:col-span-4 px-5 sm:px-10 lg:pl-4 lg:pr-12 xl:pr-16 py-8 sm:py-10 lg:py-16 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-[#A77B48]/70" />
            <span className="text-[11px] tracking-[0.24em] uppercase text-[#352219]/80 font-medium">
              Discover Our Expertise
            </span>
            <span className="w-8 h-px bg-[#A77B48]/70" />
          </div>

          <h2 className="font-serif font-light leading-[0.98] text-[#352219]">
            <span className="block overflow-hidden">
              <span className="ws-title-line block text-4xl sm:text-5xl xl:text-[3.4rem]">
                The Art of
              </span>
            </span>
            <span className="block overflow-hidden mt-1">
              <span className="ws-title-line block text-5xl sm:text-6xl xl:text-[4.6rem] tracking-[0.04em] font-normal">
                WOODEN
              </span>
            </span>
            <span className="block overflow-hidden mt-1">
              <span className="ws-title-line block italic text-4xl sm:text-5xl xl:text-[3.6rem] text-[#79502D]">
                Craftsmanship
              </span>
            </span>
          </h2>

          <p className="mt-6 text-sm sm:text-[15px] text-[#352219]/75 leading-relaxed max-w-xs font-light">
            Traditional expertise, natural materials and refined outdoor
            solutions for exceptional living spaces.
          </p>

          <div className="mt-8 w-24 h-px bg-[#352219]/35" />
        </div>
      </div>

      {/* 12-Category Service Navigation — Anchored at bottom of Page 02 */}
      <div className="ws-service-nav shrink-0 border-y border-[#352219]/12 bg-[#F8EFE2]/80">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Service Categories"
            className="flex lg:grid lg:grid-cols-12 overflow-x-auto touch-pan-x no-scrollbar divide-x divide-[#352219]/10 snap-x snap-mandatory"
          >
            {SERVICES.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectService(item.id)}
                  className={`ws-nav-item relative shrink-0 w-[96px] sm:w-[112px] lg:w-auto snap-start py-4 lg:py-4 px-2 flex flex-col items-center justify-start text-center transition-colors duration-300 focus:outline-none ${
                    isSelected
                      ? "text-[#352219] bg-[#EAD9C2]/45"
                      : "text-[#79502D]/85 hover:text-[#352219] hover:bg-[#EAD9C2]/25"
                  }`}
                >
                  <item.icon
                    className={`w-8 h-8 mb-2 transition-colors ${
                      isSelected ? "text-[#79502D]" : "text-[#A77B48]"
                    }`}
                  />
                  <span className="font-serif text-[13px] leading-tight font-medium">
                    {item.label}
                  </span>
                  {item.shortLabel && (
                    <span className="text-[10px] tracking-[0.06em] text-[#79502D]/80 mt-0.5">
                      {item.shortLabel}
                    </span>
                  )}

                  {/* Animated Active Underline */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-3 right-3 h-[2.5px] bg-[#79502D] transition-transform duration-300 origin-center ${
                      isSelected ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
      </div>

      {/* =========================================================
          PAGE 03 — SIGNATURE EXPERTISE / FEATURED SERVICE
          Independent full-screen desktop viewport with enlarged editorial layout
          ========================================================= */}
      <div className="ws-featured-panel mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 lg:min-h-[100svh] flex items-center">
        <div
          role="tabpanel"
          aria-label={service.featuredTitle}
          className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Left Prominent Architectural Photograph (~33% width) */}
          <div className="lg:col-span-4">
            <div className="group relative aspect-[4/3] lg:aspect-[4/5] lg:max-h-[68svh] w-full overflow-hidden bg-[#EAD9C2]">
              <Image
                key={service.featuredImage}
                src={service.featuredImage}
                alt={service.featuredAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover arch-image-zoom transition-opacity duration-500"
              />
            </div>
          </div>

          {/* Center Featured Copy & Explore Button */}
          <div className="lg:col-span-4 lg:px-4">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] tracking-[0.24em] uppercase text-[#79502D] font-medium">
                {service.id === "traditional-works"
                  ? "Signature Expertise"
                  : "Featured Service"}
              </span>
              <span className="w-12 h-px bg-[#A77B48]/70" />
            </div>

            <h3 className="font-serif text-4xl sm:text-5xl lg:text-[3.3rem] font-light text-[#352219] leading-[1.06]">
              {service.featuredTitle}
            </h3>

            <p className="mt-4 text-sm sm:text-[15px] text-[#352219]/75 leading-relaxed">
              {service.description}
            </p>

            {service.id === "traditional-works" ? (
              <Link
                href="/projects/traditional-works"
                className="group mt-5 sm:mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 sm:py-3 bg-[#79502D] text-[#F8EFE2] text-[11px] tracking-[0.18em] uppercase hover:bg-[#352219] transition-colors duration-300"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setDetailOpen(true)}
                className="group mt-5 sm:mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 sm:py-3 bg-[#79502D] text-[#F8EFE2] text-[11px] tracking-[0.18em] uppercase hover:bg-[#352219] transition-colors duration-300"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </button>
            )}

            {(service.id === "decking" ||
              service.id === "cladding" ||
              service.id === "fencing" ||
              service.id === "tubes-sayruo") && (() => {
              const catSlug =
                service.id === "tubes-sayruo" ? "tubes" : service.id;
              const previews = SAYRUO_PRODUCTS.filter(
                (p) => p.category === catSlug
              ).slice(0, 4);
              return (
                <div className="mt-7 pt-5 border-t border-[#352219]/12">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#79502D] font-medium">
                      Explore Our SAYRUO Collection
                    </p>
                    <Link
                      href={`/sayruo/${catSlug}`}
                      className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#352219] border-b border-[#352219]/40 pb-0.5 hover:text-[#79502D] hover:border-[#79502D] transition-colors"
                    >
                      <span>View All Products</span>
                      <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {previews.map((prod) => (
                      <Link
                        key={prod.id}
                        href={`/products/${prod.id}`}
                        className="group bg-white border border-[#352219]/12 hover:border-[#79502D] p-1.5 transition-colors flex flex-col items-center"
                      >
                        <img
                          src={prod.image}
                          alt={`SAYRUO ${prod.code}`}
                          loading="lazy"
                          className="w-full aspect-square object-contain group-hover:scale-[1.04] transition-transform"
                        />
                        <span className="mt-1 text-[9px] font-medium text-[#352219] truncate w-full text-center">
                          {prod.code}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Right 3 Prominent Related Project Photos + Circular Arrows */}
          <div className="lg:col-span-4 flex flex-col gap-3 sm:gap-4">
            <div className="grid grid-cols-3 lg:grid-cols-2 gap-2.5 sm:gap-3.5">
              {visibleGallery.map((photo, idx) => (
                <button
                  key={`${service.id}-${galleryOffset}-${idx}`}
                  type="button"
                  onClick={() => openLightbox(photo)}
                  aria-label={`View larger image: ${photo.alt}`}
                  className={`group relative w-full overflow-hidden bg-[#EAD9C2] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79502D] ${
                    idx === 0
                      ? "aspect-square lg:col-span-2 lg:aspect-[16/10]"
                      : "aspect-square lg:aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1024px) 31vw, 24vw"
                    className="object-cover arch-image-zoom transition-opacity duration-500"
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-row justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => rotateGallery("next")}
                aria-label="Next project photographs"
                className="w-9 h-9 rounded-full border border-[#352219]/35 flex items-center justify-center text-[#352219] hover:bg-[#352219] hover:text-[#F8EFE2] transition-colors"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
              </button>
              <button
                type="button"
                onClick={() => rotateGallery("prev")}
                aria-label="Previous project photographs"
                className="w-9 h-9 rounded-full border border-[#352219]/35 flex items-center justify-center text-[#352219] hover:bg-[#352219] hover:text-[#F8EFE2] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.35} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          4. SERVICE DETAIL DRAWER / MODAL
          ========================================================= */}
      {detailOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={service.featuredTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211D17]/75 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setDetailOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F8EFE2] text-[#352219] border border-[#352219]/15 p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailOpen(false)}
              aria-label="Close service details"
              className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border border-[#352219]/20 text-[#352219] hover:bg-[#352219] hover:text-[#F8EFE2] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <p className="text-[11px] tracking-[0.22em] uppercase text-[#79502D] mb-2">
              Service Overview
            </p>
            <h3 className="font-serif text-4xl sm:text-5xl font-light text-[#352219]">
              {service.featuredTitle}
            </h3>
            <p className="mt-4 text-sm sm:text-base text-[#352219]/80 leading-relaxed max-w-2xl">
              {service.description}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#352219]/12">
              <div>
                <h4 className="text-[11px] tracking-[0.2em] uppercase text-[#79502D] mb-3">
                  Typical Applications
                </h4>
                <ul className="space-y-2 text-sm text-[#352219]/80">
                  {service.applications.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <span className="text-[#A77B48] mt-1.5 w-1.5 h-1.5 rounded-full bg-[#A77B48] shrink-0" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] tracking-[0.2em] uppercase text-[#79502D] mb-3">
                  Primary Materials
                </h4>
                <ul className="space-y-2 text-sm text-[#352219]/80">
                  {service.materials.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <span className="text-[#A77B48] mt-1.5 w-1.5 h-1.5 rounded-full bg-[#A77B48] shrink-0" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {service.gallery.map((photo, idx) => (
                <div
                  key={`modal-${idx}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAD9C2]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#352219]/12 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[11px] tracking-[0.12em] uppercase text-[#352219]/55">
                Illustrative architectural concepts — availability and final
                specifications subject to project review.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#79502D] text-[#F8EFE2] text-xs tracking-[0.18em] uppercase hover:bg-[#352219] transition-colors"
              >
                <span>Enquire About This Service</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      )}
      {/* =========================================================
          5. CENTERED GALLERY IMAGE LIGHTBOX
          ========================================================= */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={closeLightbox}
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#211D17]/70 backdrop-blur-[2px] transition-opacity duration-250 ease-out ${
            lightboxVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-w-[92vw] md:max-w-[min(65vw,1000px)] bg-[#F8EFE2] p-2 sm:p-3 border border-[#352219]/15 shadow-[0_24px_60px_-20px_rgba(33,29,23,0.45)] transition-all duration-250 ease-out ${
              lightboxVisible
                ? "opacity-100 scale-100"
                : "opacity-0 scale-[0.97]"
            }`}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute -top-3.5 -right-3.5 z-10 w-8 h-8 rounded-full bg-[#F8EFE2] text-[#352219] border border-[#352219]/25 flex items-center justify-center shadow-sm hover:bg-[#352219] hover:text-[#F8EFE2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79502D]"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="block w-auto h-auto max-w-full max-h-[65vh] object-contain mx-auto select-none"
            />
          </div>
        </div>
      )}
    </section>
  );
}
