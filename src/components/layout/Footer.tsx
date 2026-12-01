import { BrandLogo } from "@/components/layout/BrandLogo";
import { SITE_NAME } from "@/config/site";
import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { business } from "@/config/business";
import { Mail } from "lucide-react";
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
            <Link href="/" className="footer-label" aria-label={`${SITE_NAME} home`}><BrandLogo /></Link>
            <p>Anime and fandom merch,<br /><em>printed to order.</em></p>
            <address className="mt-4 grid gap-1 break-words text-sm not-italic">
              <strong>{business.name}</strong>{business.address !== "[BUSINESS_ADDRESS]" && <span>{business.address}</span>}
              <Link href="/contact" className="mt-2 font-semibold">Contact us</Link>
              <div className="flex gap-2">
                {business.email && <a href={`mailto:${business.email}`} className="footer-channel" aria-label="Email us" title="Email us"><Mail size={20} aria-hidden="true" /></a>}
                {business.whatsapp && <a href={business.whatsapp.href} className="footer-channel" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
                  <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                    <path fillRule="evenodd" d="M12 2a10 10 0 0 0-8.7 15L2 22l5.2-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.5 15.1l-3 .8.8-3A8.2 8.2 0 0 1 12 3.8Z" />
                    <path d="M8.4 7c-.6 0-1.3.8-1.3 1.9 0 2.7 4.3 7.2 7.5 7.6 1.3.2 2.4-.5 2.6-1.4.1-.4.1-.8-.1-.9l-2.3-1.1c-.3-.1-.4 0-.6.2l-.8 1c-.2.2-.4.2-.7.1a8 8 0 0 1-3.3-3c-.2-.3 0-.5.2-.7l.6-.8c.1-.2.1-.4 0-.6l-.9-2.1c-.1-.2-.5-.2-.9-.2Z" />
                  </svg>
                </a>}
              </div>
            </address>
          </div>
          {footerGroups.map(({ title, links }) => (
            <nav key={title} aria-label={`Footer ${title.toLowerCase()}`}>
              <h2>{title}</h2>
              {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <div className="footer-imprint" aria-hidden="true"><Image src="/brand/rore-club.svg" width={1334} height={96} alt="" className="brand-art" unoptimized /></div>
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
