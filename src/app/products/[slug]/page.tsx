import { notFound } from "next/navigation";
import { SAYRUO_PRODUCTS } from "@/data/sayruoCatalog";
import { SayruoProductDetailClient } from "@/components/SayruoProductDetailClient";

export function generateStaticParams() {
  return SAYRUO_PRODUCTS.map((p) => ({ slug: p.id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = SAYRUO_PRODUCTS.find((p) => p.id === slug);
  if (!product) notFound();

  const related = SAYRUO_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return <SayruoProductDetailClient product={product} related={related} />;
}
