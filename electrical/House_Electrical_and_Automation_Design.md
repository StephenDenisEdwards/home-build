# House Electrical & Automation Design

**Design-basis document — Version 1.0**  
**Project:** New single-storey timber-frame house (approximately 180 m²)  
**Source:** Consolidated from the “Low Power Lighting Control” design conversation  
**Status:** Concept design for coordination with the architect, timber-frame supplier, electrician, lighting designer and automation integrator

> This is a design brief, not an installation specification. Final circuit design, cable sizing, protection, separation, fire stopping, accessibility and compliance must be completed and certified by suitably qualified professionals under the regulations applicable at the build location.

## 1. Executive summary

The discussion began with the goal of keeping lighting low voltage, centrally controlled and capable of on/off control, dimming and tunable-white colour-temperature control. A fully centralised 24 V system was explored in detail, including home-run cables, cabinet-mounted power supplies and PWM controllers, DALI integration and 5-core cabling.

The later—and more proportionate—conclusion was that whole-house centralised 24 V lighting is likely to be over-engineered. It introduces substantial cable volume, large cabinets, voltage-drop constraints, specialist components and more complex fault-finding. The preferred direction is therefore a **hybrid architecture**:

- conventional 230 V lighting for straightforward rooms and fittings;
- DALI where addressing, scenes, dimming or tunable white provide real value;
- local 24 V supplies/controllers for architectural LED strips and selected feature lighting;
- Loxone, KNX or another controller for higher-level logic, with open interfaces favoured to reduce lock-in;
- wired controls, motorised blinds and sensors;
- a central technical room, accessible roof space and carefully placed spare conduits;
- platform-neutral infrastructure wherever practical.

The immediate priority is not purchasing hardware. It is producing coordinated lighting, blind, switch, sensor, cable and containment schedules from the final floor plan.

## 2. Objectives

1. Provide dependable, intuitive lighting with on/off, dimming, scenes and selective tunable-white capability.
2. Allow bedside control in every bedroom so occupants can control lights and, optionally, blinds without leaving bed.
3. Integrate motorised blinds, heating, ventilation, security, leak sensing and energy monitoring where useful.
4. Prefer wired infrastructure and local manual control over reliance on Wi-Fi or cloud services.
5. Keep serviceable electronics accessible in the technical room or in documented accessible locations.
6. Avoid unnecessary dependence on a single manufacturer, particularly for luminaires and core wiring.
7. Preserve the airtight layer of the timber-frame envelope.
8. Make later alterations practical through a service cavity, accessible roof space and targeted spare conduits.
9. Avoid complexity that offers little day-to-day benefit.

## 3. Design principles

- **Design functions and zones before products.** Fix what each room needs before selecting controllers or luminaires.
- **Separate power, control and logic conceptually.** The automation server decides; output modules switch or dim; power supplies energise loads.
- **Use open standards where they add value.** DALI is a lighting protocol; KNX is a wider building-control standard. Neither requires proprietary luminaires from one vendor.
- **Retain graceful operation.** Essential lights and blinds should remain locally operable if the central server, network or internet is unavailable.
- **Do not assume one cable size fits every 24 V load.** Calculate each circuit from load, route length, conductor arrangement and allowed voltage drop.
- **Document everything.** Label both ends of every cable and retain as-built drawings, addresses, configuration backups and spare-part details.

## 4. Architecture options

### 4.1 Loxone

Loxone provides an integrated automation “brain” in the Miniserver. Extensions add inputs, relays, Tree devices, DALI, dimming and other functions. The Miniserver does not supply lighting power: it receives inputs, runs logic and commands output modules. Separate protected 24 V DC power supplies energise the Miniserver, relevant modules, sensors and/or 24 V lighting.

**Strengths**

- cohesive configuration and good whole-house logic;
- convenient integration of lighting, blinds, heating, ventilation and security;
- suitable for a central technical-room architecture;
- supports standard relays and interfaces such as DALI and Modbus.

**Risks/trade-offs**

- significant lock-in if Tree/Air field devices and proprietary extensions are used throughout;
- replacement of the Miniserver would require recreation of automation logic;
- an open-protocol design requires more deliberate engineering than a standard all-Loxone installation.

**Best-fit use here:** Loxone may serve as the automation layer while lighting and plant interfaces use open standards where practical. Standard push-buttons, power supplies and luminaires should be preferred where this does not compromise the design.

### 4.2 KNX

KNX is a multi-vendor building-automation standard covering lighting, blinds, HVAC, sensors and user interfaces. It is more decentralised than a Miniserver-centric design.

**Strengths**

- wide multi-manufacturer ecosystem;
- robust wired operation and reduced dependence on one central brain;
- strong long-term fit for blinds, keypads, sensors and HVAC;
- commonly paired with DALI for lighting.

**Risks/trade-offs**

- higher design, commissioning and component cost;
- requires competent KNX design and commissioning;
- can be excessive if only simple lighting automation is required.

**Best-fit use here:** strongest option if long-term vendor independence and full-building automation justify the premium.

### 4.3 DALI / DALI-2

DALI is primarily a digital lighting-control standard, not a complete whole-house automation system. A DALI application controller or gateway commands addressed drivers. Tunable white normally requires suitable device-type support and compatible drivers/luminaires.

**Strengths**

- lighting-focused, addressable and multi-vendor;
- supports individual/group control, dimming, scenes and suitable tunable-white equipment;
- reduces the need for a separate switched home run for every addressed fitting in distributed-driver designs;
- integrates with Loxone, KNX and other supervisory systems through gateways.

**Risks/trade-offs**

- ordinary 24 V LEDs do not connect directly to the DALI bus; compatible drivers or decoders are required;
- DALI does not by itself solve blinds, HVAC or general automation;
- driver location and power topology must be decided early.

**Best-fit use here:** selected main living areas where scenes, grouping and tunable white are genuinely useful.

### 4.4 Recommended hybrid

```text
Incoming mains
      |
Consumer unit and protection
      |
      +-- conventional 230 V lighting and sockets
      +-- blind motors / blind actuators
      +-- DALI drivers and luminaires in selected areas
      +-- local 24 V supplies/controllers for LED strips
      +-- protected 24 V control supplies
                         |
              automation controller
              /        |          \
        wired inputs   DALI     blinds/HVAC
```

The detailed choice between Loxone and KNX remains open. The infrastructure should preserve options until the functional schedules and installer proposals can be compared.

## 5. Lighting strategy

### 5.1 Room-by-room approach

| Area | Provisional strategy |
|---|---|
| Kitchen / living / dining | DALI or selected 24 V tunable-white lighting; multiple scene-capable zones |
| Bedrooms | Standard dimmable lighting; separate bedside/reading lights and controls |
| Bathrooms | Warm-white or dimmable conventional lighting; separate mirror and optional low-level night light |
| Hallways | Simple lighting with presence control and night-level behaviour |
| Utility / technical room | Conventional, dependable switched lighting independent of complex scenes |
| Decorative strips / coves / joinery | Local 24 V drivers/controllers near accessible load locations |
| Exterior | Conventional 230 V lighting unless a specific feature justifies another method |

### 5.2 Functional zoning

Define each separately controlled group before wiring. The open-plan area may include:

- kitchen downlights;
- island pendants;
- under-cabinet task lighting;
- pantry lighting;
- dining pendant;
- living-room ambient lighting;
- cove or feature lighting;
- optional low-level night path.

Software scenes can combine these zones, avoiding a wall full of switches. Likely scenes include Cooking, Dining, Relaxing, Movie, Cleaning, Night and All Off.

### 5.3 User controls

- Use wired momentary push-buttons or bus keypads rather than making wireless controls primary.
- A short press may toggle a zone; a long press may dim; a dedicated button may recall a scene.
- Avoid cryptic multi-press behaviour for everyday functions.
- Door controls should provide obvious room lighting and All Off functions.
- Every bedroom should have controls at the door and both sides of the bed.
- Bedside controls should cover the relevant reading light, main-room lights, All Off and optionally blinds and a Good Night scene.
- Presence automation should assist rather than fight manual control.

### 5.4 Luminaire independence

Do not assume every LED luminaire is 24 V. Domestic products may be 230 V with an integral driver, 24 V constant-voltage, or constant-current with a separate driver. The final luminaire schedule must record voltage/current type, driver, dimming protocol, colour temperature, power, emergency requirements and replaceability.

Standardising electrical interfaces where practical is more useful than mandating one luminaire manufacturer. Decorative fittings may have limited 24 V or tunable-white availability, strengthening the case for a hybrid design.

## 6. Motorised blinds

- Provide a dedicated cable/home run or correctly designed bus arrangement for every blind motor.
- Record window, blind type, motor type, voltage, direction-control method, current, local isolation and cable route.
- Coordinate head-box space and access with the window/blind supplier before the frame is closed.
- Provide door and bedside control where useful, plus central scenes such as Good Night, Away, Summer Shading and All Open.
- Preserve local operation if the automation server fails.
- Interlock opposing directions and use actuators suited to the selected motor.
- Weather-dependent external shading may require wind, rain, sun and temperature inputs.

The motor voltage and control method remain open; they must be agreed with the blind supplier before first-fix wiring.

## 7. Technical room

Allow substantially more wall and cabinet space than a conventional house. Likely functions include:

- consumer unit(s), isolation, protective devices and surge protection;
- automation cabinet with controller, input/output modules, relays and gateways;
- segregated 24 V DC control power supplies;
- any central lighting supplies/controllers that remain in the final design;
- blind actuators;
- network rack, router, switches, patch panels and UPS where required;
- labelled terminals, cable management and spare capacity;
- ventilation and heat-dissipation allowance;
- accessible documentation and configuration backups.

If central 24 V lighting survives in selected zones, use multiple protected supplies or fault domains so one failure does not black out the whole house. Do not casually parallel supplies. Provide circuit-level protection, suitable DC switching/protection and clear isolation under the final engineer's design.

Technical-room lighting should be on a simple circuit that remains usable while automation cabinets are being serviced.

## 8. Wiring philosophy

### 8.1 Platform-neutral infrastructure

The useful neutral elements are:

- power and control cables sized for their actual functions;
- accessible routes and junction points;
- dedicated cables to blinds;
- structured Ethernet to data outlets, Wi-Fi access points, cameras and TVs;
- suitable wired control cable to switch and sensor positions;
- spare conduits and pull cords;
- generous cabinets and labelled terminals.

Switch/bus wiring is not completely platform-neutral: Loxone Tree, KNX TP and simple volt-free push-buttons have different requirements. The platform should therefore be narrowed before first fix, or conduits should allow replacement.

### 8.2 Centralised versus distributed lighting

**Fully centralised 24 V PWM** places power supplies and dimmers in the technical room, with multi-core power home runs to every zone. It makes electronics accessible but creates large cable bundles and voltage-drop constraints.

**Distributed drivers/DALI** places drivers at luminaires or documented accessible ceiling/joinery locations. It reduces heavy low-voltage home runs and widens luminaire options, but leaves service electronics away from the main cabinet.

**Conventional 230 V** is simplest and offers the widest fitting choice. With suitable dimmers or DALI drivers it can still participate in scenes and automation.

**Decision:** use the hybrid allocation in Section 5 unless a detailed costed design proves a whole-house alternative worthwhile.

### 8.3 Separation and resilience

- Maintain required segregation between mains, SELV/control, data and other services.
- Do not presume CAT6 is acceptable for every proprietary control bus or sensor; confirm manufacturer and regulatory requirements.
- Do not use spare cores for unrelated circuits without an approved design.
- Provide conventional fallback behaviour for essential functions.
- Keep moisture-monitoring or other specialist safety systems separate where independence is desired.

## 9. Timber-frame conduit and service-cavity strategy

The house is single-storey with an accessible roof space. The preferred construction arrangement is a **40–50 mm internal service cavity** between plasterboard and the airtight/vapour-control layer, subject to the timber-frame designer's details.

### Use conduit for

- wall switches and keypads;
- data outlets, TVs, speakers, cameras and access points;
- difficult or inaccessible locations;
- kitchen island and floor penetrations;
- external doors, gates and outbuildings;
- blind heads where replacement access is valuable;
- backbone routes from the technical room into the roof space and to distant areas;
- spare routes to important rooms and future technology positions;
- cables cast into concrete or otherwise inaccessible.

### Direct cabling may be suitable for

- accessible roof-space routes;
- ordinary ceiling-light runs where replacement remains practical;
- short, accessible service-cavity runs;
- fixed plant feeds designed to remain accessible.

### Installation requirements

- Preserve the airtight layer; seal all necessary penetrations using the approved system.
- Coordinate drilling/notching with the structural designer and timber-frame supplier.
- Use smooth, generous bends and accessible draw points; avoid overfilled conduits.
- Leave pull cords and cap empty conduits.
- Photograph and dimension every route before lining.
- Fire-stop penetrations and maintain acoustic/fire compartments.
- Keep cables clear of insulation/heat sources or account for derating.

Targeted empty conduits are more valuable than forcing every accessible cable into containment.

## 10. Voltage drop and 24 V design

Voltage drop is a principal constraint for central 24 V lighting. For a two-conductor copper circuit, an initial estimate is:

```text
Voltage drop = current × (2 × one-way length × conductor resistivity / area)
```

The return arrangement is more complex for multi-channel common-anode PWM lighting because the common conductor may carry the combined channel current. Connections, temperature and driver limits also matter.

Illustrative values discussed for a **1 V design limit** were:

| One-way length | Approx. maximum at 1.5 mm² | Approx. maximum at 2.5 mm² |
|---:|---:|---:|
| 10 m | 105 W at 24 V | 174 W at 24 V |
| 20 m | 52 W | 87 W |
| 25 m | 42 W | 70 W |
| 30 m | 35 W | 58 W |
| 40 m | — | 44 W |

These figures are design illustrations, not cable ratings or approval to install. Final calculations must include actual conductor resistance, installation method, permissible drop, protective-device operation, terminals, common-conductor loading and the luminaire/driver manufacturer's limits.

For long or high-power strips:

- divide the strip into smaller feeds;
- locate an accessible supply/controller nearer the load;
- use larger conductors;
- inject power at manufacturer-approved points or feed both ends where permitted;
- consider a different system voltage/product topology if appropriate.

A 35 m run can be workable for a small luminaire but poor for a high-power strip. Route length alone never determines the answer.

## 11. Cable recommendations

These are design intents only; the final cable schedule belongs to the electrical designer.

| Function | Provisional intent |
|---|---|
| Conventional lighting | Cable selected for circuit, protection, dimming/driver and installation method |
| DALI lighting | Mains/driver power plus compliant DALI bus arrangement to the final topology |
| Single-colour 24 V | Two power conductors sized from load and length |
| Tunable-white central PWM | Common plus two channel conductors, sized including common loading |
| RGBW central PWM | Typically common plus four channels; calculate combined common current |
| Blind motors | Dedicated cable suited to selected motor and actuator |
| Switches/sensors | Manufacturer-approved bus or multicore control cable, preferably replaceable in conduit |
| Network/CCTV/AP/TV | Structured cabling to a central patch location; provide PoE capacity where appropriate |

The earlier proposal to install **5-core 2.5 mm² to every internal light** was a conservative option for a fully centralised PWM design, not the final blanket recommendation. It is stiff, bulky, awkward at small fittings and unnecessary for conventional or distributed-driver circuits. Use it only where the final calculated circuit and termination design justify it.

Where a heavy central cable feeds a small fitting, an accessible junction point and a suitable short flexible tail may ease termination, subject to the electrical design and product requirements.

## 12. Future-proofing

- Install a service cavity and retain roof-space access.
- Provide several large backbone conduits between the technical room and roof space.
- Provide spare conduits to the kitchen island, main TV/media position, external doors/gates, roof, garage/outbuildings and opposite end of the house.
- Allow spare cabinet space, DIN rail, terminals, network ports and power capacity.
- Run structured cable to likely Wi-Fi, camera, TV, desk and plant positions.
- Use deep back boxes and replaceable control wiring where possible.
- Keep open protocols between subsystems where they offer a practical replacement path.
- Retain configuration exports, passwords, licences, source files and commissioning records locally.
- Buy strategic spares only after the final product family is selected.
- Do not over-wire easy-to-reach ceiling areas merely to predict every future idea; accessibility itself is valuable future-proofing.

## 13. Decisions and current direction

### Adopt as design basis

- single central technical room with generous capacity;
- wired primary controls;
- room-by-room lighting zones and software scenes;
- bedside lighting controls in every bedroom;
- motorised-blind integration;
- service cavity plus roof-space distribution in the timber frame;
- targeted conduits and spare backbone routes rather than conduit around every accessible cable;
- hybrid lighting rather than centralised 24 V throughout;
- open interfaces and replaceable infrastructure where practical;
- circuit-by-circuit voltage-drop calculation for every retained 24 V run.

### Do not treat as decided

- Loxone versus KNX as the main automation platform;
- exact blind motors and control voltage;
- exact luminaire and driver families;
- which open-plan zones genuinely need tunable white;
- final cable types, sizes and protection;
- exact technical-room cabinet count and layout.

## 14. Open questions

1. Which country and electrical standard will govern the installation?
2. What is the final floor plan, technical-room position and measured route length to every point?
3. Is a 40–50 mm service cavity confirmed throughout relevant walls and ceilings?
4. Which rooms need tunable white rather than simple warm-white dimming?
5. Which decorative fittings are essential, and what power/driver interfaces do they require?
6. Is Loxone's simpler integration worth its ecosystem dependence, or does KNX justify its higher cost?
7. Where will DALI drivers be located, and will every driver remain accessible?
8. What blind supplier, motor type and control interface will be used?
9. Which functions must survive controller or network failure?
10. Are presence, daylight, window, humidity, CO₂ and leak sensors required, and where?
11. What exterior, gate, garage, EV, solar, battery, heat-pump, MVHR and irrigation integrations are anticipated?
12. What cabinet heat load, ventilation, UPS and surge-protection strategy is required?
13. What lighting budget and automation/commissioning budget are acceptable?

## 15. Next steps

1. **Freeze the architectural coordination plan.** Confirm room names, furniture, beds, doors, blinds, joinery, ceiling details and technical-room position.
2. **Create a lighting-zone schedule.** Record each zone's purpose, luminaire type, load, dimming, colour temperature and scene membership.
3. **Create switch and sensor plans.** Mark door, bedside and circulation controls and define simple user actions.
4. **Create a blind schedule.** Select motors and document cable/control requirements before first fix.
5. **Measure routes.** Calculate real technical-room-to-load lengths, including rises, drops and routing constraints.
6. **Choose the architecture.** Obtain comparable proposals for Loxone-led hybrid and KNX/DALI hybrid systems, including programming, licences, handover and support.
7. **Engineer the circuits.** Have the electrical designer select cables, containment, protection, segregation, voltage-drop limits and fault domains.
8. **Design the technical room.** Produce cabinet elevations, terminal plans, heat calculations, network layout and spare-capacity allowance.
9. **Coordinate timber-frame first fix.** Agree service cavity, penetrations, conduit bends, pull boxes, airtight seals, fire stopping and photographic records.
10. **Prototype one room.** Test the selected keypad, dimming quality, tunable-white behaviour, low-level performance and failure modes before committing house-wide.
11. **Produce tender and commissioning documents.** Include point schedules, cable IDs, functional descriptions, scene matrix, test sheets and as-built requirements.

## 16. Required design deliverables

Before installation, request the following:

- annotated floor plan with every light, switch, sensor, blind and data point;
- lighting and luminaire schedule;
- blind/motor schedule;
- cable and conduit schedule with route lengths;
- single-line power and control diagrams;
- technical-cabinet elevations and terminal drawings;
- load, voltage-drop, protection and heat calculations;
- automation functional description and scene matrix;
- network/IP and addressing schedule;
- failure-mode and manual-override description;
- test, commissioning, backup and handover plan;
- final labelled as-built drawings and configuration files.

---

**Design conclusion:** Preserve flexibility in the building fabric and wiring, but keep the installed system proportionate. A well-documented hybrid system should provide most of the useful automation benefits with substantially less cable, cabinet space, risk and specialist dependence than whole-house centralised 24 V lighting.
