import ProductDetail from "@/components/sections/ProductDetail";
import {
  catalogProductBySlug,
  featuredSupplyBySlug,
  featuredSupplyToCatalogProduct,
  isProductCategorySlug,
} from "@/lib/constants/products";
import { notFound, redirect } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductOrCategoryPage({ params }: Props) {
  const { slug } = await params;

  if (isProductCategorySlug(slug)) {
    redirect(`/promotions?category=${slug}`);
  }

  const product = catalogProductBySlug(slug);
  if (!product) {
    const featured = featuredSupplyBySlug(slug);
    if (!featured) notFound();
    return <ProductDetail product={featuredSupplyToCatalogProduct(featured)} />;
  }

  return <ProductDetail product={product} />;
}
