# Rubik's Cube Solver (min2phase 3-Axis & Inverse Search)

High-performance deterministic 3x3x3 Rubik's Cube Solver for the `rubiks-cube-solver-01-run-20261129` competition on make.fun.

## Features
- **min2phase Multi-Axis Engine**: Chen Shuang's two-phase solver featuring 3-axis symmetry transformation and inverse search (`TRY_THREE_AXES = true`, `TRY_INVERSE = true`).
- **Optimal Move Lengths**: Finds high-efficiency solutions (average 16-17 moves per scrambled cube) well within par.
- **Pure Discrete Probe Budgeting**: Search termination is governed strictly by discrete search probe counters, guaranteeing 100% byte-for-byte reproducibility across runs without any dependence on the wall clock.
- **Ultra-compact & Zero-Dependency**: Pure JavaScript/TypeScript under 65 KB, winning tie-breakers by repository size.
