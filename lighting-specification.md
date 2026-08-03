# Lighting Specification — Plan 01 (Prose)

Plain-English specification of the lighting and switching for each room, expanded
from the shorthand in [`lighting-plan-01.md`](./lighting-plan-01.md).
Notation reference: [`home-lighting-notation.md`](./home-lighting-notation.md).

Throughout: **X** = ceiling light, **L** = other light (wall / pendant / reading /
under-unit). A **switch position** (`S1`, `S2` …) is one faceplate at a wall location;
each **gang** is one switch on that plate; a **way** (`==`) is control of the same
circuit from another position. "Together" means fixtures share one gang (same on/off);
"two-way" means the same lights are operated from more than one position.
Switch heights: **normal** (~1050–1200 mm, the default) or **side-table** (~600–750 mm,
tagged `@T` in the shorthand — used for bedside switches).

---

## R1.01 — Entrance hall and porch
`S1(L1 + L2 + X1 | X2), S2 == S1, S3 == S1`

A **two-gang** switch controls this space. The **first gang** operates lights `L1`
and `L2` together with the ceiling light `X1` (three fixtures as one group — e.g. the
porch/entrance lights plus the hall ceiling). The **second gang** independently
operates ceiling light `X2`. Two further switches, `S2` and `S3`, **mirror** `S1`, so
both gangs can be operated from **three positions** (e.g. porch, front door and the
inner hall) — intermediate/multi-way switching. In total: two ceiling lights, two
other lights, controlled from three locations.

## R1.02 — Utility / Technical room
`S1(X1)`

A single switch operates one ceiling light `X1`. Keep this on a plain, dependable
circuit that stays usable while the technical cabinets are being worked on.

## R1.03 — Entrance-hall bathroom
`S1(X1)`

A single switch operates one ceiling light `X1`. No separate mirror or extract light
is specified here yet — add one if required.

## R1.04 — Main room (open living / kitchen)
Living area: `S1(X2 | X1 | L3)`
Kitchen area: `S2(L1 + L2 | X3 + L4)`

The open-plan room has **two switch plates**.

- **Living area** — a **three-gang** switch `S1`: gang 1 operates ceiling light `X2`,
  gang 2 operates ceiling light `X1`, and gang 3 operates light `L3`, **each
  independently**. This gives separate control of two ceiling zones plus a feature/
  accent light.
- **Kitchen area** — a **two-gang** switch `S2`: gang 1 operates lights `L1` and `L2`
  together (e.g. general/ambient), gang 2 operates ceiling light `X3` together with
  light `L4` (e.g. task/under-cabinet plus a downlight).

Across the room the three ceiling lights (`X1`, `X2`, `X3`) and four other lights are
each on a single control. This is the room where **dimming and scene control** (per the
design brief) would add the most value; the current shorthand is plain on/off zoning.

## R1.05 — Pantry
`S1(X1)`

A single switch operates one ceiling light `X1`. Simple on/off is appropriate here.

## R1.06 — Steve's Bedroom
`S1(L1 + X1), S2 @T == S1`

Light `L1` (e.g. a reading/bedside or wall light) and ceiling light `X1` are switched
**together**. A second switch `S2` **mirrors** the first, giving **two-way** control —
the door switch `S1` at **normal height** and the bedside switch `S2` at **side-table
height** (`@T`).

## R1.07 — Main Bathroom
`S1(L1 + L2 | X1 + X2 + X3)`

A **two-gang** switch. The **first gang** operates the two other lights `L1` and `L2`
together (e.g. mirror/vanity lights). The **second gang** independently operates the
three ceiling lights `X1`, `X2` and `X3` together. So the mirror lighting and the
ceiling lighting can be controlled separately from one plate. One switch position, no
two-way.

## R1.08 — Oliver's Bedroom
`S1(L1 + X1), S2 @T == S1`

Identical arrangement to Steve's bedroom: light `L1` and ceiling light `X1` switched
**together**, with a **two-way** partner `S2`. The door switch `S1` is at **normal
height** and the bedside switch `S2` at **side-table height** (`@T`).

## R1.09 — Markéta's Bedroom
`S1(X3 + X4 + L1 | X1 + X2), S2 @T == S1`

A **two-gang** switch. The **first gang** operates ceiling lights `X3` and `X4`
together with light `L1` (a three-fixture group — e.g. two ceiling lights plus a
bedside/feature light). The **second gang** independently operates ceiling lights
`X1` and `X2` together. A second switch `S2` **mirrors** both gangs, so the whole
arrangement is **two-way**: the door switch `S1` at **normal height** and the bedside
switch `S2` at **side-table height** (`@T`). In total: four ceiling lights and one
other light, split into two independently switched groups, controlled from two
positions.

## R1.10 — Wardrobe Room
`S1(L1 + L2 + X1)`

A single switch operates lights `L1` and `L2` together with ceiling light `X1` — all
three **together**, from one position.

## R1.11 — Bedroom Hallway
`S1(X1), S2 == S1`

One ceiling light `X1`, controlled **two-way** from switches `S1` and `S2` — one at
each end of the hallway.

---

## Summary table

| Room | Name | Ceiling (X) | Other (L) | Switch plates | Two-way / multi-way |
|------|------|:-----------:|:---------:|:-------------:|:-------------------:|
| R1.01 | Entrance hall & porch | 2 | 2 | 1 × 2-gang | Yes — 3 positions |
| R1.02 | Utility / Technical | 1 | 0 | 1 × 1-gang | No |
| R1.03 | Hall bathroom | 1 | 0 | 1 × 1-gang | No |
| R1.04 | Living area | 2 | 1 | 1 × 3-gang | No |
| R1.04 | Kitchen area | 1 | 3 | 1 × 2-gang | No |
| R1.05 | Pantry | 1 | 0 | 1 × 1-gang | No |
| R1.06 | Steve's Bedroom | 1 | 1 | 1 × 1-gang | Yes — 2 positions (bedside `@T`) |
| R1.07 | Main Bathroom | 3 | 2 | 1 × 2-gang | No |
| R1.08 | Oliver's Bedroom | 1 | 1 | 1 × 1-gang | Yes — 2 positions (bedside `@T`) |
| R1.09 | Markéta's Bedroom | 4 | 1 | 1 × 2-gang | Yes — 2 positions (bedside `@T`) |
| R1.10 | Wardrobe Room | 1 | 2 | 1 × 1-gang | No |
| R1.11 | Bedroom Hallway | 1 | 0 | 1 × 1-gang | Yes — 2 positions |

## Open items to confirm

1. **Dimming** — none of the rooms currently use the `~` dimmer marker. Decide where
   dimming is wanted (living, dining, bedrooms) and whether it is conventional
   trailing-edge or DALI, per `House_Electrical_and_Automation_Design.md`.
2. **Switch heights** — bedside switches are tagged `@T` (side-table height); all other
   switches default to `@N` (normal height). Confirm the exact mm for `@N` and `@T`, and
   agree the precise physical locations against the furniture/bed layout before first fix.

## Implementation options — conventional 230 V vs Loxone / KNX

This specification describes **intent**, not wiring, so it can be built either way. Use
it to obtain and compare quotes from a standard electrician **and** an automation
integrator.

| Notation | Conventional 230 V | Loxone / KNX |
|----------|--------------------|--------------|
| `Sn( … )` | multi-gang switch plate | momentary push-button / bus input to the server |
| `+` (together) | fixtures wired to the same gang | outputs grouped in software |
| `\|` (gang) | separate gang on the plate | separate button / mapped function |
| `==` (way) | 2-way / intermediate wiring (travellers) | extra input mapped to the same function (no travellers) |
| `~` (dimmed) | dimmer module in the plate | dimmer / DALI output driven by the server |
| `@N` / `@T` | mounting height | mounting height (same) |

Notes for the decision:

- **The spec does not pick a platform** — it is a valid brief for either route.
- **Wiring differs, so decide before first fix.** Conventional needs switch drops wired
  to the correct fixtures/gangs; Loxone/KNX needs push-buttons home-run (or bussed) back
  to the technical cabinet. Swapping later is expensive.
- **Two-way (`==`)** is markedly simpler/cheaper in automation (no traveller cables) —
  factor this into the comparison.
- **De-risk by installing conduit** to switch positions (per
  `House_Electrical_and_Automation_Design.md`) so the choice can be deferred or changed.
- Automation adds **scenes, presence, timers and blind integration** on top of the same
  base intent; the bedside `@T` positions are natural scene-button locations.
