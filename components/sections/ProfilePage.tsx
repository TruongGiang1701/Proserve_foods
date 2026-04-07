"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthUser, clearAuthUser, getAuthUser, setAuthUser } from "@/lib/auth/client";
import { getOrders } from "@/lib/orders/client";

export default function ProfilePage() {
  const router = useRouter();
  const initialUser = getAuthUser();
  const orders = getOrders();
  const hasInitialUser = Boolean(initialUser);
  const [form, setForm] = useState<AuthUser>(
    initialUser ?? {
      name: "",
      email: "",
      company: "",
    },
  );
  const [saved, setSaved] = useState(false);
  const [openedOrderCode, setOpenedOrderCode] = useState<string | null>(null);

  useEffect(() => {
    if (!hasInitialUser) {
      router.push("/signin");
    }
  }, [hasInitialUser, router]);

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthUser(form);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const onLogout = () => {
    clearAuthUser();
    router.push("/");
  };

  return (
    <main className="bg-[#f5f5f5] py-10 md:py-12">
      <div className="container-custom">
        <header className="mb-6">
          <h1 className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold text-[#79ad45]">
            Profile
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your account details and company information.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          <section className="lg:col-span-8">
            <form
              onSubmit={onSave}
              className="rounded-xl border border-black/10 bg-white p-5 md:p-6"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-xs font-extrabold text-gray-700">Full name</span>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm text-gray-900 outline-none focus:border-[#75a944]"
                  />
                </label>
                <label className="grid gap-1.5">
                  <span className="text-xs font-extrabold text-gray-700">Company</span>
                  <input
                    value={form.company ?? ""}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm text-gray-900 outline-none focus:border-[#75a944]"
                  />
                </label>
              </div>

              <label className="mt-4 grid gap-1.5">
                <span className="text-xs font-extrabold text-gray-700">E-mail</span>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-11 rounded-lg border border-black/10 bg-white px-3 text-sm text-gray-900 outline-none focus:border-[#75a944]"
                />
              </label>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="submit"
                  className="inline-flex rounded-md bg-[#79ad45] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#6b9c3d]"
                >
                  Save changes
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex rounded-md border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-extrabold text-red-700"
                >
                  Logout
                </button>
                {saved ? (
                  <span className="text-xs font-extrabold text-[#2f6c16]">
                    Saved successfully.
                  </span>
                ) : null}
              </div>
            </form>

            <section className="mt-4 rounded-xl border border-black/10 bg-white p-5 md:p-6">
              <header className="flex flex-wrap items-end justify-between gap-2">
                <h2 className="text-base font-extrabold text-gray-900">Order History</h2>
                <span className="text-xs font-bold text-gray-500">
                  {orders.length} {orders.length === 1 ? "order" : "orders"}
                </span>
              </header>

              {orders.length === 0 ? (
                <p className="mt-3 text-sm text-gray-600">
                  You do not have any orders yet.
                </p>
              ) : (
                <div className="mt-3 grid gap-3">
                  {orders.map((order) => {
                    const expanded = openedOrderCode === order.orderCode;
                    const itemCount = order.items.reduce(
                      (sum, item) => sum + item.quantity,
                      0,
                    );
                    return (
                      <article
                        key={order.orderCode}
                        className="rounded-lg border border-black/10 bg-gray-50 p-4"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenedOrderCode(expanded ? null : order.orderCode)
                          }
                          className="w-full text-left"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-extrabold text-gray-900">
                              {order.orderCode}
                            </p>
                            <p className="text-xs font-bold text-gray-500">
                              {new Date(order.createdAt).toLocaleString()}
                            </p>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-gray-600">
                            <span>Items: {itemCount}</span>
                            <span>Subtotal: ${order.subtotal.toFixed(2)}</span>
                            <span>{expanded ? "Hide details" : "View details"}</span>
                          </div>
                        </button>

                        {expanded ? (
                          <div className="mt-3 border-t border-black/10 pt-3">
                            <p className="text-xs text-gray-600">
                              <span className="font-extrabold text-gray-900">Buyer:</span>{" "}
                              {order.customer.fullName} ({order.customer.email})
                            </p>
                            <p className="mt-1 text-xs text-gray-600">
                              <span className="font-extrabold text-gray-900">Address:</span>{" "}
                              {order.customer.address}, {order.customer.city}
                            </p>
                            <div className="mt-3 grid gap-2">
                              {order.items.map((item) => (
                                <div
                                  key={`${order.orderCode}-${item.id}`}
                                  className="flex items-center justify-between rounded-md border border-black/10 bg-white p-2.5 text-xs"
                                >
                                  <div>
                                    <p className="font-extrabold text-gray-900">{item.name}</p>
                                    <p className="text-gray-600">
                                      Qty: {item.quantity} × ${item.price.toFixed(2)}
                                    </p>
                                  </div>
                                  <span className="font-extrabold text-gray-900">
                                    ${(item.quantity * item.price).toFixed(2)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </section>

          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-black/10 bg-white p-4">
              <h2 className="text-sm font-extrabold text-gray-900">Account status</h2>
              <ul className="mt-3 grid gap-2 text-xs text-gray-600">
                <li className="flex items-center justify-between">
                  <span>Profile</span>
                  <span className="font-extrabold text-[#2f6c16]">Active</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Access level</span>
                  <span className="font-extrabold">Buyer</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Notifications</span>
                  <span className="font-extrabold">Email</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

