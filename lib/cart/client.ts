export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageHint: string;
  imageSrc?: string;
};

const CART_KEY = "proserve.cart.items";

const demoItems: CartItem[] = [
  {
    id: "cart-green-grapes",
    name: "Fresh Green Grapes",
    price: 12.5,
    quantity: 2,
    imageHint: "Add cart image: green grapes (800x600).",
  },
  {
    id: "cart-seafood-mix",
    name: "Frozen Seafood Mix",
    price: 18.9,
    quantity: 1,
    imageHint: "Add cart image: frozen seafood mix (800x600).",
  },
];

export function getCartItems(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function setCartItems(items: CartItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function ensureDemoCart() {
  if (typeof window === "undefined") return;
  const current = getCartItems();
  if (current.length > 0) return;
  setCartItems(demoItems);
}

export function clearCartItems() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(CART_KEY);
}
