# Network Equipment Plan

Decisions and prices agreed so far for the new home network. The background discussion is in [brainstorming.md](brainstorming.md).

Prices are from Alza.cz unless noted otherwise, checked in December 2026.

## Equipment

| Item | Qty | Price each | Notes |
|---|---|---|---|
| UniFi Cloud Gateway Fiber | 1 | 7,990 Kč | Router/firewall. Not to be confused with the "UniFi Gateway Fiber" (8,289 Kč). |
| UniFi Pro Max 16 PoE switch | 1 | ~11,000 Kč | Powers the access points. Price not re-checked. |
| UniFi U7 Pro Wall access point | 4 | 5,690 Kč | Indoor Wi-Fi. |
| UniFi U7 Outdoor access point | 1 | 5,729 Kč | Garden/outside Wi-Fi. |
| TP-Link TL-SG1008P (already owned) | 1 | – | Reused for the cameras. |
| UniFi SFP+ DAC cable 0.5 m | 1 | – | Gateway to switch. |
| CAT6 patch leads 0.5 m | ~21 | 59–89 Kč | ~16 to the switch, 4 for the APs, 1 from the gateway to the TP-Link. |
| ROLINE DIN-rail holder with CAT6A keystone included (tool-less) | ~16 | 178 Kč | One per room cable. From Alza. |

**Estimated total:** about 51,000 Kč.

## Cabling and termination

- The cables from the rooms are already installed. They end as bare cables with no connectors.
- Decision: terminate them on **tool-less CAT6 keystones** mounted in **DIN-rail keystone holders**, then patch to the switch with short leads.
- Tool-less keystones don't need a punch-down tool. A punch-down tool would cost about 100–1,500 Kč if one is needed.
- The gateway, switch and TP-Link switch can't be mounted on a DIN rail. They need a shelf, a mounting plate or a wall.
- **To do:** count the room cables to confirm the keystone and patch-lead quantities. 16 is an estimate.

## Internet connection (Starlink)

- Connect Starlink to the gateway's WAN port with a cable.
  - **Gen 3 (Standard) router:** use its built-in Ethernet port.
  - **Gen 2 router:** needs the Starlink Ethernet Adapter (~1,000 Kč).
  - **Starlink Mini:** no Ethernet port. As a stop-gap, connect over Wi-Fi using the travel router below.
- Turn on **bypass mode** in the Starlink app so the UniFi gateway handles all the routing.

## Temporary internet (Android phone)

Two options while Starlink isn't available:

1. **USB tethering to Ethernet:** connect the phone (Android 11+) through a USB-C to Ethernet adapter into the gateway's WAN port.
2. **Phone Wi-Fi hotspot plus a travel router:** a travel router in WISP/client mode joins the hotspot and connects to the gateway's WAN port by cable. This is needed because the gateway has no Wi-Fi and the UniFi APs can't use Wi-Fi as their uplink.

Travel router options:

| Item | Price | Where |
|---|---|---|
| TP-Link TL-WR902AC | ~680–850 Kč | Alza |
| GL.iNet Opal (GL-SFT1200) | ~1,390 Kč | Other shops (via Heureka); not sold on Alza |
| GL.iNet Mango (GL-MT300N-V2) | ~800 Kč | Other shops (via Heureka); not sold on Alza |

**Chosen:** UniFi Cloud Gateway Fiber (7,990 Kč) plus a travel router. The TP-Link TL-WR902AC is the Alza option. Together they cost about 8,700–8,850 Kč.

## How the initial setup works (plain English)

What each box does:

- **Access point (AP):** the UniFi U7 Pro Wall. It gives the house its Wi-Fi. Each AP sits on a wall and connects to the network panel by one of the installed room cables. That cable also powers it (PoE).
- **Gateway:** the UniFi Cloud Gateway Fiber. It's the main router. Everything in the house goes through it to reach the internet. It hands out addresses, acts as the firewall and manages all the UniFi APs.
- **Travel router:** the TP-Link TL-WR902AC. It's a small, cheap router that can join an existing Wi-Fi network, such as the Starlink router's or the phone hotspot, and pass that connection on by cable. The UniFi APs can't do this, because they only link wirelessly to other UniFi APs.
- **PoE switch:** the existing TP-Link TL-SG1008P. It powers the AP over its network cable. It also gives extra network ports, because the travel router has only one.

**Initial (cheapest) setup:** the gateway isn't needed yet. The travel router acts as the router for the house.

```
Starlink or phone (Wi-Fi) ))) Travel router → TP-Link PoE switch → U7 Pro Wall → house Wi-Fi
```

1. Starlink or the phone broadcasts Wi-Fi as normal.
2. The travel router joins that Wi-Fi and acts as the router for the house.
3. A cable runs from the travel router to the TP-Link PoE switch.
4. The switch powers the U7 Pro Wall through its room cable and passes the internet to it.
5. The U7 Pro Wall broadcasts the house Wi-Fi.

**Later (final) setup:** add the gateway, and the travel router is no longer needed. The gateway is needed for the whole-house setup because:

- The travel router is too slow and basic to run the whole house.
- The gateway manages all the APs from one place, so you can roam smoothly between them.
- It can keep cameras, Loxone and guests on separate, firewalled networks.
- With Starlink cabled in and in bypass mode, the gateway does the routing.

```
Starlink (cable) → Gateway → Pro Max 16 PoE switch → U7 Pro Wall APs → house Wi-Fi
```

## BOM: initial Wi-Fi access (Starlink or phone over Wi-Fi)

These are the minimum items needed to get house Wi-Fi working when the internet comes in over Wi-Fi, from the Starlink router or a phone hotspot. UniFi APs can't join a non-UniFi Wi-Fi network themselves, so the travel router is needed.

```
Starlink / phone hotspot ))) Travel router (WISP mode) → Gateway WAN → Gateway LAN → PoE switch → U7 Pro Wall APs
```

| # | Item | Qty | Price each | Purpose |
|---|---|---|---|---|
| 1 | TP-Link TL-WR902AC travel router | 1 | ~680–850 Kč | Joins the Starlink or phone Wi-Fi and hands the connection to the gateway by cable. |
| 2 | UniFi Cloud Gateway Fiber | 1 | 7,990 Kč | Router. Also runs the UniFi Network controller that the APs need for setup. |
| 3 | UniFi Pro Max 16 PoE switch | 1 | ~11,000 Kč | Powers the APs. |
| 4 | UniFi U7 Pro Wall access point | 1–4 | 5,690 Kč | House Wi-Fi. One is enough to start; add more as needed. |
| 5 | UniFi SFP+ DAC cable 0.5 m | 1 | – | Gateway to switch. |
| 6 | CAT6 patch lead 0.5 m | 1 + one per AP | 59–89 Kč | Travel router to gateway WAN; switch to each AP's keystone. |
| 7 | ROLINE DIN-rail holder with keystone (Alza) | one per AP | 178 Kč | Terminates the AP room cables at the panel. |

**Approximate cost with one AP:** about 25,500 Kč. Each extra U7 Pro Wall adds about 5,800 Kč.

**Cheaper start:** the Cloud Gateway Fiber is believed to have one PoE+ port that can power a single U7 Pro Wall (check the spec before relying on it). With one AP you could leave out the switch and the DAC cable to begin with, which brings the cost down to about 14,500 Kč.

**Cheapest start (using the existing TP-Link TL-SG1008P PoE switch):** leave out the gateway, the Pro Max switch and the DAC cable to begin with. The travel router does the routing. Set up the AP in standalone mode with the UniFi mobile app, which needs no controller.

```
Starlink / phone hotspot ))) Travel router (WISP mode) → TL-SG1008P (PoE) → U7 Pro Wall
```

**From Alza:**

| Item | Qty | Price | Link |
|---|---|---|---|
| TP-Link TL-WR902AC travel router | 1 | ~680–850 Kč | [Alza](https://www.alza.cz/tp-link-tl-wr902ac-d5098491.htm) |
| UniFi U7 Pro Wall | 1 | 5,690 Kč | [Alza](https://www.alza.cz/ubiquiti-unifi-u7-pro-wall-d12616270.htm) |
| AlzaPower Patch CAT6 UTP 0.5 m | 2 | 59 Kč | [Alza](https://www.alza.cz/alzapower-patch-cat6-utp-0-5m-black-d12481403.htm) |
| ROLINE DIN-rail holder **with** CAT6A keystone included (tool-less) | 1 per cable | 178 Kč | [Alza](https://www.alza.cz/roline-drzak-pro-1-keystone-na-din-listu-s-keystone-konektorem-rj45-kat-6a-plast-sedy-d13308046.htm) |

Everything comes from **Alza**.

The ROLINE holder comes with its keystone, so there's no compatibility question. The keystone is tool-less: lay the wires in the colour-coded guides and press it shut. It suits cables 5–8 mm in diameter. The holders snap side by side on a standard 35 mm DIN rail and are about 64 mm deep.

Alza shows it as in stock with the supplier, more than 10 pieces (checked 13 Dec 2026). For more than 10 cables, check the stock first.

**Already owned:** TP-Link TL-SG1008P PoE switch.

**Total:** about 6,600 Kč. The TL-SG1008P has a 64 W PoE budget, enough for up to 3 U7 Pro Walls (about 21 W each).

When the gateway is added later, adopt the AP into the UniFi Network controller. You may need to factory-reset it first.

All items except the travel router are part of the permanent installation. Once Starlink is cabled straight into the gateway's WAN port, the travel router is no longer needed.
