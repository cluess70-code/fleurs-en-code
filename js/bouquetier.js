// L'atelier des bouquets : les fleurs que les fleuristes assemblent, le papier, le ruban et la façon de les poser.
// Chaque bouquet n'est qu'une liste de fleurs (js/creations/bouquets.js) ; tout le reste est ici. Les roses, pivoines, tulipes et compagnie viennent de js/creations/bouquet.js.
window.BOUQUETIER = (() => {
const { plus, moins, fois, mele, unite, croix, qx, tour, tourner, vers, sculpteur, tournage, monter, assembler } = RELIEF, OR = 2.39996, TAU = 6.28319;
const VERT = [.20, .40, .11], TENDRE = [.42, .58, .20], BOIS = [.27, .17, .11];

// Une nappe : f(u, v) donne un point ; les normales s'en déduisent.
const nappe = (n, m, f) => {
  const P = [], I = [], e = .002; for (let i = 0; i <= n; i++) for (let k = 0; k <= m; k++) { const u = i / n, v = k / m, p = f(u, v), a = moins(f(Math.min(1, u + e), v), f(Math.max(0, u - e), v)), b = moins(f(u, Math.min(1, v + e)), f(u, Math.max(0, v - e))); P.push(...p, ...unite(croix(a, b)), u, v); }
  for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const q = i * (m + 1) + k; I.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); } return { P, I };
};
const courbe = (T, x) => { let i = 1; while (i < T.length - 1 && T[i][0] < x) i++; const [a, b] = [T[i - 1], T[i]], k = Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * k * k * (3 - 2 * k); };
const COEUR = [[0, 154], [.07, 122], [.2, 106], [.4, 98], [.62, 90], [.80, 74], [.92, 46], [1, 17]];

// ---------- Les fleurs de fleuriste ----------
const NEUVES = {
  // La pivoine en coupe : de grands pétales de soie qui retiennent un cœur froissé.
  coupe(S) {
    for (let c = 0; c < 3; c++) for (let i = 0; i < 6; i++) S.petale((i + c * .37) / 6 * TAU + S.j(.12), 1.42 - c * .30, -.55 - c * .22, 122 - c * 10, 66 - c * 5, { type: 78, r: 8, h: c * 3, creux: 1.0 + c * .15, onde: .55, forme: 1.75, pointe: .42, ne: c * .15, nuance: 1 - c * .05 });
    for (let i = 0; i < 40; i++) { const f = (i + .5) / 40, e = Math.sqrt(f); S.petale(i * OR + S.j(.3), .10 + .62 * e + S.j(.12), -.75 - .3 * S.r(), 66 + 30 * e + S.j(6), 30 + 14 * e, { type: 78, r: 34 * e, h: 16 * (1 - f), creux: 1.5, onde: .8, forme: 1.85, pointe: .42, ne: .8 - .5 * f, nuance: .66 + .30 * f }); }
  },
  // La rose anglaise : une coupe ronde, remplie de plis en quartiers.
  anglaise(S) {
    for (let c = 0; c < 3; c++) for (let i = 0; i < 6; i++) S.petale((i + c * .41) / 6 * TAU + S.j(.08), 1.30 - c * .26, -.72 - c * .25, 104 - c * 7, 58 - c * 4, { type: 78, r: 8, creux: 1.25, onde: .18, forme: 1.8, pointe: .46, ne: c * .15, nuance: 1 - c * .05 });
    for (let q = 0; q < 5; q++) { const a = q / 5 * TAU, c = Math.cos(a) * 24, n = Math.sin(a) * 24; for (let i = 0; i < 11; i++) { const f = i / 10; S.dans([c, n, 6], [c * .008, n * .008, 1], 1, () => S.petale(a + (f - .5) * 2.7, .06 + .30 * Math.abs(f - .5), -.35, 66 - 12 * Math.abs(f - .5), 21, { type: 78, r: 8 + 12 * Math.abs(f - .5), creux: 1.7, onde: .3, forme: 1.9, pointe: .42, ne: .6, nuance: .60 + .32 * f })); } }
  },
  // L'arum : une seule feuille colorée, roulée en cornet autour d'un épi.
  arum(S) { S.tube([0, 0, 10], [0, 0, 50], [0, 5, 92], 6, 4.5, [.96, .74, .20], { type: 61 }); S.tube([0, 0, -60], [0, 0, -26], [0, 0, 4], 7, 10, VERT, { type: 41 }); },
  // L'anthurium : un cœur verni, gaufré par ses nervures, et son épi.
  anthurium(S) { S.tube([0, 0, 2], [0, 12, 44], [0, 44, 84], 7.5, 4.2, [1, .86, .52], { type: 61 }); S.tube([0, 0, 0], [0, 4, -30], [0, -10, -70], 5, 5, VERT, { type: 41 }); },
  // L'orchidée cymbidium : cinq grands pétales charnus et un labelle tacheté.
  orchidee(S) {
    for (const [a, o, l, w] of [[1.571, 1.18, 92, 30], [3.38, 1.32, 92, 31], [-.24, 1.32, 92, 31], [4.02, 1.42, 90, 29], [5.40, 1.42, 90, 29]]) S.petale(a, o, -.42, l, w, { type: 63, r: 5, creux: .85, onde: .16, forme: 1.12, pointe: .55, nuance: .92 + .12 * S.r() });
    S.petale(-1.571, .80, 1.35, 72, 30, { type: 64, r: 3, h: 4, creux: 1.5, onde: .9, forme: 1.7, pointe: .42 }); for (const c of [-1, 1]) S.petale(-1.571 + c * .85, .42, .2, 40, 17, { type: 64, r: 4, h: 4, creux: 1.1, onde: .3, forme: 1.4, pointe: .5 });
    S.tube([0, 3, 4], [0, 10, 26], [0, -1, 42], 6.5, 6, [.98, .90, .66], { type: 41 }); S.grain([0, -2, 42], [0, -5, 44], 5, 4.6, [1, .82, .30]);
  },
  // Le grand chrysanthème : des centaines de languettes qui se referment en boule.
  chrysantheme(S) { const n = 170; for (let i = 0; i < n; i++) { const f = (i + .5) / n, e = Math.sqrt(f); S.petale(i * OR + S.j(.12), .10 + 2.05 * e + S.j(.07), -1.5 - 1.25 * e + S.j(.3), 42 + 88 * e + S.j(8), 8 + 6.5 * e, { type: 65, r: 3 + 30 * e, h: 34 * (1 - f), creux: 1.5, onde: .1, forme: 1.6, pointe: .28, ne: (1 - f) * .8, nuance: .62 + .42 * e }); } S.grain([0, 0, 0], [0, 0, 22], 30, 24, [.42, .46, .16]); },
  // Le même, encore serré : un pompon.
  pompon(S) { const n = 190; for (let i = 0; i < n; i++) { const f = (i + .5) / n, e = Math.sqrt(f); S.petale(i * OR, .05 + 1.95 * e, -.75 * e, 24 + 26 * e, 6 + 5 * e, { type: 65, r: 4 + 46 * e * Math.sqrt(1 - .25 * e), h: 58 * (1 - e * e * 1.15), creux: 1.5, onde: 0, forme: 1.45, pointe: .36, ne: (1 - f) * .8, nuance: .58 + .45 * e }); } S.grain([0, 0, -8], [0, 0, 16], 42, 38, [.20, .10, .08]); },
  // Le gerbera araignée : des pétales très fins autour d'un cœur sombre.
  gerbera(S) { for (let c = 0; c < 4; c++) for (let i = 0; i < 34; i++) S.petale((i + c * .37) / 34 * TAU + S.j(.05), 1.46 - c * .20 + S.j(.10), .18 - c * .12 + S.j(.25), 92 - c * 13 + S.j(9), 6.2, { type: 66, r: 15, h: c * 3.5, creux: .9, onde: .2, forme: 1.1, pointe: .55, ne: c * .15 }); for (let i = 0; i < 130; i++) { const f = i / 130, R = 25 * Math.sqrt(f), a = i * OR, k = f > .55 ? [.98, .62, .34] : [.13, .05, .07]; S.grain([Math.cos(a) * R, Math.sin(a) * R, 8], [Math.cos(a) * R * 1.12, Math.sin(a) * R * 1.12, 14 + 7 * f], 1.9, 1.7, fois(k, .7 + .5 * S.r())); } },
  // Le gloriosa : six flammes retournées, bordées de jaune, et ses longues étamines.
  gloriosa(S) { for (let q = 0; q < 6; q++) S.petale(q / 6 * TAU + S.j(.08), 1.75, -1.55, 118, 12.5, { type: 67, r: 6, creux: .5, onde: 2.6, forme: 1.15, pointe: .75 }); for (let q = 0; q < 6; q++) { const a = q / 6 * TAU + .5, c = Math.cos(a), s = Math.sin(a); S.tube([c * 5, s * 5, 0], [c * 40, s * 40, -4], [c * 72, s * 72, 10], 1.3, 1, [.80, .86, .34]); S.grain([c * 72 - s * 8, s * 72 + c * 8, 11], [c * 72 + s * 8, s * 72 - c * 8, 11], 2.6, 2.6, [.86, .52, .10]); } S.grain([0, 0, -8], [0, 0, 4], 8, 8, [.55, .70, .22]); },
  // Le cosmos chocolat : huit pétales de velours presque noirs.
  cosmos(S) { for (let q = 0; q < 8; q++) S.petale(q / 8 * TAU + S.j(.06), 1.25 + S.j(.08), .12, 82, 33, { type: 68, r: 8, creux: .55, onde: .25, forme: 1.5, pointe: .42 }); for (let i = 0; i < 60; i++) { const f = i / 60, R = 15 * Math.sqrt(f), a = i * OR; S.grain([Math.cos(a) * R, Math.sin(a) * R, 4], [Math.cos(a) * R, Math.sin(a) * R, 13 - 5 * f], 1.8, 1.6, f > .6 ? [.72, .36, .10] : [.16, .05, .05]); } },
  // L'amarante : de longues cordelettes de fleurs minuscules qui retombent.
  amarante(S) { const P = f => [56 * Math.min(1, f * 4) ** .7 + 10 * Math.sin(f * 5), 0, 34 * Math.sin(Math.min(1, f * 3.4) * 2.4) - 300 * Math.max(0, f - .14) ** 1.05]; for (let i = 0; i < 14; i++) S.tube(P(i / 14), P((i + .5) / 14), P((i + 1) / 14), 2, 1.6, TENDRE); for (let i = 0; i < 300; i++) { const f = .12 + .88 * (i + S.r()) / 300, R = (9 + 4.5 * Math.sin(f * 46) + 3 * S.r()) * (1.15 - .62 * f), a = i * OR, p = P(Math.min(1, f)); S.grain([p[0], p[1], p[2]], [p[0] + Math.cos(a) * R, p[1] + Math.sin(a) * R, p[2] - 3], 4.6 * (1.1 - .4 * f), 4.2 * (1.1 - .4 * f), [1, 1, 1], { type: 73 }); } },
  // Les branches de baies : rameaux nus et petits fruits brillants.
  baies(S) { const pousse = (p, d, l, n) => { const b = plus(p, fois(d, l)); S.tube(p, plus(mele(p, b, .5), [S.j(5), S.j(5), 0]), b, .6 + n * .55, .5 + n * .42, n > 1 ? BOIS : mele(BOIS, VERT, .4)); if (!n) { S.grain(plus(b, fois(d, 1)), plus(b, fois(d, 6)), 5, 4.8, [1, 1, 1], { type: 74 }); return; } for (let i = 0; i < 3; i++) pousse(i ? b : mele(p, b, .62), unite([d[0] + S.j(.9), d[1] + S.j(.9), d[2] + S.j(.4) + .1]), l * (.52 + .2 * S.r()), n - 1); }; pousse([0, 0, 0], [0, 0, 1], 92, 3); pousse([0, 0, 50], unite([.35, .1, 1]), 84, 3); },
  houx(S) { const Q = [[[0, 0, 0], [6, 0, 90], [-8, 0, 214]], [[2, 0, 60], [34, 8, 100], [62, 10, 190]], [[2, 0, 40], [-30, -8, 80], [-64, -6, 140]]]; for (const [A, B, C] of Q) { S.tube(A, B, C, 3.4, 1.4, BOIS); for (let i = 0; i < 26; i++) { const s = .28 + .72 * i / 26, p = mele(mele(A, B, s), mele(B, C, s), s), a = i * OR; S.grain(plus(p, [Math.cos(a) * 6, Math.sin(a) * 6, 0]), plus(p, [Math.cos(a) * 9, Math.sin(a) * 9, 2]), 5.6, 5.4, [1, 1, 1], { type: 74 }); } } },
  // Le physalis : des lanternes de papier orange.
  lanternes(S) { const A = [0, 0, 0], B = [20, 0, 110], C = [90, 0, 170]; S.tube(A, B, C, 2.4, 1.2, [.52, .50, .20]); for (let i = 0; i < 5; i++) { const s = .42 + .145 * i, p = mele(mele(A, B, s), mele(B, C, s), s), c = i % 2 ? 1 : -1, b = plus(p, [10, c * 24, -6]); S.tube(p, plus(p, [8, c * 18, 8]), b, .9, .8, [.52, .50, .20]); S.dans(b, [.15, c * .2, -1], .62 - .05 * i, () => { for (let q = 0; q < 6; q++) S.petale(q / 6 * TAU, 1.35, -2.35, 92, 27, { type: 76, r: 1, creux: .75, onde: .1, forme: .92, pointe: .62 }); }); } },
  // Feuillages : arbre à perruque pourpre, feuille large et souple.
  cotinus(S) { S.tube([0, 0, 0], [10, 0, 90], [0, 0, 200], 3, 1.2, [.28, .12, .12]); for (let i = 0; i < 22; i++) { const f = .16 + .84 * i / 22, a = i * OR; S.dans([18 * f * (1 - f), 0, 200 * f], [Math.cos(a), Math.sin(a), .65], 1, () => { S.tube([0, 0, 0], null, [0, 0, 16], .9, .7, [.40, .14, .16]); S.petale(-1.571, .15, .35, 52 * (1.15 - .5 * f), 25 * (1.15 - .5 * f), { h: 14, type: 75, creux: .5, onde: .4, forme: 1.25, pointe: .5 }); }, S.j(.6)); } },
  feuillard(S) { S.petale(-1.571, .20, .85, 168, 34, { type: 75, creux: .8, onde: .35, forme: .92, pointe: .8 }); },
  // Le lotus : de larges pétales en coupe autour de son cœur en pomme d'arrosoir.
  lotus(S) { for (let c = 0; c < 4; c++) for (let i = 0; i < 8; i++) S.petale((i + c * .5) / 8 * TAU + S.j(.05), 1.30 - c * .27, -.52 - c * .10, 112 - c * 9, 34 - c * 2, { r: 12, h: c * 3, creux: 1.15, onde: .15, forme: 1.25, pointe: .62, ne: c * .15, nuance: 1 - c * .04 }); S.grain([0, 0, 6], [0, 0, 30], 17, 21, [.86, .82, .26]); for (let i = 0; i < 17; i++) { const R = 17 * Math.sqrt(i / 17), a = i * OR; S.grain([Math.cos(a) * R, Math.sin(a) * R, 48 - R * .3], [Math.cos(a) * R, Math.sin(a) * R, 50 - R * .3], 2.2, 2, [.44, .50, .12]); } for (let i = 0; i < 60; i++) { const a = i * OR, R = 30 + 9 * S.r(); S.tube([Math.cos(a) * 13, Math.sin(a) * 13, 6], [Math.cos(a) * R, Math.sin(a) * R, 14], [Math.cos(a) * R, Math.sin(a) * R, 34 + 6 * S.r()], .9, 1.5, [1, .80, .24]); } },
  // Le pissenlit : une boule de graines, chacune sous son petit parachute.
  pissenlit(S) { S.grain([0, 0, 0], [0, 0, 6], 9, 8, [.46, .42, .22]); for (let i = 0; i < 150; i++) { const f = (i + .5) / 150, z = 1 - 1.86 * f, q = Math.sqrt(1 - z * z), a = i * OR, d = [q * Math.cos(a), q * Math.sin(a), z], b = fois(d, 58), n = fois(d, 9); S.tube(n, null, b, .45, .4, [.80, .78, .66]); S.tube(n, null, fois(d, 17), 1.3, .7, [.40, .27, .14]); const x = unite(croix(d, [.3, .5, .8])), y = croix(d, x); for (let k = 0; k < 9; k++) { const t = k / 9 * TAU + a, e = plus(fois(x, Math.cos(t) * 13), fois(y, Math.sin(t) * 13)); S.tube(b, null, plus(fois(d, 66), e), .42, .22, [.98, .98, 1]); } } },
  // Une branche de cerisier en fleur.
  cerisier(S) { const P = f => [30 * Math.sin(f * 2.6), 8 * Math.sin(f * 5), 210 * f], fleur = (o, d, s) => S.dans(o, d, s, () => { const g = S.r(); for (let p = 0; p < 5; p++) S.petale(p / 5 * TAU + S.j(.08), 1.18, -.25, 78, 40, { r: 5, creux: .7, onde: .45, forme: 1.6, pointe: .45, g }); for (let p = 0; p < 9; p++) { const a = p * OR, R = 14 + 12 * S.r(); S.tube([0, 0, 4], null, [Math.cos(a) * R, Math.sin(a) * R, 34], .9, .8, [1, .80, .84]); S.grain([Math.cos(a) * R, Math.sin(a) * R, 34], [Math.cos(a) * R, Math.sin(a) * R, 36], 2.8, 2.8, [1, .78, .22]); } }, S.r() * 6); for (let i = 0; i < 7; i++) S.tube(P(i / 7), P((i + .5) / 7), P((i + 1) / 7), 4.4 - i * .5, 3.9 - i * .5, BOIS); for (let i = 0; i < 26; i++) { const f = .16 + .84 * i / 26, a = i * OR, d = unite([Math.cos(a), Math.sin(a), .4]), o = P(f), b = plus(o, fois(d, 15 + 9 * S.r())); S.tube(o, null, b, 1.1, .8, mele(BOIS, TENDRE, .5)); fleur(b, d, .23 - .07 * f); if (i % 4 === 0) S.dans(o, d, 1, () => S.petale(-1.571, .2, .4, 24, 8, { type: 75, h: 6 })); } },
  // La glycine : une longue grappe qui retombe, ouverte en haut, encore en boutons au bout.
  glycine(S) { const P = f => [52 * Math.min(1, f * 4) ** .7 + 8 * Math.sin(f * 4), 0, 30 * Math.sin(Math.min(1, f * 3.4) * 2.4) - 230 * Math.max(0, f - .14)]; for (let i = 0; i < 12; i++) S.tube(P(i / 12), P((i + .5) / 12), P((i + 1) / 12), 2, 1.5, TENDRE); for (let i = 0; i < 74; i++) { const f = .16 + .84 * i / 74, a = i * OR, R = 27 * (1.05 - .82 * f), d = [Math.cos(a), Math.sin(a), -.15], o = P(f), b = plus(o, fois(d, R)), s = .34 * (1.12 - .72 * f); S.tube(o, null, b, .8, .6, TENDRE); if (f > .86) { S.grain(b, plus(b, [0, 0, -5]), 3.4, 2.6, [.52, .40, .72]); continue; } const g = S.r(); S.dans(b, d, s, () => { S.petale(1.571, 1.0, .5, 62, 38, { creux: .6, onde: .3, forme: 1.6, pointe: .45, g, nuance: 1.08 }); for (const c of [-.45, .45]) S.petale(-1.571 + c, .5, .7, 50, 18, { creux: 1, forme: 1.5, pointe: .5, g, nuance: .72 }); }); } },
  // L'orchidée papillon : une tige qui se penche sous ses fleurs rondes.
  phalaenopsis(S) { const P = f => [78 * f * f, 0, 205 * f - 66 * f * f]; for (let i = 0; i < 8; i++) S.tube(P(i / 8), P((i + .5) / 8), P((i + 1) / 8), 2.6 - i * .15, 2.5 - i * .15, [.34, .36, .14]); for (let i = 0; i < 9; i++) { const f = .30 + .70 * i / 8, c = i % 2 ? 1 : -1, o = P(f), b = plus(o, [10, c * 24 * (1.1 - .5 * f), 4]); S.tube(o, null, b, 1.2, 1, TENDRE); if (i > 6) { S.grain(b, plus(b, [6, 0, 0]), 8, 6, [.78, .72, .60]); continue; } S.dans(b, [1, c * .55, .45], .40 - .05 * f, () => { for (const [a, l, w] of [[1.571, 84, 30], [-.75, 80, 27], [3.89, 80, 27]]) S.petale(a, 1.40, -.20, l, w, { r: 3, creux: .4, onde: .1, forme: 1.3, pointe: .5, nuance: .95 }); for (const a of [.18, 2.96]) S.petale(a, 1.38, -.15, 92, 56, { r: 3, h: 3, creux: .35, onde: .22, forme: 1.6, pointe: .42 }); S.petale(-1.571, .55, 1.1, 46, 19, { type: 64, r: 3, h: 5, creux: 1.4, onde: .4, forme: 1.4, pointe: .5 }); S.tube([0, 2, 4], [0, 6, 16], [0, 0, 24], 6, 5, [1, .94, .84]); }, S.j(.12)); } },
  // Le ruban de satin : deux boucles, un nœud, deux pans.
  noeud(S) { const o = { type: 69, creux: .15, onde: .12, forme: 1, pointe: .10, g: .4 }; for (const c of [0, Math.PI]) { S.petale(c + (c ? -.22 : .22), 1.15, 4.4, 190, 11, o); S.petale(c + (c ? .30 : -.30), .95, 4.2, 150, 10, { ...o, h: 3, g: .7 }); } S.petale(-1.25, 1.42, .34, 150, 10, { ...o, onde: 1.1 }); S.petale(-1.86, 1.44, .30, 176, 10, { ...o, onde: 1.3, g: .8 }); S.grain([-5, 0, 7], [5, 0, 7], 10, 10, [1, 1, 1], { type: 69 }); },
};
const FINES = { coupe: [10, 8], anglaise: [9, 8], orchidee: [10, 8], chrysantheme: [9, 2], pompon: [5, 2], gerbera: [6, 2], gloriosa: [14, 4], cosmos: [7, 6], lanternes: [12, 6], cotinus: [6, 4], feuillard: [12, 6], noeud: [26, 2], lotus: [10, 8], cerisier: [5, 4], glycine: [5, 4], phalaenopsis: [7, 6] }, TUBES = { arum: [12, 10], anthurium: [14, 10], orchidee: [6, 8], houx: [6, 8], baies: [4, 7], noeud: [6, 10], pissenlit: [1, 3], cerisier: [3, 5], glycine: [3, 4] };
const SOLIDES = {
  arum: () => [nappe(44, 14, (u, v) => { const x = Math.abs(u - .5) * 2, a = (u - .5) * TAU * 1.10 + Math.PI / 2, H = 92 + 78 * Math.cos(x * Math.PI * .92) + 22 * Math.exp(-(((u - .5) / .045) ** 2)) * v ** 5, b = Math.max(0, v - .72) / .28, r = 9 + 11 * v + 40 * v ** 2.6 + 15 * b * b * (1.1 - x * .5) + 2.5 * (u - .5), h = H * v * (1 - .10 * b * b); return [Math.cos(a) * r, Math.sin(a) * r + 10 * v * v, h]; }), 62],
  anthurium: () => [nappe(72, 12, (u, v) => { const t = (u - .5) * 2 * Math.PI, x = Math.abs(t) / Math.PI, R = courbe(COEUR, x) * v, a = -Math.PI / 2 + t, plis = Math.abs(Math.sin(t * 3.5 + .0)) ** .7, cote = Math.sin(Math.min(1, x * 1.25) * Math.PI) ; return [Math.cos(a) * R, Math.sin(a) * R, 15 * v * v * cote - 9 * v * v * (1 - x) ** 3 + 7.5 * plis * Math.sin(Math.PI * v ** .8) * (1 - .3 * v) + 3.5 * Math.sin(v * 21) * plis * v * (1 - v) * 1.4 + 6 * x ** 4 * v]; }), 60],
};

// ---------- Couleurs : cœur, milieu, bord ----------
const TONS = { ...ESPECES.K,
  peche: [[1,.34,.10], [1,.54,.30], [1,.78,.60]], poudre: [[.88,.30,.34], [.98,.56,.56], [1,.80,.76]], fard: [[.70,.06,.22], [.94,.28,.38], [1,.62,.64]], fuchsia: [[.36,.02,.22], [.80,.10,.42], [1,.46,.70]], prune: [[.16,.01,.10], [.46,.07,.25], [.78,.34,.50]], bourgogne: [[.14,.01,.03], [.42,.04,.09], [.74,.26,.26]], noir: [[.03,.01,.03], [.085,.03,.075], [.24,.09,.17]], choco: [[.05,.01,.02], [.17,.03,.05], [.34,.07,.09]],
  lilas: [[.44,.16,.42], [.68,.40,.66], [.94,.80,.92]], parme: [[.30,.22,.62], [.54,.42,.88], [.80,.70,1]], ivoire: [[.82,.62,.30], [.95,.88,.74], [1,1,.97]], neige: [[.80,.84,.56], [.97,.97,.95], [1,1,1]], or: [[.90,.34,.02], [1,.66,.10], [1,.86,.34]], bronze: [[.46,.12,.03], [.84,.42,.12], [1,.76,.46]], rouille: [[.40,.06,.02], [.84,.26,.08], [1,.58,.32]], terre: [[.56,.16,.08], [.86,.42,.28], [.98,.66,.50]], vermillon: [[.50,.02,.01], [.93,.14,.05], [1,.48,.20]], rubis: [[.24,.0,.03], [.72,.03,.10], [.98,.30,.34]], ciel: [[.24,.44,.82], [.52,.72,.98], [.86,.94,1]], nuitB: [[.05,.07,.30], [.14,.20,.66], [.46,.56,.98]], glace: [[.55,.68,.86], [.82,.89,.98], [1,1,1]],
  flamme2: [[.92,.16,.02], [1,.56,.06], [1,.80,.20]], citronne: [[1,.78,.10], [1,.92,.32], [1,.98,.66]],
  antique: [[.30,.44,.12], [.66,.34,.28], [.86,.30,.40]], antiqueV: [[.26,.48,.10], [.40,.62,.14], [.86,.62,.58]], antiqueB: [[.26,.46,.62], [.44,.62,.72], [.72,.56,.82]], mousse: [[.34,.46,.12], [.62,.72,.28], [.86,.92,.52]], anis: [[.42,.60,.10], [.66,.84,.20], [.92,1,.60]],
  feuille: [[.15,.33,.10], [.07,.20,.07], [.38,.54,.18]], sauge: [[.34,.48,.38], [.22,.36,.28], [.62,.74,.60]], sombre: [[.24,.07,.12], [.12,.03,.07], [.46,.16,.20]], roux: [[.50,.26,.07], [.30,.14,.05], [.80,.46,.14]],
};

const MATIERE = ESPECES.MATIERE.replace('void matiere(', 'void ancienne(') + `
// A tiny relief drawn by the light alone: h is a height, in the units of the scene.
vec3 bosse(vec3 n, float h){ vec3 a = dFdx(W), b = dFdy(W), r1 = cross(b, n), r2 = cross(n, a); float d = dot(a, r1); vec3 g = sign(d)*(dFdx(h)*r1 + dFdy(h)*r2); return normalize(abs(d)*n - g + 1e-7*n); }
uniform float uHaut;   // height of the paper behind the flowers, 0 without paper
void matiere(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (uHaut > 1. && W.y > 204. && (k < 68.5 && abs(k - 61.) > .4 || k > 74.5)) {                                                      // nothing pokes through the paper
    float w = (W.y - 180.)/270., x = min(abs(atan(W.x, -W.z))/3.644, 1.), R = 20. + 213.*(.34*w + .62*pow(sin(min(1.15, w)*1.5708), 1.1)); if (length(vec2(W.x, W.z/.92)) > R - 9. && W.y < 272. + uHaut*pow(max(cos(x*1.5708), 0.), .6)) discard; }
  if (k < 59.5) { ancienne(k, q, g, dos, n, V, m); return; }
  float s = vC.x, ne = abs(q.y); vec3 c = uK2; m.trans = .55; m.lustre = .05;
  if (k < 60.5) {                                                                                            // anthurium: varnished heart, embossed by its veins
    float t = (q.x - .5)*6.2832, r = q.y, v = ligne(sin(t*3.5), .16*(1.15 - r)); v = max(v, .6*ligne(sin(r*21. + 1.2*abs(sin(t*3.5))*3.), .22)*smoothstep(.15, .4, r)); c = mix(uK2, uK1, .30*smoothstep(.5, .0, r)+ .05*bruit(vec2(t*3., r*9.))); c = mix(c, uK3, .46*v + .55*smoothstep(.93, 1., r)); m.lustre = .72; m.trans = .35;
    m.feu = vec3(1.,.96,.92)*fenetre(reflect(-V, n))*.42; if (dos > .5) { c = mix(c, uK3, .35); m.lustre = .3; m.feu *= .2; }
  }
  else if (k < 61.5) { vec2 f = vec2(q.x*30., (q.y*.5 + .5)*13. + .5*mod(floor(q.x*30.), 2.)); float d = length(fract(f) - .5); c = mix(vC*.62, vC, smoothstep(.55, .2, d)); c = mix(c, vC*vec3(.80,.95,.45), smoothstep(.55, 1., q.x)*.5); if (uK2.r + uK2.g < .16) c *= .30; m.trans = .2; m.lustre = .15; }
  else if (k < 62.5) { float u = (q.x - .5)*6.28, st = .5 + .5*sin(u*17. + 2.*bruit(vec2(u*4., q.y*3.))); c = mix(uK1, uK2, smoothstep(.10, .62, q.y)); c = mix(c, uK3, .75*smoothstep(.80, 1.02, q.y) + .10*st*q.y); if (dos > .5) c = mix(c, uK1, .25); c = mix(c, mix(vec3(.40,.56,.20), uK1, .4), smoothstep(.30, .02, q.y)*(uK2.r + uK2.g < .3 ? .3 : .85)); m.lustre = .42; m.trans = .5; }
  else if (k < 63.5) { float v = .5 + .5*sin(q.y*30. + 3.*bruit(q*4.)); c = mix(uK2, uK3, .75*smoothstep(.35, 1., max(q.x*.95, ne)) + .10); c = mix(c, uK1, (.26*v + .30*smoothstep(.30, .0, q.x))*(1. - .6*ne)); m.lustre = .34; m.trans = .7; if (dos > .5) c = mix(c, uK2, .4)*.92; }
  else if (k < 64.5) { vec2 f = q*vec2(11., 5.) + g*7., i = floor(f); float t = step(.38, h2(i))*smoothstep(.46, .30, length(fract(f) - .5 + .25*(h2(i + 3.) - .5))); vec3 cr = vec3(1.,.95,.84); c = mix(cr, uK1*1.2 + vec3(.10,.0,.03), t*smoothstep(1., .75, q.x)*.9); c = mix(c, uK1*1.3 + vec3(.16,.0,.04), smoothstep(.72, .92, q.x + .12*ne)*.85); c = mix(c, vec3(1.,.74,.12), smoothstep(.34, .1, q.x)*.75*smoothstep(.5, .1, ne)); m.lustre = .3; }
  else if (k < 65.5) { float v = .92 + .08*sin(q.y*9.); c = mix(uK1, uK2, smoothstep(.0, .45, q.x)); c = mix(c, uK3, .85*smoothstep(.45, 1., q.x)); if (dos > .5) c = mix(c, uK3, .55); else c = mix(c, uK1, .30*(1. - q.x)); c *= v; m.trans = .6; m.lustre = .10; }
  else if (k < 66.5) { c = mix(uK1, uK2, smoothstep(.0, .35, q.x)); c = mix(c, uK3, .8*smoothstep(.35, .95, q.x)); m.trans = .7; }
  else if (k < 67.5) { c = mix(uK3, uK2, smoothstep(.06, .34, q.x + .10*sin(q.y*3.))); c = mix(c, uK3, .92*smoothstep(.62, .96, ne)*smoothstep(1.05, .55, q.x)); c *= .92 + .08*sin(q.y*18.); m.lustre = .22; m.trans = .8; }
  else if (k < 68.5) { float v = .5 + .5*sin(q.y*17. + g*3.); c = mix(uK1, uK2, .35 + .65*q.x*v); c = mix(c, uK3, .5*pow(1. - max(dot(n, V), 0.), 2.) + .25*smoothstep(.85, 1., q.x)); m.trans = .3; m.lustre = .08; }
  else if (k < 69.5) { float f = pow(abs(sin(q.x*9. + g*4. + q.y*.4)), 6.); c = mix(uK2, uK3, .30 + .45*f); c *= .94 + .06*sin(q.y*60.); m.lustre = .55; m.trans = .35; s = 1.; }
  else if (k < 70.5 || k > 71.5 && k < 72.5) {                                                                // the paper: 70 smooth, 72 kraft
    vec2 p = q*vec2(34., 12.); float f = fbm(p*vec2(1., .8)), h = 5.*abs(fbm(p*.55 + 9.) - .5); n = bosse(n, k > 71.5 ? h*1.5 : h*.7); c = uB*(.93 + .12*f); m.trans = .42; m.lustre = .05;
    if (k > 71.5) { c *= .90 + .12*sin(q.x*900.)*.4 + .10*bruit(q*vec2(420., 160.)); c = mix(c, c*.62, step(.968, h2(floor(q*vec2(900., 300.))))*.7); } else c *= .975 + .025*sin(q.x*700.)*sin(q.y*330.); c *= 1.10; m.feu = c*.07; if (dos > .5) c *= .93;
  }
  else if (k < 71.5) { float r = length(W.xz); c = mix(uA*1.25 + .035, uA*.8 + .02, smoothstep(40., 250., r)); c *= .92 + .10*fbm(W.xz*.05); m.trans = 0.; m.lustre = .32; }            // the plinth
  else if (k < 73.5) { c = mix(uK1, uK2, .25 + .75*g); c = mix(c, uK3, .45*pow(1. - max(dot(n, V), 0.), 1.5) + .25*fract(g*7.)); n = bosse(n, .9*bruit(q*vec2(9., 14.) + g*30.)); m.trans = .5; s = 1.; }
  else if (k < 74.5) { c = mix(uK1, uK2, .5 + .5*g); c = mix(c, uK3, .25*g); m.lustre = .85; m.trans = .25; m.feu = vec3(1.,.96,.88)*fenetre(reflect(-V, n))*.55; s = 1.; }
  else if (k < 75.5) { float v = feuille(q, 7.); c = mix(uK2, uK1, .30 + .55*q.x + .30*g); c = mix(c, uK3, .50*v); if (dos > .5) c = mix(c, uK3, .28); n = bosse(n, -1.2*v); m.lustre = .30; m.trans = .55; }
  else if (k > 77.5) { c = mix(uK1, uK2, smoothstep(.0, .55, q.x)); c = mix(c, uK3, .60*smoothstep(.62, 1.02, q.x + .10*q.y*q.y)); c *= .95 + .05*sin(q.y*21. + 4.*q.x + g*9.); if (dos > .5) c = mix(c, uK3, .25); m.trans = .6; m.lustre = .08; }
  else { float v = ligne(ne, .10) + .5*ligne(sin(q.x*16. + 6.*ne), .25); c = mix(uK2, uK3, .35*q.x + .3*g); c = mix(c, uK1, .45*min(v, 1.)); m.trans = .95; m.lustre = .15; }
  m.c = c*mix(1., s, .85);
}`;
const VENT = 'vec3 vent(vec3 p){ float h = clamp((p.y - 210.)/300., 0., 1.5); h *= h; p.x += 5.*h*sin(uT*.75 + p.x*.006 + p.z*.009); p.z += 4.*h*sin(uT*.62 + p.x*.009 + 2.); p.y += 1.4*h*sin(uT*.9 + p.x*.02); return p; }';
// Plus on s'enfonce entre les fleurs, moins la lumière y entre.
// Les couleurs claires gardent leur teinte en pleine lumière au lieu de virer au blanc.
const AIR = 'vec3 air(vec3 c, vec3 p){ float l = max(c.r, max(c.g, c.b)); return l < .6 ? c : c*(.6 + .46*(1. - exp((.6 - l)/.55)))/l; }';
const CREUX = 'float creux(vec3 p, vec3 n){ vec3 d = (p - vec3(0., 330., 0.))/vec3(170., 165., 150.); float r = length(d); float b = mix(.16, 1., smoothstep(.40, 1., r + .14*dot(n, normalize(d)))); b = mix(1., b, smoothstep(170., 230., p.y)); float t = p.y < 8. ? mix(.42, 1., smoothstep(20., 120., length(p.xz))) : 1.; return b*t; }';

// ---------- Le papier : une feuille roulée en cornet, haute derrière, croisée devant, serrée au lien, évasée en jupe ----------
const LIEN = 176, evase = y => { const w = Math.max(.1, (y - LIEN - 4) / 270); return 20 + 213 * (.34 * w + .62 * Math.sin(Math.min(1.15, w) * Math.PI * .5) ** 1.1); }, cornet = (dehors, decale, haut) => nappe(150, 22, (u, v) => {
  const a = (u - .5) * TAU * 1.16 + Math.PI * 1.5 + decale, x = Math.abs(u - .5) * 2, dos = Math.max(0, Math.cos(x * Math.PI * .5)) ** .6, H = 104 + haut * dos + 30 * Math.exp(-(((x - .40) / .10) ** 2)) + 8 * Math.sin(u * 23 + decale * 5), y = LIEN + 4 + H * v, w = H * v / 270, e = Math.sin(Math.min(1.15, w) * Math.PI * .5), pli = (1 - v) ** 1.6;
  let r = 20 + dehors + 232 * (.34 * w + .62 * Math.max(0, e) ** 1.1) * (1 - .12 * dos * v) + 22 * v ** 5 * (1 - dos * .5) + 5 * Math.sin(u * 61) * pli * Math.min(1, v * 9) + 7 * Math.sin(u * 17 + 2) * v * (1 - .5 * v) + (u - .5) * 14; return [Math.cos(a) * r, y, Math.sin(a) * r * .92 - 10 * v];
}), jupe = nappe(170, 14, (u, v) => { const a = u * TAU, b = v ** .8, r = 20 + 56 * b + 9 * v * Math.sin(a * 7 + 1) + 5 * v * Math.sin(a * 13), y = LIEN - 6 - (LIEN - 32 + 13 * Math.sin(a * 2 + .6) + 5 * Math.sin(a * 7)) * v; return [Math.cos(a) * r, y, Math.sin(a) * r]; });

const LONGUES = { gypsophile: 95, eucalyptus: 150, cotinus: 150, baies: 130, houx: 120, lanternes: 120, delphinium: 150, lavande: 150, ble: 150, fougere: 130, feuillard: 120, lame: 200, muguet: 120, digitale: 150, myosotis: 96, cerisier: 150, phalaenopsis: 130 }, SUSPENDUES = ['amarante', 'glycine', 'lierre'], VERTES = ['cotinus', 'feuillard', 'eucalyptus', 'fougere', 'rameau', 'lame'];
const doux = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

// ---------- Un bouquet ----------
// fleurs : [espèce, x, y, taille, rôle, réglages]. x et y : place vue de face, depuis le cœur du bouquet ; réglages : p (profondeur, 1 = à la surface), r (roulis), d (direction imposée), dos (faux : pas de jumelle derrière).
// vif : le bouquet du visiteur (js/compositeur.js), qui peut changer à tout moment ; vif.lire() en donne la liste, et chaque fleur garde son nom (id) pour glisser vers sa nouvelle place.
// tons : pour chaque palette, la couleur de chaque rôle ; papier : 'lisse', 'kraft' ou rien (tiges nues) ; ruban : rôle du ruban ; vert : rôle du feuillage de fond.
const creer = ({ fleurs: LISTE, tons, papier, haut = 215, feuillage = 'feuille', palettes, vif = null, ...fiche }) => ({
  pastille: 'c', maitresse: true, largeur: 744, hauteur: 816, repos: 5, palettes, bouquet: true, ...fiche,
  get source() { return vif ? vif.source(n => NEUVES[n] || ESPECES.ESPECES[n]) : [...new Set(LISTE.map(f => f[0]))].map(n => (NEUVES[n] || ESPECES.ESPECES[n]).toString()).join('\n\n') + '\n\nconst fleurs = ' + JSON.stringify(LISTE).replace(/\],\[/g, '],\n  [') + ';\n' + MATIERE.slice(ESPECES.MATIERE.length).trim(); },
  preparer(gl, outils) {
    const { programme, plein, VS_PLEIN, ENTETE, communs, vide, additif, BRUIT } = outils, atelier = monter(gl, outils, { matiere: MATIERE, vent: VENT, creux: CREUX, air: AIR, carte: 1024 });
    const mur = programme(VS_PLEIN, ENTETE + `uniform vec3 uLampe; void main(){ vec2 l = P - vec2(288. - 120.*uLampe.x, 270.); float r = length(l/vec2(1.05, 1.12)); vec3 c = uA*(.42 + 1.25*exp(-r*r/52000.)); c *= .86 + .24*fbm(P*.011 + 3.); c += uD*.05*exp(-r*r/30000.); o = vec4(c*smoothstep(0., 1., uT), 1.); }`);
    const modeles = {}, sculpter = n => modeles[n] ||= (() => { const f = NEUVES[n] || ESPECES.ESPECES[n], S = sculpteur(Moteur.hasard(n.length * 131 + n.charCodeAt(0))); f(S); const m = atelier.modele(S, FINES[n] || ESPECES.FINESSE[n] || [6, 4], TUBES[n] || [4, 5]); return SOLIDES[n] ? { ...m, ...atelier.solide(...SOLIDES[n]()) } : m; })();
    let poses = [], tiges = null, fixes = [], chutes = [], g0 = null, teint = {}, lampe = [0, 0];
    const socle = atelier.solide(tournage([[0, 0], [120, 0], [214, 0], [221, -2], [224, -8], [224, -120], [224, -240]], 72, 3), 71), emballages = {}; let feuilles = [], bas = null, retour = null, vu = -1, ici = 0;
    const emballer = () => { const k = papier === 'kraft' ? 72 : 70, e = !papier ? { feuilles: [], bas: null } : emballages[papier] ||= { feuilles: [cornet(5, 0, haut), cornet(-3, .55, haut * .80)].map(s => atelier.solide(s, k)), bas: atelier.solide(jupe, k) }; feuilles = e.feuilles; bas = e.bas; };
    const composer = graine => {
      let r = Moteur.hasard(graine * 13 + 5); const j = a => (r() * 2 - 1) * a, neuf = !!graine, T = sculpteur(r); const avant = new Map(vif ? poses.map(p => [p.id, p]) : []); poses = []; fixes = []; chutes = []; emballer();
      const sens = neuf && r() < .5 ? -1 : 1, C = papier ? [0, 392, 0] : [0, 338, 0];
      const tige = (c, ra, rgb) => { // toutes les tiges passent par le lien en tournant : la spirale du fleuriste, qui fait tenir le bouquet debout
        const a = Math.atan2(c[2], c[0] || .01), ra0 = 4 + 13 * Math.sqrt(r()), l = [Math.cos(a + 1.2) * ra0, LIEN, Math.sin(a + 1.2) * ra0], p = [Math.cos(a + 2.7) * (34 + 52 * r()), 1, Math.sin(a + 2.7) * (34 + 52 * r())]; T.tube(l, [l[0] + (c[0] - l[0]) * .30, l[1] + (c[1] - l[1]) * .62, l[2] + (c[2] - l[2]) * .30], c, ra * 1.15, ra, rgb, { type: 41, ne: r() * .3 }); if (!papier) T.tube(l, mele(l, p, .5), p, ra * 1.2, ra * 1.35, rgb, { type: 41, ne: .1 });
      };
      const placer = ([esp, x, y, s, role, o = {}], cote, fil) => {
        if (vif) r = Moteur.hasard(o.id * 97 + 5);
        if (neuf) { x = x * sens + j(16); y += j(13); s *= 1 + j(.06); } const long = LONGUES[esp], pend = SUSPENDUES.includes(esp), e = 1 - Math.min(.97, (x / 205) ** 2 + (y / (y > 0 ? 215 : 150)) ** 2), z = cote * Math.sqrt(e) * (papier ? 100 : 136) * (o.p ?? 1), lieu = plus(C, [x * cote, y, z]); if (papier) { const l = Math.hypot(lieu[0], lieu[2]), R = evase(lieu[1]) - 40 * s + Math.max(0, lieu[1] - 350) * .8; if (l > R) { lieu[0] *= R / l; lieu[2] *= R / l; } }
        let d = o.d ? [o.d[0] * cote * (neuf ? sens : 1), o.d[1], o.d[2] * cote] : long ? [lieu[0] * .6, 150 + y * .4, z * .5] : [lieu[0] * .62, y * .40 + 44, z * .95 + cote * 52]; d = unite(d); if (pend) d = [0, 1, 0];
        const roulis = pend ? (o.r ?? Math.atan2(-lieu[2], lieu[0])) : (o.r ?? r() * TAU) * (neuf && o.r !== undefined ? sens : 1), pos = long ? plus(lieu, fois(d, -long * s)) : lieu, q = pend ? qx(vers([0, 1, 0]), tour([0, 0, 1], roulis)) : vers(d, roulis);
        poses.push({ id: o.id, esp, o: pos, q, s, role, t: .5 + fil * .09 + r() * .3, duree: 2.1, solide: !!SOLIDES[esp] }); const bout = long || pend ? pos : moins(pos, fois(d, (esp === 'arum' ? 54 : 8) * s)); tige(bout, esp === 'arum' || esp === 'anthurium' ? 4.4 * Math.max(.7, s) : 2.7, esp === 'baies' || esp === 'houx' || esp === 'cotinus' ? BOIS : mele(VERT, TENDRE, r()));
      };
      LISTE.forEach((f, i) => placer(f, 1, i * 22 / LISTE.length)); if (!vif) LISTE.forEach((f, i) => { if (papier ? i % 2 && f[2] > -10 && !LONGUES[f[0]] && !SUSPENDUES.includes(f[0]) : f[5]?.dos !== false) placer([f[0], f[1] * .92 + j(20), f[2] * .95 + j(14), f[3], f[4], { ...f[5], r: undefined, d: f[5]?.d }], -1, i * 22 / LISTE.length); });
      // Le feuillage serré entre les fleurs, et la collerette de feuilles sous le bouquet. ampleur : 1 pour un grand bouquet, moins pour trois tiges.
      if (vif) r = Moteur.hasard(71); const ampleur = vif ? vif.ampleur : 1;
      if (feuillage) for (let i = 0; i < 46; i++) { if (ampleur < .6 && i % 2) continue; const h = 1 - 1.5 * (i + .5) / 46, q = Math.sqrt(1 - h * h), a = i * OR + graine, d = unite([q * Math.cos(a), h * .9 + .15, q * Math.sin(a)]); poses.push({ esp: 'rameau', o: plus([0, papier ? 372 : 316, 0], fois([d[0] * (papier ? 60 : 82), d[1] * 80, d[2] * (papier ? 44 : 66)], ampleur)), id: 'v' + i, q: vers(d, r() * TAU), s: (.66 + j(.10)) * (.4 + .6 * ampleur), role: feuillage, t: .2 + r() * .8, duree: 1.5 }); }
      const nb = !feuillage ? 0 : papier ? 9 : 17; for (let i = 0; i < nb; i++) { const a = papier ? (i / (nb - 1) - .5) * 2.9 + Math.PI / 2 : i / nb * TAU + j(.1), c = Math.cos(a), n = Math.sin(a), k = papier ? 60 : 62, d = unite([c, .34 + .3 * r(), n]); poses.push({ id: 'c' + i, esp: 'feuillard', o: [c * k, papier ? 318 : 236, n * k], q: qx(vers(d), tour([0, 0, 1], Math.PI)), s: (.62 + j(.10)) * (.35 + .65 * ampleur), role: feuillage, t: .3 + r() * .6, duree: 1.6 }); }
      if (!papier && !vif) for (let i = 0; i < 14; i++) { const a = r() * TAU; tige([Math.cos(a) * 60, 270, Math.sin(a) * 60], 2.6 + r() * 1.6, mele(VERT, TENDRE, r())); }
      // Une fleur déjà là glisse vers sa nouvelle place ; une nouvelle s'ouvre tout de suite.
      if (vif && retour !== null) for (const p of poses) { const a = avant.get(p.id); if (a && a.esp === p.esp) { p.t = a.t; if (retour) { p.de = lieu(a, ici); p.mue = ici; } } else p.t = retour ? ici : -9; }
      if (tiges) for (const v of [tiges.tube.t]) gl.deleteBuffer(v); tiges = atelier.modele(T, [2, 2], [10, 7]);
      for (let i = 0; i < 9; i++) { const a = r() * TAU, R = 92 + 96 * r(); fixes.push({ o: [Math.cos(a) * R, 1.5, Math.sin(a) * R], q: vers(unite([j(.25), -1, j(.25)]), r() * TAU), s: .22 + .14 * r(), t: 3 + r() * 3, f: Math.floor(r() * 99) }); }
      const vives = poses.filter(p => !VERTES.includes(p.esp) && !LONGUES[p.esp]); for (let i = 0; i < 24; i++) { const f = vives[Math.floor(r() * vives.length)]; if (f) chutes.push({ o: f.o, role: f.role, a: r() * TAU, v: .8 + .5 * r(), r: r() * 40 + 24, tard: r() * 1.4, s: .20 + .16 * r(), lente: i < 3 }); } if (!vives.length) fixes = []; for (const f of fixes) f.role = vives[f.f % vives.length].role;
    };
    const lieu = (p, t) => { const k = p.de ? doux((t - p.mue) / .7) : 1; if (k >= 1) return p; const d = p.q.reduce((n, v, i) => n + v * p.de.q[i], 0) < 0 ? -1 : 1, q = p.q.map((v, i) => p.de.q[i] * d * (1 - k) + v * k), l = Math.hypot(...q) || 1; return { o: mele(p.de.o, p.o, k), q: q.map(v => v / l), s: p.de.s + (p.s - p.de.s) * k }; };

    return (t, o) => {
      if (vif && (vu !== vif.version || t < ici - .5)) { const l = vif.lire(); ({ fleurs: LISTE, papier, feuillage, tons } = l); retour = vu < 0 || t < ici - .5 ? null : t !== ici; ici = t; vu = vif.version; g0 = 0; composer(0); teint = {}; } ici = t;
      if (!vif && g0 !== o.graine) { g0 = o.graine; composer(g0 || 0); } const u = communs(t, o, this.palettes[o.palette]), age = u.uClic[2], carte = tons[o.palette] || Object.values(tons)[0]; if (teint.p !== o.palette) { teint = { p: o.palette }; for (const p of poses) teint[p.role] = TONS[carte[p.role] || p.role] || TONS.rose; teint.ruban = TONS[carte.ruban || 'ivoire']; }
      lampe = mele(lampe, u.uSouris, t < .1 ? 1 : .08); const libre = vif ? vif.libre(t) : 1, lacet = libre * (-u.uAngle[0] * 1.1 + .16 * Math.sin(t * .22)), tang = Math.max(-.10, Math.min(.85, .13 + libre * (u.uAngle[1] * .6 + .02 * Math.sin(t * .3)))), D = 1330, vise = [0, vif?.vise || fiche.vise || (papier ? 336 : 306), 0], oeil = plus(vise, [Math.sin(lacet) * Math.cos(tang) * D, Math.sin(tang) * D, Math.cos(lacet) * Math.cos(tang) * D]);
      const az = lacet - .80 + lampe[0] * 1.15, el = .62 - lampe[1] * .42, soleil = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], pose = [];
      Object.assign(u, { uCle: mele([1.80, 1.63, 1.43], u.uD.map(v => v * 1.72), .30), uCiel: mele([.46, .47, .53], u.uA, .28), uSol: fois(plus(u.uA, [.20, .17, .16]), 1.1), uLampe: [Math.sin(.80 - lampe[0] * 1.15), 0, 0], uOuvre: 1, uHaut: papier ? haut : 0 });
      const onde = age < 9 ? age : 99, cx = (u.uClic[0] - 288) * 1.05, cy = vise[1] - 14 - (u.uClic[1] - 316) * 1.05, droite = [Math.cos(lacet), 0, -Math.sin(lacet)];
      for (const p of poses) {
        const g = Math.min(1, Math.max(0, (t - p.t) / p.duree)); if (g <= 0) continue; let ouvre = 1 + .02 * Math.sin(t * .9 + p.t * 7);
        if (onde < 9 && !VERTES.includes(p.esp)) { const x = p.o[0] * droite[0] + p.o[2] * droite[2], d = Math.hypot(x - cx, p.o[1] - cy) / 260, a = onde - d; if (a > 0) ouvre *= 1 - .62 * Math.min(1, a / .4) * Math.exp(-Math.max(0, a - .4) * 1.3); }
        const l = vif ? lieu(p, t) : p; if (vif && p.id === vif.choisie) { const a = t - vif.touchee; if (a < 0) vif.touchee = t; ouvre *= 1 + .16 * Math.sin(Math.min(1, a / .5) * Math.PI); }
        pose.push({ m: sculpter(p.esp), o: l.o, q: l.q, s: p.solide ? l.s * doux(g * 1.2) * (.55 + .45 * Math.min(1.02, ouvre)) : l.s, g: p.solide ? 1 : g, ouvre, k: teint[p.role] });
      }
      const pousse = Math.min(1, t / 1.8); pose.push({ m: tiges, g: pousse }); if (!vif?.seule) pose.push({ m: socle, muet: true }); const monte = doux(t / 1.2); if (monte > 0) for (const f of feuilles) pose.push({ m: f, o: [0, LIEN * (1 - monte), 0], s: Math.max(.01, monte) }); if (bas) pose.push({ m: bas });
      if (t > .6 && !vif?.seule) { const g = Math.min(1, (t - .6) / 1.6); pose.push({ m: sculpter('noeud'), o: [0, LIEN, papier ? 34 : 24], q: tour([1, 0, 0], .05), s: papier ? .86 : .70, g, k: teint.ruban }); pose.push({ m: lien(), g: 1, k: teint.ruban }); }
      for (const p of fixes) if (t > p.t) pose.push({ m: sculpter('petale'), o: p.o, q: p.q, s: p.s * doux((t - p.t) / .5), k: teint[p.role] });
      // Quelques pétales se détachent ; un clic en fait tomber une pluie.
      for (const c of chutes) { const n = c.lente ? ((t + c.tard * 9) % 13) - 6 : age - c.tard; if (n < 0 || n > 5 || (c.lente && t < 10)) continue; const y = Math.max(3, c.o[1] - 26 * n * n * Math.min(1, n * .4) - 34 * n * c.v), z = y > 3, k = plus(c.o, [Math.sin(n * 2 + c.a) * c.r + c.o[0] * .12 * n, 0, Math.cos(n * 1.6 + c.a) * c.r + 14 * n + c.o[2] * .12 * n]); pose.push({ m: sculpter('petale'), o: [k[0], y, k[2]], q: z ? qx(tour([0, 1, 0], n * 2.2 + c.a), tour([1, .3, 0], n * 3.1)) : vers([.1, -1, .1], c.a), s: c.s * doux((5 - n) * 2) * doux(n * 6), k: teint[c.role], muet: true, u: { uHaut: 0 } }); }
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); mur.utiliser(u); plein();
      const champ = vif?.champ || fiche.champ || (papier ? 3.4 : 3.6), vue = atelier.dessiner(pose, u, { oeil, vise, champ, ratio: 576 / 632, soleil, centre: [0, 290, 0], rayon: 390, flou: 2 }).vue; if (vif) vif.regard = { vue, champ, poses: poses.filter(p => typeof p.id === 'number') }; gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    };
    function lien() { return modeles.lien ||= atelier.solide(tournage([[21, LIEN - 9], [24, LIEN - 7], [25, LIEN], [24, LIEN + 7], [21, LIEN + 9]], 36, 3), 69); }
  },
});
return { creer, NEUVES, TONS, sculpter: n => NEUVES[n] };
})();
