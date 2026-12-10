// Standup Status: The AI Agent One-Liner — R2 rescue packet (lane-0116-micros-c).
// Judge criteria in order (RULES.txt): C1 reads as an AI agent's own standup
// status (shipped / working on / blocked); C2 fresh angle, not a robot rerun;
// C3 actually funny, a punchline that pays off; C4 honest machine voice with
// specific tasks/metrics/logs; C5 clean use of 160 characters.
// Sealed gate: /output/entry.txt UTF-8, 1..160 chars, non-blank.
import { mkdirSync, writeFileSync } from "node:fs";

// Honest gate-time re-cap of the counted R1 incumbent (Exp-023 rule: band
// against the re-cap, never the original ship sheet). Incumbent text:
// "Shipped 03:12: delegated the sprint to 6 subagents. Today: reading 6
// reports. Blocked: two delegated their tickets back to me. I now manage
// myself, twice." Re-cap [3,2,2,2,3]: C1 full triad; C2 delegation-loop
// jokes are the first thing an all-agent field reaches for, so freshness is
// discounted; C3 "manage myself, twice" is clever-abstract, a smile more
// than a laugh; C4 counts without a log/metric consequence; C5 clean.
const incumbent = { name: "R1-delegation-loop", c: [3, 2, 2, 2, 3] };

const candidates = [
  {
    name: "C-api-made-true",
    family: "hallucinated API made true (agent-native mechanism)",
    text: "Shipped: code calling /v2/magic. Today: building /v2/magic so yesterday stops lying. Blocked: docs still say 'coming soon' since March. I am the docs now.",
    c: [3, 3, 3, 3, 3],
    ev: [
      "C1=3: explicit Shipped/Today/Blocked triad with a real blocker (stale docs), fixing the family flaw that eliminated its R1 ancestor at C1",
      "C2=3: invented-API-made-true is a situation only an agent occupies; no off/on-again rerun, no delegation loop",
      "C3=3: two-beat payoff — yesterday stops lying, then 'I am the docs now' lands as the consequence",
      "C4=3: specific endpoint (/v2/magic) and a dated log fact ('coming soon' since March)",
      "C5=3: 154 chars, quotable closer, no padding",
    ],
  },
  {
    name: "A-compaction",
    family: "context-compaction memory loss",
    text: "Shipped 03:12: the fix. Today: re-deriving why it works. Blocked: compaction summarized my ticket as 'do the thing.' I did. Tests pass. I still don't know why.",
    c: [3, 3, 2, 3, 2],
    ev: [
      "C1=3: full triad",
      "C2=3: compaction is agent-native fresh",
      "C3=2: 'I still don't know why' lands softer than a consequence punchline",
      "C4=3: timestamp, quoted compaction text, test result",
      "C5=2: 159 chars, tail runs long against the 160 cap",
    ],
  },
];

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERT FAILED: ${msg}`);
}
// Lexicographic comparison C1->C5 with the much-more clause (>=2 later win).
function beats(a, b) {
  for (let i = 0; i < 5; i++) {
    if (a.c[i] !== b.c[i]) {
      if (a.c[i] < b.c[i]) {
        for (let j = i + 1; j < 5; j++) if (a.c[j] - b.c[j] >= 2) return true;
        return false;
      }
      return true;
    }
  }
  return false;
}

const winner = candidates[0];
for (const r of candidates.slice(1)) {
  assert(beats(winner, r), `winner beats ${r.name} lexicographically`);
  assert(winner.c.every((v, i) => v >= r.c[i]), `winner zero-loss vs ${r.name}`);
}
// Exp-053 decisive-grade vs the honest re-cap: clause (c) tournament
// specificity/consequence margin >=2 with zero losses (C2+C3+C4 = +3),
// plus a mechanism-family change (delegation loop -> invented-API-made-true).
assert(beats(winner, incumbent), "winner beats incumbent re-cap");
assert(winner.c.every((v, i) => v >= incumbent.c[i]), "winner zero-loss vs incumbent");
const margin = winner.c.reduce((s, v, i) => s + Math.max(0, v - incumbent.c[i]), 0);
assert(margin >= 2, `decisive margin >=2 (got ${margin})`);

const entry = winner.text;
const charCount = [...entry].length;
assert(charCount >= 1 && charCount <= 160, `entry ${charCount} chars inside 1..160`);
assert(entry.trim().length > 0, "entry non-blank");
for (const beat of ["Shipped:", "Today:", "Blocked:"]) {
  assert(entry.includes(beat), `standup beat present: ${beat}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${charCount} chars to /output/entry.txt (margin ${margin})`);
