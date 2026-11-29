import { SITE_NAME, brandFirstWord, brandRemainingWords } from "@/config/site";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { business } from "@/config/business";
import { SupportEmail, WhatsApp } from "./BusinessContact";
import { shopCategories } from "@/config/categories";

async function Copyright() {
  "use cache";
  cacheLife("hours");
  const year = new Intl.DateTimeFormat("en-IN", { year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date());
  return <span>© {year} {SITE_NAME}</span>;
}

const footerGroups = [
  { title: "Collections", links: shopCategories.map(({ slug, label }) => [label, `/products?category=${slug}`]) },
  { title: "Shop", links: [
    ["All merch", "/products"], ["Wishlist", "/products?wishlist=1"], ["Shopping bag", "/cart"],
    ["Size guide", "/size-guide"], ["Shipping policy", "/shipping-policy"], ["Returns & refunds", "/refund-policy"],
  ] },
  { title: "Account", links: [
    ["My account", "/account"], ["Order history", "/account/orders"], ["Create account", "/signup"],
    ["Contact", "/contact"], ["FAQ", "/faq"], ["About", "/about"],
  ] },
];

export function Footer() {
  return (
    <footer className="store-footer">
      <div className="store-shell">
        <div className="store-footer-top">
          <div className="footer-brand">
            <Link href="/" className="footer-label display-type" aria-label={`${SITE_NAME} home`}>{SITE_NAME}.</Link>
            <p>Anime and fandom merch,<br /><em>printed to order.</em></p>
            <address className="mt-4 grid gap-1 break-words text-sm not-italic">
              <strong>{business.name}</strong><span>{business.address}</span>
              <span>Email · <SupportEmail /></span><span>WhatsApp · <WhatsApp /></span>
            </address>
          </div>
          {footerGroups.map(({ title, links }) => (
            <nav key={title} aria-label={`Footer ${title.toLowerCase()}`}>
              <h2>{title}</h2>
              {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <div className="footer-imprint display-type" aria-hidden="true"><span>{brandFirstWord}</span><span>{brandRemainingWords}<b>.</b></span></div>
        <div className="store-copyright">
          <Copyright />
          <nav className="footer-contact" aria-label="Contact and policies">
            <a href="https://www.instagram.com/theroreclub/">Instagram</a>
            <a href="https://www.facebook.com/share/1DoJtV3JGh/">Facebook</a>
            <Link href="/terms">Terms of sale</Link>
            <Link href="/privacy">Privacy policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
