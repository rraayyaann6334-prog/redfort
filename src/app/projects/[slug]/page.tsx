import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { PROJECTS } from "@/data/projects";
import { SIGNATURE_CATEGORIES } from "@/data/signatureProjects";
import { SignatureCategoryView } from "@/components/SignatureCategoryView";
import { EnquirySection } from "@/components/home/EnquirySection";

export function generateStaticParams() {
  const sigSlugs = SIGNATURE_CATEGORIES.map((c) => ({ slug: c.slug }));
  const projSlugs = PROJECTS.map((p) => ({ slug: p.slug }));
  return [...sigSlugs, ...projSlugs];
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const sigIndex = SIGNATURE_CATEGORIES.findIndex((c) => c.slug === slug);
  if (sigIndex !== -1) {
    const category = SIGNATURE_CATEGORIES[sigIndex];
    const nextCategory =
      SIGNATURE_CATEGORIES[(sigIndex + 1) % SIGNATURE_CATEGORIES.length];
    return (
      <SignatureCategoryView category={category} nextCategory={nextCategory} />
    );
  }

  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageHeader
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        image={project.heroImage}
        imageAlt={project.heroAlt}
        backHref="/projects"
        backLabel="Back to Projects"
      />
      <section className="py-20 lg:py-28 bg-ivory text-espresso">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            <div className="lg:col-span-4">
              <p className="text-[11px] tracking-[0.22em] uppercase text-walnut mb-4">
                Visible Architectural Features
              </p>
              <ul className="divide-y divide-espresso/10">
                {project.features.map((f) => (
                  <li key={f} className="py-3 text-sm text-espresso/80">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.gallery.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-espresso/5"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs tracking-[0.14em] uppercase text-espresso/50 border-t border-espresso/10 pt-6">
            Temporary descriptive project title — official project name,
            location, and client details pending confirmation.
          </p>
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
