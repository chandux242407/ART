import { Eye, Heart, Send, Sparkles } from "lucide-react";
import { filterCategories, servicesData, type ServiceItem } from "./data";

export function Marquee() {
  return (
    <div className="marquee-container" aria-label="Studio mantra ticker">
      <div className="marquee-track">
        <span>ONE IDEA</span>
        <span className="marquee-flower">✳</span>
        <span>MADE BY HAND</span>
        <span className="marquee-flower">✳</span>
        <span>KEPT FOREVER</span>
        <span className="marquee-flower">✳</span>
        <span>JUST FOR YOU</span>
        <span className="marquee-flower">✳</span>
        <span>ONE IDEA</span>
        <span className="marquee-flower">✳</span>
        <span>MADE BY HAND</span>
        <span className="marquee-flower">✳</span>
        <span>KEPT FOREVER</span>
        <span className="marquee-flower">✳</span>
        <span>JUST FOR YOU</span>
        <span className="marquee-flower">✳</span>
      </div>
      <div className="marquee-track" aria-hidden="true">
        <span>ONE IDEA</span>
        <span className="marquee-flower">✳</span>
        <span>MADE BY HAND</span>
        <span className="marquee-flower">✳</span>
        <span>KEPT FOREVER</span>
        <span className="marquee-flower">✳</span>
        <span>JUST FOR YOU</span>
        <span className="marquee-flower">✳</span>
        <span>ONE IDEA</span>
        <span className="marquee-flower">✳</span>
        <span>MADE BY HAND</span>
        <span className="marquee-flower">✳</span>
        <span>KEPT FOREVER</span>
        <span className="marquee-flower">✳</span>
        <span>JUST FOR YOU</span>
        <span className="marquee-flower">✳</span>
      </div>
    </div>
  );
}

interface ServicesSectionProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string, e?: React.MouseEvent) => void;
  onSelectItem: (item: ServiceItem) => void;
  onCommission: (type: string) => void;
}

export function ServicesSection({
  activeFilter,
  onFilterChange,
  favorites,
  onToggleFavorite,
  onSelectItem,
  onCommission,
}: ServicesSectionProps) {
  const filteredServices =
    activeFilter === "All Creations"
      ? servicesData
      : servicesData.filter((s) => s.category === activeFilter);

  return (
    <section id="services" className="services-section scroll-reveal">
      <div className="services-header">
        <h2 className="ornate-title">· S E R V I C E S ·</h2>
        <div className="flourish-divider">
          <span />
          <Sparkles size={14} />
          <span />
        </div>
        <p className="services-subtitle">
          Every piece begins with your story. Choose a medium to begin making it yours.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="filter-bar">
        {filterCategories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
            onClick={() => onFilterChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 6 Arched Cards Grid with Staggered Motion */}
      <div className="services-grid-arched">
        {filteredServices.map((service, idx) => {
          const isFav = favorites.includes(service.id);
          return (
            <article
              key={service.id}
              className={`service-arched-card card-lift scroll-reveal stagger-delay-${(idx % 6) + 1}`}
              style={{ animationDelay: `${idx * 90}ms` }}
              onClick={() => onSelectItem(service)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") onSelectItem(service);
              }}
            >
              <div className="arched-image-frame">
                <img
                  src={service.image}
                  alt={`${service.title} custom artwork example`}
                  width={320}
                  height={460}
                  loading="lazy"
                />

                {/* Favorite button */}
                <button
                  type="button"
                  className={`like-heart-btn ${isFav ? "liked" : ""}`}
                  aria-label={isFav ? "Remove from saved" : "Save to favorites"}
                  onClick={(e) => onToggleFavorite(service.id, e)}
                >
                  <Heart size={15} fill={isFav ? "currentColor" : "none"} />
                </button>

                {/* Hover action overlay */}
                <div className="card-hover-overlay">
                  <button
                    type="button"
                    className="overlay-quick-view"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectItem(service);
                    }}
                  >
                    <Eye size={12} /> View Details
                  </button>
                  <button
                    type="button"
                    className="overlay-quick-view"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCommission(service.title);
                    }}
                  >
                    <Send size={12} /> Commission
                  </button>
                </div>
              </div>

              <div className="service-card-info">
                <h3 className="service-title-text">{service.title}</h3>
                <p className="service-desc-text">{service.description}</p>
                <span className="service-bottom-heart">♡</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
