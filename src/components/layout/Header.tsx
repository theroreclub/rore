"use client";

import { SITE_NAME, brandFirstWord, brandRemainingWords } from "@/config/site";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { shopCategories } from "@/config/categories";

const navigation = [
  { label: "Shop All", href: "/products" },
  ...shopCategories.map(({ slug, label }) => ({ label, href: `/products?category=${slug}` })),
];

export function Header() {
  const router = useRouter();
  const { data: session } = useSession();
  const { itemCount } = useCart();
  const search = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function openSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!menu.current?.open) search.current?.showModal();
      }
    }

    function closeOutside(event: PointerEvent) {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    function escapeMenu(event: KeyboardEvent) {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("keydown", escapeMenu);
    window.addEventListener("keydown", openSearch);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("keydown", escapeMenu);
      window.removeEventListener("keydown", openSearch);
    };
  }, []);

  return (
    <>
      <header className="store-header">
        <div className="store-shell header-inner">
          <details className="shop-dropdown" ref={menu}>
            <summary aria-label="Shop menu"><Menu aria-hidden="true" /><span>Menu</span></summary>
            <nav aria-label="Shop" onClick={() => { if (menu.current) menu.current.open = false; }}>
              {navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
              <Link href="/products?wishlist=1">Wishlist</Link>
              <Link href={session ? "/account" : "/login"}>{session ? "My account" : "Sign in"}</Link>
            </nav>
          </details>
          <Link href="/" className="store-logo display-type" aria-label={`${SITE_NAME} home`}>{brandFirstWord}<span>{brandRemainingWords}</span><i aria-hidden="true">.</i></Link>
          <div className="header-utilities">
            <Link className="header-icon" href="/products?wishlist=1" aria-label="Wishlist"><Heart /></Link>
            <button className="header-icon" aria-label="Search merch" onClick={() => search.current?.showModal()}><Search /></button>
            <Link className="header-icon header-account" aria-label={session ? "My account" : "Sign in"} href={session ? "/account" : "/login"}><UserRound /></Link>
            <Link className="header-icon" aria-label={`Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`} href="/cart">
              <ShoppingBag aria-hidden="true" />
              <span className="bag-count" aria-hidden="true">{itemCount}</span>
            </Link>
          </div>
        </div>
      </header>
      <dialog ref={search} className="store-dialog" aria-labelledby="search-title">
        <div className="store-dialog-heading">
          <h2 id="search-title">Search merch</h2>
          <button className="header-icon" aria-label="Close search" onClick={() => search.current?.close()}><X /></button>
        </div>
        <form onSubmit={(event) => {
          event.preventDefault();
          const term = query.trim();
          if (!term) { search.current?.querySelector("input")?.focus(); return; }
          search.current?.close();
          router.push(`/products?search=${encodeURIComponent(term)}`);
        }}>
          <label className="sr-only" htmlFor="store-search">Product search</label>
          <input id="store-search" value={query} onChange={(event) => setQuery(event.target.value)} type="search" aria-label="Search products by name" required autoFocus />
          <button className="drop-button drop-button-primary" type="submit" disabled={!query.trim()}>Search</button>
        </form>
      </dialog>
    </>
  );
}
