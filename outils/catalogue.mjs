// Écrit js/catalogue.js : ce que la page montre de chaque création (nom, couleurs, phrases) et les fichiers à charger pour la dessiner.
// La page d'accueil n'a ainsi besoin que de ce petit fichier ; le code d'une création arrive quand on la regarde.
// À relancer après toute création ajoutée ou modifiée : node outils/catalogue.mjs
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const racine = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), lire = f => fs.readFileSync(path.join(racine, f), 'utf8');
// Les boîtes à outils partagées : le nom que chacune donne, et son fichier. Un fichier dépend de celles dont il cite le nom.
const OUTILS = { FLORE: 'js/flore.js', FAUNE: 'js/faune.js', RELIEF: 'js/relief.js', CHAIR: 'js/chair.js', MARCHE: 'js/creations/savane.js', PAYSAGE: 'js/paysage.js', VILLE: 'js/ville.js', ESPECES: 'js/creations/bouquet.js', BOUQUETIER: 'js/bouquetier.js', CARTE_TERRE: 'js/creations/terre.js' };
const textes = new Map(), texte = f => textes.get(f) || textes.set(f, lire(f)).get(f);
const besoins = f => Object.entries(OUTILS).filter(([nom, g]) => g !== f && !new RegExp(`\\bconst ${nom}\\b`).test(texte(f)) && new RegExp(`\\b${nom}\\b`).test(texte(f).replace(/^\s*\/\/.*$/gm, ''))).map(x => x[1]);
const suite = (f, vus = new Set()) => { if (!vus.has(f)) { vus.add(f); const l = besoins(f).flatMap(g => suite(g, vus)); return [...l, f]; } return []; };
const fichiers = fs.readdirSync(path.join(racine, 'js/creations')).filter(f => f.endsWith('.js')).map(f => 'js/creations/' + f).sort();
const monde = { console, Math, Promise, performance, document: { currentScript: { src: '' } }, addEventListener() {}, matchMedia: () => ({ matches: false }) }; monde.window = monde; vm.createContext(monde);
const jouer = f => vm.runInContext(texte(f), monde, { filename: f });
jouer('js/vivant.js'); jouer('js/moteur.js'); const joues = new Set(), parFichier = new Map();
for (const f of fichiers) for (const g of suite(f)) if (!joues.has(g)) { joues.add(g); const avant = monde.CREATIONS.length; jouer(g); parFichier.set(g, monde.CREATIONS.slice(avant)); }
const GARDER = ['id', 'nom', 'envie', 'autre', 'astuce', 'artiste', 'date', 'teinte', 'pastille', 'palettes', 'maitresse', 'repos', 'largeur', 'hauteur'], reliefs = fs.readdirSync(path.join(racine, 'js/reliefs')).map(f => f.replace('.js', ''));
const villes = [...lire('js/monde.js').matchAll(/\['([a-z]+)', -?[\d.]+, /g)].map(m => m[1]);
const lignes = [], paquets = {};
for (const [f, l] of parFichier) for (const c of l) {
  const fiche = {}; for (const k of GARDER) if (c[k] !== undefined) fiche[k] = c[k];
  paquets[f] = suite(f); fiche.fichier = f; if (villes.includes(c.id)) fiche.ville = true; if (reliefs.includes(c.id)) fiche.plus = [`js/reliefs/${c.id}.js`]; lignes.push(fiche);
}
lignes.sort((a, b) => villes.indexOf(a.id) - villes.indexOf(b.id));
fs.writeFileSync(path.join(racine, 'js/catalogue.js'), `// Écrit par outils/catalogue.mjs : ne pas modifier à la main.\nwindow.CATALOGUE = {\nfichiers: ${JSON.stringify(paquets, null, 1)},\ncreations: [\n${lignes.map(c => JSON.stringify(c)).join(',\n')}\n] };\n`);
console.log(lignes.length, 'créations,', fs.statSync(path.join(racine, 'js/catalogue.js')).size, 'octets'); for (const f in paquets) console.log(f, '<-', paquets[f].slice(0, -1).join(' '));
