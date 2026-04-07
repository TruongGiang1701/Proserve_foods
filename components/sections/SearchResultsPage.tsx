"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import {
  type SearchScope,
  searchAllForResultsPage,
} from "@/lib/search/catalog";

export default function SearchResultsPage() {
  const params = useSearchParams();
  const q = params.get("q")?.trim() ?? "";
  const scopeRaw = params.get("scope") ?? "all";
  const scope = (["all", "products", "categories", "suppliers"].includes(scopeRaw)
    ? scopeRaw
    : "all") as SearchScope;

  const { products, topsellers, categories } = useMemo(
    () => searchAllForResultsPage(q, scope),
    [q, scope],
  );

  const hasAny = products.length > 0 || topsellers.length > 0 || categories.length > 0;

  return (
    <main className="bg-[#f8faf7] py-10 md:py-12">
      <div className="container-custom">
        <header className="mb-8">
          <h1 className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold text-[#79ad45]">
            Search results
          </h1>
          {q ? (
            <p className="mt-2 text-sm text-gray-600">
              Showing matches for <span className="font-extrabold text-gray-900">&quot;{q}&quot;</span>
              {scope !== "all" ? (
                <span className="text-gray-500">
                  {" "}
                  · Scope: <span className="font-bold capitalize">{scope}</span>
                </span>
              ) : null}
            </p>
          ) : (
            <p className="mt-2 text-sm text-gray-600">Enter a search term in the header to find products.</p>
          )}
        </header>

        {!q ? null : !hasAny ? (
          <div className="rounded-xl border border-black/10 bg-white p-8 text-center">
            <p className="text-sm font-bold text-gray-700">No results found.</p>
            <p className="mt-2 text-xs text-gray-500">
              Try another keyword or switch the search scope in the header.
            </p>
            <Link
              href="/promotions?category=all"
              className="mt-4 inline-flex rounded-md bg-[#79ad45] px-3 py-2 text-xs font-extrabold text-white"
            >
              Browse all products
            </Link>
          </div>
        ) : (
          <div className="grid gap-10">
            {products.length > 0 ? (
              <section>
                <h2 className="mb-4 text-lg font-extrabold text-gray-900">
                  Products ({products.length})
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {products.map((hit) => (
                    <li key={hit.id}>
                      <Link
                        href={hit.href}
                        className="flex gap-3 rounded-2xl border border-black/10 bg-white p-3 transition hover:border-[#79ad45]/40 hover:shadow-md"
                      >
                        {hit.imageSrc ? (
                          <Image
                            src={hit.imageSrc}
                            alt=""
                            width={88}
                            height={88}
                            className="h-20 w-20 shrink-0 rounded-lg object-cover"
                          />
                        ) : null}
                        <div className="min-w-0">
                          <p className="font-extrabold text-gray-900">{hit.name}</p>
                          <p className="mt-0.5 text-xs text-gray-600">{hit.subtitle}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {topsellers.length > 0 ? (
              <section>
                <h2 className="mb-4 text-lg font-extrabold text-gray-900">
                  Featured supply ({topsellers.length})
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {topsellers.map((hit) => (
                    <li key={hit.id}>
                      <Link
                        href={hit.href}
                        className="flex gap-3 rounded-2xl border border-black/10 bg-white p-3 transition hover:border-[#79ad45]/40 hover:shadow-md"
                      >
                        <Image
                          src={hit.imageSrc}
                          alt=""
                          width={88}
                          height={88}
                          className="h-20 w-20 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <p className="font-extrabold text-gray-900">{hit.name}</p>
                          <p className="mt-0.5 line-clamp-2 text-xs text-gray-600">{hit.subtitle}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {categories.length > 0 ? (
              <section>
                <h2 className="mb-4 text-lg font-extrabold text-gray-900">
                  Categories ({categories.length})
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {categories.map((hit) => (
                    <li key={hit.id}>
                      <Link
                        href={hit.href}
                        className="inline-flex rounded-full border border-[#79ad45] bg-white px-4 py-2 text-sm font-extrabold text-[#79ad45] hover:bg-[#79ad45] hover:text-white"
                      >
                        {hit.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        )}
      </div>
    </main>
  );
}
