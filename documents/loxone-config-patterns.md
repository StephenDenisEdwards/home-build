# Loxone config patterns — how to add rooms, switches, lights and blinds

Reference for editing `.Loxone` files in this repo. Derived from the master template
[`configs/home-lighting.003-relays.Loxone`](../configs/home-lighting.003-relays.Loxone)
(room R1.01, 2026-11-23).

> **Source of truth:** the configs in `configs\`. `spec/home-lighting-specification.txt` is
> outdated and must not be used to judge the configs.
>
> **Status:** structures below are read from the real file. Items marked *(inferred)* are
> patterns we observed, not documented by Loxone. See [loxone-documentation.md](loxone-documentation.md).

---

## 1. Room spec format (what to ask for)

Describe a new room like this and the config is built from it:

```yaml
R1.02 Utility / Technical room:
  switches:
    - S1 TouchTree "Door"                 # TouchTree | TouchPureTree
  lights:                                 # all lights are dimmable; tunable white 2700–6500K
    - X1 spot  "Ceiling"                  # spot  -> LED Spot (RGBW) Tree
    - L1 strip "Shelf"                    # strip -> RGBW 24V Dimmer Tree + TW strip
  lighting: all switches control all lights (one Lighting Controller)
  moods: On, Evening, Night, Off          # default set
  blinds:
    - B1 "Window" relays Q3/Q4  controlled-by: S1
```

### R1.01 as built (reference example)

```yaml
R1.01 Entrance hall and porch:
  switches:
    - S1 TouchPureTree(CO2) "Front Door Inside"   # -> Lighting Sel1 + Blind 1 Gesture
    - S2 TouchTree          "Front Door Outside"  # -> Lighting Sel2
    - S3 TouchTree          "Inner Door"          # -> Lighting Sel3
  lights:
    - X1 spot  -> Lighting AQ1
    - X2 spot  -> Lighting AQ2
    - L1 strip -> Lighting AQ3
    - L2 strip -> Lighting AQ4
  moods: On, Evening, Night, Off
  blinds:
    - B1 "R1.01 Blind 1" (Automatic Shading, sun on): OutputUp -> Relay Ext Q1, OutputDown -> Relay Ext Q2; S1 T5 -> Gesture
```

---

## 2. Conventions

| Item | Convention | Example |
|------|-----------|---------|
| Device title | `<Room>.<ID> <Product name> <Location>` | `R1.01.S2 Touch Tree Front Door Outside` |
| IDs | `S` switch, `X` spot, `L` LED strip/dimmer, `B` blind | `S1`, `X2`, `L1`, `B1` |
| Lighting controller | one per room, title `<Room> Lighting` | `R1.01 Lighting` |
| Blind block | Automatic Shading, `Desc="<Room> Blind <n>"` | `R1.01 Blind 1` |
| Lights | all dimmable, **tunable white 2700–6500 K**; colour hardware is used as TW only | `CapAI=31`, `DayMinTemp=2700`, `DayMaxTemp=6500` |
| Unpaired hardware | `Serial="00000000"` until paired in the app | X2, L2 |

### Room UUIDs (`Pr=`)

| Room | Place UUID |
|------|-----------|
| Not Assigned | `21513d69-00be-42ac-ffffc7947b4cf791` |
| R1.01 Entrance hall and porch | `951cbcf8-59b8-1a80-ffff000000000000` |
| R1.02 Utility / Technical room | `2621c54c-387c-7384-ffff000000000000` |
| R1.03 Entrance-hall bathroom | `095de17e-7dc4-79fc-ffff000000000000` |
| R1.04 Main room (Living & Kitchen) | `d3edebd6-d7b9-ac92-ffff000000000000` |
| R1.05 Pantry | `33c30b21-776c-b471-ffff000000000000` |
| R1.06 Steve's Bedroom | `a2dc6fe0-22dd-0b0f-ffff000000000000` |
| R1.07 Main Bathroom | `94396824-e38c-6e1f-ffff000000000000` |
| R1.08 Oliver's Bedroom | `a13b077e-8431-340b-ffff000000000000` |
| R1.09 Markéta's Bedroom | `9e5fafd8-ee77-6f74-ffff000000000000` |
| R1.10 Wardrobe Room | `2961a3b8-ced1-1e47-ffff000000000000` |
| R1.11 Bedroom Hallway | `1533b6d1-6ce0-2b7a-ffff000000000000` |
| T1.01 Terrace (exterior) | `ce64ec69-7bce-8e60-ffff000000000000` |

(lox-cli warns these room UUIDs lack the serial suffix — harmless, the app created them that way.)

### Category UUIDs (`Cr=`)

| Category | UUID |
|----------|------|
| Not Assigned | `21513d69-00be-42b4-ffffc7947b4cf791` |
| Lighting | `21513d69-00be-42b8-ffffc7947b4cf791` |
| Shading | `21513d69-00bf-42bc-ffffc7947b4cf791` |
| Security (Online status etc.) | `21513d69-00c0-42e4-ffffc7947b4cf791` |
| Controls | `21513d69-00c2-4318-ffffc7947b4cf791` |

### Relay allocation (Relay Extension, serial `0BDEB199`)

| Relay | Use |
|-------|-----|
| Q1 | R1.01 Blind 1 — Up |
| Q2 | R1.01 Blind 1 — Down |
| Q3–Q14 | free — allocate in **adjacent pairs** (up, down) per blind |

Miniserver Gen 2 on-board relays Q1–Q8 are also free.

---

## 3. File structure

```
ControlList
└─ C Document
   ├─ CategoryCaption → Category …          (Cr= targets)
   ├─ PlaceCaption    → Place …             (Pr= targets, rooms)
   ├─ … Miniserver (LoxLIVE): inputs, on-board relays Q1–Q8
   ├─ LoxTree "Tree" → LoxCaption "Tree Branch" → TreeDevice …   (switches, spots, dimmers)
   ├─ LoxCaption "Link" → LoxREL "Relay Extension" → Actor Q1–Q14
   └─ Program → Page "Page"                 (ALL logic goes here)
        ├─ InputRef  (one per switch T5)
        ├─ LightController2 (one per room)
        ├─ AutoJalousie (one per blind)
        └─ OutputRef (one per light / relay)
```

## 4. Building blocks

### UUIDs *(inferred)*

- Object: `xxxxxxxx-xxxx-xxxx-ffffc7947b4cf791` (`c7947b4cf791` = project/Miniserver suffix).
- Connector of a device sensor/actor: same first two groups as its parent, third group a
  nearby counter, fourth group `<idx 2-hex>ff`, then a 12-hex tail shared by the device's
  connectors — e.g. T5 `…-5699-ffff…` has connectors `…-5697-00ffe1b85fd56261` (AQ) and
  `…-5698-01ffe1b85fd56261` (Q).
- New UUIDs must be unique across the file. `NextObj` in `<ControlList>` is managed by the app.

### Wiring rule

A connector is wired by putting `<In Input="<source connector UUID>"/>` inside the
**destination** `<Co>` and adding `Nc="1"` to it. Direction is always output → input.

### Switch — Touch Tree (inside Tree Branch)

```xml
<C Type="TreeDevice" TId="TouchTree" U="…" Title="R1.01.S2 Touch Tree Front Door Outside"
   WF="16384" Serial="B065B77A" HwVersion="1" SubType="32771" TreeType="32771" PG="" AC="1">
  <IoData Pr="<room>"/>
  <C Type="Online" IName="S0" …/>                 <!-- Cr=Security -->
  <C Type="TreeSensor" IName="I1".."I5" …/>       <!-- individual buttons -->
  <C Type="TreeAsensor" IName="AI1" Title="Temperature" …/>
  <C Type="TreeAsensor" IName="AI2" Title="Humidity" …/>
  <C Type="TreeAsensor" IName="AI3" Title="T5" Cl="238,238,238" WF="16400" Analog="true"
     SourceValHigh="10" DestValHigh="10" MaxVal="10" Idx="3">
    <Co K="AQ" U="…"/>  <Co K="Q" U="…"/>
    <IoData Cr="<Controls>" Pr="<room>" St="4"/>
  </C>
  <C Type="TreeActor" IName="Q1" Title="Audible click signal" …/>
</C>
```

| Switch | `TId` | `SubType`/`TreeType` | Extras |
|--------|-------|----------------------|--------|
| Touch Tree | `TouchTree` | `32771` | — |
| Touch Pure Tree (CO₂) | `TouchPureCo2Tree` | `32802` | Backlight actor, CO2 sensor |

`WF="16400"` and `Cl="238,238,238"` mark a used (wired) I/O; unused is `WF="16384"`/`20480` *(inferred)*.

### Light — LED Spot / RGBW 24V Dimmer (inside Tree Branch)

```xml
<C Type="TreeDevice" TId="RdsSpotRgbwTree" Title="R1.01.X1 LED Spot RGBW Tree"
   Serial="B063344B" HwVersion="1" SubType="32790" TreeType="32790" PG="">
  <IoData Pr="<room>"/>
  <C Type="Online" IName="S0" …/>
  <C Type="TreeAactor" IName="AQ1" Title="R1.01.X1 LED Spot RGBW Tree" WF="134234128"
     Percent="true" Channel="1" SourceValHigh="100" DestValHigh="100"
     DimmType="3" CCap="31" SubType="158" Idx="1">
    <Co K="I" Nc="1" U="…"><In Input="<OutputRef AQ>"/></Co>
    <IoData Cr="<Lighting>" Pr="<room>"/>
    <Display Unit="&lt;v.col&gt;" StateOnly="true"/>
  </C>
</C>
```

| Light | `TId` | `SubType`/`TreeType` | Extra attrs |
|-------|-------|----------------------|-------------|
| LED Spot RGBW Tree | `RdsSpotRgbwTree` | `32790` | — |
| RGBW 24V Dimmer Tree | `RgbwDimmerTree` | `32780` | `Rgb="true" BlinkPos="…" SwitchBoardRow/Pos` |

`CCap="31"` / `CapAI="31"` = full colour/TW capability; `DimmType="3"` *(inferred)*.

### Relay (Relay Extension, under Link)

```xml
<C Type="Actor" IName="Q1" Title="Actuator (Relay) 1" Cl="238,238,238" WF="16400">
  <Co K="I" Nc="1" U="…"><In Input="<OutputRef AQ>"/></Co>
  <IoData Cr="<Not Assigned>" Pr="<Not Assigned room>" St="2"/>
</C>
```

### Page logic

**InputRef (switch T5 onto the page)** — one per switch:

```xml
<C Type="InputRef" U="…" Title="T5" Px Py Px2 Py2 Nio="4"
   Ref="<T5 TreeAsensor U>" RefL="<same>" WF="133120" Analog="true" LinkRefType="183">
  <Co K="AI" Nc="1" U="…"><In Input="<T5 AQ>"/></Co>
  <Co K="I"  Nc="1" U="…"><In Input="<T5 Q>"/></Co>
  <Co K="AQ" U="…"/>   <!-- wire THIS to Sel<n> / Gesture -->
  <Co K="Q"  U="…"/>
</C>
```

**OutputRef (page → light or relay)** — one per output:

```xml
<C Type="OutputRef" U="…" Title="<device title>" Nio="2" Ref="<TreeAactor/Actor U>"
   WF="131072" Analog="true" LinkRefType="185">          <!-- relay: no Analog, LinkRefType="63" -->
  <Co K="AI" Nc="1" U="…"><In Input="<controller AQn / blind OutputUp|Down>"/></Co>
  <Co K="AQ" U="…"/>   <!-- the device's I connector points here -->
</C>
```

**LightController2** — key parts:

- `NameAI<n-1>`, `CapAI<n-1>="31"`, `PresM<n-1>="65535"` per light (0-based).
- Switch inputs: `Sel1`…`Sel8` ← InputRef `AQ`. One Sel per switch.
- Light outputs: `AQ1`…`AQ20` → OutputRef `AI`.
- Tunable white: `DayMinTemp=2700`, `DayMaxTemp=6500`, `<HCL … TMIN="2700" TMAX="6500"/>`.
- Moods: `<LightscenesC>` with `LightsceneC` On / Evening / Night / Off (Off is `ReadOnly`).
  Mood values `Q1…Q18` are **encoded** colour/brightness values — set moods in the app,
  don't hand-calculate. `1610612736` = off.
- `<IoData Visu="true" Pr="<room>"/>`.

**AutoJalousie (Automatic Shading)** — key connectors:

| Connector | Wire |
|-----------|------|
| `Gesture` | ← switch InputRef `AQ` (T5 gestures move the blind) |
| `InputTriggerUp` / `InputTriggerDown` | optional dedicated up/down buttons |
| `OutputUp` | → OutputRef → Relay (up) |
| `OutputDown` | → OutputRef → Relay (down) |

`Sun="true"` enables sun-position shading; `IoData Visu="true" Cr="<Shading>" Pr="<room>"`.

### End-to-end signal paths

```
Switch:  TouchTree.T5(AQ) → InputRef.AI … InputRef.AQ → LightController2.Sel<n>
                                                     └→ AutoJalousie.Gesture (optional)
Light:   LightController2.AQ<n> → OutputRef.AI … OutputRef.AQ → TreeAactor.I
Blind:   AutoJalousie.OutputUp/Down → OutputRef.AI … OutputRef.AQ → Relay Actor.I
```

### Page layout *(app grid units)*

Blocks don't overlap. R1.01 uses: InputRefs x≈384–2592, controller x≈3456–6144,
OutputRefs x≈7104–9216, rows of 192. Place a new room's blocks **below** the last
block's `Py2` with a gap (or on a new Page).

---

## 5. Workflow checklist

1. **Close the file in Loxone Config** (the app overwrites external edits on save).
2. **Back up**: copy to `configs\backups\<name>.YYYY-MM-DD_HHMMSS.Loxone`.
3. **Edit** with a Node script (`python` is a Store stub on this machine). Keep the
   **UTF-8 BOM** (`EF BB BF`) and tab indentation.
4. **Validate**:
   `C:\Users\stephen.edwards\source\repos\lox-cli\target\release\lox.exe config validate <file>`
   — must report **0 errors** (room-UUID suffix warnings are expected).
   Ignore `config check`'s "no inputs wired"; `lox sim` does not model LightController2.
5. **Open in Loxone Config**, check the page, pair devices (`Serial="00000000"`), set moods.
6. **Test** in Loxone Config **Simulation / Live View** (no Miniserver needed).
7. Save as the next versioned file (`home-lighting.004-<topic>.Loxone`).

## 6. Known gotchas

- One Sel input per switch; sharing a T5 between the lighting controller and a blind's
  `Gesture` (as S1 does) means the same gestures reach both — verify in Simulation.
- Blind up/down relays: use an adjacent pair; never wire both directions from one output.
- RGBW hardware is in the config but used as tunable white only.
- S1 is a Touch Pure Tree (CO₂) in the config; the hardware order assumes Touch Tree.
