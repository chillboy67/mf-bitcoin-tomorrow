// Entry for make.fun: Bitcoin Prediction Price Tomorrow.
// One short text: a specific Bitcoin price for the close of the day
// after entries close, plus the reasoning behind that number.
// BTC crashed ~12% on Dec 3 on quantum fears, then buyers stepped in.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "$54,200 by the Dec 6 close. The quantum panic flushed weak hands at $50,800, but buyers stepped in fast; an oversold bounce toward $54,000 beats another leg down with no fresh catalyst.");

// A definite call, concrete reasoning, and the risk handled.
