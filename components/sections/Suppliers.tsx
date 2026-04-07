"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  supplierFilters,
  suppliers,
  suppliersHeading,
} from "@/lib/constants/suppliers";

function Pill({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-extrabold",
        active
          ? "border-[#75a944] bg-[#75a944] text-white"
          : "border-black/10 bg-white text-gray-700 hover:bg-gray-50",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

export default function Suppliers() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return suppliers.filter((s) => {
      const matchesQuery =
        q.length === 0 ||
        s.name.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q) ||
        s.categories.some((c) => c.toLowerCase().includes(q));
      const matchesCategory = !category || s.categories.includes(category);
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  return (
    <main className="bg-[#f5f5f5] py-10 md:py-12">
      <div className="container-custom">
        <header className="text-center">
          <h1 className="text-[clamp(1.55rem,3.3vw,2.25rem)] font-extrabold text-[#79ad45]">
            {suppliersHeading.title}
          </h1>
          <p className="mx-auto mt-2 max-w-[52ch] text-sm leading-relaxed text-gray-600">
            {suppliersHeading.subtitle}
          </p>
        </header>

        <section className="mt-6 rounded-xl border border-black/10 bg-white p-4 md:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <label className="relative block w-full md:max-w-[520px]">
              <span className="sr-only">Search suppliers</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by supplier name, country, category..."
                className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 pr-10 text-sm text-gray-800 outline-none focus:border-[#75a944]"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <i className="lni lni-search-1" aria-hidden />
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <Pill
                active={!category}
                label="All"
                onClick={() => setCategory(null)}
              />
              {supplierFilters.categories.map((c) => (
                <Pill
                  key={c}
                  active={category === c}
                  label={c}
                  onClick={() => setCategory(c)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <article
              key={s.id}
              className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_4px_14px_rgba(17,24,39,0.07)]"
            >
              <div className="relative flex min-h-[180px] items-center justify-center bg-gradient-to-br from-[#d8e8cf] to-[#b8d2a7] p-4">
                {s.imageSrc ? (
                  <Image
                    src={s.imageSrc}
                    alt={s.imageAlt ?? s.name}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    priority={false}
                  />
                ) : (
                  <div className="text-center text-gray-700">
                    <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-[#2f6c16]">
                      <i className="lni lni-image-1" aria-hidden />
                    </div>
                    <p className="mx-auto max-w-[28ch] text-xs leading-snug">
                      {s.imageHint}
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-extrabold text-gray-900">
                      {s.name}
                    </h2>
                    <p className="mt-1 text-xs font-bold text-gray-600">
                      {s.country}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#f7941d] px-2.5 py-1 text-[0.66rem] font-extrabold uppercase tracking-wide text-white">
                    Verified
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {s.categories.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-black/10 bg-gray-50 px-2.5 py-1 text-[0.7rem] font-bold text-gray-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                <ul className="mt-3 grid gap-1 text-xs leading-relaxed text-gray-600">
                  {s.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#75a944]" />
                      <span className="min-w-0">{h}</span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-black/5 bg-gray-50 p-3">
                  <div>
                    <dt className="text-[0.62rem] font-extrabold uppercase tracking-wide text-gray-500">
                      MOQ
                    </dt>
                    <dd className="mt-1 text-xs font-extrabold text-gray-900">
                      {s.moq}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.62rem] font-extrabold uppercase tracking-wide text-gray-500">
                      Lead time
                    </dt>
                    <dd className="mt-1 text-xs font-extrabold text-gray-900">
                      {s.leadTime}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    className="inline-flex flex-1 items-center justify-center rounded-md bg-[#79ad45] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#6b9c3d]"
                  >
                    Request Contact
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-md border border-[#79ad45] bg-white px-3 py-2 text-xs font-extrabold text-[#2f6c16] hover:bg-[#f3f8ee]"
                    aria-label="Save supplier"
                  >
                    <i className="lni lni-heart" aria-hidden />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        {filtered.length === 0 ? (
          <p className="mt-8 text-center text-sm font-bold text-gray-600">
            No suppliers found. Try a different search or filter.
          </p>
        ) : null}
      </div>
    </main>
  );
}

