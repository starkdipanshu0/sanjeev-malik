// Runs before `next build` and `next dev` (npm's prebuild and predev hooks).
//
// Writes a WebP copy of every JPEG and PNG in public/ at each width in
// lib/image-widths.json, to public/_img/<same path>-<width>.webp. The
// next/image loader in lib/image-loader.ts points srcset at these, so a phone
// downloads a phone-sized photo instead of the full original. A copy is only
// rewritten when its source is newer, so repeat runs take a moment.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import sharp from "sharp";

const PUBLIC = "public";
const OUT = join(PUBLIC, "_img");
const SKIP = new Set([OUT, join(PUBLIC, "downloads")]);
const { deviceSizes, imageSizes } = JSON.parse(readFileSync("lib/image-widths.json", "utf8"));
const WIDTHS = [...new Set([...deviceSizes, ...imageSizes])].sort((a, b) => a - b);

const sources = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) return SKIP.has(path) ? [] : sources(path);
        return /\.(jpe?g|png)$/i.test(entry.name) ? [path] : [];
    });

let written = 0;
let kept = 0;
for (const src of sources(PUBLIC)) {
    const rel = relative(PUBLIC, src);
    const base = join(OUT, rel.slice(0, -extname(rel).length));
    const srcTime = statSync(src).mtimeMs;
    await Promise.all(
        WIDTHS.map(async (width) => {
            const out = `${base}-${width}.webp`;
            if (existsSync(out) && statSync(out).mtimeMs >= srcTime) {
                kept++;
                return;
            }
            mkdirSync(dirname(out), { recursive: true });
            await sharp(src)
                .rotate() // honour EXIF orientation
                .resize({ width, withoutEnlargement: true })
                .webp({ quality: 75 })
                .toFile(out);
            written++;
        })
    );
}
console.log(`build-images: ${written} written, ${kept} up to date (${WIDTHS.length} widths)`);
