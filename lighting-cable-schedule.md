# 24 V DC Luminaire Cable Schedule

Derived from `spec/home-lighting-specification.txt` (source of truth). Centralised Loxone design: every gang/zone is **one 24 V DC cable** home-run from the central cabinet; fittings joined by `+` in the spec share that cable and are **daisy-chained** (common + warm + cool). `|` in the spec starts a new independent cable.

**Cabinet location:** Cabinet (R1.05). **Total DC cables:** 19. **Total luminaires fed:** 40.

## Cable runs

| Cable | Room / area | Luminaires | Run (daisy-chain from cabinet) |
|-------|-------------|:----------:|--------------------------------|
| C01 | R1.01 Entrance hall and porch | 3 | Cabinet (R1.05) → R1.01.L1 → R1.01.L2 → R1.01.X1 |
| C02 | R1.01 Entrance hall and porch | 1 | Cabinet (R1.05) → R1.01.X2 |
| C03 | R1.02 Utility / Technical room | 1 | Cabinet (R1.05) → R1.02.X1 |
| C04 | R1.03 Entrance-hall bathroom | 2 | Cabinet (R1.05) → R1.03.X1 → R1.03.L1 |
| C05 | R1.04 Main room — Living area | 1 | Cabinet (R1.05) → R1.04.X2 |
| C06 | R1.04 Main room — Living area | 1 | Cabinet (R1.05) → R1.04.X1 |
| C07 | R1.04 Main room — Living area | 1 | Cabinet (R1.05) → R1.04.L3 |
| C08 | R1.04 Main room — Living area | 5 | Cabinet (R1.05) → T1.01.X1 → T1.01.X2 → T1.01.X3 → T1.01.X4 → T1.01.X5 |
| C09 | R1.04 Main room — Kitchen area | 2 | Cabinet (R1.05) → R1.04.L1 → R1.04.L2 |
| C10 | R1.04 Main room — Kitchen area | 3 | Cabinet (R1.05) → R1.04.X3 → R1.04.X4 → R1.04.X5 |
| C11 | R1.05 Pantry | 1 | Cabinet (R1.05) → R1.05.X1 |
| C12 | R1.06 Steve's Bedroom | 2 | Cabinet (R1.05) → R1.06.L1 → R1.06.X1 |
| C13 | R1.07 Main Bathroom | 3 | Cabinet (R1.05) → R1.07.L1 → R1.07.L2 → R1.07.L3 |
| C14 | R1.07 Main Bathroom | 3 | Cabinet (R1.05) → R1.07.X1 → R1.07.X2 → R1.07.X3 |
| C15 | R1.08 Oliver's Bedroom | 2 | Cabinet (R1.05) → R1.08.L1 → R1.08.X1 |
| C16 | R1.09 Markéta's Bedroom | 3 | Cabinet (R1.05) → R1.09.X3 → R1.09.X4 → R1.09.L1 |
| C17 | R1.09 Markéta's Bedroom | 2 | Cabinet (R1.05) → R1.09.X1 → R1.09.X2 |
| C18 | R1.10 Wardrobe Room | 3 | Cabinet (R1.05) → R1.10.L1 → R1.10.L2 → R1.10.X1 |
| C19 | R1.11 Bedroom Hallway | 1 | Cabinet (R1.05) → R1.11.X1 |

## Runs (plain list)

- **C01** — Cabinet (R1.05) → R1.01.L1 → R1.01.L2 → R1.01.X1
- **C02** — Cabinet (R1.05) → R1.01.X2
- **C03** — Cabinet (R1.05) → R1.02.X1
- **C04** — Cabinet (R1.05) → R1.03.X1 → R1.03.L1
- **C05** — Cabinet (R1.05) → R1.04.X2
- **C06** — Cabinet (R1.05) → R1.04.X1
- **C07** — Cabinet (R1.05) → R1.04.L3
- **C08** — Cabinet (R1.05) → T1.01.X1 → T1.01.X2 → T1.01.X3 → T1.01.X4 → T1.01.X5
- **C09** — Cabinet (R1.05) → R1.04.L1 → R1.04.L2
- **C10** — Cabinet (R1.05) → R1.04.X3 → R1.04.X4 → R1.04.X5
- **C11** — Cabinet (R1.05) → R1.05.X1
- **C12** — Cabinet (R1.05) → R1.06.L1 → R1.06.X1
- **C13** — Cabinet (R1.05) → R1.07.L1 → R1.07.L2 → R1.07.L3
- **C14** — Cabinet (R1.05) → R1.07.X1 → R1.07.X2 → R1.07.X3
- **C15** — Cabinet (R1.05) → R1.08.L1 → R1.08.X1
- **C16** — Cabinet (R1.05) → R1.09.X3 → R1.09.X4 → R1.09.L1
- **C17** — Cabinet (R1.05) → R1.09.X1 → R1.09.X2
- **C18** — Cabinet (R1.05) → R1.10.L1 → R1.10.L2 → R1.10.X1
- **C19** — Cabinet (R1.05) → R1.11.X1

## Notes

- Each row is a single physical cable leaving the cabinet.
- Order of luminaires along a run is the spec order; the installer may re-sequence the daisy-chain to suit the shortest physical route (connectivity is unchanged).
- Cable type: low-voltage 24 V DC (common + warm-white + cool-white) to passive tunable-white LED loads. No mains at the fitting.
- Switches are **not** in this schedule: they sit on the Loxone Tree bus (daisy-chained), documented separately.
