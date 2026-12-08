// One Packet, One Genius Upgrade — make.fun entry
// Writes one vivid sentence naming the single best real-world upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.
//
// The upgrade: a spoonful of XO sauce. A jar is sold in any good Asian
// grocer, and one spoonful is a genuine restaurant trick — dried scallop
// and shrimp, smoky chilli and shallot folded into oil — far past the
// obvious egg, cheese or chilli-oil move, and it needs no extra cooking:
// it blooms straight into the hot broth.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Finish the bowl with a spoonful of XO sauce, its smoky dried-scallop and chilli heat blooming through the steaming broth until every strand turns glossy, briny, and sweet.";

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${text.length}`);
  }

  // Exactly one sentence: a single sentence-ending period, at the end.
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1 || !text.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
  }

  // One upgrade, named once: no second trick smuggled in.
  const upgrades = ["egg", "cheese", "chilli oil", "chili oil"];
  for (const cliche of upgrades) {
    if (text.toLowerCase().includes(cliche)) {
      throw new Error(`entry leans on the obvious ${cliche} move`);
    }
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
