# Cabinet layout

Two identical Eaton **BF-O-5/120-C** surface-mounted boards: 5 rows × 24 modules (120 in total),
131 mm internal depth, front cover with module cut-outs. Rows are numbered from the top.

Follows Loxone's [Distribution Board Essentials](https://www.loxone.com/enen/kb/distribution-board-essentials/):
room cables land on terminals, AC and DC are kept apart, and devices go top to bottom
(dimmers and relays, then Miniserver, then power supplies), with about 20 % left spare.

## Cabinet 1 — mains and 230 V switching

| Row | Contents | Modules |
|---|---|---:|
| 1 | Relay Extension 1 (9) + Relay Extension 2 (9) | 18 of 24 |
| 2 | Blind terminals (~12) | ~12 of 24 |
| 3–5 | Existing mains equipment, including the breakers for the blinds and the Loxone equipment | 72 |

All 230 V blind switching stays in this cabinet. The Relay Extensions are controlled from the
Miniserver in cabinet 2 over Loxone Link.

The 24 V light cables from the rooms **already land on terminals in this cabinet** (as installed).
Short internal wires run from these terminals to the dimmers in cabinet 2, so the two cabinets are
treated as one board. Keep this 24 V wiring in its own duct, away from the 230 V wiring.

## Cabinet 2 — Loxone and 24 V

| Row | Contents | Modules |
|---|---|---:|
| 1 | 11 × RGBW 24V Dimmer Tree | 22 of 24 |
| 2 | Miniserver | 9 of 24 |
| 3 | 4 × Mean Well HDR-150-24 | 24 of 24 |
| 4 | 5th HDR-150-24 (6) + 5 × C10 MCB, one per power supply, on a comb busbar (5) | 11 of 24 |
| 5 | PSU → dimmer terminals: 16 × +24 V + 16 × 0 V Phoenix PT 4 (~12) + Tree terminals (~3) | ~15 of 24 |

About 81 of 120 modules used. No light-circuit terminals here: the room cables land in cabinet 1. The only 230 V here is the feed to the power supplies; keep it in
the left-hand wiring channel and all 24 V wiring in the right-hand one.

## Links between the cabinets

| From | To | Cable | Purpose |
|---|---|---|---|
| Cabinet 1 Loxone breaker | Cabinet 2 power supplies | 230 V | Power for the 5 HDR-150-24 |
| Cabinet 2 Miniserver | Cabinet 1 Relay Extensions | Loxone Link (green/white pair) | Control. Terminate the last Relay Extension. |
| Cabinet 2 24 V | Cabinet 1 Relay Extensions | 24 V DC | Power for the Relay Extensions (or use the existing small Loxone supply, placed in cabinet 1) |
| Cabinet 1 light terminals | Cabinet 2 dimmer outputs | Flexible wire with ferrules, labelled both ends | 20 gangs × 3 wires to the 11 dimmers. Route through a protected passage (conduit or gland) between the cabinets. |

## Power supplies to dimmers

Wiring is in [psu-wiring-schematic.png](psu-wiring-schematic.png).

- Each power supply has its own C10 breaker and feeds only its own dimmers:
  PSU1 → D2, D1 · PSU2 → D5, D4 · PSU3 → D3, D8 · PSU4 → D6, D10 · PSU5 → D9, D7, D11.
- No 24 V fuses: each power supply limits its own output.
- +24 V: each power supply's group of terminals is jumpered; never bridge +24 V between power supplies.
- 0 V: all 16 terminals jumpered together, with one green-yellow link to PE (PELV).

## Blind relays

Each blind uses two relays: up and down.

| Relay Extension | Outputs | Blinds |
|---|---|---|
| 1 | Q1–Q14 | B1–B7 (B1 = R1.01 Blind 1) |
| 2 | Q1–Q6 | B8–B10 |
| 2 | Q7–Q14 | Spare |

The Miniserver's 8 relays are all spare.

## To check

- Can the existing Loxone breaker carry all 5 power supplies, including their switch-on surge?
- Terminal widths are estimates; the electrician decides the final terminal types.
