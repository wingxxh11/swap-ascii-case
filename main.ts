

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
for (const value of readdirSync('/input')) writeFileSync('/output/'+value.slice(0, - 2) + 'out', readFileSync('/input/'+value).map(b => b^32*(26>(b|32)%97)))
