import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const ENTRY = "$43,642 USD - Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07.\nSunday's 23:00 UTC CME reopen triggers final-hour basis buying out of a 4-hour ascending triangle, squeezing -0.02% perp shorts into resting ask supply at Saturday's 61.8% Fibonacci retracement.";
const target = out + '/entry.txt';
writeFileSync(target, ENTRY);
