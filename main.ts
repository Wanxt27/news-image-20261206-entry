// The World in One Day — Sunday 6 December 2026.
//
// A dense one-page newspaper front page: a masthead, six lead stories and
// 94 more in brief — 100 real stories of the day, drawn from reporting
// first published on 6 December 2026. The finished page lives next to
// this file as entry.png.
//
// This program (Node 22, standard library only) places an exact copy of
// that page at $MAKEFUN_OUTPUT_DIR/entry.png, the path the grader reads.
// It refuses to run if the picture is missing, too large, or not a real
// PNG/JPEG, and it proves the copy it wrote by comparing bytes and sha256.
// The copy is byte-for-byte identical by construction: the program never
// re-encodes, resizes, or otherwise touches the image data.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const BYTE_LIMIT = 1024 * 1024;

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const JPEG_MAGIC = [0xff, 0xd8, 0xff];

function detectKind(bytes: Buffer): "PNG" | "JPEG" | null {
  const head = [...bytes.subarray(0, 8)];
  if (PNG_MAGIC.every((b, i) => head[i] === b)) return "PNG";
  if (JPEG_MAGIC.every((b, i) => head[i] === b)) return "JPEG";
  return null;
}

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
if (!statSync(sourcePath).isFile()) {
  throw new Error("entry.png is not a regular file");
}
const picture = readFileSync(sourcePath);
if (picture.length === 0) throw new Error("entry.png is empty");
if (picture.length > BYTE_LIMIT) {
  throw new Error(
    `entry.png is ${picture.length} bytes, over the 1 MiB limit ` +
      `(max ${BYTE_LIMIT})`,
  );
}
const kind = detectKind(picture);
if (kind === null) throw new Error("entry.png is not a PNG or JPEG image");

mkdirSync(OUTPUT_DIR, { recursive: true });
const dest = join(OUTPUT_DIR, "entry.png");
writeFileSync(dest, picture);

const written = readFileSync(dest);
if (!written.equals(picture)) {
  throw new Error("output copy differs from entry.png");
}
if (sha256(written) !== sha256(picture)) {
  throw new Error("output sha256 does not match entry.png");
}
if (detectKind(written) !== kind) {
  throw new Error("output copy is not a readable image");
}

console.log(
  `wrote ${dest}: ${kind}, ${written.length} bytes, sha256 ${sha256(written)}`,
);
