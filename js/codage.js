// La page « Code » : on choisit une création dans des listes déroulantes, on change un nombre de son code, et l'image réagit aussitôt.
// Chaque ligne affichée agit vraiment sur le dessin : la forme passe par js/flore.js (regle), le reste par le moteur.
window.Codage = (() => {
  const borne = (v, a, b) => Math.max(a, Math.min(b, v)), pc = (v, n = 2) => (+v).toFixed(n).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  // Les nombres qu'on peut changer : [nom, départ, minimum, maximum, pas, note].
  const FLEUR = [['open', 1, .1, 2, .01, 'how wide'], ['length', 1, .4, 1.6, .01, 'petal length']], SPIRALE = [['turn', 137.5, 90, 180, .1, 'degrees between petals'], ...FLEUR], BRANCHES = [['spread', 1, .2, 2, .01, 'gap between branches']];
  const FORMES = { rose: SPIRALE, dahlia: SPIRALE, tournesol: FLEUR, lotus: FLEUR, orchidee: FLEUR, coquelicot: FLEUR, tulipe: FLEUR, saule: BRANCHES, erable: BRANCHES, glycine: BRANCHES, baobab: BRANCHES };
  const MOUVEMENT = [['speed', 1, 0, 3, .05, '0 stops time'], ['seed', 0, 0, 99, 1, 'another version']], SIGNES = [['size', 1, 1, 4, .1, 'of each character']];
  const COULEURS = { ombre: ['shadow', 'a', 'sombre'], ton: ['main', 'b', 'rose'], clair: ['light', 'c', 'coeur'] };
  // Paysages, villes, tableaux et bouquets ont leurs propres matières : on y choisit un éclairage ou un mélange entier.
  const ENTIERS = { paysages: 'light', monde: 'light', tableaux: 'tint', bouquets: 'mix' };
  const hexa = v => '#' + v.map(x => Math.round(borne(x, 0, 1) * 255).toString(16).padStart(2, '0')).join(''), triple = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

  const creer = ({ $, el, salles, trouver, photo, montrer, changer, relancer, colorer, calme }) => {
    let c = null, reglages = null, entier = ''; const liens = {}, tactile = matchMedia('(max-width: 820px)');

    // ---------- Les listes : une salle, puis ses créations ----------
    for (const s of salles) {
      const d = el('details'), t = el('summary', '', s.nom), ul = el('ul'); d.name = 'salleCode'; d.dataset.salle = s.id; t.append(el('small', '', String(s.ids.length))); d.append(t, ul);
      for (const x of s.ids.map(trouver)) { const li = el('li'), a = el('a'); a.href = '#codes?id=' + x.id; a.append(photo(x), el('span', '', x.nom)); liens[x.id] = a; li.append(a); ul.append(li); }
      $('listeCodes').append(d);
    }
    const plier = () => { $('choixCode').open = !tactile.matches; }; plier(); tactile.addEventListener('change', plier);
    $('choixCode').firstElementChild.addEventListener('click', e => { if (!tactile.matches) e.preventDefault(); });

    // ---------- Le code : des blocs qu'on déplie, comme dans un éditeur ----------
    const depart = () => {
      const p = Object.values(c.palettes)[0], n = { shape: Object.fromEntries((FORMES[c.id] || []).map(l => [l[0], l[1]])), motion: { speed: 1, seed: 0 }, characters: { size: 1, text: '' }, colors: {} };
      entier = c.id === 'bouquet' ? 'mix' : ENTIERS[salles.find(s => s.ids.includes(c.id)).id] || ''; n.colors[entier || 'mix'] = Object.keys(c.palettes)[0]; if (!entier) teinter(n, p); return n;
    };
    const teinter = (n, p) => { for (const [nom, ...cles] of Object.values(COULEURS)) n.colors[nom] = [...p[cles.find(k => k in p)]]; };
    const appliquer = () => {
      const R = reglages, choisie = R.colors[entier || 'mix'], p = { ...c.palettes[choisie] }; if (!entier) for (const [nom, ...cles] of Object.values(COULEURS)) p[cles.find(k => k in p)] = R.colors[nom];
      // Une palette de plus, cachée : la page de la création ne la montre pas.
      Object.defineProperty(c.palettes, 'essai', { value: p, configurable: true, enumerable: false });
      c.regle = FORMES[c.id] ? { ...R.shape } : null; changer({ palette: entier ? choisie : 'essai', graine: R.motion.seed, vitesse: R.motion.speed, lettrage: { texte: R.characters.text, gros: R.characters.size } });
    };
    const ligne = (groupe, [nom, , min, max, pas, note], dire) => {
      const l = el('label', 'ligneCode'), code = el('code'), i = el('input'), ecrire = () => { colorer(code, `${nom}: ${pc(reglages[groupe][nom])},`); dire(); };
      i.type = 'range'; Object.assign(i, { min, max, step: pas, value: reglages[groupe][nom] }); i.setAttribute('aria-label', `${nom}, ${note}`); l.append(code, el('small', '', note), i); ecrire();
      i.addEventListener('input', () => { reglages[groupe][nom] = +i.value; ecrire(); appliquer(); if (nom === 'seed') relancer(); }); return l;
    };
    const couleur = (nom, dire) => {
      const l = el('label', 'ligneCode teinteCode'), code = el('code'), i = el('input'), ecrire = () => { colorer(code, `${nom}: [${reglages.colors[nom].map(v => pc(v)).join(', ')}],`); dire(); };
      i.type = 'color'; i.value = hexa(reglages.colors[nom]); i.setAttribute('aria-label', `${nom} color`); l.append(code, i); ecrire(); i.addEventListener('input', () => { reglages.colors[nom] = triple(i.value); ecrire(); appliquer(); }); return l;
    };
    // Les mélanges tout faits, dans une liste déroulante ; en choisir un remplit les nombres du dessous.
    const melange = dire => {
      const nom = entier || 'mix', l = el('label', 'ligneCode melangeCode'), code = el('code', '', nom + ':'), s = el('select'); s.setAttribute('aria-label', nom); for (const [id, p] of Object.entries(c.palettes)) { const o = el('option', '', p.nom); o.value = id; s.append(o); }
      s.value = reglages.colors[nom]; l.append(code, s); s.addEventListener('change', () => { reglages.colors[nom] = s.value; if (!entier) { teinter(reglages, c.palettes[s.value]); while (l.nextSibling) l.nextSibling.remove(); l.parentNode.append(...teintes(dire)); } dire(); appliquer(); }); return l;
    };
    const teintes = dire => entier ? [] : Object.values(COULEURS).map(([nom]) => couleur(nom, dire));
    const texte = dire => {
      const l = el('label', 'ligneCode'), code = el('code'), i = el('input'), ecrire = () => { code.textContent = `text: '${reglages.characters.text}',`; dire(); };
      i.type = 'text'; i.maxLength = 24; i.placeholder = 'Write a word'; i.autocomplete = 'off'; i.setAttribute('aria-label', 'text, the characters that draw the image'); l.append(code, i); ecrire();
      i.addEventListener('input', () => { const R = reglages.characters; R.text = i.value.trim() ? i.value : ''; if (R.text && R.size < 1.6) { R.size = 2; const s = l.previousElementSibling; s.querySelector('input').value = 2; s.querySelector('input').dispatchEvent(new Event('input')); } ecrire(); appliquer(); }); return l;
    };
    const bloc = (nom, ouvert, remplir) => {
      const d = el('details', 'blocCode'), s = el('summary'), cle = el('b', '', nom), resume = el('code'); d.name = 'blocCode'; d.open = ouvert; s.append(cle, resume); d.append(s);
      const dire = () => { resume.textContent = Object.entries(reglages[nom]).map(([k, v]) => Array.isArray(v) ? '' : `${k}: ${typeof v === 'string' ? `'${v}'` : pc(v)}`).filter(Boolean).join(', '); if (nom === 'colors') { const k = entier || 'mix'; resume.textContent = `${k}: '${c.palettes[reglages.colors[k]].nom}'`; } if (nom === 'colors' && !entier) resume.replaceChildren(...Object.values(reglages.colors).filter(Array.isArray).map(v => { const p = el('i'); p.style.background = hexa(v.map(x => Math.sqrt(x))); return p; })); };
      d.append(...remplir(dire)); return d;
    };
    const source = () => {
      const d = el('details', 'blocCode sourceCode'), s = el('summary'), n = el('code'), pre = el('pre'), copier = el('button', 'bouton', 'Copy'), moi = c; d.name = 'blocCode'; s.append(el('b', '', 'all of its code'), n); copier.type = 'button'; pre.tabIndex = 0; pre.setAttribute('aria-label', 'Source code of ' + c.nom); d.append(s, pre, copier);
      const lignes = () => (moi.source || '').split('\n').filter(l => l.trim()), compter = () => { n.textContent = lignes().length + ' lines'; }; if (moi.source) compter(); else Paquets.creation(moi).then(compter, () => {});
      d.addEventListener('toggle', () => { if (d.open && !pre.firstChild) pre.append(...lignes().map((l, i) => { const x = el('div'); colorer(x, l, i + 1); return x; })); });
      copier.addEventListener('click', async () => { try { await navigator.clipboard.writeText(moi.source); copier.textContent = 'Copied'; } catch { copier.textContent = 'Select the code to copy it'; } setTimeout(() => { copier.textContent = 'Copy'; }, 2200); }); return d;
    };
    const afficher = () => {
      reglages = depart(); const formes = FORMES[c.id], blocs = [];
      if (formes) blocs.push(bloc('shape', true, dire => formes.map(l => ligne('shape', l, dire))));
      blocs.push(bloc('colors', !formes, dire => [melange(dire), ...teintes(dire)]), bloc('motion', false, dire => MOUVEMENT.map(l => ligne('motion', l, dire))), bloc('characters', false, dire => [ligne('characters', SIGNES[0], dire), texte(dire)]), source());
      $('blocsCode').replaceChildren(...blocs); appliquer();
    };
    $('remettreCode').addEventListener('click', () => { const ouvert = [...$('blocsCode').children].findIndex(d => d.open); afficher(); if (ouvert >= 0) $('blocsCode').children[ouvert].open = true; relancer(); });

    const ranger = () => { if (c) c.regle = null; };   // la palette d'essai reste cachée : l'image en cours peut encore s'en servir
    return {
      ouvrir(id) {
        ranger(); const v = trouver(id || '') || c || trouver('rose'), neuf = v !== c; c = v; for (const k in liens) liens[k].toggleAttribute('aria-current', k === c.id);
        const liste = liens[c.id].closest('details'); if (neuf) liste.open = true; if (tactile.matches) $('choixCode').open = false;
        $('nomCode').textContent = c.nom; $('versCreation').href = '#' + c.id; montrer(c); afficher();
        if (neuf && !tactile.matches) { const a = liens[c.id], b = $('listeCodes'); b.scrollTop += a.getBoundingClientRect().top - b.getBoundingClientRect().top - b.clientHeight / 3; }
      },
      quitter: ranger,
    };
  };
  return { creer };
})();
