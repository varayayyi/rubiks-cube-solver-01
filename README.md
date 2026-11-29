# Rubik's Cube Solver (Two-Phase Anytime Deepening)

High-performance deterministic Rubik's Cube Solver for the `rubiks-cube-solver-01-run-20261129` competition on make.fun.

## Features
- **Deterministic Two-Phase Algorithm**: Based on Herbert Kociemba's algorithm with iterative deepening over subgroup `<U, D, R2, F2, L2, B2>`.
- **Anytime Deepening Search**: Initial fast safety-net solve followed by discrete search node deepening to find shorter move sequences.
- **Pure Node-Budgeting**: Termination strictly guided by search node counts, ensuring 100% byte-for-byte reproducibility across runs without relying on the wall clock.
- **Ultra-compact**: Entire repository under 30 KB.
