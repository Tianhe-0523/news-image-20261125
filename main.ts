// News Image — 25 November 2026
// make.fun bounty: "Sum up 25 November's world news in one image"
// (news-image-20261125)
//
// The entry is a program that writes one image to /output/entry.png.
// This program copies the pre-rendered entry image held in this repository
// (assets/entry.png) to output/entry.png. The brief explicitly allows this:
// "the simplest program copies an image the repository holds".
//
// The image itself was rendered from generator/render.html (a hand-built
// infographic layout) with headless Chrome; the render source is kept in
// this repository for transparency. The six stories were verified against
// Reuters, AP, Just Security and Newsquawk coverage of 25 November 2026.
//
// Deterministic by construction: a file copy writes the same bytes on every
// run, with no network access and no timestamps involved.

import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, "assets", "entry.png");
const outDir = join(root, "output");
const target = join(outDir, "entry.png");

await mkdir(outDir, { recursive: true });
await copyFile(source, target);
console.log(`Wrote ${target}`);
