// La loupe : plein écran, zoom jusqu'aux caractères et déplacement, pour toutes les créations.
window.Loupe = (() => {
  const LARGEUR = 576, HAUTEUR = 632, CASES = 230, icone = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const creer = ({ toile, calme, rendre }) => {
    const vise = { z: 1, x: 288, y: 316 }, vue = { ...vise }; let cadre = null, hote = null, plein = false, avant = 0, repos = 0, retour = null;
    const outils = document.createElement('div'); outils.id = 'outils';
    const bouton = (classe, nom, contenu, f) => { const b = document.createElement('button'); b.type = 'button'; b.className = classe; b.setAttribute('aria-label', nom); b.title = nom; b.innerHTML = contenu; b.addEventListener('click', f); outils.append(b); return b; };
    const pres = bouton('texte', '', '', () => (vise.z > 1.05 ? entier() : approcher())), moins = bouton('', 'Zoom out', icone('M5 12h14'), () => zoomer(1 / 1.6)), plus = bouton('', 'Zoom in', icone('M5 12h14M12 5v14'), () => zoomer(1.6)), grand = bouton('', '', '', () => basculer()); pres.removeAttribute('title'); pres.removeAttribute('aria-label');

    const taille = () => { const b = toile.parentNode; return [b.clientWidth || 1, b.clientHeight || 1]; };
    // Sans zoom, l'image tient tout entière dans l'écran.
    const large = () => plein || !!hote && hote.id === 'cadre';       // la page d'une création montre, elle aussi, la scène au-delà de son cadre
    const base = (l, h) => large() ? Math.min(l / LARGEUR, h / HAUTEUR) : l / LARGEUR;
    // En plein écran, la scène continue autour de l'image : combien de fois sa largeur et sa hauteur, puis la marge de chaque côté.
    const champ = (l, h) => large() ? [Math.max(1, l / (LARGEUR * base(l, h))), Math.max(1, h / (HAUTEUR * base(l, h)))] : [1, 1], marge = (l, h) => champ(l, h).map((c, i) => (c - 1) / 2 * [LARGEUR, HAUTEUR][i]);
    const maximum = () => { const [l, h] = taille(); return Math.max(3, 60 * CASES / (base(l, h) * LARGEUR)); };   // chaque case de départ fait alors 60 pixels, et s'est elle-même divisée en cases plus fines
    const borner = () => { const [l, h] = taille(), e = base(l, h) * vise.z, a = marge(l, h); for (const [k, ecran, total, autour] of [['x', l, LARGEUR, a[0]], ['y', h, HAUTEUR, a[1]]]) { const m = ecran / e / 2 - autour; vise[k] = m * 2 >= total ? total / 2 : Math.max(m, Math.min(total - m, vise[k])); } };
    const noter = () => {
      moins.disabled = vise.z <= 1.01; plus.disabled = vise.z >= maximum() - .01; pres.textContent = vise.z > 1.05 ? 'See the whole image' : 'See the characters'; toile.classList.toggle('proche', vise.z > 1.01);
      grand.innerHTML = icone(plein ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'); const n = plein ? 'Exit full screen' : 'Full screen'; grand.setAttribute('aria-label', n); grand.title = n; if (calme) rendre();
    };
    // Le point de l'image sous le doigt ou la souris reste à sa place pendant le zoom.
    const zoomer = (f, px, py) => {
      const [l, h] = taille(), e = base(l, h), z = Math.max(1, Math.min(maximum(), vise.z * f)), dx = (px ?? l / 2) - l / 2, dy = (py ?? h / 2) - h / 2;
      vise.x += dx / (e * vise.z) - dx / (e * z); vise.y += dy / (e * vise.z) - dy / (e * z); vise.z = z; borner(); noter();
    };
    const entier = () => { vise.z = 1; borner(); noter(); };
    // Choisit l'endroit le plus riche en détails, plutôt que le milieu qui peut être vide.
    const approcher = () => {
      const n = 24, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); let mieux = -1; vise.x = 288; vise.y = 316;
      if (cadre) {
        const [cx, cy] = champ(...taille()), [ax, ay] = marge(...taille());
        g.drawImage(toile, cadre[0], cadre[1], cadre[2], cadre[3], 0, 0, n, n); const d = g.getImageData(0, 0, n, n).data, v = (i, j) => { const k = (j * n + i) * 4; return [d[k], d[k + 1], d[k + 2]]; };
        for (let j = 4; j < n - 4; j++) for (let i = 4; i < n - 4; i++) { let s = 0; const a = v(i, j); for (const [p, q] of [[2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, -1]]) { const b = v(i + p, j + q); s += Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); } s = (s + Math.max(...a)) * (1.2 - Math.hypot(i - n / 2, j - n / 2) / n); if (s > mieux) { mieux = s; vise.x = (i + .5) / n * LARGEUR * cx - ax; vise.y = (j + .5) / n * HAUTEUR * cy - ay; } }
      }
      vise.z = Math.max(2.4, maximum() * .6); borner(); noter();
    };

    // Les boutons sont rangés sous l'image ; en plein écran ils passent dessus.
    const ranger = () => { const place = !plein && hote.closest('.scene')?.querySelector('.commandes'); (place || hote).append(outils); outils.classList.toggle('dessus', !place); };
    // ---------- Plein écran : celui du navigateur, ou à défaut l'image qui couvre toute la fenêtre ----------
    const poser = oui => {
      if (plein === oui) return; const b = toile.parentNode; plein = oui; document.body.classList.toggle('plein', oui); (oui ? b : retour || b).classList.toggle('grand', oui); retour = oui ? b : null; Object.assign(vise, { z: 1, x: 288, y: 316 }); Object.assign(vue, vise); ranger(); reveiller(); noter(); rendre();
    };
    const basculer = async () => {
      if (plein) { if (document.fullscreenElement) await document.exitFullscreen().catch(() => {}); poser(false); grand.focus({ preventScroll: true }); return; }
      const b = toile.parentNode; poser(true); try { await (b.requestFullscreen ? b.requestFullscreen({ navigationUI: 'hide' }) : b.webkitRequestFullscreen?.()); } catch { /* L'image couvre déjà la fenêtre. */ }
    };
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && plein) poser(false); else if (calme) rendre(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && plein && !document.fullscreenElement) poser(false); });
    // Les boutons s'effacent quand on regarde sans bouger.
    const reveiller = () => { outils.classList.remove('cache'); clearTimeout(repos); if (plein) repos = setTimeout(() => { if (!outils.contains(document.activeElement) || !document.activeElement.matches(':focus-visible')) outils.classList.add('cache'); }, 2600); };
    for (const n of ['pointermove', 'pointerdown', 'keydown']) addEventListener(n, () => { if (plein) reveiller(); }, { passive: true });
    addEventListener('resize', () => { borner(); if (calme) rendre(); });

    toile.addEventListener('wheel', e => { if (!outils.isConnected || hote !== toile.parentNode || !(plein || e.ctrlKey || vise.z > 1.01)) return; e.preventDefault(); const b = toile.getBoundingClientRect(); zoomer(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * (e.ctrlKey ? .012 : .0032)), e.clientX - b.left, e.clientY - b.top); }, { passive: false });
    // Deux doigts pour zoomer ; un seul pour se déplacer une fois l'image agrandie.
    const doigts = new Map(); let ecart = 0;
    toile.addEventListener('pointerdown', e => { doigts.set(e.pointerId, [e.clientX, e.clientY]); ecart = 0; });
    for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { doigts.delete(e.pointerId); ecart = 0; });
    addEventListener('pointermove', e => {
      const p = doigts.get(e.pointerId); if (!p || hote !== toile.parentNode) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY;
      if (doigts.size === 2) { const [a, c] = [...doigts.values()], d = Math.hypot(a[0] - c[0], a[1] - c[1]), b = toile.getBoundingClientRect(); if (ecart) zoomer(d / ecart, (a[0] + c[0]) / 2 - b.left, (a[1] + c[1]) / 2 - b.top); ecart = d; }
      else if (vise.z > 1.01) { const [l, h] = taille(), e2 = base(l, h) * vise.z; vise.x -= dx / e2; vise.y -= dy / e2; borner(); vue.x = vise.x; vue.y = vise.y; if (calme) rendre(); }
    });

    // Le niveau de détail suit la taille des cases à l'écran ; il change en fondu, et baisse si l'ordinateur peine.
    const NIVEAUX = [1, 1.5, 2, 3, 4], detail = [1, 1, 0]; let change = 0;
    const affiner = (cellule, visibles, aise) => {
      let but = 1; for (const n of NIVEAUX) if (n * 1.13 < Math.sqrt(cellule / 2.3) * 1.5 && visibles * 9 * n * n < 1.25e6 * aise * aise) but = n;
      const n = performance.now(); if (detail[1] !== but && detail[2] === 0) { detail[1] = but; change = n; }
      if (detail[1] !== detail[0]) { detail[2] = calme ? 1 : Math.min(1, (n - change) / 420); if (detail[2] >= 1) { detail[0] = detail[1]; detail[2] = 0; } } return detail;
    };

    noter();
    return {
      get plein() { return plein; }, get large() { return large() && toile.parentNode === hote; }, get occupe() { return vise.z > 1.01 || doigts.size > 1; },
      installer() { hote = toile.parentNode; ranger(); noter(); },
      remettre() { Object.assign(vise, { z: 1, x: 288, y: 316 }); Object.assign(vue, vise); noter(); },
      quitter() { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); poser(false); },
      taille,
      // Le cadre de l'image dans la toile l × h, et la netteté des caractères selon leur taille à l'écran.
      viser(l, h, aise = 1) {
        const n = performance.now(), k = calme ? 1 : 1 - Math.exp(-Math.min(.05, (n - avant) / 1000) * 9); avant = n; vue.z *= Math.pow(vise.z / vue.z, k); for (const q of ['x', 'y']) vue[q] += (vise[q] - vue[q]) * k;
        const [cl, ch] = taille(), r = l / cl, e = base(cl, ch) * vue.z * r, [fx, fy] = champ(cl, ch), [ax, ay] = marge(cl, ch), w = LARGEUR * fx * e, t = HAUTEUR * fy * e, place = (v, total, ecran) => total <= ecran + 1 ? (ecran - total) / 2 : Math.min(0, Math.max(ecran - total, ecran / 2 - v * e));
        cadre = [place(vue.x + ax, w, l), place(vue.y + ay, t, h), w, t].map(Math.round); return { cadre, points: r, net: 1, ecran: [fx, fy], detail: affiner(w / fx / r / CASES, Math.min(1, l / w) * Math.min(1, h / t) * CASES * 198 * fx * fy, aise) };
      },
      point(x, y) { const b = toile.getBoundingClientRect(), k = toile.width / b.width, c = cadre || [0, 0, toile.width, toile.height], [cx, cy] = champ(...taille()), [ax, ay] = marge(...taille()); return [((x - b.left) * k - c[0]) / c[2] * LARGEUR * cx - ax, ((y - b.top) * k - c[1]) / c[3] * HAUTEUR * cy - ay]; },
    };
  };
  return { creer };
})();
