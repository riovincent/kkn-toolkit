// Shared utils + dimensions for A4 portrait poster templates.

export const W = 794;
export const H = 1123;

// shade hex color by percent (-100..100, negative=darker, positive=lighter)
export function shade(hex: string, amt: number): string {
  const clean = hex.replace("#", "");
  const v =
    clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean;
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  const f = (n: number) => {
    const out = Math.max(0, Math.min(255, Math.round(n + (n * amt) / 100)));
    return out.toString(16).padStart(2, "0");
  };
  return `#${f(r)}${f(g)}${f(b)}`;
}

// Tint hex toward white by percent (0..100, 100=white)
export function tint(hex: string, amt: number): string {
  const clean = hex.replace("#", "");
  const v =
    clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean;
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  const mix = (n: number) =>
    Math.round(n + (255 - n) * (amt / 100))
      .toString(16)
      .padStart(2, "0");
  return `#${mix(r)}${mix(g)}${mix(b)}`;
}
