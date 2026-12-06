// news-image-20261206 — Sunday 6 December 2026, the world in one image.
// Node 22, standard library only. The deliverable is entry.png, a newspaper
// front page rendered offline with Python/PIL; this program's whole job is
// to place it at the output path and complain on stderr if the file breaks
// the competition gate (whole PNG or JPEG, at most 1 MiB, at most
// 1024x1024 pixels), so a local run surfaces problems before submitting.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (MAKEFUN_OUTPUT_DIR stands in for the grader's /output.)

import { copyFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url);
const OUT = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.png");

copyFileSync(SRC, OUT);

// Read-back check on the file actually delivered: a copy can in principle be
// truncated or land somewhere unexpected, and the gate warnings below only
// ever inspect the source. The output must be a whole PNG of exactly
// 1024x1024; anything else is a hard failure, not a warning, so the run
// exits nonzero instead of leaving a bad deliverable in place.
const written = readFileSync(OUT);
const writtenSize = pngSize(written);
if (writtenSize === null) {
  console.error(`integrity failure: written output ${OUT} is not a readable PNG`);
  process.exit(1);
}
if (writtenSize.width !== 1024 || writtenSize.height !== 1024) {
  console.error(
    `integrity failure: written output is ${writtenSize.width}x${writtenSize.height} pixels (expected 1024x1024)`,
  );
  process.exit(1);
}

const buf = readFileSync(SRC);
const problems: string[] = [];
if (buf.length > 1048576) {
  problems.push(`entry.png is ${buf.length} bytes, over the 1048576-byte cap`);
}
const size = pngSize(buf);
if (size === null) {
  problems.push("entry.png is not a readable PNG");
} else if (size.width > 1024 || size.height > 1024) {
  problems.push(`entry.png is ${size.width}x${size.height}, over the 1024x1024 cap`);
}
for (const p of problems) console.error(`gate refusal: ${p}`);

/** Width and height from a PNG IHDR chunk, or null when not a PNG. */
function pngSize(b: Buffer): { width: number; height: number } | null {
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !magic.every((v, i) => b[i] === v)) return null;
  if (b.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}
