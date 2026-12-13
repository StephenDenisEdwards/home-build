# Loxone Bill of Materials — Lighting (tunable white, centralised 24 V)

Derived from `spec/home-lighting-specification.txt` (source of truth). This documents a **Loxone**
implementation in which **every light is tunable white** (brightness **and** colour
temperature) and **all dimming is centralised**: the LED dimmers live in the central
cabinet next to the Miniserver, and only **low-voltage 24 V DC** runs out to each fitting.
The luminaires are **passive tunable-white LED modules/strips** — no mains and no control
electronics at the fitting. **No RGB / colour.**

## Design basis

- Each **gang** (independent group, separated by `|`) = one **tunable-white zone** =
  **two central dimmer channels** (warm-white + cool-white 24 V constant-voltage outputs).
- Fittings joined by `+` share a zone (wired in parallel on the same warm/cool pair, dim together).
- Each **switch position** (`S`, including `==` mirrors and `@T` bedside) = one **input device**.
- Every fitting (`L` and `X`) is a **passive tunable-white 24 V LED load**; **only
  low-voltage DC leaves the cabinet** — a **3-core** feed (common + warm + cool) to each fitting.

### Fitting selection (important)

Because dimming happens in the cabinet and only **24 V DC** reaches each point, every luminaire must
be a **passive 24 V constant-voltage** light engine — **no built-in driver or mains electronics**:

- **Use:** 24 V LED strip, **COB strip**, 24 V LED modules / linear engines, all in aluminium
  profiles with diffusers.
- **Cannot use:** integrated **mains** downlights, GU10/E27 retrofit lamps, or any fitting with a
  built-in driver — these need mains and won't run on 24 V DC.
- **Implication:** ceiling "downlights" are achieved with **24 V downlight modules / COB in trims**,
  not off-the-shelf mains downlights; the fitting catalogue is **narrower** but well suited to
  cove / linear / architectural lighting.

**Hybrid / exceptions.** If a few specific **mains** fixtures are essential (e.g. a designer
pendant), run the **general/architectural lighting on central 24 V** and drive those **nominated
points** with a conventional dimmable mains driver (or a small DALI island). This keeps the
timber-frame low-voltage benefits everywhere except the handful of points that need a mains fitting.

## Per-room counts

| Room | Notation | Fittings (24 V TW loads) | TW zones (gangs) | Dimmer channels (×2) | Switch positions |
|------|----------|:---:|:---:|:---:|:---:|
| R1.01 | `S1(L1+L2+X1 \| X2), S2==S1, S3==S1` | 4 | 2 | 4 | 3 |
| R1.02 | `S1(X1)` | 1 | 1 | 2 | 1 |
| R1.03 | `S1(X1+L1)` | 2 | 1 | 2 | 1 |
| R1.04 living | `S1(X2 \| X1 \| L3 \| T1.01.X1+X2+X3+X4+X5), S3==S1` | 8 | 4 | 8 | 2 |
| R1.04 kitchen | `S2(L1+L2 \| X3+X4+X5)` | 5 | 2 | 4 | 1 |
| R1.05 | `S1(X1)` | 1 | 1 | 2 | 1 |
| R1.06 | `S1(L1+X1), S2 @T==S1` | 2 | 1 | 2 | 2 |
| R1.07 | `S1(L1+L2+L3 \| X1+X2+X3)` | 6 | 2 | 4 | 1 |
| R1.08 | `S1(L1+X1), S2 @T==S1` | 2 | 1 | 2 | 2 |
| R1.09 | `S1(X3+X4+L1 \| X1+X2), S2 @T==S1` | 5 | 2 | 4 | 2 |
| R1.10 | `S1(L1+L2+X1)` | 3 | 1 | 2 | 1 |
| R1.11 | `S1(X1), S2==S1` | 1 | 1 | 2 | 2 |
| **Total** | | **40** | **19** | **38** | **19** |

## Bill of materials

### Core
| Qty | Part | Notes |
|:---:|------|-------|
| 1 | **Miniserver Gen 2** | Server/brain: 8 relay, 8 DI, 4 AI, 2 Tree branches. |
| 1 | **DIN-rail cabinet** | Houses Miniserver, dimmers and PSUs — all dimming is central. |

### Lighting outputs — 19 tunable-white zones / 38 channels / 40 fittings (all central)
| Qty | Part | Notes |
|:---:|------|-------|
| 10–11 | **RGBW 24 V Dimmer (Tree)** | 4 dimmed channels each, run in **tunable-white mode = 2 TW zones per unit**. 10 units = 40 channels = all 19 zones (**1 spare zone**); **11 recommended** for 3 spare zones. Cabinet-mounted, Tree-connected. |
| 2–3 | **24 V DC power supplies** | Sized to total connected LED wattage (see note 2). Feed the dimmers; only 24 V DC leaves the cabinet. |

**Why central dimmers:** every dimmer is in the cabinet. Each **tunable-white zone** uses
**two** dimmer channels — **warm-white** and **cool-white**. Brightness = combined level;
warmth = warm/cool ratio. The zone's output is a **dimmed 24 V DC feed** to its fitting(s),
which are passive (no driver, no mains, no bus at the fitting).

**Each zone costs 2 channels**, so 19 zones = 38 channels. An RGBW 24 V Dimmer's 4 channels
host **2 tunable-white zones**, hence 10 dimmers (11 for headroom).

### Switch inputs — 19 positions (Loxone Tree)
| Qty | Part | Notes |
|:---:|------|-------|
| 19 | **Loxone Touch (Tree)** | One per position. Press = toggle, hold = dim; long-hold / double-tap can shift colour temperature. Each Touch has 5 zones; max buttons at any position here is 3 (living room). |
| 1 | **Tree Extension** *(optional)* | Only if cable routing needs more than the Miniserver's 2 Tree branches. 11 dimmers + 19 Touch = 30 Tree devices, within 2×50, so this is topology-driven, not device-count-driven. |

Two-way (`==`) mirror positions and bedside (`@T`) positions are simply extra Touch
units mapped to the same zone in software — **no traveller/strapper wiring**.

## Summary

- **1 × Miniserver Gen 2**
- **10–11 × RGBW 24 V Dimmer (Tree)** — central tunable-white dimming, 19 zones / 38 channels
- **2–3 × 24 V DC PSU** — sized to LED load
- **19 × Loxone Touch (Tree)**
- **1 × DIN-rail cabinet** (all dimmers + PSUs central)
- *(optional)* 1 × Tree Extension for wiring topology

## Configuration diagram

```mermaid
graph TD
    MAINS["230 V mains<br/>(cabinet only)"] --> PSU["24 V DC PSUs"]
    PSU --> DIM["10–11 × RGBW 24 V Dimmer (Tree)<br/>38 channels · 19 TW zones · central"]
    MAINS --> MS["Miniserver Gen 2<br/>8 relay · 8 DI · 4 AI · 2 Tree"]

    %% Central dimmers are Tree devices, commanded by the Miniserver
    MS -->|Tree| DIM
    DIM -->|"dimmed 24 V DC<br/>3-core: common + warm + cool"| FIT["40 passive tunable-white fittings<br/>19 TW zones (gangs)"]

    %% Inputs via Tree
    MS -->|Tree Branch 1| T1["Loxone Touch × ~10"]
    MS -->|Tree Branch 2| T2["Loxone Touch × ~9"]
    T1 --> POS["19 switch positions<br/>press = toggle · hold = dim"]
    T2 --> POS

    POS -. controls in software .-> FIT

    classDef ctrl fill:#0b6,stroke:#043,color:#fff
    classDef ext fill:#08c,stroke:#025,color:#fff
    classDef load fill:#f90,stroke:#630,color:#000
    class MS ctrl
    class DIM,T1,T2,PSU ext
    class FIT,POS load
```

Everything except the fittings sits in the cabinet. **Mains is confined to the cabinet**
(feeding PSUs + Miniserver); only **dimmed 24 V DC** and the **Tree bus** leave it.

Room → zone distribution (TW zones / fittings / switch positions):

```mermaid
graph LR
    subgraph OUT["Central dimmers — 19 TW zones / 38 channels / 40 fittings"]
        direction TB
        R101["R1.01 Entrance/porch<br/>2 zone · 4 fit · 3 pos"]
        R102["R1.02 Utility<br/>1 zone · 1 fit · 1 pos"]
        R103["R1.03 Ent. bath<br/>1 zone · 2 fit · 1 pos"]
        R104L["R1.04 Living<br/>4 zone · 8 fit · 2 pos"]
        R104K["R1.04 Kitchen<br/>2 zone · 5 fit · 1 pos"]
        R105["R1.05 Pantry<br/>1 zone · 1 fit · 1 pos"]
        R106["R1.06 Steve bed<br/>1 zone · 2 fit · 2 pos"]
        R107["R1.07 Main bath<br/>2 zone · 6 fit · 1 pos"]
        R108["R1.08 Oliver bed<br/>1 zone · 2 fit · 2 pos"]
        R109["R1.09 Markéta bed<br/>2 zone · 5 fit · 2 pos"]
        R110["R1.10 Wardrobe<br/>1 zone · 3 fit · 1 pos"]
        R111["R1.11 Hallway<br/>1 zone · 1 fit · 2 pos"]
    end
```

## Full room / fitting / switch map

One diagram per room so each renders at a readable size. Legend: `([S])` = switch
position · `{{Ch}}` = tunable-white **zone** (= 2 dimmer channels: warm + cool) ·
`[fitting]` = luminaire · ↔ = two-way (`==`) mirror · @T = bedside height.

### R1.01 Entrance hall & porch
```mermaid
flowchart LR
    s1(["S1"]); s2(["S2 ↔"]); s3(["S3 ↔"])
    gA{{"Ch A"}}; gB{{"Ch B"}}
    s1 --> gA & gB
    s2 --> gA & gB
    s3 --> gA & gB
    gA --> L1 & L2 & X1
    gB --> X2
```

### R1.02 Utility / Technical
```mermaid
flowchart LR
    s1(["S1"]) --> gA{{"Ch A"}} --> X1
```

### R1.03 Entrance-hall bathroom
```mermaid
flowchart LR
    s1(["S1"]) --> gA{{"Ch A"}} --> X1 & L1
```

### R1.04 Living area
```mermaid
flowchart LR
    s1(["S1"]); s3(["S3 ↔"])
    s1 --> gA{{"Ch A"}} --> X2
    s1 --> gB{{"Ch B"}} --> X1
    s1 --> gC{{"Ch C"}} --> L3
    s1 --> gD{{"Ch D (terrace)"}} --> T1 & T2 & T3 & T4 & T5
    s3 --> gA & gB & gC & gD
```

### R1.04 Kitchen area
```mermaid
flowchart LR
    s2(["S2"])
    s2 --> gA{{"Ch A"}} --> L1 & L2
    s2 --> gB{{"Ch B"}} --> X3 & X4 & X5
```

### R1.05 Pantry
```mermaid
flowchart LR
    s1(["S1"]) --> gA{{"Ch A"}} --> X1
```

### R1.06 Steve's Bedroom
```mermaid
flowchart LR
    s1(["S1"]); s2(["S2 ↔ @T"])
    s1 --> gA{{"Ch A"}}; s2 --> gA
    gA --> L1 & X1
```

### R1.07 Main Bathroom
```mermaid
flowchart LR
    s1(["S1"])
    s1 --> gA{{"Ch A"}} --> L1 & L2 & L3
    s1 --> gB{{"Ch B"}} --> X1 & X2 & X3
```

### R1.08 Oliver's Bedroom
```mermaid
flowchart LR
    s1(["S1"]); s2(["S2 ↔ @T"])
    s1 --> gA{{"Ch A"}}; s2 --> gA
    gA --> L1 & X1
```

### R1.09 Markéta's Bedroom
```mermaid
flowchart LR
    s1(["S1"]); s2(["S2 ↔ @T"])
    s1 --> gA{{"Ch A"}}; s2 --> gA
    s1 --> gB{{"Ch B"}}; s2 --> gB
    gA --> X3 & X4 & L1
    gB --> X1 & X2
```

### R1.10 Wardrobe Room
```mermaid
flowchart LR
    s1(["S1"]) --> gA{{"Ch A"}}
    gA --> L1 & L2 & X1
```

### R1.11 Bedroom Hallway
```mermaid
flowchart LR
    s1(["S1"]); s2(["S2 ↔"])
    s1 --> gA{{"Ch A"}}; s2 --> gA
    gA --> X1
```

## Cabling model — rooms to cabinet

Everything except the light fittings lives in one **central cabinet** (Miniserver +
central dimmers + PSUs). **Mains never leaves the cabinet.** Two things run out to the
rooms: the **Tree** bus (switch data) and **dimmed 24 V DC** feeds (power to fittings).

**Cabling principle**
- **Inputs — Loxone Tree:** one **Tree cable** per room from the cabinet, daisy-chained
  to each Touch (switch position) in the room. Carries data + 24 V; **no switched lives**.
- **Outputs — low-voltage DC:** each tunable-white zone's dimmer output is a **dimmed 24 V DC**
  feed on a **3-core LV cable** (common +24 V, warm-white, cool-white). Fittings sharing a zone
  are paralleled on the same feed. **No mains and no bus at the fitting** — the fitting is a
  passive tunable-white LED load.
- Two-way (`==`) and bedside (`@T`) positions are just more Touch units on the room's
  Tree cable — **no traveller/strapper wiring** between switches.

```mermaid
flowchart LR
    subgraph CAB["Central cabinet"]
        MS["Miniserver Gen 2<br/>(server) · Tree branches"]
        DIM["10–11 × RGBW 24 V Dimmer (Tree)<br/>(central tunable-white dimmers)"]
        PS["24 V DC PSUs"]
        MS -. Tree .- DIM
        PS --- DIM
    end

    R101["R1.01 Entrance/porch"]
    R102["R1.02 Utility"]
    R103["R1.03 Ent. bath"]
    R104L["R1.04 Living"]
    R104K["R1.04 Kitchen"]
    R105["R1.05 Pantry"]
    R106["R1.06 Steve bed"]
    R107["R1.07 Main bath"]
    R108["R1.08 Oliver bed"]
    R109["R1.09 Markéta bed"]
    R110["R1.10 Wardrobe"]
    R111["R1.11 Hallway"]

    %% Tree cable (switch inputs) from Miniserver to each room
    MS -->|"Tree · 3 Touch"| R101
    MS -->|"Tree · 1 Touch"| R102
    MS -->|"Tree · 1 Touch"| R103
    MS -->|"Tree · 2 Touch"| R104L
    MS -->|"Tree · 1 Touch"| R104K
    MS -->|"Tree · 1 Touch"| R105
    MS -->|"Tree · 2 Touch"| R106
    MS -->|"Tree · 1 Touch"| R107
    MS -->|"Tree · 2 Touch"| R108
    MS -->|"Tree · 2 Touch"| R109
    MS -->|"Tree · 1 Touch"| R110
    MS -->|"Tree · 2 Touch"| R111

    %% Low-voltage 3-core tunable-white feeds (one per fitting) from central dimmers to each room
    DIM -->|"3-core TW ×4"| R101
    DIM -->|"3-core TW ×1"| R102
    DIM -->|"3-core TW ×2"| R103
    DIM -->|"3-core TW ×8"| R104L
    DIM -->|"3-core TW ×5"| R104K
    DIM -->|"3-core TW ×1"| R105
    DIM -->|"3-core TW ×2"| R106
    DIM -->|"3-core TW ×6"| R107
    DIM -->|"3-core TW ×2"| R108
    DIM -->|"3-core TW ×5"| R109
    DIM -->|"3-core TW ×3"| R110
    DIM -->|"3-core TW ×1"| R111

    classDef cab fill:#0b6,stroke:#043,color:#fff
    classDef room fill:#f90,stroke:#630,color:#000
    class MS,DIM,PS cab
    class R101,R102,R103,R104L,R104K,R105,R106,R107,R108,R109,R110,R111 room
```

Each room has **two cable types back to the cabinet**: a **Tree** cable to the Miniserver
(carrying that room's switch Touches) and one or more **3-core tunable-white 24 V DC feeds**
from the central dimmers (one per fitting). Solid green nodes are inside the cabinet.

### Cable schedule (per room)

- **Tree cable** = 1 per room (daisy-chained to that room's Touch positions).
- **3-core TW feeds** = 1 per fitting (dimmed low-voltage: common + warm + cool).

| Room | Tree cables | Touch positions on that Tree | 3-core TW feeds | Fittings served |
|------|:---:|:---:|:---:|---|
| R1.01 | 1 | 3 (S1, S2↔, S3↔) | 4 | L1, L2, X1, X2 |
| R1.02 | 1 | 1 | 1 | X1 |
| R1.03 | 1 | 1 | 2 | X1, L1 |
| R1.04 living | 1 | 2 (S1, S3↔) | 8 | X1, X2, L3, T1.01.X1–X5 (terrace) |
| R1.04 kitchen | 1 | 1 | 5 | L1, L2, X3, X4, X5 |
| R1.05 | 1 | 1 | 1 | X1 |
| R1.06 | 1 | 2 (S1, S2↔@T) | 2 | L1, X1 |
| R1.07 | 1 | 1 | 6 | L1, L2, L3, X1, X2, X3 |
| R1.08 | 1 | 2 (S1, S2↔@T) | 2 | L1, X1 |
| R1.09 | 1 | 2 (S1, S2↔@T) | 5 | X1, X2, X3, X4, L1 |
| R1.10 | 1 | 1 | 3 | L1, L2, X1 |
| R1.11 | 1 | 2 (S1, S2↔) | 1 | X1 |
| **Total** | **12** | **19** | **40** | **40 fittings** |

**Cable types**
- **Loxone Tree cable** (Loxone Tree / CAT7-type) — cabinet → room, daisy-chained to each Touch.
- **3-core LV cable — 2.5 mm² house-wide standard** — common (+24 V), warm-white, cool-white;
  dimmer zone → fitting(s). A single 2.5 mm² spec covers **every** feed (see *Cable power ratings*):
  volt-drop ≤3 % to ~21 m even on the heaviest 60 W zone. Fittings on the same zone are paralleled on one feed.
- **No mains cable leaves the cabinet** for lighting; mains is only within the cabinet to the PSUs/Miniserver.
- **Tree bus limits:** 50 devices and 500 m per branch; 30 Tree devices (11 dimmers + 19 Touch)
  across 2 Miniserver Tree branches (add a **Tree Extension** only if routing needs more branches).

### Cable power ratings

At 24 V the per-feed currents stay modest, so **volt-drop (brightness evenness), not
ampacity, sets the conductor size**. Figures below are a **worst-case** sizing: **every one
of the 40 fittings = 20 W** (a large tunable-white downlight / short strip). Re-derate down
if actual luminaires are smaller.

**Load & current per zone (worst case = full output on the 3-core feed):**

| Metric | Value |
|---|---|
| **Terrace zone (T1.01.X1–X5, 5 fittings)** | **100 W → 4.17 A** *(single largest zone)* |
| Three-fitting zones (R1.01-A, R1.04-K X, R1.07-A, R1.07-B, R1.09-A, R1.10) | 60 W → 2.50 A |
| Two-fitting zones (incl. R1.03) | 40 W → 1.67 A |
| Single-fitting zones | 20 W → 0.83 A |
| **Whole-house lighting total** | **800 W → ~33.3 A @ 24 V** |

**Ampacity** — even the biggest feed is **4.17 A**, well below any LV cable rating (1.0 mm²
already handles ~10 A). Per-feed current-carrying capacity is **not** the limiting factor.
Also confirm each dimmer channel rating covers 4.17 A (100 W) — within typical Loxone limits.

**Volt-drop** — the real limit. Keep drop **≤ 3 %** (0.72 V) for even brightness; 5 % (1.2 V)
absolute max. Max run length per 3-core cross-section for the **interior worst-case 60 W / 2.5 A**
zone (lighter zones allow proportionally longer runs — e.g. a 20 W zone reaches ~3× these lengths):

| Conductor (each core) | Max length @ 3 % drop | Max length @ 5 % drop |
|---|:---:|:---:|
| 1.0 mm² | ~8 m | ~14 m |
| 1.5 mm² | ~12 m | ~21 m |
| **2.5 mm² (recommended standard)** | **~21 m** | ~34 m |

**Terrace zone is the binding case.** The 5-fitting terrace zone (100 W / 4.17 A) is the single
largest load, so on 2.5 mm² it reaches only **~12 m @ 3 %** (~19 m @ 5 %) — not the ~21 m of a
60 W zone. Route the terrace feed on the **shortest path** from the cabinet, or step it up to
**4 mm²** (~19 m @ 3 %) / split it into two zones if the run would exceed ~12 m.

**Recommendation — single cable standard**
- **Use 3-core 2.5 mm² for every LV feed, house-wide.** It covers **all interior** zones:
  ampacity is trivial (4.17 A max vs ~20 A+ rating) and volt-drop stays **≤3 % to ~21 m** on the
  heaviest 60 W interior zone (≤5 % to ~34 m). In this single-storey house fed from one central
  cabinet, the longest interior run is ~15–20 m, so 2.5 mm² keeps every interior zone under 3 %.
  Cores: common (+24 V), warm, cool.
- **Design rule: cap every LV feed at a ~21 m run length** (interior 60 W zone) and the **terrace
  zone at ~12 m** (or 4 mm² / split). Standardise on 2.5 mm² and treat these as the maximum
  permitted runs. Any location exceeding its limit is handled **by exception** — relocate it, step
  that run up to 4 mm², or split the zone. This keeps a single cable spec and easily-checked constraints.
- **One standard simplifies procurement and install** and gives headroom for future higher-wattage fittings.
- Each core must carry the **whole zone current** — at full warm *or* full cool the entire zone
  load sits on one channel core, and the common carries warm + cool combined.

**Cabinet-side DC distribution**
- PSU → dimmer and dimmer-rail wiring carries the **aggregate** current (**up to ~33.3 A** total).
  Size PSU busbar / rail tails for the grouped load — e.g. 4–6 mm² per PSU group; split the load
  across PSUs so no single tail carries the full 33.3 A.
- Total PSU capacity ≈ **800 W + ~25 % headroom ≈ 1,000 W** of 24 V supply, split across 2–3 PSUs
  (e.g. 3 × 350 W, grouped by area).

**Tree cable** carries data + a small 24 V device supply (each Touch draws only tens of mA), so
standard Loxone Tree / CAT-type cable is fine — no power-rating concern.

## Indicative Loxone cost (Czech Republic)

Rough budget for the **Loxone/control hardware only** — **excludes cabling and luminaires**.
Unit prices are **indicative, incl. 21 % VAT**, from Czech Loxone resellers (e.g. shop.loxone.com,
lcgroup.cz), 2024–2025 street prices. Treat as ±10–15 %; get a formal quote for final numbers.

| Qty | Part | Unit (Kč, incl. VAT) | Line (Kč) |
|:---:|------|---:|---:|
| 1 | Miniserver Gen 2 | ~17,000 | 17,000 |
| 10–11 | RGBW 24 V Dimmer (Tree) | ~2,389 | 23,900 – 26,300 |
| 19 | Loxone Touch (Tree) | ~2,760 | 52,440 |
| 1 | Tree Extension *(optional, topology-driven)* | ~3,297 | 0 – 3,297 |
| **—** | **Loxone subtotal** | | **~93,000 – 99,000** |

**Support hardware (needed, but not Loxone-branded — sized here for completeness):**

| Qty | Part | Unit (Kč, incl. VAT) | Line (Kč) |
|:---:|------|---:|---:|
| 2–3 | 24 V DC PSU (e.g. Mean Well NDR/​HDR-480-24, ~480 W ea) | ~2,900 | 5,800 – 8,700 |
| 1 | DIN-rail cabinet / enclosure + MCBs, terminals | ~3,000 – 6,000 | 3,000 – 6,000 |

**Ball-park totals (incl. VAT):**

- **Loxone components only:** **~93,000 – 99,000 Kč** (≈ **£3,210 – £3,410**).
- **Including PSUs + cabinet:** **~102,000 – 114,000 Kč** (≈ **£3,520 – £3,930**).

*Excluded by request:* all **cabling** (3-core 2.5 mm² runs) and **luminaires** (24 V strip/COB/
modules, profiles, diffusers). Labour, design/commissioning and the Loxone Config work are also
excluded. GBP figures at ~29 Kč/£ for reference only.

## Cabling cost & installation labour (estimate)

Rough estimate for the **cabling material** and the **cable-only installation labour** an
electrician might charge — i.e. **pulling, fixing and terminating the cable** (first fix), **not**
mounting/commissioning luminaires or the cabinet. Indicative, **incl. 21 % VAT**, CZ 2024–2025.

**Length assumptions** (adjust to the real layout — a compact single-storey house, central cabinet):

- **Power feed — 3-core 2.5 mm²:** each of the 19 zones is home-run from the cabinet (avg ~15 m)
  plus short hops to the extra fittings within a zone → **≈ 300–400 m** total. Use **~350 m**.
- **Tree cable** (switch bus): one daisy-chained run per room → **≈ 150 m** total.

| Item | Qty | Unit (Kč) | Line (Kč) |
|------|---:|---:|---:|
| CYKY-J 3×2.5 mm² power feed | ~350 m | ~30 /m | ~10,500 |
| Loxone Tree cable | ~150 m | ~52 /m | ~7,800 |
| Sundries (glands, boxes, sleeving, clips) | — | — | ~2,000 |
| **Cable material subtotal** | | | **~20,000** |

**Cable-only installation labour** (pull + fix + terminate, timber-frame service voids — **no
chasing**): ~500 m total at **~25–60 Kč/m** → **≈ 12,500 – 30,000 Kč** (midpoint **~20,000 Kč**).
Equivalently ~30–50 electrician-hours at 400–900 Kč/hr.

**Cabling ball-park (material + cable-only labour, incl. VAT): ≈ 32,000 – 50,000 Kč
(~£1,100 – £1,720).**

> These figures depend heavily on **actual run lengths** and site conditions — treat as a
> planning estimate and get a firm quote. Excludes luminaire install, cabinet build and
> commissioning. In timber-frame, first-fixing during the build (before insulation/boarding) is
> cheapest; retrofit chasing would add significantly.

## Notes & assumptions

1. **Every fitting is tunable white and dimming is centralised.** All dimmers are in the
   cabinet; only dimmed 24 V DC (3-core: common + warm + cool) reaches the fittings. Each fitting
   is a passive tunable-white LED load. `lighting-plan-01.md` remains implementation-agnostic.
2. **PSU sizing (worst case).** With all 40 fittings at 20 W, connected load = **800 W**;
   with ~25 % headroom, provide **~1,000 W** of 24 V supply. Split across 2–3 PSUs for load
   grouping / redundancy. Re-derate if real luminaires are smaller.
3. **Volt-drop on LV runs.** 24 V DC over long cable runs drops voltage; size conductors (and
   keep runs short) to keep brightness even. The integrator should calculate per-run cross-section.
4. **Tunable-white fittings only — no RGB.** Every luminaire must be a **2-channel tunable-white**
   (warm + cool) 24 V constant-voltage type. Each zone uses **2 dimmer channels**; RGB is
   explicitly excluded.
5. **Dimmer count.** 19 zones × 2 channels = **38 channels** ÷ 4 per RGBW 24 V Dimmer = **10 dimmers**
   (1 spare zone); **11 recommended** for 3 spare zones. Confirm the exact Loxone dimmer model/mode
   (tunable-white configuration) and channel count against the live catalogue at order time.
6. **Out of scope:** blinds, heating, sockets, sensors and other loads from the wider design
   brief. This BOM covers lighting only.
