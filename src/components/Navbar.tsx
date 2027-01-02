"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const PHASE1_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Traditional Works", href: "/traditional-works" },
  { label: "Decking", href: "/decking" },
  { label: "SAYRUO", href: "/sayruo" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (isHome) {
        const heroTrack = document.querySelector("[data-hero-track]");
        if (heroTrack) {
          const rect = heroTrack.getBoundingClientRect();
          setScrolled(rect.bottom <= 80);
          return;
        }
      }
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "opacity-0 pointer-events-none -translate-y-2 bg-transparent text-ivory"
            : "opacity-100 pointer-events-auto translate-y-0 bg-ivory/[0.98] lg:bg-ivory/95 lg:backdrop-blur-md text-espresso border-b border-espresso/10"
        }`}
      >
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] lg:h-20 flex items-center justify-center lg:justify-between gap-4 sm:gap-6">
          {/* Official REDFORT Logo (centred on mobile, left-aligned on desktop) */}
          <Link
            href="/"
            aria-label="REDFORT Home"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-sand"
          >
            <div className="relative h-9 w-28 sm:h-10 sm:w-32 lg:h-11 lg:w-36">
              <Image
                src="/brand/redfort-logo.png"
                alt="REDFORT Wood Works LLC OPC"
                fill
                priority
                sizes="(max-width: 640px) 112px, 144px"
                className={`object-contain object-center lg:object-left transition-[filter] duration-500 ${
                  isTransparent
                    ? "drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
                    : ""
                }`}
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {PHASE1_NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[12px] tracking-[0.16em] uppercase py-1 transition-colors duration-300 ${
                    isTransparent
                      ? isActive
                        ? "text-ivory drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                        : "text-ivory/85 hover:text-ivory drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                      : isActive
                        ? "text-walnut"
                        : "text-espresso/75 hover:text-espresso"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button (pinned right, 44px+ thumb target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden absolute right-4 sm:right-8 inline-flex items-center justify-center w-11 h-11 rounded-full active:scale-95 transition-transform focus:outline-none focus-visible:ring-1 focus-visible:ring-sand ${
              isTransparent
                ? "text-ivory drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                : "text-espresso"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" strokeWidth={1.5} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </header>

      {/* Accessible Full-Screen Mobile Menu (lightweight GPU-only transition) */}
      <div
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileOpen}
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-40 bg-espresso text-ivory pt-20 pb-8 px-6 overflow-y-auto flex flex-col justify-between lg:hidden transition-[opacity,transform,visibility] duration-300 ease-out will-change-[opacity,transform] ${
          mobileOpen
            ? "opacity-100 translate-y-0 visible pointer-events-auto"
            : "opacity-0 -translate-y-2 invisible pointer-events-none"
        }`}
      >
        <nav
          aria-label="Mobile Primary"
          className="flex flex-col divide-y divide-ivory/10 mt-2"
        >
          {PHASE1_NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className={`py-4 min-h-[56px] flex items-center justify-between font-serif text-[28px] sm:text-3xl font-light tracking-wide transition-colors active:text-sand ${
                  isActive ? "text-sand" : "text-ivory hover:text-sand"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-sand shrink-0" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom thumb-zone footer */}
        <div className="pt-6 mt-6 border-t border-ivory/15 flex flex-col gap-4">
          <Link
            href="/contact"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => setMobileOpen(false)}
            className="w-full min-h-[48px] flex items-center justify-center bg-sand text-espresso text-[11px] font-medium tracking-[0.2em] uppercase active:opacity-90 transition-opacity"
          >
            Request Consultation
          </Link>
          <p className="text-[10px] tracking-[0.18em] uppercase text-ivory/50 text-center">
            REDFORT WOOD WORKS LLC OPC
          </p>
        </div>
      </div>
    </>
  );
}
