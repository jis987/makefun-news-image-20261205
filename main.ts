// One-day world news image — entry program (news-image-20261203).
// The image was composed for Thursday 3 December 2026 and is held in this
// repository as entry.png; this program copies it, byte for byte, to the
// output directory. No network, no clock, no randomness: two runs write
// identical bytes. Before copying, the file's magic bytes are checked so a
// truncated or wrong-format image fails loudly instead of being submitted.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
const head = readFileSync(src).subarray(0, 4);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
if (!isPng && !isJpeg) throw new Error('entry.png is neither PNG nor JPEG');
copyFileSync(src, join(outDir, 'entry.png'));
