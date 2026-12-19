import fs from 'node:fs';
import path from 'node:path';

const KEEP = ['whatsapp', 'telegram', 'msteams', 'messenger', 'jitsi'];
const dir = 'recipes/archives';

for (const file of fs.readdirSync(dir)) {
  const id = file.replace(/\.tar\.gz$/, '');
  if (file.endsWith('.tar.gz') && !KEEP.includes(id)) {
    fs.unlinkSync(path.join(dir, file));
  }
}

const allPath = 'recipes/all.json';
const all = JSON.parse(fs.readFileSync(allPath, 'utf8'));
fs.writeFileSync(
  allPath,
  JSON.stringify(
    all.filter(r => KEEP.includes(r.id)),
    null,
    2,
  ),
);

const featPath = 'recipes/featured.json';
if (fs.existsSync(featPath)) {
  const feat = JSON.parse(fs.readFileSync(featPath, 'utf8'));
  if (Array.isArray(feat)) {
    fs.writeFileSync(
      featPath,
      JSON.stringify(
        feat.filter(r => KEEP.includes(r.id ?? r)),
        null,
        2,
      ),
    );
  }
}

console.log('Recipes mantidas:', fs.readdirSync(dir));
