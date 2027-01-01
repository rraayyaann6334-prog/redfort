"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { COMPANY_CONTACT } from "@/data/companyContact";

/**
 * STAGE 7.4 — Luxury Corporate Footer
 *
 * Dark Espresso (#352219), Warm Cream (#F8EFE2), Antique Bronze (#A77B48).
 */
export function CorporateFooter() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      aria-label="REDFORT Corporate Footer"
      className="relative z-20 w-full bg-[#352219] text-[#F8EFE2] pt-16 sm:pt-20 pb-10 border-t border-[#A77B48]/25 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 lg:gap-12 pb-12 lg:pb-14 border-b border-[#A77B48]/20">
          {/* Column 1 — Company (centred on mobile) */}
          <div className="col-span-2 lg:col-span-1 text-center lg:text-left flex flex-col items-center lg:items-start">
            <Link href="/" className="inline-block mb-5">
              <div className="relative h-10 w-32">
                <Image
                  src="/brand/redfort-logo.png"
                  alt="REDFORT Wood Works LLC OPC"
                  fill
                  sizes="128px"
                  className="object-contain object-left brightness-0 invert opacity-95"
                />
              </div>
            </Link>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#A77B48] mb-3">
              {COMPANY_CONTACT.legalName}
            </p>
            <p className="text-sm text-[#F8EFE2]/75 leading-relaxed font-light max-w-xs">
              {COMPANY_CONTACT.tagline}
            </p>
          </div>

          {/* Column 2 — Explore */}
          <div>
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#A77B48] mb-5">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F8EFE2]/80">
              <li>
                <Link href="/" className="hover:text-[#A77B48] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#our-expertise" className="hover:text-[#A77B48] transition-colors">
                  Our Expertise
                </Link>
              </li>
              <li>
                <Link href="/#signature-projects" className="hover:text-[#A77B48] transition-colors">
                  Signature Projects
                </Link>
              </li>
              <li>
                <Link href="/sayruo" className="hover:text-[#A77B48] transition-colors">
                  SAYRUO Collection
                </Link>
              </li>
              <li>
                <Link href="/#material-studio" className="hover:text-[#A77B48] transition-colors">
                  Material Studio
                </Link>
              </li>
              <li>
                <Link href="/#consultation" className="hover:text-[#A77B48] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Our Expertise */}
          <div>
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#A77B48] mb-5">
              Our Expertise
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F8EFE2]/80">
              <li>
                <Link href="/projects/traditional-works" className="hover:text-[#A77B48] transition-colors">
                  Traditional Works
                </Link>
              </li>
              <li>
                <Link href="/projects/pergolas-thatching" className="hover:text-[#A77B48] transition-colors">
                  Pergolas &amp; Thatching
                </Link>
              </li>
              <li>
                <Link href="/projects/decking" className="hover:text-[#A77B48] transition-colors">
                  Premium Decking
                </Link>
              </li>
              <li>
                <Link href="/projects/cladding" className="hover:text-[#A77B48] transition-colors">
                  Architectural Cladding
                </Link>
              </li>
              <li>
                <Link href="/sayruo/fencing" className="hover:text-[#A77B48] transition-colors">
                  Fencing
                </Link>
              </li>
              <li>
                <Link href="/sayruo/tubes" className="hover:text-[#A77B48] transition-colors">
                  WPC Tubes
                </Link>
              </li>
              <li>
                <Link href="/projects/bespoke-structures" className="hover:text-[#A77B48] transition-colors">
                  Bespoke Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#A77B48] mb-5">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-[#F8EFE2]/80">
              <p className="leading-relaxed">
                {COMPANY_CONTACT.legalName}
                <br />
                {COMPANY_CONTACT.postalAddress.line1}
                <br />
                {COMPANY_CONTACT.postalAddress.line2}
              </p>
              <p>
                Tel:{" "}
                <a
                  href={COMPANY_CONTACT.officePhone.href}
                  className="hover:text-[#A77B48] transition-colors"
                >
                  {COMPANY_CONTACT.officePhone.display}
                </a>
              </p>
              <p>
                Mobile:{" "}
                <a
                  href={COMPANY_CONTACT.mobilePhone.href}
                  className="hover:text-[#A77B48] transition-colors"
                >
                  {COMPANY_CONTACT.mobilePhone.display}
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  href={COMPANY_CONTACT.email.href}
                  className="hover:text-[#A77B48] transition-colors break-all"
                >
                  {COMPANY_CONTACT.email.display}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8EFE2]/60">
          <p>
            © {year} {COMPANY_CONTACT.legalName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#F8EFE2]/80 hover:text-[#A77B48] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
