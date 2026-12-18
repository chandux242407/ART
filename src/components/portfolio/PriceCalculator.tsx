import { useState } from "react";
import { ArrowRight, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const mediumOptions = [
  "Pencil Sketch",
  "Oil / Acrylic Painting",
  "Painted T-Shirt",
  "Vintage Letter",
  "Curated Gift Hamper",
];

const sizeOptions = ["A5 Mini", "A4 Classic", "A3 Statement", "Stretched Canvas"];

const subjectOptions = [
  "Single Subject",
  "Couple / Duo (+ ₹499)",
  "Family / 3+ (+ ₹899)",
  "Detailed Background (+ ₹599)",
];

const framingOptions = [
  "Unframed",
  "Vintage Wooden Frame (+ ₹599)",
  "Gift Box & Wax Seal (+ ₹399)",
];

interface PriceCalculatorProps {
  /** Opens the commission dialog pre-filled with the chosen art type and estimate note. */
  onOrderSpec: (artType: string, note: string) => void;
}

export function PriceCalculator({ onOrderSpec }: PriceCalculatorProps) {
  const [calcMedium, setCalcMedium] = useState("Pencil Sketch");
  const [calcSize, setCalcSize] = useState("A4 Classic");
  const [calcSubjects, setCalcSubjects] = useState("Single Subject");
  const [calcFraming, setCalcFraming] = useState("Unframed");
  const [priceBumping, setPriceBumping] = useState(false);

  const triggerPriceBump = () => {
    setPriceBumping(true);
    setTimeout(() => setPriceBumping(false), 450);
  };

  const select = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    triggerPriceBump();
  };

  // Dynamic estimate calculation in Rupees (₹)
  const getCalculatedPrice = () => {
    let base = 999;
    if (calcMedium === "Oil / Acrylic Painting") base = 1999;
    if (calcMedium === "Painted T-Shirt") base = 1299;
    if (calcMedium === "Vintage Letter") base = 699;
    if (calcMedium === "Curated Gift Hamper") base = 1999;

    let sizeMultiplier = 1.0;
    if (calcSize === "A5 Mini") sizeMultiplier = 0.85;
    if (calcSize === "A3 Statement") sizeMultiplier = 1.45;
    if (calcSize === "Stretched Canvas") sizeMultiplier = 1.7;

    let subjectAdd = 0;
    if (calcSubjects === "Couple / Duo (+ ₹499)") subjectAdd = 499;
    if (calcSubjects === "Family / 3+ (+ ₹899)") subjectAdd = 899;
    if (calcSubjects === "Detailed Background (+ ₹599)") subjectAdd = 599;

    let frameAdd = 0;
    if (calcFraming === "Vintage Wooden Frame (+ ₹599)") frameAdd = 599;
    if (calcFraming === "Gift Box & Wax Seal (+ ₹399)") frameAdd = 399;

    const baseTotal = Math.round((base * sizeMultiplier + subjectAdd + frameAdd) / 50) * 50;
    const maxTotal = baseTotal + 500;
    return `₹${baseTotal.toLocaleString("en-IN")} – ₹${maxTotal.toLocaleString("en-IN")}`;
  };

  const getCalculatedTimeline = () => {
    if (calcMedium === "Vintage Letter") return "2–3 days";
    if (calcMedium === "Oil / Acrylic Painting") return "7–10 days";
    if (calcMedium === "Curated Gift Hamper") return "5–8 days";
    return "4–6 days";
  };

  const handleOrderSpec = () => {
    const noteText = `Estimated spec: ${calcMedium} (${calcSize}, ${calcSubjects}, ${calcFraming}). Approx: ${getCalculatedPrice()}`;
    onOrderSpec(calcMedium, noteText);
  };

  return (
    <section id="calculator" className="calculator-section">
      <div className="calculator-container scroll-reveal">
        <div className="calc-info">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Transparent & Flexible
          </span>
          <h2>
            Estimate your custom art <em>in seconds.</em>
          </h2>
          <p>
            Pick your preferred medium, size, and personal details to see an approximate cost and
            turnaround time before reaching out on Instagram.
          </p>
          <div className="flex flex-col gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check size={14} className="text-primary" /> Free revisions on preliminary sketch
            </div>
            <div className="flex items-center gap-2">
              <Check size={14} className="text-primary" /> High-resolution digital scan included
            </div>
            <div className="flex items-center gap-2">
              <Check size={14} className="text-primary" /> Secure worldwide shipping in rigid
              packaging
            </div>
          </div>
        </div>

        <div className="calc-card-box">
          {/* Medium Selector */}
          <span className="calc-group-title">1. Select Art Medium</span>
          <div className="calc-options-pills">
            {mediumOptions.map((m) => (
              <button
                key={m}
                type="button"
                className={`calc-pill ${calcMedium === m ? "active pill-pop-active" : ""}`}
                onClick={() => select(setCalcMedium)(m)}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Size Selector */}
          <span className="calc-group-title">2. Select Dimensions</span>
          <div className="calc-options-pills">
            {sizeOptions.map((s) => (
              <button
                key={s}
                type="button"
                className={`calc-pill ${calcSize === s ? "active pill-pop-active" : ""}`}
                onClick={() => select(setCalcSize)(s)}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Subjects / Complexity */}
          <span className="calc-group-title">3. Complexity & Details</span>
          <div className="calc-options-pills">
            {subjectOptions.map((subj) => (
              <button
                key={subj}
                type="button"
                className={`calc-pill ${calcSubjects === subj ? "active pill-pop-active" : ""}`}
                onClick={() => select(setCalcSubjects)(subj)}
              >
                {subj}
              </button>
            ))}
          </div>

          {/* Framing & Finish */}
          <span className="calc-group-title">4. Packaging & Framing</span>
          <div className="calc-options-pills">
            {framingOptions.map((f) => (
              <button
                key={f}
                type="button"
                className={`calc-pill ${calcFraming === f ? "active pill-pop-active" : ""}`}
                onClick={() => select(setCalcFraming)(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Price Output Result */}
          <div className="calc-result-strip">
            <div>
              <span className="text-xs uppercase tracking-wider text-muted-foreground block">
                Estimated Total
              </span>
              <span className={`calc-result-price ${priceBumping ? "price-bump-active" : ""}`}>
                {getCalculatedPrice()}
              </span>
            </div>
            <div className="text-right">
              <span className="calc-result-time">
                <Clock size={13} /> {getCalculatedTimeline()}
              </span>
              <Button className="mt-2 text-xs h-9 px-4" onClick={handleOrderSpec}>
                Order this Spec <ArrowRight size={13} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
