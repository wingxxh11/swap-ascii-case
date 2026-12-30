import fs from 'node:fs';
fs.writeFileSync('/output/'+fs.readdirSync('/input')[0].slice(0,-2)+'out',fs.readFileSync('/input/'+fs.readdirSync('/input')[0]).map(b=>b^32*((b&223)>64&(b&223)<91)))