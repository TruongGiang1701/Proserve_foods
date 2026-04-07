"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getCartItems, setCartItems } from "@/lib/cart/client";
import {
  featuredSupplyHeading,
  featuredSupplyItems,
} from "@/lib/constants/products";

export default function FeaturedSupply() {
  const [toast, setToast] = useState<string | null>(null);
  const [addedById, setAddedById] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const addToCart = (itemId: string) => {
    const item = featuredSupplyItems.find((s) => s.id === itemId);
    if (!item) return;
    const cartId = `topseller-${item.id}`;
    const current = getCartItems();
    const existed = current.find((c) => c.id === cartId);
    const next = existed
      ? current.map((c) =>
          c.id === cartId ? { ...c, quantity: c.quantity + 1 } : c,
        )
      : [
          ...current,
          {
            id: cartId,
            name: item.name,
            price: item.price,
            quantity: 1,
            imageHint: item.name,
            imageSrc: item.imageSrc,
          },
        ];

    setCartItems(next);
    setAddedById((prev) => ({ ...prev, [itemId]: true }));
    setToast(`Added ${item.name} to cart.`);
    window.setTimeout(() => {
      setAddedById((prev) => ({ ...prev, [itemId]: false }));
    }, 1400);
    window.dispatchEvent(new Event("focus"));
  };

  return (
    <section className="featured-supply-section" aria-labelledby="featured-title">
      {toast ? (
        <div
          className="fixed bottom-6 left-1/2 z-50 max-w-[min(92vw,28rem)] -translate-x-1/2 rounded-lg border border-[#79ad45]/30 bg-[#79ad45] px-4 py-3 text-center text-sm font-extrabold text-white shadow-lg"
          role="status"
        >
          {toast}
        </div>
      ) : null}
      <div className="container-custom">
        <header className="featured-supply-heading">
          <h2 id="featured-title" className="featured-supply-title">
            {featuredSupplyHeading.title}
          </h2>
          <p className="featured-supply-subtitle">{featuredSupplyHeading.subtitle}</p>
        </header>

        <div className="featured-supply-grid">
          {featuredSupplyItems.map((item) => (
            <article key={item.id} className="featured-card">
              <Link
                href={`/products/topseller-${item.id}`}
                className="featured-card-media block"
                aria-label={`View details for ${item.name}`}
              >
                <Image
                  src={item.imageSrc}
                  alt={item.name}
                  fill
                  className="featured-card-image"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <span className="featured-tag">Top Seller</span>
              </Link>

              <div className="featured-card-body">
                <h3 className="featured-card-name">
                  <Link href={`/products/topseller-${item.id}`}>{item.name}</Link>
                </h3>
                <p className="featured-card-desc">{item.shortDescription}</p>
                <p className="mt-2 text-sm font-extrabold text-[#79ad45]">
                  ${item.price.toFixed(2)}
                </p>

                <dl className="featured-meta-grid">
                  <div>
                    <dt>Storage</dt>
                    <dd>{item.storage}</dd>
                  </div>
                  <div>
                    <dt>MOQ</dt>
                    <dd>{item.moq}</dd>
                  </div>
                  <div>
                    <dt>Origin</dt>
                    <dd>{item.origin}</dd>
                  </div>
                  <div>
                    <dt>Lead Time</dt>
                    <dd>{item.leadTime}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="featured-add-btn"
                  onClick={() => addToCart(item.id)}
                >
                  {addedById[item.id] ? "Added" : "Add to cart"}
                </button>
                <Link
                  href={`/products/topseller-${item.id}`}
                  className="mt-2 inline-flex text-xs font-extrabold text-[#79ad45] hover:underline"
                >
                  View details
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="featured-cta-row">
          <Link href="#" className="featured-cta featured-cta--primary">
            Get a Quote
          </Link>
          <Link href="#" className="featured-cta featured-cta--outline">
            See All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
