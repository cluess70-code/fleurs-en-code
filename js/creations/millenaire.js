// Pièce maîtresse des arbres : un chêne millénaire en vraie 3D, avec ses racines, sa mousse, ses habitants et la lumière qui passe entre les feuilles.
{
const { pal } = FLORE, { plus, moins, fois, mele, unite, croix, scal, qx, tour, tourner, vers, sculpteur, tronc, assembler, terrain, tournage, monter } = RELIEF, OR = 2.39996, TAU = 6.28319;
const CREUX_A = [4, 132, 50];                        // le trou de la chouette
// Le sol : une butte, avec des bosses.
const sol = (x, z) => { const d = Math.hypot(x, z); return 34 * Math.exp(-d * d / 26000) - 14 + 7 * Math.sin(x * .017 + 1) * Math.cos(z * .021) + 3 * Math.sin(x * .05 + z * .043) - Math.max(0, d - 330) * .10; };

const MATIERE = `
uniform vec3 uTrou, uFeu; uniform float uNuit;
float coeur(vec2 p){ p.x = abs(p.x); p.y += .25; float d = length(p - vec2(.42, .42)) - .46; vec2 q = p - vec2(0., -.42); return min(d, max(dot(q, vec2(.72, -.69)), p.y - .50)); }
void matiere(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  vec3 c = vC;
  if (k < .5) {                                                                                             // les feuilles : la lumière les traverse
    float ne = abs(q.y); if (ne > .80 + .2*sin(q.x*24.)) discard; vec3 h = normalize((W - vec3(0., 390., 0.))/vec3(1.2, .8, 1.1)); n = normalize(mix(n, h, .45));
    c = mix(uB, uC, .15 + .7*fract(g*7.3))*(.72 + .5*bruit(W*.025)); c = mix(c, uC*1.15, .4*smoothstep(.10, .0, ne)); c = mix(c, uD*uB, .35*step(.86, g)); m.trans = 1.; m.lustre = .10;
  } else if (k < 1.5) { c = mix(uK1, uK2, q.x)*(.8 + .4*g); m.trans = .8; }                                // l'herbe
  else if (k < 2.5) { float v = smoothstep(.12, .0, abs(q.y)); c = mix(uK1, uK2, .3*g + .5*q.x) + v*.05; m.trans = .7; }    // la fougère
  else if (k < 3.5) { c = mix(uK1, uK2, smoothstep(.2, 1., q.x)); m.trans = .6; }                            // plumes, petites fleurs
  else if (k < 9.5) {                                                                                       // l'écorce, puis la mousse sur ce qui regarde le ciel
    float lg = q.x, a = q.y*6.283; vec2 e = k < 8.5 ? vec2(a*3.2 + .5*sin(lg*.03), lg*.055) : vec2(a*1.2, W.y*.05 + W.x*.05); float r = max(1. - abs(bruit(e*vec2(1.6, 1.)) - .5)*2., 1. - abs(bruit(e*vec2(3.1, 2.3) + 7.) - .5)*2.2), f = fbm(W*.06); r = smoothstep(.62, 1., r);
    c = mix(vec3(.50,.35,.24), vec3(.15,.09,.06), r)*(.7 + .7*f); c = mix(c, vec3(.50,.47,.40), .35*smoothstep(.55, .75, bruit(W*.045 + 9.)));
    n = normalize(n + .55*(vec3(bruit(W*.22), bruit(W*.22 + 5.), bruit(W*.22 + 11.)) - .5));
    float mo = smoothstep(.0, .55, n.y*.75 + .85*fbm(W*.035 + 3.) - .43 - max(W.y - 190., 0.)*.0012 + .26*smoothstep(55., 0., W.y)); vec3 vm = mix(vec3(.10,.22,.04), vec3(.40,.56,.10), fbm(W*.16)); c = mix(c, vm*(.6 + .8*bruit(W*.5)), mo*.92); m.lustre = .06*(1. - mo);
    vec3 t = W - uTrou; float d = length(t.xy/vec2(15., 21.)); if (W.z > 0. && d < 1.45 && k < 8.5) { c = mix(vec3(.012,.008,.006), mix(vec3(.42,.27,.15), c, smoothstep(1.15, 1.45, d)), smoothstep(.93, 1.05, d)); if (d < 1.) n = V*.3; }
    vec2 co = (W.xy - vec2(-15., 66.))/10.; if (W.z > 0. && k < 8.5) { float h = coeur(co); c = mix(c, vec3(.62,.44,.26), .9*smoothstep(.13, .05, abs(h))); }                                            // un cœur gravé, il y a longtemps
  }
  else if (k < 10.5) { vec2 p = W.xz; float f = fbm(p*.03), s = smoothstep(.35, .7, fbm(p*.012 + 4.)); c = mix(uK1*.8, uK2*.70, f); c = mix(c, vec3(.20,.13,.08), s*.35); c = mix(c, uB*.75, .45*step(.80, bruit(p*.16))); n = normalize(n + .5*(vec3(bruit(W*.12), .5, bruit(W*.12 + 5.)) - .5)); }     // la terre
  else if (k < 11.5) { float f = fbm(W*.05 + g*9.); c = mix(vec3(.24,.24,.23), vec3(.48,.46,.42), f); n = normalize(n + .7*(vec3(bruit(W*.13), bruit(W*.13 + 5.), bruit(W*.13 + 11.)) - .5)); c = mix(c, mix(vec3(.12,.24,.05), vec3(.38,.52,.12), bruit(W*.4)), smoothstep(.25, .6, n.y*.8 + fbm(W*.06) - .35)); }     // les rochers
  else if (k < 12.5) { vec2 f = vec2(fract(q.x*7.) - .5, q.y*9.); c = mix(vec3(.86,.10,.05), vec3(1.,.95,.86), step(q.y, .30)*.9); c = mix(c, vec3(1.,.96,.88), step(.30, q.y)*step(length(vec2(f.x*(1.2 - q.y), fract(f.y) - .5)), .24)); m.lustre = .5; m.trans = .3; }      // les champignons
  else if (k < 13.5) { m.feu = vC*uFeu; c = vC*.2; }
  else if (k < 14.5) { c = vC; float t = step(.68, bruit(W*.33 + g*40.))*step(0., n.y + .4); c = mix(c, vec3(.98,.88,.72), t*.8); }                                    // le pelage du faon
  else m.lustre = k > 41.5 ? .55 : .12;
  m.c = c;
}`;
const VENT = 'uniform float uSouffle; vec3 vent(vec3 p){ float h = clamp((p.y - 255.)/330., 0., 1.3), r = clamp((length(p.xz) - 60.)/260., 0., 1.); h = max(h*h, r*.55*step(205., p.y)*clamp((p.y - 205.)/60., 0., 1.)); float f = (1. + uSouffle*2.2)*h; p.x += f*(5.*sin(uT*.7 + p.y*.010 + p.z*.012) + 1.6*sin(uT*2.3 + p.x*.05 + p.z*.07)); p.y += f*(2.6*sin(uT*.9 + p.x*.014) + 1.3*sin(uT*2.9 + p.z*.08 + p.x*.04)); p.z += f*3.*sin(uT*.62 + p.x*.012); return p; }';
const CREUX = 'float creux(vec3 p, vec3 n){ float c = p.y > 232. ? mix(.22, 1., smoothstep(.35, 1.05, length((p - vec3(0., 370., 0.))/vec3(270., 185., 240.)))) : .92; float s = mix(.78, 1., smoothstep(40., 150., length(p.xz))); return p.y > 232. ? c : mix(s, c, smoothstep(40., 160., p.y)); }';
const AIR = 'uniform vec3 uBrume; vec3 air(vec3 c, vec3 p){ float d = clamp((length(uOeil - p) - 1180.)/900., 0., 1.); return mix(c, uBrume, d*.75); }';

// ---------- L'arbre ----------
const pousser = (S, T, r, graine) => {
  const j = a => (r() * 2 - 1) * a, bois = [], bouts = [], cote = (k, tw, am) => { const p = r() * 6; return (u, a, l) => 1 + am * (.55 * Math.sin(a * k + l * tw + p) + .30 * Math.sin(a * (k + 4) - l * tw * .7 + p * 2) + .25 * Math.sin(a * 13 + l * .02)) + .05 * Math.sin(l * .11 + p + a * 2); };
  const axe = [[0, -16, 0], [2, 24, 0], [-4, 70, 3], [6, 128, 2], [-3, 194, -4], [2, 262, 0]]; bois.push(tronc(axe, u => 64 * (1 - u) ** 1.7 + 47 - 13 * u + 20 * Math.exp(-u * 9), cote(5, .012, .13), 72, 14));
  // Les racines : elles partent du pied, serpentent et plongent dans la terre.
  for (let i = 0; i < 13; i++) { const a = i / 13 * TAU + j(.18), L = 120 + 120 * r(), n = 6, pts = []; let b = a; for (let k = 0; k <= n; k++) { const f = k / n, d = 26 + L * f; b += j(.24); const x = Math.cos(b) * d, z = Math.sin(b) * d; pts.push([x, sol(x, z) + 34 * (1 - f) ** 3 + (k === n ? -14 : 6 * Math.sin(f * 7 + i)) , z]); } pts.unshift([Math.cos(a) * 14, 62 + j(12), Math.sin(a) * 14]); bois.push(tronc(pts, u => 25 * (1 - u) ** .8 + 3.5, cote(3, .02, .16), 18, 5)); }
  const rameau = (p, d, l, w, n, t) => {
    const e = plus(p, fois(d, l)), m = plus(mele(p, e, .5), [j(l * .13), j(l * .10), j(l * .13)]), f = w * .66; T.tube(p, m, e, w, f, [.22, .15, .10], { type: 9, ne: t }); if (n <= 1) bouts.push([mele(p, e, .75), d, t]); if (n <= 0) { bouts.push([e, d, t]); return; }
    const k = r() < .55 ? 3 : 2; for (let i = 0; i < k; i++) { const u = unite(plus(fois(d, 1), [j(.85), j(.55) + .16, j(.85)])); rameau(e, u, l * (.72 + .16 * r()), f * (.74 + .2 * r()), n - 1, Math.min(.8, t + .12)); }
  };
  // Les maîtresses branches : presque horizontales, puis elles remontent vers la lumière.
  const M = [[.15, 172, 205, .16], [2.95, 190, 215, .20], [1.35, 226, 165, .46], [4.45, 212, 180, .40], [.85, 240, 175, .75], [2.35, 246, 170, .80], [5.5, 232, 190, .55], [3.75, 250, 165, .85], [1.7, 256, 120, 1.7], [4.9, 258, 125, 1.5]];
  M.forEach(([a, y, L, m], i) => { a += j(graine ? .4 : .08); const c = Math.cos(a), s = Math.sin(a), pts = []; for (let k = 0; k <= 5; k++) { const f = k / 5, h = Math.sin(f * 3 + i) * 9; pts.push([c * (8 + L * f) - s * h, y - 22 * (1 - f) * (k ? 0 : 1) + L * m * f ** 1.35 * .62 + 7 * Math.sin(f * 5 + i * 2), s * (8 + L * f) * .92 + c * h]); }
    const t = tronc(pts, u => (i > 7 ? 21 : 25) * (1 - u) ** .85 + 6, cote(3, .02, .12), 20, 5); bois.push(t); const l = t.ligne;
    for (const f of [.42, .60, .78, 1]) { const q = Math.min(l.length - 2, Math.floor(f * (l.length - 1))), T0 = unite(moins(l[q + 1], l[q])), n = f === 1 ? 2 : 1; for (let k = 0; k < n; k++) rameau(l[f === 1 ? l.length - 1 : q], unite(plus(fois(T0, f === 1 ? 1 : .55), [j(.8), .30 + .55 * r(), j(.8)])), 50 + 14 * r(), 8.5 - 2 * f, 3, .2 + .15 * f); } });
  bouts.forEach(([p, d, t]) => { const n = 11 + Math.floor(r() * 4); for (let i = 0; i < n; i++) { const v = unite([j(1), j(.8) + .15, j(1)]), o = plus(p, fois(v, 6 + 21 * r())); S.dans(o, plus(v, [0, .1, 0]), 1, () => S.petale(0, .12, .5, 15 + 7 * r(), 7.5, { creux: .4, onde: .3, forme: .95, pointe: .6, type: 0, ne: t }), r() * 6.28); } });
  return assembler(bois);
};

// ---------- Les habitants ----------
const BETES = {
  aile(S) { for (let i = 0; i < 7; i++) S.petale(-.25 - i * .20, 1.5, .1, 34 - i * 3.2, 5.5, { type: 3, r: i, creux: .3, onde: 0, forme: .9, pointe: .6, g: i / 7 }); S.petale(-.55, 1.5, .1, 19, 9, { type: 3, h: 1, creux: .4, onde: 0, forme: .9 }); },
  oiseau(S, c = [.12, .30, .62], v = [.96, .52, .20]) { S.grain([0, -7, 0], [0, 8, 1], 5.4, 6.4, c, { type: 42 }); S.grain([0, -4, -2], [0, 8, -2.4], 4.6, 5.4, v); S.grain([0, 15, 3], [0, 17, 3.4], 5, 4.6, c, { type: 42 }); S.tube([0, 20, 3], null, [0, 26, 2], 1.5, .2, [.92, .66, .16]); for (const q of [-1, 1]) S.grain([q * 3.6, 18, 5], [q * 3.7, 18.4, 5], 1.1, 1.1, [.02, .02, .03], { type: 42 }); for (const q of [-.18, 0, .18]) S.petale(-1.571 + q, 1.5, .1, 24, 3, { type: 3, r: 8, creux: .2, onde: 0, forme: .8 }); },
  chouette(S) {
    const b = [.62, .46, .30]; S.grain([0, -9, 0], [0, 3, 0], 10.5, 9.5, b); S.grain([0, 9, 1], [0, 11, 1], 9.2, 8.8, b); for (let i = 0; i < 90; i++) { const a = S.j(1.2), y = -12 + 18 * S.r(), R = 10; S.dans([Math.sin(a) * R, y, Math.cos(a) * R * .95], [Math.sin(a) * .7, -1, Math.cos(a) * .7], 1, () => S.petale(0, .1, .1, 5, 2, { type: 3, creux: .5, onde: 0 })); }
    for (const q of [-1, 1]) { S.grain([q * 4, 10, 8], [q * 4, 10, 8.6], 4.4, 4.2, [.95, .88, .74]); S.dans([q * 6, 17, 2], [q * .5, 1, .1], 1, () => S.petale(0, .1, .1, 9, 2.6, { type: 3, g: 0 })); } S.tube([0, 8, 11], null, [0, 4.6, 12.4], 1.3, .3, [.86, .62, .20]);
  },
  yeux(S) { for (const q of [-1, 1]) { S.grain([q * 4, 10, 10.6], [q * 4, 10, 11], 3, 2.8, [1, .62, .08], { type: 13 }); S.grain([q * 4, 10, 13], [q * 4, 10, 13.2], 1.5, 1.4, [.01, .01, .01], { type: 42 }); } },
  faon(S) {
    const p = [.68, .40, .20], o = { type: 14 }; S.grain([-19, 47, 0], [18, 49, 0], 13, 12.5, p, o); S.grain([-22, 50, 0], [-14, 50, 0], 12.5, 12.5, p, o); S.tube([18, 50, 0], [32, 60, 0], [36, 82, 0], 8.5, 5, p, o); S.grain([36, 84, 0], [46, 82, 0], 7, 4.4, p); S.grain([48, 80.5, 0], [52, 79.5, 0], 3.2, 2.6, [.86, .70, .55]); S.grain([54.4, 80.6, 0], [55, 80.4, 0], 1.7, 1.5, [.05, .03, .03], { type: 42 }); S.grain([30, 56, 0], [34, 72, 0], 5, 3.6, [.92, .80, .66]);
    for (const q of [-1, 1]) { S.grain([41, 86.5, q * 5.2], [41.6, 86.5, q * 5.2], 1.8, 1.7, [.03, .02, .02], { type: 42 }); S.dans([34, 88, q * 4], [-.35, .55, q * .85], 1, () => S.petale(0, .2, .2, 17, 4.6, { type: 3, creux: 1.3, onde: 0, forme: 1 }), 1.5); for (const [x, y, k] of [[17, 44, 1], [-20, 46, -1]]) { S.tube([x, y, q * 6], [x + 2 * k + q, y - 14, q * 7], [x + (k < 0 ? -4 : 0) + q * 4, 22, q * 6], k < 0 ? 7 : 5, 2.5, p); S.tube([x + (k < 0 ? -4 : 0) + q * 4, 22, q * 6], null, [x + q * 5 + (k < 0 ? 1 : 0), 2, q * 6], 2.4, 1.9, p); S.grain([x + q * 5 + (k < 0 ? 1 : 0), 0, q * 6], [x + q * 5 + 2 + (k < 0 ? 1 : 0), 0, q * 6], 2.6, 2.4, [.10, .07, .06]); } } S.grain([-33, 54, 0], [-37, 48, 0], 4, 3.4, [.95, .88, .78]);
  },
  ecureuil(S) { const p = [.78, .30, .10]; S.grain([0, 4, 0], [2, 14, 0], 6.5, 5.2, p); S.grain([3, 11, 0], [4, 16, 0], 3.8, 3.4, [.96, .86, .70]); S.grain([5, 22, 0], [8.5, 21.5, 0], 4.6, 3, p); S.grain([11, 21, 0], [11.2, 21, 0], .9, .9, [.05, .03, .03]); for (const q of [-1, 1]) { S.grain([7, 23.4, q * 3], [7.2, 23.4, q * 3], 1, 1, [.02, .02, .02], { type: 42 }); S.tube([4, 25, q * 2.4], null, [3, 32, q * 3.2], 1.6, .2, p); S.tube([4, 15, q * 3], [8, 14, q * 3], [10, 16.5, q], 1.4, 1, p); S.grain([0, 1, q * 4], [6, 0, q * 4.4], 2.6, 1.8, p); } S.grain([11.5, 17.6, 0], [11.6, 18.8, 0], 2, 1.8, [.60, .36, .14]); for (let i = 0; i < 150; i++) { const f = S.r(), a = f * 3.7, x = -6 - 11 * Math.sin(a * .8), y = 2 + 34 * f - 5 * Math.max(0, f - .8) * 5; S.dans([x + S.j(3), y, S.j(3)], [S.j(1) - .5, .5 + S.r(), S.j(1)], 1, () => S.petale(0, .1, .2, 11, 1.8, { type: 3, onde: 0, g: S.r() })); } },
  fougere(S) { for (let b = 0; b < 9; b++) { const a = b / 9 * TAU + S.j(.3), L = 46 + S.j(10), P = f => [Math.cos(a) * L * f, L * (1.1 * f - .85 * f * f), Math.sin(a) * L * f]; for (let i = 0; i < 4; i++) S.tube(P(i / 4), P((i + .5) / 4), P((i + 1) / 4), 1 - i * .2, .8 - i * .2, [.20, .34, .10]); for (let i = 0; i < 26; i++) { const f = .12 + .86 * (i >> 1) / 13, c = i % 2 ? 1 : -1; S.dans(P(f), [Math.cos(a) * .5 - Math.sin(a) * c, .15 - .5 * f, Math.sin(a) * .5 + Math.cos(a) * c], 1, () => S.petale(1.571, .06, .4, 17 * Math.sin(3 * (1 - f) ** .8 * .95 + .12) + 2, 2.4, { type: 2, onde: .4, forme: .8 })); } } },
  fleurette(S) { S.tube([0, 0, 0], [1, 7, 0], [0, 14, 1], .7, .5, [.24, .42, .14]); S.dans([0, 14, 1], [.1, 1, .3], .085, () => { for (let p = 0; p < 6; p++) S.petale(p / 6 * TAU, 1.0, .2, 74, 30, { type: 3, forme: 1.3 }); S.grain([0, 0, 4], [0, 0, 10], 16, 12, [1, .82, .16]); }); },
  feuille(S) { S.petale(0, .3, .5, 17, 8, { creux: .5, onde: .4, forme: .95, pointe: .6, type: 0 }); },
};
const HERBES = { ete: [[.10,.20,.04], [.40,.58,.12]], automne: [[.20,.17,.05], [.62,.50,.16]], printemps: [[.12,.24,.07], [.50,.70,.24]], lune: [[.03,.09,.12], [.14,.34,.36]] };

CREATIONS.push({
  id: 'millenaire', nom: 'L’arbre millénaire', envie: 'Je veux l’arbre millénaire', autre: 'Faire grandir un autre géant', teinte: '#a8d65c', pastille: 'c', maitresse: true, largeur: 744, hauteur: 816, repos: 5,
  astuce: 'Glisse pour faire le tour de l’arbre, déplace la souris pour bouger le soleil, clique pour lever le vent.',
  palettes: { ete: pal('Fin d’été', [.20,.30,.14], [.20,.40,.05], [.56,.76,.14], [1,.86,.52]), automne: pal('Automne', [.36,.20,.10], [.78,.20,.02], [1,.62,.08], [1,.74,.42]), printemps: pal('Printemps', [.30,.36,.30], [.90,.50,.60], [1,.86,.88], [1,.92,.76]), lune: pal('Clair de lune', [.05,.12,.24], [.05,.24,.28], [.22,.58,.58], [.56,.78,1]) },
  source: pousser.toString() + '\n\n' + Object.values(BETES).map(f => f.toString()).join('\n') + '\n' + MATIERE.trim(),
  preparer(gl, outils) {
    const { programme, plein, VS_PLEIN, ENTETE, communs, vide, additif, BRUIT } = outils, atelier = monter(gl, outils, { matiere: MATIERE, vent: VENT, creux: CREUX, air: AIR, carte: 1280 });
    // Au loin : la forêt dans la brume, couche après couche.
    const foret = programme(VS_PLEIN, ENTETE + `uniform vec4 uCam; uniform float uNuit; void main(){ vec2 p = P; float hz = uCam.y; vec2 s = p - uCam.zw; vec3 c = mix(uA*.55, uA*1.5 + uD*.20, smoothstep(-60., hz, p.y)); c += uD*(.80*exp(-dot(s, s)/16000.) + .42*exp(-length(s)/210.))*(1. - .45*uNuit); if (uNuit > .5) { c = mix(c, uD*(.85 + .15*bruit(s*.08)), smoothstep(34., 31.5, length(s))); vec2 g = floor(p/9.); c += uD*step(.975, h2(g))*smoothstep(.3, 0., length(fract(p/9.) - .5))*.6*smoothstep(340., 60., p.y); }
      for (float k = 0.; k < 4.; k++) { float d = 1. - k*.22, t = 78. - 13.*k, X = p.x + uCam.x*(900. - 150.*k*0.)*(.55 + .15*k) + 40.*k; vec3 b = mix(uA*(1.30 - .28*k) + uD*(.20 - .045*k), uA*.42, .16*k); float n = fbm(vec2(X*.011, p.y*.013 + k*9.)); c = mix(c, b*(.80 + .4*n), smoothstep(.40 + .10*k, .60 + .06*k, n + .30*smoothstep(300. - 20.*k, 0., p.y))*.72); float i = floor(X/t), x = (fract(X/t) - .5)*t + 16.*(h1(i + k*31.) - .5), w = (3. + 5.5*h1(i + k*7. + 2.))*(.55 + .22*k)*(1. + .7*smoothstep(hz - 90., hz + 30., p.y)); x += 4.*sin(p.y*.012 + i*3.); c = mix(c, b*.62, smoothstep(w + 1.2, w - 1.2, abs(x))*step(h1(i*3. + k), .82)*.85); }
      c = mix(c, uA*1.05 + uD*.22, .55*smoothstep(hz - 120., hz, p.y)); o = vec4(c*smoothstep(0., 1., uT), 1.); }`);
    // Les rayons : on avance dans l'air devant l'arbre, et on demande à chaque pas si le soleil y arrive.
    const rayons = programme(VS_PLEIN, ENTETE + `precision highp sampler2DShadow; uniform sampler2DShadow uCarte; uniform mat4 uOmbre; uniform vec3 uOeil, uDroite, uHaut, uAvant; uniform float uForce; void main(){ vec2 e = uv*2. - 1.; vec3 d = normalize(uAvant*3.06 + uDroite*e.x*.9114 + uHaut*e.y); float s = 0., b = h2(gl_FragCoord.xy); for (float i = 0.; i < 12.; i++) { vec3 q = uOeil + d*(1090. + 480.*(i + b)/12.); vec4 l = uOmbre*vec4(q, 1.); vec3 u = l.xyz*.5 + .5; float v = texture(uCarte, vec3(u.xy, u.z - .003)); s += v*(.55 + .9*bruit(q*.012 + vec3(uT*.05, 0., 0.)))*smoothstep(-10., 60., q.y)*smoothstep(660., 380., q.y)*smoothstep(330., 200., abs(dot(q, uDroite))); } s = max(s/12. - .10, 0.); s = s*s*3.4 + s*.08; o = vec4(uD*s*uForce*smoothstep(1., 4., uT), 1.); }`);
    // Lucioles la nuit, pollen le jour.
    const poussiere = programme(`#version 300 es
precision highp float; precision highp int; uniform float uT, uNuit; uniform mat4 uVue; out vec2 q; out float vA;
${BRUIT}
void main(){ float i = float(gl_InstanceID); vec3 p = vec3(h1(i + 1.) - .5, h1(i + 2.)*h1(i + 5.), h1(i + 3.) - .5)*vec3(620., 420., 520.) + vec3(0., 16., 0.); p += vec3(34.*sin(uT*.21 + i), 16.*sin(uT*.34 + i*2.), 28.*cos(uT*.23 + i*2.)); vec4 c = uVue*vec4(p, 1.); q = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; float r = mix(1.4 + 1.8*h1(i + 7.), 5.5, uNuit); c.xy += q*r*vec2(3.36, 3.06); vA = (mix(.35, .55, uNuit) + .45*sin(uT*(.6 + 1.4*h1(i)) + i*3.))*smoothstep(1., 4., uT); gl_Position = c; }`, `#version 300 es
precision highp float; in vec2 q; in float vA; out vec4 o; uniform vec3 uD; uniform float uNuit; void main(){ float d = length(q); vec3 c = mix(uD, vec3(.80,1.,.35), uNuit); o = vec4(c, max(vA, 0.)*mix(smoothstep(1., 0., d), smoothstep(.35, .0, d) + .35*smoothstep(1., 0., d), uNuit)); }`);
    let m = null, g0 = null, scene = [], perches = [], feuilles = [], balance = null, corde = null; const COL = { bleu: [[.10,.26,.60], [.30,.62,.96]], roux: [[.50,.18,.06], [.98,.60,.26]], blanc: [[.80,.80,.90], [1, 1, 1]], brun: [[.40,.26,.15], [.86,.70,.50]], rose: [[.86,.30,.60], [1,.76,.88]] };
    const batir = () => {
      m = {}; for (const [n, f] of Object.entries(BETES)) { const S = sculpteur(Moteur.hasard(n.length * 97 + 3)); f(S); m[n] = atelier.modele(S, n === 'fougere' ? [3, 2] : n === 'fleurette' ? [3, 2] : [5, 4], ['faon', 'oiseau', 'chouette', 'ecureuil', 'yeux'].includes(n) ? [8, 10] : [4, 5]); }
      m.sol = atelier.solide(terrain(-620, 620, -620, 620, 90, 90, sol), 10); m.champi = atelier.solide(tournage([[3.4, 0], [2.6, 5], [2.4, 11], [2.8, 13], [11, 12.5], [12.5, 14], [10, 20], [5, 23.4], [0, 24]], 18, 3), 12);
      const R = Moteur.hasard(8); m.roche = atelier.solide((() => { const s = tournage([[0, -10], [16, -8], [24, 2], [22, 12], [13, 19], [0, 21]], 18, 4); for (let i = 0; i < s.P.length; i += 8) { const k = 1 + .22 * Math.sin(s.P[i] * .21 + s.P[i + 1] * .17) * Math.cos(s.P[i + 2] * .19); s.P[i] *= k * 1.25; s.P[i + 1] *= k * .85; s.P[i + 2] *= k; } return s; })(), 11);
      const H = sculpteur(R); for (let i = 0; i < 7600; i++) { const d = 60 + 480 * Math.sqrt(H.r()), a = H.r() * TAU, x = Math.cos(a) * d, z = Math.sin(a) * d, s = .6 + .8 * H.r(); H.dans([x, sol(x, z) - 1, z], [H.j(.4), 1, H.j(.4)], s, () => H.petale(0, .05, .6, 17, 1.5, { type: 1, creux: .4, onde: 0, forme: .6, pointe: .8, ne: H.r() * .6 }), H.r() * 6); } m.herbe = atelier.modele(H, [3, 1]);
      const C = sculpteur(R); C.tube([-13, 0, 0], null, [-13, -112, 0], 1.5, 1.5, [.95, .78, .48]); C.tube([13, 0, 0], null, [13, -112, 0], 1.5, 1.5, [.95, .78, .48]); for (const z of [-3.4, 0, 3.4]) C.tube([-19, -112, z], null, [19, -112, z], 2.6, 2.6, [.86, .50, .24]); corde = atelier.modele(C, [2, 2], [2, 7]);
    };
    const composer = graine => {
      const r = Moteur.hasard(graine * 17 + 9), j = a => (r() * 2 - 1) * a, S = sculpteur(r), T = sculpteur(r), bois = pousser(S, T, r, graine); scene = []; perches = []; feuilles = [];
      scene.push({ m: atelier.solide(bois, 8), pousse: 1 }, { m: atelier.modele(T, [2, 2], [3, 6]), croit: [.4, 3] }, { m: atelier.modele(S, [3, 2]), croit: [1.4, 3.4] }, { m: m.sol, muet: true, herbe: 1 }, { m: m.herbe, croit: [.2, 2], herbe: 1, muet: true });
      const pose = (q, n, d0, d1, s0, s1, plus_ = {}) => { for (let i = 0; i < n; i++) { const a = r() * TAU, d = d0 + (d1 - d0) * r(), x = Math.cos(a) * d, z = Math.sin(a) * d, s = s0 + (s1 - s0) * r(); scene.push({ m: m[q], o: [x, sol(x, z) - 1, z], q: qx(tour([0, 1, 0], r() * 6), tour([1, 0, 0], j(.14))), s, ...plus_, ...(plus_.teintes ? { k: COL[plus_.teintes[i % plus_.teintes.length]] } : {}) }); } };
      pose('fougere', 15, 105, 300, .7, 1.15, { herbe: 1, croit: [1, 2] }); pose('roche', 7, 130, 330, .6, 1.5); pose('fleurette', 60, 110, 330, .9, 1.5, { teintes: ['blanc', 'bleu', 'rose', 'blanc'], croit: [2, 2] });
      for (const [x, z, s] of [[-88, 96, 1.15], [-72, 108, .75], [-101, 110, .62], [92, 92, .9], [104, 102, .6], [-120, 40, .8], [60, -110, 1], [74, -118, .7]]) scene.push({ m: m.champi, o: [x, sol(x, z) - 1, z], q: qx(tour([0, 0, 1], j(.16)), tour([0, 1, 0], r() * 6)), s });
      scene.push({ m: m.faon, o: [168, sol(168, 158) - 2, 158], q: tour([0, 1, 0], 2.75), s: 1.02 }, { m: m.chouette, o: plus(CREUX_A, [0, -4, 3]), s: 1.2, k: COL.brun }, { m: m.ecureuil, o: [-104, sol(-104, 62) + 14, 62], q: tour([0, 1, 0], -.5), s: .85, k: COL.roux });
      // Les oiseaux dorment dans les branches ; le vent les fait s'envoler.
      for (let i = 0; i < 9; i++) perches.push({ a: i / 9 * TAU + j(.3), R: 235 + 80 * r(), h: 215 + 250 * r(), v: .32 + .12 * r(), f: r() * 9, k: i % 3 ? COL.bleu : COL.blanc, s: .44 + .16 * r() });
      for (let i = 0; i < 60; i++) feuilles.push({ x: j(250), z: j(200), y: 290 + 170 * r(), a: r() * TAU, tard: r() * 2.2, lente: i < 14, s: .8 + .5 * r() });
    };
    const doux = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }; let lampe = [0, 0];
    return (t, o) => {
      if (!m) batir(); if (g0 !== o.graine) { g0 = o.graine; composer(g0 || 0); }
      const u = communs(t, o, this.palettes[o.palette]), nuit = o.palette === 'lune' ? 1 : 0, age = u.uClic[2], raf = age < 9 ? Math.min(1, age * 1.2) * Math.exp(-Math.max(0, age - 1.5) * .5) : 0, herbe = HERBES[o.palette] || HERBES.ete;
      lampe = mele(lampe, u.uSouris, t < .1 ? 1 : .08); const lacet = -u.uAngle[0] * 1.1 + .16 * Math.sin(t * .17), tang = Math.max(.02, Math.min(.8, .075 + u.uAngle[1] * .6)), D = 1330, vise = [0, 288, 0], oeil = plus(vise, [Math.sin(lacet) * Math.cos(tang) * D, Math.sin(tang) * D, Math.cos(lacet) * Math.cos(tang) * D]);
      // Le soleil est derrière l'arbre, en haut à gauche : les feuilles s'allument, les rayons descendent vers nous.
      const az = lacet + Math.PI + .78 - lampe[0] * .9, el = .74 - lampe[1] * .28, soleil = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], pose = [];
      Object.assign(u, { uNuit: nuit, uSouffle: raf, uTrou: CREUX_A, uFeu: [2.4, 2.4, 2.4], uCle: fois(u.uD, nuit ? 1.9 : 3.3), uCiel: nuit ? [.24, .36, .56] : mele([.74, .78, .72], u.uA, .25), uSol: fois(plus(u.uA, herbe[1]), nuit ? .30 : .42), uBrume: plus(fois(u.uA, .9), fois(u.uD, .16)) });
      for (const p of scene) { const q = { ...p }; if (p.croit) { q.g = Math.min(1, Math.max(0, (t - p.croit[0]) / p.croit[1])); if (!q.g) continue; } if (p.herbe) q.k = [herbe[0], herbe[1], herbe[1]]; pose.push(q); }
      if ((t * .23) % 1 > .035) pose.push({ m: m.yeux, o: plus(CREUX_A, [0, -4, 3]), s: 1.2, muet: true });
      // La balançoire suit le vent.
      const ba = .10 * Math.sin(t * 1.35) + raf * .42 * Math.sin(age * 2.1); pose.push({ m: corde, o: [-168, 206, 36], q: qx(tour([0, 1, 0], .55), tour([1, 0, 0], ba)), s: 1.12, g: doux((t - 2) / 1.5) });
      for (const b of perches) { const T = t * b.v * (1 + .0 * raf) + b.f, a = b.a + T * .55, R = b.R * (1 + .15 * Math.sin(T * 1.3)), l = [Math.cos(a) * R, b.h + 34 * Math.sin(T * 1.7) + 50 * raf, Math.sin(a) * R * .92], ent = doux((t - 3) / 2); if (!ent) continue; const plane = .5 + .5 * Math.sin(T * 5), bat = .12 + (.25 + .75 * plane) * Math.sin(t * 13 + b.f * 5), cap = tour([0, 1, 0], -a - Math.PI), q = qx(cap, qx(tour([0, 0, 1], -.25), tour([1, 0, 0], -Math.PI / 2))), s = b.s * ent;
        pose.push({ m: m.oiseau, o: l, q, s, k: b.k }); for (const c of [0, 1]) pose.push({ m: m.aile, o: plus(l, tourner(q, [c ? -4 * s : 4 * s, 7 * s, 2 * s])), q: qx(q, c ? tour([0, 1, 0], Math.PI + bat) : tour([0, 1, 0], -bat)), s: s * (c ? 1 : 1), k: b.k, muet: true }); }
      for (const f of feuilles) { const n = f.lente ? ((t * .6 + f.tard * 6) % 13) : age - f.tard; if (n < 0 || n > 9 || (f.lente && t < 5)) continue; const x = f.x + 40 * Math.sin(n * .9 + f.a) + (f.lente ? 8 : 46) * n, z = f.z + 26 * Math.cos(n * 1.1 + f.a), y = Math.max(sol(x, z) + 2, f.y - 52 * n - 9 * Math.sin(n * 2.4 + f.a)); pose.push({ m: m.feuille, o: [x, y, z], q: qx(tour([0, 1, 0], n * 1.6 + f.a), tour([1, .4, 0], y > sol(x, z) + 3 ? n * 2.4 : 1.5)), s: f.s * doux(n * 3) * doux(9 - n), muet: true }); }
      const ec = Math.tan(.78 - lampe[0] * .9), hz = 316 + (vise[1] - 0) * .0 + 120 - tang * 200;
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); foret.utiliser({ ...u, uCam: [lacet, hz, 288 - 205 * Math.max(-1.4, Math.min(1.4, ec)) * .9, 128 + lampe[1] * 40] }); plein();
      const { vue, lum } = atelier.dessiner(pose, u, { oeil, vise, champ: 3.06, ratio: 576 / 632, soleil, centre: [0, 285, 0], rayon: 440, flou: 1.6 });
      const av = unite(moins(vise, oeil)), dr = unite(croix(av, [0, 1, 0])), ha = croix(dr, av); gl.disable(gl.DEPTH_TEST); additif(); gl.blendFunc(gl.ONE, gl.ONE); rayons.utiliser({ ...u, uCarte: 5, uOmbre: lum, uOeil: oeil, uAvant: av, uDroite: dr, uHaut: ha, uForce: nuit ? .30 : .46 }); plein();
      additif(); gl.enable(gl.DEPTH_TEST); gl.depthMask(false); poussiere.utiliser({ ...u, uVue: vue }); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nuit ? 70 : 60); gl.depthMask(true); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    };
  },
});
}
