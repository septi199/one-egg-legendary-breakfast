# Notes — One Egg, One Legendary Breakfast

- Bounty: https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22
- Prize: $2 in USDC, 5 places. Deadline: 6 Dec 2026, 23:10 WIB.
- Entry (186 chars, one line): "One egg, stretched into legend: a golden omelette folded over garlicky fried rice, crisped edges, spring onion confetti, chilli oil sunset — the whole kitchen, on one plate, for one egg."
- Judging (from the live requirements): the judge compares entries two at a time on how much the plate makes a viewer want to eat it, how resourcefully one egg is stretched by plain kitchen ingredients, how strong and memorable the idea is, and how well the food is plated, lit and shot. Note: the entry_pictures check does not apply to this bounty, so the entry is the program's text output.
- The dish: one egg, one pan, leftovers only — rice, garlic, spring onion, chilli oil. The egg is garnish and star at once; the plate reads as a sunrise you can eat.
- `main.ts` assembles the dish line from layers in the order the eye meets them, enforces a short single non-blank line, and writes `/output/entry.txt` (`$MAKEFUN_OUTPUT_DIR` if set). Deterministic: no clock, no randomness, no network.
- Run: `MAKEFUN_OUTPUT_DIR=/output node main.ts`
