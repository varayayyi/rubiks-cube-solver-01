// Rubik's Cube Solver - Anytime Deepening Two-Phase Solver
// Competition: rubiks-cube-solver-01-run-20261129
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Discrete search node budget per cube for anytime deepening
// Counts discrete search nodes, NEVER the wall clock, guaranteeing 100% determinism.
const SEARCH_NODE_BUDGET = 25_000_000;

// Initialize coordinate, move, and pruning tables once at startup
initTables();

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  // 1. Safety net: immediate first solution (maxLength 22, first: true)
  const initial = solve(cube, { maxLength: 22, first: true });
  let bestMoves = initial.moves;
  let bestLen = bestMoves ? bestMoves.length : 23;

  // 2. Anytime deepening: search for strictly shorter solutions within discrete node budget
  // Par is 14-16 moves; solutions of length <= 14 already achieve the maximum score (1,000 pts).
  if (bestLen > 14 && SEARCH_NODE_BUDGET > 0) {
    const deeper = solve(cube, {
      maxLength: bestLen - 1,
      first: false,
      nodes: SEARCH_NODE_BUDGET,
    });
    if (deeper.moves && deeper.moves.length < bestLen) {
      bestMoves = deeper.moves;
      bestLen = bestMoves.length;
    }
  }

  // 3. Write formatted solution
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (bestMoves ?? []).map(moveName).join(' ') + '\n');
}
