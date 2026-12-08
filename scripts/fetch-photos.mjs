// Pulls the full-quality originals of Glen's photos straight from his Picflow
// galleries at build time and writes them into public/img/, replacing the
// small base64 copies decoded by decode-assets.mjs. The repo stays text-only:
// lib/photo-manifest.json lists, for each site photo, the Picflow asset, an
// optional crop box (fractions of the original frame, so the site keeps the
// exact framing it had) and the output size, which matches lib/img-sizes.json.
//
// If any download fails the build stops, so Vercel keeps serving the last
// good deployment instead of shipping a page with a missing photo.
import { mkdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(join(root, "lib", "photo-manifest.json"), "utf8"));
const outDir = join(root, "public", "img");
mkdirSync(outDir, { recursive: true });

const CDN = "https://cdn.picflow.com/assets/images/resized";
const entries = Object.entries(manifest);

async function download(url) {
  let last;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, { redirect: "follow" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 10_000) throw new Error(`too small (${buf.length} bytes)`);
      return buf;
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
  throw new Error(`${url}: ${last}`);
}

async function build(name, p) {
  const out = join(outDir, `${name}.jpg`);
  const stamp = join(outDir, `.${name}.${p.uuid}.${p.out.join("x")}`);
  if (existsSync(stamp) && existsSync(out) && statSync(out).size > 0) return "cached";
  const src = await download(`${CDN}/${p.src === "orig" ? "" : p.src}/${p.uuid}.jpg`);
  let img = sharp(src, { limitInputPixels: false }).rotate();
  if (p.crop) {
    const meta = await sharp(src).rotate().metadata();
    const W = meta.autoOrient?.width ?? meta.width;
    const H = meta.autoOrient?.height ?? meta.height;
    const [x0, y0, x1, y1] = p.crop.map((v) => Math.min(1, Math.max(0, v)));
    const left = Math.round(x0 * W), top = Math.round(y0 * H);
    img = img.extract({ left, top, width: Math.min(W - left, Math.round((x1 - x0) * W)), height: Math.min(H - top, Math.round((y1 - y0) * H)) });
  }
  await img
    .resize(p.out[0], p.out[1], { fit: "cover", position: "centre" })
    .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(out);
  const { writeFileSync } = await import("node:fs");
  writeFileSync(stamp, "");
  return "fetched";
}

const queue = [...entries];
const counts = { fetched: 0, cached: 0 };
const failures = [];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const [name, p] = queue.shift();
      try {
        counts[await build(name, p)]++;
      } catch (e) {
        failures.push(`${name}: ${e.message}`);
      }
    }
  }),
);
if (failures.length) {
  console.error(`photos: ${failures.length} failed\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log(`photos from Picflow: ${counts.fetched} fetched, ${counts.cached} cached, ${entries.length} total`);
