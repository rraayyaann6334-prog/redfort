"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowLeft, Plus } from "lucide-react";

interface VillaHotspot {
  id: string;
  title: string;
  description: string;
  image: string;
  /** Percentage coordinates over the 1672×941 main villa photograph */
  x: number;
  y: number;
}

const VILLA_MAIN_SRC = "/villa-experience-v2/villa-main.webp";

const VILLA_HOTSPOTS: VillaHotspot[] = [
  {
    id: "entrance",
    title: "Traditional Wooden Entrance",
    description:
      "Handcrafted carved double doors framed in natural timber poles, palm-leaf thatch, and warm lantern lighting.",
    image: "/villa-experience-v2/entrance.webp",
    x: 50,
    y: 42,
  },
  {
    id: "pergola",
    title: "Pergola & Thatching",
    description:
      "Covered seating pavilion on the left side of the villa crafted with layered palm-leaf roofing and traditional timber rafters.",
    image: "/villa-experience-v2/pergola.webp",
    x: 28,
    y: 46,
  },
  {
    id: "pool-decking",
    title: "Pool Decking",
    description:
      "Precision-aligned coastal hardwood decking surrounding the swimming pool terrace on the right.",
    image: "/villa-experience-v2/pool-decking.webp",
    x: 62,
    y: 54,
  },
  {
    id: "beach-decking",
    title: "Beach Decking",
    description:
      "Central elevated timber platform and boardwalk extending directly towards the sea.",
    image: "/villa-experience-v2/beach-decking.webp",
    x: 50,
    y: 80,
  },
  {
    id: "barasti-fencing",
    title: "Barasti Fencing",
    description:
      "Traditional woven palm-stem fencing along the front of the property with warm architectural lighting.",
    image: "/villa-experience-v2/barasti-fencing.webp",
    x: 36,
    y: 66,
  },
  {
    id: "cabana-swing",
    title: "Cabana Swing",
    description:
      "Suspended wooden swing underneath the thatched canopy on the far right, nestled inside the villa fencing.",
    image: "/villa-experience-v2/cabana-swing.webp",
    x: 82,
    y: 48,
  },
];

/**
 * SECTION 3 — Interactive Villa Experience
 *
 * Coordinated GSAP timeline (~2.4s) creating a continuous 2.5D camera-travel
 * transition from the aerial concept villa into each close-up feature and
 * smoothly reversing on return.
 */
export function InteractiveVillaSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const active = VILLA_HOTSPOTS.find((h) => h.id === activeId) ?? null;

  const villaRef = useRef<HTMLDivElement>(null);
  const hotspotsRef = useRef<HTMLDivElement>(null);
  const closeupWrapRef = useRef<HTMLDivElement>(null);
  const closeupImgRef = useRef<HTMLImageElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Preload all close-up WebP images early for zero-stall camera travel
  useEffect(() => {
    VILLA_HOTSPOTS.forEach((h) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = h.image;
    });
  }, []);

  // Run coordinated GSAP camera-travel timeline when a hotspot is selected
  useEffect(() => {
    if (!active) return;

    const villa = villaRef.current;
    const hotspots = hotspotsRef.current;
    const closeupWrap = closeupWrapRef.current;
    const closeupImg = closeupImgRef.current;
    const info = infoRef.current;
    const backBtn = backBtnRef.current;
    if (!villa || !hotspots || !closeupWrap || !closeupImg || !info || !backBtn) {
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    tlRef.current?.kill();
    setIsAnimating(true);

    // Anchor camera zoom/pan directly at the selected hotspot
    gsap.set(villa, { transformOrigin: `${active.x}% ${active.y}%` });
    gsap.set(closeupWrap, { autoAlpha: 0 });
    gsap.set(closeupImg, { scale: prefersReduced ? 1 : 1.16 });
    gsap.set([info, backBtn], { autoAlpha: 0, y: prefersReduced ? 0 : 14 });

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false),
      onReverseComplete: () => {
        setIsAnimating(false);
        setActiveId(null);
      },
    });

    if (prefersReduced) {
      tl.to(hotspots, { autoAlpha: 0, duration: 0.15 })
        .to(closeupWrap, { autoAlpha: 1, duration: 0.2 }, 0)
        .to([info, backBtn], { autoAlpha: 1, duration: 0.2 }, 0.1);
    } else {
      // 1. Fade out remaining hotspots
      tl.to(hotspots, { autoAlpha: 0, duration: 0.35, ease: "power2.out" }, 0)
        // 2. Camera push & pan toward selected architectural element
        .to(
          villa,
          { scale: 2.55, duration: 1.8, ease: "power2.inOut" },
          0.05
        )
        // 3. Seamless overlapping dissolve into close-up with gentle settle
        .to(
          closeupWrap,
          { autoAlpha: 1, duration: 1.1, ease: "power2.inOut" },
          0.85
        )
        .to(
          closeupImg,
          { scale: 1, duration: 1.35, ease: "power2.out" },
          0.85
        )
        // 4. Reveal feature copy & back button only after camera settles
        .to(
          [backBtn, info],
          { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.08 },
          1.95
        );
    }

    tlRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [active]);

  const handleReturn = () => {
    if (isAnimating && !tlRef.current) return;
    setIsAnimating(true);
    tlRef.current?.reverse();
  };

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleReturn();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  return (
    <section
      id="interactive-villa"
      aria-label="Interactive Villa Architectural Concept"
      className="relative z-20 w-full py-14 sm:py-20 lg:py-24 bg-[#F8EFE2] text-[#352219] border-t border-[#352219]/12 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Minimal Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#79502D] font-medium mb-1.5">
              Architectural Concept Visualization
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#352219] leading-tight">
              Explore the Villa
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#352219]/65 max-w-sm">
            Select any marker to glide in and explore individual craftsmanship
            details.
          </p>
        </div>

        {/* Interactive Stage — locked to exact 1672×941 image aspect ratio across all viewports */}
        <div className="relative w-full aspect-[1672/941] overflow-hidden bg-[#211D17] border border-[#352219]/15">
          {/* Main Villa Layer (GSAP 2.5D camera push/pan) */}
          <div
            ref={villaRef}
            className="absolute inset-0 w-full h-full will-change-transform"
          >
            <img
              src={VILLA_MAIN_SRC}
              alt="Beachfront villa architectural concept visualization"
              className="w-full h-full object-cover object-center select-none pointer-events-none"
            />
          </div>

          {/* Interactive Pulsing Hotspots */}
          <div ref={hotspotsRef} className="absolute inset-0 z-10">
            {VILLA_HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                disabled={Boolean(active)}
                onClick={() => setActiveId(spot.id)}
                aria-label={`Explore ${spot.title}`}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8EFE2]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#F8EFE2]/45 animate-ping motion-reduce:hidden"
                />
                <span className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#211D17]/80 border border-[#F8EFE2]/90 text-[#F8EFE2] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#79502D]">
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
                <span className="hidden md:block pointer-events-none absolute top-full mt-2 px-2.5 py-1 bg-[#211D17]/85 text-[#F8EFE2] text-[10px] tracking-[0.12em] uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {spot.title}
                </span>
              </button>
            ))}
          </div>

          {/* Close-Up Camera Destination Layer */}
          <div
            ref={closeupWrapRef}
            style={{ opacity: 0, visibility: "hidden" }}
            className="absolute inset-0 z-20 overflow-hidden"
          >
            <img
              ref={closeupImgRef}
              src={active?.image ?? VILLA_MAIN_SRC}
              alt={active?.title ?? ""}
              className="w-full h-full object-cover object-center will-change-transform select-none pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#211D17]/90 via-[#211D17]/45 to-transparent pointer-events-none"
            />

            <button
              ref={backBtnRef}
              type="button"
              onClick={handleReturn}
              aria-label="Back to full villa view"
              style={{ opacity: 0, visibility: "hidden" }}
              className="absolute top-4 left-4 sm:top-6 sm:left-6 z-30 inline-flex items-center gap-2 px-3.5 py-2 bg-[#211D17]/75 hover:bg-[#79502D] text-[#F8EFE2] border border-[#F8EFE2]/30 text-[10px] tracking-[0.18em] uppercase transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Back to Villa</span>
            </button>

            <div
              ref={infoRef}
              style={{ opacity: 0, visibility: "hidden" }}
              className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-md z-30 text-[#F8EFE2]"
            >
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#BCA17B] mb-1">
                Villa Feature
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-light leading-tight">
                {active?.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#F8EFE2]/85 leading-relaxed font-light">
                {active?.description}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-3 text-[11px] tracking-[0.1em] uppercase text-[#352219]/50">
          Architectural concept visualization — not a verified completed project.
        </p>
      </div>
    </section>
  );
}
