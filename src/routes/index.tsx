import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { usePointerSparkles } from "@/hooks/use-pointer-sparkles";
import { useFlyingHearts } from "@/hooks/use-flying-hearts";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee, ServicesSection } from "@/components/portfolio/ServicesSection";
import { PriceCalculator } from "@/components/portfolio/PriceCalculator";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { StudioSection } from "@/components/portfolio/StudioSection";
import { PortfolioDialogs, type DialogKind } from "@/components/portfolio/PortfolioDialogs";
import type { ServiceItem } from "@/components/portfolio/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "@hidden_dump._ — Art That Speaks · Custom Art & Keepsakes" },
      {
        name: "description",
        content:
          "I create personalized artworks and handmade treasures that make memories last forever. Made with passion, just for you by @hidden_dump._.",
      },
      { property: "og:title", content: "@hidden_dump._ — Art That Speaks" },
      {
        property: "og:description",
        content:
          "Personalized artworks, pencil sketches, custom painted shirts, vintage letters, and artisan gift hampers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArtistPortfolio,
});

function ArtistPortfolio() {
  const [dark, setDark] = useLocalStorage("hd-theme", false);
  const [favorites, setFavorites] = useLocalStorage<string[]>("hd-favorites", []);

  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogKind, setDialogKind] = useState<DialogKind>("commission");
  const [artType, setArtType] = useState("Artwork");
  const [initialNote, setInitialNote] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("All Creations");
  const [activeItem, setActiveItem] = useState<ServiceItem | null>(null);
  const [favDrawerOpen, setFavDrawerOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const { sparkles, handlePointerMove } = usePointerSparkles();
  const { hearts: flyingHearts, burst: burstHearts } = useFlyingHearts();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 380);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" },
    );

    const targets = document.querySelectorAll(".scroll-reveal");
    targets.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [activeFilter]);

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const isAdding = !favorites.includes(id);
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );

    if (isAdding && e) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      burstHearts(rect.left + rect.width / 2, rect.top);
    }
  };

  const openCommissionDialog = (type = "Artwork", note?: string) => {
    setArtType(type);
    setInitialNote(note ?? "");
    setDialogKind("commission");
    setDialogOpen(true);
    setMenuOpen(false);
  };

  const openWorkshopDialog = () => {
    setDialogKind("workshop");
    setDialogOpen(true);
    setMenuOpen(false);
  };

  return (
    <main className="portfolio-shell" onPointerMove={handlePointerMove}>
      {/* Interactive Cursor Dust Sparkles */}
      {sparkles.map((sp) => (
        <span
          key={sp.id}
          className="sparkle-particle"
          style={{
            left: sp.x,
            top: sp.y,
            fontSize: `${sp.size}px`,
            color: sp.color,
          }}
          aria-hidden="true"
        >
          {sp.shape}
        </span>
      ))}

      {/* Floating Burst Hearts */}
      {flyingHearts.map((fh) => (
        <span
          key={fh.id}
          className="flying-heart-particle"
          style={
            {
              left: fh.x,
              top: fh.y,
              "--tx": `${fh.tx}px`,
              "--rot": `${fh.rot}deg`,
            } as CSSProperties
          }
          aria-hidden="true"
        >
          ♥
        </span>
      ))}

      <SiteHeader
        dark={dark}
        onToggleDark={() => setDark((v) => !v)}
        favoritesCount={favorites.length}
        onOpenFavorites={() => setFavDrawerOpen(true)}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((v) => !v)}
        onCloseMenu={() => setMenuOpen(false)}
        onCommission={() => openCommissionDialog()}
      />

      <Hero onCommission={() => openCommissionDialog()} />
      <Marquee />

      <ServicesSection
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onSelectItem={setActiveItem}
        onCommission={(type) => openCommissionDialog(type)}
      />

      <PriceCalculator onOrderSpec={openCommissionDialog} />

      <StudioSection onCommission={() => openCommissionDialog()} onWorkshop={openWorkshopDialog} />

      <SiteFooter showFab={scrolledPastHero} onCommission={() => openCommissionDialog()} />

      <PortfolioDialogs
        activeItem={activeItem}
        onActiveItemChange={setActiveItem}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        favDrawerOpen={favDrawerOpen}
        onFavDrawerOpenChange={setFavDrawerOpen}
        dialogOpen={dialogOpen}
        onDialogOpenChange={setDialogOpen}
        dialogKind={dialogKind}
        artType={artType}
        onArtTypeChange={setArtType}
        initialNote={initialNote}
        onCommission={openCommissionDialog}
      />
    </main>
  );
}
