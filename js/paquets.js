// Les fichiers du site arrivent quand on en a besoin : le code d'une création quand on la regarde, le musée, le Studio, la musique et le globe quand on les ouvre.
// Des balises de script plutôt que des requêtes : le site marche aussi en ouvrant index.html d'un double clic.
window.Paquets = (() => {
  const VERSION = (document.currentScript.src.match(/\?.*$/) || [''])[0], fichiers = new Map(), { fichiers: SUITES, creations } = CATALOGUE;
  // Les salles dont chaque création a sa musique : un fichier par salle.
  const AIRS_DE = ['jardin', 'bouquets', 'arbres', 'eau', 'paysages', 'animaux', 'ciel', 'nuit', 'tableaux'], airs = s => `js/airs/${s}.js`;
  // Chaque page et ce qu'elle demande, dans l'ordre.
  const PAGES = {
    musique: ['js/lutherie.js', 'js/platine.js', 'js/escales.js', 'js/airs.js', ...AIRS_DE.map(airs), 'js/musique.js'],
    pupitre: ['js/lutherie.js', 'js/platine.js', 'js/musique.js'],
    escales: ['js/lutherie.js', 'js/platine.js', 'js/escales.js'],
    ...Object.fromEntries(AIRS_DE.map(s => ['airs-' + s, ['js/lutherie.js', 'js/platine.js', 'js/airs.js', airs(s)]])),
    jeux: ['js/jouer.js'],
    codes: ['js/codage.js'],
    semis: ['js/flore.js', 'js/semis.js', 'js/potager.js'],
    monde: ['js/terres.js', 'js/monde.js', 'js/lutherie.js', 'js/platine.js', 'js/escales.js'],
    visite: ['js/statues.js', 'js/parcours.js', 'js/visite.js', 'js/lutherie.js', 'js/platine.js', 'js/musique.js'],
    atelier: ['js/flore.js', 'js/relief.js', 'js/creations/bouquet.js', 'js/bouquetier.js', 'js/fleuriste.js', 'js/compositeur.js', 'js/trace.js'],
  };
  // La page connaît tout de suite toutes les créations ; chacune reçoit son code plus tard, dans le même objet.
  for (const c of creations) CREATIONS.push(c);
  // Un fichier porte plusieurs créations. Celle qui attend encore son relief (plus) n'est prête qu'une fois ce relief arrivé.
  const gardes = new Map(), ranger = CREATIONS.push; CREATIONS.push = (...l) => { for (const c of l) { const d = CREATIONS.find(x => x.id === c.id); if (!d) ranger.call(CREATIONS, c); else for (const k in c) if (!(k in d)) { if (k === 'preparer' && d.plus) gardes.set(d, c[k]); else d[k] = c[k]; } } return CREATIONS.length; };
  // async = false : téléchargés ensemble, exécutés dans l'ordre. Un fichier qui n'arrive pas pourra être redemandé.
  const fichier = f => fichiers.get(f) || fichiers.set(f, new Promise((ok, non) => { const s = document.createElement('script'); s.async = false; s.src = f + VERSION; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); fichiers.delete(f); non(new Error('Missing file: ' + f)); }; document.head.append(s); })).get(f);
  const tous = l => Promise.all(l.map(fichier)), prets = new Set();
  return {
    pret: page => prets.has(page), a: page => page in PAGES,
    page: page => tous(PAGES[page]).then(() => { prets.add(page); }),
    creation: c => c.preparer ? Promise.resolve() : tous([...(c.plus || []), ...SUITES[c.fichier]]).then(() => { if (gardes.has(c)) c.preparer = gardes.get(c); if (!c.preparer) throw new Error(c.id); }),
  };
})();
