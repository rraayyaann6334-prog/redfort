import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function FeaturedProjectsSection() {
  const featured = PROJECTS.slice(0, 5);

  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-ivory text-espresso border-b border-espresso/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-walnut mb-4">
              Selected Portfolio
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.04]">
              Featured Projects.
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-espresso border-b border-espresso pb-2 hover:text-walnut hover:border-walnut transition-colors self-start sm:self-auto"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-14">
          {/* Primary Wide Feature */}
          {featured[0] && (
            <Link
              href={`/projects/${featured[0].slug}`}
              className="group lg:col-span-7 flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-espresso/5">
                <Image
                  src={featured[0].heroImage}
                  alt={featured[0].heroAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover arch-image-zoom"
                />
              </div>
              <div className="pt-5 flex items-baseline justify-between gap-4 border-t border-espresso/10 mt-4">
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-walnut mb-1.5">
                    {featured[0].category}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-espresso group-hover:text-walnut transition-colors">
                    {featured[0].title}
                  </h3>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-espresso/45 group-hover:text-walnut shrink-0"
                  strokeWidth={1.5}
                />
              </div>
            </Link>
          )}

          {/* Tall Right Companion */}
          {featured[1] && (
            <Link
              href={`/projects/${featured[1].slug}`}
              className="group lg:col-span-5 flex flex-col"
            >
              <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden bg-espresso/5">
                <Image
                  src={featured[1].heroImage}
                  alt={featured[1].heroAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover arch-image-zoom"
                />
              </div>
              <div className="pt-5 flex items-baseline justify-between gap-4 border-t border-espresso/10 mt-4">
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-walnut mb-1.5">
                    {featured[1].category}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-espresso group-hover:text-walnut transition-colors">
                    {featured[1].title}
                  </h3>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-espresso/45 group-hover:text-walnut shrink-0"
                  strokeWidth={1.5}
                />
              </div>
            </Link>
          )}

          {/* Second Row: 3-column Balanced Trio */}
          {featured.slice(2, 5).map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group lg:col-span-4 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso/5">
                <Image
                  src={project.heroImage}
                  alt={project.heroAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover arch-image-zoom"
                />
              </div>
              <div className="pt-4 flex items-baseline justify-between gap-3 border-t border-espresso/10 mt-4">
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-walnut mb-1">
                    {project.category}
                  </p>
                  <h3 className="font-serif text-2xl font-light text-espresso group-hover:text-walnut transition-colors">
                    {project.title}
                  </h3>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-espresso/45 group-hover:text-walnut shrink-0"
                  strokeWidth={1.5}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
