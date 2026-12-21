# To buy

Items still needed. Everything in [orders.md](orders.md) has been delivered, so these will go on new orders.
Prices are from the linked shops, checked 2026-12-21.

| Image | Qty | Part no. | Item | Why | Unit Kč inc. VAT | Total Kč inc. VAT | Where |
|---|---:|---|---|---|---:|---:|---|
| <img src="images/Eaton-PL6-C10-1.jpg" width="90"> | 5 | Eaton PL6-C10/1 | Circuit breaker (MCB), C10, 1-pole, 6 kA, 1 module | One breaker per Mean Well HDR-150-24 power supply | 109.76 | 548.80 | [DEK](https://www.dek.cz/produkty/detail/8500126080-eaton-jistic-1-pol-char-c-pl6-c10-1) |
| <img src="images/Loxone-100038-Relay-Extension.jpg" width="90"> | 1 | Loxone 100038 | Relay Extension (14 relays) | Second Relay Extension for blinds B8–B10, so no blinds run on the Miniserver relays | 10,222.08 | 10,222.08 | [InLiving.CZ](https://www.inliving.cz/loxone-stineni/strana-2/) |
| <img src="images/IBOCO-B01163-duct-25x40.jpg" width="90"> | 2 m | IBOCO B01163 | Slotted wiring duct with lid, narrow slots, 25 × 40 mm (W × H), grey | Cabinet 2: horizontal runs between the 5 DIN rows (4 gaps × ~0.45 m) | 89.03 | 178.06 | [EMAS](https://www.emas.cz/t1-e-25x40-g-perf-kanal-sed-s-v-bal-72m) |
| <img src="images/IBOCO-B01134-duct-40x40.jpg" width="90"> | 2 m | IBOCO B01134 | Slotted wiring duct with lid, narrow slots, 40 × 40 mm (W × H), grey | Cabinet 2: vertical runs down both sides (2 × ~0.8 m) | 118.11 | 236.22 | [EMAS](https://www.emas.cz/t1-e-40x40-g-perf-kanal-sed-s-v-bal-40m) |
| <img src="images/Phoenix-PT4-3211757.jpg" width="90"> | 40 | Phoenix PT 4 (3211757) | Push-in feed-through DIN terminal, 4 mm², grey | Cabinet 2: 16 for +24 V, 16 for 0 V (mark blue), 8 spare | 16.31 | 652.43 | [EMAS](https://www.emas.cz/pt-4-pruchozi-svornice-3211757) |
| <img src="images/Phoenix-FBS10-6-3030271.jpg" width="90"> | 4 | Phoenix FBS 10-6 (3030271) | Plug-in jumper, 10-way, 6.2 mm pitch (cut to length) | Cut into +24 V groups 3+3+4 and 3+3; two overlapped to link all 16 × 0 V | 102.12 | 408.50 | [EMAS](https://www.emas.cz/fbs-10-6-zastrcny-mustek) |
| <img src="images/Phoenix-CLIPFIX35-3022218.jpg" width="90"> | 4 | Phoenix CLIPFIX 35 (3022218) | DIN rail end stop | Hold each terminal run in place | 17.64 | 70.57 | [EMAS](https://www.emas.cz/clipfix35-koncova-sverka) |
| <img src="images/Phoenix-D-ST4-3030420.jpg" width="90"> | 2 | Phoenix D-ST 4 (3030420) | End cover for PT 4 | Close the open side of the last terminal in each run. EMAS only sells packs of 50, so **buy elsewhere** | – | – | Not EMAS |
| | | | | | **Total** | **12,316.66** | |

## Notes

### Power-supply breakers

- One breaker per power supply, so a fault on one supply only takes out its own lights.
- Fit them in **cabinet 2**, next to the power supplies (row 4 has room). Cabinet 1 sends one 230 V feed to cabinet 2.
- **C curve, 10 A**: copes with the power supplies' switch-on surge. Don't go smaller (C6 may trip at start-up).
- Eaton to match the Eaton boards. Any C10 1-pole, 6 kA MCB that fits a 35 mm DIN rail will do.
- For the electrician: the feed breaker in cabinet 1 should be larger than C10 (e.g. C16) and on an RCD.

### Relay Extension

- With two Relay Extensions, all 230 V blind switching stays in cabinet 1 and the Miniserver's relays are spare.
- Allocation is in [cabinet-layout.md](../electrical/cabinet-layout.md#blind-relays).

### Wiring ducts (cabinet 2)

- Sizes and lengths are **estimates**. Before ordering, measure the gap between DIN rows and the free width at each side.
- If the gap between rows is under ~30 mm, 25 mm wide duct won't fit there; leave those runs out and use only the side ducts.
- Sold by the metre; cut to length on site.

### DIN terminals (cabinet 2, PSU → dimmers)

- Wiring is in [psu-wiring-schematic.png](../electrical/psu-wiring-schematic.png). No 24 V fuses: each power supply limits its own output.
- One wire per terminal. Jumpers link each PSU's +24 V group only; never bridge +24 V between PSUs. All 0 V terminals are linked, with one green-yellow link to PE.
- PT 4 takes 2.5 mm² wire with insulated ferrules (PT 2.5 does not).
- Still needed, not yet sourced: light-blue 1.5 mm² wire (~10 m, PSU neutrals), green-yellow 2.5 mm² (~1 m, 0 V → PE), terminal markers.
- EMAS basket (ducts + terminals): 1,546 Kč inc. VAT, enough for 59 Kč delivery.
