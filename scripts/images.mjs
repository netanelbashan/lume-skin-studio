// node scripts/images.mjs : מכין כל תמונה מ-media/ בחמישה גדלים ל-public/img/
import { mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";

mkdirSync("public/img", { recursive: true });
for (const f of readdirSync("media").filter((f) => f.endsWith(".webp")))
  for (const width of [320, 640, 1080, 1600, 2200])
    await sharp(`media/${f}`).resize({ width, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(`public/img/${f.replace(".webp", `-${width}.webp`)}`);
console.log("images ok");
