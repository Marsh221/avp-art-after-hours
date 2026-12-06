import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PAYHIP_STORE_URL } from "@/lib/art-content";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/collections", label: "Art collections" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Art Visionary Pixel home">
      <span className="brand-monogram">avp.</span>
      <span className="brand-name">
        ART VISIONARY
        <br />
        PIXEL
      </span>
    </Link>
  );
}
export const SHOP_LABEL = "Shop";

/** Always-visible shop CTA: Payhip once its address is set, otherwise the shop page. */
export function ShopButton({ label = SHOP_LABEL }: { label?: string }) {
  if (PAYHIP_STORE_URL)
    return (
      <Button variant="editorial" asChild>
        <a href={PAYHIP_STORE_URL} target="_blank" rel="noopener noreferrer">
          {label} <ArrowUpRight />
        </a>
      </Button>
    );
  return (
    <Button variant="editorial" asChild>
      <Link to="/shop">{label}</Link>
    </Button>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((n) => (
            <Link key={n.to} to={n.to} className="nav-link" activeOptions={{ exact: true }}>
              {n.label.toUpperCase()}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex">
            <ShopButton />
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-trigger"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </Button>
        </div>
      </header>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          <div className="flex items-center justify-between mb-6">
            <Brand />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X />
            </Button>
          </div>
          {navigation.map((n) => (
            <Link key={n.to} to={n.to} className="nav-link" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <ShopButton />
        </nav>
      )}
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Brand />
          <p className="text-muted-foreground text-xs mt-5">
            At the intersection of art, imagination & technology.
          </p>
        </div>
        <div className="footer-links">
          <Link to="/explore">Explore the art</Link>
          <Link to="/services">Creative services</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/contact">
            Get in touch <ArrowUpRight className="inline size-3" />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ART VISIONARY PIXEL</span>
        <span>INDEPENDENT BY NATURE. VISIONARY BY DESIGN.</span>
      </div>
    </footer>
  );
}
