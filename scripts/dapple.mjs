// מייצר את שלוש שכבות "אור דרך עלים" של ההירו: כתמי אור רכים ושני צללי עלים. דטרמיניסטי, רץ פעם אחת.
import { writeFileSync } from "node:fs";

const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
function svg(seed, n, kind) {
  const r = rnd(seed);
  const light = kind !== "shade";
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = r() * 1200, y = r() * 900;
    const rx = light ? (kind === "big" ? 14 + r() * 60 : 5 + r() * 20) : 60 + r() * 150;
    const ry = rx * (0.5 + r() * 0.45);
    const a = r() * 180, o = (light ? 0.45 : 0.35) + r() * 0.55;
    s += `<ellipse cx="${x | 0}" cy="${y | 0}" rx="${rx | 0}" ry="${ry | 0}" transform="rotate(${a | 0} ${x | 0} ${y | 0})" opacity="${o.toFixed(2)}"/>`;
  }
  const blur = kind === "shade" ? 34 : kind === "big" ? 16 : 3.5;
  const fill = light ? "#FFF3DA" : "#2E3524";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" preserveAspectRatio="none"><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${blur}"/></filter><g fill="${fill}" filter="url(#b)">${s}</g></svg>`;
}
const out = new URL("../app/dapple/", import.meta.url);
writeFileSync(new URL("flecks.svg", out), svg(7, 90, "small"));
writeFileSync(new URL("glow.svg", out), svg(31, 26, "big"));
writeFileSync(new URL("shade.svg", out), svg(97, 16, "shade"));
console.log("dapple layers written");
