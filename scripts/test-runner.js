#!/usr/bin/env node
import { readdirSync, statSync } from 'fs';
import path from 'path';

const root = process.cwd();
const testDirs = ['tests', 'src'];
const testFiles = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = path.join(dir, entry);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (/\.(test|spec)\.(js|ts)$/.test(entry)) testFiles.push(p);
  }
}

for (const td of testDirs) {
  try { walk(path.join(root, td)); } catch {}
}

let passed = 0;
let failed = 0;

globalThis.describe = (name, fn) => { console.log(`\n${name}`); fn(); };
globalThis.it = (name, fn) => {
  try { fn(); console.log(`  ✓ ${name}`); passed++; }
  catch (err) { console.log(`  ✗ ${name}`); console.error(err); failed++; }
};
globalThis.expect = (received) => ({
  toBe: (expected) => { if (Object.is(received, expected)) return; throw new Error(`Expected ${expected} but received ${received}`); },
  toBeCloseTo: (expected, digits = 5) => {
    const pass = Math.abs(received - expected) < Math.pow(10, -digits) * Math.max(1, Math.abs(expected));
    if (!pass) throw new Error(`Expected ~${expected} but received ${received}`);
  }
});

if (testFiles.length === 0) {
  console.log('No tests found.');
  process.exit(0);
}

for (const f of testFiles) {
  await import('file://' + f);
}

console.log(`\nTests: ${passed + failed}, Passed: ${passed}, Failed: ${failed}`);
process.exit(failed === 0 ? 0 : 1);

