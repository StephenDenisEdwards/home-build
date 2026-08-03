# Permit Drawing Reference — As Drawn

Factual reference of what the official electrical permit drawing shows:
**`D.1.4.3.2. — Schema zásuvek a osvětlení`** (LUCERN dřevostavby, 09/2025).

> **This is not the switching plan.** The **source of truth** for lighting and
> switching design is [`lighting-plan-01.md`](./lighting-plan-01.md), with the
> plain-English version in [`lighting-specification.md`](./lighting-specification.md).
> This document only records what the permit drawing physically depicts, for
> coordination and cross-checking.

## What the drawing shows (and doesn't)

The permit drawing marks the **positions** of light outlets (`✕`), switches
(lollipop symbol), sockets (fan symbol), smoke detectors and data points, but it
**does not draw the circuit wiring** — so it does not itself define which switch
controls which light. As drawn, the scheme also looks basic (broadly one ceiling
light per room). The intended switching (multi-gang, two-way, groupings, bedside
`@T` positions) is defined in the source-of-truth plan, and is **not yet reflected**
on this permit drawing. The permit drawing must be updated to match the agreed plan.

## Room key

Room numbers are from the permit drawing; names are from the source-of-truth plan.

| Room | Name (design plan) | Notes on the permit drawing |
|------|--------------------|-----------------------------|
| 1.01 | Entrance hall and porch | Main incoming supply (NV), board **R-EL**, smoke detector |
| 1.02 | Utility / Technical room | Heat pump **TČ**, heating board **R-VYT**, REK/P/S |
| 1.03 | Entrance-hall bathroom | Shower + WC |
| 1.04 | Main room (living / kitchen) | Roof light **SVĚTLÍK 900/1200**; hob + appliance "M" |
| 1.05 | Pantry | — |
| 1.06 | Steve's Bedroom | — |
| 1.07 | Main Bathroom | Bath + twin vanities |
| 1.08 | Oliver's Bedroom | — |
| 1.09 | Markéta's Bedroom | — |
| 1.10 | Wardrobe Room | — |
| 1.11 | Bedroom Hallway | Central corridor; smoke detector |

## Project / drawing metadata

- **Project:** Novostavba rodinného domu (new-build detached house), single storey.
- **Investor:** Bc. Markéta Edwards — plot 154/10 & 154/16, k.ú. Jevany.
- **Designer:** LUCERN dřevostavby s.r.o.; engineer Ing. Miloš Slavík (authorised);
  drawn by Ing. Václav Křepelák; project lead Ing. Josef Frydrýn.
- **Stage:** DSP + DPS · **Scale** 1:75 · **Date** 09/2025 · **Datum** ±0.000 = 397.402 m a.s.l. (Bpv).
- **Country / standard:** Czech Republic → **ČSN / IEC**.

## Legend (symbols on the drawing)

| Symbol (CZ) | Meaning |
|-------------|---------|
| VYPÍNAČ | switch |
| VÝVOD SVĚTLO (`✕`) | lighting outlet |
| KABEL PRO PŘÍMÉ NAPOJENÍ | cable for direct connection |
| R-EL | electrical distribution board |
| ZVÝŠENÁ OCHRANA POSPOJOVÁNÍM | supplementary equipotential bonding |
| ZÁSUVKA | socket outlet |
| POŽÁRNÍ HLÁSIČ | smoke / fire detector |
| TV/SAT/INTERNET | data / AV outlet |

## Coordination notes

- **Reconcile the permit drawing with the design plan.** The multi-gang, two-way and
  bedside (`@T`) switching in `lighting-plan-01.md` needs to be issued to the
  electrician so the drawing (or a revised issue) reflects it before first fix.
- **Bathrooms (1.03, 1.07):** the drawing shows one ceiling `✕` each; the design plan
  for 1.07 now specifies five fixtures on a two-gang switch (mirror lights split from
  three ceiling lights) — confirm the extra fittings with the electrician.
- **1.04 living/kitchen:** decide dimming / DALI here (per
  `House_Electrical_and_Automation_Design.md`); as drawn it is plain switched zones.
- **Non-lighting items on the drawing** (reference, not switched): sockets throughout,
  TV/SAT/INTERNET outlets, smoke detectors in 1.01 and 1.11, boards R-EL (1.01) and
  R-VYT (1.02), heat pump TČ.
