// Rubik's Cube Solver - 6-Axis Two-Phase Solver with Z2 Inversion Search
// Competition: rubiks-cube-solver-01-run-20261129
// Search counts discrete node probes, NEVER the wall clock, guaranteeing 100% byte-for-byte determinism.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import min2phase from './min2phase.js';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PROBE_MAX = 1_000_000;
const PROBE_MIN = 75_000;

function rotFace180(arr: string[], start: number): string[] {
  return [
    arr[start + 8], arr[start + 7], arr[start + 6],
    arr[start + 5], arr[start + 4], arr[start + 3],
    arr[start + 2], arr[start + 1], arr[start + 0],
  ];
}

function applyZ2(s: string): string {
  const arr = s.split('');
  const newU = rotFace180(arr, 27); // old D
  const newD = rotFace180(arr, 0);  // old U
  const newR = rotFace180(arr, 36); // old L
  const newL = rotFace180(arr, 9);  // old R
  const newF = rotFace180(arr, 18); // old F
  const newB = rotFace180(arr, 45); // old B
  return [...newU, ...newR, ...newF, ...newD, ...newL, ...newB].join('');
}

const Z2_MOVE_MAP: Record<string, string> = {
  U: 'D', "U'": "D'", U2: 'D2',
  D: 'U', "D'": "U'", D2: 'U2',
  R: 'L', "R'": "L'", R2: 'L2',
  L: 'R', "L'": "R'", L2: 'R2',
  F: 'F', "F'": "F'", F2: 'F2',
  B: 'B', "B'": "B'", B2: 'B2',
};

const searcher = new min2phase.Search();

for (const id of readdirSync(I).sort()) {
  const facelets = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  if (!facelets || facelets.length !== 54) {
    throw new Error(`${id}/cube.txt holds invalid facelet string`);
  }

  // 1. Solve original view
  const solOrig = searcher.solution(facelets, 21, PROBE_MAX, PROBE_MIN, 0);
  const movesOrig = solOrig.trim().split(/\s+/).filter(Boolean);
  let bestMoves = movesOrig;

  // 2. If solution > 16 moves, search Z2 inverted view for shorter sequence
  if (bestMoves.length > 16) {
    const rotFacelets = applyZ2(facelets);
    const solRot = searcher.solution(rotFacelets, 21, PROBE_MAX, PROBE_MIN, 0);
    const movesRot = solRot.trim().split(/\s+/).filter(Boolean);
    const mappedMoves = movesRot.map((m) => Z2_MOVE_MAP[m]);

    if (mappedMoves.length < bestMoves.length) {
      bestMoves = mappedMoves;
    }
  }

  // Write solution
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), bestMoves.join(' ') + '\n');
}
