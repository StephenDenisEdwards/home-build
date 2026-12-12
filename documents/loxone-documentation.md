# Loxone documentation — references

Links to official and community documentation relevant to this project. Verified 2026-11-15.

## Official (Loxone)

| Topic | Link |
|-------|------|
| Documentation library (720 articles) | https://www.loxone.com/enen/kb/ |
| Loxone Config — introduction | https://www.loxone.com/enen/kb/loxone-config-introduction/ |
| Loxone Config — starting a configuration | https://www.loxone.com/enen/kb/starting-a-configuration/ |
| Software / Config & Programming (33 articles) | https://www.loxone.com/enen/kb/?kb_open=software-config-programming |
| Initial Miniserver setup | https://www.loxone.com/enen/kb/initial-setup-miniserver/ |
| Downloads (Loxone Config, updates) | https://www.loxone.com/enen/support/downloads/ |
| Lighting Controller | https://www.loxone.com/enen/kb/lighting-controller/ |
| RGBW 24 V Dimmer Tree | https://www.loxone.com/enen/kb/rgbw-24v-dimmer-tree/ |
| Touch Tree | https://www.loxone.com/enen/kb/touch-tree/ |

Notes:
- The two Loxone Config articles date from 2016; screenshots and details may be out of date.
- In Loxone Config, clicking **i** on a function block opens its help page.

## `.Loxone` project file format

Loxone does **not** publish the `.Loxone` (XML) project file format. Unofficial sources:

| Source | What it offers |
|--------|----------------|
| [tobsch/lox-config](https://github.com/tobsch/lox-config) | Format notes (`docs/types.md`, `docs/blocks.md`) mapping internal type names to Loxone KB pages; Python tools `loxstat.py` (summarise a config) and `loxcheck.py` (compare against a baseline after edits). |
| [BertCly gist — .Loxone parser](https://gist.github.com/BertCly/57425bfe15ac27f8fd5ae3a245e5677a) | Short Python script listing structure, controls and connections. |

Project patterns (how this repo's configs are built, with XML snippets and workflow):
[`loxone-config-patterns.md`](loxone-config-patterns.md).

Local reference: the sample projects in [`configs/examples/`](../configs/examples/) show how
specific features look in the XML. Always open and check an edited `.Loxone` file in
Loxone Config before sending it to the Miniserver.
