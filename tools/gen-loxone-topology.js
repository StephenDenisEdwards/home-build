#!/usr/bin/env node
/*
 * Generate a centralised-Loxone wiring-topology diagram.
 *
 * Reuses the existing lighting layout (real House-plan.png background + the
 * fully-qualified S/X/L tokens the user positioned) and overlays:
 *   - a central cabinet node (Miniserver + dimmers + PSUs) in R1.05 Pantry
 *   - layer "24 V DC zone cables": ONE cable per gang/zone from the spec;
 *     fittings joined by `+` share the cable (daisy-chained), `|` = new cable
 *   - layer "Loxone Tree bus": daisy-chained Tree through the switches (Sn)
 *
 * Zones are read from home-lighting-specification-raw.txt (source of truth).
 * Topology: everything dims centrally; only low-voltage 24 V DC and the Tree
 * bus leave the cabinet.
 *
 * Usage:
 *   node tools/gen-loxone-topology.js home-lighting-layout.drawio loxone-wiring-topology.drawio
 */
const fs = require('fs');

const srcFile = process.argv[2] || 'home-lighting-layout.drawio';
const outFile = process.argv[3] || 'loxone-wiring-topology.drawio';

let xml = fs.readFileSync(srcFile, 'utf8');

// ---- parse token cells: id + label ------------------------------------
const unescape = s => s
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

const cellRe = /<mxCell id="([^"]+)" value="([^"]*)"[^>]*vertex="1"/g;
const TOKEN = /^(R\d\.\d{2}|T\d\.\d{2})\.(S|X|L)(\d+)/; // anchored: real qualified token

const switches = [];   // Tree inputs (ids)
const fittings = [];    // 24 V DC loads (ids)
const geo = {};         // id -> {x,y,w,h}
const tokenId = {};     // normalized token "R1.04.X2" -> cell id
let cabinetAnchor = null; // id of R1.05.X1 to position the cabinet near it

// capture id + value + the following mxGeometry for every vertex cell
const vtxRe = /<mxCell id="([^"]+)" value="([^"]*)"[^>]*vertex="1"[^>]*>\s*<mxGeometry x="([\d.-]+)" y="([\d.-]+)" width="([\d.-]+)" height="([\d.-]+)"/g;

let m;
while ((m = vtxRe.exec(xml)) !== null) {
  const id = m[1];
  const label = unescape(m[2]).replace(/<[^>]+>/g, '').trim();
  geo[id] = { x: +m[3], y: +m[4], w: +m[5], h: +m[6] };
  const t = TOKEN.exec(label);
  if (!t) continue;
  const norm = `${t[1]}.${t[2]}${t[3]}`;
  tokenId[norm] = id;
  if (t[2] === 'S') switches.push(id);
  else fittings.push(id);
  if (norm === 'R1.05.X1') cabinetAnchor = id;
}

// ---- parse zones from the RAW spec (source of truth) ------------------
// Each Sn(...) holds `|`-separated ZONES; within a zone `+`-joined fittings
// share ONE dimmer channel-pair => ONE 24 V DC cable, daisy-chained fitting
// to fitting. `|` starts a new independent zone = a new cable. Mirror
// clauses (Sn == Sm) and @T live OUTSIDE the parentheses and are ignored
// here (they are extra switch positions, not extra DC zones).
const specPath = 'home-lighting-specification-raw.txt';
const specText = fs.readFileSync(specPath, 'utf8');

function normToken(raw, lineArea) {
  const mm = raw.trim().match(/^((?:R\d\.\d{2}|T\d\.\d{2})\.)?(S|X|L)(\d+)$/);
  if (!mm) return null;
  const area = mm[1] ? mm[1].slice(0, -1) : lineArea;
  return `${area}.${mm[2]}${mm[3]}`;
}

const zones = []; // [{ area, fittings:[cellId,...] }]
for (const line of specText.split(/\r?\n/)) {
  if (!line.trim()) continue;
  const parts = line.split('|');
  if (parts.length < 3) continue;
  const area = parts[0].trim();
  const switching = parts.slice(2).join('|').replace(/#.*$/, '');
  let sm;
  const sBlock = /S\d+\s*(?:@\w+\s*)?\(([^)]*)\)/g; // each switch plate's gang list
  while ((sm = sBlock.exec(switching)) !== null) {
    for (const zoneStr of sm[1].split('|')) {            // `|` = new cable
      const cellIds = [];
      for (const fRaw of zoneStr.split('+')) {           // `+` = shared cable
        const norm = normToken(fRaw, area);
        if (norm && (norm.includes('.X') || norm.includes('.L'))) {
          if (tokenId[norm]) cellIds.push(tokenId[norm]);
          else console.warn('WARN: no cell for fitting ' + norm);
        }
      }
      if (cellIds.length) zones.push({ area, fittings: cellIds });
    }
  }
}

// ---- cabinet geometry (near R1.05 Pantry) -----------------------------
let cabX = 960, cabY = 470;
if (cabinetAnchor && geo[cabinetAnchor]) {
  cabX = Math.round(geo[cabinetAnchor].x - 40);
  cabY = Math.round(geo[cabinetAnchor].y - 60);
}
const CAB_W = 150, CAB_H = 70;
// store cab geometry so edge routing can use it
geo['cab'] = { x: cabX, y: cabY, w: CAB_W, h: CAB_H };

// ---- build overlay cells ----------------------------------------------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const cabinetVal = esc('<b>Central cabinet</b> (R1.05)<br>Loxone Miniserver Gen 2<br>9–10 × RGBW 24 V Dimmer (Tree)<br>2–3 × 24 V DC PSU');

let cells = '';

// layers (parent 0). Declared after existing layers; drawio binds by parent id.
cells += `                <mxCell id="lay_dc" value="24 V DC zone cables (per gang)" parent="0"/>\n`;
cells += `                <mxCell id="lay_tree" value="Loxone Tree bus (to switches)" parent="0"/>\n`;

// cabinet node lives ON a layer (parent must be a layer id, NOT "0", or
// draw.io treats it as a layer and drops every edge that targets it).
cells += `                <mxCell id="cab" value="${cabinetVal}" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#263238;strokeColor=#000000;strokeWidth=2;fontColor=#ffffff;fontSize=9;fontStyle=1;align=center;verticalAlign=middle;shadow=1;" parent="lay_dc" vertex="1">\n`;
cells += `                    <mxGeometry x="${cabX}" y="${cabY}" width="${CAB_W}" height="${CAB_H}" as="geometry"/>\n`;
cells += `                </mxCell>\n`;

// ---- geometry helpers -------------------------------------------------
const cx = id => geo[id].x + geo[id].w / 2;
const cy = id => geo[id].y + geo[id].h / 2;
const dist = (a, b) => Math.hypot(cx(a) - cx(b), cy(a) - cy(b));

// nearest-neighbour ordering of node ids, starting from the one closest to `ref`
function chainOrder(ids, refId) {
  const remaining = ids.slice();
  const order = [];
  let cur = refId;
  while (remaining.length) {
    let bi = 0, bd = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const d = dist(cur, remaining[i]);
      if (d < bd) { bd = d; bi = i; }
    }
    cur = remaining.splice(bi, 1)[0];
    order.push(cur);
  }
  return order;
}

// one orthogonal segment A->B (horizontal at A's height, then vertical into B)
let segId = 0;
function seg(style, layer, aId, bId) {
  const ax = cx(aId), ay = cy(aId), bx = cx(bId), by = cy(bId);
  return `                <mxCell id="w${segId++}" style="${style}" parent="${layer}" source="${aId}" target="${bId}" edge="1">\n` +
         `                    <mxGeometry relative="1" as="geometry">\n` +
         `                        <mxPoint x="${Math.round(ax)}" y="${Math.round(ay)}" as="sourcePoint"/>\n` +
         `                        <mxPoint x="${Math.round(bx)}" y="${Math.round(by)}" as="targetPoint"/>\n` +
         `                        <Array as="points"><mxPoint x="${Math.round(bx)}" y="${Math.round(ay)}"/></Array>\n` +
         `                    </mxGeometry>\n` +
         `                </mxCell>\n`;
}

// 24 V DC: ONE cable per ZONE — cabinet -> nearest fitting, then daisy-chain
// through the rest of that zone (fittings joined by `+` share the cable).
const dcStyle = 'endArrow=none;html=1;strokeColor=#e8873a;strokeWidth=2;rounded=0;edgeStyle=orthogonalEdgeStyle;jettySize=auto;opacity=90;';
let dcCables = 0, dcLoads = 0;
for (const z of zones) {
  const order = chainOrder(z.fittings, 'cab');
  let prev = 'cab';
  for (const fid of order) { cells += seg(dcStyle, 'lay_dc', prev, fid); prev = fid; }
  dcCables++; dcLoads += z.fittings.length;
}

// Loxone Tree: a daisy-chained bus (free topology) through the switch
// positions — cabinet -> nearest Touch -> next -> ... (not home-runs).
const treeStyle = 'endArrow=none;html=1;strokeColor=#2e7d32;strokeWidth=2;dashed=1;rounded=0;edgeStyle=orthogonalEdgeStyle;jettySize=auto;opacity=90;';
const sOrder = chainOrder(switches, 'cab');
let sprev = 'cab';
for (const sid of sOrder) { cells += seg(treeStyle, 'lay_tree', sprev, sid); sprev = sid; }

// small topology legend
const legLines = [
  '<b>Centralised Loxone — wiring topology</b>',
  'All dimming is central (in the cabinet).',
  '',
  '\u2014 orange: 24 V DC zone cable (one per gang)',
  '   fittings joined by + share the cable',
  '   (daisy-chained, common + warm + cool)',
  '- - green: Loxone Tree bus, daisy-chained',
  '   through the switch positions (Touch)',
  '',
  'Source of truth: home-lighting-specification-raw.txt',
  '230 V mains stays inside the cabinet.',
  '',
  'DC zone cables: ' + dcCables + '  ·  fittings fed: ' + dcLoads,
  'Switch positions on Tree: ' + switches.length,
];
const legVal = esc(legLines.join('\n'));
cells += `                <mxCell id="topo_legend" value="${legVal}" style="rounded=1;whiteSpace=wrap;html=1;align=left;verticalAlign=top;fillColor=#fff8e1;strokeColor=#e8873a;strokeWidth=2;fontSize=10;spacing=6;" parent="lay_dc" vertex="1">\n`;
cells += `                    <mxGeometry x="1251" y="520" width="280" height="230" as="geometry"/>\n`;
cells += `                </mxCell>\n`;

// ---- inject before </root> --------------------------------------------
xml = xml.replace('</root>', cells + '            </root>');

fs.writeFileSync(outFile, xml, 'utf8');
console.log(`Wrote ${outFile}: ${dcCables} DC zone cables feeding ${dcLoads} fittings, Tree bus through ${switches.length} switches, cabinet at (${cabX},${cabY}).`);
