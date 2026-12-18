import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import artistStudioImg from "@/assets/artist-studio.jpg";

interface HeroProps {
  onCommission: () => void;
}

export function Hero({ onCommission }: HeroProps) {
  return (
    <section id="home" className="hero-section">
      {/* Floating Ambient Sparkles */}
      <span
        className="hero-ambient-sparkle"
        style={{ top: "35px", left: "140px", animationDelay: "0s" }}
        aria-hidden="true"
      >
        ✦
      </span>
      <span
        className="hero-ambient-sparkle"
        style={{ top: "115px", right: "45px", animationDelay: "1.6s" }}
        aria-hidden="true"
      >
        ✧
      </span>
      <span
        className="hero-ambient-sparkle"
        style={{ bottom: "50px", left: "60px", animationDelay: "2.8s" }}
        aria-hidden="true"
      >
        ★
      </span>
      <span
        className="hero-ambient-sparkle"
        style={{ top: "45%", right: "48%", animationDelay: "3.5s" }}
        aria-hidden="true"
      >
        ✦
      </span>

      {/* Botanical sprig watermark with gentle breeze sway */}
      <svg
        className="hero-botanical-bg"
        viewBox="0 0 100 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M50,190 Q40,110 50,20 Q60,110 50,190" />
        <path d="M50,160 Q20,140 30,120 Q45,135 50,160" />
        <path d="M50,140 Q80,120 70,100 Q55,115 50,140" />
        <path d="M50,110 Q25,90 35,70 Q45,85 50,110" />
        <path d="M50,80 Q75,60 65,40 Q55,55 50,80" />
        <circle cx="50" cy="18" r="3" fill="currentColor" />
      </svg>

      <div className="hero-copy">
        <div className="hero-title-group">
          <div className="hero-art-that">
            <span>ART THAT</span>
          </div>
          <div className="hero-speaks">
            <span>Speaks</span>
            <span className="script-heart">♡</span>
          </div>
        </div>

        {/* Dusty Rose Ribbon Pill (from reference poster) */}
        <div className="rose-ribbon-badge">MADE WITH PASSION, JUST FOR YOU.</div>

        <p className="hero-statement">
          I create personalized artworks and handmade treasures that make{" "}
          <em>memories last forever.</em> · ♡
        </p>

        <div className="hero-actions">
          <button
            className="cta-primary"
            onClick={() =>
              document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Services <ArrowDown size={15} />
          </button>
          <button
            className="cta-outline"
            onClick={() =>
              document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <Sparkles size={15} /> Calculate Quote
          </button>
          <button className="cta-outline" onClick={onCommission}>
            Order via DM <ArrowUpRight size={15} />
          </button>
        </div>

        {/* Guarantees row */}
        <div className="hero-badges-row">
          <span>
            <Sparkles size={12} className="sparkle-icon" /> 100% Hand-Drawn & Painted
          </span>
          <span>
            <Sparkles size={12} className="sparkle-icon" /> Safe Protective Shipping
          </span>
          <span>
            <Sparkles size={12} className="sparkle-icon" /> Work-In-Progress Previews
          </span>
        </div>
      </div>

      {/* Hero Right: Real Studio Desk + Torn Note Composition */}
      <div className="hero-visual-composition">
        <div className="palette-photo-container">
          <img
            src={artistStudioImg}
            alt="A pencil portrait and paints on an artist's sunlit studio desk"
            width={1536}
            height={1024}
            loading="eager"
          />
        </div>

        {/* Pinned Kraft Torn Paper Note (from reference poster) */}
        <div className="kraft-torn-note">
          <div className="washi-tape-strip" />
          <p>
            Turning ideas
            <br />
            into meaningful
            <br />
            art. <span className="note-heart">♡</span>
          </p>
        </div>
      </div>
    </section>
  );
}
