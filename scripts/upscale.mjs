// Interim upscale of the concept images used full-bleed (Lanczos3 + light sharpening).
// Not a substitute for commissioned photography — see docs/PHOTO_BRIEF.md.
import sharp from "sharp";
const files = ["villa-exterieur-03","lac-alpes-03","villa-crepuscule-03","chemin-campagne-03","salon-lumiere-03","pierre-bois-03","villa-crepuscule-01","villa-exterieur-02","lac-alpes-04","salon-lumiere-06","chemin-campagne-02","chemin-campagne-04","lac-alpes-02","villa-crepuscule-02","villa-crepuscule-04","pierre-bois-05","salon-lumiere-01","lac-alpes-05","chemin-campagne-01","pierre-bois-02","salon-lumiere-04","salon-lumiere-05","pierre-bois-04","villa-exterieur-01"];
for (const f of files) {
  const src = `public/images/baty/baty-${f}.webp`;
  const m = await sharp(src).metadata();
  const w = m.width > m.height * 1.5 ? 2000 : 1400;
  await sharp(src).resize({ width: w, kernel: "lanczos3" }).sharpen({ sigma: 0.8, m1: 0.6, m2: 1.2 }).webp({ quality: 84 }).toFile(`public/images/baty/hd/baty-${f}.webp`);
}
console.log("done", files.length);
