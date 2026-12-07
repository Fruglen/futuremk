// Decodes the base64 image store (assets-src/) into public/ so the repo can
// carry binary photos through a text-only push path. Runs on every build.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
function decodeDir(srcDir, outDir, stripExt) {
  if (!existsSync(srcDir)) return;
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(srcDir)) {
    if (!name.endsWith(".b64")) continue;
    const out = join(outDir, stripExt ? name.slice(0, -4) : name);
    writeFileSync(out, Buffer.from(readFileSync(join(srcDir, name), "utf8").trim(), "base64"));
  }
}
decodeDir(join(root, "assets-src", "img"), join(root, "public", "assets-redesign", "img"), true);
for (const icon of ["icon.png", "apple-icon.png"]) {
  const src = join(root, "assets-src", icon + ".b64");
  if (existsSync(src)) writeFileSync(join(root, "public", icon), Buffer.from(readFileSync(src, "utf8").trim(), "base64"));
}
console.log("assets decoded");
