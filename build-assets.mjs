// Generates the profile README's cards in a light and a dark variant from one source.
// Composition follows the gallery-card anatomy of oil-oil/beautify-github-readme;
// palettes are the portfolio site's tokens (src/app/globals.css).
// Run: node build-assets.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "assets");
mkdirSync(out, { recursive: true });

const themes = {
  light: {
    bg: "#f5f6f8", frame: "#dfe4e9", card: "#ffffff", ink: "#101820", ink2: "#3a4753", ink3: "#5a6978",
    rule: "#d3dae1", accent: "#0f7e76", onAccent: "#ffffff", accentSoft: "#e3f2f0", pill: "#e9edf1",
    reject: "#b42318", rejectSoft: "#fdecea", warn: "#b54708",
  },
  dark: {
    bg: "#0b1016", frame: "#1e2a37", card: "#111821", ink: "#e7eef4", ink2: "#b9c5d0", ink3: "#9aaaba",
    rule: "#2a3a4b", accent: "#2dd4bf", onAccent: "#04201d", accentSoft: "#0e2a2b", pill: "#18222d",
    reject: "#f87171", rejectSoft: "#2a1416", warn: "#fbbf24",
  },
};

const SANS = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
const SERIF = `Georgia, 'Times New Roman', serif`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Monospace glyphs are ~0.6em wide, which keeps pill widths predictable without measuring.
function pills(t, items, y, size = 15) {
  let x = 0;
  return items.map(([label, primary]) => {
    const w = Math.round(label.length * size * 0.6 + 28);
    const g = `<g transform="translate(${x} ${y})">
      <rect width="${w}" height="32" rx="16" fill="${primary ? t.accent : t.pill}" ${primary ? "" : `stroke="${t.rule}"`}/>
      <text x="${w / 2}" y="21" text-anchor="middle" font-family="${MONO}" font-size="${size}" font-weight="700" fill="${primary ? t.onAccent : t.ink2}">${esc(label)}</text>
    </g>`;
    x += w + 10;
    return g;
  }).join("\n    ");
}

function frame(t, h) {
  return `<rect x="1" y="1" width="1198" height="${h - 2}" rx="26" fill="${t.bg}" stroke="${t.frame}" stroke-width="2"/>`;
}

// Left column shared by the hero and the project cards.
function titleBlock(t, { eyebrow, name, nameSize = 60, lines, chips, link, h }) {
  const lineY = 160;
  return `<g id="title-block" transform="translate(56 44)">
    <text x="0" y="14" font-family="${MONO}" font-size="15" font-weight="700" letter-spacing="2" fill="${t.accent}">${esc(eyebrow)}</text>
    <line x1="0" y1="34" x2="500" y2="34" stroke="${t.rule}"/>
    <text x="0" y="${34 + nameSize + 8}" font-family="${SANS}" font-size="${nameSize}" font-weight="800" letter-spacing="-1.8" fill="${t.ink}">${esc(name)}</text>
    ${lines.map((l, i) => `<text x="0" y="${lineY + i * 30}" font-family="${SANS}" font-size="22" font-weight="500" fill="${t.ink2}">${esc(l)}</text>`).join("\n    ")}
    ${pills(t, chips, lineY + lines.length * 30 - 6)}
    <line x1="0" y1="${h - 112}" x2="500" y2="${h - 112}" stroke="${t.rule}"/>
    <text x="0" y="${h - 80}" font-family="${MONO}" font-size="16" font-weight="700" fill="${t.ink2}">${esc(link)}</text>
  </g>`;
}

function proofPanel(t, { x, y, w, h, label, badge, body }) {
  const bw = badge ? Math.round(badge.length * 13 * 0.6 + 24) : 0;
  return `<g id="proof" transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" rx="16" fill="${t.card}" stroke="${t.rule}" stroke-width="1.5"/>
    <text x="22" y="34" font-family="${MONO}" font-size="14" font-weight="700" letter-spacing="1.5" fill="${t.ink3}">${esc(label)}</text>
    ${badge ? `<rect x="${w - 22 - bw}" y="16" width="${bw}" height="26" rx="13" fill="${t.accentSoft}"/>
    <text x="${w - 22 - bw / 2}" y="34" text-anchor="middle" font-family="${MONO}" font-size="13" font-weight="700" fill="${t.accent}">${esc(badge)}</text>` : ""}
    <line x1="0" y1="56" x2="${w}" y2="56" stroke="${t.rule}"/>
    ${body}
  </g>`;
}

const svg = (h, title, desc, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${h}" viewBox="0 0 1200 ${h}" role="img" aria-labelledby="title desc">
  <title id="title">${esc(title)}</title>
  <desc id="desc">${esc(desc)}</desc>
  ${inner}
</svg>
`;

function hero(t) {
  const H = 400;
  const rows = [
    ["PulseNote", "In daily clinical use", t.accent],
    ["Onco Scanner", "In clinical validation", t.warn],
    ["Travista OS", "Runs a business end to end", t.accent],
    ["PHOSB website", "Live", t.accent],
  ];
  const body = rows.map(([name, status, dot], i) => {
    const y = 96 + i * 62;
    return `<g transform="translate(22 ${y})">
      <circle cx="7" cy="-6" r="7" fill="${dot}"/>
      <text x="28" y="0" font-family="${SANS}" font-size="21" font-weight="700" fill="${t.ink}">${esc(name)}</text>
      <text x="508" y="0" text-anchor="end" font-family="${MONO}" font-size="16" fill="${t.ink3}">${esc(status)}</text>
      ${i < rows.length - 1 ? `<line x1="0" y1="26" x2="508" y2="26" stroke="${t.rule}" stroke-dasharray="3 5"/>` : ""}
    </g>`;
  }).join("\n    ");
  return svg(H, "MD Abdul Jabbar Adnan, software and AI engineer in Melbourne",
    "My software is in daily use on a children's cancer ward. What is running: PulseNote in daily clinical use, Onco Scanner in clinical validation, Travista OS running a business end to end, PHOSB website live.",
    `${frame(t, H)}
  ${titleBlock(t, {
    eyebrow: "SOFTWARE AND AI ENGINEER · MELBOURNE",
    name: "Adnan",
    nameSize: 72,
    lines: ["My software is in daily use", "on a children's cancer ward."],
    chips: [["Clinical AI", true], ["Full stack", false], ["Swinburne 2026", false]],
    link: "ajadnan.com →",
    h: H,
  })}
  ${proofPanel(t, { x: 608, y: 34, w: 552, h: 332, label: "WHAT IS RUNNING", badge: "DEC 2026", body })}`);
}

function pulsenote(t) {
  const H = 400;
  const body = `
    <text x="22" y="90" font-family="${MONO}" font-size="14" font-weight="700" letter-spacing="1" fill="${t.accent}">THE SERVER WRITES EVERY NUMBER</text>
    <rect x="22" y="102" width="508" height="60" rx="10" fill="${t.accentSoft}"/>
    <text x="40" y="139" font-family="${MONO}" font-size="19" fill="${t.ink}">Hb 6.4 g/dL · 12 Apr · below critical</text>
    <text x="22" y="200" font-family="${MONO}" font-size="14" font-weight="700" letter-spacing="1" fill="${t.ink3}">THE MODEL WRITES THE WORDS</text>
    <rect x="22" y="212" width="508" height="66" rx="10" fill="${t.rejectSoft}"/>
    <text x="40" y="240" font-family="${SANS}" font-size="20" fill="${t.ink2}">Worth repeating the count in <tspan fill="${t.reject}" font-weight="700" text-decoration="line-through">2</tspan> days.</text>
    <text x="40" y="265" font-family="${MONO}" font-size="15" font-weight="700" fill="${t.reject}">REJECTED · CONTAINS A DIGIT</text>
    <text x="22" y="312" font-family="${SANS}" font-size="20" font-weight="700" fill="${t.ink}">This is not an all clear.</text>`;
  return svg(H, "PulseNote: an electronic medical record in daily clinical use",
    "PulseNote is in daily clinical use on the paediatric haematology and oncology ward at Bangladesh Medical University. Example Pulse AI answer with invented data: the server writes the finding Hb 6.4 g/dL, 12 Apr, below critical; the model's sentence containing a digit is rejected; every answer ends: This is not an all clear.",
    `${frame(t, H)}
  ${titleBlock(t, {
    eyebrow: "HEALTHCARE · FLAGSHIP",
    name: "PulseNote",
    lines: ["Electronic medical record on a paediatric", "cancer ward. Web and Android."],
    chips: [["In daily clinical use", true], ["FHIR R4", false]],
    link: "pulse-note.com →",
    h: H,
  })}
  ${proofPanel(t, { x: 608, y: 34, w: 552, h: 332, label: "PULSE AI · ONE ANSWER, TWO AUTHORS", badge: "INVENTED DATA", body })}`);
}

function onco(t) {
  const H = 400;
  const body = `
    <g transform="translate(22 82)">
      <rect width="508" height="132" rx="10" fill="${t.pill}" stroke="${t.rule}" stroke-dasharray="6 6"/>
      <text x="22" y="36" font-family="${MONO}" font-size="14" font-weight="700" letter-spacing="1" fill="${t.ink3}">RESULT</text>
      <text x="22" y="76" font-family="${SANS}" font-size="22" fill="${t.ink3}" text-decoration="line-through">No concern. This child appears well.</text>
      <g transform="translate(330 88) rotate(-6)">
        <rect width="150" height="36" rx="6" fill="none" stroke="${t.reject}" stroke-width="2.5"/>
        <text x="75" y="25" text-anchor="middle" font-family="${MONO}" font-size="17" font-weight="800" letter-spacing="2" fill="${t.reject}">REMOVED</text>
      </g>
    </g>
    <text x="22" y="262" font-family="${SANS}" font-size="21" font-weight="700" fill="${t.ink}">It flags a case, or it stays silent.</text>
    <text x="22" y="294" font-family="${SANS}" font-size="21" font-weight="700" fill="${t.accent}">It never reassures.</text>`;
  return svg(H, "Onco Scanner: early signs of childhood cancer from a routine blood test",
    "Onco Scanner is in safety, integrity and quality validation at Bangladesh Medical University. The reassuring output 'No concern. This child appears well.' was removed: it flags a case or stays silent, and never reassures.",
    `${frame(t, H)}
  ${titleBlock(t, {
    eyebrow: "HEALTHCARE · CLINICAL VALIDATION",
    name: "Onco Scanner",
    lines: ["Early signs of childhood cancer", "from a routine blood test."],
    chips: [["In validation", true], ["Paediatric oncology", false]],
    link: "Bangladesh Medical University",
    h: H,
  })}
  ${proofPanel(t, { x: 608, y: 34, w: 552, h: 332, label: "THE FEATURE I DELETED", badge: "", body })}`);
}

function travista(t) {
  const H = 400;
  const surfaces = ["Online store", "Corporate portal", "Wholesale portal", "Point of sale", "Admin and CRM", "Staff app"];
  const tw = 158, th = 48;
  const tiles = surfaces.map((s, i) => {
    const x = 22 + (i % 3) * (tw + 17), y = 76 + Math.floor(i / 3) * (th + 12);
    return `<g transform="translate(${x} ${y})">
      <rect width="${tw}" height="${th}" rx="8" fill="${t.pill}" stroke="${t.rule}"/>
      <text x="${tw / 2}" y="30" text-anchor="middle" font-family="${SANS}" font-size="16" font-weight="700" fill="${t.ink}">${esc(s)}</text>
    </g>`;
  }).join("\n    ");
  const drops = [0, 1, 2].map((c) => {
    const x = 22 + c * (tw + 17) + tw / 2;
    return `<line x1="${x}" y1="196" x2="${x}" y2="214" stroke="${t.accent}" stroke-width="2"/>`;
  }).join("\n    ");
  const body = `
    ${tiles}
    ${drops}
    <rect x="22" y="214" width="508" height="44" rx="8" fill="${t.accent}"/>
    <text x="276" y="242" text-anchor="middle" font-family="${MONO}" font-size="16" font-weight="700" fill="${t.onAccent}">ONE CODEBASE · ONE DATABASE</text>
    <text x="22" y="292" font-family="${SANS}" font-size="18" fill="${t.ink2}">The role is read from the database, never the token.</text>
    <text x="22" y="318" font-family="${SANS}" font-size="18" fill="${t.ink2}">A goods receipt is one transaction.</text>`;
  return svg(H, "Travista OS: a business taken off paper and run on one system",
    "Travista OS runs a business end to end from one codebase and one database: online store, corporate portal, wholesale portal, point of sale, admin and CRM, and an Android staff app. The role is read from the database, never the token. A goods receipt is one transaction.",
    `${frame(t, H)}
  ${titleBlock(t, {
    eyebrow: "DIGITAL TRANSFORMATION",
    name: "Travista OS",
    lines: ["From ledgers and phone calls", "to one system for the business."],
    chips: [["In production", true], ["Web and Android", false]],
    link: "travistabd.com →",
    h: H,
  })}
  ${proofPanel(t, { x: 608, y: 34, w: 552, h: 332, label: "EVERY PART OF THE BUSINESS", badge: "6 SURFACES", body })}`);
}

function section(t, num, title, sub) {
  const H = 150;
  return svg(H, `${num} ${title}`, sub, `${frame(t, H)}
  <text x="56" y="56" font-family="${MONO}" font-size="15" font-weight="700" letter-spacing="2" fill="${t.accent}">${esc(num)}</text>
  <text x="56" y="104" font-family="${SANS}" font-size="44" font-weight="800" letter-spacing="-1.2" fill="${t.ink}">${esc(title)}</text>
  <text x="1144" y="104" text-anchor="end" font-family="${SANS}" font-size="20" fill="${t.ink3}">${esc(sub)}</text>`);
}

const sections = [
  ["healthcare", "01", "Healthcare", "Software for a children's cancer ward"],
  ["transformation", "02", "Digital transformation", "Businesses off paper, onto one system"],
  ["ai", "03", "AI engineering", "Measuring the model and fencing it in"],
  ["stack", "04", "What I build on", "Languages, cloud and AI tooling"],
];

let count = 0;
for (const [mode, t] of Object.entries(themes)) {
  const files = { hero, pulsenote, onco, travista };
  for (const [name, fn] of Object.entries(files)) {
    writeFileSync(join(out, `${name}-${mode}.svg`), fn(t));
    count++;
  }
  for (const [slug, num, title, sub] of sections) {
    writeFileSync(join(out, `section-${slug}-${mode}.svg`), section(t, num, title, sub));
    count++;
  }
}
console.log(`wrote ${count} files to ${out}`);
