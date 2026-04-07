import ProductsCategory from "@/components/sections/ProductsCategory";
import { Suspense } from "react";

export default function PromotionsPage() {
  return (
    <Suspense fallback={<main className="container-custom py-10">Loading products...</main>}>
      <ProductsCategory />
    </Suspense>
  );
}

