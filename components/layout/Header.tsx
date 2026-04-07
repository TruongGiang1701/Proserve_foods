"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getAuthUser } from "@/lib/auth/client";
import { getCartItems } from "@/lib/cart/client";
import { primaryNavItems } from "@/lib/constants/nav";
import HeaderSearch from "@/components/layout/HeaderSearch";

export default function Header() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      const user = getAuthUser();
      const cart = getCartItems();
      setIsLoggedIn(Boolean(user));
      setCartCount(cart.reduce((sum, i) => sum + i.quantity, 0));
    };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("focus", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("focus", sync);
    };
  }, []);

  const authArea = useMemo(() => {
    if (!isLoggedIn) {
      return (
        <div className="auth-links">
          <Link href="/signin" className="auth-link">
            Sign in
          </Link>
          <span aria-hidden className="auth-divider">
            |
          </span>
          <Link href="/register" className="auth-link">
            Register
          </Link>
        </div>
      );
    }
    return (
      <div className="auth-links">
        <Link href="/cart" className="auth-link auth-link--icon">
          <i className="lni lni-cart-1" aria-hidden />
          <span>Cart</span>
          <span className="auth-badge" aria-label={`${cartCount} items`}>
            {cartCount}
          </span>
        </Link>
        <span aria-hidden className="auth-divider">
          |
        </span>
        <Link href="/profile" className="auth-link auth-link--icon">
          <i className="lni lni-user-4" aria-hidden />
          <span>Profile</span>
        </Link>
      </div>
    );
  }, [cartCount, isLoggedIn]);

  return (
    <header className="site-header">
      <div className="container-custom">
        <div className="site-header-tools">
          <button type="button" className="products-trigger">
            <i className="lni lni-menu-hamburger-1" aria-hidden />
            Products
          </button>

          <HeaderSearch />

          {authArea}
        </div>

        <div className="site-header-links">
          <Link
            href="/"
            className={`sustainability-pill${pathname === "/" ? " sustainability-pill--active" : ""}`}
          >
            <i className="lni lni-leaf-1" aria-hidden />
            Sustainability Products
          </Link>

          <nav className="site-nav" aria-label="Primary navigation">
            {primaryNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`site-nav-link${item.href !== "#" && pathname.startsWith(item.href) ? " site-nav-link--active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
