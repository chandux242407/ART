import { ArrowRight, ArrowUpRight, Heart, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { instagramUrl } from "./data";

interface SiteHeaderProps {
  dark: boolean;
  onToggleDark: () => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onCloseMenu: () => void;
  onCommission: () => void;
}

export function SiteHeader({
  dark,
  onToggleDark,
  favoritesCount,
  onOpenFavorites,
  menuOpen,
  onMenuToggle,
  onCloseMenu,
  onCommission,
}: SiteHeaderProps) {
  return (
    <>
      {/* Top Announcement Bar */}
      <div className="announcement-bar">
        <span>Handcrafted treasures, made with love & passion</span>
        <Sparkles size={13} aria-hidden="true" />
        <a href={instagramUrl} target="_blank" rel="noreferrer">
          DM to order on Instagram <ArrowUpRight size={13} />
        </a>
      </div>

      {/* Sticky Main Navigation */}
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="@hidden_dump._ home">
          @hidden_dump<span>._</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#calculator">Price Calculator</a>
          <a href="#studio">The Studio</a>
          <a href="#classes">Classes & Workshops</a>
        </nav>

        <div className="header-actions">
          {/* Favorites Pill */}
          <button
            type="button"
            className="fav-pill"
            aria-label={`View ${favoritesCount} saved favorites`}
            onClick={onOpenFavorites}
          >
            <Heart size={15} fill={favoritesCount > 0 ? "currentColor" : "none"} />
            <span>Saved ({favoritesCount})</span>
          </button>

          {/* Dark / Light Toggle */}
          <Button
            variant="ghost"
            size="icon"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={onToggleDark}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </Button>

          {/* Primary Commission CTA */}
          <Button className="header-commission" onClick={onCommission}>
            Commission Art <ArrowUpRight size={15} />
          </Button>

          {/* Mobile Hamburger Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle"
            aria-label="Toggle mobile menu"
            onClick={onMenuToggle}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div className="md:hidden border-b border-border bg-card/95 backdrop-blur-md px-6 py-4 flex flex-col gap-3">
          <a href="#services" className="py-2 text-sm font-medium" onClick={onCloseMenu}>
            Services & Artwork
          </a>
          <a href="#calculator" className="py-2 text-sm font-medium" onClick={onCloseMenu}>
            Custom Quote Calculator
          </a>
          <a href="#studio" className="py-2 text-sm font-medium" onClick={onCloseMenu}>
            Behind the Studio
          </a>
          <a href="#classes" className="py-2 text-sm font-medium" onClick={onCloseMenu}>
            Classes & Workshops
          </a>
          <Button
            className="w-full mt-2"
            onClick={() => {
              onCloseMenu();
              onCommission();
            }}
          >
            Start a Commission <ArrowRight size={14} />
          </Button>
        </div>
      )}
    </>
  );
}
