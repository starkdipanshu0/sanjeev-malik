// Runs after `next build` (npm's postbuild hook).
//
// Next 16.1 writes the prefetch files of a static export into nested folders,
// e.g. out/book/__next.book/__PAGE__.txt, but the browser requests them with
// dots, e.g. /book/__next.book.__PAGE__.txt, so every prefetch 404s. This
// copies each nested file to the dotted name the browser asks for.
import { copyFileSync, existsSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";

const filesUnder = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const path = join(dir, entry.name);
        return entry.isDirectory() ? filesUnder(path) : [path];
    });

let copied = 0;

const visit = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name === "_next") continue;
        const path = join(dir, entry.name);
        if (!entry.name.startsWith("__next.")) {
            visit(path);
            continue;
        }
        for (const file of filesUnder(path)) {
            const dotted = relative(dir, file).split(sep).join(".");
            copyFileSync(file, join(dir, dotted));
            copied++;
        }
    }
};

if (existsSync(OUT)) {
    visit(OUT);
    console.log(`fix-export-prefetch: copied ${copied} prefetch files to their dotted names`);
}
