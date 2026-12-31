// scripts/sync-llms-locations.mjs
// Regenerates Section 7 of public/llms-full.txt directly from data/locations.json.

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const locations = JSON.parse(
  fs.readFileSync(path.join(root, "data/locations.json"), "utf8")
);
const llmsFullPath = path.join(root, "public/llms-full.txt");

const groups = {};
for (const loc of locations) {
  groups[loc.city] = groups[loc.city] || [];
  groups[loc.city].push(loc);
}

const lines = [
  `## 7. Complete Service Geography (${Object.keys(groups).length} Districts, ${locations.length} Localities, PuVVNL Region)`,
  "",
  "Directory URL: https://krishnanuja.com/solar-installation",
];

for (const district of Object.keys(groups).sort()) {
  const arr = groups[district];
  lines.push("");
  lines.push(
    `### ${district} District (${arr.length} localities — DISCOM: ${arr[0].discom}, Max UP Residential Subsidy: ₹1,08,000)`
  );
  for (const loc of arr) {
    lines.push(
      `- [${loc.name}](https://krishnanuja.com/solar-installation/${loc.slug}) (PIN ${loc.pincode})`
    );
  }
}

lines.push("");
lines.push(
  "Also supports commercial & industrial solar EPC requests across Uttar Pradesh."
);
lines.push("");

let content = fs.readFileSync(llmsFullPath, "utf8");
const start = content.indexOf("## 7.");
const end = content.indexOf("\n---\n\n## 8.");
if (start === -1 || end === -1) {
  throw new Error("Could not find Section 7 boundaries in public/llms-full.txt");
}

content = content.slice(0, start) + lines.join("\n") + content.slice(end);
fs.writeFileSync(llmsFullPath, content, "utf8");
console.log(
  `Synced ${locations.length} localities across ${Object.keys(groups).length} districts into public/llms-full.txt (${Buffer.byteLength(content, "utf8")} bytes)`
);
