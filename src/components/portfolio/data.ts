import artworkImg from "@/assets/service-artwork.png";
import sketchingImg from "@/assets/service-sketching.png";
import paintingImg from "@/assets/service-painting.png";
import shirtImg from "@/assets/service-shirt.png";
import lettersImg from "@/assets/service-letters.png";
import hamperImg from "@/assets/service-hamper.png";

export const instagramUrl = "https://ig.me/m/hidden_dump._";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: "Portraits & Sketches" | "Paintings" | "Wearable & Letters" | "Gift Sets";
  priceRange: string;
  turnaround: string;
  details: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "artwork",
    title: "ARTWORK",
    description: "Custom artwork tailored to your ideas and moments.",
    image: artworkImg,
    category: "Portraits & Sketches",
    priceRange: "₹1,499 – ₹2,999",
    turnaround: "5–7 business days",
    details:
      "A tailored one-of-a-kind original artwork made around your favourite memory, reference photo, or creative concept. Rendered with fine-art graphite and mixed media on 300gsm cold-pressed cotton paper.",
  },
  {
    id: "sketching",
    title: "SKETCHING",
    description: "Detailed pencil sketches that capture emotions beautifully.",
    image: sketchingImg,
    category: "Portraits & Sketches",
    priceRange: "₹999 – ₹2,499",
    turnaround: "4–6 business days",
    details:
      "High-realism graphite portraits focusing deeply on eyes, expression, subtle shadows, and emotional nuances that photographs often miss.",
  },
  {
    id: "painting",
    title: "PAINTING",
    description: "Bringing colors to life with creativity and passion.",
    image: paintingImg,
    category: "Paintings",
    priceRange: "₹1,999 – ₹4,499",
    turnaround: "7–10 business days",
    details:
      "Hand-painted scenes in radiant acrylics or gentle watercolors on gallery-grade stretched canvas or watercolor paper. Perfect for sunsets, landscapes, and vibrant memory keepsakes.",
  },
  {
    id: "shirt-painting",
    title: "SHIRT PAINTING",
    description: "Wearable art that's unique, trendy & truly yours.",
    image: shirtImg,
    category: "Wearable & Letters",
    priceRange: "₹1,299 – ₹2,199",
    turnaround: "4–5 business days",
    details:
      "Wearable custom art hand-painted directly onto heavy organic cotton t-shirts with permanent, wash-safe heat-cured fabric pigments.",
  },
  {
    id: "vintage-letters",
    title: "VINTAGE LETTERS",
    description: "Timeless vintage letters for your special occasions.",
    image: lettersImg,
    category: "Wearable & Letters",
    priceRange: "₹699 – ₹1,499",
    turnaround: "2–4 business days",
    details:
      "Romantic handwritten letters penned in cursive calligraphy on tea-stained or parchment paper, sealed with authentic hot wax stamping and wrapped in natural twine.",
  },
  {
    id: "gift-hampers",
    title: "GIFT HAMPERS",
    description: "Thoughtfully curated hampers to make any occasion special.",
    image: hamperImg,
    category: "Gift Sets",
    priceRange: "₹1,999 – ₹3,999",
    turnaround: "5–8 business days",
    details:
      "An artisanal celebration box complete with a hand-painted ceramic mug, custom mini portrait print, handmade scented soy candle, dried baby's breath florals, and a personalized note.",
  },
];

export const filterCategories = [
  "All Creations",
  "Portraits & Sketches",
  "Paintings",
  "Wearable & Letters",
  "Gift Sets",
] as const;

export interface StudioPigment {
  name: string;
  hex: string;
  note: string;
}

export const studioPigments: StudioPigment[] = [
  {
    name: "Venetian Rose",
    hex: "#b76e79",
    note: "Hand-milled with walnut oil for delicate blushing portrait skin tones",
  },
  {
    name: "Burnt Sienna",
    hex: "#8d4a37",
    note: "Earth mineral pigment for vintage sepia wash and lifelike shadows",
  },
  {
    name: "Raw Umber",
    hex: "#4a3b32",
    note: "Deep natural soot tone for timeless graphite and ink outlines",
  },
  {
    name: "Gold Ochre",
    hex: "#cfa858",
    note: "Luminous mineral gold for botanical stars, wax seals & highlights",
  },
  {
    name: "Flake Linen",
    hex: "#f5eee4",
    note: "Warm aged-parchment tint for highlights & custom packaging",
  },
];
