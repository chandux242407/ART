import { ArrowUp, ArrowUpRight, Instagram } from "lucide-react";
import { instagramUrl } from "./data";

interface SiteFooterProps {
  showFab: boolean;
  onCommission: () => void;
}

export function SiteFooter({ showFab, onCommission }: SiteFooterProps) {
  return (
    <>
      {/* Instagram Bottom Banner Ribbon (from reference poster) */}
      <section className="instagram-bottom-banner">
        <div>
          <a
            href="https://www.instagram.com/hidden_dump._/"
            target="_blank"
            rel="noreferrer"
            className="ig-handle-row"
          >
            <Instagram size={28} /> hidden_dump._
          </a>
        </div>
        <div>
          <a href={instagramUrl} target="_blank" rel="noreferrer" className="dm-order-badge">
            DM ME TO ORDER YOUR CUSTOM ARTWORK ♥
          </a>
        </div>
      </section>

      {/* Site Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <a className="wordmark text-white" href="#home">
              @hidden_dump<span className="text-rose-300">._</span>
            </a>
            <p className="text-xs text-white/70 mt-1 max-w-sm">
              Art that speaks to you. Handmade drawings, personalized letters, and meaningful
              keepsakes crafted with warmth and patience.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-white/80">
            <a href="#services" className="hover:text-rose-300">
              Services
            </a>
            <a href="#calculator" className="hover:text-rose-300">
              Calculator
            </a>
            <a href="#studio" className="hover:text-rose-300">
              Studio
            </a>
            <a href="#classes" className="hover:text-rose-300">
              Classes
            </a>
            <a
              href="https://www.instagram.com/hidden_dump._/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-rose-300 flex items-center gap-1"
            >
              Instagram <ArrowUpRight size={12} />
            </a>
          </div>
        </div>

        <div className="footer-copy-text">
          <span>© {new Date().getFullYear()} @hidden_dump._ · ALL RIGHTS RESERVED</span>
          <a href="#home">
            Back to top <ArrowUp size={12} />
          </a>
        </div>
      </footer>

      {/* Floating Action Button with Status Pulse */}
      {showFab && (
        <button
          type="button"
          className="floating-action-fab"
          aria-label="Order custom art or open commission dialog"
          onClick={onCommission}
        >
          <span className="fab-dot" />
          <span>Order Artwork · DM @hidden_dump._</span>
          <ArrowUpRight size={14} />
        </button>
      )}
    </>
  );
}
