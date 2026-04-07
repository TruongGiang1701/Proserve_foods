"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CartItem, getCartItems, setCartItems } from "@/lib/cart/client";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(() => getCartItems());
  const getItemHref = (id: string) => `/products/${id}`;

  const updateItems = (next: CartItem[]) => {
    setItems(next);
    setCartItems(next);
  };

  const inc = (id: string) => {
    updateItems(
      items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)),
    );
  };

  const dec = (id: string) => {
    updateItems(
      items
        .map((i) =>
          i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i,
        )
        .filter((i) => i.quantity > 0),
    );
  };
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
  const removeItem = (id: string) => {
    updateItems(items.filter((i) => i.id !== id));
  };

  const clearAll = () => updateItems([]);

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items],
  );

  return (
    <main className="bg-[#f5f5f5] py-10 md:py-12">
      <div className="container-custom">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold text-[#79ad45]">
              Cart
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Review selected items and prepare your quote request.
            </p>
          </div>
          {items.length > 0 ? (
            <button
              type="button"
              onClick={clearAll}
              className="rounded-md border border-black/10 bg-white px-3 py-2 text-xs font-extrabold text-gray-700 hover:bg-gray-50"
            >
              Clear cart
            </button>
          ) : null}
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          <section className="lg:col-span-8">
            {items.length === 0 ? (
              <div className="rounded-xl border border-black/10 bg-white p-6">
                <p className="text-sm font-bold text-gray-600">
                  Your cart is empty.
                </p>
                <Link
                  href="/"
                  className="mt-3 inline-flex rounded-md bg-[#79ad45] px-3 py-2 text-xs font-extrabold text-white"
                >
                  Continue shopping
                </Link>
              </div>
            ) : (
              <div className="grid gap-3">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-black/10 bg-white p-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
                      {item.imageSrc ? (
                        <Link href={getItemHref(item.id)} className="block">
                          <Image
                            src={item.imageSrc}
                            alt={item.name}
                            width={240}
                            height={180}
                            className="h-[90px] w-full rounded-lg object-cover sm:h-[100px]"
                            loading="lazy"
                          />
                        </Link>
                      ) : (
                        <div className="flex min-h-[90px] items-center justify-center rounded-lg bg-gradient-to-br from-[#d8e8cf] to-[#b8d2a7] p-3 text-center text-xs font-bold text-gray-700">
                          {item.imageHint}
                        </div>
                      )}
                      <div>
                        <Link href={getItemHref(item.id)} className="text-sm font-extrabold text-gray-900 hover:underline">
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-gray-600">
                          Unit price: ${item.price.toFixed(2)}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => dec(item.id)}
                            className="h-8 w-8 rounded-md border border-black/10 bg-white text-sm font-extrabold"
                          >
                            -
                          </button>
                          <span className="min-w-[28px] text-center text-sm font-extrabold text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => inc(item.id)}
                            className="h-8 w-8 rounded-md border border-black/10 bg-white text-sm font-extrabold"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="ml-2 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-extrabold text-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-black/10 bg-white p-4">
              <h2 className="text-sm font-extrabold text-gray-900">Summary</h2>
              <div className="mt-3 grid gap-2 text-sm">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Items</span>
                  <span className="font-extrabold">
                    {items.reduce((sum, i) => sum + i.quantity, 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-extrabold">${total.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>Estimated shipping</span>
                  <span className="font-extrabold">TBD</span>
                </div>
              </div>

              <div className="mt-4 border-t border-black/10 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-gray-900">Total</span>
                  <span className="text-base font-extrabold text-gray-900">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-[#79ad45] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#6b9c3d]"
              >
                Proceed to checkout
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

