// v2: draw.io plan with the REAL House-plan.png as a locked background layer,
// room-number chips + switch/light tokens (from spec) on an editable layer above.
const fs = require('fs');
const path = require('path');

const IMG = process.argv[2];
const OUT = process.argv[3] || 'home-lighting-layout.drawio';
const K = 1.6; // canvas scale vs original plan pixels

const imgBytes = fs.readFileSync(IMG);
const b64 = imgBytes.toString('base64');
const IMG_W = 763, IMG_H = 992;              // known natural size
const dataUri = `data:image/png,${b64}`;

const esc = s => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Room anchors in ORIGINAL plan pixels (763x992), placed over each room.
const rooms = [
  { id:'R1.08', name:"Oliver's Bedroom",  cx:215, cy:345, S:['S1','S2·T·≡'], X:['X1'], L:['L1'] },
  { id:'R1.10', name:'Wardrobe Room ?',    cx:330, cy:352, S:['S1'], X:['X1'], L:['L1','L2'] },
  { id:'R1.07', name:'Main Bathroom',      cx:420, cy:345, S:['S1'], X:['X1','X2','X3'], L:['L1','L2'] },
  { id:'R1.06', name:"Steve's Bedroom",    cx:565, cy:340, S:['S1','S2·T·≡'], X:['X1'], L:['L1'] },
  { id:'R1.09', name:"Markéta's Bedroom",  cx:240, cy:500, S:['S1','S2·T·≡'], X:['X1','X2','X3','X4'], L:['L1'] },
  { id:'R1.11', name:'Bedroom Hallway',    cx:365, cy:440, S:['S1','S2·≡'], X:['X1'], L:[] },
  { id:'R1.04', name:'Living + Kitchen',   cx:585, cy:530, S:['S1','S2','S3·≡'], X:['X1','X2','X3','X4'], L:['L1','L2','L3'], F:['T1.01.X1','T1.01.X2','T1.01.X3','T1.01.X4','T1.01.X5'] },
  { id:'R1.05', name:'Pantry ?',           cx:470, cy:575, S:['S1'], X:['X1'], L:[] },
  { id:'R1.01', name:'Entrance hall',      cx:515, cy:825, S:['S1','S2·≡','S3·≡'], X:['X1','X2'], L:['L1','L2'] },
  { id:'R1.03', name:'Entrance Bathroom',  cx:630, cy:795, S:['S1'], X:['X1'], L:[] },
  { id:'R1.02', name:'Utility / Technical',cx:600, cy:880, S:['S1'], X:['X1'], L:[] },
  { id:'T1.01', name:'Terrace (from R1.04.S1==S3)', cx:280, cy:660, S:[], X:['X1','X2','X3','X4','X5'], L:[] },
];

let uid = 100;
const nid = () => 'n' + (uid++);
let bgCells = '';
let tkCells = '';

// Background: locked image
bgCells += `        <mxCell id="bgimg" value="" style="shape=image;imageAspect=0;aspect=fixed;verticalLabelPosition=bottom;verticalAlign=top;image=${dataUri};" vertex="1" parent="bg">\n`;
bgCells += `          <mxGeometry x="0" y="0" width="${(IMG_W*K).toFixed(0)}" height="${(IMG_H*K).toFixed(0)}" as="geometry" />\n        </mxCell>\n`;

function token(px, py, kind, label) {
  let style;
  if (kind === 'S') style = 'rounded=1;arcSize=25;whiteSpace=wrap;html=1;fillColor=#d5e8d4;strokeColor=#2e7d32;fontSize=8;fontStyle=1;opacity=95;';
  else if (kind === 'X') style = 'ellipse;whiteSpace=wrap;html=1;fillColor=#fff2cc;strokeColor=#c99700;fontSize=8;fontStyle=1;opacity=95;';
  else if (kind === 'F') style = 'ellipse;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;fontSize=8;fontStyle=1;dashed=1;opacity=95;';
  else style = 'ellipse;whiteSpace=wrap;html=1;fillColor=#ffe0b2;strokeColor=#d79b00;fontSize=8;fontStyle=1;opacity=95;';
  const TS = 34;
  return `        <mxCell id="${nid()}" value="${esc(label)}" style="${style}" vertex="1" parent="tokens">\n`
       + `          <mxGeometry x="${px.toFixed(0)}" y="${py.toFixed(0)}" width="${TS}" height="${TS}" as="geometry" />\n        </mxCell>\n`;
}

for (const r of rooms) {
  const cx = r.cx * K, cy = r.cy * K;
  // room chip
  tkCells += `        <mxCell id="${esc(r.id)}" value="${esc('<b>'+r.id+'</b> '+r.name)}" style="rounded=1;arcSize=40;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=#1565c0;strokeWidth=2;fontSize=10;fontColor=#0d47a1;spacing=2;opacity=92;" vertex="1" parent="tokens">\n`;
  tkCells += `          <mxGeometry x="${(cx-58).toFixed(0)}" y="${(cy-13).toFixed(0)}" width="116" height="26" as="geometry" />\n        </mxCell>\n`;
  // tokens fan out below chip — every reference is FULLY QUALIFIED (Area.Token).
  // Local S/X/L get the room's area id; foreign refs (F) are already qualified.
  const qualify = t => `${r.id}.${t}`;
  const list = [
    ...r.S.map(t=>['S', qualify(t)]),
    ...r.X.map(t=>['X', qualify(t)]),
    ...r.L.map(t=>['L', qualify(t)]),
    ...(r.F||[]).map(t=>['F', t]),
  ];
  const cols = 3, PITCH = 38;
  list.forEach((t, i) => {
    const c = i % cols, row = Math.floor(i / cols);
    const px = cx - 58 + c * PITCH;
    const py = cy + 16 + row * PITCH;
    tkCells += token(px, py, t[0], t[1]);
  });
}

// Legend (to the right of the plan)
const legX = IMG_W * K + 30;
let ly = 40;
tkCells += `        <mxCell id="legtitle" value="Legend" style="text;html=1;fontSize=14;fontStyle=1;align=left;" vertex="1" parent="tokens"><mxGeometry x="${legX}" y="${ly}" width="240" height="24" as="geometry"/></mxCell>\n`;
ly += 34;
const legendItems = [
  ['S','#d5e8d4','#2e7d32','rounded=1;arcSize=25;', 'Switch plate (Sn)'],
  ['X','#fff2cc','#c99700','ellipse;', 'Ceiling light (X)'],
  ['L','#ffe0b2','#d79b00','ellipse;', 'Other light (L)'],
  ['X','#dae8fc','#6c8ebf','ellipse;dashed=1;', 'Cross-area ref (foreign fixture)'],
];
for (const [sym,fill,stroke,shape,desc] of legendItems) {
  tkCells += `        <mxCell id="${nid()}" value="${sym}" style="${shape}whiteSpace=wrap;html=1;fillColor=${fill};strokeColor=${stroke};fontSize=9;fontStyle=1;" vertex="1" parent="tokens"><mxGeometry x="${legX}" y="${ly}" width="26" height="26" as="geometry"/></mxCell>\n`;
  tkCells += `        <mxCell id="${nid()}" value="${esc(desc)}" style="text;html=1;align=left;verticalAlign=middle;fontSize=11;" vertex="1" parent="tokens"><mxGeometry x="${legX+34}" y="${ly}" width="220" height="26" as="geometry"/></mxCell>\n`;
  ly += 36;
}
const notes = [
  'All refs are FULLY QUALIFIED: Area.Token',
  '(e.g. R1.04.S1, T1.01.X1).',
  '≡  = two-/multi-way (== in spec)',
  '·T = side-table height (@T)',
  '~  = dimmed (add where needed)',
  '',
  'Background = real House-plan.png',
  '(locked layer "Plan").',
  'Tokens are pre-placed per spec near',
  'each room — drag onto the exact',
  'fixture / switch positions.',
  'Copy a token to add more.',
];
ly += 8;
for (const n of notes) {
  tkCells += `        <mxCell id="${nid()}" value="${esc(n)}" style="text;html=1;align=left;verticalAlign=middle;fontSize=11;fontColor=#555555;" vertex="1" parent="tokens"><mxGeometry x="${legX}" y="${ly}" width="260" height="18" as="geometry"/></mxCell>\n`;
  ly += 20;
}

const pageW = Math.ceil(IMG_W*K + 320);
const pageH = Math.ceil(IMG_H*K + 40);

const xml = `<mxfile host="app.diagrams.net" type="device">
  <diagram name="Lighting layout 1.NP" id="lighting-1np">
    <mxGraphModel dx="1000" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${pageW}" pageHeight="${pageH}" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="bg" value="Plan" style="locked=1;" parent="0" />
        <mxCell id="tokens" value="Lighting" parent="0" />
${bgCells}${tkCells}      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
`;

fs.writeFileSync(OUT, xml, 'utf8');
console.log(`Wrote ${OUT} (${xml.length} bytes; image ${b64.length} b64 chars; ${rooms.length} rooms)`);
