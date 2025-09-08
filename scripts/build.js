#!/usr/bin/env node
import { mkdirSync, rmSync, cpSync, existsSync } from 'fs';

const src = 'src';
const out = 'dist';

try {
  if (existsSync(out)) {
    rmSync(out, { recursive: true, force: true });
  }
  mkdirSync(out, { recursive: true });
  cpSync(src, out, { recursive: true });
  console.log(`Built ${src} -> ${out}`);
  process.exit(0);
} catch (err) {
  console.error('Build failed:', err);
  process.exit(1);
}

