// La barre du haut : la fleur ramène à l'accueil, un projecteur éclaire l'onglet où l'on est,
// et « Les galeries » ouvre les huit salles, chacune derrière sa porte.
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
  // Un petit dessin par salle, au trait, repris dans la barre du haut et en bas de page.
  const tour = (d, n) => Array.from({ length: n }, (_, i) => `<path d="${d}" transform="rotate(${i * 360 / n} 12 12)"/>`).join('');
  const DESSINS = {
    bouquets: '<circle cx="12" cy="6" r="2.800"/><circle cx="6.800" cy="9.200" r="2.400"/><circle cx="17.200" cy="9.200" r="2.400"/><path d="M4.500 11.500 10.600 17h2.800l6.100-5.500M10.600 17 8.800 21.500h6.400L13.400 17"/>',
    jardin: '<circle cx="12" cy="12" r="2.5"/>' + tour('M10.6 9.9C8.7 6.6 9.9 3 12 3s3.3 3.6 1.4 6.9', 5), arbres: '<path d="M12 21v-9M12 17l3.2-2.6M7.4 15a4.1 4.1 0 0 1-1-8A5.7 5.7 0 0 1 17.600 7a4.100 4.100 0 0 1-1 8z"/>', eau: '<path d="M3 7.500c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 12.500c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 17.500c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
    paysages: '<path d="M2.500 19 9 8l4.200 7 2.500-3.800L21.500 19zM7 11.400l2 1.500 2-1.500"/><circle cx="17" cy="6" r="2"/>', animaux: '<path d="M12 12.500c2.600 0 5 2.800 5 5.200 0 1.700-1.300 2.500-2.700 2.300-1.500-.2-3.100-.2-4.600 0-1.400.2-2.700-.6-2.700-2.300 0-2.400 2.400-5.200 5-5.200z"/><ellipse cx="9.200" cy="6.800" rx="1.700" ry="2.400"/><ellipse cx="14.800" cy="6.800" rx="1.700" ry="2.400"/><ellipse cx="4.900" cy="11.200" rx="1.500" ry="2.100"/><ellipse cx="19.100" cy="11.200" rx="1.500" ry="2.100"/>',
    ciel: '<circle cx="12" cy="12" r="5"/><path d="M7.200 13.600C4.200 15.600 2.500 17.400 3 18.300c.8 1.300 5.500-.4 10.500-3.600s8.300-6.900 7.500-8.200c-.5-.8-2.800-.5-5.800.7"/>', nuit: '<path d="M19.500 14.600A8.300 8.300 0 1 1 9.400 4.500a6.700 6.700 0 0 0 10.100 10.100zM17 3.500v4M15 5.500h4"/>', tableaux: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m6.500 16 3.500-4.600 2.700 3.200 1.900-2.200 2.900 3.600z"/><circle cx="15.800" cy="8.600" r="1.100"/>',
    site: '<circle cx="12" cy="12" r="9"/><path d="m15.800 8.200-2.300 5.300-5.300 2.300 2.300-5.300z"/>', de: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><g class="points"><path d="M8.600 8.600h.01M15.400 15.400h.01M12 12h.01M15.400 8.600h.01M8.600 15.400h.01"/></g>',
  }, dessin = id => `<svg class="dessin" viewBox="0 0 24 24" aria-hidden="true">${DESSINS[id].replace(/(\.\d)00/g, '$1')}</svg>`;
  const creer = ({ SALLES, photo, trouver }) => {
    const $ = id => document.getElementById(id), bouton = $('ouvrirGaleries'), menu = $('galeries'), portes = $('portes'), nav = $('salles'), lumiere = $('faisceau');
    document.querySelector('.marque').insertAdjacentHTML('afterbegin', fleur()); $('hasard').insertAdjacentHTML('afterbegin', dessin('de'));
    const liens = SALLES.map((s, i) => {
      const a = document.createElement('a'), nom = document.createElement('b'), nombre = document.createElement('small'); a.className = 'porte'; a.href = '#' + s.id; a.style.setProperty('--porte', s.mur); a.style.setProperty('--n', i);
      nom.textContent = s.nom; nombre.textContent = `${s.ids.length} images`; a.append(nom, nombre); portes.append(a); return a;
    });
    // Les photos des portes ne sont chargées que lorsqu'on s'approche du menu.
    let garni = false; const garnir = () => { if (garni) return; garni = true; liens.forEach((a, i) => a.prepend(photo(trouver(SALLES[i].ids[0])))); };
    let ouvert = false, depart = 0;
    const basculer = (oui, rendre) => {
      if (oui === ouvert) return; ouvert = oui; garnir(); depart = scrollY; bouton.setAttribute('aria-expanded', oui); menu.inert = !oui; document.body.classList.toggle('galeriesOuvertes', oui); mesurer(); eclairer();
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

    // L'onglet Galleries prend la largeur exacte du mot qu'il montre ; ses voisins glissent jusqu'à leur nouvelle place.
    const panneau = bouton.querySelector('.panneau'), mesurer = () => {
      const mot = bouton.classList.contains('situe') && !ouvert ? $('salleIci') : panneau.firstElementChild, w = Math.ceil(mot.offsetWidth) + 'px'; if (panneau.style.width === w) return;
      const avant = onglets.map(o => o.getBoundingClientRect().left), neuf = !panneau.style.width; panneau.style.width = w; if (neuf || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      onglets.forEach((o, i) => { const d = avant[i] - o.getBoundingClientRect().left; if (Math.abs(d) > .5) o.animate([{ transform: `translateX(${d}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.3,1,.4,1)' }); });
    };
    // Le projecteur glisse vers l'onglet survolé, puis revient sur celui de la page.
    const onglets = [bouton, ...nav.querySelectorAll('a')]; let ici = null, vise = null;
    const eclairer = () => {
      const o = ouvert ? bouton : vise || ici; lumiere.classList.toggle('allume', !!o); for (const x of onglets) x.classList.toggle('eclaire', x === o); if (!o) return;
      const neuf = !lumiere.style.width; if (neuf) lumiere.style.transition = 'none';
      lumiere.style.width = o.offsetWidth + 'px'; lumiere.style.translate = o.offsetLeft + 'px 0'; if (neuf) { lumiere.offsetWidth; lumiere.style.transition = ''; }
    };
    for (const o of onglets) { o.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { vise = o; eclairer(); } }); o.addEventListener('focus', () => { if (o.matches(':focus-visible')) { vise = o; eclairer(); } }); o.addEventListener('blur', () => { vise = null; eclairer(); }); }
    nav.addEventListener('pointerleave', () => { vise = null; eclairer(); });
    new ResizeObserver(() => { mesurer(); eclairer(); }).observe(nav); if (document.fonts) document.fonts.ready.then(() => { mesurer(); eclairer(); });
    return {
      // hash : la page ou la salle où l'on se trouve, vide sur l'accueil
      situer(hash) {
        const salle = SALLES.find(s => '#' + s.id === hash); ici = salle ? bouton : onglets.find(o => o.hash && o.hash === hash) || null;
        for (const o of onglets.slice(1)) o.toggleAttribute('aria-current', o === ici); for (const a of liens) a.toggleAttribute('aria-current', a.hash === hash);
        // Dans une salle, l'onglet tourne comme un panneau : le nom de la salle prend la place du mot « Galleries », qui revient quand le menu est ouvert.
        if (salle) $('salleIci').innerHTML = dessin(salle.id) + `<span>${salle.nom}</span>`; bouton.setAttribute('aria-label', salle ? `Galleries, you are in ${salle.nom}` : 'Galleries'); bouton.classList.toggle('situe', !!salle); mesurer(); eclairer();
      },
    };
  };
  return { creer, fleur, dessin };
})();
