# Lighting System Review & Recommendation

A comparison of the two Loxone lighting designs on file, and a recommendation for
**this house** — a new-build, single-storey, timber-frame home near Jevány, Czech Republic
(32 fittings / 18 zones / 12 rooms, tunable white throughout).

The two candidate designs:

- **Centralised 24 V tunable white** — `loxone-bom.md`
- **Decentralised DALI** — `loxone-bom-dali.md`

---

## Recommendation: Centralised 24 V tunable white

For this house, use the **centralised 24 V** design (`loxone-bom.md`). Keep the DALI design
(`loxone-bom-dali.md`) on file as the documented alternative.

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

### Practical caveats for the 24 V route

- It is **strip / module-based** — confirm LED-strip / COB-type luminaires are acceptable rather
  than integrated mains downlights.
- **Confirm real luminaire wattages.** The BOM sizes PSU/cable at a **20 W worst-case placeholder**.
  Once fixtures are chosen, finalise the PSU (~800 W) and re-check any zone/run near the 21 m cap.
- A couple of long / heavy zones may need **4 mm²** or a **zone split** — flagged in `loxone-bom.md`.

---

## Side-by-side summary

| | **Centralised 24 V** (recommended) | Decentralised DALI |
|---|---|---|
| Doc | `loxone-bom.md` | `loxone-bom-dali.md` |
| Out to each fitting | SELV **24 V DC only** (3-core) | **230 V mains + DALI** (5-core) |
| Dimmers / drivers | Central, DIN-rail in cabinet | One driver **at every fitting** |
| Fittings | Passive (no electronics) | Active (mains driver each) |
| Servicing | At the cabinet | Up in the ceiling, per fitting |
| Run-length limit | ~21 m (volt-drop) | None (bus ≤ 300 m) |
| Cabinet hardware | 9–10 dimmers + ~800 W PSU | 1 DALI Extension, no dimmers/PSU |
| Fitting choice | Strip / module based | Wide, standards-based |
| Best when | **Low voltage to fittings, timber frame, compact** | Long runs, off-the-shelf mains fittings |

---

## Bottom line

Go **central 24 V tunable white**. It is the cleanest fit for a timber-frame, single-storey house
where the priority is keeping only low voltage at the fittings. DALI remains a valid, fully
documented alternative if fitting choice or run length ever forces the issue.
