// L'envers du décor : le défilement de la page fait avancer un petit film calculé en direct, du dragon au trou noir.
window.Envers = (() => {
  const doux = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, entre = (a, b, k) => a + (b - a) * k;
  // Place l'image (576 × 632) dans une toile l × h : elle la couvre toujours, agrandie z fois autour du point visé.
  const cadrer = (l, h, z, x, y) => {
    const e = Math.max(l / 576, h / 632) * z, w = 576 * e, t = 632 * e, borne = (v, grand, petit) => Math.min(0, Math.max(petit - grand, v));
    return [borne(l / 2 - x * e, w, l), borne(h / 2 - y * e, t, h), w, t].map(Math.round);
  };
  const OEIL = [147, 256], SAISONS = ['printemps', 'ete', 'automne', 'hiver'], MURS = { dragon: '#5c1420', cerisier: '#5a1240', trounoir: '#451a0c' };

  const creer = ({ moteur, toile, calme, trouver, colorer, peindre }) => {
    const section = document.getElementById('envers'), boite = document.getElementById('plateau'), pas = [...section.querySelectorAll('.pas')], photo = boite.querySelector('img'), pousse = document.getElementById('pousse'), saisons = [...section.querySelectorAll('#quatre button')];
    let s = 0, actif = false, chapitre = '', choisie = -1, saison = 0, teinte = 0, depart = 0, pleine = 0, avant = 0, clic = [0, 0, -1e9], cadre = null, tape = -1, courant = -1;
    const cerisier = trouver('cerisier'), LIGNES = 15; let lignes = [];
    pousse.append(...Array.from({ length: LIGNES }, () => document.createElement('div')));
    for (const [i, b] of saisons.entries()) b.addEventListener('click', () => { choisie = saison = i; for (const x of saisons) x.setAttribute('aria-pressed', x === b); if (calme) film.rendre(); });

    // La palette glisse d'une saison à l'autre : ce sont les seuls nombres qui changent.
    const melange = {}; Object.defineProperty(cerisier.palettes, 'film', { value: melange, enumerable: false });
    const saisonner = dt => {
      if (choisie < 0 && !calme) { const n = Math.floor((performance.now() - depart) / 3200) % 4; if (n !== saison) { saison = n; for (const [i, x] of saisons.entries()) x.setAttribute('aria-pressed', i === n); } }
      const vise = cerisier.palettes[SAISONS[saison]], k = calme || !melange.a ? 1 : 1 - Math.exp(-dt * 3.4);
      for (const n in vise) if (Array.isArray(vise[n])) melange[n] = vise[n].map((v, i) => entre(melange[n] ? melange[n][i] : v, v, k));
    };
    // Le début du vrai code du cerisier s'écrit pendant que l'arbre pousse.
    const ecrire = k => {
      if (!lignes.length) { if (!cerisier.source) return; lignes = cerisier.source.split('\n').filter(l => l.trim()).slice(0, LIGNES); }
      const total = lignes.join('').length, n = Math.round(total * k); if (n === tape) return; tape = n; let reste = n;
      lignes.forEach((l, i) => { const m = Math.max(0, Math.min(l.length, reste)); reste -= l.length; const d = pousse.children[i]; if (d.dataset.n === String(m)) return; d.dataset.n = m; colorer(d, i + 1, l.slice(0, m)); d.classList.toggle('curseur', m > 0 && m < l.length); });
    };
    const lire = () => { const a = pas[0].getBoundingClientRect(), b = pas[pas.length - 1].getBoundingClientRect(), ya = a.top + a.height / 2, yb = b.top + b.height / 2, y = innerHeight * (innerWidth > 820 ? .52 : .76); return Math.min(pas.length - 1, Math.max(0, (y - ya) / (yb - ya) * (pas.length - 1))); };

    const film = {
      get actif() { return actif; },
      // Le film prend la toile quand le plateau occupe l'écran, et la rend ensuite à la galerie.
      situer(libre) {
        const b = boite.getBoundingClientRect(), dedans = libre && b.height > 0 && Math.min(b.bottom, innerHeight) - Math.max(b.top, 0) > Math.min(b.height, innerHeight) * .5;
        const c = Math.round(lire()); if (c !== courant) { courant = c; pas.forEach((x, i) => x.classList.toggle('la', i === c)); }
        if (dedans === actif) { if (actif && calme) film.rendre(); return false; }
        actif = dedans; if (actif) { s = lire(); chapitre = ''; boite.append(toile); film.rendre(); } return true;
      },
      toucher(e) { if (!cadre) return; const b = toile.getBoundingClientRect(), k = toile.width / b.width; clic = [((e.clientX - b.left) * k - cadre[0]) / cadre[2] * 576, ((e.clientY - b.top) * k - cadre[1]) / cadre[3] * 632, performance.now()]; },
      rendre(finesse = 1, but = [0, 0]) {
        const vise = calme ? Math.round(lire()) : lire(), maintenant = performance.now(), dt = Math.min(.05, (maintenant - avant) / 1000); avant = maintenant; s += (vise - s) * (calme ? 1 : 1 - Math.exp(-dt * 7));
        const id = s < 3.5 ? 'dragon' : s < 5.5 ? 'cerisier' : 'trounoir';
        if (id !== chapitre) {
          chapitre = id; depart = maintenant; pleine = 0; clic = [0, 0, -1e9]; photo.src = `img/${id}.jpg`; section.dataset.mur = MURS[id]; peindre(MURS[id]); section.style.setProperty('--teinte', trouver(id).teinte);
          if (moteur && (!trouver(id).preparer || !calme && !moteur.prete(trouver(id)))) { toile.style.display = 'none'; moteur.attendre(trouver(id)).then(() => { if (chapitre === id) { chapitre = ''; if (actif) film.rendre(); } }).catch(() => { /* l'image reste */ }); }
          else if (moteur) try { moteur.charger(trouver(id)); toile.style.display = 'block'; } catch (e) { console.error(id, e); toile.style.display = 'none'; }
        }
        photo.style.visibility = moteur && toile.style.display !== 'none' ? 'hidden' : '';
        ecrire(calme ? 1 : doux(3.55, 4.25, s)); if (!moteur || toile.style.display === 'none') return;
        const d = Math.min(devicePixelRatio || 1, 1.5) * finesse, l = Math.max(1, Math.round(boite.clientWidth * d)), h = Math.max(1, Math.round(boite.clientHeight * d)); if (toile.width !== l || toile.height !== h) { toile.width = l; toile.height = h; }
        const vie = calme ? 0 : (maintenant - depart) / 1000, o = { graine: 0, angle: [0, 0], souris: [0, 0], clic: [clic[0], clic[1], Math.min(99, (maintenant - clic[2]) / 1000)] }; let t, z = 1, x = 288, y = 316, etape = 3;
        if (id === 'dragon') {
          t = 13.9 + vie; o.palette = 'jade'; const k = doux(.45, 1, s) - doux(2.5, 2.95, s); z = Math.pow(5.2, k); x = entre(288, OEIL[0], Math.min(1, k * 1.6)); y = entre(316, OEIL[1], Math.min(1, k * 1.6));
          etape = doux(.4, .95, s) + doux(1.4, 1.95, s) + doux(2.15, 2.6, s);
        } else if (id === 'cerisier') {
          const g = calme ? 1 : doux(3.5, 4.4, s); pleine = g >= 1 ? pleine + dt : 0; t = 1 + 6 * g + pleine; saisonner(dt); o.palette = 'film'; o.souris = [but[0] * .5, 0]; y = 340;
        } else { t = 8 + vie; o.palette = 'braise'; o.souris = [but[0] * .6, calme ? .2 : but[1] * .9]; z = Math.pow(2.5, doux(6.3, 7, s)); y = 306; }
        cadre = cadrer(l, h, z, x, y);
        moteur.rendre(t, { ...o, cadre, etape });
        // Un passage au noir entre deux créations.
        toile.style.opacity = calme ? 1 : Math.min(1, Math.min(Math.abs(s - 3.5), Math.abs(s - 5.5)) * 7);
      },
      rendreToile() { toile.style.opacity = ''; },
    };
    if (!moteur) Paquets.creation(cerisier).then(() => film.rendre(), () => {});
    return film;
  };
  return { creer, cadrer, doux, OEIL };
})();
