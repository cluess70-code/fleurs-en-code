// La musique de chaque création : un morceau original par illustration, chacun dans son genre, écrit dans le langage de js/platine.js.
// Un fichier par salle dans js/airs/, chargé seulement quand on regarde une création de cette salle ou qu'on ouvre la page « Music ».
window.AIRS = (() => {
  'use strict';
  const tous = [];
  // Une ligne de code : son nom, le mot qui la présente, l'instrument, ce qu'il joue, et ses réglages.
  const l = (id, mot, instrument, motif, rhythm, reglages) => ({ id, mot, instrument, motif, ...(rhythm && { rhythm }), reglages });
  // Le déroulé : les lignes entrent une à une, la rythmique (creux) se tait, puis tout revient et le chant répond par une seconde phrase (reponse).
  // Un morceau lent avance plus vite dans sa forme, sinon la dernière ligne se ferait attendre une minute.
  const plan = (lignes, tempo, { creux, chant, reponse = {} }) => {
    const lent = tempo < 80, [pas, vide, retour, suite, repos, fin, reprise] = lent ? [1, 14, 16, 24, 28, 32, 8] : [2, 24, 28, 36, 40, 44, 16];
    const quoi = id => { const x = lignes.find(x => x.id === id); return !x.rhythm || /^[A-G]/.test(reponse[id]) ? 'motif' : 'rhythm'; };
    const gestes = lignes.map((x, i) => [i ? i * pas - (lent ? 0 : 1) : 0, 'ecrire', x.id]); gestes.push([vide, 'couper', ...creux], [retour, 'rendre', ...creux], [suite, 'couper', chant], [repos, 'rendre', chant]);
    for (const id in reponse) gestes.push([retour, 'recopier', id, quoi(id), reponse[id]], [suite, 'recopier', id, quoi(id), lignes.find(x => x.id === id)[quoi(id)]]);
    return { gestes: gestes.sort((a, b) => a[0] - b[0]), depart: lent ? 4 : 7, plein: retour, reprise, fin };
  };
  const air = (creation, nom, style, tempo, swing, voile, texte, lignes, suite) => ({ id: 'air-' + creation, nom, style, tempo, swing, voile, creation, air: true, texte, lignes, ...plan(lignes, tempo, suite) });
  return { tous, salle(id, f) { for (const m of f({ l, air })) tous.push({ ...m, salle: id }); }, de: creation => tous.find(m => m.creation === creation) };
})();
