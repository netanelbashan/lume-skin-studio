// npm run deploy : בונה את האתר ומעלה את התוצאה לענף gh-pages
import { execSync } from "node:child_process";
import { cpSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const REPO = "lume-skin-studio", base = `/${REPO}`, site = `https://netanelbashan.github.io${base}`;
const run = (cmd, opt = {}) => execSync(cmd, { stdio: "inherit", ...opt });

run("npx next build", { env: { ...process.env, NEXT_PUBLIC_BASE_PATH: base, NEXT_PUBLIC_SITE_URL: site } });
writeFileSync("out/.nojekyll", "");
// בווינדוס Next שומר __next.booking/__PAGE__.txt, והדפדפן מבקש __next.booking.__PAGE__.txt
for (const e of readdirSync("out", { recursive: true, withFileTypes: true }).filter((e) => e.isDirectory() && e.name.startsWith("__next."))) {
  const dir = join(e.parentPath, e.name);
  for (const f of readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()))
    cpSync(join(f.parentPath, f.name), join(e.parentPath, relative(e.parentPath, join(f.parentPath, f.name)).split(sep).join(".")));
}
if (process.argv.includes("--build-only")) process.exit(0);
const get = (cmd) => execSync(cmd).toString().trim();
const remote = get("git remote get-url origin"), name = get("git config user.name"), email = get("git config user.email");
const git = (cmd) => run(`git ${cmd}`, { cwd: "out" });
rmSync("out/.git", { recursive: true, force: true });
git("init -q -b gh-pages");
git(`config user.name "${name}"`);
git(`config user.email "${email}"`);
git("config core.autocrlf false");
git("add -A");
git('commit -q -m "Publish site"');
git(`push -f ${remote} gh-pages`);
rmSync("out/.git", { recursive: true, force: true });
console.log("live:", site + "/");
