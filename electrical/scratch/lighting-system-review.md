# Lighting System Review & Recommendation

A comparison of the three lighting designs on file, and a recommendation for
**this house** — a new-build, single-storey, timber-frame home near Jevány, Czech Republic
(32 fittings / 18 zones / 12 rooms, tunable white throughout).

The three candidate designs:

- **Standard 240 V (non-smart)** — `standard-240v-bom.md`
- **Centralised 24 V tunable white** — `loxone-bom.md`
- **Decentralised DALI** — `loxone-bom-dali.md`

---

## Recommendation: Centralised 24 V tunable white

For this house, use the **centralised 24 V** design (`loxone-bom.md`). Keep the DALI design
(`loxone-bom-dali.md`) and the **standard non-smart 240 V** design (`standard-240v-bom.md`) on
file as documented alternatives — the standard build being the low-cost baseline if smart control
is not wanted.

### Why it wins for *this* build

- **Timber-frame voids.** No mains terminations, no driver heat, and no junction boxes buried in
  insulated stud/ceiling cavities. Only SELV 24 V DC leaves the cabinet — lower fire/heat risk in a
  timber structure.
- **Matches the stated priority.** The explicit goal is *only low power out to the fittings*. This
  design is the only one that delivers that natively and simply.
- **Serviceability.** Every dimmer and PSU is on a DIN rail in one cabinet. A failure is fixed at
  the board, never up a ladder in a ceiling void.
- **Passive fittings.** No electronics at the luminaire — essentially nothing to fail out in the
  house; long life and easy fit-off.
- **Single cable standard.** 3-core 2.5 mm² house-wide with the ~21 m run cap keeps procurement and
  first-fix simple.

### When DALI would beat it

Only if the house needed:

- a **very wide choice of standards-based off-the-shelf mains fittings**, or
- **long cable runs** that break the 21 m / volt-drop limit (i.e. a large building).

Neither applies to a compact single-storey house.

### When the standard 240 V (non-smart) build is right

Choose the conventional design (`standard-240v-bom.md`) if:

- **Smart control genuinely isn't wanted** — no dimming intelligence, tunable white, scenes, or
  app/automation, just ordinary on/off (or optional dimmer switches) is acceptable.
- **Budget is the deciding factor.** It is **~4–7× cheaper** than either smart option (see Cost
  below) — roughly **£830–1,310** vs **£4,480+**.
- **Off-the-shelf mains fittings** are wanted with the widest possible choice and no 24 V / driver
  constraints.

Its trade-off: **mains at every switch and fitting**, real traveller wiring for every two-way
point, **fixed colour temperature**, and none of the automation the Loxone designs provide. It is
the right **baseline** — and the number that quantifies exactly what the automation premium buys.

### Practical caveats for the 24 V route

- It is **strip / module-based** — confirm LED-strip / COB-type luminaires are acceptable rather
  than integrated mains downlights. **See "Fitting selection" below for the full implication.**
- **Confirm real luminaire wattages.** The BOM sizes PSU/cable at a **20 W worst-case placeholder**.
  Once fixtures are chosen, finalise the PSU (~800 W) and re-check any zone/run near the 21 m cap.
- A couple of long / heavy zones may need **4 mm²** or a **zone split** — flagged in `loxone-bom.md`.

### Fitting selection — the main lifestyle trade-off of central 24 V

Because the **dimmer lives in the cabinet** and only **dimmed 24 V DC** reaches each point, every
luminaire must be a **passive fitting**: just LEDs (+ maybe a small PCB), **no driver and no mains
electronics inside**. It must accept a 24 V DC tunable-white feed directly (common + warm + cool).

**What you CAN use (24 V constant-voltage light engines):**

- **LED strip / tape** — the classic 24 V product; tunable-white strip carries common + warm + cool.
  Ideal for coves, under-cabinet, perimeter, shelving, wardrobes.
- **COB strip** — continuous "chip-on-board" line of light, no visible dots; much better for
  exposed runs.
- **24 V LED modules / spots / linear light engines** — passive PCBs/modules made for 24 V CV
  systems, dropped into profiles or housings.
- **Aluminium profile + diffuser** — strip/COB set into an extruded channel with a frosted diffuser
  to hide the LEDs and spread the light.

**What you CANNOT use (without a change of approach):**

- **Integrated mains downlights / spots** — the usual 230 V fire-rated downlight with a **built-in
  driver**; expects mains, won't run on 24 V DC, can't be dimmed by the cabinet.
- **Retrofit GU10 / E27 mains lamps** — internal electronics, not compatible.
- **Any fitting with a driver / constant-current module built in** — the whole point of central
  24 V is that the driver is *removed* from the fitting.

**What this means for this spec.** The `X` (ceiling) and `L` (other) fixtures become:

- **Ceiling "downlight" look** → achieved with **24 V CV downlight modules** or COB in trims /
  profiles, *not* off-the-shelf mains downlights. These exist, but the **catalogue is narrower** and
  is more of an architectural/profile approach than "a box of ten downlights".
- **Cove / linear / indirect** → strip / COB is *ideal*; this is where 24 V shines.
- **Feature / decorative pendants** → often **not** natively 24 V passive; a specific pendant you
  love may only exist as a mains fitting.

**The decision being asked:** are you happy to design around **24 V strip / COB / module light
engines in profiles**, accepting a **narrower fitting catalogue**, instead of the huge range of
off-the-shelf mains downlights and decorative fittings? If **yes**, central 24 V is clean and ideal.
If there are **specific mains fittings you must have**, see the hybrid option below.

### Hybrid / exceptions (you don't have to choose 100 / 0)

A common real-world answer: **central 24 V for all architectural and general lighting** (coves,
ceilings, kitchen, bathrooms) plus a **handful of nominated mains points** for specific decorative
fixtures (e.g. a designer pendant) driven by a conventional dimmable mains driver or a small DALI
island. This reintroduces a little mains at *those specific points only*, and is documented in
`loxone-bom.md`. If most of the house is 24 V, this keeps the timber-frame benefits everywhere
except the few points that genuinely need a mains fitting.

---

## Side-by-side summary

| | Standard 240 V | **Centralised 24 V** (recommended) | Decentralised DALI |
|---|---|---|---|
| Doc | `standard-240v-bom.md` | `loxone-bom.md` | `loxone-bom-dali.md` |
| Smart control | ❌ none | ✅ full | ✅ full |
| Dimming | ⚠️ optional dimmer switches | ✅ every zone | ✅ every zone |
| Tunable white (CCT) | ❌ fixed per lamp | ✅ | ✅ |
| Scenes / app / schedules | ❌ | ✅ | ✅ |
| Out to each fitting | **230 V mains** | SELV **24 V DC only** (3-core) | **230 V mains + DALI** (5-core) |
| Dimmers / drivers | none (switch = control) | Central, DIN-rail in cabinet | One driver **at every fitting** |
| Fittings | Standard mains luminaires | Passive (no electronics) | Active (mains driver each) |
| Multi-way control | ⚠️ real traveller wiring | ✅ in software | ✅ in software |
| Servicing | In-room switches | At the cabinet | Up in the ceiling, per fitting |
| Run-length limit | None | ~21 m (volt-drop) | None (bus ≤ 300 m) |
| Central hardware | none | 9–10 dimmers + ~800 W PSU | 1 DALI Extension, no dimmers/PSU |
| Fitting choice | Wide, standards-based | Strip / module based | Wide, standards-based |
| Best when | **Budget / no smart wanted** | **Low voltage to fittings, timber frame, compact** | Long runs, off-the-shelf mains fittings |
| **Est. total cost** *(excl. luminaires)* | **~24,000 – 38,000 Kč (~£830 – 1,310)** | **~130,000 – 159,000 Kč (~£4,480 – 5,480)** | ~166,000 – 225,000 Kč (~£5,720 – 7,760) |

## Cost

Indicative totals (**incl. 21 % VAT**, excl. luminaires and commissioning; ~29 Kč/£). Full
breakdown and the standard non-smart 240 V baseline are in `bom-cost-comparison.md`.

| Design | Total (Kč) | ≈ £ | vs standard 240 V |
|---|---:|---:|:---:|
| Standard 240 V (`standard-240v-bom.md`) | ~24,000 – 38,000 | ~£830 – 1,310 | 1× (baseline) |
| **Centralised 24 V (recommended)** | **~130,000 – 159,000** | **~£4,480 – 5,480** | ~4 – 5× |
| Decentralised DALI (`loxone-bom-dali.md`) | ~166,000 – 225,000 | ~£5,720 – 7,760 | ~5 – 7× |

The two smart designs cost **similar for the Loxone/control hardware**, but DALI's **32 per-fitting
drivers** push its total higher. The recommended **24 V design is the cheaper smart option** while
still delivering full dimming, tunable white, scenes and app control — and keeps only SELV low
voltage at the fittings.

---

## Bottom line

Go **central 24 V tunable white** — the cleanest fit for a timber-frame, single-storey house where
the priority is keeping only low voltage at the fittings, and the **cheaper of the two smart
options**. **DALI** remains a valid alternative if fitting choice or run length ever forces the
issue. The **standard 240 V** build is the **budget baseline** — pick it only if smart dimming,
tunable white and automation are genuinely not wanted.
