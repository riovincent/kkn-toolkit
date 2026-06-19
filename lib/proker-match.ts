import { PROKER_DATABASE, type Proker } from "./proker-database";
import type { DesaContext } from "./desa-context";

export type ScoredProker = {
  proker: Proker;
  score: number;
  matchedPotensi: string[];
};

const MAX_RESULTS = 8;

/**
 * Matching algorithm sesuai spec:
 * 1. Filter by bidang match (proker.bidang ∈ ctx.bidangFokus)
 * 2. Score by potensi overlap (count overlap proker.potensi ∩ ctx.potensi)
 * 3. Tie-break: shorter duration & lower budget bumps slightly
 * 4. Top 8 results
 *
 * Kalau ctx.bidangFokus kosong: skip filter bidang (semua kebawa).
 * Kalau ctx.potensi kosong: semua proker dapat score 0 (urutan by id).
 */
export function matchProker(ctx: DesaContext): ScoredProker[] {
  const filtered =
    ctx.bidangFokus.length === 0
      ? PROKER_DATABASE
      : PROKER_DATABASE.filter((p) => ctx.bidangFokus.includes(p.bidang));

  const potensiSet = new Set(ctx.potensi);

  const scored: ScoredProker[] = filtered.map((proker) => {
    const matched = proker.potensi.filter((tag) => potensiSet.has(tag));
    // Score: each potensi match = 10 points
    let score = matched.length * 10;
    // Small bump for low-budget, short-duration prokers (more accessible)
    if (proker.budget === "rendah") score += 1;
    if (proker.duration === "harian" || proker.duration === "mingguan") score += 1;
    return {
      proker,
      score,
      matchedPotensi: matched,
    };
  });

  return scored
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.proker.id.localeCompare(b.proker.id);
    })
    .slice(0, MAX_RESULTS);
}
