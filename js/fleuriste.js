// Le fleuriste : une fleur composée par le visiteur, pétale par pétale. Tout tient dans son lien, rien n'est envoyé.
window.FLEURISTE = (() => {
const { fleur, CIEL } = FLORE, OR = 2.39996;
const FORMES = { ronde: 'Round', pointue: 'Pointed', coeur: 'Heart', ondulee: 'Wavy', fine: 'Slender', frangee: 'Fringed' };
const MOTIFS = { degrade: 'Fading', uni: 'Plain', rayures: 'Striped', taches: 'Speckled', lisere: 'Edged' };
const COEURS = { etamines: 'Stamens', graines: 'Seeds', perles: 'Pearls', aucun: 'None' };
const DECORS = { nuit: 'Night garden', aube: 'Sunrise', ciel: 'Blue sky', neige: 'Snowfall' };
// Longueur, largeur, creux, ondulation, renflement, pointe de chaque forme de pétale.
const TAILLES = { ronde: [92, 42, .6, .25, 1.5, .6], pointue: [106, 28, .7, .2, .95, 1.15], coeur: [92, 46, .45, .3, 1.9, .55], ondulee: [98, 46, .45, 1.15, 1.5, .55], fine: [110, 12, .8, .2, 1, .7], frangee: [98, 38, .5, .7, 2.1, .5] };
const LIMITES = { petales: [3, 24], rangs: [1, 6], ouverture: [0, 100], fleurs: [1, 5] };
const etat = { forme: 'ronde', motif: 'degrade', coeur: 'etamines', decor: 'nuit', petales: 9, rangs: 3, ouverture: 62, fleurs: 1, petale: '#e8285f', bout: '#ffd3c4', centre: '#ffc13d', version: 1 };
const LISTES = { forme: FORMES, motif: MOTIFS, coeur: COEURS, decor: DECORS }, ORDRE = ['forme', 'petales', 'rangs', 'ouverture', 'motif', 'coeur', 'decor', 'fleurs', 'petale', 'bout', 'centre'];
const rvb = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 1.5), place = (o, k) => Object.keys(o).indexOf(k);
const FOND = { nuit: [.10, .05, .22], aube: [.34, .12, .20], ciel: [.10, .28, .52], neige: [.14, .20, .32] };
const palettes = { perso: { nom: 'Yours', a: FOND.nuit, b: [1, 0, 0], c: [1, 1, 1], d: [1, .8, .6] } };

const c = {
  id: 'fleuriste', nom: 'Your flower', envie: '', autre: '', teinte: '#ff6d96', pastille: 'b', finesse: [18, 14], horsGalerie: true, palettes, etat, FORMES, MOTIFS, COEURS, DECORS, LIMITES,
  get version() { return etat.version; },
  regler(u) {
    const e = rvb(etat.petale), b = rvb(etat.bout), f = FOND[etat.decor];
    Object.assign(u, { uA: f, uB: e, uC: b, uD: etat.decor === 'aube' ? [1, .62, .40] : etat.decor === 'ciel' ? [.86, .94, 1] : b.map(v => .45 + .55 * v), uCentre: rvb(etat.centre), uForme: place(FORMES, etat.forme), uMotif: place(MOTIFS, etat.motif), uDecor: place(DECORS, etat.decor) });
  },
  composer(L) {
    const [long, large, creux, onde, forme, pointe] = TAILLES[etat.forme], { petales, rangs, fleurs } = etat, ouvre = etat.ouverture / 100, graines = etat.coeur === 'graines', R = graines ? 30 : etat.coeur === 'aucun' ? 2 : 9;
    const PLACES = [[[288, 250, 1.36, 0]], [[214, 236, 1, -.22], [388, 330, .82, .26]], [[288, 196, .96, 0], [158, 318, .74, -.34], [424, 330, .72, .34]], [[210, 186, .80, -.18], [390, 226, .74, .24], [140, 356, .62, -.36], [350, 390, .62, .20]], [[288, 170, .78, 0], [142, 246, .64, -.34], [436, 250, .64, .34], [208, 390, .60, -.20], [382, 398, .58, .22]]][fleurs - 1];
    const pied = 300, sol = 640;
    PLACES.forEach(([x, y, s, lacet], n) => {
      const t0 = n * .35, xb = pied + (n - (fleurs - 1) / 2) * 15; L.tige([xb, sol], [xb + (x - xb) * .15, (y + sol) / 2 + 20], [x, y], 9.5 * s, 6.5 * s, [.17, .36, .14], t0, 1.4);
      const f = fleurs === 1 ? 3 : 1; for (let i = 0; i < f; i++) { const k = .40 + i * .17, c = (i + n) % 2 ? -1 : 1; L.feuille(xb + (x - xb) * (1 - k) * .55, y + (sol - y) * k + 40 * (1 - k), 118 * (.5 + .5 * s), 34, .2 * c, .4, c > 0 ? .45 : 2.7, { retard: t0 + .4 }); }
      const k = L.tete(x, y, s, lacet - .06, -.42 + .22 * ouvre, { retard: t0 + .5, duree: 2.4 });
      for (let i = 0; i < 5; i++) L.petale(k, i * 1.257 + .3, 1.3 + .7 * ouvre, .5, 62, 13, { type: 9, forme: .8, pointe: 1.1, h: -12, r: R * .5 });
      for (let g = 0; g < rangs; g++) {
        const d = rangs > 1 ? g / (rangs - 1) : 0, ouv = (.10 + 1.42 * ouvre) * (1 - .74 * d * (1.15 - .5 * ouvre)), taille = 1 - .42 * d;
        for (let i = 0; i < petales; i++) L.petale(k, (i + g * .5) / petales * 6.283 + L.j(.07) + g * .11, ouv + L.j(.05), .18 + .75 * (1 - ouvre) + L.j(.12), long * taille + L.j(4), Math.min(large, 330 / petales + 9) * (1 - .25 * d), { r: R * (graines ? .92 : 1 - .5 * d), h: 6 * g, creux: creux + 1.2 * (1 - ouvre), onde, forme, pointe, ne: d * .8 + L.r() * .1 });
      }
      const haut = 6 * rangs;
      if (graines) for (let i = 0; i < 260; i++) { const q = i / 260, r = R * 1.12 * Math.sqrt(q), a = i * OR, h = haut + 9 * (1 - q); L.grain(k, [Math.cos(a) * r, Math.sin(a) * r, h], [Math.cos(a) * r * 1.03, Math.sin(a) * r * 1.03, h + 5], 2.2, 1.8, 0, q); }
      if (etat.coeur === 'etamines') for (let i = 0; i < 34; i++) { const a = i * OR, q = Math.sqrt(i / 34), r = 4 + 25 * q * (.35 + ouvre), h = haut + 40 - 13 * q + L.j(4), A = [Math.cos(a) * 3, Math.sin(a) * 3, 2], B = [Math.cos(a) * r, Math.sin(a) * r, h]; L.grain(k, A, B, 1, .8, 1, q); L.grain(k, B, [B[0] * 1.05, B[1] * 1.05, h + 4], 3, 2.6, 2, L.r()); }
      if (etat.coeur === 'perles') for (let i = 0; i < 22; i++) { const q = i / 22, a = i * OR, r = 17 * Math.sqrt(q), h = haut + 15 * (1 - q) + 4, B = [Math.cos(a) * r, Math.sin(a) * r, h]; L.grain(k, B, [B[0] + .1, B[1], h + .4], 5.2, 5.2, 2, L.r()); }
    });
  },
  motif: `uniform float uForme, uMotif;
vec3 motif(vec2 q, float k, float g, float dos){
  if (uForme > 1.5 && uForme < 2.5 && q.x > 1. - .20*exp(-q.y*q.y*9.)) discard;                                   // the notch of a heart
  if (uForme > 4.5 && q.x > .90 + .10*abs(sin(q.y*13. + g*9.)) - .03*h1(floor(q.y*9.) + g)) discard;                    // a fringed edge
  float bord = max(abs(q.y), smoothstep(.55, 1., q.x)*q.x); vec3 c = uB;
  if (uMotif < .5) c = mix(uB*(.62 + .5*q.x), uC, smoothstep(.42, 1.12, q.x + .12*q.y*q.y)); else if (uMotif < 1.5) c = mix(uB*.8, uB, smoothstep(0., .5, q.x));
  else if (uMotif < 2.5) c = mix(uB, uC, smoothstep(.25, .75, .5 + .5*cos(q.y*13.))*smoothstep(1.02, .5, q.x)*.95);
  else if (uMotif < 3.5) { vec2 z = vec2(q.x*8., q.y*3.5) + g*20., i = floor(z), e = fract(z) - .5 - .5*(vec2(h2(i), h2(i + 7.)) - .5); c = mix(mix(uB, uC, .25*q.x), uC, smoothstep(.34, .22, length(e))*smoothstep(1., .55, q.x)*step(.25, h2(i + 3.))); }
  else c = mix(uB, uC, smoothstep(.62, .84, bord));
  return c*(.86 + .22*g)*(.96 + .05*sin(q.y*26.))*(dos > .5 ? .82 : 1.);
}`,
  teintes: `uniform vec3 uCentre; vec3 teinte(float k, float g, float x){ return k < .5 ? mix(uCentre*.30, uCentre, smoothstep(.15, .95, g))*(.75 + .5*x) : k < 1.5 ? mix(uC, uCentre, .4)*.8 : uCentre*(.85 + .3*g); }`,
  fond: CIEL + `uniform float uDecor; void main(){ vec2 p = P; float r = length((p - vec2(288., 262.))/vec2(1., 1.1)), h = p.y/632.; vec3 c;
    if (uDecor < .5) { c = uA*(.35 + 1.1*exp(-r*r/80000.)) + uB*.10*exp(-r*r/46000.); c += etoiles(p, 23., .86)*smoothstep(1., .2, h) + poussiere(p); }
    else if (uDecor < 1.5) { c = mix(vec3(.16,.09,.26), vec3(1.,.44,.24), smoothstep(-.1, .92, h)); float s = length(p - vec2(440., 470.)); c += vec3(1.,.62,.30)*exp(-s/120.)*.8; c = mix(c, vec3(1.,.92,.70), smoothstep(48., 45., s)); float n = fbm(vec2(p.x*.006 + uT*.012, p.y*.02)); c = mix(c, vec3(1.,.66,.52)*.8, smoothstep(.48, .8, n)*.55); for (float k = 0.; k < 3.; k++) { float y = 520. + 34.*k - 46.*fbm(vec2(p.x*.006 + k*7., k)); c = mix(c, mix(vec3(.42,.16,.24), vec3(.09,.07,.12), k/2.), smoothstep(y - 2., y, p.y)); } }
    else if (uDecor < 2.5) { c = mix(vec3(.06,.24,.58), vec3(.46,.74,.92), smoothstep(-.1, 1., h))*.72; float n = fbm(vec2(p.x*.0052 + uT*.02, p.y*.011)); c = mix(c, vec3(.95,.97,1.)*.86, smoothstep(.46, .78, n)*.8); float y = 560. - 40.*fbm(vec2(p.x*.007, 2.)); c = mix(c, vec3(.10,.30,.12)*(.8 + .5*bruit(p*.12)), smoothstep(y - 2., y, p.y)); }
    else { c = mix(vec3(.05,.09,.20), vec3(.34,.44,.60), smoothstep(0., 1., h)); for (float k = 0.; k < 3.; k++) { float y = 470. + 50.*k - 60.*fbm(vec2(p.x*.005 + k*5., k)); c = mix(c, mix(vec3(.24,.32,.46), vec3(.74,.82,.92), k/2.), smoothstep(y - 2., y, p.y)); } }
    o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  devant: `uniform float uDecor; void main(){ if (uDecor < 2.5) discard; vec2 p = P; float a = 0.; for (float k = 0.; k < 4.; k++) { float t = 34. + 20.*k; vec2 q = p - vec2(16.*sin(uT*.5 + p.y*.012 + k*2.) + uSouris.x*20.*k, uT*(20. + 13.*k)); vec2 g = floor(q/t); float n = h2(g + k*13.); vec2 e = (fract(q/t) - .5 - .6*(vec2(h2(g + 3.), h2(g + 6.)) - .5))*t; a += step(.45, n)*smoothstep(1.5 + k*.7, .3, length(e))*.75; } o = vec4(vec3(.93,.96,1.), min(a, 1.)*smoothstep(0., 1.5, uT)); }`,
};
const borne = (k, v) => Math.max(LIMITES[k][0], Math.min(LIMITES[k][1], Math.round(+v) || LIMITES[k][0]));
// Descripteurs copiés un à un : `version` doit rester un accesseur.
fleur(c);
return Object.assign(c, {
  changer(k, v) { etat[k] = k in LIMITES ? borne(k, v) : v; etat.version++; },
  lien: () => ORDRE.map(k => String(etat[k]).replace('#', '')).join('-'),
  lire(texte) {
    const v = String(texte).split('-'); if (v.length !== ORDRE.length) return false;
    ORDRE.forEach((k, i) => { if (k in LISTES) { if (Object.hasOwn(LISTES[k], v[i])) etat[k] = v[i]; } else if (k in LIMITES) etat[k] = borne(k, v[i]); else if (/^[0-9a-f]{6}$/i.test(v[i])) etat[k] = '#' + v[i]; }); etat.version++; return true;
  },
  // Une fleur au hasard, avec des couleurs qui vont ensemble.
  hasard() {
    const un = l => l[Math.floor(Math.random() * l.length)], n = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), [p, b, m] = un([['#e8285f', '#ffd3c4', '#ffc13d'], ['#5b3df0', '#e0c8ff', '#ffe27a'], ['#ff7a1a', '#ffe08a', '#7a2a12'], ['#f7f0ff', '#ff9ec6', '#ffb52e'], ['#1f7bff', '#c9f0ff', '#fff3b0'], ['#ffc21a', '#fff2a8', '#8a3a10'], ['#c4123a', '#ff7a5c', '#ffd66b'], ['#0fae9a', '#d8ffe6', '#ff8f6b'], ['#a11fc2', '#ffb0e6', '#fff0a0'], ['#2b1a4d', '#ff5fa2', '#ffd36b']]);
    for (const [k, l] of Object.entries(LISTES)) etat[k] = un(Object.keys(l)); Object.assign(etat, { petale: p, bout: b, centre: m, rangs: n(1, 6), ouverture: n(30, 100), fleurs: Math.random() < .6 ? 1 : n(2, 5) }); etat.petales = etat.forme === 'fine' ? n(12, 24) : n(4, 14); if (etat.rangs < 2 && etat.coeur === 'aucun') etat.coeur = 'etamines'; etat.version++;
  },
});
})();
