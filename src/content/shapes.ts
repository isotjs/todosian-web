// Built from a Catmull-Rom spline converted to cubic beziers.
export function smoothBurst(
  spikes: number,
  cx: number,
  cy: number,
  outer: number,
  inner: number,
) {
  const total = spikes * 2;
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i < total; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI / spikes) * i - Math.PI / 2;
    points.push({
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    });
  }

  const at = (index: number) => points[(index + total) % total];
  const fmt = (value: number) => value.toFixed(1);
  let d = `M ${fmt(points[0].x)} ${fmt(points[0].y)}`;

  for (let i = 0; i < total; i += 1) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${fmt(c1x)} ${fmt(c1y)} ${fmt(c2x)} ${fmt(c2y)} ${fmt(p2.x)} ${fmt(p2.y)}`;
  }

  return `${d} Z`;
}

export type Shape = {
  d: string;
  scale?: number;
};

// Shapes for the "how it works" step numbers (viewBox 0 0 100 100).
export const STEP_SHAPES: Shape[] = [
  // Cookie
  {
    d: "M 34 8 H 66 A 24 24 0 0 1 90 32 V 58 A 28 28 0 0 1 62 86 H 34 A 26 26 0 0 1 8 60 V 34 A 26 26 0 0 1 34 8 Z",
  },
  // Clover
  {
    d: "M 30 30 C 30 8 70 8 70 30 C 92 30 92 70 70 70 C 70 92 30 92 30 70 C 8 70 8 30 30 30 Z",
  },
  // Burst
  { d: smoothBurst(8, 50, 50, 40, 35) },
];

// Shapes for the privacy card icons (viewBox 0 0 100 100).
export const PRIVACY_SHAPES: Shape[] = [
  // Squircle
  {
    d: "M 50 6 C 82 6 94 18 94 50 C 94 82 82 94 50 94 C 18 94 6 82 6 50 C 6 18 18 6 50 6 Z",
  },
  // Gem
  {
    d: "M 37.3 20.7 Q 50 8 62.7 20.7 L 79.3 37.3 Q 92 50 79.3 62.7 L 62.7 79.3 Q 50 92 37.3 79.3 L 20.7 62.7 Q 8 50 20.7 37.3 Z",
    scale: 1.24,
  },
  // Flower
  { d: smoothBurst(6, 50, 50, 40, 32), scale: 1.16 },
];
