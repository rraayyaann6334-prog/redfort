"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import {
  VILLA_CATEGORIES,
  VILLA_MASTER_SRC,
  VillaCategory,
} from "@/data/villaConfigurator";
import { COMPANY_CONTACT } from "@/data/companyContact";

const STORAGE_KEY = "redfort-villa-config-v1";
const SAVED_DESIGNS_KEY = "redfort-saved-designs-v1";

type ConfigMap = Record<string, string>;

interface SavedDesign {
  id: string;
  name: string;
  savedAt: string;
  config: ConfigMap;
}

const DEFAULT_CONFIG: ConfigMap = Object.fromEntries(
  VILLA_CATEGORIES.map((c) => [c.id, "original"])
);

/**
 * SECTION 3 — Interactive Villa Customization Experience
 *
 * Luxury architectural configurator with 6 hotspots, 48 curated design
 * variations, 3D GSAP drone camera journeys, persistent localStorage state,
 * customization summary panel, and pre-filled quotation enquiry.
 */
export function InteractiveVillaSection() {
  const [config, setConfig] = useState<ConfigMap>(DEFAULT_CONFIG);
  const [draftVariantId, setDraftVariantId] = useState<string>("original");
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [designNameInput, setDesignNameInput] = useState("");
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameInput, setRenameInput] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const isAnimatingRef = useRef(false);

  const active: VillaCategory | null =
    VILLA_CATEGORIES.find((c) => c.id === activeId) ?? null;

  const committedVariantId = active ? config[active.id] ?? "original" : "original";
  const activeVariantId = active ? draftVariantId : "original";
  const hasUnsavedDraft = active ? draftVariantId !== committedVariantId : false;
  const activeVariant = active
    ? active.variants.find((v) => v.id === activeVariantId) ?? active.variants[0]
    : null;
  const activeVariantIdx = active
    ? Math.max(
        0,
        active.variants.findIndex((v) => v.id === activeVariantId)
      )
    : 0;

  const customizedCount = VILLA_CATEGORIES.filter(
    (c) => (config[c.id] ?? "original") !== "original"
  ).length;

  // Hydrate persisted selections and saved designs from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ConfigMap;
        // Sanitize removed/invalid variant IDs back to "original"
        if (parsed.entrance === "dark-walnut") {
          parsed.entrance = "original";
        }
        setConfig({ ...DEFAULT_CONFIG, ...parsed });
      }
      const rawSaved = window.localStorage.getItem(SAVED_DESIGNS_KEY);
      if (rawSaved) {
        const parsedSaved = JSON.parse(rawSaved) as SavedDesign[];
        setSavedDesigns(
          parsedSaved.map((d) => ({
            ...d,
            config: {
              ...d.config,
              entrance: d.config.entrance === "dark-walnut" ? "original" : d.config.entrance,
            },
          }))
        );
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage errors
    }
  }, [config, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(savedDesigns));
    } catch {
      // Ignore storage errors
    }
  }, [savedDesigns, hydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const openSaveModal = () => {
    setDesignNameInput(`My Dream Villa ${savedDesigns.length + 1}`);
    setSaveModalOpen(true);
  };

  const handleConfirmSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = designNameInput.trim() || `My Dream Villa ${savedDesigns.length + 1}`;
    const entry: SavedDesign = {
      id: `design-${Date.now()}`,
      name: trimmed,
      savedAt: new Date().toLocaleDateString("en-AE", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      config: { ...config },
    };
    setSavedDesigns((prev) => [entry, ...prev]);
    setSaveModalOpen(false);
    showToast("Your dream villa has been saved successfully.");
  };

  const handleRestoreDesign = (design: SavedDesign) => {
    setConfig({ ...DEFAULT_CONFIG, ...design.config });
    showToast(`Restored "${design.name}".`);
  };

  const handleDuplicateDesign = (design: SavedDesign) => {
    const copy: SavedDesign = {
      id: `design-${Date.now()}`,
      name: `${design.name} (Copy)`,
      savedAt: new Date().toLocaleDateString("en-AE", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      config: { ...design.config },
    };
    setSavedDesigns((prev) => [copy, ...prev]);
    showToast(`Duplicated "${design.name}".`);
  };

  const handleDeleteDesign = (id: string) => {
    setSavedDesigns((prev) => prev.filter((d) => d.id !== id));
  };

  const handleCommitRename = (id: string) => {
    const trimmed = renameInput.trim();
    if (trimmed) {
      setSavedDesigns((prev) =>
        prev.map((d) => (d.id === id ? { ...d, name: trimmed } : d))
      );
    }
    setRenamingId(null);
  };

  // Refs for GSAP drone camera timeline
  const villaRef = useRef<HTMLDivElement>(null);
  const hotspotsRef = useRef<HTMLDivElement>(null);
  const closeupWrapRef = useRef<HTMLDivElement>(null);
  const closeupImgRef = useRef<HTMLImageElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Preload active category variants when opening a hotspot
  useEffect(() => {
    if (!active) return;
    active.variants.forEach((v) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = v.image;
    });
  }, [active]);

  // Coordinated 3D GSAP drone camera journey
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
    gsap.set([info, backBtn], { autoAlpha: 0, y: prefersReduced ? 0 : 12 });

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
      tl.to(hotspots, { autoAlpha: 0, duration: 0.35, ease: "power2.out" }, 0)
        .to(
          villa,
          { scale, rotateX, rotateY, duration: 1.9, ease: "power2.inOut" },
          0.06
        )
        .to(
          closeupWrap,
          { autoAlpha: 1, duration: 1.1, ease: "power2.inOut" },
          0.95
        )
        .to(
          closeupImg,
          {
            scale: 1,
            xPercent: 0,
            yPercent: 0,
            rotateX: 0,
            rotateY: 0,
            duration: 1.4,
            ease: "power3.out",
          },
          0.95
        )
        .to(
          [backBtn, info],
          { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.06 },
          2.05
        );
    }

    tlRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [active]);

  const handleSelectHotspot = (id: string) => {
    if (activeId || isAnimatingRef.current) return;
    setDraftVariantId(config[id] ?? "original");
    setActiveId(id);
  };

  const handleSelectFromSummary = (id: string) => {
    const el = document.getElementById("interactive-villa");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setDraftVariantId(config[id] ?? "original");
    if (activeId === id) return;
    tlRef.current?.kill();
    isAnimatingRef.current = false;
    setActiveId(id);
  };

  const handleReturn = () => {
    if (!tlRef.current) return;
    isAnimatingRef.current = true;
    tlRef.current.reverse();
  };

  const setCategoryVariant = (_catId: string, variantId: string) => {
    // Temporary preview only — committed when Save & Apply is clicked
    setDraftVariantId(variantId);
  };

  const handleSaveAndApply = () => {
    if (!active) return;
    setConfig((prev) => ({ ...prev, [active.id]: draftVariantId }));
    const v =
      active.variants.find((x) => x.id === draftVariantId) ?? active.variants[0];
    showToast(`Applied "${v.name}" to ${active.shortTitle}.`);
  };

  const handleCycle = (dir: -1 | 1) => {
    if (!active) return;
    const nextIdx =
      (activeVariantIdx + dir + active.variants.length) % active.variants.length;
    setCategoryVariant(active.id, active.variants[nextIdx].id);
  };

  const handleResetAll = () => {
    setConfig(DEFAULT_CONFIG);
  };

  const buildQuotationHref = (targetConfig: ConfigMap = config, designLabel?: string) => {
    const lines = VILLA_CATEGORIES.map((c) => {
      const v = c.variants.find((x) => x.id === (targetConfig[c.id] ?? "original")) ?? c.variants[0];
      return `- ${c.title}: ${v.name}`;
    });
    const customCnt = VILLA_CATEGORIES.filter(
      (c) => (targetConfig[c.id] ?? "original") !== "original"
    ).length;
    const subject = designLabel
      ? `REDFORT Quotation — ${designLabel}`
      : `REDFORT Custom Villa Quotation (${customCnt}/6 customized)`;
    const body = [
      "Hello REDFORT Team,",
      "",
      designLabel
        ? `I would like to request a quotation for my saved villa design "${designLabel}":`
        : "I would like to request a quotation for my customized beachfront villa concept:",
      "",
      ...lines,
      "",
      "Additional notes:",
      "",
    ].join("\n");
    return `mailto:${COMPANY_CONTACT.email.display}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleReturn();
      if (e.key === "ArrowLeft") handleCycle(-1);
      if (e.key === "ArrowRight") handleCycle(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <section
      id="interactive-villa"
      aria-label="Interactive Villa Customization Experience"
      className="relative z-20 w-full py-14 sm:py-20 lg:py-24 bg-[#F8EFE2] text-[#352219] border-t border-[#352219]/12 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#79502D] font-medium mb-1.5">
              Architectural Concept Configurator
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#352219] leading-tight">
              Craft Your Own Sanctuary
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-xs sm:text-sm text-[#352219]/65 max-w-xs">
              Tap any marker to explore and personalize each architectural
              feature.
            </p>
            <span className="shrink-0 px-3 py-1 bg-[#EAD9C2]/70 border border-[#352219]/15 text-[10px] tracking-[0.16em] uppercase text-[#352219]">
              {customizedCount}/6 Customized
            </span>
          </div>
        </div>

        {/* 3D Perspective Stage */}
        <div
          className="relative w-full aspect-[1672/941] overflow-hidden bg-[#211D17] border border-[#352219]/15"
          style={{ perspective: "1400px" }}
        >
          {/* Master Villa Layer */}
          <div
            ref={villaRef}
            className="absolute inset-0 w-full h-full will-change-transform [transform-style:preserve-3d]"
          >
            <img
              src={VILLA_MASTER_SRC}
              alt="Beachfront villa architectural concept visualization"
              className="w-full h-full object-cover object-center select-none pointer-events-none"
            />
          </div>

          {/* 6 Interactive Hotspots */}
          <div ref={hotspotsRef} className="absolute inset-0 z-10">
            {VILLA_CATEGORIES.map((spot) => {
              const isCustomized = (config[spot.id] ?? "original") !== "original";
              return (
                <button
                  key={spot.id}
                  type="button"
                  disabled={Boolean(active)}
                  onClick={() => handleSelectHotspot(spot.id)}
                  aria-label={`Customize ${spot.title}`}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8EFE2]"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-1 rounded-full animate-ping motion-reduce:hidden ${
                      isCustomized ? "bg-[#BCA17B]/60" : "bg-[#F8EFE2]/45"
                    }`}
                  />
                  <span
                    className={`relative w-7 h-7 sm:w-8 sm:h-8 rounded-full border text-[#F8EFE2] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-110 ${
                      isCustomized
                        ? "bg-[#79502D] border-[#F8EFE2]"
                        : "bg-[#211D17]/80 border-[#F8EFE2]/90 group-hover:bg-[#79502D]"
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                  <span className="hidden md:block pointer-events-none absolute top-full mt-1.5 px-2.5 py-1 bg-[#211D17]/85 text-[#F8EFE2] text-[10px] tracking-[0.12em] uppercase whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {spot.shortTitle}
                    {isCustomized ? " • Customized" : ""}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Close-Up Destination Layer */}
          <div
            ref={closeupWrapRef}
            style={{ opacity: 0, visibility: "hidden" }}
            className="absolute inset-0 z-20 overflow-hidden [transform-style:preserve-3d]"
          >
            <img
              ref={closeupImgRef}
              src={activeVariant?.image ?? VILLA_MASTER_SRC}
              alt={activeVariant ? `${active?.title} — ${activeVariant.name}` : ""}
              className="w-full h-full object-cover object-center will-change-transform select-none pointer-events-none transition-opacity duration-200"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#211D17]/90 via-[#211D17]/40 to-transparent pointer-events-none"
            />

            <button
              ref={backBtnRef}
              type="button"
              onClick={handleReturn}
              aria-label="Back to full villa view"
              style={{ opacity: 0, visibility: "hidden" }}
              className="absolute top-3 left-3 sm:top-5 sm:left-5 z-30 inline-flex items-center gap-2 px-3.5 py-2 bg-[#211D17]/80 hover:bg-[#79502D] text-[#F8EFE2] border border-[#F8EFE2]/30 text-[10px] tracking-[0.18em] uppercase transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Back to Villa</span>
            </button>

            <div
              ref={infoRef}
              style={{ opacity: 0, visibility: "hidden" }}
              className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 z-30 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-[#F8EFE2]"
            >
              <div className="max-w-md">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#BCA17B]">
                  {active?.title}
                </p>
                <h3 className="font-serif text-xl sm:text-3xl font-light leading-tight">
                  {activeVariant?.name}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCycle(-1)}
                  aria-label="Previous design"
                  className="w-9 h-9 rounded-full bg-[#211D17]/75 border border-[#F8EFE2]/35 flex items-center justify-center hover:bg-[#79502D] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => handleCycle(1)}
                  aria-label="Next design"
                  className="w-9 h-9 rounded-full bg-[#211D17]/75 border border-[#F8EFE2]/35 flex items-center justify-center hover:bg-[#79502D] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleSaveAndApply}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 border text-[10px] tracking-[0.16em] uppercase transition-colors ${
                    hasUnsavedDraft
                      ? "bg-[#A77B48] border-[#F8EFE2]/70 text-[#211D17] font-semibold hover:bg-[#F8EFE2]"
                      : "bg-[#79502D] border-[#F8EFE2]/35 text-[#F8EFE2] hover:bg-[#352219]"
                  }`}
                >
                  <Bookmark className="w-3 h-3" strokeWidth={1.5} />
                  <span>{hasUnsavedDraft ? "Save & Apply" : "Applied"}</span>
                </button>
                {active && activeVariantId !== "original" && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftVariantId("original");
                      setConfig((prev) => ({ ...prev, [active.id]: "original" }));
                      showToast(`Reset ${active.shortTitle} to Original.`);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#211D17]/75 border border-[#F8EFE2]/35 text-[10px] tracking-[0.16em] uppercase hover:bg-[#79502D] transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Active Category Variant Thumbnail Strip */}
        {active && (
          <div className="mt-4 p-4 sm:p-5 bg-[#EAD9C2]/40 border border-[#352219]/12">
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#79502D] font-medium">
                {active.title} — Select Design ({active.variants.length - 1}{" "}
                Variations)
              </p>
              <button
                type="button"
                onClick={handleReturn}
                className="text-[10px] tracking-[0.16em] uppercase text-[#352219]/75 hover:text-[#79502D]"
              >
                Done
              </button>
            </div>
            <div className="flex overflow-x-auto touch-pan-x no-scrollbar gap-3 pb-1">
              {active.variants.map((variant) => {
                const selected = variant.id === activeVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setCategoryVariant(active.id, variant.id)}
                    className="group shrink-0 w-[112px] sm:w-[132px] text-left focus:outline-none"
                  >
                    <div
                      className={`aspect-[16/10] w-full overflow-hidden border-2 transition-all ${
                        selected
                          ? "border-[#A77B48] ring-2 ring-[#A77B48]/35"
                          : "border-[#352219]/15 group-hover:border-[#A77B48]/70"
                      }`}
                    >
                      <img
                        src={variant.thumb}
                        alt={variant.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p
                      className={`mt-1.5 text-[10px] leading-tight truncate ${
                        selected
                          ? "text-[#352219] font-medium"
                          : "text-[#352219]/70"
                      }`}
                    >
                      {variant.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Customization Summary Panel */}
        <div className="mt-6 p-5 sm:p-6 bg-[#EAD9C2]/25 border border-[#352219]/12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#352219]/12">
            <div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#79502D] font-medium">
                Your Villa Specification
              </p>
              <p className="text-xs text-[#352219]/65 mt-0.5">
                Selections are saved automatically in your browser.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {customizedCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#352219]/25 text-[#352219] text-[10px] tracking-[0.16em] uppercase hover:bg-[#F8EFE2] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
                  <span>Reset Villa</span>
                </button>
              )}
              <button
                type="button"
                onClick={openSaveModal}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#79502D] text-[#79502D] text-[10px] tracking-[0.18em] uppercase hover:bg-[#79502D] hover:text-[#F8EFE2] transition-colors"
              >
                <Bookmark className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Save My Design</span>
              </button>
              <a
                href={buildQuotationHref()}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#79502D] text-[#F8EFE2] text-[10px] tracking-[0.18em] uppercase hover:bg-[#352219] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Request a Quotation</span>
              </a>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {VILLA_CATEGORIES.map((cat) => {
              const selectedVar =
                cat.variants.find((v) => v.id === (config[cat.id] ?? "original")) ??
                cat.variants[0];
              const isCustom = !selectedVar.isOriginal;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectFromSummary(cat.id)}
                  className={`text-left group p-1.5 border cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A77B48] ${
                    isCustom
                      ? "bg-[#F8EFE2] border-[#A77B48]/70 hover:border-[#A77B48]"
                      : "bg-transparent border-[#352219]/10 hover:border-[#A77B48]"
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#211D17]">
                    <img
                      src={selectedVar.thumb}
                      alt={`${cat.title} — ${selectedVar.name}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform"
                    />
                  </div>
                  <p className="mt-1.5 text-[9px] tracking-[0.14em] uppercase text-[#79502D] truncate">
                    {cat.shortTitle}
                  </p>
                  <p className="text-[11px] font-medium text-[#352219] truncate">
                    {selectedVar.name}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* My Saved Designs Section */}
        {savedDesigns.length > 0 && (
          <div className="mt-6 p-5 sm:p-6 bg-[#F8EFE2] border border-[#352219]/15">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#352219]/12">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#79502D] font-medium">
                  My Saved Designs ({savedDesigns.length})
                </p>
                <p className="text-xs text-[#352219]/65 mt-0.5">
                  Restore, rename, duplicate, or request a quotation for any saved villa.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedDesigns.map((design) => (
                <div
                  key={design.id}
                  className="p-4 bg-[#EAD9C2]/25 border border-[#352219]/12 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      {renamingId === design.id ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleCommitRename(design.id);
                          }}
                          className="flex items-center gap-2"
                        >
                          <input
                            type="text"
                            autoFocus
                            value={renameInput}
                            onChange={(e) => setRenameInput(e.target.value)}
                            className="flex-1 bg-[#F8EFE2] border border-[#A77B48] px-2.5 py-1 text-sm text-[#352219] focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="px-2.5 py-1 bg-[#79502D] text-[#F8EFE2] text-[10px] uppercase tracking-[0.14em]"
                          >
                            Save
                          </button>
                        </form>
                      ) : (
                        <>
                          <h4 className="font-serif text-xl text-[#352219] truncate">
                            {design.name}
                          </h4>
                          <p className="text-[10px] tracking-[0.14em] uppercase text-[#352219]/55">
                            Saved {design.savedAt}
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-6 gap-1.5">
                    {VILLA_CATEGORIES.map((cat) => {
                      const v =
                        cat.variants.find((x) => x.id === (design.config[cat.id] ?? "original")) ??
                        cat.variants[0];
                      return (
                        <div
                          key={cat.id}
                          title={`${cat.shortTitle}: ${v.name}`}
                          className="aspect-[16/10] overflow-hidden bg-[#211D17] border border-[#352219]/15"
                        >
                          <img
                            src={v.thumb}
                            alt={v.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleRestoreDesign(design)}
                      className="px-3 py-1.5 bg-[#352219] text-[#F8EFE2] text-[10px] tracking-[0.14em] uppercase hover:bg-[#79502D] transition-colors"
                    >
                      Restore
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRenamingId(design.id);
                        setRenameInput(design.name);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#352219]/20 text-[#352219] text-[10px] uppercase tracking-[0.12em] hover:border-[#A77B48]"
                    >
                      <Pencil className="w-3 h-3" strokeWidth={1.5} />
                      <span>Rename</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDuplicateDesign(design)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#352219]/20 text-[#352219] text-[10px] uppercase tracking-[0.12em] hover:border-[#A77B48]"
                    >
                      <Copy className="w-3 h-3" strokeWidth={1.5} />
                      <span>Duplicate</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteDesign(design.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#352219]/20 text-[#79502D] text-[10px] uppercase tracking-[0.12em] hover:border-[#79502D]"
                    >
                      <Trash2 className="w-3 h-3" strokeWidth={1.5} />
                      <span>Delete</span>
                    </button>
                    <a
                      href={buildQuotationHref(design.config, design.name)}
                      className="ml-auto inline-flex items-center gap-1 px-3 py-1.5 bg-[#79502D] text-[#F8EFE2] text-[10px] uppercase tracking-[0.14em] hover:bg-[#352219] transition-colors"
                    >
                      <Mail className="w-3 h-3" strokeWidth={1.5} />
                      <span>Quote</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Save Design Modal */}
        {saveModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Save My Design"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#211D17]/70 p-4"
            onClick={() => setSaveModalOpen(false)}
          >
            <form
              onSubmit={handleConfirmSave}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#F8EFE2] border border-[#352219]/20 p-6 sm:p-8 shadow-2xl"
            >
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#79502D] mb-1">
                Save Configuration
              </p>
              <h3 className="font-serif text-3xl font-light text-[#352219] mb-4">
                Name Your Villa
              </h3>
              <label
                htmlFor="save-design-name"
                className="block text-[10px] tracking-[0.18em] uppercase text-[#79502D] mb-1.5"
              >
                Design Name
              </label>
              <input
                id="save-design-name"
                type="text"
                autoFocus
                value={designNameInput}
                onChange={(e) => setDesignNameInput(e.target.value)}
                placeholder="My Dream Villa"
                className="w-full bg-white border border-[#352219]/25 px-3.5 py-2.5 text-sm text-[#352219] focus:outline-none focus:border-[#A77B48]"
              />
              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSaveModalOpen(false)}
                  className="px-4 py-2.5 border border-[#352219]/25 text-[#352219] text-[10px] tracking-[0.16em] uppercase hover:bg-[#EAD9C2]/40"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#79502D] text-[#F8EFE2] text-[10px] tracking-[0.18em] uppercase hover:bg-[#352219]"
                >
                  Save Design
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Confirmation Toast */}
        {toast && (
          <div
            role="status"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-[#352219] text-[#F8EFE2] border border-[#BCA17B]/60 text-xs tracking-[0.06em] shadow-xl"
          >
            {toast}
          </div>
        )}

        <p className="mt-3 text-[11px] tracking-[0.1em] uppercase text-[#352219]/50">
          Conceptual design visualizations — not photographs of completed
          REDFORT projects or verified commercial products.
        </p>
      </div>
    </section>
  );
}
