import { ArrowUpRight, Menu } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/legold-content";
import logoAsset from "@/assets/legold-logo.jpg.asset.json";

const navigation = [
  { label: "Home", to: "/" as const },
  { label: "Investment", to: "/investment-opportunities" as const },
  { label: "Development", to: "/property-development" as const },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="wordmark" aria-label="Legold Assets home">
          <img className="wordmark-image" src={logoAsset.url} alt="Legold Assets logo" width={234} height={202} />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} activeProps={{ className: "nav-link is-active" }} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Button asChild size="sm" className="button-primary header-contact">
            <a href={whatsappLink("Hello Legold Assets, I would like to get in touch.")} target="_blank" rel="noreferrer">
              Contact us <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Menu aria-hidden="true" />
          </Button>
        </div>
      </div>
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)} className="mobile-nav-link">
              {item.label} <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
          <a className="mobile-nav-link" href={whatsappLink("Hello Legold Assets, I would like to get in touch.")} target="_blank" rel="noreferrer">
            Contact us <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}