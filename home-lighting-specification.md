# Lighting Plan 01

**Derived view** of the lighting and switching intent, one row per switch plate.
The **source of truth** is [`home-lighting-specification-raw.txt`](./home-lighting-specification-raw.txt);
keep this table in sync with it. Notation is defined in
[`home-lighting-notation.md`](./home-lighting-notation.md);
the plain-English version is in [`lighting-specification.md`](./lighting-specification.md).

## Notation key

| Symbol | Meaning |
|--------|---------|
| `R… :` | room contains |
| `Sn(…)` | switch position (plate) drives the fixtures in parentheses |
| `+` | fixtures switched **together** on one gang |
| `\|` | new **gang** on the plate (another independent switch) |
| `==` | mirrors another position — a **way** (two-way / multi-way) |
| `~` | dimmed |
| `@N` / `@T` | switch height: **N**ormal (default) / side-**T**able |
| `Area.Token` | qualified reference to a fixture/plate in another **area** (e.g. `T1.01.X1`) |
| `T…` | terrace / exterior area |
| `X` / `L` | **X** = ceiling light · **L** = other light |

## Switching by room

| Room | Name | Switching |
|------|------|-----------|
| R1.01 | Entrance hall and porch | `S1(L1 + L2 + X1 \| X2), S2 == S1, S3 == S1` |
| R1.02 | Utility / Technical room | `S1(X1)` |
| R1.03 | Entrance-hall bathroom | `S1(X1)` |
| R1.04 | Main room — Living area | `S1(X2 \| X1 \| L3 \| T1.01.X1 + T1.01.X2 + T1.01.X3 + T1.01.X4 + T1.01.X5), S3 == S1` |
| R1.04 | Main room — Kitchen area | `S2(L1 + L2 \| X3 + X4)` |
| R1.05 | Pantry | `S1(X1)` |
| R1.06 | Steve's Bedroom | `S1(L1 + X1), S2 @T == S1` |
| R1.07 | Main Bathroom | `S1(L1 + L2 \| X1 + X2 + X3)` |
| R1.08 | Oliver's Bedroom | `S1(L1 + X1), S2 @T == S1` |
| R1.09 | Markéta's Bedroom | `S1(X3 + X4 + L1 \| X1 + X2), S2 @T == S1` |
| R1.10 | Wardrobe Room | `S1(L1 + L2 + X1)` |
| R1.11 | Bedroom Hallway | `S1(X1), S2 == S1` |
| T1.01 | Terrace (exterior) | `(X1, X2, X3, X4, X5)` — driven from `R1.04.S1` (`== S3`) |


## Textural version

See: home-lighting-specification-raw.txt

