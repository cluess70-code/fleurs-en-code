// La barre du haut : la fleur ramène à l'accueil, un projecteur éclaire l'onglet où l'on est,
// et « Les galeries » ouvre les sept salles, chacune derrière sa porte.
const Barre = (() => {
  'use strict';
  // La fleur du logo est calculée case par case, comme les images du site : huit pétales et un cœur doré.
  const melange = (a, b, k) => a.map((x, i) => Math.round(x + (b[i] - x) * Math.max(0, Math.min(1, k))));
  const fleur = () => {
    const N = 19, m = (N - 1) / 2; let cases = '';
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = (i - m) / m, y = (j - m) / m, r = Math.hypot(x, y), a = Math.atan2(y, x), petale = Math.abs(Math.cos(4 * a)), bord = .8 + .24 * Math.pow(petale, .6);
      if (r > bord) continue;
      let c = r < .27 ? melange([255, 236, 140], [238, 150, 30], Math.hypot(x + .06, y + .09) / .3) : r < .36 ? [120, 14, 26] : melange([226, 40, 44], [255, 246, 236], (r - .4) / .42);
      if (r >= .36) c = melange(c, [196, 22, 48], (1 - petale) * 1.5 - .75);                // le creux entre deux pétales
      cases += `<rect x="${i * 10 + 1}" y="${j * 10 + 1}" width="8.6" height="8.6" rx="2.2" fill="rgb(${c})" style="--r:${r.toFixed(2)}"/>`;
    }
    return `<svg viewBox="0 0 ${N * 10} ${N * 10}" aria-hidden="true">${cases}</svg>`;
  };
  const creer = ({ SALLES, photo, trouver }) => {
    const $ = id => document.getElementById(id), bouton = $('ouvrirGaleries'), menu = $('galeries'), portes = $('portes'), nav = $('salles'), lumiere = $('faisceau');
    document.querySelector('.marque').insertAdjacentHTML('afterbegin', fleur());
    const liens = SALLES.map((s, i) => {
      const a = document.createElement('a'), nom = document.createElement('b'), nombre = document.createElement('small'); a.className = 'porte'; a.href = '#' + s.id; a.style.setProperty('--porte', s.mur); a.style.setProperty('--n', i);
      nom.textContent = s.nom; nombre.textContent = `${s.ids.length} images`; a.append(nom, nombre); portes.append(a); return a;
    });
    // Les photos des portes ne sont chargées que lorsqu'on s'approche du menu.
    let garni = false; const garnir = () => { if (garni) return; garni = true; liens.forEach((a, i) => a.prepend(photo(trouver(SALLES[i].ids[0])))); };
    let ouvert = false, depart = 0;
    const basculer = (oui, rendre) => {
      if (oui === ouvert) return; ouvert = oui; garnir(); depart = scrollY; bouton.setAttribute('aria-expanded', oui); menu.inert = !oui; document.body.classList.toggle('galeriesOuvertes', oui); eclairer();
      if (rendre) bouton.focus();
    };
    bouton.addEventListener('pointerenter', garnir); bouton.addEventListener('focus', garnir);
    bouton.addEventListener('click', () => basculer(!ouvert));
    $('voile').addEventListener('click', () => basculer(false));
    menu.addEventListener('click', e => { if (e.target.closest('a,button')) basculer(false); });
    addEventListener('hashchange', () => basculer(false));
    addEventListener('scroll', () => { if (ouvert && Math.abs(scrollY - depart) > 160) basculer(false); }, { passive: true });
    $('barre').addEventListener('focusout', e => { if (ouvert && e.relatedTarget && !$('barre').contains(e.relatedTarget)) basculer(false); });
    $('barre').addEventListener('keydown', e => {
      if (e.key === 'Escape' && ouvert) { basculer(false, true); e.stopPropagation(); return; }
      // La touche Tab passe du bouton aux portes, et revient en arrière avec Maj.
      if (e.key === 'Tab' && ouvert && (e.shiftKey ? document.activeElement === liens[0] : document.activeElement === bouton)) { (e.shiftKey ? bouton : liens[0]).focus(); e.preventDefault(); return; }
      const i = liens.indexOf(document.activeElement), pas = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (document.activeElement === bouton && e.key === 'ArrowDown') { basculer(true); liens[0].focus(); } else if (i >= 0 && pas) liens[(i + pas + liens.length) % liens.length].focus(); else return;
      e.preventDefault(); e.stopPropagation();
    });

    // Le projecteur glisse vers l'onglet survolé, puis revient sur celui de la page.
    const onglets = [bouton, ...nav.querySelectorAll('a')]; let ici = null, vise = null;
    const eclairer = () => {
      const o = ouvert ? bouton : vise || ici; lumiere.classList.toggle('allume', !!o); for (const x of onglets) x.classList.toggle('eclaire', x === o); if (!o) return;
      const neuf = !lumiere.style.width; if (neuf) lumiere.style.transition = 'none';
      lumiere.style.width = o.offsetWidth + 'px'; lumiere.style.translate = o.offsetLeft + 'px 0'; if (neuf) { lumiere.offsetWidth; lumiere.style.transition = ''; }
    };
    for (const o of onglets) { o.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { vise = o; eclairer(); } }); o.addEventListener('focus', () => { if (o.matches(':focus-visible')) { vise = o; eclairer(); } }); o.addEventListener('blur', () => { vise = null; eclairer(); }); }
    nav.addEventListener('pointerleave', () => { vise = null; eclairer(); });
    addEventListener('resize', () => eclairer()); if (document.fonts) document.fonts.ready.then(() => eclairer());
    return {
      // hash : la page ou la salle où l'on se trouve, vide sur l'accueil
      situer(hash) {
        const salle = SALLES.find(s => '#' + s.id === hash); ici = salle ? bouton : onglets.find(o => o.hash && o.hash === hash) || null;
        for (const o of onglets.slice(1)) o.toggleAttribute('aria-current', o === ici); for (const a of liens) a.toggleAttribute('aria-current', a.hash === hash);
        $('salleIci').textContent = salle ? salle.nom : ''; bouton.classList.toggle('situe', !!salle); eclairer();
      },
    };
  };
  return { creer, fleur };
})();
