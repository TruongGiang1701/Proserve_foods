"use client";

import Image from "next/image";
import Link from "next/link";
import {
  productCategories,
  productCategoriesHeading,
} from "@/lib/constants/products";

function CategoryCard({
  id,
  title,
  imageSrc,
  href,
}: {
  id: string;
  title: string;
  imageSrc: string;
  href: string;
}) {
  return (
    <Link href={href} className="product-cat-card" scroll={false}>
      <div className="product-cat-media">
        <Image
          src={imageSrc}
          alt=""
          fill
          className="product-cat-image"
          sizes="(max-width: 640px) 70vw, 320px"
        />
        <div className="product-cat-scrim" aria-hidden />
        {id === "meat-poultry" ? (
          <div className="product-cat-badges" aria-hidden>
            <span className="product-cat-badge product-cat-badge--truck">
              <i className="lni lni-truck-delivery-1" />
            </span>
            <span className="product-cat-badge product-cat-badge--fork">
              <i className="lni lni-knife-fork-1" />
            </span>
          </div>
        ) : null}
        <h3 className="product-cat-title">{title}</h3>
      </div>
    </Link>
  );
}

export default function ProductCategories() {
  return (
    <section
      id="products"
      className="product-categories-section"
      aria-labelledby="products-heading"
    >
      <div className="container-custom">
        <h2 id="products-heading" className="product-categories-title">
          {productCategoriesHeading.title}
        </h2>
      </div>

      <div
        className="product-categories-rail"
        role="region"
        aria-label="Product categories — drag or swipe horizontally"
        tabIndex={0}
      >
        <div className="product-categories-track">
          {productCategories.map((cat) => (
            <CategoryCard
              key={cat.id}
              id={cat.id}
              title={cat.title}
              imageSrc={cat.imageSrc}
              href={`/products/${cat.id}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
