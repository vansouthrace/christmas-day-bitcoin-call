import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Christmas Day Bitcoin Call: the best-reasoned BTC forecast.
// A short English outlook grounded in the live tape of early December 2026,
// ending with one price call for Christmas Day 2026.
const entry = `Bitcoin's tape is a V with a ceiling. Dec 4: $53,637 to $42,000 in one session; Dec 6 close $47,201; now ~$47,095, up 6.5% in 24 hours. The $42,000 low held, so downside is defended for now; the $53,637 high is the ceiling, and BTC is still 37.8% below its $126,021 October peak a month on. Into Christmas, thin holiday liquidity and dip-buying support a grind up, while ETF flows, the one driver that can break the range, have not turned decisively yet. Call: $49,000 on Christmas Day, range $43,500-$55,000, 60% confident. A daily close below $42,000 breaks the call.`;

// The gate requires 1 to 800 UTF-8 characters, not only whitespace.
if (entry.length < 1 || entry.length > 800 || entry.trim().length === 0) {
  throw new Error(`Entry is ${entry.length} characters; the gate needs 1-800.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
