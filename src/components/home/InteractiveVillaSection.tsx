"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowLeft, Plus } from "lucide-react";

interface CameraProfile {
  scale: number;
  rotateX: number;
  rotateY: number;
  entryScale: number;
  entryX: number;
  entryY: number;
}

interface VillaVariant {
  id: string;
  name: string;
  image: string;
}

interface VillaHotspot {
  id: string;
  title: string;
  description: string;
  image: string;
  x: number;
  y: number;
  camera: CameraProfile;
  /** Prepared for future selectable material/design finishes inside close-up view. */
  variants?: VillaVariant[];
}

const VILLA_MAIN_SRC = "/villa-experience-v3/villa-main.webp";

const VILLA_HOTSPOTS: VillaHotspot[] = [
  {
    id: "entrance",
    title: "Traditional Wooden Entrance",
    description:
      "Handcrafted carved double doors framed in natural timber poles, palm-leaf thatch, and warm lantern lighting.",
    image: "/villa-experience-v3/entrance.webp",
    x: 50,
    y: 44,
    camera: { scale: 2.8, rotateX: 3.5, rotateY: 0, entryScale: 1.22, entryX: 0, entryY: 3 },
  },
  {
    id: "pergola",
    title: "Pergola & Thatching",
    description:
      "Covered seating pavilion on the left side of the villa crafted with layered palm-leaf roofing and traditional timber rafters.",
    image: "/villa-experience-v3/pergola.webp",
    x: 28,
    y: 48,
    camera: { scale: 2.75, rotateX: 3, rotateY: -3.5, entryScale: 1.24, entryX: -4, entryY: 2 },
  },
  {
    id: "pool-decking",
    title: "Swimming Pool Decking",
    description:
      "Precision-aligned coastal hardwood decking surrounding the swimming pool terrace.",
    image: "/villa-experience-v3/pool-decking.webp",
    x: 62,
    y: 55,
    camera: { scale: 2.8, rotateX: 4, rotateY: 3, entryScale: 1.22, entryX: 4, entryY: 2 },
  },
  {
    id: "beach-decking",
    title: "Seaway Boardwalk Decking",
    description:
      "Central elevated timber boardwalk and platform extending directly towards the sea.",
    image: "/villa-experience-v3/beach-decking.webp",
    x: 50,
    y: 80,
    camera: { scale: 2.65, rotateX: 4.5, rotateY: 0, entryScale: 1.2, entryX: 0, entryY: 4 },
  },
  {
    id: "barasti-fencing",
    title: "Barasti Fencing",
    description:
      "Traditional woven palm-stem fencing along the front of the property with glowing architectural lanterns.",
    image: "/villa-experience-v3/barasti-fencing.webp",
    x: 36,
    y: 66,
    camera: { scale: 2.7, rotateX: 2.5, rotateY: -2.5, entryScale: 1.22, entryX: -3, entryY: 3 },
  },
  {
    id: "cabana-swing",
    title: "Cabana Swing",
    description:
      "Suspended wooden swing underneath the thatched canopy nestled beside the villa pool.",
    image: "/villa-experience-v3/cabana-swing.webp",
    x: 78,
    y: 48,
    camera: { scale: 2.9, rotateX: 3, rotateY: 4, entryScale: 1.26, entryX: 5, entryY: 2 },
  },
];

/**
 * SECTION 3 — Immersive Virtual Villa Tour
 *
 * Customized 3D-perspective GSAP drone camera journey (~3.2s) for each of the
 * six architectural hotspots, smoothly reversing back to the aerial villa view.
 */
export function InteractiveVillaSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const isAnimatingRef = useRef(false);
  const active = VILLA_HOTSPOTS.find((h) => h.id === activeId) ?? null;

  const villaRef = useRef<HTMLDivElement>(null);
  const hotspotsRef = useRef<HTMLDivElement>(null);
  const closeupWrapRef = useRef<HTMLDivElement>(null);
  const closeupImgRef = useRef<HTMLImageElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    VILLA_HOTSPOTS.forEach((h) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = h.image;
    });
  }, []);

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
    isAnimatingRef.current = true;

    const { scale, rotateX, rotateY, entryScale, entryX, entryY } = active.camera;

    gsap.set(villa, {
      transformOrigin: `${active.x}% ${active.y}%`,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
    });
    gsap.set(closeupWrap, { autoAlpha: 0 });
    gsap.set(closeupImg, {
      scale: prefersReduced ? 1 : entryScale,
      xPercent: prefersReduced ? 0 : entryX,
      yPercent: prefersReduced ? 0 : entryY,
      rotateX: prefersReduced ? 0 : rotateX * 0.45,
      rotateY: prefersReduced ? 0 : rotateY * 0.45,
    });
    gsap.set([info, backBtn], { autoAlpha: 0, y: prefersReduced ? 0 : 14 });

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
      },
      onReverseComplete: () => {
        isAnimatingRef.current = false;
        setActiveId(null);
      },
    });

    if (prefersReduced) {
      tl.to(hotspots, { autoAlpha: 0, duration: 0.15 })
        .to(closeupWrap, { autoAlpha: 1, duration: 0.2 }, 0)
        .to([backBtn, info], { autoAlpha: 1, duration: 0.2 }, 0.1);
    } else {
      // 1. Fade out remaining hotspots smoothly
      tl.to(hotspots, { autoAlpha: 0, duration: 0.4, ease: "power2.out" }, 0)
        // 2. Drone forward travel, descent & subtle 3D bank toward feature
        .to(
          villa,
          {
            scale,
            rotateX,
            rotateY,
            duration: 2.35,
            ease: "power2.inOut",
          },
          0.08
        )
        // 3. Overlapping continuous dissolve & camera landing on close-up
        .to(
          closeupWrap,
          { autoAlpha: 1, duration: 1.35, ease: "power2.inOut" },
          1.15
        )
        .to(
          closeupImg,
          {
            scale: 1,
            xPercent: 0,
            yPercent: 0,
            rotateX: 0,
            rotateY: 0,
            duration: 1.75,
            ease: "power3.out",
          },
          1.15
        )
        // 4. Reveal minimal title, description & back button after landing
        .to(
          [backBtn, info],
          { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.08 },
          2.65
        );
    }

    tlRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [active]);

  const handleSelectHotspot = (id: string) => {
    if (activeId || isAnimatingRef.current) return;
    setActiveId(id);
  };

  const handleReturn = () => {
    if (!tlRef.current) return;
    isAnimatingRef.current = true;
    tlRef.current.reverse();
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
            Select any marker for a cinematic drone approach into each
            architectural detail.
          </p>
        </div>

        {/* 3D Perspective Stage locked to exact 1672×941 image ratio */}
        <div
          className="relative w-full aspect-[1672/941] overflow-hidden bg-[#211D17] border border-[#352219]/15"
          style={{ perspective: "1400px" }}
        >
          {/* Main Villa Layer */}
          <div
            ref={villaRef}
            className="absolute inset-0 w-full h-full will-change-transform [transform-style:preserve-3d]"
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
                onClick={() => handleSelectHotspot(spot.id)}
                aria-label={`Explore ${spot.title}`}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8EFE2]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-1 rounded-full bg-[#F8EFE2]/45 animate-ping motion-reduce:hidden"
                />
                <span className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#211D17]/80 border border-[#F8EFE2]/90 text-[#F8EFE2] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#79502D]">
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
                <span className="hidden md:block pointer-events-none absolute top-full mt-1.5 px-2.5 py-1 bg-[#211D17]/85 text-[#F8EFE2] text-[10px] tracking-[0.12em] uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {spot.title}
                </span>
              </button>
            ))}
          </div>

          {/* Close-Up Destination Layer */}
          <div
            ref={closeupWrapRef}
            style={{ opacity: 0, visibility: "hidden" }}
            className="absolute inset-0 z-20 overflow-hidden [transform-style:preserve-3d]"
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
