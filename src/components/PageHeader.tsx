import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  backHref?: string;
  backLabel?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  backHref = "/",
  backLabel = "Back to Home",
}: PageHeaderProps) {
  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 border-b border-espresso/10 bg-ivory">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-walnut hover:text-espresso transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>{backLabel}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <p className="text-[11px] tracking-[0.22em] uppercase text-walnut mb-4">
              {eyebrow}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.03] tracking-tight text-espresso">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base text-espresso/75 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {image && (
          <div className="mt-12 lg:mt-16 relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden bg-espresso/5">
            <Image
              src={image}
              alt={imageAlt || title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
