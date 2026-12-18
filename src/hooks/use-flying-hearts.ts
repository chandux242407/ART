import { useState } from "react";

export interface FlyingHeart {
  id: number;
  x: number;
  y: number;
  tx: number;
  rot: number;
}

/** Burst of heart particles that float up from a point (e.g. favorite button). */
export function useFlyingHearts() {
  const [hearts, setHearts] = useState<FlyingHeart[]>([]);

  const burst = (x: number, y: number) => {
    const newHearts = Array.from({ length: 4 }).map((_, idx) => ({
      id: Date.now() + idx,
      x,
      y,
      tx: (Math.random() - 0.5) * 44,
      rot: (Math.random() - 0.5) * 40,
    }));
    setHearts((prev) => [...prev, ...newHearts]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !newHearts.some((nh) => nh.id === h.id)));
    }, 850);
  };

  return { hearts, burst };
}
