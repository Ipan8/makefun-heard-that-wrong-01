// Sorry, I Heard That Wrong — MakeFun bounty
// slug: u-kiencx-sorry-i-heard-that-wrong-1858c729
// Brief: one line (<=140 chars) — the apology a smart speaker gives its
// owner after it mishears them. Judge weighs humour first, then freshness,
// then how much the line sounds like the device itself.
//
// Why the winner wins: the speaker is the active actor — it did not just
// mishear, it acted on the mishearing and told 47 people. "play white
// noise" is the most innocent command imaginable, which makes the jump to
// a pregnancy announcement land harder. The punchline is a consequence,
// not a wordplay: 47 congratulations have already happened, so the apology
// arrives too late. Contender 2 was cut because the damage stays hypothetical
// ("He replied: good luck") — the winner's damage is already done. The line
// reads like a flat device log entry — factual, polite, sorry — which is
// exactly how a smart speaker would confess.

import { mkdirSync, writeFileSync } from "node:fs";

const CONTENDERS: string[] = [
  "Sorry, I heard 'order 12 pizzas' as 'call your ex 12 times.' He's on line two. The pizzas are on their way too.",
  "Sorry, you said 'set a timer for 10 minutes.' I heard 'text your landlord you're moving out.' He replied: good luck.",
  "Sorry, you said 'play white noise.' I heard 'tell everyone in your contacts you're pregnant.' 47 people said congratulations.",
];

function validate(sentence: string): void {
  if (sentence.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("Entry must be a single line (no newline characters).");
  }
  if (sentence.length > 140) {
    throw new Error(`Entry is ${sentence.length} characters, over the 140-character limit.`);
  }
}

for (const contender of CONTENDERS) {
  validate(contender);
}

const winner = CONTENDERS[CONTENDERS.length - 1]; // strongest last, per shortlist order
console.log(winner);
console.log(`Characters: ${winner.length}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner + "\n");
