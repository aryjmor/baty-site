import { writeFileSync } from "node:fs";
import { images } from "../src/content/images";
const rows = Object.entries(images).map(([k, i]) => `| ${i.src.split("/").pop()} | \`${k}\` | ${i.subject} | ${i.composition} | ${i.width}×${i.height} | ${i.usage} | ${i.alt} | ${i.license} | ${i.kind === "illustrative" ? "Illustratif" : "Documentaire"} |`);
writeFileSync("docs/IMAGE_MANIFEST.md", `# Image manifest\n\nGenerated from \`src/content/images.ts\` (\`npx tsx scripts/image-manifest.ts\`). All images are AI-generated concept visuals from the BATY art-direction pack: **illustrative, never documentary**, ≈ 470–720 px native — replace with commissioned photography (≥ 2400 px long edge) before launch. Art references (moodboards) live in \`docs/art-direction/\`.\n\n| File | Key | Subject | Composition | Native size | Intended page / section | Alt text | Licence / source | Type |\n|---|---|---|---|---|---|---|---|---|\n${rows.join("\n")}\n`);
console.log(rows.length, "images");
