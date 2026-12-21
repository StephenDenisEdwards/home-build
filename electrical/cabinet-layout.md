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

## Cabinet 2 — Loxone and 24 V

| Row | Contents | Modules |
|---|---|---:|
| 1 | 11 × RGBW 24V Dimmer Tree | 22 of 24 |
| 2 | Miniserver | 9 of 24 |
| 3 | 4 × Mean Well HDR-150-24 | 24 of 24 |
| 4 | 5th HDR-150-24 (6) + 11 fused 24 V terminals, one per dimmer (~5) + Tree terminals (~3) | ~14 of 24 |
| 5 | Light circuit terminals: 20 gangs × 3 wires on 3-level terminals (~8) | ~8 of 24 |

About 77 of 120 modules used. The only 230 V here is the feed to the power supplies; keep it in
the left-hand wiring channel and all 24 V wiring in the right-hand one.

## Links between the cabinets

| From | To | Cable | Purpose |
|---|---|---|---|
| Cabinet 1 Loxone breaker | Cabinet 2 power supplies | 230 V | Power for the 5 HDR-150-24 |
| Cabinet 2 Miniserver | Cabinet 1 Relay Extensions | Loxone Link (green/white pair) | Control. Terminate the last Relay Extension. |
| Cabinet 2 24 V | Cabinet 1 Relay Extensions | 24 V DC | Power for the Relay Extensions (or use the existing small Loxone supply, placed in cabinet 1) |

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
- PELV: connect the power supplies' 0 V to earth (PE), as Loxone recommends.
- Terminal widths are estimates; the electrician decides the final terminal types.
