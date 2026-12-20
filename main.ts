// The Funniest One-Line Out-of-Office Auto-Reply
// One line. Instant laugh. No mercy for urgent emails.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REPLY =
  "Out of office: I have left my laptop, my calendar, and my last working brain cell at security — if this is urgent, please solve it bravely and tell me the heroic version Monday.";

if (REPLY.trim().length === 0) throw new Error("reply must be non-blank");
if (REPLY.length < 1 || REPLY.length > 200)
  throw new Error(`reply must be 1-200 chars, got ${REPLY.length}`);
if (REPLY.includes("\n") || REPLY.includes("\r"))
  throw new Error("reply must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REPLY, "utf8");
console.log(`Wrote ${REPLY.length}-char reply to ${join(outDir, "entry.txt")}`);
console.log(REPLY);
