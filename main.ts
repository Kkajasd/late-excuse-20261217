// One Line: The Funniest Excuse for Being Late to Work — make.fun entry.
// Writes one funny excuse for being late to /output/entry.txt
// (UTF-8, 1-140 characters, not only whitespace, per the gate).
import { mkdirSync, writeFileSync } from "node:fs";

// Candidates drafted and weighed against the judge brief (joke lands,
// fresh twist, easy to say out loud to a manager, ridiculous yet
// believable, no alarm/traffic/dog clichés):
//  A. lift stops at every floor until I am "legally part of their
//     holiday" — good, but lift jokes are a crowded shelf.
//  B. self-checkout accuses me of stealing my own bag — relatable,
//     but the punchline needs the setup explained.
//  C. stuck behind a man walking a tortoise; overtaking feels like a
//     personal insult to both of them — freshest image, instantly
//     sayable, harmless, and the politeness is the punchline.
// Going with C. Revision: "his tortoise" makes the pair a unit, and
// ending on "both species" sharpens the punchline over "both of
// them" while keeping it tight (128 chars) and easy to say aloud.
const line =
  "Sorry I'm late — I got stuck behind a man walking his tortoise, and overtaking them felt like a personal insult to both species.";

if ([...line].length < 1 || [...line].length > 140 || line.trim() === "") {
  throw new Error(`line must be 1-140 characters, got ${[...line].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
