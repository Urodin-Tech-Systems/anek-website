// Generates public/company-profile.pdf from verified company facts.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const lines = [
  ["ANEK CONSTRUCTION", 26], ["Company Profile", 20], ["", 12],
  ["Building Malawi's infrastructure with excellence and reliability.", 12], ["", 12],
  ["Founded: 2008", 12],
  ["Registration: Registered with the National Construction Industry Council (NCIC).", 12], ["", 12],
  ["Mission: To safely deliver projects on time and within budget while", 12],
  ["benefiting customers, employees, and communities.", 12], ["", 12],
  ["Vision: To be Malawi's most trusted construction partner, known for", 12],
  ["excellence, innovation, and reliability.", 12], ["", 16],
  ["SERVICES", 16],
  ["- Civil Works: earthworks, concrete works, sewer systems, roads and bridges.", 12],
  ["- Building Construction: commercial buildings, schools, institutional infrastructure.", 12],
  ["- Steel Container Installations: plinth construction and container installation.", 12],
  ["- Road Maintenance: drainage, grading and road repairs.", 12],
  ["- Supply and Installation: quarry stone, sand and structural components.", 12], ["", 16],
  ["LEADERSHIP", 16],
  ["- Andy Koloko - Managing Director", 12],
  ["- Allan Kaukonde - Quantity Surveyor", 12],
  ["- Emmanuel Thawani - Contracts Manager", 12],
  ["- Evance Nkorongo - Quantity Surveyor", 12], ["", 16],
  ["SELECTED PROJECT EXPERIENCE", 16],
  ["- Lilongwe Water Board Data Center - steel container plinth (Lilongwe).", 12],
  ["- Sewerage Network Projects - sewer lines and drainage infrastructure.", 12],
  ["- Girls Secondary School at Chiwembu Village - educational facility.", 12],
  ["- Kasungu Trunk and District Roads - drainage, grading and repairs.", 12], ["", 16],
  ["CONTACT", 16],
  ["Anek Construction, P.O. Box X92, Lilongwe, Malawi", 12],
  ["Phone: +265 999 300 826 / +265 888 917 233", 12],
  ["Email: info@anek.mw", 12], ["", 12],
  ["Website imagery: original illustrations unless labelled as photographs.", 11],
];
const esc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/[^\x20-\x7E]/g, "-");
const pages = [];
for (let i = 0; i < lines.length; i += 38) {
  let y = 800;
  let content = "";
  for (const [text, size] of lines.slice(i, i + 38)) {
    if (text) content += "BT /F1 " + size + " Tf 56 " + y + " Td (" + esc(text) + ") Tj ET\n";
    y -= size + 10;
  }
  pages.push(content);
}
const fontId = 2 + pages.length * 2 + 1;
const objects = ["<< /Type /Catalog /Pages 2 0 R >>", ""];
const kids = [];
for (const content of pages) {
  const contentId = objects.length + 1;
  objects.push("<< /Length " + content.length + " >>\nstream\n" + content + "endstream");
  const pageId = objects.length + 1;
  objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents " + contentId + " 0 R /Resources << /Font << /F1 " + fontId + " 0 R >> >> >>");
  kids.push(pageId);
}
objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
objects[1] = "<< /Type /Pages /Kids [" + kids.map((k) => k + " 0 R").join(" ") + "] /Count " + kids.length + " >>";
let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((body, i) => { offsets.push(pdf.length); pdf += (i + 1) + " 0 obj\n" + body + "\nendobj\n"; });
const xref = pdf.length;
pdf += "xref\n0 " + (objects.length + 1) + "\n0000000000 65535 f \n" + offsets.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("") + "trailer\n<< /Size " + (objects.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "company-profile.pdf");
writeFileSync(out, pdf, "latin1");
console.log("Wrote " + out);
