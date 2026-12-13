#!/usr/bin/env node
/*
 * Generate the 24 V DC luminaire CABLE SCHEDULE from the raw lighting spec.
 *
 * One cable run = one gang/zone in the spec: fittings joined by `+` share a
 * single 24 V DC cable (daisy-chained), `|` starts a new cable. Each run is
 * listed as   Cabinet -> <fitting> -> <fitting> -> ...
 *
 * Source of truth: spec/home-lighting-specification.txt
 *
 * Usage:  node tools/gen-cable-schedule.js [rawSpec] [outMd]
 */
const fs = require('fs');

const specPath = process.argv[2] || 'spec/home-lighting-specification.txt';
const outFile  = process.argv[3] || 'lighting-cable-schedule.md';
const CABINET  = 'Cabinet (R1.05)';

const specText = fs.readFileSync(specPath, 'utf8');

function normToken(raw, lineArea) {
  const m = raw.trim().match(/^((?:R\d\.\d{2}|T\d\.\d{2})\.)?(S|X|L)(\d+)$/);
  if (!m) return null;
  const area = m[1] ? m[1].slice(0, -1) : lineArea;
  return { qual: `${area}.${m[2]}${m[3]}`, kind: m[2] };
}

// { area, name, zoneIndex, fittings:[qual...] }
const cables = [];
for (const line of specText.split(/\r?\n/)) {
  if (!line.trim()) continue;
  const parts = line.split('|');
  if (parts.length < 3) continue;
  const area = parts[0].trim();
  const name = parts[1].trim();
  const switching = parts.slice(2).join('|').replace(/#.*$/, '');
  let sm; const sBlock = /S\d+\s*(?:@\w+\s*)?\(([^)]*)\)/g;
  let zoneIdx = 0;
  while ((sm = sBlock.exec(switching)) !== null) {
    for (const zoneStr of sm[1].split('|')) {
      const fits = [];
      for (const fRaw of zoneStr.split('+')) {
        const t = normToken(fRaw, area);
        if (t && (t.kind === 'X' || t.kind === 'L')) fits.push(t.qual);
      }
      if (fits.length) { zoneIdx++; cables.push({ area, name, zoneIdx, fittings: fits }); }
    }
  }
}

// number cables C01..Cnn in spec order
const rows = cables.map((c, i) => {
  const id = 'C' + String(i + 1).padStart(2, '0');
  const run = [CABINET, ...c.fittings].join(' \u2192 ');
  return { id, area: c.area, name: c.name, count: c.fittings.length, run, fittings: c.fittings };
});

const totalFittings = rows.reduce((s, r) => s + r.count, 0);

// ---- build markdown ---------------------------------------------------
let md = '';
md += '# 24 V DC Luminaire Cable Schedule\n\n';
md += `Derived from \`${specPath}\` (source of truth). Centralised Loxone design: `;
md += 'every gang/zone is **one 24 V DC cable** home-run from the central cabinet; ';
md += 'fittings joined by `+` in the spec share that cable and are **daisy-chained** ';
md += '(common + warm + cool). `|` in the spec starts a new independent cable.\n\n';
md += `**Cabinet location:** ${CABINET}. `;
md += `**Total DC cables:** ${rows.length}. **Total luminaires fed:** ${totalFittings}.\n\n`;

md += '## Cable runs\n\n';
md += '| Cable | Room / area | Luminaires | Run (daisy-chain from cabinet) |\n';
md += '|-------|-------------|:----------:|--------------------------------|\n';
for (const r of rows) {
  md += `| ${r.id} | ${r.area} ${r.name} | ${r.count} | ${r.run} |\n`;
}

md += '\n## Runs (plain list)\n\n';
for (const r of rows) md += `- **${r.id}** — ${r.run}\n`;

md += '\n## Notes\n\n';
md += '- Each row is a single physical cable leaving the cabinet.\n';
md += '- Order of luminaires along a run is the spec order; the installer may re-sequence the daisy-chain to suit the shortest physical route (connectivity is unchanged).\n';
md += '- Cable type: low-voltage 24 V DC (common + warm-white + cool-white) to passive tunable-white LED loads. No mains at the fitting.\n';
md += '- Switches are **not** in this schedule: they sit on the Loxone Tree bus (daisy-chained), documented separately.\n';

fs.writeFileSync(outFile, md, 'utf8');
console.log(`Wrote ${outFile}: ${rows.length} cables, ${totalFittings} luminaires.`);
