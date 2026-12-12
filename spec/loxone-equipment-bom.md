# Loxone equipment — bill of materials (lighting)

For the current [switching spec](home-lighting-specification-raw-02.txt) and
[fitting schedule](home-lighting-fittings-specification.txt). Covers control and power
equipment in the cabinet and the wall switches only. The light fittings themselves are in
[home-lighting-bom.md](home-lighting-bom.md). Cable is already installed and is not included.

Loxone prices are from shop.loxone.com (EUR, checked 2026-12-12). Non-Loxone prices are typical
street prices. VAT is added at 21 %.

## Already owned

| Qty | Part no. | Item | Use |
|---:|---|---|---|
| 1 | — | Loxone Miniserver | Controls everything. Its 2 Tree branches take all 29 Tree devices below, so no Tree Extension is needed. |
| 1 | — | Relay Extension | Blinds only — no lighting on relays. |
| 1 | — | Small 24 V PSU | Powers the Miniserver and the Tree bus (Touch switches and dimmer electronics). Not for the lights. |

## To buy

| Qty | Brand | Part no. | Item | Unit € ex VAT | Total € ex VAT | Link |
|---:|---|---|---|---:|---:|---|
| 11 | Loxone | 100239 | RGBW 24V Dimmer Tree (10 needed + 1 spare) | 78.86 | 867.46 | [shop](https://shop.loxone.com/enen/product/100239-rgbw-24-dimmer-tree) |
| 18 | Loxone | 100221 | Touch Tree, white | 90.84 | 1,635.12 | [shop](https://shop.loxone.com/enen/product/100221-touch-tree-white) |
| 2 | Mean Well | NDR-480-24 | 24 V DC 480 W DIN-rail power supply, for the lights | ~100 | ~200 | |
| 2 | any | B10 1P MCB | Breaker for each 480 W supply | ~7 | ~14 | |
| | | | **Total ex VAT** | | **~2,720** | |
| | | | **Total inc. 21 % VAT** | | **~3,290** | |

Optional:

| Part no. | Item | € ex VAT | When |
|---|---|---:|---|
| 000321 | Frame Touch, white (spare) | 5.00 | Only if replacing a frame. Or use a 55 × 55 mm range (Gira, Jung, Berker) to share a frame with sockets — see [touch-tree-socket-combination-panels.md](../touch-tree-socket-combination-panels.md). |
| 100218 | Tree Extension | 108.61 | Only if cable routing needs more than 2 Tree branches. |

## Why these quantities

- **Dimmers:** 20 light groups (gangs), all on dimmers. Each dimmer runs 2 tunable-white groups
  (outputs 1+2 and 3+4), so 10 dimmers, plus 1 spare for the lights not yet chosen.
- **Touch switches:** one per switch position, 18 in total
  (R1.01 ×3, R1.04 ×2, R1.06 ×2, R1.09 ×2, R1.11 ×2, and one each in R1.02, R1.03,
  R1.04K, R1.05, R1.07, R1.08, R1.10).
- **Power supplies:** expected load ≈ 550 W once every light is chosen. 2 × 480 W also covers
  the worst case if Kama's wattages turn out to be per channel.

## Dimmer allocation

Each output pair is one "Smart Tunable White" actuator in Loxone Config, limited to about 50 W
(2.1 A per channel at 24 V). Loads are estimates (about half each fitting's rated watts).

| Dimmer | Outputs | Group | Fittings | Est. W | Note |
|---|---|---|---|---:|---|
| D1 | 1+2 | R1.01 gang 1 | L1, L2, X1 | 15 + ? | L1, L2 not chosen |
| D1 | 3+4 | R1.01 gang 2 | X2 (entrance wall light) | 6 | |
| D2 | 1+2 | R1.03 | X1, L1 | 15 + ? | L1 not chosen |
| D2 | 3+4 | R1.04 living | X1–X6 | 54 | Cap at 90 % or measure |
| D3 | 1+2 | R1.04 | L3 | ? | Not chosen |
| D3 | 3+4 | T1.01 terrace | X1–X5 | 50 | At the limit: cap at 90 % or measure |
| D4 | 1+2 | T1.01 terrace | W1, W2 | 12 | |
| D4 | 3+4 | R1.04K gang 1 | L1, L2 | ? | Not chosen |
| D5 | 1+2 | R1.04K gang 2 | X1, X2 | ? | Not chosen |
| D5 | 3+4 | R1.04K gang 3 | X3 (L1200 pendant) | 60 | Cap at 80 % |
| D6 | 1+2 | R1.06 | L1, X1 | 15 + ? | L1 not chosen |
| D6 | 3+4 | R1.07 gang 1 | L1, L2, L3 | 33 | |
| D7 | 1+2 | R1.07 gang 2 | X1, X2, X3 | ? | Not chosen |
| D7 | 3+4 | R1.08 | L1–L4 | 36 | |
| D8 | 1+2 | R1.09 gang 1 | X3, X4, L1 | 18 + ? | L1 not chosen |
| D8 | 3+4 | R1.09 gang 2 | X1, X2 (pendants) | 12 | |
| D9 | 1+2 | R1.10 | L1, X1 | 15 + ? | X1 not chosen |
| D9 | 3+4 | R1.11 | X1–X3 | 27 | |
| D10 | 1+2 | R1.02 | X1 | 15 | |
| D10 | 3+4 | R1.05 | X1 | 15 | |
| D11 | — | spare | | | |
