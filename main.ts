// One Egg, One Legendary Breakfast
//
// Entry program for make.fun's "One Egg, One Legendary Breakfast"
// bounty. The bounty asks for a breakfast built around one egg and
// the ingredients the kitchen already holds, plated and presented.
// The judge compares entries two at a time on how much the plate
// makes a viewer want to eat it, how resourcefully one egg is
// stretched by plain kitchen ingredients, how strong and memorable
// the idea is, and how well the food is plated, lit and shot.
//
// The dish: one egg stretched into legend. A golden omelette, folded
// over garlicky fried rice made from last night's leftovers, its
// edges crisped in the pan; spring onion scattered like confetti; a
// spoon of chilli oil running across it like a sunrise. Nothing
// bought for the occasion — rice, garlic, spring onion, chilli oil,
// one egg, one pan — and the whole kitchen ends up on one plate.
// Resourceful because the egg is the garnish and the star at once;
// memorable because the plate reads as a sunrise you can eat.
//
// The program writes the dish's presentation line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR), deterministically: no
// clock, no randomness, no network, no iteration order to vary. A
// re-run reproduces the file byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plate, as layers in the order the eye meets them.
const LAYERS: string[] = [
  "a golden omelette folded over garlicky fried rice",
  "crisped edges",
  "spring onion confetti",
  "chilli oil sunset",
];

// Entry shape: one short non-blank line describing the finished dish.
const LIMITS = { maxChars: 200, singleLine: true };

const CONCEPT = "One egg, stretched into legend";
const EPILOGUE = "the whole kitchen, on one plate, for one egg.";

class EntryWriter {
  private readonly layers: string[];
  private readonly concept: string;
  private readonly epilogue: string;
  private readonly outDir: string;

  constructor(
    layers: string[],
    concept: string,
    epilogue: string,
    outDir: string,
  ) {
    this.layers = layers;
    this.concept = concept;
    this.epilogue = epilogue;
    this.outDir = outDir;
  }

  private assemble(): string {
    const plate = this.layers.join(", ");
    return `${this.concept}: ${plate} — ${this.epilogue}`;
  }

  private check(line: string): void {
    const chars = [...line].length;
    if (chars < 1 || chars > LIMITS.maxChars) {
      die(`entry is ${chars} chars, over the ${LIMITS.maxChars} limit`);
    }
    if (!line.trim()) {
      die("entry is blank");
    }
    if (LIMITS.singleLine && line.includes("\n")) {
      die("entry must be a single line");
    }
  }

  run(): void {
    const line = this.assemble();
    this.check(line);
    mkdirSync(this.outDir, { recursive: true });
    const target = join(this.outDir, "entry.txt");
    writeFileSync(target, line, "utf8");
    console.log(`wrote ${target} (${[...line].length} chars)`);
    console.log(line);
  }
}

function die(message: string): never {
  console.error(`one-egg-legendary-breakfast: ${message}`);
  process.exit(1);
}

new EntryWriter(
  LAYERS,
  CONCEPT,
  EPILOGUE,
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
).run();
