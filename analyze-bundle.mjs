import fs from 'node:fs';
import path from 'node:path';

const d = 'dist/assets';
const f = fs.readdirSync(d);
let js = 0, css = 0;
f.forEach((x) => {
  const s = fs.statSync(path.join(d, x)).size / 1024;
  if (x.endsWith('.js')) js += s;
  else if (x.endsWith('.css')) css += s;
  console.log(x.replace(/-.*\./, '.'), s.toFixed(1) + 'KB');
});
console.log('\nTOTAL JS:', js.toFixed(1), 'KB  CSS:', css.toFixed(1), 'KB');
