/**
 * Swaps the retired PikDB app icon inside the Open Graph image for the new
 * brand mark, leaving the surrounding layout, copy and gradients untouched.
 *
 * The old icon occupied x931-977 / y673-720 of the banner and sat on a pure
 * white mockup card, so the swap is: clear the footprint to white, then
 * composite the new app tile at the same size.
 *
 * The banner exists twice - as public/assets/seo/website.png (referenced by the
 * twitter metadata) and as src/app/opengraph-image.png (the Next.js file
 * convention route, which takes precedence for openGraph) - so both are
 * written. The patch is idempotent: re-running it yields the same result.
 *
 * Usage: node scripts/generate-seo-image.mjs
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "public", "assets", "seo", "website.png");
const targets = [
  path.join(root, "public", "assets", "seo", "website.png"),
  path.join(root, "src", "app", "opengraph-image.png"),
];
const newIcon = path.join(root, "public", "assets", "logo", "app_rounded_bg.png");

const BOX = { left: 929, top: 671, width: 50, height: 52 };
const EXPECTED = { width: 1895, height: 907 };

async function main() {
  const base = sharp(source);
  const { width, height } = await base.metadata();

  if (width !== EXPECTED.width || height !== EXPECTED.height) {
    throw new Error(
      `Banner is ${width}x${height}, expected ${EXPECTED.width}x${EXPECTED.height}. ` +
        "The icon footprint has moved - re-measure it and update BOX before patching."
    );
  }

  // Blank the old icon's footprint back to the white mockup card.
  const blank = await sharp({
    create: {
      width: BOX.width,
      height: BOX.height,
      channels: 3,
      background: "#ffffff",
    },
  })
    .png()
    .toBuffer();

  // The new mark, sized to the old icon's footprint.
  const icon = await sharp(newIcon).resize(48, 48, { fit: "contain" }).png().toBuffer();

  const output = await base
    .clone()
    .composite([
      { input: blank, left: BOX.left, top: BOX.top },
      { input: icon, left: BOX.left + 1, top: BOX.top + 2 },
    ])
    .png()
    .toBuffer();

  for (const target of targets) {
    await sharp(output).toFile(target);
    console.log(`patched ${width}x${height} -> ${path.relative(root, target)}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
