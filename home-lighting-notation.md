# Home Lighting Notation

A compact, text-based notation for describing how **switch positions** control
**lights** in each **room**. Use it to plan and document lighting circuits before wiring.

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
| `R`   | Room | e.g. `R1`, or use the plan's room number `R1.04` |
| `S`   | Switch position (plate) at one wall location | `S1`, `S2` …; may hold several gangs |
| `L`   | Light (any luminaire) | `L1`, `L2` … |
| `X`   | Ceiling light | A specific kind of `L`; use `X` when it matters |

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
| `@`    | mounting height | Tags a switch position with its wall height (see §2.1) |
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

## 3. Grammar

```
R<n> : <statement> [, <statement> ...]

statement :=
    S<n> [ @height ] ( fixtures )   # a switch position driving one or more fixtures
  | S<n> [ @height ] == S<m>        # a position that mirrors another (two-way)

fixtures :=
    fixture
  | fixture + fixture ...     # grouped together
  | fixture | fixture ...     # independent gangs (separate)

fixture := L<n> | X<n>  [ ~ ]  # trailing ~ marks a dimmed fixture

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
3. `S<n>( … )` binds a switch position to those fixtures.
4. `==` links two positions as a two-way pair (a "way").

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

## 6. Conventions & tips

- One `R<n> : …` line per room; keep statements comma-separated on that line,
  or break onto indented lines for readability.
- `S` is a **switch position (plate)**; `|` adds a **gang** (another switch on that
  plate); `==` adds a **way** (control from another position). Position → gang → way.
- Use `X` for ceiling lights and `L` for everything else (wall, pendant, strip,
  reading light) so the ceiling grid is easy to scan.
- Prefer `+` / `|` over prose — they remove the "and/or" ambiguity.
- If a real plate mixes grouped and separate gangs, split into statements:
  `S1.1(X1 + X2)` (one gang runs two ceiling lights together) and
  `S1.2(L1)` (second gang runs a reading light).
- Map room numbers to the electrical drawing (`D.1.4.3.2.`) so the notation and
  the permit plan stay in sync: `R1.04` = open living/kitchen, etc.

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
| Mounting height | dimension note / mounting schedule | `@N` / `@T` |

**In practice:** hand this notation over **together with the floor plan**
(`D.1.4.3.2.`). Electricians expect the letters/symbols *on the drawing*; this document
then reads as the legend/schedule behind them. Terminology used here — **position →
gang → way** — matches standard trade language.
