// La page « Your garden » : les places à toucher sur l'image, les sachets de graines, l'arrosoir et le panier. Le jardin lui-même est dans js/semis.js.
window.Potager = (() => {
  const jours = n => n < 1 / 24 ? 'in a few minutes' : n < .9 ? `in about ${Math.max(1, Math.round(n * 24))} ${Math.round(n * 24) > 1 ? 'hours' : 'hour'}` : `in about ${Math.ceil(n - .05)} ${Math.ceil(n - .05) > 1 ? 'days' : 'day'}`;
  const creer = ({ $, el, calme, entrer, redessiner }) => {
    const S = SEMIS, scene = $('cadreSemis'), boutons = []; let choisie = -1, fx = 1, fy = 1, sur = 0, dernier = '', temps = 0;
    const etape = q => q >= 1 ? 'In bloom' : q > .76 ? 'Opening' : q > .4 ? 'In bud' : q > .16 ? 'Growing' : q > .02 ? 'Sprouting' : 'Just planted';
    for (let i = 0; i < 8; i++) { const b = el('button', 'place'); b.type = 'button'; b.addEventListener('click', () => { choisir(i === choisie ? -1 : i); if (choisie >= 0 && innerWidth <= 820) $('soinSemis').scrollIntoView({ block: 'nearest', behavior: calme ? 'instant' : 'smooth' }); }); boutons.push(b); $('placesSemis').append(b); }
    // Les sachets : une image, un nom, le temps avant la fleur.
    for (const f of S.ESPECES) { const G = S.GRAINES[f], b = el('button', 'sachet'), im = new Image(88, 88); im.src = `img/tiges/${G.stem.split('_')[0]}.webp`; im.alt = ''; b.type = 'button'; b.append(im, el('b', '', G.nom), el('small', '', `${G.jours} days`)); b.addEventListener('click', () => { S.semer(choisie, f); if (calme) S.avancer(0, true); dire(`${G.nom} planted. Water it once a day.`); peindre(); boutons[choisie].focus({ preventScroll: true }); }); $('sachets').append(b); }
    const dire = t => { $('direSemis').textContent = t; };
    const placer = () => {
      for (let i = 0; i < 8; i++) {
        const { x, y, s } = S.lieu(i), p = S.places[i], b = boutons[i], h = p ? Math.max(70, 40 + S.GRAINES[p.f].h * (p.f === 'lavande' ? 3.4 : 1) * s * (.1 + .9 * S.pousse(p)) + 45 * s) : 64, l = p ? 128 * s : 64;
        b.style.left = ((x - 288) / (576 * fx) + .5) * 100 + '%'; b.style.top = ((y + 16 - 316) / (632 * fy) + .5) * 100 + '%'; b.style.height = h / (632 * fy) * 100 + '%'; b.style.width = l / (576 * fx) * 100 + '%';
      }
    };
    const peindre = () => {
      const l = S.places, vides = l.filter(p => !p).length, soif = l.filter(S.assoiffee).length, plantees = 8 - vides; S.choisir(choisie);
      boutons.forEach((b, i) => { const p = l[i]; b.classList.toggle('vide', !p); b.classList.toggle('soif', !!S.assoiffee(p)); b.setAttribute('aria-pressed', i === choisie); b.setAttribute('aria-label', p ? `${S.GRAINES[p.f].nom}, ${etape(S.pousse(p)).toLowerCase()}` : `Empty spot ${i + 1}, plant a seed`); });
      const p = choisie >= 0 ? l[choisie] : null; $('grainesSemis').hidden = choisie < 0 || !!p; $('planteSemis').hidden = !p;
      if (p) { const q = S.pousse(p), G = S.GRAINES[p.f], n = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(p.t).setHours(0, 0, 0, 0)) / 864e5) + 1; $('nomPlante').textContent = G.nom; $('etatPlante').textContent = q >= 1 ? `In bloom. Day ${Math.max(1, n)}.` : `${etape(q)}. Day ${Math.max(1, n)}, blooms ${jours(S.reste(p))}.`; $('barrePlante').value = q; $('barrePlante').setAttribute('aria-valuetext', Math.round(q * 100) + '%'); $('cueillir').textContent = q >= 1 ? 'Pick it' : sur ? 'Yes, dig it up' : 'Dig it up'; $('cueillir').classList.toggle('fort', q >= 1); }
      $('arroser').disabled = !soif || S.devance; $('arroser').lastElementChild.textContent = soif || !plantees ? 'Water the garden' : l.some(p => p && S.pousse(p) < 1) ? 'Watered for today' : 'All in bloom'; $('devancer').disabled = !l.some(p => p && S.pousse(p) < 1);
      const c = Object.entries(S.cueillies), total = c.reduce((n, [, k]) => n + k, 0); $('panier').hidden = !total; if (total) { $('motPanier').textContent = `${total} ${total > 1 ? 'flowers' : 'flower'} picked`; $('nouer').href = S.nouer(); $('fleursPanier').replaceChildren(...c.map(([f, n]) => { const x = el('span'), im = new Image(44, 44); im.src = `img/tiges/${S.GRAINES[f].stem.split('_')[0]}.webp`; im.alt = S.GRAINES[f].nom; x.append(im, `×${n}`); return x; })); }
      $('gardeSemis').textContent = S.garde ? 'Your garden is kept in this browser only.' : 'This browser won’t keep your garden: it will be gone when you close the page.';
      $('semis').classList.toggle('nu', !plantees); placer(); if (calme) redessiner();
    };
    const choisir = i => { choisie = i; sur = 0; peindre(); };
    $('arroser').addEventListener('click', () => { const n = S.arroser(); if (!n) return; if (calme) S.avancer(0, true); else S.pleuvoir(performance.now() / 1000); dire(n > 1 ? `${n} plants watered. Come back tomorrow.` : 'Watered. Come back tomorrow.'); peindre(); });
    $('cueillir').addEventListener('click', () => { const p = S.places[choisie], fleurie = S.pousse(p) >= 1; if (!fleurie && !sur) { sur = 1; peindre(); return; } S.retirer(choisie, fleurie); dire(fleurie ? `${S.GRAINES[p.f].nom} picked.` : 'The spot is free again.'); sur = 0; peindre(); boutons[choisie].focus({ preventScroll: true }); });
    // Un aperçu : tout pousse d'un coup, puis revient à aujourd'hui.
    $('devancer').addEventListener('click', () => { clearTimeout(temps); const oui = !S.devance; S.devancer(oui); if (calme) S.avancer(0, true); $('devancer').textContent = oui ? 'Back to today' : 'Peek ahead'; $('devancer').setAttribute('aria-pressed', oui); peindre(); if (oui) temps = setTimeout(() => { if (S.devance) $('devancer').click(); }, 12000); });
    const ciel = () => S.ciel(document.documentElement.dataset.heure);
    // Une autre page a pu changer le jardin, et le temps passe : on relit chaque demi-minute.
    setInterval(() => { if (!$('semis').hidden) { ciel(); peindre(); } }, 30000); addEventListener('storage', () => { if (!$('semis').hidden) peindre(); });
    return {
      ouvrir() { ciel(); entrer(); if (calme) S.avancer(0, true); else S.revoir(); const vide = S.places.every(p => !p); choisir(vide ? 1 : -1); dire(''); },
      quitter() { if (S.devance) $('devancer').click(); },
      // Le champ couvert par l'image, à la taille de son cadre.
      cadrer(l, h) { const a = l / h, b = 576 / 632, x = Math.max(1, a / b), y = Math.max(1, b / a), cle = x.toFixed(3) + y.toFixed(3); if (cle !== dernier) { dernier = cle; fx = x; fy = y; S.elargir(x); placer(); } return [x, y]; },
    };
  };
  return { creer };
})();
