import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SayruoCategory } from "@/data/sayruo";
import { EnquirySection } from "@/components/home/EnquirySection";

export function SayruoCategoryView({ category }: { category: SayruoCategory }) {
  return (
    <>
      <PageHeader
        eyebrow="SAYRUO Collection · Made in Malaysia"
        title={category.title}
        description={category.description}
        image={category.image}
        imageAlt={category.imageAlt}
        backHref="/sayruo"
        backLabel="Back to SAYRUO Collection"
      />
      <section className="py-20 lg:py-28 bg-ivory text-espresso">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.22em] uppercase text-olive mb-4">
              Typical Applications
            </p>
            <ul className="divide-y divide-espresso/10">
              {category.applications.map((app) => (
                <li
                  key={app}
                  className="py-4 font-serif text-2xl font-light text-espresso"
                >
                  {app}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:pl-12 flex flex-col justify-between">
            <div className="p-8 bg-ivory-muted border border-espresso/10">
              <p className="text-[11px] tracking-[0.2em] uppercase text-walnut mb-3">
                Specification Notice
              </p>
              <p className="text-sm sm:text-base text-espresso/75 leading-relaxed">
                {category.availabilityNote}
              </p>
            </div>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-espresso text-ivory text-xs tracking-[0.18em] uppercase hover:bg-walnut transition-colors"
              >
                <span>Request Product Information</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
