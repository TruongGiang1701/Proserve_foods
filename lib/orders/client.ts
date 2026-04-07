import type { CartItem } from "@/lib/cart/client";

export type CheckoutFormData = {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  address: string;
  city: string;
  note?: string;
  paymentMethod: "bank_transfer" | "cod" | "card_mock";
};

export type FakeOrder = {
  orderCode: string;
  createdAt: string;
  customer: CheckoutFormData;
  items: CartItem[];
  subtotal: number;
};

const ORDER_KEY = "proserve.orders";

export function getOrders(): FakeOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ORDER_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as FakeOrder[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: FakeOrder) {
  if (typeof window === "undefined") return;
  const current = getOrders();
  window.localStorage.setItem(ORDER_KEY, JSON.stringify([order, ...current]));
}

export function getOrderByCode(code: string): FakeOrder | null {
  if (!code) return null;
  const orders = getOrders();
  return orders.find((o) => o.orderCode === code) ?? null;
}

export function createOrderCode() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `PS-${y}${m}${d}-${random}`;
}
