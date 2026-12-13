// Ajoute l'essai automatique à la copie iOS de la page. À lancer après la compilation de l'app à livrer, jamais avant.
import { cp, readFile, writeFile } from 'node:fs/promises';
const pub = process.argv[2] || 'ios/App/App/public', page = pub + '/index.html';
const html = await readFile(page, 'utf8');
if (html.split('</body>').length !== 2) throw new Error('</body> introuvable');
await cp('essai', pub + '/essai', { recursive: true, filter: f => !/preparer/.test(f) });
await writeFile(page, html.replace('</body>', () => '<script src="essai/essai.js"></script>\n</body>'));
console.log('essai ajouté');
