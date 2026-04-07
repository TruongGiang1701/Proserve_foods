"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getCartItems, setCartItems } from "@/lib/cart/client";
import {
  type CatalogProduct,
  catalogProducts,
  getCategoryTitle,
  getProductMoq,
  getProductOrigin,
  getProductSku,
  getProductStock,
  getProductStorage,
} from "@/lib/constants/products";

type Props = {
  product: CatalogProduct;
};

export default function ProductDetail({ product }: Props) {
  const [quantity, setQuantity] = useState(1); // số lượng add
  const [toast, setToast] = useState<string | null>(null);// Thông báo thêm vào giỏ
  const [justAdded, setJustAdded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);// Ảnh đang xem
  const [isImageLoaded, setIsImageLoaded] = useState(true);

  const indexInCatalog =
    catalogProducts.findIndex((p) => p.id === product.id) + 1;

  const finalPrice = Number(
    (product.price * (1 - product.discountPercent / 100)).toFixed(2),
  );

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const addToCart = () => {
    const qty = quantity;
    const current = getCartItems();
    const existed = current.find((item) => item.id === product.id);
    const next = existed
      ? current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item,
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
    setToast(`Added ${qty} × ${product.name} to cart.`);
    setQuantity(1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
    window.dispatchEvent(new Event("focus"));
  };

  const galleryImages = product.images.length > 0 ? product.images : [""];
  const mainSrc = galleryImages[activeImageIndex] ?? galleryImages[0];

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
        <nav className="mb-6 text-sm text-gray-600">
          <Link href="/products" className="font-extrabold text-[#79ad45] hover:underline">
            Products
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              {mainSrc ? (
                <Image
                  src={mainSrc}
                  alt={product.name}
                  width={960}
                  height={640}
                  className={`aspect-[4/3] w-full object-cover transition-opacity duration-300 ${
                    isImageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  priority
                  onLoad={() => setIsImageLoaded(true)}
                />
              ) : null}
            </div>
            {galleryImages.length > 1 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {galleryImages.map((src, idx) => (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => {
                      if (idx === activeImageIndex) return;
                      setIsImageLoaded(false);
                      setActiveImageIndex(idx);
                    }}
                    className={`overflow-hidden rounded-lg border transition-all duration-200 ${
                      idx === activeImageIndex
                        ? "border-[#79ad45] ring-2 ring-[#79ad45]/30"
                        : "border-black/10 hover:border-[#79ad45]/40"
                    }`}
                    aria-label={`Show image ${idx + 1} of ${product.name}`}
                  >
                    <Image
                      src={src}
                      alt={`${product.name} secondary image ${idx + 1}`}
                      width={200}
                      height={140}
                      className="h-24 w-28 object-cover sm:h-28 sm:w-36"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-5 md:p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
              {getCategoryTitle(product.categoryId)}
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-gray-900 md:text-3xl">
              {product.name}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Catalog item: #{indexInCatalog || "-"} · SKU: {getProductSku(product)}
            </p>

            <div className="mt-4 flex flex-wrap items-baseline gap-2">
              <span className="text-2xl font-extrabold text-[#79ad45]">
                ${finalPrice.toFixed(2)}
              </span>
              {product.discountPercent > 0 ? (
                <>
                  <span className="text-sm font-bold text-gray-400 line-through">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-extrabold text-red-700">
                    -{product.discountPercent}%
                  </span>
                </>
              ) : null}
              <span className="text-sm font-bold text-gray-500">/ {product.unit}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-gray-700">{product.description}</p>

            <dl className="mt-6 grid gap-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-black/5 pb-2">
                <dt className="font-extrabold text-gray-800">Supplier</dt>
                <dd className="text-right text-gray-600">{product.supplier}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-black/5 pb-2">
                <dt className="font-extrabold text-gray-800">Import date / time</dt>
                <dd className="text-right text-gray-600">{product.importTime}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-black/5 pb-2">
                <dt className="font-extrabold text-gray-800">Expiry &amp; shelf life</dt>
                <dd className="text-right text-gray-600">{product.expiryTime}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-black/5 pb-2">
                <dt className="font-extrabold text-gray-800">Estimated stock</dt>
                <dd className="text-right text-gray-600">
                  {getProductStock(product)} {product.unit}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-black/5 pb-2">
                <dt className="font-extrabold text-gray-800">MOQ</dt>
                <dd className="text-right text-gray-600">{getProductMoq(product)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-black/5 pb-2">
                <dt className="font-extrabold text-gray-800">Origin</dt>
                <dd className="text-right text-gray-600">{getProductOrigin(product)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-black/5 pb-2">
                <dt className="font-extrabold text-gray-800">Storage condition</dt>
                <dd className="text-right text-gray-600">{getProductStorage(product)}</dd>
              </div>
              <div className="flex justify-between gap-4 pb-1">
                <dt className="font-extrabold text-gray-800">Usage</dt>
                <dd className="max-w-[65%] text-right text-gray-600">{product.usage}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-10 w-10 rounded-md border border-black/10 text-lg font-extrabold"
              >
                −
              </button>
              <span className="min-w-[2rem] text-center text-lg font-extrabold text-gray-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="h-10 w-10 rounded-md border border-black/10 text-lg font-extrabold"
              >
                +
              </button>
              <button
                type="button"
                onClick={addToCart}
                className="ml-auto min-w-[10rem] rounded-md bg-[#79ad45] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#6b9c3d]"
              >
                {justAdded ? "Added" : "Add to cart"}
              </button>
            </div>

            <p className="mt-4 text-xs text-gray-500">
              Promotional prices are applied when available. Check your Cart page after signing in.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
