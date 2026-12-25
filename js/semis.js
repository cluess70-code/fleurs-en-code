// Le jardin du visiteur : huit places, des graines qui poussent en vrais jours, même quand la page est fermée.
// Rien n'est envoyé : la date de plantation et les arrosages restent dans son navigateur, tout le reste s'en déduit.
window.SEMIS = (() => {
const { fleur, CIEL } = FLORE, OR = 2.39996, TAU = 6.28319, CLE = 'semis', JOUR = 864e5;
const doux = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

// ---------- Les graines ----------
// jours : le temps pour fleurir en arrosant chaque jour ; h : hauteur ; s : taille de la fleur ; tige : son épaisseur ; stem : la même fleur au Studio.
const GRAINES = {
  marguerite: { nom: 'Daisy', jours: 2, h: 168, s: .46, tige: 4, stem: 'marguerite_blanc' },
  pavot: { nom: 'Poppy', jours: 3, h: 205, s: .50, tige: 3.4, stem: 'pavot_sang' },
  anemone: { nom: 'Anemone', jours: 3, h: 158, s: .46, tige: 5, stem: 'anemone_blanc' },
  tulipe: { nom: 'Tulip', jours: 4, h: 186, s: .50, tige: 7, stem: 'tulipe_rose' },
  lavande: { nom: 'Lavender', jours: 4, h: 60, s: 1, tige: 3, stem: 'lavande_violet' },
  tournesol: { nom: 'Sunflower', jours: 5, h: 300, s: .62, tige: 10, stem: 'tournesol_jaune' },
  dahlia: { nom: 'Dahlia', jours: 6, h: 215, s: .56, tige: 7, stem: 'dahlia_corail' },
  rose: { nom: 'Rose', jours: 7, h: 222, s: .60, tige: 7, stem: 'rose_pourpre' },
}, ESPECES = Object.keys(GRAINES);

// ---------- Ce qu'on garde ----------
const vierge = () => ({ places: Array(8).fill(null), cueillies: {}, n: 1 });
const lire = texte => {
  const e = vierge(); try {
    const v = JSON.parse(texte) || {}; (v.places || []).slice(0, 8).forEach((p, i) => { if (p && Object.hasOwn(GRAINES, p.f) && Number.isFinite(p.t)) e.places[i] = { f: p.f, t: p.t, a: Math.max(0, p.a | 0), j: String(p.j || ''), n: p.n | 0 }; });
    for (const f of ESPECES) if (v.cueillies && v.cueillies[f] > 0) e.cueillies[f] = v.cueillies[f] | 0; e.n = Math.max(1, v.n | 0);
  } catch { /* rien d'enregistré, ou illisible : un jardin vide */ } return e;
};
let etat = vierge(), garde = true; try { etat = lire(localStorage.getItem(CLE)); } catch { garde = false; }
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); garde = true; } catch { garde = false; } };
addEventListener('storage', e => { if (e.key === CLE) etat = lire(e.newValue); });
const date = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-');
// Un jour qui passe vaut une demi-journée de croissance, un arrosage l'autre moitié : sans eau tout pousse encore, deux fois moins vite. Rien ne fane.
const pousse = p => p ? Math.min(1, Math.max(0, (Math.max(0, Date.now() - p.t) / JOUR + p.a) * .5 / GRAINES[p.f].jours)) : 0;
const assoiffee = p => p && p.j !== date() && pousse(p) < 1;
// Ce qu'il reste à attendre, en arrosant chaque jour.
const reste = p => { const j = (1 - pousse(p)) * GRAINES[p.f].jours - (assoiffee(p) ? .5 : 0); return Math.max(0, j); };

// ---------- Le dessin ----------
// vus : l'état de croissance affiché, qui rattrape doucement le vrai ; toutes : le temps d'un aperçu, le jardin entier en fleur.
const vus = Array(8).fill(0); let version = 1, large = 1, apercu = 0, pluie = -99, choisie = -1, phase = 'nuit';
const PLACES = [[-.87, 1], [-.37, 1], [.13, 1], [.63, 1], [-.62, 0], [-.12, 0], [.38, 0], [.88, 0]];
// Deux rangs : quatre places devant, quatre derrière, plus petites. Le jardin s'étale avec l'écran.
const lieu = i => { const [u, d] = PLACES[i], serre = large > 1.3 ? 1 : .9; return { x: 288 + u * 268 * Math.min(large, 2.6), y: d ? 588 : 462, s: (d ? 1.14 : .82) * serre, d }; };
const planter = (L, i, p, q) => {
  const G = GRAINES[p.f], k = ESPECES.indexOf(p.f), { x: X, y: Y, s: S, d } = lieu(i), r = Moteur.hasard(p.n * 31 + 7), j = a => (r() * 2 - 1) * a, z = d ? 130 : -190; if (q < .02) return;
  const vert = [.17 + .08 * r(), .38 + .08 * r(), .14], haut = G.h * S * (.09 + .91 * doux(0, .82, q)), dx = j(26) * S * q, x = X + dx, y = Y - haut, foule = doux(0, .6, q), ouvre = .33 * doux(.42, .68, q) + .67 * doux(.76, 1, q), T = { suit: .35, bal: .3, duree: .01, z };
  // Les deux premières feuilles, puis la touffe.
  const pied = L.tete(X, Y + 3, S * (.30 + .70 * foule), j(.3), -1.36, T), feuilles = { tulipe: 5, lavande: 14, anemone: 8 }[p.f] || 6, visibles = q < .16 ? 2 : Math.round(2 + (feuilles - 2) * foule);
  for (let f = 0; f < visibles; f++) { const [l, w, o] = { tulipe: [150, 19, .34], lavande: [96, 5, .5], anemone: [84, 26, 1.0], marguerite: [70, 13, .95], pavot: [92, 18, .75], tournesol: [92, 34, .95] }[p.f] || [88, 25, .85]; L.petale(pied, f * (f < 2 ? 3.14 : OR) + p.n, o + j(.15), p.f === 'tulipe' ? .35 : .7, l * (.85 + .3 * r()), w, { type: 9, forme: .85, pointe: 1, creux: .6, onde: .2, h: 2 }); }
  if (p.f === 'lavande') {
    if (q < .2) return; const n = 9, e = L.tete(X, Y, S * (.35 + .65 * doux(.15, .85, q)), 0, -1.40, { ...T, bal: .8 }), fl = doux(.55, 1, q);
    for (let b = 0; b < n; b++) { const a = b * OR + p.n, c = .10 + .30 * Math.sqrt(b / n), D = [Math.cos(a) * Math.sin(c), Math.sin(a) * Math.sin(c), Math.cos(c)], H = 175 + 45 * r(), P = m => D.map(v => v * m); L.grain(e, P(0), P(H), 1.7, 1.3, 10); for (let g = 0; g < 26; g++) { const m = H - 6 + 60 * g / 26 * (.4 + .6 * fl), w = 6.4 * (1 - .55 * g / 26), h = g * OR, o = P(m), B = [o[0] + Math.cos(h) * w, o[1] + Math.sin(h) * w, o[2]]; L.grain(e, B, B.map((v, n) => v + D[n] * 3), 1.4 + 2.3 * fl, 1.2 + 2 * fl, g / 26 < fl * 1.4 ? k : 10); } } return;
  }
  L.tige([X, Y], [X + dx * .2, Y - haut * .55], [x, y], G.tige * S * (.5 + .5 * q), G.tige * S * (.4 + .4 * q), vert, 0, .01);
  if (['tournesol', 'dahlia', 'rose'].includes(p.f) && q > .22) { const e = doux(.22, .7, q), m = L.tete(X + dx * .5, Y - haut * .5, S * (.3 + .7 * e), j(.4), -1.30, T); for (let f = 0; f < 4; f++) L.petale(m, f * 1.9 + p.n, 1.0 + j(.1), .6, (p.f === 'tournesol' ? 104 : 78) * (.9 + .2 * r()), p.f === 'tournesol' ? 38 : 25, { type: 9, forme: .85, pointe: 1, creux: .5, onde: .2 }); }
  if (q < .40) return;
  const t = L.tete(x, y, S * G.s * (.42 + .58 * doux(.4, .95, q)), j(.35), { tulipe: -1.36, tournesol: -.24, rose: -.55, dahlia: -.42 }[p.f] ?? -.72, { duree: .01, max: ouvre, bal: 1, z: z + 12 });
  const P = (az, ouv, courbe, long, w, o) => L.petale(t, az, ouv, courbe, long, w, { type: k, ...o }), grains = (n, R, h, ra, ty = k) => { for (let g = 0; g < n; g++) { const f = (g + .5) / n, a = g * OR, e = R * Math.sqrt(f), H = h * (1 - f * f * .6); L.grain(t, [Math.cos(a) * e, Math.sin(a) * e, H], [Math.cos(a) * e * 1.03, Math.sin(a) * e * 1.03, H + 5], ra, ra * .8, ty, f); } };
  for (let f = 0; f < 5; f++) L.petale(t, f * 1.257 + .3, 1.5, .5, 62, 17, { type: 9, forme: .8, pointe: 1.1, h: -10 });
  if (p.f === 'marguerite') { for (let c = 0; c < 2; c++) for (let f = 0; f < 13; f++) P((f + c * .5) / 13 * TAU + j(.05), 1.42 - c * .14, .10 + j(.12), 94 - c * 8, 14, { r: 20, creux: .6, onde: .15, forme: 1.3, pointe: .5, ne: c * .2, h: c * 2 }); grains(110, 27, 15, 2.6); }
  if (p.f === 'pavot') { for (let c = 0; c < 2; c++) for (let f = 0; f < 3; f++) P((f + c * .5) / 3 * TAU + j(.12), c ? .74 : 1.05, .28 + j(.12), 104 - c * 8, 78, { r: 4, creux: 1.05, onde: .8, forme: 1.7, pointe: .45, ne: c * .3 }); for (let g = 0; g < 46; g++) { const a = g * OR, R = 20 + 12 * r(), h = 18 + 12 * r(); L.grain(t, [Math.cos(a) * 8, Math.sin(a) * 8, 4], [Math.cos(a) * R, Math.sin(a) * R, h], .6, 2.4, k, .2); } L.grain(t, [0, 0, 6], [0, 0, 24], 9, 11, k, .9); }
  if (p.f === 'anemone') { for (let c = 0; c < 2; c++) for (let f = 0; f < 5; f++) P((f + c * .5) / 5 * TAU + j(.08), 1.22 - c * .24, -.18, 96 - c * 8, 47, { r: 5, creux: .8, onde: .3, forme: 1.6, pointe: .45, ne: c * .3, h: c * 3 }); for (let g = 0; g < 60; g++) { const a = g * OR, R = 24 + 11 * r(); L.grain(t, [Math.cos(a) * 9, Math.sin(a) * 9, 5], [Math.cos(a) * R, Math.sin(a) * R, 18 + 5 * r()], .5, 2.3, k, .1); } L.grain(t, [0, 0, 5], [0, 0, 17], 13, 11, k, .1); }
  if (p.f === 'tulipe') { for (let c = 0; c < 2; c++) for (let f = 0; f < 3; f++) P((f + c * .5) / 3 * TAU + p.n, c ? .62 : .74, -.92, 150, 56, { r: 5, creux: 1.35, onde: .12, forme: 1.05, pointe: .62, ne: c * .2 }); }
  if (p.f === 'tournesol') { for (let c = 0; c < 2; c++) for (let f = 0; f < 21; f++) P((f + c * .5) / 21 * TAU + j(.06), 1.42 - c * .22 + j(.1), .15 + j(.2), 92 - c * 8 + j(8), 15, { r: 50, creux: .7, onde: .3, forme: .95, pointe: .85, ne: c * .4, h: c * 3 }); grains(230, 58, 12, 3); }
  if (p.f === 'dahlia') { for (let g = 0; g < 92; g++) { const f = (g + 1) / 92, e = Math.sqrt(f); P(g * OR, .06 + 1.62 * e, -.35, 42 + 66 * e, 11 + 9 * e, { r: 3 + 13 * e, h: 24 * (1 - f), creux: 1.5, onde: .05, forme: 1.25, pointe: .6, ne: 1 - f }); } }
  if (p.f === 'rose') { for (let g = 0; g < 40; g++) { const f = g / 39, e = f ** 1.25; P(g * OR + j(.12), .03 + 1.22 * e, .10 + .55 * e * e + j(.05), 74 + 70 * e, 24 + 46 * f, { r: 1 + 7 * f, h: 34 * (1 - f) - 8, creux: 2.1 - 1.25 * e, onde: .10 + .35 * e, forme: 1.75, pointe: .52, ne: 1 - f }); } }
};
// Le ciel du jardin est celui du visiteur : haut du ciel, horizon, lumière sur les feuilles, astre [hauteur, taille, éclat].
const CIELS = {
  aube: { uA: [.16, .14, .34], uD: [1, .56, .42], uLueur: [1, .74, .60], uAstre: [300, 34, 1], uNuit: .25, uSol: [.20, .24, .13] },
  jour: { uA: [.16, .36, .62], uD: [.60, .78, .84], uLueur: [1, .96, .84], uAstre: [92, 30, 1], uNuit: 0, uSol: [.25, .36, .13] },
  soir: { uA: [.15, .08, .30], uD: [1, .40, .18], uLueur: [1, .68, .42], uAstre: [318, 38, 1], uNuit: .35, uSol: [.22, .18, .11] },
  nuit: { uA: [.018, .035, .13], uD: [.10, .17, .34], uLueur: [.74, .84, 1], uAstre: [104, 25, 0], uNuit: 1, uSol: [.06, .13, .12] },
};
const c = {
  id: 'semis', nom: 'Your garden', teinte: '#ffd27a', horsGalerie: true, finesse: [14, 12], get version() { return version; },
  palettes: { soi: { nom: 'Yours', a: [0, 0, 0], b: [1, .5, .5], c: [1, 1, 1], d: [1, .9, .8] } },
  regler(u) {
    Object.assign(u, CIELS[phase], { uC: [1, .97, .90], uB: [1, .5, .5], uPluie: performance.now() / 1000 - pluie, uChoix: choisie, uLarge: large });
    for (let i = 0; i < 8; i++) { const l = lieu(i); u[`uPlace[${i}]`] = [l.x, l.y, l.s, etat.places[i] ? 1 : 0]; }
  },
  composer(L) { for (const i of [4, 5, 6, 7, 0, 1, 2, 3]) if (etat.places[i]) planter(L, i, etat.places[i], vus[i]); },
  // Le numéro du pétale dit de quelle espèce il vient.
  motif: `uniform vec3 uLueur; uniform float uNuit; vec3 motif(vec2 q, float k, float g, float dos){ int e = int(k + .5); float f = smoothstep(.1, .9, q.x), fil = .94 + .06*sin(q.y*26. + g*9.); vec3 c;
    if (e == 0) c = mix(vec3(.80,.80,.70), vec3(1.,.99,.95), f); else if (e == 1) c = mix(vec3(.04,.0,.04), mix(vec3(.80,.04,.02), vec3(1.,.26,.10), f), smoothstep(.20, .34, q.x + .1*abs(q.y)));
    else if (e == 2) c = mix(vec3(.45,.42,.62), vec3(.97,.96,1.), smoothstep(.08, .42, q.x)); else if (e == 3) c = mix(mix(vec3(.86,.80,.52), vec3(1.,.36,.56), smoothstep(0., .3, q.x)), vec3(1.,.78,.84), smoothstep(.45, 1., q.x)*.8);
    else if (e == 5) c = mix(vec3(.96,.46,.02), vec3(1.,.82,.14), f); else if (e == 6) c = mix(vec3(.72,.10,.05), vec3(1.,.46,.28), f); else c = mix(mix(vec3(.30,.0,.04), vec3(.88,.05,.13), smoothstep(.05, .7, q.x)), vec3(1.,.42,.44), smoothstep(.80, 1.02, q.x + .1*q.y*q.y)*.5);
    return c*fil*(.88 + .2*g)*mix(vec3(1.), uLueur, .55)*(1. - .16*uNuit)*(dos > .5 ? .84 : 1.); }`,
  teintes: `vec3 teinte(float k, float g, float x){ int e = int(k + .5); if (e == 0) return mix(vec3(.96,.60,.04), vec3(1.,.86,.22), g); if (e == 1) return g > .5 ? vec3(.42,.52,.24) : vec3(.12,.07,.14); if (e == 2) return mix(vec3(.05,.06,.18), vec3(.16,.18,.40), x);
    if (e == 4) return mix(vec3(.34,.20,.80), vec3(.72,.56,1.), g); if (e == 5) return mix(vec3(.24,.26,.07), mix(vec3(.20,.08,.02), vec3(.66,.36,.06), smoothstep(.6, .95, g)), smoothstep(.02, .25, g)); return vec3(.30,.46,.20); }`,
  fond: CIEL + `uniform vec3 uLueur, uAstre, uSol; uniform float uNuit, uChoix, uLarge; uniform vec4 uPlace[8];
  void main(){ vec2 p = P; float H = 356.; vec3 c = mix(uA, uD, pow(clamp(p.y/H, 0., 1.), 1.7));
    vec2 l = p - vec2(288. + 176.*min(uLarge, 1.9), uAstre.x); float r = length(l), R = uAstre.y; c += mix(vec3(.30,.40,.70), uD, uAstre.z)*exp(-r/(R*3.2))*.55; vec3 as = uAstre.z > .5 ? mix(vec3(1.,.95,.80), uLueur, .3) : vec3(.93,.95,.90)*(.86 + .20*bruit(l*.11)); c = mix(c, as, smoothstep(R, R - 3., r)); if (uNuit > .2) c += etoiles(p, 21., .88)*uNuit*smoothstep(H, 60., p.y);
    float n = fbm(vec2(p.x*.0045 + uT*.008, p.y*.018)); c = mix(c, mix(uD, uLueur, .5)*(1. - .72*uNuit), smoothstep(.50, .82, n)*.40);
    // Des collines, une haie taillée, puis l'herbe.
    float y = 316. - 54.*fbm(vec2(p.x*.005 + 9., 2.)); c = mix(c, mix(uD, uSol, .55)*.62, smoothstep(y - 2., y + 1., p.y)); y = 352. - 16.*bruit(vec2(p.x*.045, 4.)) - 7.*bruit(vec2(p.x*.16, 8.)); if (p.y > y) { float f = bruit(p*vec2(.16, .22)); c = uSol*(.42 + .55*f); }
    if (p.y > 392.) { float b = (p.y - 392.)/240., g = bruit(vec2(p.x*.30/(.5 + b), p.y*.10/(.5 + b))); c = uSol*(.80 + .55*g)*(1.05 - .22*b); c += uLueur*uSol*.35*exp(-pow((p.x - 288. - 150.*uLarge)/240., 2.)); if (h2(floor(p/vec2(5., 4.))) > .985) c += uLueur*.32*(1. - .6*uNuit); }
    else if (p.y > 388.) c *= .7;
    // La terre : deux planches, une butte par place, un anneau sur celle qu'on a choisie.
    for (float k = 0.; k < 2.; k++) { float yy = k < .5 ? 466. : 592., e = k < .5 ? 19. : 27., d = abs(p.y - yy - 3.*sin(p.x*.02 + k)) - e - 4.*bruit(vec2(p.x*.05, k)); vec3 t = mix(vec3(.20,.11,.06), uLueur, .06)*(.60 + .70*bruit(p*.24))*(1. - .52*uNuit); c = mix(c, t, smoothstep(2., -2., d)); }
    for (int i = 0; i < 8; i++) { vec4 m = uPlace[i]; vec2 q = (p - m.xy - vec2(0., 5.))/m.z; float d = length(q/vec2(44., 13.)); if (q.y < 11. && d < 1.) { float g = bruit(p*.36); c = mix(vec3(.30,.17,.09), uLueur, .10)*(.55 + .55*g + .35*(-q.y/13.))*(1. - .45*uNuit); } if (float(i) == uChoix) c += vec3(1.,.82,.46)*smoothstep(.13, 0., abs(length(q/vec2(56., 19.)) - 1.))*(.55 + .2*sin(uT*3.)); }
    o = vec4(c*smoothstep(0., .8, uT), 1.); }`,
  // Un arrosage : une pluie fine de deux secondes, et la nuit quelques lucioles.
  devant: CIEL + `uniform float uPluie, uNuit; uniform vec3 uLueur; void main(){ vec2 p = P; vec3 c = vec3(0.); float a = 0.;
    if (uPluie >= 0. && uPluie < 2.8) for (float k = 0.; k < 3.; k++) { float w = 13. + 6.*k; vec2 q = vec2(p.x + p.y*.10, p.y - uPluie*(560. + 150.*k)); float x = floor(q.x/w), y = q.y/92. + h1(x + k*17.)*9.; float s = step(.42, h2(vec2(x, floor(y)))); a += s*smoothstep(.16, .0, abs(fract(q.x/w) - .5))*smoothstep(.70, .98, fract(y))*step(p.y, 612.); }
    a *= .75*smoothstep(0., .3, uPluie)*smoothstep(2.8, 2., uPluie); c = vec3(.72,.88,1.)*a; vec3 l = uNuit > .5 ? poussiere(p)*vec3(.9,1.,.5)*step(300., p.y) : vec3(0.); o = vec4(c + l, clamp(a + max(l.r, l.g), 0., 1.)); }`,
};
fleur(c);
// Descripteurs copiés un à un : les accesseurs doivent le rester.
return Object.defineProperties(c, Object.getOwnPropertyDescriptors({
  GRAINES, ESPECES, lieu, pousse, assoiffee, reste, get places() { return etat.places; }, get cueillies() { return etat.cueillies; }, get garde() { return garde; },
  semer(i, f) { etat.places[i] = { f, t: Date.now(), a: 0, j: '', n: etat.n++ }; vus[i] = 0; version++; garder(); },
  arroser() { const l = etat.places.filter(assoiffee); for (const p of l) { p.a++; p.j = date(); } if (l.length) garder(); return l.length; },
  pleuvoir(t) { pluie = t; }, choisir(i) { choisie = i; }, ciel(p) { phase = p in CIELS ? p : 'nuit'; }, elargir(l) { if (Math.abs(l - large) > .004) { large = l; version++; } },
  retirer(i, cueillir) { const p = etat.places[i]; if (!p) return; if (cueillir) etat.cueillies[p.f] = (etat.cueillies[p.f] || 0) + 1; etat.places[i] = null; vus[i] = 0; version++; garder(); },
  nouer() { const l = Object.entries(etat.cueillies).map(([f, n]) => `${GRAINES[f].stem}_${Math.min(n, 9)}`); return '#atelier?bouquet=' + ['rond', 0, 'blanc', 'poudre', 'feuille', 'prune', ...l].join('.'); },
  devancer(oui) { apercu = oui ? 1 : 0; }, get devance() { return !!apercu; },
  // Rejoint en douceur la vraie croissance ; tout de suite si les animations sont réduites.
  avancer(dt, vite) { let bouge = false; for (let i = 0; i < 8; i++) { const p = etat.places[i], v = p ? apercu ? 1 : pousse(p) : 0, d = v - vus[i]; if (Math.abs(d) < 1e-4) continue; vus[i] = vite || Math.abs(d) < .002 ? v : vus[i] + Math.sign(d) * Math.min(Math.abs(d), dt * (.10 + 1.1 * Math.abs(d))); bouge = true; } if (bouge) version++; return bouge; },
  revoir() { vus.fill(0); version++; },
}));
})();
