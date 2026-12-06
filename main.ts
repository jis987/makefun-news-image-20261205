// One-day world news image — entry program (news-image-20261205).
// The image was composed for Saturday 5 December 2026 and is held in this
// repository as entry.png; this program hands it to the grader. It first
// proves the file is a whole, well-formed PNG of the size the rules allow
// (signature, IHDR dimensions, IEND trailer, at most 1 MiB and at most
// 1024x1024), then copies it byte for byte to the output directory. No
// network, no clock, no randomness: two runs write identical bytes.
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

function fail(message: string): never {
  throw new Error(`entry.png rejected: ${message}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
const bytes = readFileSync(src);
const size = statSync(src).size;
if (size !== bytes.length) fail('short read');
if (size > MAX_BYTES) fail(`${size} bytes exceeds the 1 MiB cap`);
if (size < 8 + 25 + 12) fail('too small to be a PNG');

// PNG signature: 89 50 4E 47 0D 0A 1A 0A.
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < signature.length; i++) {
  if (bytes[i] !== signature[i]) fail('bad PNG signature');
}
// IHDR must be the first chunk: length 13, type "IHDR", then width/height.
const ihdrLength = bytes.readUInt32BE(8);
const ihdrType = bytes.subarray(12, 16).toString('latin1');
if (ihdrLength !== 13 || ihdrType !== 'IHDR') fail('first chunk is not IHDR');
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width === 0 || height === 0) fail('zero dimension in IHDR');
if (width > MAX_SIDE || height > MAX_SIDE) {
  fail(`dimensions ${width}x${height} exceed the 1024x1024 cap`);
}
// The file must end with a 12-byte IEND chunk (length 0, type "IEND").
const tail = bytes.subarray(size - 12);
if (tail.readUInt32BE(0) !== 0 || tail.subarray(4, 8).toString('latin1') !== 'IEND') {
  fail('missing IEND trailer');
}
copyFileSync(src, join(outDir, 'entry.png'));
console.log(`entry.png: ${width}x${height}, ${size} bytes, copied to ${outDir}`);
