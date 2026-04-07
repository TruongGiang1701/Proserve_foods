"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { getCartItems, setCartItems } from "@/lib/cart/client";
import {
  catalogProducts,
  getProductImportedAt,
  getProductRating,
  getProductSoldCount,
  productCategories,
  productsCategoryHeading,
} from "@/lib/constants/products";

type FilterKey = "all" | "promotions" | (typeof productCategories)[number]["id"];
type SortKey =
  | "default"
  | "popularity"
  | "rating"
  | "newest"
  | "price_asc"
  | "price_desc";

export default function ProductsCategory() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [quantityById, setQuantityById] = useState<Record<string, number>>({});
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const selectedFilter = useMemo<FilterKey>(() => {
    const queryCategory = searchParams.get("category");
    if (!queryCategory) return "all";
    if (queryCategory === "all" || queryCategory === "promotions") {
      return queryCategory;
    }
    const existed = productCategories.some((c) => c.id === queryCategory);
    return existed ? queryCategory : "all";
  }, [searchParams]);

  const selectedSort = useMemo<SortKey>(() => {
    const s = searchParams.get("sort") ?? "default";
    const allowed: SortKey[] = [
      "default",
      "popularity",
      "rating",
      "newest",
      "price_asc",
      "price_desc",
    ];
    return (allowed.includes(s as SortKey) ? (s as SortKey) : "default");
  }, [searchParams]);

  const discountedProducts = useMemo(
    () =>
      catalogProducts
        .filter((item) => item.discountPercent > 0)
        .sort((a, b) =>
          b.discountPercent === a.discountPercent
            ? a.name.localeCompare(b.name)
            : b.discountPercent - a.discountPercent,
        ),
    [],
  );

  const displayProducts = useMemo(() => {
    const source =
      selectedFilter === "promotions"
        ? discountedProducts
        : selectedFilter === "all"
          ? catalogProducts
          : catalogProducts.filter((item) => item.categoryId === selectedFilter);
    const withFinalPrice = (p: (typeof source)[number]) =>
      selectedFilter === "promotions"
        ? p.price * (1 - p.discountPercent / 100)
        : p.price;

    const sorted = [...source];
    sorted.sort((a, b) => {
      if (selectedSort === "price_asc") {
        return withFinalPrice(a) - withFinalPrice(b) || a.name.localeCompare(b.name);
      }
      if (selectedSort === "price_desc") {
        return withFinalPrice(b) - withFinalPrice(a) || a.name.localeCompare(b.name);
      }
      if (selectedSort === "newest") {
        return (
          Date.parse(getProductImportedAt(b)) - Date.parse(getProductImportedAt(a)) ||
          a.name.localeCompare(b.name)
        );
      }
      if (selectedSort === "popularity") {
        return (
          getProductSoldCount(b) - getProductSoldCount(a) ||
          a.name.localeCompare(b.name)
        );
      }
      if (selectedSort === "rating") {
        return (
          getProductRating(b) - getProductRating(a) ||
          getProductSoldCount(b) - getProductSoldCount(a) ||
          a.name.localeCompare(b.name)
        );
      }
      return a.name.localeCompare(b.name);
    });
    return sorted;
  }, [discountedProducts, selectedFilter, selectedSort]);

  const selectedCategory = useMemo(() => {
    if (selectedFilter === "all") return { title: "All Products" };
    if (selectedFilter === "promotions") return { title: "Promotions" };
    return productCategories.find((c) => c.id === selectedFilter) ?? { title: "Products" };
  }, [selectedFilter]);

  const getQuantity = (id: string) => quantityById[id] ?? 1;

  const updateQuantity = (id: string, nextQty: number) => {
    setQuantityById((prev) => ({ ...prev, [id]: Math.max(1, nextQty) }));
  };

  const addToCart = (productId: string) => {
    const product = catalogProducts.find((item) => item.id === productId);
    if (!product) return;

    const qty = getQuantity(productId);
    const finalPrice = Number(
      (product.price * (1 - product.discountPercent / 100)).toFixed(2),
    );
    const current = getCartItems();
    const existed = current.find((item) => item.id === product.id);
    const next = existed
      ? current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + qty } : item,
        )
      : [
          ...current,
          {
            id: product.id,
            name: product.name,
            price: finalPrice,
            quantity: qty,
            imageHint: product.images[0] ?? product.name,
            imageSrc: product.images[0],
          },
        ];

    setCartItems(next);
    setQuantityById((prev) => ({ ...prev, [productId]: 1 }));
    setToast(`Added ${qty} × ${product.name} to cart.`);
    window.dispatchEvent(new Event("focus"));
  };

  return (
    <main className="relative bg-[#f8faf7] py-10 md:py-12">
      {toast ? (
        <div
          className="fixed bottom-6 left-1/2 z-50 max-w-[min(92vw,28rem)] -translate-x-1/2 rounded-lg border border-[#79ad45]/30 bg-[#79ad45] px-4 py-3 text-center text-sm font-extrabold text-white shadow-lg"
          role="status"
        >
          {toast}
        </div>
      ) : null}
      <div className="container-custom">
        <header className="mb-6 rounded-2xl border border-black/10 bg-white p-5 md:p-6">
          <h1 className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold text-[#79ad45]">
            {productsCategoryHeading.title}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-gray-600 md:text-base">
            {productsCategoryHeading.subtitle}
          </p>
        </header>

        <section className="mb-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-gray-800">
              Filter by category
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label className="text-xs font-extrabold text-gray-600" htmlFor="products-sort">
                  Sort
                </label>
                <select
                  id="products-sort"
                  value={selectedSort}
                  onChange={(e) => {
                    const next = e.target.value as SortKey;
                    const category = selectedFilter;
                    router.push(`/promotions?category=${encodeURIComponent(category)}&sort=${encodeURIComponent(next)}`);
                  }}
                  className="h-10 rounded-md border border-black/10 bg-white px-3 text-sm font-bold text-gray-800"
                >
                  <option value="default">Default order</option>
                  <option value="popularity">Most popular</option>
                  <option value="rating">Highest rated</option>
                  <option value="newest">Newest</option>
                  <option value="price_asc">Price: low to high</option>
                  <option value="price_desc">Price: high to low</option>
                </select>
              </div>
              <span className="text-xs font-bold text-gray-500">
                Showing: {selectedCategory.title} ({displayProducts.length} products)
              </span>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Link
              href={`/promotions?category=all&sort=${encodeURIComponent(selectedSort)}`}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-extrabold transition ${
                selectedFilter === "all"
                  ? "border-[#79ad45] bg-[#79ad45] text-white"
                  : "border-black/10 bg-white text-gray-700 hover:border-[#79ad45]/50 hover:text-[#79ad45]"
              }`}
            >
              All
            </Link>
            <Link
              href={`/promotions?category=promotions&sort=${encodeURIComponent(selectedSort)}`}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-extrabold transition ${
                selectedFilter === "promotions"
                  ? "border-red-600 bg-red-600 text-white"
                  : "border-red-200 bg-white text-red-600 hover:border-red-400"
              }`}
            >
              Promotions
            </Link>
            {productCategories.map((category) => {
              const active = category.id === selectedFilter;
              return (
                <Link
                  key={category.id}
                  href={`/promotions?category=${category.id}&sort=${encodeURIComponent(selectedSort)}`}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-extrabold transition ${
                    active
                      ? "border-[#79ad45] bg-[#79ad45] text-white"
                      : "border-black/10 bg-white text-gray-700 hover:border-[#79ad45]/50 hover:text-[#79ad45]"
                  }`}
                >
                  {category.title}
                </Link>
              );
            })}
          </div>
        </section>

        {selectedFilter === "promotions" ? (
          <section className="mb-8 rounded-2xl border border-red-200 bg-white p-4 md:p-5">
            <h2 className="text-base font-extrabold text-red-600 md:text-lg">Priority Deals</h2>
            <p className="mt-1 text-xs text-gray-600 md:text-sm">
              All discounted products across all categories are grouped in this tab.
            </p>
          </section>
        ) : null}

        <section>
          <h2 className="mb-4 text-base font-extrabold text-gray-900 md:text-lg">
            {selectedCategory.title}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {displayProducts.map((item) => {
              const discountedPrice = item.price * (1 - item.discountPercent / 100);
              return (
                <article key={item.id} className="rounded-2xl border border-black/10 bg-white p-4">
                  <Link
                    href={`/products/${item.id}`}
                    className="group block relative overflow-hidden rounded-xl"
                    aria-label={`View details for ${item.name}`}
                  >
                    {selectedFilter === "promotions" ? (
                      <span className="absolute left-2 top-2 z-10 rounded bg-red-600 px-2 py-1 text-xs font-extrabold text-white">
                        -{item.discountPercent}%
                      </span>
                    ) : null}
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      width={640}
                      height={420}
                      className="h-44 w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </Link>

                  <h3 className="mt-3 text-base font-extrabold text-gray-900">{item.name}</h3>
                  <p className="mt-1 text-xs text-gray-600">Supplier: {item.supplier}</p>
                  <p className="mt-1 text-xs font-bold text-gray-600">
                    Sold: {getProductSoldCount(item)}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-lg font-extrabold text-[#79ad45]">
                      $
                      {(selectedFilter === "promotions"
                        ? discountedPrice
                        : item.price
                      ).toFixed(2)}
                    </span>
                    {selectedFilter === "promotions" ? (
                      <span className="text-xs font-bold text-gray-400 line-through">
                        ${item.price.toFixed(2)}
                      </span>
                    ) : null}
                    <span className="text-xs font-bold text-gray-500">/ {item.unit}</span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, getQuantity(item.id) - 1)}
                      className="h-8 w-8 rounded-md border border-black/10 text-sm font-extrabold"
                    >
                      -
                    </button>
                    <span className="min-w-8 text-center text-sm font-extrabold text-gray-900">
                      {getQuantity(item.id)}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, getQuantity(item.id) + 1)}
                      className="h-8 w-8 rounded-md border border-black/10 text-sm font-extrabold"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(item.id)}
                      className="ml-auto rounded-md bg-[#79ad45] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#6b9c3d]"
                    >
                      Add to car
                    </button>
                  </div>

                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
