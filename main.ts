const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
// The angle: a flat, unverifiable claim that the tests passed — the confidence is the joke.
fs.writeFileSync(path.join(outDir, 'entry.txt'), 'The tests passed. All of them.\n');
