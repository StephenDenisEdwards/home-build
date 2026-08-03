# Bill of Materials — Lighting (standard **non-smart 240 V** installation)

Derived from `home-lighting-specification.md` (source of truth). This is the **conventional
electrical** option — **no automation, no Loxone, no bus, no smart dimming**. Ordinary
mechanical wall switches directly switch mains to standard 230/240 V luminaires, wired as
conventional loop-in radial lighting circuits.

> Compare with `loxone-bom.md` (smart central 24 V) and `loxone-bom-dali.md` (smart DALI).
> Those are automation designs; **this document is the traditional baseline** — what a jobbing
> electrician would install with no home-automation system at all.

## How the notation maps to conventional switching

The source-of-truth notation still defines the wiring, just interpreted as ordinary switches:

| Notation | Smart meaning | **Conventional meaning (this doc)** |
|---|---|---|
| `Sn( … )` | a switch position / input | a **physical wall switch plate** |
| `\|` (new gang) | independent zone | a **separate gang** (rocker) on the plate → its own circuit |
| `+` (same gang) | fittings dim together | fittings **wired in parallel on one switch** (on/off together) |
| `==` (mirror) | second input, software-linked | **two-way (staircase) switching** — same circuit from 2 places |
| three positions (`S1,S2,S3`) | three inputs | **two-way + intermediate** — same circuit from 3 places |
| `@T` (bedside) | bedside input | a **bedside switch** (still just a two-way switch) |

**Key differences from the smart designs**
- **No colour-temperature / tunable white.** A plain switch is on/off. Colour tuning is not
  possible without smart drivers — pick a fixed colour-temperature lamp per room instead.
- **No dimming** unless you fit a **dimmer switch** at that position (see options below).
- **No scenes, no remote/app control, no two-way *linking* in software** — every extra control
  point needs real traveller wiring between the switches.

## Design basis

- Each **gang** (independent group, separated by `|`) = one **switched lighting circuit**.
- Fittings joined by `+` are wired **in parallel on the same switch** (switch together).
- Each **switch position** = one **wall plate**; the number of `|` groups = number of **gangs**
  (rockers) on that plate.
- `==` mirror positions become **two-way** switching; a third position becomes **intermediate**
  (crossover) switching. `@T` = a bedside-mounted two-way switch.
- Every fitting is a **standard mains 230/240 V luminaire** with its own lamp/integral LED.

## Per-room counts

| Room | Notation | Fittings | Circuits (gangs) | Switch plates | Control type |
|------|----------|:---:|:---:|:---:|---|
| R1.01 | `S1(L1+L2+X1 \| X2), S2==S1, S3==S1` | 4 | 2 | 3 | 2-gang, **3-way** (two-way + intermediate) |
| R1.02 | `S1(X1)` | 1 | 1 | 1 | 1-gang one-way |
| R1.03 | `S1(X1)` | 1 | 1 | 1 | 1-gang one-way |
| R1.04 living | `S1(X2 \| X1 \| L3)` | 3 | 3 | 1 | 3-gang one-way |
| R1.04 kitchen | `S2(L1+L2 \| X3+L4)` | 4 | 2 | 1 | 2-gang one-way |
| R1.05 | `S1(X1)` | 1 | 1 | 1 | 1-gang one-way |
| R1.06 | `S1(L1+X1), S2 @T==S1` | 2 | 1 | 2 | 1-gang **two-way** (wall + bedside) |
| R1.07 | `S1(L1+L2 \| X1+X2+X3)` | 5 | 2 | 1 | 2-gang one-way |
| R1.08 | `S1(L1+X1), S2 @T==S1` | 2 | 1 | 2 | 1-gang **two-way** (wall + bedside) |
| R1.09 | `S1(X3+X4+L1 \| X1+X2), S2 @T==S1` | 5 | 2 | 2 | 2-gang **two-way** (wall + bedside) |
| R1.10 | `S1(L1+L2+X1)` | 3 | 1 | 1 | 1-gang one-way |
| R1.11 | `S1(X1), S2==S1` | 1 | 1 | 2 | 1-gang **two-way** |
| **Total** | | **32** | **18** | **18** | |

## Switch-mechanism schedule

Counting the individual switch mechanisms (rockers) by Czech wiring class (*řazení*):

| Type (řazení) | Where | Qty |
|---|---|:---:|
| **One-way, single-pole** (ř. 1) | R1.02, R1.03, R1.04 living ×3, R1.04 kitchen ×2, R1.05, R1.07 ×2, R1.10 | **11** |
| **Two-way / staircase** (ř. 6, *střídavý*) | R1.01 ×4, R1.06 ×2, R1.08 ×2, R1.09 ×4, R1.11 ×2 | **14** |
| **Intermediate / crossover** (ř. 7, *křížový*) | R1.01 ×2 | **2** |
| **Total mechanisms** | | **27** |

Mounted in **18 wall plates** (some 2- or 3-gang): 12× 1-gang, 4× 2-gang, 1× 3-gang, plus the
R1.01 group (2 end plates 2-gang + 1 middle 2-gang). One flush back-box per plate.

## Bill of materials

### Switching & protection
| Qty | Part | Notes |
|:---:|------|-------|
| 11 | **One-way switch mechanism** (ř. 1) | Standard single-pole, e.g. ABB Classic / Schneider Asfora. |
| 14 | **Two-way switch mechanism** (ř. 6) | For every `==` mirror and `@T` bedside position. |
| 2 | **Intermediate switch mechanism** (ř. 7) | R1.01 only (3 control points on the 2 circuits). |
| 18 | **Wall plates / frames** | Sized per position: 12× 1-gang, 4× 2-gang, 1× 3-gang, + R1.01 set. |
| 18 | **Flush back-boxes** | One per plate. |
| 2 | **Lighting MCB, 10 A type B** | Split the 32 fittings across two lighting circuits. |
| 1 | **RCD 30 mA** (shared) | Additional/fault protection for the lighting circuits (per ČSN). |
| — | **Consumer-unit space / DIN rail** | For the lighting MCBs (part of the main board). |

### Luminaires
| Qty | Part | Notes |
|:---:|------|-------|
| 32 | **Standard 230/240 V luminaires** | Fixed colour temperature; integral LED or lamp holder. **No tunable white.** |

### Wiring (conventional loop-in)
| Item | Cable | Use |
|---|---|---|
| Circuit / drops | **CYKY-J 3×1.5 mm²** (L, N, PE) | Radial loop-in feeds and single switch drops. |
| Two-way legs | **CYKY-J 5×1.5** (or 3-core-and-earth) | Traveller/strapper cores between two-way & intermediate switches. |

## Optional — add dimming (still non-smart)

Dimming is possible **without** any automation by fitting a **dimmer switch** at the relevant
position, but with caveats:

- Replace the one-way switch with a **trailing-edge LED-compatible rotary/push dimmer**
  (~400–1,500 Kč each). The **luminaire/lamp must be marked dimmable.**
- **Two-way dimming** needs a matching dimmer + retractive (momentary) partner switch, and not all
  ranges support it — check the specific product.
- No colour-temperature control is possible this way — brightness only.
- Choose the positions you actually want to dim (e.g. living X-circuits, bedrooms) rather than
  dimming everywhere, to keep cost sensible.

## Cabling model — rooms to consumer unit

Nothing is centralised in a cabinet here — each room's lighting is a **local loop-in circuit**
fed from a lighting MCB at the consumer unit. Switches sit **in-line in the room**, not on a bus.

```mermaid
flowchart LR
    subgraph CU["Consumer unit"]
        MCB1["Lighting MCB 1<br/>10 A type B"]
        MCB2["Lighting MCB 2<br/>10 A type B"]
        RCD["RCD 30 mA"]
    end

    RCD --> MCB1
    RCD --> MCB2

    MCB1 --> C1["Lighting circuit 1<br/>(≈ half the rooms)"]
    MCB2 --> C2["Lighting circuit 2<br/>(≈ half the rooms)"]

    C1 --> SW1["Wall switches (in-room)"] --> L1["Luminaires"]
    C2 --> SW2["Wall switches (in-room)"] --> L2["Luminaires"]

    classDef cu fill:#0b6,stroke:#043,color:#fff
    classDef load fill:#f90,stroke:#630,color:#000
    class MCB1,MCB2,RCD cu
    class C1,C2,SW1,SW2,L1,L2 load
```

Mains at 230 V means **no run-length / volt-drop limit** for these small loads, and there is **no
controller, bus, PSU or driver** anywhere — the switch *is* the control.

## Indicative cost (Czech Republic)

Rough budget for the **switching & protection hardware only** — **excludes cabling and
luminaires** (to match the sibling BOMs). Indicative, **incl. 21 % VAT**, CZ retail 2024–2025.

| Qty | Item | Unit (Kč) | Line (Kč) |
|:---:|------|---:|---:|
| 11 | One-way switch (ř. 1) | ~90 | ~990 |
| 14 | Two-way switch (ř. 6) | ~150 | ~2,100 |
| 2 | Intermediate switch (ř. 7) | ~200 | ~400 |
| 18 | Frames + back-boxes (avg) | ~90 | ~1,620 |
| 2 | Lighting MCB 10 A type B | ~90 | ~180 |
| 1 | RCD 30 mA (lighting share) | ~700 | ~700 |
| **—** | **Switching + protection subtotal** | | **~6,000** |

**Ball-park total (incl. VAT): ~6,000 Kč (≈ €240)** for the switching/protection hardware.

**For reference (excluded above):**
- **Cable:** CYKY-J 3×1.5 ≈ **18–28 Kč/m**; CYKY-J 5×1.5 for two-way legs ≈ **35–45 Kč/m**.
  A whole-house lighting cabling estimate is ~**300–500 m** → roughly **7,000–12,000 Kč**.
- **Optional dimmers:** ~**400–1,500 Kč** each, only at chosen positions.
- **Luminaires:** excluded (ordinary 230 V fittings, priced with your fixture selection).
- Labour and the main consumer unit are excluded. EUR at ~25 Kč/€ for reference only.

**Cost context vs the smart designs (hardware only, excl. cable & luminaires):**

| Design | Doc | Control/switch hardware (incl. VAT) |
|---|---|---|
| **Standard 240 V (this doc)** | `standard-240v-bom.md` | **~6,000 Kč** |
| Smart central 24 V | `loxone-bom.md` | ~97,000–109,000 Kč (incl. PSUs/cabinet) |
| Smart DALI | `loxone-bom-dali.md` | ~127,000–169,000 Kč (incl. drivers/cabinet) |

The conventional install is **dramatically cheaper** — but buys **none** of the dimming, colour
tuning, scenes, or app/automation control the Loxone designs provide. It is the right baseline if
smart control is not wanted, or to quantify exactly what the automation premium is.

## Notes & assumptions

1. **Circuit count is indicative.** Two 10 A lighting circuits comfortably cover 32 modest LED
   fittings; final split follows the actual layout and ČSN 33 2000 requirements.
2. **Two-way = real wiring.** Every `==`/`@T` control point needs traveller cores physically run
   between the switches — there is no software linking here.
3. **Colour temperature is fixed per fixture.** Choose the lamp colour (e.g. 2700 K / 3000 K) at
   purchase; it cannot be changed later without smart drivers.
4. **Dimming is optional and local** — via dimmer switches on dimmable fittings only.
5. **Fittings and cable are excluded from the headline cost**, consistent with the sibling BOMs.
6. **Everything runs at mains 240 V**, so there is no volt-drop/run-length constraint and no
   central PSU, driver, controller or bus of any kind.
