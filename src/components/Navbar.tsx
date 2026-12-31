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
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          isTransparent
            ? "bg-transparent text-ivory"
            : "bg-ivory/95 backdrop-blur-md text-espresso border-b border-espresso/10"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          {/* Official REDFORT Logo */}
          <Link
            href="/"
            aria-label="REDFORT Home"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-sand"
          >
            <div className="relative h-10 w-32 sm:h-11 sm:w-36">
              <Image
                src="/brand/redfort-logo.png"
                alt="REDFORT Wood Works LLC OPC"
                fill
                priority
                sizes="144px"
                className={`object-contain object-left transition-[filter] duration-500 ${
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

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-sand ${
              isTransparent ? "drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]" : ""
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

      {/* Accessible Full-Screen Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 bg-espresso text-ivory pt-24 pb-10 px-6 overflow-y-auto flex flex-col justify-between lg:hidden"
        >
          <nav
            aria-label="Mobile Primary"
            className="flex flex-col divide-y divide-ivory/10"
          >
            {PHASE1_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 font-serif text-3xl font-light tracking-wide text-ivory hover:text-sand transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="pt-8 mt-8 border-t border-ivory/15 text-[11px] tracking-[0.16em] uppercase text-ivory/50">
            REDFORT WOOD WORKS LLC OPC
          </p>
        </div>
      )}
    </>
  );
}
