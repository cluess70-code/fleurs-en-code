// Le musée suit l'heure et la saison du visiteur : la couleur des murs, la lumière, l'astre de l'entrée et ce qui tombe du ciel.
window.Heure = (() => {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, PHASES = { aube: 'Aube', jour: 'Jour', soir: 'Soir', nuit: 'Nuit' }, SAISONS = { hiver: 'Hiver', printemps: 'Printemps', ete: 'Été', automne: 'Automne' }, DE = { hiver: 'd’hiver', printemps: 'de printemps', ete: 'd’été', automne: 'd’automne' };
  const choix = { heure: '', saison: '' }; let phase, saison, prevenir = () => {};

  // ---------- L'heure et la saison, d'après l'horloge de l'appareil ----------
  const lire = (d = new Date()) => {
    const an = d.getFullYear(), janvier = new Date(an, 0, 1).getTimezoneOffset(), juillet = new Date(an, 6, 1).getTimezoneOffset(), zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const sud = janvier < juillet || /^(Australia|Antarctica)|Johannesburg|Maputo|Harare|Lusaka|Windhoek|Gaborone|Antananarivo|Reunion|Mauritius|Mayotte|Noumea|Tahiti|Fiji|Auckland|Sao_Paulo|Buenos_Aires|Argentina|Montevideo|Asuncion|Santiago|Lima|La_Paz/.test(zone);
    const jour = Math.floor((d - new Date(an, 0, 0)) / 864e5), rang = (jour + (sud ? 182 : 0)) % 365, s = rang < 79 || rang >= 355 ? 'hiver' : rang < 172 ? 'printemps' : rang < 265 ? 'ete' : 'automne';
    // La durée du jour change avec la date : courte en hiver, longue en été.
    const incline = -23.44 * Math.PI / 180 * Math.cos(2 * Math.PI * (rang + 10) / 365), demi = Math.acos(-Math.tan(.78) * Math.tan(incline)) * 12 / Math.PI, midi = 12.6 + (d.getTimezoneOffset() < Math.max(janvier, juillet) ? 1 : 0), h = d.getHours() + d.getMinutes() / 60, lever = midi - demi, coucher = midi + demi;
    return { phase: h > lever - .8 && h < lever + 1 ? 'aube' : h >= lever + 1 && h < coucher - 1 ? 'jour' : h >= coucher - 1 && h < coucher + .9 ? 'soir' : 'nuit', saison: s };
  };

  // ---------- Les murs : chaque heure les repeint, sans jamais gêner la lecture ----------
  const LUMIERE = { aube: [1.06, [150, 62, 92], .20], jour: [1.42, [120, 120, 120], .05], soir: [1.0, [150, 48, 14], .24], nuit: [.60, [12, 16, 52], .30] };
  const clarte = c => { const [r, v, b] = c.map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * v + .0722 * b; };
  const teinter = mur => {
    const [force, ton, part] = LUMIERE[phase]; let c = [1, 3, 5].map((i, k) => Math.min(255, parseInt(mur.slice(i, i + 2), 16) * force) * (1 - part) + ton[k] * part);
    const lisible = m => { const doux = [255, 243, 234].map((x, i) => x * .76 + m[i] * .24); return (clarte(doux) + .05) / (clarte(m) + .05); }; while (lisible(c) < 5.6) c = c.map(x => x * .96);
    return '#' + c.map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
  };

  // ---------- La lumière : dessinée une fois, derrière la page ----------
  const fond = document.createElement('canvas'), air = document.createElement('canvas'); fond.className = air.className = 'dehors'; for (const c of [fond, air]) c.setAttribute('aria-hidden', 'true');
  let L = 0, H = 0; const hasard = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  const eclairer = () => {
    const g = fond.getContext('2d'); fond.width = L; fond.height = H; g.globalCompositeOperation = 'lighter';
    const lueur = (x, y, r, c, a) => { const d = g.createRadialGradient(x, y, 0, x, y, r); for (let i = 0; i <= 8; i++) d.addColorStop(i / 8, `rgba(${c},${a * (1 - i / 8) ** 2})`); g.fillStyle = d; g.fillRect(0, 0, L, H); };
    if (phase === 'jour') { // Des rais de soleil, comme sous une verrière.
      g.filter = 'blur(26px)'; for (const [x, l, a] of [[.02, .10, .13], [.20, .16, .16], [.47, .07, .11], [.62, .20, .15], [.93, .12, .12]]) { const d = g.createLinearGradient(0, 0, 0, H); d.addColorStop(0, `rgba(255,236,200,${a})`); d.addColorStop(1, 'rgba(255,236,200,0)'); g.fillStyle = d; g.beginPath(); g.moveTo(x * L, -40); g.lineTo((x + l) * L, -40); g.lineTo((x + l * 1.5) * L - H * .42, H); g.lineTo(x * L - H * .42, H); g.fill(); } g.filter = 'none';
    } else if (phase === 'aube') { lueur(L * .1, H * 1.05, L * .75, '255,150,130', .22); lueur(L * .8, H * 1.1, L * .6, '255,196,140', .14); }
    else if (phase === 'soir') { lueur(L * .28, H * 1.08, L * .8, '255,120,50', .24); lueur(L * .9, 0, L * .6, '120,60,190', .16); }
    else { lueur(L * .4, H * .1, L * .6, '90,110,220', .10); for (let i = 0; i < Math.min(190, L * H / 7600); i++) { const e = hasard(i + 7) ** 5, r = .5 + e * 1.5; g.fillStyle = `rgba(${hasard(i + 90) < .3 ? '255,226,190' : '214,226,255'},${.16 + hasard(i + 50) * .5})`; g.beginPath(); g.arc(hasard(i + 1) * L, hasard(i + 400) * H, r, 0, 7); g.fill(); } }
  };

  // ---------- L'astre de l'entrée : le soleil, ou la lune dans sa vraie phase ----------
  const astre = document.createElement('canvas'); astre.id = 'astre'; astre.width = astre.height = 320; astre.setAttribute('aria-hidden', 'true');
  const lever = () => {
    const g = astre.getContext('2d'), n = 320, R = 92, I = g.createImageData(n, n); const age = ((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 % 29.530588) / 29.530588 * 2 * Math.PI, S = [Math.sin(age), 0, -Math.cos(age)];
    const soleil = { aube: [[255, 214, 176], [255, 128, 110]], jour: [[255, 246, 214], [255, 206, 120]], soir: [[255, 190, 90], [255, 84, 40]] }[phase];
    const crateres = Array.from({ length: 34 }, (_, i) => { const a = hasard(i + 3) * 6.28, d = Math.sqrt(hasard(i + 33)) * .92; return [Math.cos(a) * d, Math.sin(a) * d, .04 + hasard(i + 63) ** 3 * .34]; });
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = (i - n / 2) / R, y = (j - n / 2) / R, d = Math.hypot(x, y), k = (j * n + i) * 4, bord = Math.min(1, Math.max(0, (1 - d) * R)), halo = Math.max(0, 1 - d / 1.72) ** 2; let c, a;
      if (soleil) { const m = (y + 1) / 2; c = soleil[0].map((v, q) => v + (soleil[1][q] - v) * (d < 1 ? Math.min(1, Math.max(0, m)) * .75 : 1)); a = Math.max(bord * .95, halo * .85); }
      else { let v = 1; if (d < 1) { for (const [cx, cy, r] of crateres) { const e = Math.hypot(x - cx, y - cy) / r; if (e < 1.3) { const u = Math.min(1, Math.max(0, (1.3 - e) / .7)); v *= 1 - .15 * u * u * (3 - 2 * u); } } const z = Math.sqrt(1 - d * d); v *= .10 + .95 * Math.min(1, Math.max(0, x * S[0] + z * S[2]) ** .55); } c = [240, 238, 228].map((q, w) => q * (d < 1 ? v : [.62, .72, 1][w])); a = Math.max(bord * .97, halo * (.12 + .4 * (1 - Math.cos(age)) / 2)); }
      I.data.set([...c, a * 255], k);
    } g.putImageData(I, 0, 0);
  };

  // ---------- Ce qui vole : neige, pétales, pollen et lucioles, feuilles mortes ----------
  const image = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.translate(n / 2, n / 2); f(g, n / 2); return c; };
  const rond = (c, dur) => image(48, (g, r) => { const d = g.createRadialGradient(0, 0, 0, 0, 0, r); d.addColorStop(0, `rgba(${c},1)`); d.addColorStop(dur, `rgba(${c},.75)`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.fillRect(-r, -r, 2 * r, 2 * r); });
  const petale = (a, b) => image(48, (g, r) => { const d = g.createLinearGradient(0, -r, 0, r); d.addColorStop(0, a); d.addColorStop(1, b); g.fillStyle = d; g.beginPath(); g.moveTo(0, r * .9); g.bezierCurveTo(-r * 1.1, r * .1, -r * .7, -r * .9, -r * .12, -r * .72); g.lineTo(0, -r * .52); g.lineTo(r * .12, -r * .72); g.bezierCurveTo(r * .7, -r * .9, r * 1.1, r * .1, 0, r * .9); g.fill(); });
  const feuille = (a, b) => image(56, (g, r) => { const d = g.createLinearGradient(-r, 0, r, 0); d.addColorStop(0, a); d.addColorStop(.5, b); d.addColorStop(1, a); g.fillStyle = d; g.beginPath(); g.moveTo(0, -r * .92); g.bezierCurveTo(r * .85, -r * .35, r * .6, r * .5, 0, r * .7); g.bezierCurveTo(-r * .6, r * .5, -r * .85, -r * .35, 0, -r * .92); g.fill(); g.strokeStyle = 'rgba(70,22,6,.55)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, -r * .7); g.lineTo(0, r * .95); for (const y of [-.3, 0, .3]) { g.moveTo(0, r * (y + .16)); g.lineTo(r * .36, r * (y - .08)); g.moveTo(0, r * (y + .16)); g.lineTo(-r * .36, r * (y - .08)); } g.stroke(); });
  const formes = {}, forme = nom => formes[nom] ||= { neige: () => [rond('255,255,255', .35), rond('226,236,255', .12)], petale: () => [petale('#ffd3e2', '#ff9dbf'), petale('#fff0f3', '#ffb9cf')], pollen: () => [rond('255,226,150', .10)], luciole: () => [rond('214,255,120', .12)], feuille: () => [feuille('#c8481a', '#f08a2c'), feuille('#a32618', '#dc5a26'), feuille('#d99a22', '#f6c650')] }[nom]();
  let grains = [], genre = 'neige', avant = 0, defile = 0;
  const semer = () => { genre = { hiver: 'neige', printemps: 'petale', ete: phase === 'nuit' || phase === 'soir' ? 'luciole' : 'pollen', automne: 'feuille' }[saison]; const n = Math.round(Math.min(1, L * H / 1.3e6 + .25) * { neige: 150, petale: 30, pollen: 46, luciole: 30, feuille: 24 }[genre]); grains = Array.from({ length: n }, () => { const p = Math.random(); return { x: Math.random() * L, y: Math.random() * H, p, a: Math.random() * 6.28, b: Math.random() * 6.28, v: .7 + Math.random() * .6, f: Math.floor(Math.random() * 3) }; }); };
  const boucle = now => {
    requestAnimationFrame(boucle); if (document.hidden || !L) return; const dt = Math.min(.05, (now - avant) / 1000), t = now / 1000; avant = now; const g = air.getContext('2d'), F = forme(genre), saut = scrollY - defile; defile = scrollY; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, L, H);
    const vent = Math.sin(t * .13) * 14 + Math.sin(t * .31) * 8;
    for (const q of grains) {
      const pres = .35 + q.p * .65; let s, alpha;
      if (genre === 'neige') { q.y += (22 + 46 * q.p) * q.v * dt; q.x += (vent * pres + Math.sin(t * .9 + q.a) * 12) * dt; s = 4 + 13 * q.p ** 2; alpha = .34 + .5 * q.p; }
      else if (genre === 'petale' || genre === 'feuille') { const lourd = genre === 'feuille' ? 1.25 : 1; q.y += (20 + 26 * q.p + 12 * Math.sin(t * 1.6 * q.v + q.a)) * lourd * dt; q.x += (vent * 1.4 + 26 * Math.cos(t * 1.1 * q.v + q.a)) * dt; q.b += dt * q.v * .9; s = (genre === 'feuille' ? 15 : 10) + 12 * q.p; alpha = .42 + .45 * q.p; }
      else { q.y += (Math.sin(t * .4 * q.v + q.a) * 12 - 5) * dt; q.x += (Math.cos(t * .3 * q.v + q.b) * 16 + vent * .3) * dt; s = genre === 'luciole' ? 12 + 10 * q.p : 5 + 9 * q.p; alpha = genre === 'luciole' ? Math.max(0, Math.sin(t * 1.3 * q.v + q.a)) ** 3 * .95 : .22 + .3 * q.p * (1 + Math.sin(t + q.a)) / 2; }
      q.y -= saut * pres * .35; const m = 30, h = H + 2 * m, l = L + 2 * m; q.y = ((q.y + m) % h + h) % h - m; q.x = ((q.x + m) % l + l) % l - m;
      g.globalAlpha = alpha; if (genre === 'petale' || genre === 'feuille') { const c = Math.cos(q.b), z = Math.sin(q.b), e = Math.cos(t * 1.7 * q.v + q.a) * .8 + .1; g.setTransform(c * e, z * e, -z, c, q.x, q.y); g.drawImage(F[q.f % F.length], -s / 2, -s / 2, s, s); } else { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(F[q.f % F.length], q.x - s / 2, q.y - s / 2, s, s); }
    }
  };

  const nom = () => `${PHASES[phase]} ${DE[saison]}`;
  const regler = () => { const d = lire(), p = choix.heure || d.phase, s = choix.saison || d.saison; if (p === phase && s === saison) return; phase = p; saison = s; if (L) { eclairer(); semer(); lever(); } document.documentElement.dataset.heure = phase; prevenir(); };
  regler();
  return {
    teinter, nom, lire, PHASES, SAISONS, choix, choisir(quoi, valeur) { choix[quoi] = valeur; regler(); },
    lancer(f) {
      prevenir = f; document.body.prepend(fond, air); document.getElementById('entree').append(astre); air.hidden = calme;
      const mesurer = () => { const l = innerWidth, h = innerHeight; if (l === L && Math.abs(h - H) < 120) return; L = l; H = h; air.width = L; air.height = H; eclairer(); semer(); }; mesurer(); lever(); addEventListener('resize', mesurer);
      setInterval(regler, 60000); if (!calme) requestAnimationFrame(boucle); f();
    },
  };
})();
