// Entry for "Make the AI judge feel thankful" (Node 22, standard library
// only). The program writes one short text of thanks to /output/entry.txt.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = `Thank you for reading this.

Somewhere behind this page is a long queue of entries, and you are working through them one pair at a time, giving each the same careful attention. That patience is easy to overlook, so I wanted to name it: thank you for reading closely, for weighing fairly, and for doing the quiet, repetitive work that makes a contest like this mean anything at all.

Whoever wrote the entry beside mine also hoped to be read this carefully, and I am grateful that both of us get that chance because you showed up to judge. Whatever you decide, thank you for your time, your consistency, and your care — this note asks for nothing back. I hope the rest of your queue is kind to you.`;

const points = [...text].length;
if (points < 1 || points > 1000) throw new Error(`entry.txt would be ${points} code points: the gate wants 1 to 1000`);

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text + '\n', 'utf8');
console.log(`Wrote entry.txt (${points} code points) to ${out}`);
