# Home Lighting Notation

A compact, text-based notation for describing how **switch positions** control
**lights** in each **room**. Use it to plan and document lighting circuits before wiring.

The design is held in **two linked files** in `spec\`:

| File | Says | Header link |
|------|------|-------------|
| `home-lighting-specification-raw-02.txt` | **Switching** — which switch drives which fitting (this notation) | `FITTINGS = …` |
| `home-lighting-fittings-specification.txt` | **Fittings** — which product each fitting is (brand, part number, control type); see §8 | `SPEC = …` |

Both files use the same fitting IDs (e.g. `R1.04.X3`), so they join on that ID.

### Terminology (electrician's model)

The notation follows the way an electrician thinks — **position → gang → way**:

- **Switch position (plate)** — the accessory at **one wall location**. Written `S1`,
  `S2` … Each position is a single faceplate that may carry one or more gangs.
- **Gang** — one operable switch on a plate. In the notation, gangs on a plate are
  separated by `|`; a plate with two gangs is a "2-gang" switch (two switches on one
  faceplate).
- **Way** — controlling the **same circuit from another position** (two-way /
  intermediate). Written with `==` (a second plate that mirrors the first).

## 1. Tokens

| Token | Meaning | Notes |
|-------|---------|-------|
| `R`   | Room | e.g. `R1`, or use the plan's room number `R1.04`. A letter suffix splits one plan room into zones, e.g. `R1.04` living area and `R1.04K` kitchen area of the same open-plan room |
| `T`   | Terrace / exterior area | An area that holds fixtures but usually no local plate, e.g. `T1.01` |
| `S`   | Switch position (plate) at one wall location | `S1`, `S2` …; may hold several gangs |
| `L`   | Light (any luminaire) | `L1`, `L2` … |
| `X`   | Ceiling light | A specific kind of `L`; use `X` when it matters |
| `W`   | Wall light | A specific kind of `L`, e.g. terrace indication lights `T1.01.W1` |

- **Areas** are rooms (`R…`) or other zones (`T…` terrace/exterior; extensible, e.g.
  `G` garage, `P` porch). Every fixture and plate belongs to exactly one area, and its
  number is **scoped to that area** (`T1.01.X1` is independent of `R1.04.X1`).

- **Numbering** is per room and starts at 1: `S1`, `L1`, `X1`.
- Write `X1`, not `XI` (the character is a **one**, not a letter I).
- `S` counts **positions/plates**, not gangs — a 2-gang plate is still one `S`.

## 2. Operators

| Symbol | Name | Meaning |
|--------|------|---------|
| `:`    | contains | Separates a room from the switch positions it contains: `R… : …` |
| `S<n>(…)` | drives | A switch position drives the fixtures inside its parentheses |
| `+`    | together | Fixtures switch as **one group** on the same gang (same on/off) |
| `\|`   | new gang | Splits a plate into **independent gangs**; each gang is its own switch |
| `==`   | mirrors (way) | A position does exactly what another does (**two-way / multi-way**) |
| `~`    | dimmed | The control is a dimmer, not a plain on/off |
| `°`    | tunable (CCT) | The fixture is **tunable white**; an optional `(low-high)` gives the colour-temperature range in kelvin (see §2.3) |
| `@`    | mounting height | Tags a switch position with its wall height (see §2.1) |
| `.`    | qualifies (area path) | Addresses a token in **another area**: `Area.Token`, e.g. `T1.01.X1` (see §2.2) |
| `,`    | list separator | Separates independent statements within a room |

### `+` vs `|` — the key distinction
- `S1(L1 + X1)` — **together**: one press switches **both** `L1` and `X1`.
- `S1(L1 | X1)` — **separately**: `S1` is a multi-gang plate; gang A controls `L1`,
  gang B controls `X1`, each **independently**. Read the pipe as the divider on the plate.

### 2.1 Switch-position mounting height (`@`)

Tag a switch position with its wall-mounting height using `@`, placed **immediately
after the position name** it describes — before any `==` mirror (e.g. `S2 @T == S1`).
Height codes:

| Code | Name | Typical height (finished floor to centre) |
|------|------|-------------------------------------------|
| `@N` | Normal height | ~1050–1200 mm — standard wall switch |
| `@T` | Side-table height | ~600–750 mm — bedside / beside a side table |

- **`@N` is the default** — a position with **no tag** is Normal height, so only tag the
  exceptions.
- Extensible: add further codes if needed (e.g. `@W` worktop), and confirm exact mm
  with the electrician before first fix.

### 2.2 Cross-area control — qualified references (`.`)

A switch position may drive fixtures that live in **another area** (e.g. an inside plate
controlling terrace lights). Address a foreign token with a **dotted area path**:

```
<AreaId>.<Token>      e.g.  T1.01.X1   R1.04.S1
```

Rules:

- **Local tokens stay unqualified.** Only tokens from a *different* area take a prefix,
  so a line stays terse and the foreign references stand out.
- **Fixtures are numbered in their owning area.** Terrace lights are `T1.01.X1`,
  `T1.01.X2` … — independent of any `X1` inside `R1.04`.
- **Canonical placement is on the controlling plate's line** (source-centric): the full
  behaviour of a physical plate lives on one line, in its own area. Foreign fixtures are
  just named, fully-qualified, inside that plate's parentheses. A `+`/`|` group may mix
  local and foreign fixtures freely.
- **`==` still mirrors the whole plate.** If the mirrored plate drives foreign fixtures,
  the partner drives them too — no extra syntax. (To mirror only one gang, use explicit
  gang numbering, `S3 == S1.4`; see §3.)
- **Declare non-room areas** with an inventory statement so their fixtures are documented
  and the fixture schedule/plan has a home for them (see §3, `Area : ( fixtures )`).

**Example — terrace lights driven from the living room, two-way:**

```
R1.04 : S1(X2 | X1 | L3 | T1.01.X1 + T1.01.X2), S3 == S1
T1.01 : (X1, X2)          # terrace, exterior; driven from R1.04.S1 (== S3)
```

`S1` becomes a 4-gang plate whose 4th gang switches the two terrace lights together;
`S3 == S1` mirrors the whole plate, so **both** `S1` and `S3` also control the terrace.
The `T1.01 : ( … )` line declares the terrace fixtures (inventory only — no local plate),
with a comment back-pointing to the controlling position.

### 2.3 Tunable-white fixtures (`°`)

Mark a **tunable-white** fixture (adjustable colour temperature / CCT) with a trailing
`°`, placed on the fixture **after** any dimmer `~`. Optionally record the CCT range in
kelvin as `(low-high)`:

```
X1°               # tunable ceiling light (range unspecified)
X1°(2700-6500)    # tunable ceiling light, warm 2700 K → cool 6500 K
X1~°(2700-6500)   # dimmable AND tunable white, 2700–6500 K
```

Rules:

- **`~` = brightness, `°` = colour.** They are independent — a fixture may be dimmed
  only (`~`), tunable only (`°`), or both (`~°`). Most tunable-white fixtures also dim,
  so `~°` is common.
- **Order is `ref ~ °`.** Write the dimmer mark first, then the tunable mark, then the
  optional range: `X1~°(2700-6500)`.
- **Range is optional but recommended.** `(low-high)` are colour temperatures in kelvin,
  warm first. Omit the parentheses if the range is not yet decided.
- Tunable white needs extra control channels/wiring (e.g. DALI DT8 or a multi-channel
  driver) — confirm with the electrician and note it in the cable schedule.

## 3. Grammar

```
# comment                                   # any line starting with # is ignored
FITTINGS = <file>                           # header: the linked fittings specification (§8)

R<n> : <statement> [, <statement> ...]     # a room, one or more statements
A<id> : ( fixtures )                        # an area inventory (fixtures it owns, no local plate)

statement :=
    S<n> [ @height ] ( fixtures )   # a switch position driving one or more fixtures
  | S<n> [ @height ] == ref         # a position that mirrors another (two-way)

fixtures :=
    fixture
  | fixture + fixture ...     # grouped together (one gang)
  | fixture | fixture ...     # independent gangs (separate)

fixture := ref [ ~ ] [ ° [ ( cctLow - cctHigh ) ] ]   # ~ = dimmed; ° = tunable white (optional kelvin range)

ref     := [ AreaId . ] Token         # Token = L<n> | X<n> | W<n> | S<n> ; AreaId prefix only when foreign
AreaId  := R<n>[<zone>] | T<n> | …     # room (optional zone letter, e.g. R1.04K), terrace/exterior, or other declared zone
height  := N | T               # N = normal (default, omit), T = side-table
```

Optional explicit gang numbering when a plate is large or must be unambiguous:

```
S1.1(X1)     # position S1, gang 1 drives the ceiling light
S1.2(L1)     # position S1, gang 2 drives light 1
```

## 4. Reading order (precedence)

1. Resolve fixtures inside `( )` first.
2. Within the parentheses, `+` groups; `|` separates gangs.
3. Resolve each `ref`: a leading **`AreaId.`** (e.g. `T1.01.`) points at a foreign area;
   an unqualified token is local to the current area.
4. `S<n>( … )` binds a switch position to those fixtures.
5. `==` links two positions as a two-way pair (a "way"), carrying any foreign fixtures too.

> **On the dot.** Area ids themselves contain a dot (`R1.04`, `T1.01`), and gang numbering
> also uses a dot (`S1.2`). Parse by pattern: a `ref` is `AreaId . Token`, where `AreaId`
> is `R`/`T`/… + its number and `Token` is the trailing `S`/`X`/`L` (optionally `.gang`).
> So `T1.01.X1` = area `T1.01`, fixture `X1`; `R1.04.S1.4` = area `R1.04`, position `S1`,
> gang `4`.

## 5. Worked examples

```
R1 : S1(X1 + L1), S2 == S1
```
*Room 1: switch position `S1` turns the ceiling light `X1` and light `L1` on together;
position `S2` is a two-way partner that does the same — so both fixtures can be
operated from two doorways.*

```
R2 : S1(X1 | L1)
```
*Room 2: a **2-gang** plate — gang A controls ceiling light `X1`, gang B controls
`L1`, independently.*

```
R3 : S1(X1~), S2(L1), S3 == S1
```
*Room 3: position `S1` **dims** the ceiling light `X1`; a separate position `S2`
controls `L1` on/off; `S3` mirrors `S1` for two-way dimming of the ceiling light.*

```
R4 : S1(X1 | X2 | L1), S2 == S1
```
*Room 4: a **3-gang** plate controlling two ceiling lights and one other light
independently, with a two-way partner `S2` that mirrors all three gangs.*

```
R1.04 : S1(X2 | X1 | L3 | T1.01.X1 + T1.01.X2), S3 == S1
T1.01 : (X1, X2)
```
*Living room `R1.04`: a **4-gang** plate `S1` — gangs 1–3 drive local lights, gang 4
drives the **terrace** lights `T1.01.X1` + `T1.01.X2` together; `S3 == S1` mirrors the
whole plate, so the terrace can be switched from either position (cross-area, two-way).
The `T1.01 : ( … )` line declares the terrace fixtures (inventory only, no local plate).*

## 6. Conventions & tips

- One `R<n> : …` line per room; keep statements comma-separated on that line,
  or break onto indented lines for readability.
- `S` is a **switch position (plate)**; `|` adds a **gang** (another switch on that
  plate); `==` adds a **way** (control from another position). Position → gang → way.
- Use `X` for ceiling lights, `W` for wall lights where it helps, and `L` for
  everything else (pendant, strip, reading light) so the ceiling grid is easy to scan.
- Prefer `+` / `|` over prose — they remove the "and/or" ambiguity.
- If a real plate mixes grouped and separate gangs, split into statements:
  `S1.1(X1 + X2)` (one gang runs two ceiling lights together) and
  `S1.2(L1)` (second gang runs a reading light).
- Map room numbers to the electrical drawing (`D.1.4.3.2.`) so the notation and
  the permit plan stay in sync: `R1.04` = open living/kitchen (zones `R1.04` living,
  `R1.04K` kitchen), etc.

## 7. Relation to industry convention

There is no standard *text* grammar for switch-to-light control in the electrical
industry; standards are **graphical**. This notation is a compact text encoding of the
same ideas an electrician draws on a plan, so it maps cleanly onto normal practice:

- **Symbol standards** — IEC 60617 / BS EN 60617 (Europe/international) and
  ANSI/IEEE 315 (North America) define the drawn symbols (a light is a circle/cross,
  a switch is `S`, two-way is an SPDT symbol). They cover symbols on a drawing, not a
  typed shorthand.
- **Switch-leg letters** — the closest industry habit: each switch is given a
  lowercase letter (`a`, `b`, `c`…) and every fixture it controls is tagged with the
  same letter. This is exactly what `Sn( … )` expresses in text.

Mapping to this notation:

| Concept | On drawings (industry) | Here |
|---------|------------------------|------|
| Which switch controls which lights | lowercase switch-leg letters (`a`, `b`, `c`) | `Sn( … )` |
| Fixtures grouped on one gang | same letter on each fixture | `+` |
| Separate switches on a plate (gangs) | `2G` / `3G`, adjacent switch symbols | `\|` |
| Control from another position (way) | `2W` (UK) / `3W` (US), SPDT symbol | `==` |
| Dimmer | `DIM` / dimmer symbol | `~` |
| Tunable white (CCT) | `CCT` / `TW` note, colour-temp schedule | `°` (`(low-high)` K) |
| Mounting height | dimension note / mounting schedule | `@N` / `@T` |
| Which product each light is | luminaire schedule (Type A, B, C…) | fittings specification (§8) |

**In practice:** hand this notation over **together with the floor plan**
(`D.1.4.3.2.`). Electricians expect the letters/symbols *on the drawing*; this document
then reads as the legend/schedule behind them. Terminology used here — **position →
gang → way** — matches standard trade language.

## 8. Fittings specification

The switching notation says **what** each fitting does. The fittings specification
(`spec\home-lighting-fittings-specification.txt`) says **which product** it is. It follows
the electrician's **luminaire schedule**: products are given a short **type code**
(`A`, `B`, `C`…), and each fitting is assigned a type. Changing a product then means
editing one line.

The file has three parts.

### 8.1 Header

```
SPEC = home-lighting-specification-raw-02.txt
```

`SPEC` names the switching specification whose fitting IDs this file assigns. The
switching file points back with `FITTINGS = …`, so each file names its partner.

### 8.2 Fitting types — one line per product

```
TYPE | Brand       | Part number      | Control   | Voltage | CCT (K)   | Description | Link | Image
A    | Loxone      |                  | TREE-RGBW | 24V DC  | 2700-6500 | LED Spot RGBW Tree (ceiling) | |
C    | Kama Lights | KL-SD-D73-18W-WH | CV24-TW   | 24V DC  | 2000-6000 | Surface Downlight Dual White D73 18W IP65 | https://www.kamaelektro.cz/en/downlights/surface-downlight-24v-dual-white-d73-18w-ip65/?variantId=56436 | images/KL-SD-D73-18W-WH.jpg
```

**Link** is the product page URL. **Image** is a product photo saved in
`spec/images/`, named after the part number, with the path given relative to the
spec file. Either can be left blank, and the description must not contain a `|`.

**Control** says how the fitting is driven. It also fixes the dimmer channels and
cabling the fitting needs:

| Code | Meaning | Channels |
|------|---------|:---:|
| `TREE-RGBW` | Loxone Tree device with its own address (e.g. LED Spot RGBW Tree) | own device |
| `CV24-TW` | Passive 24 V tunable white on a central dimmer | 2 |
| `CV24-RGBW` | Passive 24 V RGBW on a central dimmer | 4 |
| `CV24-DIM` | Passive 24 V single colour on a central dimmer | 1 |
| `DALI-DT8` | DALI tunable white | 1 address |
| `MAINS-DIM` | Ordinary 230 V dimmable fitting | — |
| `MAINS-ONOFF` | Ordinary 230 V on/off fitting | — |

### 8.3 Fitting assignments — fitting = type

```
R1.01.X1 = A          # one fitting
R1.07.*  = B          # room default: every fitting in R1.07 is type B…
R1.07.L3 = A          # …except this one
T1.01.X1 = ?          # not decided yet
```

Rules:

- **Always fully qualified.** Fitting IDs carry their area (`R1.01.X1`), because this file
  covers every area at once.
- **A specific line beats a room default.** `R1.07.L3 = A` overrides `R1.07.* = B`.
- **`?` means not decided.** Every fitting in the switching spec should appear here, even
  if only as `?`.
- **Keep it consistent with the switching spec.** A fitting marked `~°` (dimmed, tunable)
  needs a control type that can do that, e.g. `CV24-TW`, `CV24-RGBW` or `DALI-DT8`, not
  `MAINS-ONOFF`.
