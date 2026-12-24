// Les villes de l'onglet World : un jeu de construction posé sur le moteur des paysages.
// Chaque ville fournit ses couleurs, son sol et ses monuments ; façades, fenêtres, lampes et voitures sont communes.
window.VILLE = (() => {
const { paysage, fbm, bruit, borne, doux, LUMIERES } = PAYSAGE, { sculpteur, tour, tourner, qx, unite } = RELIEF, TAU = 6.28318;
// Les matières : le premier nombre d'un morceau choisit comment sa surface est dessinée.
const M = { uni: 0, facade: 1, verre: 2, toit: 3, arcades: 4, or: 5, bandes: 6, neon: 7, pierre: 8, gothique: 9 };

const maconner = r => {
  const P = [], I = [], pile = [{ o: [0, 0, 0], q: [0, 0, 0, 1], s: [1, 1, 1] }], ici = () => pile[pile.length - 1];
  const point = p => { const m = ici(), t = tourner(m.q, [p[0] * m.s[0], p[1] * m.s[1], p[2] * m.s[2]]); return [m.o[0] + t[0], m.o[1] + t[1], m.o[2] + t[2]]; }, sens = n => { const m = ici(); return unite(tourner(m.q, [n[0] / m.s[0], n[1] / m.s[1], n[2] / m.s[2]])); };
  const sommet = (p, n, mat, col, g, u) => { P.push(...point(p), ...sens(n), mat + g * .9 + .04, col * 1000 + 500 + borne(u, -499, 499)); return P.length / 8 - 1; };
  const face = (a, b, c, d, mat, col, g) => { const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = unite([f[1] * e[2] - f[2] * e[1], f[2] * e[0] - f[0] * e[2], f[0] * e[1] - f[1] * e[0]]), w = Math.hypot(...e), i = sommet(a, n, mat, col, g, -w / 2); sommet(b, n, mat, col, g, w / 2); sommet(c, n, mat, col, g, w / 2); sommet(d, n, mat, col, g, -w / 2); I.push(i, i + 1, i + 2, i, i + 2, i + 3); };
  const K = {
    P, I, r, M, face,
    dans(o, rot, s, f) { const m = ici(), q = Array.isArray(rot) ? rot : tour([0, 1, 0], rot), e = Array.isArray(s) ? s : [s, s, s]; pile.push({ o: point(o), q: qx(m.q, q), s: m.s.map((v, i) => v * e[i]) }); f(); pile.pop(); },
    // Un bloc dont le haut peut être plus petit que le bas : immeuble, pyramide, flèche, toit mansardé.
    bloc(x, y, z, w, h, d, mat = 0, col = 0, w2 = w, d2 = d, g = r(), dx = 0, dz = 0) {
      const A = [x - w / 2, y, z - d / 2], B = [x + w / 2, y, z - d / 2], C = [x + w / 2, y, z + d / 2], D = [x - w / 2, y, z + d / 2], X = x + dx, Z = z + dz, E = [X - w2 / 2, y + h, Z - d2 / 2], F = [X + w2 / 2, y + h, Z - d2 / 2], G = [X + w2 / 2, y + h, Z + d2 / 2], H = [X - w2 / 2, y + h, Z + d2 / 2];
      face(B, A, E, F, mat, col, g); face(C, B, F, G, mat, col, g); face(D, C, G, H, mat, col, g); face(A, D, H, E, mat, col, g); if (w2 > .4 && d2 > .4) face(E, H, G, F, mat === M.facade || mat === M.verre || mat === M.bandes || mat === M.gothique ? 0 : mat, col, g * .3);
    },
    // Un toit à deux pentes, faîte le long de x.
    pignon(x, y, z, w, h, d, mat = M.toit, col = 0, rentre = 0) { const g = r(), a = w / 2, b = d / 2, c = a - rentre; face([x + a, y, z - b], [x - a, y, z - b], [x - c, y + h, z], [x + c, y + h, z], mat, col, g); face([x - a, y, z + b], [x + a, y, z + b], [x + c, y + h, z], [x - c, y + h, z], mat, col, g); for (const s of [-1, 1]) face([x + s * a, y, z + s * b], [x + s * a, y, z - s * b], [x + s * c, y + h, z], [x + s * c, y + h, z], mat, col, g); },
    // Un corps rond : profil = [[rayon, hauteur], ...]. arc : [début, fin] pour n'en garder qu'une part.
    rond(x, y, z, profil, mat = 0, col = 0, { n = 28, ex = 1, ez = 1, arc = [0, TAU], lisse = true, g = r() } = {}) {
      const N = profil.map((p, i) => { const a = profil[Math.max(0, i - 1)], b = profil[Math.min(profil.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }), larg = Math.max(...profil.map(p => p[0]));
      for (let i = 0; i < profil.length - 1; i++) { const p = profil[i], q = profil[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, plat = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l], o = P.length / 8; for (let k = 0; k <= n; k++) { const t = arc[0] + (arc[1] - arc[0]) * k / n, c = Math.cos(t), s = Math.sin(t), u = ((t * larg + 499) % 998 + 998) % 998 - 499; for (const [v, m] of [[p, lisse ? N[i] : plat], [q, lisse ? N[i + 1] : plat]]) sommet([x + v[0] * c * ex, y + v[1], z + v[0] * s * ez], [m[0] * c / ex, m[1], m[0] * s / ez], mat, col, g, u); } for (let k = 0; k < n; k++) { const e = o + k * 2; I.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } }
    },
    dome(x, y, z, R, h, mat = 0, col = 0, o = {}) { const L = []; for (let i = 0; i <= 9; i++) { const a = i / 9 * Math.PI / 2; L.push([Math.max(.01, R * Math.cos(a)), h * Math.sin(a)]); } K.rond(x, y, z, L, mat, col, o); },
    colonnes(points, y, h, ray, mat = M.pierre, col = 0) { for (const [x, z] of points) K.rond(x, y, z, [[ray * 1.1, 0], [ray, h * .1], [ray * .86, h * .92], [ray * 1.25, h]], mat, col, { n: 8 }); },
    // Un îlot : quatre corps de bâtiment autour d'une cour, sous des toits à la Mansart ou à deux pentes.
    ilot(w, d, h, { mur = M.facade, col = 0, toit = 1, ep = 13, comble = 7, pente = false } = {}) { const e = Math.min(ep, w / 2.6, d / 2.6), g = r(); for (const [x, z, a, b] of [[0, d / 2 - e / 2, w, e], [0, e / 2 - d / 2, w, e], [w / 2 - e / 2, 0, e, d - 2 * e], [e / 2 - w / 2, 0, e, d - 2 * e]]) { K.bloc(x, 0, z, a, h, b, mur, col, a, b, g); if (pente) { if (a >= b) K.pignon(x, h, z, a + 1, comble, b + 1, M.toit, toit); else K.dans([x, h, z], Math.PI / 2, 1, () => K.pignon(0, 0, 0, b + 1, comble, a + 1, M.toit, toit)); } else { K.bloc(x, h, z, a + .8, comble, b + .8, M.toit, toit, a - 5, b - 5, g); for (let i = 0; i < 2; i++) K.bloc(x + (r() - .5) * (a - 5), h + comble - .5, z + (r() - .5) * (b - 5), 1.6, 4, 4, 0, col); } } },
    // Un toit asiatique : quatre pans creux dont les coins se relèvent. fin : nombre de découpes.
    toiture(x, y, z, w, d, h, { mat = M.or, col = 0, faite = .5, coin = 0, fin = 8, rangs = 5, dessous = 6 } = {}) {
      const g = r(), f = w * faite, L = Math.max(0, w >= d ? (w - d * .9) / 2 : 0) || w * .5 * faite, prof = d >= w ? Math.max(0, (d - w * .9) / 2) : 0; const pt = (cote, u, k) => { const e = 1 - k, W = w / 2 * e + (w >= d ? L : 0) * k, D = d / 2 * e + prof * k, yy = y + h * (k * .42 + k * k * .58) + coin * Math.abs(u) ** 4 * e * e; return cote === 0 ? [x + u * W, yy, z + D] : cote === 1 ? [x + W, yy, z - u * D] : cote === 2 ? [x - u * W, yy, z - D] : [x - W, yy, z + u * D]; };
      for (let c = 0; c < 4; c++) for (let i = 0; i < rangs; i++) for (let j = 0; j < fin; j++) { const a = j / fin * 2 - 1, b = (j + 1) / fin * 2 - 1, k = i / rangs, l = (i + 1) / rangs; face(pt(c, b, k), pt(c, a, k), pt(c, a, l), pt(c, b, l), mat, col, g); }
      K.bloc(x, y - .6, z, w * .90, .8, d * .90, 0, dessous); if (w >= d) K.bloc(x, y + h - .4, z, 2 * L + 1.4, h * .10 + .5, 1, mat, col); else K.bloc(x, y + h - .4, z, 1, h * .10 + .5, 2 * prof + 1.4, mat, col);
    },
    // Un pont à arches : du point A au point B, tablier à la hauteur y, n arches.
    pont([x0, z0], [x1, z1], y, larg, n, { mat = M.pierre, col = 0, fond = -14, pile = 5, creux = .86 } = {}) {
      const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0); K.dans([x0, 0, z0], a, 1, () => { const p = L / n, g = r(), b = larg / 2; K.bloc(L / 2, y, 0, L, 2.2, larg + 2, mat, col); for (let i = 0; i < n; i++) { const cx = (i + .5) * p, R = p / 2 - pile / 2, f = u => fond + (y - fond) * creux * Math.sqrt(Math.max(0, 1 - u * u)), N = 14; for (let k = 0; k < N; k++) { const u0 = Math.cos(Math.PI * (1 - k / N)), u1 = Math.cos(Math.PI * (1 - (k + 1) / N)), X0 = cx + u0 * R, X1 = cx + u1 * R, Y0 = f(u0), Y1 = f(u1); face([X0, Y0, b], [X1, Y1, b], [X1, y, b], [X0, y, b], mat, col, g); face([X1, Y1, -b], [X0, Y0, -b], [X0, y, -b], [X1, y, -b], mat, col, g); face([X0, Y0, -b], [X1, Y1, -b], [X1, Y1, b], [X0, Y0, b], mat, col, g); } } for (let i = 0; i <= n; i++) K.bloc(i * p, fond, 0, pile, y - fond, larg + 3, mat, col); });
    },
    // Un quartier : des parcelles entre des rues. ok(x, z) dit si l'on peut bâtir, faire(x, z, w, d) bâtit.
    quartier({ pas: [a, b], rue = 12, rayon = 900, angle = 0, ok = () => true, faire }) { const c = Math.cos(angle), s = Math.sin(angle), n = Math.ceil(rayon / Math.min(a, b)); for (let i = -n; i <= n; i++) for (let k = -n; k <= n; k++) { const x = (i + .5) * a, z = (k + .5) * b, X = c * x + s * z, Z = -s * x + c * z; if (Math.hypot(X, Z) > rayon || !ok(X, Z)) continue; K.dans([X, 0, Z], angle, 1, () => faire(X, Z, a - rue, b - rue, K)); } },
  };
  return K;
};

const MATIERE = (couleurs, sol, plus) => `uniform float uLampes;
vec3 teinte(float i){ ${couleurs.map((c, i) => `if (i < ${i}.5) return vec3(${c.map(v => v.toFixed(3)).join(',')});`).join(' ')} return vec3(.5); }
const vec3 LAMPE = vec3(1.55, .92, .42);
// Les rues d'un quartier quadrillé : 1 au milieu de la chaussée.
float rues(vec2 p, vec2 pas, float large, float angle){ float c = cos(angle), s = sin(angle); p = vec2(c*p.x - s*p.y, s*p.x + c*p.y); vec2 d = abs(fract(p/pas + .5) - .5)*pas; return smoothstep(large*.5, large*.28, min(d.x, d.y)); }
void eclairer(inout Matiere m, float rue, vec3 p){ m.feu += LAMPE*rue*uLampes*(.10 + .34*smoothstep(.35, .9, bruit(p.xz*.09)))*(.6 + .4*bruit(p.xz*.4)); }
${sol}
void bati(vec2 q, inout vec3 n, vec3 V, inout Matiere m){
  float t = floor(q.x), g = fract(q.x), col = floor(q.y/1000.), u = q.y - col*1000., y = W.y, mur = step(abs(n.y), .6), loin = smoothstep(2600., 900., length(uOeil - W)); vec3 c = teinte(col)*(.84 + .32*g); m.c = c*(.92 + .16*bruit(vec2(u*.3, y*.3))); float bas = exp(-max(y, 0.)*.05);
  if (t < .5) { }
  else if (t < 1.5 || (t > 5.5 && t < 6.5) || (t > 8.5 && t < 9.5)) {                                 // fenêtres percées dans la pierre
    vec2 k = t < 1.5 ? vec2(4.6, 4.8) : t < 7. ? vec2(5.2, 4.4) : vec2(4.2, 9.), a = vec2(u, y)/k, i = floor(a), f = fract(a); float h = h2(i + floor(g*97.)), w = t < 7. && t > 2. ? step(.18, f.x)*step(.28, f.y) : step(.26, f.x)*step(f.x, .74)*step(.20, f.y)*step(f.y, t > 7. ? .86 : .78); w *= mur;
    m.c *= 1. - .20*mur*step(f.y, .10); m.c = mix(m.c, mix(vec3(.05,.07,.10), uCiel*.5, .35), w*(.75*loin + .15)); m.lustre = .5*w; float al = step(1. - .50*uLampes, h); m.feu += mix(vec3(1.5,.86,.36), vec3(1.25,1.05,.72), h2(i.yx + 3.))*w*al*uLampes*(.55 + .6*h2(i + 7.)); if (t > 8.5) m.feu += c*LAMPE*uLampes*.42*(1. - w)*(.45 + .75*exp(-y*.018));
  } else if (t < 2.5) {                                                                                // mur de verre
    vec2 a = vec2(u/3.6, y/4.2), i = floor(a), f = fract(a); float jo = step(.12, f.x)*step(.16, f.y)*mur, h = h2(i + floor(g*131.)), et = h2(vec2(i.y, floor(g*57.))); vec3 re = reflect(-V, n); m.c = mix(c*.55, mix(c*.30, uCiel*.9, .30 + .35*max(re.y, 0.)), jo); m.lustre = .75*jo; float al = step(1. - uLampes*(.20 + .5*et), h); m.feu += mix(vec3(1.35,.95,.50), vec3(.70,.95,1.25), step(.72, g))*jo*al*uLampes*(.35 + .7*h2(i + 5.));
  } else if (t < 3.5) { m.c *= .80 + .28*smoothstep(.25, .6, abs(fract(u*.42) - .5)*2.); m.c *= .92 + .16*bruit(vec2(u*.8, y*2.)); }
  else if (t < 4.5) {                                                                                  // arcades : une arche creusée, éclairée de l'intérieur la nuit
    vec2 k = vec2(9., 13.), f = fract(vec2(u, y)/k), e = vec2((f.x - .5)*k.x, f.y*k.y); float ar = (step(abs(e.x), 2.9)*step(e.y, 7.) + step(7., e.y)*step(length(e - vec2(0., 7.)), 2.9))*step(.8, e.y)*mur; m.c *= 1. - .22*step(.93, f.y)*mur; m.c = mix(m.c, c*.10, min(ar, 1.)); m.feu += LAMPE*min(ar, 1.)*uLampes*(.55 + .5*exp(-e.y*.25)); m.feu += c*LAMPE*uLampes*.36*(1. - min(ar, 1.));
  } else if (t < 5.5) { m.c = c; m.lustre = .95; m.feu += c*LAMPE*uLampes*.34; }
  else if (t < 7.5) { m.feu += c*(.25 + 1.25*uLampes)*(.8 + .2*sin(uT*2. + g*40.)); }
  else m.feu += c*LAMPE*uLampes*(.22 + .50*exp(-y*.012));                                             // monument éclairé d'en bas
  if (t < 7.) m.feu += c*LAMPE*uLampes*.30*bas;
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  ${plus || ''}
  if (k > 19.5 && k < 20.5) { bati(q, n, V, m); return; }
  m.c = vC; if (k < .5) { m.trans = .3; m.c *= .8 + .4*q.x; } else if (k < 1.5) { n = normalize(n + grenu(W*.9)*1.1); m.c *= .62 + .75*g*bruit(W*.5); m.trans = .25; m.feu += m.c*LAMPE*uLampes*.40*exp(-W.y*.05); } else if (k > 8.5 && k < 9.5) m.feu = vC*(.5 + 1.6*uLampes); else if (k > 11.5 && k < 12.5) { m.lustre = .3; m.feu += vC*LAMPE*uLampes*1.5; } else if (k > 12.5 && k < 13.5) m.feu = vC*(.15 + 1.2*uLampes)*(.7 + .3*sin(uT*3. + g*30.));
}`;

// Des voitures : deux filets de lumière dans chaque rue. lignes : [[x0, z0, x1, z1], ...]
const trafic = (lignes, y = 3, n = 260, taille = 1.9) => ({ n, lumiere: 1, glsl: `uniform float uLampes; vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float k = floor(h1(i + 5.)*${lignes.length}.); vec4 l = vec4(0.); ${lignes.map((l, i) => `if (k > ${i}.-.5 && k < ${i}.5) l = vec4(${l.map(v => v.toFixed(1)).join(',')});`).join(' ')} float s = h1(i + 1.) > .5 ? 1. : -1., L = length(l.zw - l.xy), u = fract(h1(i + 2.) + s*uT*(9. + 7.*h1(i + 3.))/L); vec2 d = (l.zw - l.xy)/L, p = mix(l.xy, l.zw, u) + vec2(-d.y, d.x)*s*2.6; c = vec4(s > 0. ? vec3(1.,.90,.70) : vec3(1.,.16,.08), (.12 + .80*uLampes)*smoothstep(0., .04, u)*smoothstep(1., .96, u)); return vec4(p.x, ${y.toFixed(1)}, p.y, ${taille.toFixed(1)}); }` });
const mouettes = (n, R, y) => ({ n, net: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float a = uT*(.10 + .08*h1(i)) + i*2.4, R = ${R.toFixed(1)}*(.35 + .65*h1(i + 2.)); c = vec4(uClair, 1.); e = vec2(1., .16 + .3*abs(sin(uT*(2. + 2.*h1(i)) + i))); return vec4(cos(a)*R, ${y.toFixed(1)}*(.7 + .6*h1(i + 3.)) + 6.*sin(uT*.6 + i), sin(a)*R, 2.4); }` });
// Un arbre de rue, un pin parasol, un cyprès, un palmier.
const ARBRES = {
  rond(S, h, c = [.16, .34, .12]) { S.tube([0, 0, 0], null, [0, h * .5, 0], h * .05, h * .035, [.22, .15, .10], { type: 3 }); for (const [x, y, z, k] of [[0, .62, 0, .34], [.18, .5, .1, .24], [-.16, .54, -.12, .25]]) S.grain([x * h, y * h - .1 * h, z * h], [x * h, y * h + .1 * h, z * h], k * h, k * h * .9, c, { type: 1 }); },
  parasol(S, h, c = [.13, .27, .12]) { S.tube([0, 0, 0], [h * .03, h * .4, 0], [0, h * .82, 0], h * .035, h * .022, [.34, .22, .15], { type: 3 }); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; S.grain([Math.cos(a) * h * .2, h * .82, Math.sin(a) * h * .2], [Math.cos(a) * h * .2, h * .92, Math.sin(a) * h * .2], h * .22, h * .16, c, { type: 1 }); } },
  cypres(S, h, c = [.09, .20, .11]) { S.grain([0, h * .1, 0], [0, h * .9, 0], h * .10, h * .05, c, { type: 1 }); },
  palmier(S, h, c = [.20, .36, .14]) { S.tube([0, 0, 0], [h * .05, h * .5, 0], [h * .1, h, 0], h * .035, h * .025, [.36, .27, .18], { type: 3 }); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, x = h * .1; S.tube([x, h, 0], [x + Math.cos(a) * h * .22, h * 1.12, Math.sin(a) * h * .22], [x + Math.cos(a) * h * .40, h * .86, Math.sin(a) * h * .40], h * .035, h * .008, c, { type: 1 }); } },
};

// Une tour en treillis : large(y) donne sa demi-largeur, ys les étages, teinte(y) la couleur de la peinture.
const treillis = (S, large, ys, teinte, ray = .7, vide = 0) => { const T = (A, B, r, y) => S.tube(A, null, B, r, r, teinte(y), { type: 12 }), coins = y => { const e = large(y); return [[e, y, e], [-e, y, e], [-e, y, -e], [e, y, -e]]; }; for (let i = 0; i < ys.length - 1; i++) { const A = coins(ys[i]), B = coins(ys[i + 1]), y = (ys[i] + ys[i + 1]) / 2; for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; T(A[k], B[k], ray * 1.6, y); if (y < vide) continue; T(A[k], B[n], ray * .6, y); T(A[n], B[k], ray * .6, y); T(B[k], B[n], ray * .8, y); } } };

const LAMPES = { jour: 0, aube: .40, soir: .72, nuit: 1 };
// L'eau des villes garde mieux les reflets que celle des grands espaces : on y voit les lumières des quais.
const REFLET = `void enPlus(inout vec3 c, inout vec3 n, vec3 p, vec2 q){ vec2 s = (gl_FragCoord.xy - uZone.xy)/uZone.zw + n.xz*vec2(.05, .16); c = mix(c, texture(uReflet, clamp(s, .002, .998)).rgb, .42); }`;
const creer = d => paysage({
  repos: 5, champ: 2.4, voile: .00020, ombre: { rayon: 560 }, ...d, ...(d.eau ? { eau: { plus: REFLET, ...d.eau } } : {}), ville: true,
  matiere: MATIERE(d.couleurs, d.terre, d.choses), reglages: (t, u, p) => ({ uLampes: LAMPES[p], ...(d.reglages?.(t, u, p) || {}) }),
  peupler(o) { const { atelier, m, graine } = o; if (m.quoi !== graine || !m.bati) { m.quoi = graine; const r = Moteur.hasard(graine * 31 + 11), K = maconner(r), S = sculpteur(r); d.batir(K, S, r, o); m.bati = atelier.solide(K, 20); m.vert = atelier.modele(S, [2, 1], d.finesse || [4, 6]); if (d.mobiles) d.mobiles(o, r); } return [{ m: m.bati }, { m: m.vert }]; },
});
return { creer, maconner, treillis, trafic, mouettes, ARBRES, M, TAU, fbm, bruit, borne, doux, tour, qx };
})();
