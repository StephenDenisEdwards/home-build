# BOM Cost Comparison — Lighting Design Options

Side-by-side cost comparison of the three lighting designs, all derived from the same
source of truth (`home-lighting-specification.md`): **32 fittings, 18 zones, 18 switch
positions, 12 rooms**.

| Design | Document | What it is |
|---|---|---|
| **Standard 240 V** | `standard-240v-bom.md` | Conventional, non-smart. Mechanical switches, mains luminaires. |
| **Smart 24 V** | `loxone-bom.md` | Loxone, central 24 V tunable white. **Recommended** (see `lighting-system-review.md`). |
| **Smart DALI** | `loxone-bom-dali.md` | Loxone, decentralised DALI DT8 tunable white. |

> All figures are **indicative, incl. 21 % VAT**, Czech retail 2024–2025, and **exclude
> luminaires**, commissioning/programming, and the main consumer unit. Cabling is a **planning
> estimate** dependent on real run lengths. GBP at ~29 Kč/£ for reference. **Get firm quotes
> before committing.**

---

## Headline comparison (excl. luminaires & commissioning)

| Cost category | Standard 240 V | Smart 24 V | Smart DALI |
|---|---:|---:|---:|
| Control / switch hardware | ~6,000 | ~88,000 – 94,000 | ~83,000 – 87,000 |
| Support hardware (PSU / cabinet / drivers / protection) | *(incl. above)* | ~9,000 – 15,000 | ~44,000 – 82,000¹ |
| Cabling — material | ~8,000 – 12,000 | ~20,000 | ~26,000 |
| Cabling — cable-only labour | ~10,000 – 20,000 | ~12,500 – 30,000 | ~13,000 – 30,000 |
| **Total (Kč, incl. VAT)** | **~24,000 – 38,000** | **~130,000 – 159,000** | **~166,000 – 225,000** |
| **Total (≈ £)** | **~£830 – 1,310** | **~£4,480 – 5,480** | **~£5,720 – 7,760** |
| **Per fitting (32)** | **~750 – 1,190 Kč** | **~4,050 – 4,970 Kč** | **~5,190 – 7,030 Kč** |

¹ DALI support hardware = **1 DALI Extension (~16,800) + 32 DT8 drivers (~41,600 – 76,800) +
cabinet** — the per-fitting drivers dominate the whole design's cost.

### Relative cost (Standard 240 V = 1×)

| Design | Approx. multiplier |
|---|---:|
| Standard 240 V | **1×** (baseline) |
| Smart 24 V | **~4 – 5×** |
| Smart DALI | **~5 – 7×** |

---

## What the extra money buys

| Capability | Standard 240 V | Smart 24 V | Smart DALI |
|---|:---:|:---:|:---:|
| On/off lighting | ✅ | ✅ | ✅ |
| Dimming | ⚠️ optional dimmer switches (brightness only) | ✅ every zone | ✅ every zone |
| Tunable white (colour temperature) | ❌ | ✅ | ✅ |
| Scenes / schedules / app & remote control | ❌ | ✅ | ✅ |
| Multi-way control | ⚠️ real traveller wiring | ✅ in software | ✅ in software |
| Only low voltage (SELV) at fittings | ❌ (mains) | ✅ 24 V DC only | ❌ (mains at every fitting) |
| Standards-based off-the-shelf mains fittings | ✅ | ❌ (24 V strip/module) | ✅ |
| No run-length limit | ✅ | ⚠️ ~21 m cap | ✅ |
| Central serviceability (cabinet) | ❌ | ✅ | ❌ (drivers in ceiling) |

---

## Reading the numbers

- **Standard 240 V** is **~4–7× cheaper** than either smart option, but delivers **none** of the
  dimming intelligence, colour tuning, scenes, or app/automation control. It is the right choice if
  smart control is genuinely not wanted, or as the baseline that quantifies the automation premium.
- **Smart 24 V** and **Smart DALI** cost **similar for the Loxone/control hardware**, but DALI's
  **32 mandatory per-fitting drivers** push its total **well above** the 24 V design. DALI is the
  most expensive route here.
- **Smart 24 V is the recommended design** for this timber-frame, single-storey house (see
  `lighting-system-review.md`): comparable capability to DALI, **lower total cost**, and **only
  SELV low voltage at the fittings** — the stated priority.

### Biggest cost drivers

- **Standard 240 V:** installation **labour** (cable pulling) outweighs the cheap switch hardware.
- **Smart 24 V:** the **18× Loxone Touch (~50,000 Kč)** and **9–10 dimmers (~22,000 Kč)** dominate.
- **Smart DALI:** the **32 DT8 drivers (~42,000 – 77,000 Kč)** dominate — one per fitting.

---

## Is this a fair comparison?

Broadly **yes** — but read the Standard 240 V figure with three caveats, because the raw
"~4–7× cheaper" can look *too* cheap:

1. **Luminaires are excluded from all three — but they are not equal.** A standard install uses
   cheap off-the-shelf mains fittings; the **24 V design needs strip + aluminium profile +
   diffuser**, which can cost **more** per point. So the *fully-installed* gap is **narrower** than
   the hardware-only ratio suggests (though still large).
2. **The standard fitting hides its driver.** An ordinary mains luminaire has its LED driver
   **built in** — buried in the *excluded* luminaire cost. The 24 V and DALI designs **count** their
   drivers (central dimmers / 32 DT8 drivers). Like-for-like, the standard is somewhat **flattered**.
3. **Standard has zero commissioning; the smart designs don't.** Loxone Config programming and
   setup are excluded from all totals, but only the smart designs actually incur it — a real extra
   cost the table doesn't show.

**What is genuinely fair and real:** the bulk of the gap is the **Loxone control hardware** —
18× Touch (~50,000 Kč) plus dimmers/drivers — against **27 mechanical switches (~3,500 Kč)**. That
~15× difference on control devices is real and unavoidable, so the standard build *is* dramatically
cheaper; the caveats only narrow the gap, they don't close it. Verified switch count: **11 one-way
+ 14 two-way + 2 intermediate = 27 mechanisms** (matches the spec's `==`/`@T` mirror positions).

**Bottom line on fairness:** treat the three totals as a **control-and-infrastructure hardware +
cabling** comparison (luminaires, consumer unit and commissioning excluded throughout). On that
consistent basis the numbers are roughly right; add luminaires and commissioning and the smart
premium shrinks a little but remains substantial.

---

## Important exclusions (all three)

- **Luminaires** — priced separately with your fixture selection. Note the 24 V design needs
  **24 V passive light engines** (strip / COB / modules), a narrower catalogue than off-the-shelf
  mains fittings (see `lighting-system-review.md` → *Fitting selection*).
- **Commissioning / programming** — Loxone Config work for the smart designs (none for standard).
- **Main consumer unit**, builder's work, and design fees.
- Cabling is a **length-based estimate** (~350 m power/mains + ~150 m Tree assumed for the smart
  designs); refine once routes are known. Timber-frame **first-fix during the build is cheapest**.

## Sources

Figures consolidated from the costing sections of:
- `standard-240v-bom.md` — *Indicative cost (Czech Republic)*
- `loxone-bom.md` — *Indicative Loxone cost* + *Cabling cost & installation labour*
- `loxone-bom-dali.md` — *Indicative Loxone cost* + *Cabling cost & installation labour*
