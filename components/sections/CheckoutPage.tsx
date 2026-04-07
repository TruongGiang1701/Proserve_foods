"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { clearCartItems, getCartItems } from "@/lib/cart/client";
import { getAuthUser } from "@/lib/auth/client";
import {
  type CheckoutFormData,
  createOrderCode,
  saveOrder,
} from "@/lib/orders/client";
import { z } from "zod";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(8, "Phone number is too short"),
  company: z.string().optional(),
  address: z.string().min(6, "Address is required"),
  city: z.string().min(2, "City is required"),
  note: z.string().optional(),
  paymentMethod: z.enum(["bank_transfer", "cod", "card_mock"]),
});

type FormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const auth = getAuthUser();
  const cartItems = getCartItems();

  const subtotal = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [cartItems],
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: auth?.name ?? "",
      email: auth?.email ?? "",
      phone: "",
      company: auth?.company ?? "",
      address: "",
      city: "",
      note: "",
      paymentMethod: "bank_transfer",
    },
  });

  const onSubmit = (values: FormValues) => {
    if (cartItems.length === 0) return;
    const orderCode = createOrderCode();
    saveOrder({
      orderCode,
      createdAt: new Date().toISOString(),
      customer: values as CheckoutFormData,
      items: cartItems,
      subtotal,
    });
    clearCartItems();
    window.dispatchEvent(new Event("focus"));
    router.push(`/checkout/success?order=${orderCode}`);
  };

  if (cartItems.length === 0) {
    return (
      <main className="bg-[#f5f5f5] py-10 md:py-12">
        <div className="container-custom">
          <div className="rounded-xl border border-black/10 bg-white p-6">
            <h1 className="text-2xl font-extrabold text-[#79ad45]">Checkout</h1>
            <p className="mt-2 text-sm text-gray-600">
              Your cart is empty. Add products before checkout.
            </p>
            <Link
              href="/promotions?category=all"
              className="mt-4 inline-flex rounded-md bg-[#79ad45] px-3 py-2 text-xs font-extrabold text-white"
            >
              Browse products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#f5f5f5] py-10 md:py-12">
      <div className="container-custom">
        <header className="mb-6">
          <h1 className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold text-[#79ad45]">
            Checkout
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Complete your order details and place your order.
          </p>
        </header>

        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 lg:grid-cols-12">
          <section className="grid gap-3 lg:col-span-8">
            <div className="rounded-xl border border-black/10 bg-white p-4">
              <h2 className="text-sm font-extrabold text-gray-900">Customer Information</h2>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <Field label="Full name" error={form.formState.errors.fullName?.message}>
                  <input
                    {...form.register("fullName")}
                    className="h-10 rounded-md border border-black/10 px-3 text-sm outline-none focus:border-[#79ad45]"
                  />
                </Field>
                <Field label="Email" error={form.formState.errors.email?.message}>
                  <input
                    {...form.register("email")}
                    className="h-10 rounded-md border border-black/10 px-3 text-sm outline-none focus:border-[#79ad45]"
                  />
                </Field>
                <Field label="Phone" error={form.formState.errors.phone?.message}>
                  <input
                    {...form.register("phone")}
                    className="h-10 rounded-md border border-black/10 px-3 text-sm outline-none focus:border-[#79ad45]"
                  />
                </Field>
                <Field label="Company">
                  <input
                    {...form.register("company")}
                    className="h-10 rounded-md border border-black/10 px-3 text-sm outline-none focus:border-[#79ad45]"
                  />
                </Field>
              </div>
            </div>

            <div className="rounded-xl border border-black/10 bg-white p-4">
              <h2 className="text-sm font-extrabold text-gray-900">Delivery</h2>
              <div className="mt-3 grid gap-3">
                <Field label="Address" error={form.formState.errors.address?.message}>
                  <input
                    {...form.register("address")}
                    className="h-10 rounded-md border border-black/10 px-3 text-sm outline-none focus:border-[#79ad45]"
                  />
                </Field>
                <Field label="City" error={form.formState.errors.city?.message}>
                  <input
                    {...form.register("city")}
                    className="h-10 rounded-md border border-black/10 px-3 text-sm outline-none focus:border-[#79ad45]"
                  />
                </Field>
                <Field label="Notes">
                  <textarea
                    {...form.register("note")}
                    className="min-h-20 rounded-md border border-black/10 px-3 py-2 text-sm outline-none focus:border-[#79ad45]"
                  />
                </Field>
              </div>
            </div>

            <div className="rounded-xl border border-black/10 bg-white p-4">
              <h2 className="text-sm font-extrabold text-gray-900">Payment Method</h2>
              <div className="mt-3 grid gap-2 text-sm">
                <label className="flex items-center gap-2">
                  <input type="radio" value="bank_transfer" {...form.register("paymentMethod")} />
                  Bank transfer
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" value="cod" {...form.register("paymentMethod")} />
                  Cash on delivery
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" value="card_mock" {...form.register("paymentMethod")} />
                  Card payment
                </label>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-black/10 bg-white p-4">
              <h2 className="text-sm font-extrabold text-gray-900">Order summary</h2>
              <div className="mt-3 grid gap-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Items</span>
                  <span className="font-extrabold">
                    {cartItems.reduce((sum, i) => sum + i.quantity, 0)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-extrabold">${subtotal.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="submit"
                className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-[#79ad45] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#6b9c3d]"
              >
                Place order
              </button>
              <Link
                href="/cart"
                className="mt-2 inline-flex w-full items-center justify-center rounded-md border border-black/10 bg-white px-3 py-2 text-xs font-extrabold text-gray-700"
              >
                Back to cart
              </Link>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-bold text-gray-700">{label}</span>
      {children}
      {error ? <span className="text-xs font-bold text-red-600">{error}</span> : null}
    </label>
  );
}
