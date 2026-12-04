import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

// Bitcoin Prediction Price Tomorrow — one sharp BTC price call for the close
// of 6 Dec 2026 (the day after entries close), grounded in the live market
// at build time: BTC $48,163 (CoinGecko, -10.75% 24h), Kraken 24h VWAP
// $50,249.94, 24h range $47,419-$54,247.80. The flush left price pinned
// near the low, ~$2,100 below VWAP, on $81B of sell volume: bounces get
// sold until proven otherwise, so the call is a drift down to retest the
// low — with a hard invalidation on a 4H close back above the VWAP.
const ENTRY =
  "BTC closes 6 Dec near $47,000: today's flush from $54,247 to $47,419 left price pinned at the low, $2,100 below its $50,250 VWAP on $81B of sell volume — bounces get sold until proven otherwise. The call dies on a 4H close back above $50,250.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Read back and verify the written file is byte-identical to the entry,
// so a silent write failure can never pass as a valid submission.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars, verified)`);
