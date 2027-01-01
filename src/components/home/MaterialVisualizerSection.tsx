"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw } from "lucide-react";

type VisualizerCategory = "decking" | "cladding" | "fencing" | "tubes";

interface FinishOption {
  id: string;
  name: string;
  image: string;
  swatch: string;
}

const DECKING_ORIGINAL = "/visualizer/decking/webp/original.webp";
const DECKING_FINISHES: FinishOption[] = [
  { id: "01-sand-beige", name: "Sand Beige", image: "/visualizer/decking/webp/01-sand-beige.webp", swatch: "/visualizer/decking/swatches/01-sand-beige.webp" },
  { id: "02-dark-walnut", name: "Dark Walnut", image: "/visualizer/decking/webp/02-dark-walnut.webp", swatch: "/visualizer/decking/swatches/02-dark-walnut.webp" },
  { id: "03-golden-teak", name: "Golden Teak", image: "/visualizer/decking/webp/03-golden-teak.webp", swatch: "/visualizer/decking/swatches/03-golden-teak.webp" },
  { id: "04-natural-oak", name: "Natural Oak", image: "/visualizer/decking/webp/04-natural-oak.webp", swatch: "/visualizer/decking/swatches/04-natural-oak.webp" },
  { id: "05-charcoal", name: "Charcoal", image: "/visualizer/decking/webp/05-charcoal.webp", swatch: "/visualizer/decking/swatches/05-charcoal.webp" },
  { id: "06-ash-grey", name: "Ash Grey", image: "/visualizer/decking/webp/06-ash-grey.webp", swatch: "/visualizer/decking/swatches/06-ash-grey.webp" },
  { id: "07-rich-walnut", name: "Rich Walnut", image: "/visualizer/decking/webp/07-rich-walnut.webp", swatch: "/visualizer/decking/swatches/07-rich-walnut.webp" },
  { id: "08-warm-oak", name: "Warm Oak", image: "/visualizer/decking/webp/08-warm-oak.webp", swatch: "/visualizer/decking/swatches/08-warm-oak.webp" },
  { id: "09-teak-brown", name: "Teak Brown", image: "/visualizer/decking/webp/09-teak-brown.webp", swatch: "/visualizer/decking/swatches/09-teak-brown.webp" },
  { id: "10-cool-grey", name: "Cool Grey", image: "/visualizer/decking/webp/10-cool-grey.webp", swatch: "/visualizer/decking/swatches/10-cool-grey.webp" },
  { id: "11-honey-brown", name: "Honey Brown", image: "/visualizer/decking/webp/11-honey-brown.webp", swatch: "/visualizer/decking/swatches/11-honey-brown.webp" },
  { id: "12-dark-charcoal", name: "Dark Charcoal", image: "/visualizer/decking/webp/12-dark-charcoal.webp", swatch: "/visualizer/decking/swatches/12-dark-charcoal.webp" },
];

const CLADDING_ORIGINAL = "/visualizer/cladding/webp/03-golden-teak.webp";
const CLADDING_FINISHES: FinishOption[] = [
  // Light Wood
  { id: "01-white-oak", name: "White Oak", image: "/visualizer/cladding/webp/01-white-oak.webp", swatch: "/visualizer/cladding/swatches/01-white-oak.webp" },
  { id: "02-sand-beige", name: "Sand Beige", image: "/visualizer/cladding/webp/02-sand-beige.webp", swatch: "/visualizer/cladding/swatches/02-sand-beige.webp" },
  { id: "03-golden-teak", name: "Golden Teak", image: "/visualizer/cladding/webp/03-golden-teak.webp", swatch: "/visualizer/cladding/swatches/03-golden-teak.webp" },
  // Warm Wood
  { id: "04-honey-brown", name: "Honey Brown", image: "/visualizer/cladding/webp/04-honey-brown.webp", swatch: "/visualizer/cladding/swatches/04-honey-brown.webp" },
  { id: "05-copper-cedar", name: "Copper Cedar", image: "/visualizer/cladding/webp/05-copper-cedar.webp", swatch: "/visualizer/cladding/swatches/05-copper-cedar.webp" },
  { id: "06-redwood", name: "Redwood", image: "/visualizer/cladding/webp/06-redwood.webp", swatch: "/visualizer/cladding/swatches/06-redwood.webp" },
  // Dark Wood
  { id: "07-rich-walnut", name: "Rich Walnut", image: "/visualizer/cladding/webp/07-rich-walnut.webp", swatch: "/visualizer/cladding/swatches/07-rich-walnut.webp" },
  { id: "08-dark-espresso", name: "Dark Espresso", image: "/visualizer/cladding/webp/08-dark-espresso.webp", swatch: "/visualizer/cladding/swatches/08-dark-espresso.webp" },
  { id: "09-ebony", name: "Ebony", image: "/visualizer/cladding/webp/09-ebony.webp", swatch: "/visualizer/cladding/swatches/09-ebony.webp" },
  // Grey Wood
  { id: "10-silver-grey", name: "Silver Grey", image: "/visualizer/cladding/webp/10-silver-grey.webp", swatch: "/visualizer/cladding/swatches/10-silver-grey.webp" },
  { id: "11-weathered-ash", name: "Weathered Ash", image: "/visualizer/cladding/webp/11-weathered-ash.webp", swatch: "/visualizer/cladding/swatches/11-weathered-ash.webp" },
  { id: "12-charcoal", name: "Charcoal", image: "/visualizer/cladding/webp/12-charcoal.webp", swatch: "/visualizer/cladding/swatches/12-charcoal.webp" },
];

const FENCING_ORIGINAL = "/visualizer/fencing/original.webp";
const FENCING_FINISHES: FinishOption[] = [
  // Light Wood
  { id: "white-oak", name: "White Oak", image: "/visualizer/fencing/white-oak.webp", swatch: "/visualizer/fencing/swatch-white-oak.webp" },
  { id: "sand-beige", name: "Sand Beige", image: "/visualizer/fencing/sand-beige.webp", swatch: "/visualizer/fencing/swatch-sand-beige.webp" },
  { id: "golden-teak", name: "Golden Teak", image: "/visualizer/fencing/golden-teak.webp", swatch: "/visualizer/fencing/swatch-golden-teak.webp" },
  // Warm Wood
  { id: "honey-brown", name: "Honey Brown", image: "/visualizer/fencing/honey-brown.webp", swatch: "/visualizer/fencing/swatch-honey-brown.webp" },
  { id: "copper-cedar", name: "Copper Cedar", image: "/visualizer/fencing/copper-cedar.webp", swatch: "/visualizer/fencing/swatch-copper-cedar.webp" },
  { id: "redwood", name: "Redwood", image: "/visualizer/fencing/redwood.webp", swatch: "/visualizer/fencing/swatch-redwood.webp" },
  // Dark Wood
  { id: "rich-walnut", name: "Rich Walnut", image: "/visualizer/fencing/rich-walnut.webp", swatch: "/visualizer/fencing/swatch-rich-walnut.webp" },
  { id: "dark-espresso", name: "Dark Espresso", image: "/visualizer/fencing/dark-espresso.webp", swatch: "/visualizer/fencing/swatch-dark-espresso.webp" },
  { id: "ebony", name: "Ebony", image: "/visualizer/fencing/ebony.webp", swatch: "/visualizer/fencing/swatch-ebony.webp" },
  // Grey Wood
  { id: "silver-grey", name: "Silver Grey", image: "/visualizer/fencing/silver-grey.webp", swatch: "/visualizer/fencing/swatch-silver-grey.webp" },
  { id: "weathered-ash", name: "Weathered Ash", image: "/visualizer/fencing/weathered-ash.webp", swatch: "/visualizer/fencing/swatch-weathered-ash.webp" },
  { id: "charcoal", name: "Charcoal", image: "/visualizer/fencing/charcoal.webp", swatch: "/visualizer/fencing/swatch-charcoal.webp" },
];

const TUBES_ORIGINAL = "/visualizer/pvc%20tubes/natural-teak.webp";
const TUBES_FINISHES: FinishOption[] = [
  { id: "ivory-oak", name: "Ivory Oak", image: "/visualizer/pvc%20tubes/ivory-oak.webp", swatch: "/visualizer/pvc%20tubes/swatch-ivory-oak.webp" },
  { id: "sand-beige", name: "Sand Beige", image: "/visualizer/pvc%20tubes/sand-beige.webp", swatch: "/visualizer/pvc%20tubes/swatch-sand-beige.webp" },
  { id: "natural-teak", name: "Natural Teak", image: "/visualizer/pvc%20tubes/natural-teak.webp", swatch: "/visualizer/pvc%20tubes/swatch-natural-teak.webp" },
  { id: "honey-brown", name: "Honey Brown", image: "/visualizer/pvc%20tubes/honey-brown.webp", swatch: "/visualizer/pvc%20tubes/swatch-honey-brown.webp" },
  { id: "classic-teak", name: "Classic Teak", image: "/visualizer/pvc%20tubes/classic-teak.webp", swatch: "/visualizer/pvc%20tubes/swatch-classic-teak.webp" },
  { id: "cedar-brown", name: "Cedar Brown", image: "/visualizer/pvc%20tubes/cedar-brown.webp", swatch: "/visualizer/pvc%20tubes/swatch-cedar-brown.webp" },
  { id: "walnut", name: "Walnut", image: "/visualizer/pvc%20tubes/walnut.webp", swatch: "/visualizer/pvc%20tubes/swatch-walnut.webp" },
  { id: "dark-espresso", name: "Dark Espresso", image: "/visualizer/pvc%20tubes/dark-espresso.webp", swatch: "/visualizer/pvc%20tubes/swatch-dark-espresso.webp" },
  { id: "silver-grey", name: "Silver Grey", image: "/visualizer/pvc%20tubes/silver-grey.webp", swatch: "/visualizer/pvc%20tubes/swatch-silver-grey.webp" },
  { id: "stone-grey", name: "Stone Grey", image: "/visualizer/pvc%20tubes/stone-grey.webp", swatch: "/visualizer/pvc%20tubes/swatch-stone-grey.webp" },
  { id: "graphite", name: "Graphite", image: "/visualizer/pvc%20tubes/graphite.webp", swatch: "/visualizer/pvc%20tubes/swatch-graphite.webp" },
  { id: "onyx-black", name: "Onyx Black", image: "/visualizer/pvc%20tubes/onyx-black.webp", swatch: "/visualizer/pvc%20tubes/swatch-onyx-black.webp" },
];

const TABS: { id: VisualizerCategory; label: string; ready: boolean }[] = [
  { id: "decking", label: "Decking", ready: true },
  { id: "cladding", label: "Wall Cladding", ready: true },
  { id: "fencing", label: "Fencing", ready: true },
  { id: "tubes", label: "WPC Tubes", ready: true },
];

export function MaterialVisualizerSection() {
  const [category, setCategory] = useState<VisualizerCategory>("decking");
  const [deckingId, setDeckingId] = useState<string>("07-rich-walnut");
  const [claddingId, setCladdingId] = useState<string>("08-dark-espresso");
  const [fencingId, setFencingId] = useState<string>("rich-walnut");
  const [tubesId, setTubesId] = useState<string>("walnut");
  const [sliderPos, setSliderPos] = useState<number>(52);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const isDecking = category === "decking";
  const isCladding = category === "cladding";
  const isFencing = category === "fencing";
  const isTubes = category === "tubes";
  const categoryLabel = isCladding
    ? "Wall Cladding"
    : isFencing
      ? "Fencing"
      : isTubes
        ? "WPC Tubes"
        : "Decking";
  const activeList = isCladding
    ? CLADDING_FINISHES
    : isFencing
      ? FENCING_FINISHES
      : isTubes
        ? TUBES_FINISHES
        : DECKING_FINISHES;
  const originalSrc = isCladding
    ? CLADDING_ORIGINAL
    : isFencing
      ? FENCING_ORIGINAL
      : isTubes
        ? TUBES_ORIGINAL
        : DECKING_ORIGINAL;
  const activeId = isCladding
    ? claddingId
    : isFencing
      ? fencingId
      : isTubes
        ? tubesId
        : deckingId;
  const setActiveId = isCladding
    ? setCladdingId
    : isFencing
      ? setFencingId
      : isTubes
        ? setTubesId
        : setDeckingId;
  const selected = activeList.find((f) => f.id === activeId) || activeList[0];

  const sectionRef = useRef<HTMLElement>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  // Defer preloading all 12 WebP finishes until the Material Studio is near viewport
  // so it never competes with the cinematic hero sequence on initial load.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHasEnteredView(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Preload active category WebP finishes only after section enters view
  useEffect(() => {
    if (!hasEnteredView) return;
    activeList.forEach((f) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = f.image;
    });
  }, [activeList, hasEnteredView]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleReset = () => {
    if (isCladding) {
      setCladdingId("08-dark-espresso");
    } else if (isFencing) {
      setFencingId("rich-walnut");
    } else if (isTubes) {
      setTubesId("walnut");
    } else {
      setDeckingId("07-rich-walnut");
    }
    setSliderPos(50);
  };

  return (
    <section
      ref={sectionRef}
      id="material-studio"
      aria-label="The Material Studio"
      className="relative z-20 w-full py-24 sm:py-32 lg:py-36 bg-[#F8EFE2] text-[#352219] border-t border-[#352219]/12 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="text-[11px] tracking-[0.26em] uppercase text-[#79502D] font-medium">
                The Material Studio
              </span>
              <span className="w-12 h-px bg-[#A77B48]/70" />
            </div>
            <h2 className="font-serif text-[clamp(2.6rem,5.4vw,4.6rem)] font-light leading-[1.03] text-[#352219]">
              Imagine the Possibilities.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#352219]/75 leading-relaxed max-w-xl font-light">
              Explore materials and discover how different finishes can
              transform your outdoor space.
            </p>
          </div>

          {/* 4 Category Tabs */}
          <div
            role="tablist"
            aria-label="Visualizer categories"
            className="flex flex-wrap items-center gap-2 border-b border-[#352219]/15 pb-1"
          >
            {TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase transition-colors border-b-2 -mb-[5px] ${
                    active
                      ? "border-[#79502D] text-[#352219] font-medium"
                      : "border-transparent text-[#352219]/60 hover:text-[#352219]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ready Categories: Decking, Wall Cladding, Fencing & WPC Tubes */}
        {isDecking || isCladding || isFencing || isTubes ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-stretch">
            {/* Left ~70%: Photorealistic Before / After Comparison */}
            <div className="lg:col-span-8 flex flex-col">
              <div
                ref={frameRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative aspect-[1672/941] w-full overflow-hidden bg-[#EAD9C2] select-none touch-pan-y cursor-ew-resize"
              >
                <img
                  src={originalSrc}
                  alt={`Original ${categoryLabel.toLowerCase()} reference photograph`}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                  }}
                >
                  <img
                    key={selected.image}
                    src={selected.image}
                    alt={`${categoryLabel} visualized in ${selected.name}`}
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </div>

                <span className="pointer-events-none absolute top-2.5 left-2.5 sm:top-4 sm:left-4 px-2.5 sm:px-3 py-1 bg-[#211D17]/65 text-[#F8EFE2] text-[9px] sm:text-[10px] tracking-[0.16em] uppercase">
                  {selected.name}
                </span>
                <span className="pointer-events-none absolute top-2.5 right-2.5 sm:top-4 sm:right-4 px-2.5 sm:px-3 py-1 bg-[#211D17]/65 text-[#F8EFE2] text-[9px] sm:text-[10px] tracking-[0.16em] uppercase">
                  Original
                </span>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-px bg-[#F8EFE2] shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#F8EFE2] text-[#352219] border border-[#352219]/25 shadow-md flex items-center justify-center text-xs font-medium">
                    ⇆
                  </div>
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(sliderPos)}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Before and after finish comparison slider"
                  className="sr-only"
                />
              </div>

              <p className="mt-3 text-[11px] tracking-[0.12em] uppercase text-[#352219]/55">
                Illustrative previews only — not verified SAYRUO official
                colour names.
                {isCladding &&
                  " Golden Teak used as the fixed reference (no separate original.png in folder)."}
              </p>
            </div>

            {/* Right ~30%: Compact 3×4 Real Texture Swatch Grid */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4 bg-[#EAD9C2]/35 border border-[#352219]/12 p-4 sm:p-5">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#79502D] mb-0.5">
                  {categoryLabel} Finishes · 12 Illustrative Previews
                </p>
                <h3 className="font-serif text-2xl font-light text-[#352219]">
                  Select a Tone
                </h3>

                <div
                  role="radiogroup"
                  aria-label={`12 illustrative ${categoryLabel.toLowerCase()} finishes`}
                  className="mt-4 grid grid-cols-4 lg:grid-cols-3 gap-x-2 lg:gap-x-2.5 gap-y-3"
                >
                  {activeList.map((finish) => {
                    const isSelected = finish.id === activeId;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setActiveId(finish.id)}
                        className="group flex flex-col items-center text-center focus:outline-none"
                      >
                        <div
                          className={`w-full aspect-square overflow-hidden transition-all duration-200 border-2 ${
                            isSelected
                              ? "border-[#A77B48] ring-2 ring-[#A77B48]/35 scale-[1.03]"
                              : "border-[#352219]/15 group-hover:border-[#A77B48]/70 group-hover:scale-[1.02]"
                          }`}
                        >
                          <img
                            src={finish.swatch}
                            alt={`${finish.name} texture swatch`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span
                          className={`mt-1 text-[10px] leading-tight transition-colors ${
                            isSelected
                              ? "text-[#352219] font-medium"
                              : "text-[#352219]/70 group-hover:text-[#352219]"
                          }`}
                        >
                          {finish.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-[#352219]/12 space-y-2.5">
                <div>
                  <p className="text-[9px] tracking-[0.2em] uppercase text-[#A77B48]">
                    Selected Finish
                  </p>
                  <p className="font-serif text-xl text-[#352219] leading-tight">
                    {selected.name}
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:flex lg:flex-col gap-2">
                  <Link
                    href={`/contact?material=${encodeURIComponent(
                      `${categoryLabel} - ${selected.name}`
                    )}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 lg:px-4 py-3 sm:py-2.5 bg-[#79502D] text-[#F8EFE2] text-[10px] lg:text-[11px] tracking-[0.14em] lg:tracking-[0.16em] uppercase hover:bg-[#352219] transition-colors"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1.5 px-3 lg:px-4 py-2.5 sm:py-2 border border-[#352219]/25 text-[#352219] text-[10px] tracking-[0.14em] lg:tracking-[0.16em] uppercase hover:bg-[#F8EFE2] transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Future Integration Placeholder for WPC Tubes */
          <div className="p-12 sm:p-16 bg-[#EAD9C2]/30 border border-[#352219]/12 text-center">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#A77B48] mb-2">
              Coming Soon
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#352219]">
              WPC Tubes Visualizer
            </h3>
            <p className="mt-3 text-sm text-[#352219]/70 max-w-md mx-auto">
              This interactive finish studio is prepared for future photography.
              In the meantime, explore all extracted SAYRUO profiles.
            </p>
            <Link
              href="/sayruo/tubes"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#79502D] text-[#F8EFE2] text-xs tracking-[0.18em] uppercase hover:bg-[#352219] transition-colors"
            >
              <span>Browse WPC Tubes</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
