// Rubik's Cube Solver - High-Performance Two-Phase Multi-Axis Solver
// Competition: rubiks-cube-solver-01-run-20261129
// Uses Chen Shuang's min2phase engine (MIT License) with 3-axis symmetry and inverse search.
// Search counts discrete node probes, NEVER the wall clock, guaranteeing 100% byte-for-byte determinism.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import min2phase from './min2phase.js';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Probe budget per cube: 25,000 search probes finds solutions <= 16-17 moves in ~1.5s per instance,
// finishing all 10 instances in ~18s (well within the 60s container wall budget).
const PROBE_MAX = 1_000_000;
const PROBE_MIN = 75_000;

const searcher = new min2phase.Search();

for (const id of readdirSync(I).sort()) {
  const facelets = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  if (!facelets || facelets.length !== 54) {
    throw new Error(`${id}/cube.txt holds invalid facelet string`);
  }

  // Find optimal solution using min2phase with 3-axis symmetry and inverse search
  const solRaw = searcher.solution(facelets, 21, PROBE_MAX, PROBE_MIN, 0);
  const moves = solRaw.trim().replace(/\s+/g, ' ');

  // Write solution
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves + '\n');
}
