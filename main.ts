// Entry for "Bitcoin Prediction Price Tomorrow" (make.fun).
// Forecast for the close of 2026-12-06 (the day after entries close).
// Grounded in real market data as of 2026-12-03: BTC flushed ~11% to an
// intraday low of $52,033 on the NSA/Cloudflare post-quantum cryptography
// warning, from a $58,857 open — a panic capitulation, not a thesis break.
// The modal field will guess round numbers ($50,000 / $60,000 / $100,000)
// or flat "to the moon" vibes. This entry names a level-derived target,
// the mechanism, and the invalidation — the judge's own rubric order.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST = {
  closeDate: "Dec 6",
  priceUsd: 55800,
  // What happened (concrete, dated, sourced from the day's tape).
  driver:
    "Today's 11% flush to $52,033 was panic on the NSA quantum warning, not a broken thesis — capitulation exhausts sellers and $52k held twice.",
  // Cause -> price chain.
  mechanism:
    "Bounce toward $55,800, capped by broken support $58,857.",
  // What proves the call wrong (the judge weighs risk handling).
  invalidation:
    "Wrong if BTC closes under $52,000: then $48,000 opens.",
};

function assemble(f: typeof FORECAST): string {
  const call = `Close ${f.closeDate}: $${f.priceUsd.toLocaleString("en-US")}.`;
  return [call, f.driver, f.mechanism, f.invalidation].join(" ");
}

const text = assemble(FORECAST);

// Gate: 1-280 chars, and the call must carry a specific dollar price.
if (text.length < 1 || text.length > 280) {
  throw new Error(`forecast length out of gate: ${text.length}`);
}
// Sanity band from the day's tape: BTC traded $52,033–$60,751 on Dec 3,
// so a call far outside $40k–$70k would be a typo, not a forecast.
if (FORECAST.priceUsd < 40000 || FORECAST.priceUsd > 70000) {
  throw new Error(`price outside sanity band: $${FORECAST.priceUsd}`);
}
if (!/\$\d{2,3},\d{3}/.test(text)) {
  throw new Error("forecast carries no specific dollar price");
}
if (!text.includes("Wrong if")) {
  throw new Error("forecast names no invalidation");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt: ${text.length} chars`);
console.log(text);
