import { useState } from "react";
import { ArrowRight, ArrowUpRight, Calendar, Palette, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import classesNoteImg from "@/assets/classes-note-card.jpg";
import easelStudioImg from "@/assets/easel-studio-scene.jpg";
import { studioPigments, type StudioPigment } from "./data";

interface StudioSectionProps {
  onCommission: () => void;
  onWorkshop: () => void;
}

export function StudioSection({ onCommission, onWorkshop }: StudioSectionProps) {
  const [activePigment, setActivePigment] = useState<StudioPigment>(studioPigments[0]!);

  return (
    <>
      {/* Middle Watercolor Quote Banner (from reference poster) */}
      <section className="middle-quote-banner">
        <div className="quote-banner-inner scroll-reveal">
          <span className="quote-heart-top">♥</span>
          <p>
            Whether it’s a gift, memory,
            <br />
            or something just for you,
          </p>
          <span className="script-line">I’ll draw it with love.</span>
          <div className="flourish-divider mt-4">
            <span />
            <Sparkles size={14} />
            <span />
          </div>
          <Button
            variant="outline"
            className="mt-6 text-xs h-9 px-5 border-rose-ink/40 text-rose-ink hover:bg-rose-ink hover:text-white"
            onClick={onCommission}
          >
            Start a Conversation <ArrowUpRight size={14} />
          </Button>
        </div>
      </section>

      {/* Studio & Classes Zone (Replicating lower zones from the reference poster) */}
      <section id="studio" className="studio-classes-zone">
        {/* Easel Studio Card (Left side of reference poster) */}
        <div className="easel-story-card scroll-reveal">
          <div className="easel-image-frame">
            <img
              src={easelStudioImg}
              alt="Miniature tabletop easel with 'Made with heart, just for you' canvas and artist paints"
              width={400}
              height={500}
              loading="lazy"
            />
          </div>
          <div className="easel-text-content">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold block mb-1">
              From the Studio
            </span>
            <h3>
              Made with <em>heart.</em>
            </h3>
            <p>
              I believe handmade things have a quiet magic. Every brushstroke, every pencil line,
              and every wax seal is placed slowly with care to celebrate a person, a friendship, or
              a moment you cherish.
            </p>
            <Button
              variant="link"
              className="p-0 text-xs text-primary font-semibold flex items-center gap-1 hover:underline"
              onClick={onCommission}
            >
              Tell me about your idea <ArrowUpRight size={14} />
            </Button>

            {/* Interactive Pigment Swatch Mixer */}
            <div className="pigment-swatch-bar">
              <span className="pigment-swatch-title">
                <Palette size={13} /> Studio Pigment Palette
              </span>
              <div className="pigment-dollops">
                {studioPigments.map((pigment) => (
                  <button
                    key={pigment.name}
                    type="button"
                    className={`pigment-dollop-btn ${activePigment.name === pigment.name ? "active" : ""}`}
                    style={{ backgroundColor: pigment.hex }}
                    aria-label={`Select pigment ${pigment.name}`}
                    onClick={() => setActivePigment(pigment)}
                  />
                ))}
              </div>
              <p className="pigment-note-tooltip">
                <strong>{activePigment.name}:</strong> {activePigment.note}
              </p>
            </div>
          </div>
        </div>

        {/* Classes Note Paper with Gleaming Brass Clip (Right side of reference poster) */}
        <div id="classes" className="classes-paper-container scroll-reveal">
          <div className="classes-note-image-wrap">
            <div
              className="paperclip-gleam-badge"
              aria-hidden="true"
              title="Hand-pinned artisan note"
            >
              <svg
                width="24"
                height="42"
                viewBox="0 0 24 42"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 14v16a5 5 0 0 0 10 0V9a3.5 3.5 0 0 0-7 0v19a2 2 0 0 0 4 0V15" />
              </svg>
            </div>
            <img
              src={classesNoteImg}
              alt="Torn paper pinned with clip: Classes - Learn, explore & create with me"
              width={400}
              height={500}
              loading="lazy"
            />
          </div>
          <div className="classes-details-content">
            <span className="workshop-seat-badge">
              <Calendar size={12} /> Next Session: This Sunday
            </span>
            <h3>CLASSES</h3>
            <p>
              Learn, explore & create with me! Join my intimate, relaxed art classes designed for
              curious beginners and enthusiasts. Bring your creativity to life in a warm, welcoming
              space.
            </p>
            <div className="flex flex-col gap-2 mb-4 text-xs text-muted-foreground">
              <div>✦ All materials (pencils, paper, watercolor) provided</div>
              <div>✦ Small intimate groups (max 8 seats)</div>
              <div>✦ Take your finished framed artwork home</div>
            </div>
            <Button className="cta-primary h-10 text-xs px-5" onClick={onWorkshop}>
              Join Next Workshop <ArrowRight size={14} />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
