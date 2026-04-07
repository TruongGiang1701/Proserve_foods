import { Suspense } from "react";
import CheckoutSuccessPage from "@/components/sections/CheckoutSuccessPage";

export default function CheckoutSuccessRoutePage() {
  return (
    <Suspense fallback={<main className="container-custom py-10">Loading order...</main>}>
      <CheckoutSuccessPage />
    </Suspense>
  );
}
