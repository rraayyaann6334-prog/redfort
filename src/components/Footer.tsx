import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FOOTER_LINKS, LEGAL_NAME, SITE_NAME } from "@/data/site";

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-espresso text-ivory border-t border-ivory/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-12 lg:pt-28 lg:pb-14">
        {/* Top Row: Brand & Enquiry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-ivory/12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-serif text-4xl sm:text-5xl tracking-[0.2em] font-light uppercase text-ivory inline-block"
            >
              {SITE_NAME}
            </Link>
            <p className="mt-5 text-sm text-ivory/65 leading-relaxed max-w-md">
              Traditional architectural works, premium outdoor decking, timber
              and woven structures, and UAE stockist of SAYRUO wood-plastic
              composite products made in Malaysia.
            </p>
            <p className="mt-6 text-[11px] tracking-[0.2em] uppercase text-sand">
              {LEGAL_NAME}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 lg:pl-8">
            <div>
              <h3 className="text-[11px] tracking-[0.2em] uppercase text-sand mb-5">
                Company
              </h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory/75 hover:text-ivory transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] tracking-[0.2em] uppercase text-sand mb-5">
                Services
              </h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.services.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory/75 hover:text-ivory transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] tracking-[0.2em] uppercase text-sand mb-5">
                SAYRUO
              </h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.sayruo.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory/75 hover:text-ivory transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] tracking-[0.2em] uppercase text-sand mb-5">
                Resources
              </h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.resources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory/75 hover:text-ivory transition-colors inline-flex items-center gap-1"
                    >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-ivory border-b border-sand pb-1 hover:text-sand transition-colors"
              >
                <span>Enquire</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/50">
          <p>
            &copy; {year} {LEGAL_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <span>Official contact &amp; social details pending confirmation.</span>
            <Link
              href="/resources#privacy"
              className="hover:text-ivory transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/resources#terms"
              className="hover:text-ivory transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
