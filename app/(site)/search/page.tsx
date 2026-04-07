import { Suspense } from "react";
import SearchResultsPage from "@/components/sections/SearchResultsPage";

export default function SearchRoutePage() {
  return (
    <Suspense fallback={<main className="container-custom py-10">Loading search…</main>}>
      <SearchResultsPage />
    </Suspense>
  );
}
