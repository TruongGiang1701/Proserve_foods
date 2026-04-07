import type { CatalogProduct } from "@/lib/constants/products";
import {
  catalogProducts,
  featuredSupplyItems,
  productCategories,
  type FeaturedSupplyItem,
  type ProductCategory,
} from "@/lib/constants/products";

export type SearchScope = "all" | "products" | "categories" | "suppliers";

export type SearchHitProduct = {
  kind: "product";
  id: string;
  name: string;
  subtitle: string;
  href: string;
  imageSrc: string;
  score: number;
};

export type SearchHitTopSeller = {
  kind: "topseller";
  id: string;
  name: string;
  subtitle: string;
  href: string;
  imageSrc: string;
  score: number;
};

export type SearchHitCategory = {
  kind: "category";
  id: string;
  name: string;
  subtitle: string;
  href: string;
  score: number;
};

export type SearchHit = SearchHitProduct | SearchHitTopSeller | SearchHitCategory;

function normalize(q: string) {
  return q.trim().toLowerCase();
}

function scoreTextMatch(haystack: string, needle: string): number {
  if (!needle) return 0;
  const h = haystack.toLowerCase();
  const n = needle.toLowerCase();
  if (!n) return 0;
  let score = 0;
  if (h === n) score += 120;
  else if (h.startsWith(n)) score += 60;
  else if (h.includes(n)) score += 45;

  const words = n.split(/\s+/).filter((w) => w.length > 1);
  for (const w of words) {
    if (h.includes(w)) score += 12;
  }
  return score;
}

export function scoreCatalogProduct(product: CatalogProduct, query: string): number {
  const q = normalize(query);
  if (!q) return 0;
  const name = product.name.toLowerCase();
  const blob = `${product.name} ${product.supplier} ${product.description} ${product.usage} ${product.id}`.toLowerCase();
  let score = scoreTextMatch(product.name, q);
  if (blob.includes(q) && !name.includes(q)) score += 15;
  const words = q.split(/\s+/).filter((w) => w.length > 1);
  for (const w of words) {
    if (name.includes(w)) score += 18;
    else if (blob.includes(w)) score += 6;
  }
  return score;
}

export function scoreTopSeller(item: FeaturedSupplyItem, query: string): number {
  const q = normalize(query);
  if (!q) return 0;
  const blob = `${item.name} ${item.shortDescription} ${item.origin}`.toLowerCase();
  let score = scoreTextMatch(item.name, q);
  if (blob.includes(q) && !item.name.toLowerCase().includes(q)) score += 12;
  return score;
}

export function scoreCategory(cat: ProductCategory, query: string): number {
  const q = normalize(query);
  if (!q) return 0;
  return scoreTextMatch(cat.title, q);
}

export function searchProducts(query: string, limit = 50): SearchHitProduct[] {
  const q = normalize(query);
  if (!q) return [];
  return catalogProducts
    .map((p) => ({
      kind: "product" as const,
      id: p.id,
      name: p.name,
      subtitle: p.supplier,
      href: `/products/${p.id}`,
      imageSrc: p.images[0] ?? "",
      score: scoreCatalogProduct(p, q),
    }))
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, limit);
}

export function searchBySupplier(query: string, limit = 50): SearchHitProduct[] {
  const q = normalize(query);
  if (!q) return [];
  return catalogProducts
    .map((p) => {
      const sup = p.supplier.toLowerCase();
      let score = scoreTextMatch(p.supplier, q);
      if (sup.includes(q)) score += 40;
      const words = q.split(/\s+/).filter((w) => w.length > 1);
      for (const w of words) {
        if (sup.includes(w)) score += 15;
      }
      return {
        kind: "product" as const,
        id: p.id,
        name: p.name,
        subtitle: p.supplier,
        href: `/products/${p.id}`,
        imageSrc: p.images[0] ?? "",
        score,
      };
    })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, limit);
}

export function searchCategories(query: string, limit = 20): SearchHitCategory[] {
  const q = normalize(query);
  if (!q) return [];
  return productCategories
    .map((c) => ({
      kind: "category" as const,
      id: c.id,
      name: c.title,
      subtitle: "Browse category",
      href: `/promotions?category=${c.id}`,
      score: scoreCategory(c, q),
    }))
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, limit);
}

export function searchTopSellers(query: string, limit = 20): SearchHitTopSeller[] {
  const q = normalize(query);
  if (!q) return [];
  return featuredSupplyItems
    .map((item) => ({
      kind: "topseller" as const,
      id: item.id,
      name: item.name,
      subtitle: item.shortDescription,
      href: `/products/topseller-${item.id}`,
      imageSrc: item.imageSrc,
      score: scoreTopSeller(item, q),
    }))
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, limit);
}

/** Dropdown: products first, then top sellers, then categories */
export function searchCombinedForDropdown(query: string, scope: SearchScope, limits = { products: 8, topseller: 3, categories: 3 }): SearchHit[] {
  const q = normalize(query);
  if (!q) return [];

  if (scope === "products") {
    return searchProducts(q, limits.products).map((h) => h);
  }
  if (scope === "suppliers") {
    return searchBySupplier(q, limits.products).map((h) => h);
  }
  if (scope === "categories") {
    return searchCategories(q, limits.categories + limits.products).map((h) => h);
  }

  const products = searchProducts(q, limits.products);
  const tops = searchTopSellers(q, limits.topseller);
  const cats = searchCategories(q, limits.categories);
  return [...products, ...tops, ...cats];
}

/** Dropdown sections: categories vs products (incl. top sellers as product rows). */
export function searchGroupedForDropdown(
  query: string,
  scope: SearchScope,
  limits = { products: 6, topseller: 5, categories: 5 }
): { categories: SearchHitCategory[]; products: SearchHit[] } {
  const q = normalize(query);
  if (!q) return { categories: [], products: [] };

  if (scope === "products") {
    return {
      categories: [],
      products: searchProducts(q, limits.products + limits.topseller),
    };
  }
  if (scope === "suppliers") {
    return {
      categories: [],
      products: searchBySupplier(q, limits.products + limits.topseller),
    };
  }
  if (scope === "categories") {
    return {
      categories: searchCategories(q, limits.categories + limits.products),
      products: [],
    };
  }

  const products = searchProducts(q, limits.products);
  const tops = searchTopSellers(q, limits.topseller);
  const cats = searchCategories(q, limits.categories);
  return {
    categories: cats,
    products: [...products, ...tops],
  };
}

export function searchAllForResultsPage(query: string, scope: SearchScope) {
  const q = normalize(query);
  if (!q) {
    return {
      products: [] as SearchHitProduct[],
      topsellers: [] as SearchHitTopSeller[],
      categories: [] as SearchHitCategory[],
    };
  }

  if (scope === "products") {
    return {
      products: searchProducts(q, 200),
      topsellers: [] as SearchHitTopSeller[],
      categories: [] as SearchHitCategory[],
    };
  }
  if (scope === "suppliers") {
    return {
      products: searchBySupplier(q, 200),
      topsellers: [] as SearchHitTopSeller[],
      categories: [] as SearchHitCategory[],
    };
  }
  if (scope === "categories") {
    return {
      products: [] as SearchHitProduct[],
      topsellers: [] as SearchHitTopSeller[],
      categories: searchCategories(q, 50),
    };
  }

  return {
    products: searchProducts(q, 200),
    topsellers: searchTopSellers(q, 50),
    categories: searchCategories(q, 20),
  };
}
