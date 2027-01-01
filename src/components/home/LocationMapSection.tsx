import { ArrowUpRight } from "lucide-react";
import { COMPANY_CONTACT } from "@/data/companyContact";

/**
 * STAGE 7.3 — Location Map Section
 *
 * Clean, unobstructed Google Maps embed showing the exact REDFORT business
 * listing and native red marker, with centred Get Directions and Open in Maps
 * actions directly below.
 */
export function LocationMapSection() {
  return (
    <section
      id="location-map"
      aria-label="Find REDFORT"
      className="relative z-20 w-full py-10 sm:py-14 bg-[#F8EFE2] border-t border-[#352219]/12 overflow-x-clip"
    >
      <div className="w-[90%] max-w-[1440px] mx-auto">
        <div className="relative w-full h-[300px] lg:h-[420px] rounded-[8px] overflow-hidden border border-[#352219]/15 bg-[#EAE0CE]">
          <iframe
            title="REDFORT Abu Dhabi & Musaffah Area Map"
            src={COMPANY_CONTACT.map.abuDhabiEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0 block"
            allowFullScreen
          />
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={COMPANY_CONTACT.map.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 bg-[#79502D] text-[#F8EFE2] text-[11px] tracking-[0.18em] uppercase hover:bg-[#352219] transition-colors"
          >
            <span>Get Directions</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </a>
          <a
            href={COMPANY_CONTACT.map.openInMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 border border-[#352219]/25 text-[#352219] text-[11px] tracking-[0.18em] uppercase hover:bg-[#EAD9C2]/50 transition-colors"
          >
            <span>Open in Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
