"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  type SearchHit,
  type SearchHitCategory,
  type SearchScope,
  searchGroupedForDropdown,
} from "@/lib/search/catalog";

const MIN_CHARS = 2;

function DropdownHitLink({
  hit,
  onPick,
}: {
  hit: SearchHit;
  onPick: () => void;
}) {
  const sub =
    hit.kind === "product"
      ? hit.subtitle
      : hit.kind === "topseller"
        ? `Top seller · ${hit.subtitle.slice(0, 48)}${hit.subtitle.length > 48 ? "…" : ""}`
        : hit.subtitle;

  return (
    <Link
      href={hit.href}
      className="header-search-dropdown-item"
      onClick={onPick}
    >
      {hit.kind !== "category" && hit.imageSrc ? (
        <span className="header-search-dropdown-thumb">
          <Image
            src={hit.imageSrc}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded object-cover"
          />
        </span>
      ) : (
        <span
          className="header-search-dropdown-thumb header-search-dropdown-thumb--cat"
          aria-hidden
        >
          <i className="lni lni-folder-1" />
        </span>
      )}
      <span className="header-search-dropdown-text">
        <span className="header-search-dropdown-title">{hit.name}</span>
        <span className="header-search-dropdown-sub">{sub}</span>
      </span>
    </Link>
  );
}

export default function HeaderSearch() {
  const router = useRouter();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<SearchScope>("all");
  const [open, setOpen] = useState(false);

  const grouped = useMemo((): {
    categories: SearchHitCategory[];
    products: SearchHit[];
  } => {
    if (query.trim().length < MIN_CHARS) {
      return { categories: [], products: [] };
    }
    return searchGroupedForDropdown(query, scope);
  }, [query, scope]);

  const hasResults =
    grouped.categories.length > 0 || grouped.products.length > 0;

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const goSearch = useCallback(() => {
    const q = query.trim();
    if (!q) return;
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}&scope=${scope}`);
  }, [query, router, scope]);

  return (
    <div ref={wrapRef} className="header-search-wrap">
      <form
        className="header-search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          goSearch();
        }}
      >
        <input
          type="search"
          name="q"
          value={query}
          placeholder="I'm looking for (Product name, Application, Supplier etc.)"
          aria-label="Search products"
          aria-controls="header-search-suggestions"
          autoComplete="off"
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(e.target.value.trim().length >= MIN_CHARS);
          }}
          onFocus={() => {
            if (query.trim().length >= MIN_CHARS) setOpen(true);
          }}
        />
        <select
          aria-label="Search scope"
          value={scope}
          onChange={(e) => setScope(e.target.value as SearchScope)}
        >
          <option value="all">All</option>
          <option value="products">Products</option>
          <option value="suppliers">Suppliers</option>
          <option value="categories">Categories</option>
        </select>
        <button type="submit" aria-label="Search">
          <i className="lni lni-search-1" aria-hidden />
        </button>
      </form>

      {open && hasResults ? (
        <div id="header-search-suggestions" className="header-search-dropdown">
          {grouped.categories.length > 0 ? (
            <>
              <p className="header-search-dropdown-label">Categories</p>
              <ul className="header-search-dropdown-list">
                {grouped.categories.map((hit) => (
                  <li key={`${hit.kind}-${hit.id}`}>
                    <DropdownHitLink hit={hit} onPick={() => setOpen(false)} />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {grouped.products.length > 0 ? (
            <>
              <p className="header-search-dropdown-label">Products</p>
              <ul className="header-search-dropdown-list">
                {grouped.products.map((hit) => (
                  <li key={`${hit.kind}-${hit.id}`}>
                    <DropdownHitLink hit={hit} onPick={() => setOpen(false)} />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <button
            type="button"
            className="header-search-dropdown-footer"
            onClick={goSearch}
          >
            See all results for &quot;{query.trim()}&quot;
          </button>
        </div>
      ) : null}
    </div>
  );
}
