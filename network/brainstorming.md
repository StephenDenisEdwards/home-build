# Brainstorming — Best Wi-Fi Router

Copied from a shared ChatGPT conversation: <https://chatgpt.com/share/6b1e4f34-5054-83eb-8ee0-6762361a8c96>

Shared on 2026-12-13. Product images and interactive widgets from the original chat are omitted; diagrams are reduced to their text labels.

## Question

> What is the best home internet router with powerful Wi-Fi

## Answer

For your new house, I would recommend a **Wi-Fi 7 router or a Wi-Fi 7 mesh system**. If you want powerful, reliable coverage throughout the house and onto the terrace, a system with multiple wired access points will generally outperform even the most expensive single router.

The main brands I would consider are ASUS, TP-Link and Ubiquiti UniFi.

#### Best options

**ASUS RT-BE96U**

Best powerful standalone router.

- Tri-band Wi-Fi 7
- Eight external antennas
- Dual 10 Gbps Ethernet
- Excellent range in independent testing [[rtings.com]](https://www.rtings.com/router/reviews/asus/rt-be96u) [[tomsguide.com]](https://www.tomsguide.com/computing/routers/asus-rt-be96u-review)

---

**ASUS RT-BE88U**

**7 649,00 CZK**
_Alza.cz + others_
- Excellent price-to-performance ratio
- Powerful 2.4 and 5 GHz Wi-Fi
- No 6 GHz band
- Nine Ethernet ports

---

**TP-Link Deco BE85**

Best for simple whole-house coverage.

- Tri-band Wi-Fi 7 mesh
- Seamless roaming
- Wired or wireless backhaul
- Attractive, discreet design

---

**Ubiquiti Dream Router 7**

**8 038,71 CZK**
_varia-store.com + others_
- Professional network management
- VLANs and network security
- Expandable with additional access points
- Particularly suitable for smart homes

#### What I would install in your house

Given your Loxone installation, potential security cameras and outdoor areas, I would choose **Ubiquiti UniFi**.

```text
Internet / Starlink
UniFi Gateway
Router + firewall
PoE Ethernet switch
Living area
Wi-Fi 7 AP
Bedrooms
Wi-Fi 7 AP
Loxone
Miniserver
Outdoor
Wi-Fi AP
```

_Proposed network architecture using wired Ethernet and centrally managed access points._

| Component | Estimated cost |
|---|---:|
| UniFi gateway | 6,000–8,000 Kč |
| PoE network switch | 4,000–7,000 Kč |
| Two Wi-Fi 7 access points | 8,000–12,000 Kč |
| Outdoor access point | 4,000–6,000 Kč |
| **Total** | **22,000–33,000 Kč** |

These are budget estimates rather than verified retail quotations.

One important consideration: European Wi-Fi transmission power is regulated. Buying a more expensive router does not necessarily mean a significantly stronger signal through walls.

**Do you have CAT6 Ethernet cables running from your technical room to the individual rooms?** That would determine whether I recommend a standalone ASUS router or a professional UniFi installation.

## Question

> Yes we have ethernet cat 6 to most roomd

## Answer

Then I would definitely choose **Ubiquiti UniFi with wired Wi-Fi 7 access points**, rather than a single powerful router or wireless mesh system.

Your CAT6 cabling is ideal for this.

#### Recommended equipment

**UniFi Cloud Gateway Fiber**

Central router, firewall and network controller. Supports 10 Gbps connectivity.

Approximately 7,000 Kč.

---

**UniFi Pro Max 24 PoE**

Connects your rooms, access points, Loxone and future security cameras. Provides power over Ethernet.

Approximately 20,000 Kč.

---

**UniFi U7 Pro**

Ceiling-mounted Wi-Fi 7 access point with 2.4, 5 and 6 GHz connectivity.

Approximately 4,800 Kč each.

---

**UniFi U7 Outdoor**

Weather-resistant access point for your terrace and garden.

Approximately 5,500 Kč.

#### How it would connect

```text
Internet provider
Cloud Gateway Fiber
24-port PoE switch
CAT6
Living area
U7 Pro
Bedrooms
U7 Pro
Terrace
U7 Outdoor
One seamless Wi-Fi network throughout
```

#### Advantages

- One Wi-Fi name throughout the house.
- Automatic roaming between access points.
- No separate power supplies for access points.
- Full-speed wired connections between access points.
- Separate networks for guests, Loxone, cameras and IoT devices.
- Central management through a mobile app.
- Expandable without replacing the router.

The complete premium installation would cost approximately **42,000 Kč**, although a smaller switch could reduce that considerably. Prices are indicative, not verified quotations.

**Are your CAT6 Ethernet outlets at ceiling height or at normal wall socket height?**

If they are at normal socket height, I would also consider the UniFi U7 In-Wall access points, which would give you a much neater installation without additional cabling.

## Question

> Wall mounted

## Answer

In that case, I would use **Ubiquiti UniFi U7 In-Wall access points**. They are specifically designed for wall-mounted Ethernet connections.

**U7 In-Wall**

**Integrated Ethernet ports**

- Wi-Fi 7 (2.4 and 5 GHz).
- Powered directly through your CAT6 cable using PoE.
- Integrated Ethernet switch for connecting televisions, computers and other devices.
- No visible power cables.
- Centrally managed with seamless roaming.
- Compact and discreet.

#### Recommended configuration for your house

| Equipment | Quantity | Estimated price |
|---|---:|---:|
| UniFi Cloud Gateway Fiber | 1 | 7,000 Kč |
| UniFi Standard 24 PoE switch | 1 | 9,500 Kč |
| UniFi U7 In-Wall | 3 | 10,500 Kč |
| UniFi U7 Outdoor | 1 | 5,500 Kč |
| **Total** | | **32,500 Kč** |

I would initially position the access points in the living room, bedroom area and guest bedroom area, with the outdoor unit covering the terrace and garden.

You do not need an access point in every room.

**One consideration:** if your Ethernet sockets are near floor level, avoid positioning access points behind furniture, televisions or inside cupboards.

The prices are indicative, and the number of access points is provisional until we assess your floor plan and wall construction. The standard switch would also limit wired uplinks to 1 Gbps; a 2.5 Gbps PoE switch would better exploit Wi-Fi 7.

## Question

> Give a link to alza for that product

## Answer

**Ubiquiti UniFi U7 In-Wall (U7-IW)** — the wall-mounted Wi-Fi 7 access point.

- **New:** 4,249 Kč — more than 5 in stock.
- **Open-box:** 3,629 Kč.
- **Rating:** 4.7/5.

[View on Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20UniFi%20U7%20In-Wall)

[Direct link to discounted open-box version](https://www.alza.cz/ubiquiti-unifi-u7-in-wall-levne-d13031759.htm)

Three new units would cost **12,747 Kč**.

## Question

> But our ethernet connectors are already installed so not sure this would work very well with it protrusion on the back

## Answer

Yes, that is a valid concern. The **U7 In-Wall is designed to mount directly over an Ethernet wall box**, rather than over an existing finished RJ45 socket and faceplate.

You would probably need to remove the existing faceplate and reterminate the CAT6 cable.

#### Better alternatives for your installation

**UniFi U7 Pro Wall**

- Tri-band Wi-Fi 7, including 6 GHz.
- Can be mounted on a wall or an optional desktop stand.
- Can connect to your existing Ethernet socket using a short patch cable.
- Powered via PoE+.

---

**UniFi U7 Pro**

- Circular access point.
- Can be mounted on a wall or ceiling.
- Connects using a CAT6 patch cable.
- Tri-band Wi-Fi 7.

I would favour the **U7 Pro Wall with the optional desktop stand** for your house. You could retain all your existing Ethernet sockets without modifying the newly finished walls.

[U7 Pro Wall – Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20U7%20Pro%20Wall)

I haven't verified the exact mounting clearance or current Alza stock. If you send me a photograph of your installed Ethernet sockets, I can assess which mounting arrangement would be neatest.

## Question

> so the cloud gateway has no wifi, right?

## Answer

Correct. The **UniFi Cloud Gateway Fiber has no built-in Wi-Fi**.

It provides:
- Internet routing and firewall.
- Central management of all UniFi access points.
- 10 Gbps network connectivity.
- VLANs for Loxone, security cameras, guests and other devices.
- DHCP and VPN services.

The Wi-Fi is provided entirely by your separate access points.

If you want a gateway with integrated Wi-Fi, the **UniFi Dream Router 7** is an alternative. It also supports additional wired access points.

However, for your house, I would prefer the Cloud Gateway Fiber, particularly if it is going inside a cabinet in the technical room, where integrated Wi-Fi would be largely wasted.

## Question

> provide links to alza for all products you have mentioned

## Answer

Here are the Alza.cz links for all the UniFi networking products we discussed.

#### Routers and gateways

| Product | Alza link |
|---|---|
| UniFi Cloud Gateway Fiber | [Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20Cloud%20Gateway%20Fiber) |
| UniFi Dream Router 7 | [Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20Dream%20Router%207) |

#### Network switches

| Product | Alza link |
|---|---|
| UniFi Standard 24 PoE | [Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20USW-24-POE) |
| UniFi Pro Max 24 PoE | [Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20Pro%20Max%2024%20PoE) |

#### Wi-Fi 7 access points

| Product | Price | Alza link |
|---|---:|---|
| UniFi U7 Pro Wall | 5,690 Kč | [Alza.cz](https://www.alza.cz/ubiquiti-unifi-u7-pro-wall-d12616270.htm) |
| UniFi U7 Pro | — | [Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20U7%20Pro) |
| UniFi U7 In-Wall | 4,249 Kč | [Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20U7%20In-Wall) |
| UniFi U7 Outdoor | 5,729 Kč | [Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20U7%20Outdoor) |
| U7 Pro Wall desktop stand | — | [Alza.cz](https://www.alza.cz/search.htm?exps=U7-Pro-Wall-TS) |

#### Alternative standalone routers

| Product | Alza link |
|---|---|
| ASUS RT-BE96U | [Alza.cz](https://www.alza.cz/search.htm?exps=ASUS%20RT-BE96U) |
| ASUS RT-BE88U | [Alza.cz](https://www.alza.cz/search.htm?exps=ASUS%20RT-BE88U) |
| TP-Link Deco BE85 | [Alza.cz](https://www.alza.cz/search.htm?exps=TP-Link%20Deco%20BE85) |

#### My preferred configuration for your house

- 1 × Cloud Gateway Fiber
- 1 × Pro Max 24 PoE
- 3 × U7 Pro Wall
- 1 × U7 Outdoor

The Pro Max switch provides 2.5 Gbps ports, allowing you to take better advantage of your CAT6 cabling and Wi-Fi 7 access points.

Where I haven't verified a direct product page, I have provided an Alza search link instead. Availability of the desktop stand is unconfirmed.

## Question

> what PoE router would we need? it would need. I have a TL-SG1008P which is 64 W. I don't think it is enough power or ports ???

## Answer

You are right. Your **TP-Link TL-SG1008P** is likely insufficient for the complete installation.

You don't need another router, though. You need a larger **PoE+ network switch** connected to the UniFi Cloud Gateway Fiber.

Your existing TP-Link has:
- 8 Gigabit Ethernet ports.
- Only 4 PoE-powered ports.
- 64 W total PoE power budget.
- No 2.5 Gbps Ethernet ports.

#### Estimated power requirements

| Device | Quantity | Maximum power |
|---|---:|---:|
| UniFi U7 Pro Wall | 3 | 66 W |
| UniFi U7 Outdoor | 1 | 19 W |
| Future security cameras (estimated) | 4 | 40 W |
| **Total** | **8** | **125 W** |

I would aim for at least **150–200 W of available PoE power**, preferably with 24 Ethernet ports to accommodate your existing CAT6 connections.

#### Recommended PoE switches

**UniFi Pro Max 16 PoE**

- 180 W PoE budget.
- 16 powered Ethernet ports.
- 4 × 2.5 Gbps ports.
- 2 × 10 Gbps SFP+ ports.

[View on Alza.cz](https://www.alza.cz/search.htm?exps=USW-Pro-Max-16-PoE)

---

**Ubiquiti Pro Max 24 PoE Switch**

**22 590,00 CZK**
_Alza.cz + others_
- 400 W PoE budget.
- 24 powered Ethernet ports.
- 8 × 2.5 Gbps ports.
- 2 × 10 Gbps SFP+ ports.

[View on Alza.cz](https://www.alza.cz/search.htm?exps=Ubiquiti%20Pro%20Max%2024%20PoE)

#### Specification comparison

| Specification | Existing TP-Link | Pro Max 16 | Pro Max 24 |
|---|---:|---:|---:|
| Ethernet ports | 8 | 16 | 24 |
| Powered ports | 4 | 16 | 24 |
| PoE budget | 64 W | 180 W | 400 W |
| 1 Gbps ports | 8 | 12 | 16 |
| 2.5 Gbps ports | 0 | 4 | 8 |
| 10 Gbps SFP+ | 0 | 2 | 2 |
| Managed | No | Yes | Yes |
| PoE++ | No | Yes | Yes |

[[viakom.cz]](https://www.viakom.cz/FileShare/Download/2ax/Ubiquiti/Datasheet/USW-Pro-Max-24-PoE.pdf#page=1) [[netxl.com]](https://www.netxl.com/ubiquiti/docs/usw-pro-max-16-poe-data-sheet.pdf#page=2)

#### Available power comparison

Your TP-Link 64 W

Pro Max 16 180 W

Pro Max 24 400 W

_Estimated future PoE requirement: 125 W, excluding additional devices and power losses._

**I would buy the Pro Max 24 PoE for your house**, assuming you have more than 16 CAT6 connections.

You could also retain your existing TP-Link switch for additional ordinary Ethernet devices. There is no requirement for every Ethernet device to be connected to a PoE port.

Before purchasing, I would count the actual CAT6 cables terminating in your technical room. That will determine whether 16 or 24 ports are sufficient.

## Question

> I can use my tp-link in addition to one of the above, maybe for the cameras?

## Answer

Yes. That is a very sensible way to reuse your **TP-Link TL-SG1008P**. I would dedicate it to the security cameras and purchase the smaller UniFi Pro Max 16 PoE switch.

#### Proposed network architecture

```text
Internet / Starlink
Cloud Gateway Fiber
Router / Firewall
UniFi Pro Max 16 PoE
180 W · 16 ports
Managed switch
Existing TP-Link
64 W · 8 ports
Unmanaged switch
3 × U7 Pro Wall
1 × U7 Outdoor
Loxone Miniserver
TVs and computers
Room Ethernet sockets
PoE Camera 1
PoE Camera 2
PoE Camera 3
PoE Camera 4
```

#### Power distribution

| | UniFi Pro Max 16 | TP-Link |
|---|---:|---:|
| Available PoE power | 180 W | 64 W |
| Estimated consumption | 85 W | 40 W |
| Remaining capacity | 95 W | 24 W |
| PoE devices connected | 4 | 4 |

Your TP-Link's Gigabit connection is more than sufficient for four typical security cameras.

You can also configure the gateway port connected to the TP-Link as a dedicated camera VLAN, isolating the cameras from your home network.

#### What I would buy

- [UniFi Cloud Gateway Fiber – Alza](https://www.alza.cz/EN/ubiquiti-unifi-cloud-gateway-fiber-d12957796.htm)
- [UniFi Pro Max 16 PoE – Alza](https://www.alza.cz/search.htm?exps=USW-Pro-Max-16-PoE)
- [UniFi U7 Pro Wall – Alza](https://www.alza.cz/search.htm?exps=U7-Pro-Wall)
- [UniFi U7 Outdoor – Alza](https://www.alza.cz/search.htm?exps=U7-Outdoor)

There is no need to spend extra money on the 400 W switch unless you need more ports.

**The only caveat:** check whether your particular hardware revision of the TP-Link supports PoE+ or only standard PoE. That will determine which cameras it can power. The camera consumption figures above assume ordinary fixed security cameras, not high-powered PTZ models.

## Question

> can any of these be mouted in a DIN cabinet?

## Answer

Yes, but there is a distinction between **mounting equipment inside a DIN cabinet** and mounting it directly onto a standard 35 mm DIN rail.

Most of the UniFi equipment we discussed is designed for desktop, wall or rack mounting rather than native DIN-rail mounting.

| Equipment | Native DIN rail | Cabinet mounting |
|---|---|---|
| Cloud Gateway Fiber | No | Shelf or custom bracket |
| Pro Max 16 PoE | No | Mounting plate |
| Pro Max 24 PoE | No | Rack mounting |
| TP-Link TL-SG1008P | No | Shelf or mounting bracket |

#### Mounting options

**DIN rail mounting adapter**

A universal mounting plate that attaches to the DIN rail. The network equipment is then secured to the plate.

---

**Direct mounting plate**

The Pro Max 16 PoE officially supports wall mounting and includes mounting hardware.

Dimensions: 325 × 160 × 44 mm. It also has a separate 210 W power supply. [[techspecs.ui.com]](https://techspecs.ui.com/unifi/switching/usw-pro-max-16-poe?subcategory=switching-professional-max-xg) [[netxl.com]](https://www.netxl.com/ubiquiti/docs/usw-pro-max-16-poe-installation-guide.pdf#page=2)

---

**Separate network cabinet**

A dedicated cabinet for the gateway, switches, CAT6 patch panels and potentially CCTV recording equipment.

#### What I would do in your house

Since you already have substantial Loxone equipment, I would install a **separate network cabinet alongside your electrical cabinet**.

- Better ventilation.
- Easier cable management.
- Separation from 230 V wiring.
- Space for future CCTV equipment.
- Space for a UPS battery backup.

A wall-mounted 19-inch **9U cabinet, approximately 450–600 mm deep**, would be a good starting point.

[Network cabinets on Alza.cz](https://www.alza.cz/search.htm?exps=19%20rack%209U)

If you want everything inside an Eaton DIN cabinet instead, I would select one with a dedicated multimedia compartment or mounting plate. I would not purchase it before checking the usable internal depth, Ethernet cable clearances and ventilation requirements.

## Question

> ok lets have the final network architecture including 4 U7 Pro Wall

## Answer

For your new house, I would finalise the network around the **UniFi Cloud Gateway Fiber, Pro Max 16 PoE switch, four U7 Pro Wall access points and your existing TP-Link switch for CCTV**.

#### 1. Final network architecture

```text
Internet / Starlink
WAN
Cloud Gateway Fiber
Router · Firewall · UniFi Controller
10 Gbps
1 Gbps
Pro Max 16 PoE
180 W · 16 Ethernet ports
TL-SG1008P
64 W · 8 ports
U7 Pro Wall — Living room
U7 Pro Wall — Main bedroom
U7 Pro Wall — Mother's room
U7 Pro Wall — Guest area
U7 Outdoor — Terrace
Loxone Miniserver
TVs / computers / sockets
Camera 1
Camera 2
Camera 3
Camera 4
CCTV VLAN
```

_Blue: UniFi network. Green: dedicated CCTV network using your existing TP-Link switch._

#### 2. Shopping list

**Cloud Gateway Fiber**

Quantity: 1

Approx. 7,000 Kč

[Buy on Alza](https://www.alza.cz/EN/ubiquiti-unifi-cloud-gateway-fiber-d12957796.htm)

---

**Pro Max 16 PoE**

Quantity: 1

Approx. 11,000 Kč

[Buy on Alza](https://www.alza.cz/EN/ubiquiti-unifi-l3-usw-pro-max-16-poe-d12518453.htm)

---

**U7 Pro Wall**

Quantity: 4

Approx. 5,690 Kč each

[Buy on Alza](https://www.alza.cz/search.htm?exps=U7-Pro-Wall)

---

**U7 Outdoor**

Quantity: 1

Approx. 5,729 Kč

[Buy on Alza](https://www.alza.cz/search.htm?exps=U7-Outdoor)

---

**Triton 19-inch 9U 400 mm cabinet**

Quantity: 1

[Buy on Alza](https://www.alza.cz/EN/triton-19-rack-rba-as4-9u-400-mm-d96132.htm)

---

**24-port CAT6 patch panel**

Quantity: 1

[Buy on Alza](https://www.alza.cz/search.htm?exps=CAT6%2024%20patch%20panel)

---

**10 Gbps SFP+ DAC cable**

Quantity: 1

Connects the gateway to the switch.

[Buy on Alza](https://www.alza.cz/search.htm?exps=Ubiquiti%20SFP%2B%20DAC)

#### 3. PoE power budget

**107 W / 180 W**

_4 × U7 Pro Wall: 88 W_
_Outdoor: 19 W_
_Spare: 73 W_

The Pro Max 16 PoE has sufficient power, particularly because your cameras will use the separate TP-Link switch.

#### 4. Switch port allocation

| Ports | Connection | Speed |
|---|---|---|
| 13–16 | Four U7 Pro Wall APs | 2.5 Gbps |
| 1 | U7 Outdoor | 1 Gbps |
| 2 | Loxone Miniserver | 1 Gbps |
| 3–12 | Room Ethernet connections | 1 Gbps |
| SFP+ 1 | Cloud Gateway Fiber | 10 Gbps |
| SFP+ 2 | Future expansion | 10 Gbps |

#### 5. Logical networks

| VLAN | Network | Purpose |
|---|---|---|
| 10 | Home | Computers, phones, televisions |
| 20 | Smart Home | Loxone and IoT devices |
| 30 | CCTV | Security cameras |
| 40 | Guest | Internet-only guest access |

You can configure firewall rules allowing your home devices to access Loxone and CCTV without allowing unrestricted access in the opposite direction.

#### 6. Cabinet layout

```text
9U  24-port CAT6 patch panel
8U  Cable management
7U  Pro Max 16 PoE + rack kit
6U  Ventilation / clearance
5U  Cloud Gateway Fiber on shelf
4U  TP-Link switch on shelf
3U  Power supplies
2U  Spare / future CCTV recorder
1U  Rack power distribution
```

_Provisional 9U rack layout. Separate rack-mount kit and shelves required._

#### 7. Estimated total cost

| Equipment | Cost |
|---|---:|
| Cloud Gateway Fiber | 7,000 Kč |
| Pro Max 16 PoE | 11,000 Kč |
| Four U7 Pro Wall | 22,760 Kč |
| U7 Outdoor | 5,729 Kč |
| Existing TP-Link | 0 Kč |
| Cabinet | 3,500 Kč |
| Patch panel, shelves, rack kit and cables | 3,500 Kč |
| **Total** | **53,489 Kč** |

This would give you a very capable, centrally managed home network.

**Before ordering:** I would verify the usable internal depth of the 400 mm Triton cabinet, count the CAT6 terminations, and confirm the access point positions. I have assumed four indoor access points, one outdoor access point and four future cameras. Prices are estimates rather than live verified quotations, and CCTV cameras, recording storage and a UPS are not included.

---

If you want, I can:

- Suggest detailed cable plan
- Recommend VLAN setup for CCTV
- Advise on UPS and power setup
