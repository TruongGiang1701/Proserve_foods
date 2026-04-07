"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getOrderByCode } from "@/lib/orders/client";

export default function CheckoutSuccessPage() {
  const params = useSearchParams();
  const orderCode = params.get("order") ?? "";
  const order = getOrderByCode(orderCode);

  return (
    <main className="bg-[#f5f5f5] py-10 md:py-12">
      <div className="container-custom">
        <div className="rounded-xl border border-black/10 bg-white p-6 md:p-8">
          <h1 className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold text-[#79ad45]">
            Order placed successfully
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Thank you for your purchase. Your order has been received.
          </p>

          <div className="mt-5 rounded-lg border border-black/10 bg-gray-50 p-4 text-sm">
            <p>
              <span className="font-extrabold text-gray-900">Order code:</span>{" "}
              {order?.orderCode ?? (orderCode || "N/A")}
            </p>
            <p className="mt-1">
              <span className="font-extrabold text-gray-900">Customer:</span>{" "}
              {order?.customer.fullName ?? "N/A"}
            </p>
            <p className="mt-1">
              <span className="font-extrabold text-gray-900">Items:</span>{" "}
              {order ? order.items.reduce((sum, i) => sum + i.quantity, 0) : 0}
            </p>
            <p className="mt-1">
              <span className="font-extrabold text-gray-900">Subtotal:</span>{" "}
              {order ? `$${order.subtotal.toFixed(2)}` : "N/A"}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/promotions?category=all"
              className="inline-flex rounded-md bg-[#79ad45] px-3 py-2 text-xs font-extrabold text-white"
            >
              Continue shopping
            </Link>
            <Link
              href="/profile"
              className="inline-flex rounded-md border border-black/10 bg-white px-3 py-2 text-xs font-extrabold text-gray-700"
            >
              View order history
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
