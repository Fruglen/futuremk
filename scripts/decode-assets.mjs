// The repo is pushed through a text-only sync, so binary assets (Glen's
// photos, the Archivo font files, the icons) live in assets-src/ as base64
// and are decoded into place before every dev run and build.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let n = 0;
function decodeDir(srcDir, outDir) {
  if (!existsSync(srcDir)) return;
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(srcDir)) {
    if (!name.endsWith(".b64")) continue;
    writeFileSync(join(outDir, name.slice(0, -4)), Buffer.from(readFileSync(join(srcDir, name), "utf8").trim(), "base64"));
    n++;
  }
}
decodeDir(join(root, "assets-src", "img"), join(root, "public", "img"));
decodeDir(join(root, "assets-src", "fonts"), join(root, "app", "fonts"));
for (const icon of ["icon.png", "apple-icon.png"]) {
  const src = join(root, "assets-src", icon + ".b64");
  if (existsSync(src)) {
    writeFileSync(join(root, "app", icon), Buffer.from(readFileSync(src, "utf8").trim(), "base64"));
    n++;
  }
}
console.log(`assets decoded: ${n} files`);
