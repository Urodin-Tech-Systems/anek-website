// Generates original flat-style SVG illustrations (not photographs) for the Anek website.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");
const NAVY = "#0b2f4a", ORANGE = "#f26b1d", CREAM = "#f7f2e7", SAND = "#e8d9b8", STEEL = "#7d8a96", GREEN = "#5d7a52";

function scene(kind, title) {
  const p = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img">`,
    `<rect width="1200" height="675" fill="${CREAM}"/><rect width="1200" height="430" fill="#dfe9ee"/>`,
    `<circle cx="1020" cy="105" r="62" fill="${ORANGE}"/><rect y="430" width="1200" height="245" fill="${SAND}"/>`,
    `<path d="M0 430 L320 300 L640 430 Z" fill="${GREEN}" opacity=".55"/><path d="M520 430 L900 290 L1200 430 Z" fill="${GREEN}" opacity=".35"/>`,
  ];
  if (["hero", "building", "school"].includes(kind)) {
    p.push(`<rect x="360" y="250" width="520" height="230" fill="#f4efe2" stroke="${NAVY}" stroke-width="8"/>`);
    for (let i = 0; i < 5; i++) p.push(`<rect x="${400 + i * 92}" y="300" width="56" height="70" fill="${STEEL}"/>`);
    p.push(`<rect x="580" y="395" width="90" height="85" fill="${NAVY}"/><path d="M330 250 L620 160 L910 250 Z" fill="${NAVY}"/>`);
    if (kind !== "school") p.push(`<rect x="150" y="120" width="18" height="360" fill="${ORANGE}"/><rect x="150" y="110" width="500" height="16" fill="${ORANGE}"/><line x1="600" y1="118" x2="600" y2="230" stroke="${NAVY}" stroke-width="6"/><rect x="545" y="230" width="110" height="26" fill="${NAVY}"/>`);
  } else if (["container", "lwb"].includes(kind)) {
    p.push(`<rect x="300" y="420" width="640" height="70" fill="${STEEL}"/><rect x="350" y="220" width="540" height="205" fill="${NAVY}"/>`);
    for (let i = 0; i < 10; i++) p.push(`<line x1="${390 + i * 52}" y1="225" x2="${390 + i * 52}" y2="420" stroke="${ORANGE}" stroke-width="7"/>`);
    p.push(`<rect x="350" y="220" width="540" height="22" fill="${ORANGE}"/><rect x="140" y="150" width="16" height="340" fill="${ORANGE}"/><rect x="140" y="145" width="430" height="14" fill="${ORANGE}"/><line x1="520" y1="150" x2="520" y2="215" stroke="${NAVY}" stroke-width="6"/><rect x="470" y="215" width="100" height="24" fill="${ORANGE}"/>`);
  } else if (["road", "kasungu"].includes(kind)) {
    p.push(`<path d="M430 675 L560 430 L700 430 L860 675 Z" fill="#3c4650"/><path d="M638 675 L648 440" stroke="${CREAM}" stroke-width="10" stroke-dasharray="42 30"/>`);
    p.push(`<rect x="230" y="330" width="190" height="70" fill="${ORANGE}"/><rect x="255" y="300" width="60" height="42" fill="${NAVY}"/><circle cx="275" cy="410" r="22" fill="${NAVY}"/><circle cx="385" cy="410" r="22" fill="${NAVY}"/><rect x="830" y="345" width="180" height="60" fill="${NAVY}"/><rect x="870" y="315" width="90" height="40" fill="${STEEL}"/>`);
  } else if (["civil", "sewer"].includes(kind)) {
    p.push(`<rect x="140" y="330" width="300" height="90" fill="${ORANGE}"/><rect x="180" y="265" width="110" height="80" fill="${NAVY}"/><path d="M300 340 L560 220 L640 260 L420 400 Z" fill="${ORANGE}"/><path d="M620 250 L720 330 L660 380 L580 310 Z" fill="${NAVY}"/><rect y="470" width="1200" height="55" fill="#8a6f47"/><rect x="560" y="480" width="520" height="34" fill="${STEEL}"/><rect x="560" y="480" width="520" height="10" fill="${ORANGE}"/>`);
    for (const x of [640, 790, 940]) p.push(`<circle cx="${x}" cy="497" r="13" fill="${NAVY}"/>`);
  } else {
    [[220, 430, 130, STEEL], [430, 460, 95, SAND], [620, 440, 140, "#a98f61"], [850, 465, 100, STEEL]].forEach(([x, y, s, c]) =>
      p.push(`<path d="M${x} ${y + s} L${x + s / 2} ${y} L${x + s} ${y + s} Z" fill="${c}"/>`));
    p.push(`<rect x="180" y="545" width="840" height="26" fill="${NAVY}"/><rect x="880" y="350" width="170" height="75" fill="${ORANGE}"/><rect x="905" y="315" width="80" height="45" fill="${NAVY}"/>`);
  }
  p.push(`<rect width="1200" height="675" fill="none" stroke="${NAVY}" stroke-width="10"/><text x="48" y="632" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="${NAVY}">${title}</text></svg>`);
  return p.join("");
}

const avatar = (initials) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img"><rect width="400" height="400" fill="${NAVY}"/><circle cx="200" cy="200" r="130" fill="${ORANGE}"/><text x="200" y="230" text-anchor="middle" font-family="Arial, sans-serif" font-size="92" font-weight="700" fill="#ffffff">${initials}</text><text x="200" y="365" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#ffffff">Photo to be replaced</text></svg>`;

const jobs = {
  "hero.svg": ["hero", "Anek Construction — building Malawi"],
  "about.svg": ["hero", "Anek Construction — est. 2008"],
  "services/civil.svg": ["civil", "Civil Works"],
  "services/building.svg": ["building", "Building Construction"],
  "services/container.svg": ["container", "Steel Container Installations"],
  "services/road.svg": ["road", "Road Maintenance"],
  "services/supply.svg": ["supply", "Supply and Installation"],
  "projects/lwb-data-center.svg": ["lwb", "Lilongwe Water Board Data Center — steel container plinth"],
  "projects/sewerage.svg": ["sewer", "Sewerage Network Projects"],
  "projects/girls-school.svg": ["school", "Girls Secondary School — Chiwembu Village"],
  "projects/kasungu-roads.svg": ["kasungu", "Kasungu Trunk and District Roads"],
};
for (const [rel, [kind, title]] of Object.entries(jobs)) {
  const path = join(ROOT, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, scene(kind, title), "utf8");
}
for (const [name, initials] of [["andy-koloko", "AK"], ["allan-kaukonde", "AK"], ["emmanuel-thawani", "ET"], ["evance-nkorongo", "EN"]]) {
  writeFileSync(join(ROOT, "team", `${name}.svg`), avatar(initials), "utf8");
}
console.log("generated illustrations");
