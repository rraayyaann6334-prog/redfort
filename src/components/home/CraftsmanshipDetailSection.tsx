"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { CRAFTSMANSHIP_HOTSPOTS } from "@/data/projects";

export function CraftsmanshipDetailSection() {
  const [activeId, setActiveId] = useState(CRAFTSMANSHIP_HOTSPOTS[0].id);
  const active =
    CRAFTSMANSHIP_HOTSPOTS.find((h) => h.id === activeId) ||
    CRAFTSMANSHIP_HOTSPOTS[0];

  return (
    <section className="py-24 sm:py-32 bg-espresso text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Interactive Detail Photograph */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso-light">
              <Image
                src="/images/traditional-roof-detail.webp"
                alt="Close-up architectural photograph showing woven roofing texture, timber beams, and rope-bound column joints"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-espresso/15"
              />

              {/* Accessible Interactive Hotspots */}
              {CRAFTSMANSHIP_HOTSPOTS.map((spot, idx) => {
                const isSelected = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    onFocus={() => setActiveId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`Inspect ${spot.label}`}
                    aria-pressed={isSelected}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sand ${
                      isSelected
                        ? "bg-ivory text-espresso border-ivory scale-110"
                        : "bg-espresso/70 text-ivory border-ivory/70 hover:bg-sand hover:text-espresso hover:border-sand"
                    }`}
                  >
                    <Plus
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isSelected ? "rotate-45" : ""
                      }`}
                      strokeWidth={1.75}
                    />
                    <span className="sr-only">
                      {idx + 1}: {spot.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-[11px] tracking-[0.18em] uppercase text-ivory/50">
              Select a marker to inspect visible architectural details.
            </p>
          </div>

          {/* Right Narrative & Hotspot Detail */}
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.24em] uppercase text-sand mb-4">
              Craftsmanship in Detail
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light leading-[1.05] text-ivory">
              Honest Materials, Thoughtful Joinery.
            </h2>

            <div className="mt-10 p-6 sm:p-8 border border-ivory/15 bg-espresso-light/60">
              <p className="text-[11px] tracking-[0.2em] uppercase text-sand mb-2">
                Selected Detail
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-ivory">
                {active.label}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-ivory/78 leading-relaxed">
                {active.detail}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {CRAFTSMANSHIP_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`text-left px-4 py-3 text-xs tracking-[0.08em] border transition-colors ${
                      isSelected
                        ? "border-sand text-ivory bg-ivory/5"
                        : "border-ivory/15 text-ivory/60 hover:text-ivory hover:border-ivory/40"
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
