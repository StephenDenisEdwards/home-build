# Loxone Bill of Materials — Lighting (tunable white, **DALI** variant)

Derived from `home-lighting-specification.md` (source of truth). This is the **DALI
alternative** to the centralised 24 V design in `loxone-bom.md`. Every light is still
**tunable white** (brightness **and** colour temperature), **no RGB** — but here the LED
drivers are **DALI DT8 drivers at each fitting**, and control travels over a **DALI bus**
instead of dimmed 24 V.

> Compare with `loxone-bom.md` (centralised 24 V). Switch inputs (Loxone Tree / Touch) are
> identical in both designs; only the **output side** (drivers, bus, cabling) differs.

## Key difference from the centralised 24 V design

| | Centralised 24 V (`loxone-bom.md`) | **DALI (this doc)** |
|---|---|---|
| Where dimming happens | Central dimmers in the cabinet | **DALI driver at each fitting** |
| To the fitting | Dimmed **24 V DC power** (3-core) | **Permanent mains + DALI data** (5-core) |
| Fitting | Passive LED module | **Active** — has its own driver |
| Control signal | None (power *is* the control) | **DALI digital bus** (2-wire) tells each driver |
| Tunable white | 2 dimmer channels (warm+cool) | **1 DALI DT8 address** (Tc type) per fitting |
| Cabinet hardware | Many dimmers + 24 V PSUs | **1 DALI Extension** (no lighting PSUs) |
| Run-length limit | ~21 m (24 V volt-drop) | Long runs fine (230 V); DALI bus ≤ 300 m |

### Trade-offs — the cost of the DALI approach

Honest disadvantages of this design versus the centralised 24 V build:

- **More cabling / more cores.** Every fitting needs a **5-core** drop (mains L/N/PE + 2× DALI)
  vs **3-core** in the 24 V design, and **mains must be distributed to every ceiling point** —
  more copper, more terminations.
- **230/240 V live at every fitting.** Each luminaire has a **mains-powered DALI driver in the
  ceiling/wall void**. In the 24 V design, **only SELV low-voltage DC** exists outside the cabinet.
- **Servicing is distributed.** A failed driver is **up in the ceiling per fitting**, not on a
  DIN rail in the cabinet — harder to access and replace.
- **Heat & junctions in ceiling voids.** Mains terminations and driver heat at every point,
  inside insulated timber-frame voids.
- **Isolation.** Working on a light means isolating a **mains circuit**, not just a 24 V feed.

The upside DALI buys for these costs: **standards-based fittings/drivers (wide choice), no
21 m run-length limit, and far less cabinet hardware** (one Extension, no dimmers/PSUs).

### Can DALI run at 24 V? (Is there an "all-24 V DALI" option?)

Yes — it exists, but it's niche. Most DALI drivers are **mains-input** (as documented here), but
there are also **24 V DC-input DALI dimmers / "DALI-to-PWM CV decoders"**. These take **24 V DC
power + the DALI control pair** and output dimmed 24 V (warm/cool) to a passive LED fitting. So an
"all-24 V DALI" build is possible, in two forms:

| Form | Where the DALI decoder sits | To the fitting | Reality |
|---|---|---|---|
| **Central 24 V DALI** | DIN-rail decoders **in the cabinet** | dimmed 24 V (3-core), SELV | Essentially the **central 24 V design** (`loxone-bom.md`) with DALI decoders instead of Loxone Tree dimmers |
| **Decentralised 24 V DALI** | small decoder **at each fitting** | 24 V power **+** DALI pair (≈4-core), SELV | Avoids mains at the fitting, but keeps a **device at every fitting** *and* the **24 V volt-drop / run-length limit returns** |

Why it's rarely the choice:

- **Central 24 V DALI** gives SELV-to-fittings + central serviceability — but the plain **central
  24 V design already delivers exactly that**, more simply, within Loxone. Adding DALI only earns
  its keep if you specifically want DALI addressing/diagnostics.
- **Decentralised 24 V DALI** is close to the **worst of both worlds**: a powered device at every
  fitting (like mains DALI) *and* the 24 V volt-drop/run-length limit (like the central design),
  with extra cores.

**Practical landscape:**

| Goal | Best fit |
|---|---|
| Only SELV / low-voltage to fittings | **Central 24 V** (`loxone-bom.md`) |
| DALI's distributed addressable bus | **Decentralised mains DALI** (this doc) |
| SELV **and** DALI, centrally | Central 24 V DALI — possible, ≈ the 24 V design with an extra DALI layer |
| SELV **and** DALI, at each fitting | Decentralised 24 V DALI — possible, but generally the weakest option |

**Bottom line:** for the stated priority — *only low voltage out to the fittings* — the **central
24 V design remains the cleaner answer**; DALI earns its keep mainly when it's **decentralised**.

## Design basis

- Each **fitting** (`L` or `X`) = one **DALI DT8 (Tc) driver** = **one DALI address**. A DT8
  Tc driver controls **both brightness and colour temperature** over a single address.
- Each **gang** (independent group, separated by `|`) = one **DALI group / software zone**;
  fittings joined by `+` share the zone and dim/tune together.
- Each **switch position** (`S`, including `==` mirrors and `@T` bedside) = one **input device**
  (Loxone Touch on Tree) — **unchanged** from the 24 V design.
- Fittings receive **permanent mains** (to power the driver) **plus the DALI pair** (control).

## Per-room counts

| Room | Notation | Fittings = DALI addresses | Zones / DALI groups (gangs) | Switch positions |
|------|----------|:---:|:---:|:---:|
| R1.01 | `S1(L1+L2+X1 \| X2), S2==S1, S3==S1` | 4 | 2 | 3 |
| R1.02 | `S1(X1)` | 1 | 1 | 1 |
| R1.03 | `S1(X1)` | 1 | 1 | 1 |
| R1.04 living | `S1(X2 \| X1 \| L3)` | 3 | 3 | 1 |
| R1.04 kitchen | `S2(L1+L2 \| X3+L4)` | 4 | 2 | 1 |
| R1.05 | `S1(X1)` | 1 | 1 | 1 |
| R1.06 | `S1(L1+X1), S2 @T==S1` | 2 | 1 | 2 |
| R1.07 | `S1(L1+L2 \| X1+X2+X3)` | 5 | 2 | 1 |
| R1.08 | `S1(L1+X1), S2 @T==S1` | 2 | 1 | 2 |
| R1.09 | `S1(X3+X4+L1 \| X1+X2), S2 @T==S1` | 5 | 2 | 2 |
| R1.10 | `S1(L1+L2+X1)` | 3 | 1 | 1 |
| R1.11 | `S1(X1), S2==S1` | 1 | 1 | 2 |
| **Total** | | **32 addresses** | **18 zones** | **18** |

## Bill of materials

### Core
| Qty | Part | Notes |
|:---:|------|-------|
| 1 | **Miniserver Gen 2** | Server/brain: 8 relay, 8 DI, 4 AI, 2 Tree branches. |
| 1 | **DIN-rail cabinet** | Houses Miniserver, DALI Extension and lighting MCBs. No 24 V lighting PSUs needed. |

### Lighting outputs — 32 fittings / 32 DALI addresses / 18 zones
| Qty | Part | Notes |
|:---:|------|-------|
| 1 | **DALI Extension** | 64 addresses / 16 hardware groups, integrated DALI bus PSU. 32 addresses used → one Extension covers the house. Connects to the Miniserver by **Loxone Link**. |
| 32 | **DALI DT8 tunable-white (Tc) LED drivers** | One per fitting (integral to the luminaire or external). DT8 “Tc” type = brightness **and** colour temperature on **one** address. |
| — | **Tunable-white luminaires** | Warm + cool LED type, driven by the DT8 driver. **No RGB.** |

**Why one DALI Extension is enough:** 32 addresses ≤ 64. The 18 zones exceed the 16 *hardware*
DALI groups, but Loxone addresses each driver individually and coordinates zones/scenes in
**software**, so the 16-group limit is not binding. A 2nd Extension is only needed above 64 fittings.

**No central dimmers or 24 V PSUs** for lighting — each DALI driver is mains-powered at the fitting.

### Switch inputs — 18 positions (Loxone Tree) — unchanged
| Qty | Part | Notes |
|:---:|------|-------|
| 18 | **Loxone Touch (Tree)** | One per position. Press = toggle, hold = dim; long-hold / double-tap shifts colour temperature. |
| 1 | **Tree Extension** *(optional)* | Only if cable routing needs more than the Miniserver's 2 Tree branches. 18 Touch (no dimmers on Tree in this design) fit easily on 2 branches. |

Two-way (`==`) and bedside (`@T`) positions are extra Touch units mapped to the same zone in
software — **no traveller/strapper wiring**.

## Summary

- **1 × Miniserver Gen 2**
- **1 × DALI Extension** (64 addresses; 32 used; 18 software zones)
- **32 × DALI DT8 tunable-white drivers** (one per fitting)
- **18 × Loxone Touch (Tree)**
- **1 × DIN-rail cabinet** + lighting MCB(s); **no 24 V lighting PSUs**
- *(optional)* 1 × Tree Extension for wiring topology

## Configuration diagram

```mermaid
graph TD
    MAINS["230 V mains<br/>lighting MCB(s)"] --> MS["Miniserver Gen 2<br/>8 relay · 8 DI · 4 AI · 2 Tree"]
    MAINS -->|permanent mains| DRV["32 DALI DT8 drivers<br/>(at each fitting)"]

    MS -->|Loxone Link| DE["DALI Extension<br/>64 addresses / 16 groups"]
    DE -->|"DALI 2-wire bus"| DRV
    DRV --> FIT["32 tunable-white fittings<br/>18 zones (gangs)"]

    %% Inputs via Tree (unchanged)
    MS -->|Tree Branch 1| T1["Loxone Touch × ~9"]
    MS -->|Tree Branch 2| T2["Loxone Touch × ~9"]
    T1 --> POS["18 switch positions<br/>press = toggle · hold = dim/CCT"]
    T2 --> POS

    POS -. controls in software .-> FIT

    classDef ctrl fill:#0b6,stroke:#043,color:#fff
    classDef ext fill:#08c,stroke:#025,color:#fff
    classDef load fill:#f90,stroke:#630,color:#000
    class MS ctrl
    class DE,T1,T2 ext
    class DRV,FIT,POS load
```

Unlike the 24 V design, **mains runs to every fitting** (to power the driver) and a **DALI
data pair** tells each driver its brightness + colour temperature.

## Cabling model — rooms to cabinet

The cabinet holds the Miniserver, DALI Extension and lighting MCBs. Out to the rooms run:
the **Tree** bus (switch data, unchanged), the **DALI** bus (control) and **permanent mains**
(to power the drivers). DALI + mains are usually combined in one **5-core** cable per fitting.

**Cabling principle**
- **Inputs — Loxone Tree:** one **Tree cable** per room, daisy-chained to each Touch. Unchanged.
- **Outputs — mains + DALI:** each fitting gets a **5-core cable** (L, N, PE + DALI D+ / D−).
  Mains is **permanent**; dimming/CCT is over the DALI pair. The 2 DALI cores daisy-chain
  fitting-to-fitting and return to the DALI Extension as **one bus**.
- Two-way (`==`) and bedside (`@T`) positions are extra Touch units on the room's Tree cable —
  **no traveller/strapper wiring**.

```mermaid
flowchart LR
    subgraph CAB["Central cabinet"]
        MS["Miniserver Gen 2<br/>(server) · Tree branches"]
        DE["DALI Extension<br/>(lighting controller)"]
        MCB["Lighting MCB(s)<br/>230 V"]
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

    %% Tree cable (switch inputs) — unchanged
    MS -->|"Tree · 3 Touch"| R101
    MS -->|"Tree · 1 Touch"| R102
    MS -->|"Tree · 1 Touch"| R103
    MS -->|"Tree · 1 Touch"| R104L
    MS -->|"Tree · 1 Touch"| R104K
    MS -->|"Tree · 1 Touch"| R105
    MS -->|"Tree · 2 Touch"| R106
    MS -->|"Tree · 1 Touch"| R107
    MS -->|"Tree · 2 Touch"| R108
    MS -->|"Tree · 2 Touch"| R109
    MS -->|"Tree · 1 Touch"| R110
    MS -->|"Tree · 2 Touch"| R111

    %% 5-core mains+DALI (one per fitting) from cabinet to each room
    DE -->|"5-core ×4"| R101
    DE -->|"5-core ×1"| R102
    DE -->|"5-core ×1"| R103
    DE -->|"5-core ×3"| R104L
    DE -->|"5-core ×4"| R104K
    DE -->|"5-core ×1"| R105
    DE -->|"5-core ×2"| R106
    DE -->|"5-core ×5"| R107
    DE -->|"5-core ×2"| R108
    DE -->|"5-core ×5"| R109
    DE -->|"5-core ×3"| R110
    DE -->|"5-core ×1"| R111

    classDef cab fill:#0b6,stroke:#043,color:#fff
    classDef room fill:#f90,stroke:#630,color:#000
    class MS,DE,MCB cab
    class R101,R102,R103,R104L,R104K,R105,R106,R107,R108,R109,R110,R111 room
```

Each room has a **Tree** cable to the Miniserver (switches) and one or more **5-core
mains+DALI** drops (one per fitting). The DALI cores of all drops form one daisy-chained bus.

### Cable schedule (per room)

- **Tree cable** = 1 per room (daisy-chained to that room's Touch positions).
- **5-core drops** = 1 per fitting (permanent mains L/N/PE + DALI D+/D−).

| Room | Tree cables | Touch positions | 5-core drops | Fittings served |
|------|:---:|:---:|:---:|---|
| R1.01 | 1 | 3 (S1, S2↔, S3↔) | 4 | L1, L2, X1, X2 |
| R1.02 | 1 | 1 | 1 | X1 |
| R1.03 | 1 | 1 | 1 | X1 |
| R1.04 living | 1 | 1 | 3 | X1, X2, L3 |
| R1.04 kitchen | 1 | 1 | 4 | L1, L2, X3, L4 |
| R1.05 | 1 | 1 | 1 | X1 |
| R1.06 | 1 | 2 (S1, S2↔@T) | 2 | L1, X1 |
| R1.07 | 1 | 1 | 5 | L1, L2, X1, X2, X3 |
| R1.08 | 1 | 2 (S1, S2↔@T) | 2 | L1, X1 |
| R1.09 | 1 | 2 (S1, S2↔@T) | 5 | X1, X2, X3, X4, L1 |
| R1.10 | 1 | 1 | 3 | L1, L2, X1 |
| R1.11 | 1 | 2 (S1, S2↔) | 1 | X1 |
| **Total** | **12** | **18** | **32** | **32 fittings** |

**Cable specification**
- **One cable type throughout: 5-core mains-rated**, e.g. **CYKY-J 5×1.5 mm²** (Czech) / NYM-J 5G1.5.
  Cores: **L, N, PE** (mains → driver) + **DA, DA** (DALI data pair).
- **DALI shares the mains cable.** The DALI pair is treated as **mains-voltage wiring** (basic
  insulation to mains), so it sits in the same multicore — no separate control cable, no segregation.
- **No screen / no twist required.** DALI needs only two ordinary cores ≥ **0.5 mm²** (use 1.5 mm²
  to match the mains cores). DALI is **polarity-free** — the two DA cores connect either way.
- **Free topology — line / tree / star, but NO ring** (never loop the DALI bus back on itself).
- **Daisy-chained, not home-run:** the 5-core loops **fitting-to-fitting**; mains taps at each
  driver and the two DA cores form **one continuous bus** through all 32 fittings to the Extension.
  (The per-fitting counts in the schedule are drop counts, not separate cabinet home-runs.)
- **Tree cable** (switch side) — Loxone Tree / CAT7-type, unchanged from the 24 V design.

### Wiring options — combined vs separate mains and DALI

The mains and DALI control do **not** have to share one cable. Two valid arrangements:

**Option A — combined 5-core (default in this doc).** One CYKY-J 5×1.5 mm² per fitting carries
L, N, PE **and** the DALI pair, daisy-chained fitting-to-fitting. Fewest cables, tidiest.

**Option B — separate mains + separate DALI pair.**
- **Mains:** a **radial / loop-in** lighting circuit (3-core L/N/PE) daisy-chained to each driver.
- **DALI:** an independent **2-core** control pair, daisy-chained through the fittings.
- Useful for **split responsibility** (electrician runs the mains loop-in; integrator adds the
  DALI pair) and independent routing.

**Important qualifications for Option B:**
- **It's a *radial*, not a "ring".** Lighting is wired as a radial/loop-in circuit — ring finals
  are a UK **socket** convention and are **not used in the Czech Republic**. A ring also buys
  nothing here (whole load ≈ 2.8 A). Do **not** wire lighting mains as a ring.
- **DALI is still never a ring** — free topology (line/tree/star), no loop-back, whichever option.
- **The separate DALI cable is still mains-rated wiring** (basic insulation, e.g. 2-core 1.5 mm²
  mains cable) — treat it as mains voltage, not SELV/data.
- **Option B is *more* total cable** than the combined 5-core; it does not reduce the "more
  cabling / 230 V at every fitting" trade-off noted above.

## Cable power ratings

Everything at the fitting is at **230 V mains**, so — unlike the 24 V design — **volt-drop is a
non-issue** for these tiny LED loads, and there is **no 21 m run-length limit**.

**Worst-case load** (all 32 fittings at 20 W = 640 W):

| Metric | Value |
|---|---|
| Total lighting load | **640 W → ~2.8 A @ 230 V** |
| Per 5-core drop (worst 60 W zone) | 60 W → **0.26 A @ 230 V** |

- **Mains circuit:** the whole lighting load is **~2.8 A**, so a **single 10 A (type C) lighting
  MCB** on **1.5 mm²** covers everything; split into **2 circuits** for resilience if preferred.
  Type C handles LED-driver inrush.
- **Cable:** standard **5G1.5 mm²** mains-rated cable is ample (ampacity and volt-drop both
  trivial at 230 V / 2.8 A). No up-sizing to 2.5 mm² is needed for lighting.
- **DALI bus:** ≤ 64 devices (32 used), ≤ 300 m total, ~250 mA bus current from the Extension's
  built-in PSU — one bus covers the house. Keep DALI cores within the mains-rated cable
  (DALI is treated as mains-voltage wiring — do **not** mix with SELV/data in the same core group).
- **Tree cable:** data + small 24 V device supply (each Touch ~tens of mA) — standard cable, no concern.

## Indicative Loxone cost (Czech Republic)

Rough budget for the **Loxone/control hardware only** — **excludes cabling and luminaires**.
Unit prices are **indicative, incl. 21 % VAT**, from Czech resellers (e.g. shop.loxone.com,
lcgroup.cz), 2024–2025 street prices. Treat as ±10–15 %; get a formal quote for final numbers.

| Qty | Part | Unit (Kč, incl. VAT) | Line (Kč) |
|:---:|------|---:|---:|
| 1 | Miniserver Gen 2 | ~17,000 | 17,000 |
| 1 | DALI Extension (64 devices) | ~16,800 | 16,800 |
| 18 | Loxone Touch (Tree) | ~2,760 | 49,680 |
| 1 | Tree Extension *(optional, topology-driven)* | ~3,297 | 0 – 3,297 |
| **—** | **Loxone subtotal** | | **~83,000 – 87,000** |

**DALI drivers (needed, but not Loxone-branded — one per fitting):**

| Qty | Part | Unit (Kč, incl. VAT) | Line (Kč) |
|:---:|------|---:|---:|
| 32 | DALI **DT8 tunable-white** driver (e.g. Tridonic LCA DT8, Osram OTi DALI TW) | ~1,300 – 2,400 | 41,600 – 76,800 |
| 1 | DIN-rail cabinet / enclosure + lighting MCB(s), terminals | ~2,500 – 5,000 | 2,500 – 5,000 |

**Ball-park totals (incl. VAT):**

- **Loxone components only:** **~83,000 – 87,000 Kč** (≈ **€3,300 – €3,500**).
- **Including 32 DALI drivers + cabinet:** **~127,000 – 169,000 Kč** (≈ **€5,100 – €6,750**).

**vs the 24 V design:** Loxone-only is *slightly cheaper* here (one DALI Extension replaces 9–10
dimmers + PSUs), **but the 32 per-fitting DALI DT8 drivers dominate the total** and push the
all-in figure **well above** the 24 V design (~97,000–109,000 Kč). The driver count — not the
Loxone hardware — is what makes DALI the more expensive route for this house.

*Excluded by request:* all **cabling** (5-core mains + DALI runs) and **luminaires**. Labour,
design/commissioning and Loxone Config work are also excluded. Driver unit price varies widely with
brand/output; confirm against chosen fittings. EUR figures at ~25 Kč/€ for reference only.

## Cabling cost & installation labour (estimate)

Rough estimate for the **cabling material** and the **cable-only installation labour** an
electrician might charge — i.e. **pulling, fixing and terminating the cable** (first fix), **not**
mounting/commissioning the drivers/luminaires or the cabinet. Indicative, **incl. 21 % VAT**,
CZ 2024–2025.

**Length assumptions** (adjust to the real layout — a compact single-storey house, central cabinet):

- **Mains + DALI — 5-core 1.5 mm²:** daisy-chained fitting-to-fitting through all 32 points, plus
  the runs back to the cabinet → **≈ 300–400 m** total. Use **~350 m**. (Daisy-chaining means
  slightly less than 32 separate home-runs, but the 5-core is bulkier and has more terminations.)
- **Tree cable** (switch bus): one daisy-chained run per room → **≈ 150 m** total.

| Item | Qty | Unit (Kč) | Line (Kč) |
|------|---:|---:|---:|
| CYKY-J 5×1.5 mm² mains + DALI | ~350 m | ~45 /m | ~15,750 |
| Loxone Tree cable | ~150 m | ~52 /m | ~7,800 |
| Sundries (glands, boxes, sleeving, clips) | — | — | ~2,500 |
| **Cable material subtotal** | | | **~26,000** |

**Cable-only installation labour** (pull + fix + terminate, timber-frame service voids — **no
chasing**): ~500 m total at **~25–60 Kč/m** → **≈ 12,500 – 30,000 Kč** (midpoint **~20,000 Kč**).
The 5-core has **more terminations** (mains L/N/PE + DALI pair, plus a **mains connection at every
driver**), so expect the **upper half** of that range. Equivalently ~35–55 electrician-hours at
400–900 Kč/hr.

**Cabling ball-park (material + cable-only labour, incl. VAT): ≈ 39,000 – 56,000 Kč
(~€1,550 – €2,250).**

> Costs more to cable than the 24 V design: the **5-core is dearer per metre** and there are
> **mains terminations at every fitting**. Figures depend heavily on **actual run lengths** —
> treat as a planning estimate and get a firm quote. Excludes driver/luminaire install, cabinet
> build and commissioning. First-fixing during the build (before insulation/boarding) is cheapest.

## Notes & assumptions

1. **Tunable white only — no RGB.** Every luminaire is a warm+cool tunable-white type driven by a
   **DALI DT8 (Tc)** driver — brightness + colour temperature on one address.
2. **DT8 vs two DT6 addresses.** DT8 “Tc” drivers give tunable white on **1 address** (32 total).
   If instead separate warm/cool DT6 channels are used, budget **2 addresses per fitting** (64
   total — fills one Extension exactly). DT8 is the cleaner, recommended route.
3. **Mains at every fitting.** Each driver is mains-powered in the ceiling/wall. This trades the
   24 V design's central serviceability for standards-based fittings and unrestricted run lengths.
4. **DALI is mains-voltage wiring.** Treat the DALI pair as 230 V-rated; keep it in the mains
   cable, not with SELV/data. Observe DALI polarity/topology rules (free topology, no ring).
5. **DALI Extension count.** 1 covers ≤ 64 addresses. This house = 32 (DT8) or 64 (dual DT6).
   Confirm the current Loxone DALI Extension address/group figures against the live catalogue.
6. **Out of scope:** blinds, heating, sockets, sensors and other loads. This BOM covers lighting only.
