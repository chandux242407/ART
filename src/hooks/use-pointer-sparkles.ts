import { useRef, useState } from "react";

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  shape: string;
}

const sparkleShapes = ["✦", "★", "✧", "•"] as const;
const sparkleColors = ["#d4af37", "#b76e79", "#e2a97e", "#f3cfb0", "#c27072"] as const;

/** Throttled cursor "dust" sparkles rendered as absolutely-positioned spans. */
export function usePointerSparkles() {
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);
  const lastSparkleRef = useRef<{ x: number; y: number; time: number }>({
    x: 0,
    y: 0,
    time: 0,
  });

  const handlePointerMove = (e: React.PointerEvent) => {
    const now = performance.now();
    const last = lastSparkleRef.current;
    const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y);

    if (now - last.time > 45 && dist > 16) {
      lastSparkleRef.current = { x: e.clientX, y: e.clientY, time: now };
      const id = Date.now() + Math.random();
      const newSparkle: SparkleParticle = {
        id,
        x: e.clientX,
        y: e.clientY,
        size: Math.floor(Math.random() * 8) + 11,
        color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)] ?? sparkleColors[0],
        shape: sparkleShapes[Math.floor(Math.random() * sparkleShapes.length)] ?? "✦",
      };
      setSparkles((prev) => [...prev.slice(-18), newSparkle]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 700);
    }
  };

  return { sparkles, handlePointerMove };
}
