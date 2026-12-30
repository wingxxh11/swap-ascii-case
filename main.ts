import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].slice(0, -2) + 'out', readFileSync('/input/' + readdirSync('/input')[0]).map(b => b^32*(26>((b|32)%97))));
