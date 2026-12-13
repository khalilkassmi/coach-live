// Prépare www/ à partir de ../web (la source unique de l'app), avec le pont natif en plus.
import { cp, mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), src = join(root, '..', 'web'), www = join(root, 'www');
await rm(www, { recursive: true, force: true });
await mkdir(www);
for (const d of ['img', 'icons', 'vendor'])
  await cp(join(src, d), join(www, d), { recursive: true, filter: f => !/nosimd/.test(f) });   // tous les téléphones visés ont SIMD

let html = await readFile(join(src, 'index.html'), 'utf8');
const once = (a, b) => { if (html.split(a).length !== 2) throw new Error('introuvable ou en double : ' + a); html = html.replace(a, () => b); };
once('<link rel="manifest" href="manifest.webmanifest">', '');
once('<script type="module">', '<script src="native.js"></script>\n<script type="module">');
once('./vendor/mediapipe-0.10.14/vision_bundle.mjs', './vendor/mediapipe-0.10.14/vision_bundle.js');          // iOS ne connaît pas le type des .mjs
await rename(join(www, 'vendor/mediapipe-0.10.14/vision_bundle.mjs'), join(www, 'vendor/mediapipe-0.10.14/vision_bundle.js'));
await writeFile(join(www, 'index.html'), html);
await cp(join(src, 'confidentialite.html'), join(www, 'confidentialite.html'));

await build({ entryPoints: [join(root, 'src', 'native.js')], outfile: join(www, 'native.js'), bundle: true, minify: true, format: 'iife', target: ['chrome91', 'safari16'] });
console.log('www prêt, native.js', Math.round((await stat(join(www, 'native.js'))).size / 1024), 'Ko');
