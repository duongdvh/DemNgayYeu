import { readdir, writeFile, mkdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../music/', import.meta.url));
const audio = /\.(mp3|m4a|ogg|wav|flac|aac|opus)$/i;
async function scan(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const paths = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) paths.push(...await scan(path));
    else if (entry.isFile() && audio.test(entry.name)) paths.push(relative(root,path).split(sep).join('/'));
  }
  return paths;
}
await mkdir(root,{recursive:true});
const files = (await scan(root)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true,sensitivity:'base'}));
await writeFile(join(root,'playlist.json'), JSON.stringify({files},null,2)+'\n');
console.log(`Music playlist: ${files.length} files.`);
