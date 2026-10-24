/**
 * Generates the small, web-optimised logo derivatives used across the app.
 *
 * The masters in public/assets/logo are 1600-2000px master files (1-2.4 MB each),
 * which is far too heavy for the 16-48px slots they are used in. This script
 * rasterises them into small PNGs and is safe to re-run at any time.
 *
 * Asset map (source -> output -> where it is used):
 *   app_rounded_bg.png -> pikdb-mark-*.png        in-app tile, light surfaces
 *   app_nbg.png        -> pikdb-glyph-*.png       in-app bare glyph, dark surfaces
 *   app_rounded_bg.png -> favicon-*.png           browser tab
 *   app_rounded_bg.png -> android-chrome-*.png    PWA home-screen icon
 *   app_bg.png         -> pikdb-logo-*.png        schema.org / Open Graph / maskable
 *   app_bg.png         -> apple-touch-icon.png    iOS home-screen icon (opaque!)
 *   company_*.svg      -> company-*-256.png       full Arkynox lockup
 *   company_*.svg      -> company-emblem-*.png    Arkynox emblem only (avatars)
 *
 * Usage: node scripts/generate-logo-assets.mjs
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const logoDir = path.join(root, "public", "assets", "logo");

const png = { compressionLevel: 9, effort: 10 };

async function emit(name, pipeline) {
  const buffer = await pipeline.png(png).toBuffer();
  await writeFile(path.join(logoDir, name), buffer);
  const meta = await sharp(buffer).metadata();
  console.log(
    `${name.padEnd(32)} ${String(meta.width).padStart(4)}x${String(meta.height).padStart(4)} ${(buffer.length / 1024).toFixed(1)} KB`
  );
  return meta;
}

/** Rasterise an SVG master into RGBA pixels at a fixed width. */
async function rasterise(svg, width) {
  const { data, info } = await sharp(path.join(logoDir, svg))
    .resize(width, undefined, { fit: "inside" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, info };
}

/**
 * The Arkynox artwork is an emblem on the left and a wordmark on the right,
 * separated by a transparent gutter. Find that gutter instead of hardcoding a
 * percentage - the two masters use different viewBoxes (1024 vs 2000), so any
 * fixed split would silently cut the wrong artwork.
 */
function findGutter(coverage, width, svg) {
  const runs = [];
  let start = -1;
  for (let x = 0; x < width; x++) {
    if (coverage[x] < 0.02) {
      if (start < 0) start = x;
    } else if (start >= 0) {
      runs.push([start, x - 1]);
      start = -1;
    }
  }
  if (start >= 0) runs.push([start, width - 1]);

  // A gutter sits between two inked runs, so it cannot touch either edge.
  const gutters = runs.filter(([from, to]) => from > 0 && to < width - 1);
  if (!gutters.length) {
    throw new Error(`${svg}: no gutter found between the emblem and the wordmark`);
  }
  return gutters.sort((a, b) => b[1] - b[0] - (a[1] - a[0]))[0];
}

/** Crop the emblem (everything left of the gutter) out of an Arkynox master. */
async function emblem(svg) {
  const { data, info } = await rasterise(svg, 1024);

  const coverage = new Array(info.width).fill(0);
  for (let x = 0; x < info.width; x++) {
    let sum = 0;
    for (let y = 0; y < info.height; y++) sum += data[(y * info.width + x) * 4 + 3];
    coverage[x] = sum / info.height;
  }
  const [gutterFrom] = findGutter(coverage, info.width, svg);

  let left = info.width;
  let right = -1;
  let top = info.height;
  let bottom = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < gutterFrom; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 16) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }
  if (right < 0) throw new Error(`${svg}: no emblem artwork found`);

  return {
    data,
    info,
    region: {
      left,
      top,
      width: right - left + 1,
      height: bottom - top + 1,
    },
  };
}

async function main() {
  const master = (name) => path.join(logoDir, name);

  // PikDB app mark - gradient rounded tile, legible on both light and dark surfaces.
  for (const size of [64, 128, 256]) {
    await emit(`pikdb-mark-${size}.png`, sharp(master("app_rounded_bg.png")).resize(size, size, { fit: "inside" }));
  }

  // Bare glyph for dark surfaces (the black header). Deliberately NOT trimmed:
  // the artwork only fills ~64% of its canvas, which is exactly how large the
  // glyph reads inside the tile above, so both tones stay optically equal.
  for (const size of [64, 128]) {
    await emit(`pikdb-glyph-${size}.png`, sharp(master("app_nbg.png")).resize(size, size, { fit: "inside" }));
  }

  // Opaque full-bleed mark for schema.org / Open Graph / the PWA manifest
  // (the cream mark alone is invisible once a crawler renders it on a white background).
  for (const size of [192, 512]) {
    await emit(`pikdb-logo-${size}.png`, sharp(master("app_bg.png")).resize(size, size, { fit: "inside" }));
  }

  // Browser tab icons.
  for (const size of [16, 32]) {
    await emit(`favicon-${size}x${size}.png`, sharp(master("app_rounded_bg.png")).resize(size, size, { fit: "inside" }));
  }

  // PWA home-screen icons. These are the "any" purpose icons: the rounded tile
  // reads as the app icon, while the maskable icons below stay full-bleed.
  for (const size of [192, 512]) {
    await emit(`android-chrome-${size}x${size}.png`, sharp(master("app_rounded_bg.png")).resize(size, size, { fit: "inside" }));
  }

  // iOS home-screen icon. Built from the opaque full-bleed master on purpose:
  // iOS applies its own squircle mask, so rounded corners would be clipped twice.
  await emit("apple-touch-icon.png", sharp(master("app_bg.png")).resize(180, 180, { fit: "inside" }));

  // Arkynox lockup, rasterised from SVG so it can go through next/image without
  // enabling dangerouslyAllowSVG.
  for (const [src, out] of [
    ["company_light.svg", "company-light-256.png"],
    ["company_dark.svg", "company-dark-256.png"],
  ]) {
    await emit(out, sharp(master(src)).resize(256, 256, { fit: "inside" }));
  }

  // Arkynox emblem only - the full lockup is illegible inside a 32px avatar.
  for (const [src, out] of [
    ["company_light.svg", "company-emblem-light-128.png"],
    ["company_dark.svg", "company-emblem-dark-128.png"],
  ]) {
    const { data, info, region } = await emblem(src);
    await emit(
      out,
      sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
        .extract(region)
        .resize(128, 128, { fit: "inside" })
    );
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
