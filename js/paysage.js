// Les paysages : un relief à perte de vue dont on fait le tour, avec son ciel, ses nuages, son eau et ses ombres.
// Chaque paysage fournit sa forme (hauteur en tout point), ses matières et ce qui l'habite ; tout le reste est commun.
window.PAYSAGE = (() => {
const { plus, moins, fois, unite, croix, tour, sculpteur, monter } = RELIEF, { pal } = FLORE, TAU = Math.PI * 2;
const borne = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), doux = (a, b, x) => { x = borne((x - a) / (b - a)); return x * x * (3 - 2 * x); };

// ---------- Le hasard qui fait les reliefs ----------
const table = (() => { const r = Moteur.hasard(77), t = new Float32Array(65536); for (let i = 0; i < 65536; i++) t[i] = r(); return t; })();
const bruit = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const a = i & 255, b = (i + 1) & 255, c = (j & 255) << 8, d = ((j + 1) & 255) << 8, p = table[a + c], q = table[b + c], r = table[a + d], s = table[b + d]; return p + (q - p) * f + (r - p) * g + (p - q - r + s) * f * g; };
const fbm = (x, y, n = 5) => { let s = 0, a = .5; for (let i = 0; i < n; i++) { s += a * bruit(x, y); [x, y] = [x * 1.6 + y * 1.2 + 3.1, y * 1.6 - x * 1.2 + 7.7]; a *= .5; } return s; };
// Des crêtes vives, pour la roche.
const cretes = (x, y, n = 5) => { let s = 0, a = .5, p = 1; for (let i = 0; i < n; i++) { const v = 1 - Math.abs(bruit(x, y) * 2 - 1); s += a * v * v * p; p = v; [x, y] = [x * 1.6 + y * 1.2 + 3.1, y * 1.6 - x * 1.2 + 7.7]; a *= .5; } return s; };

// ---------- Le vrai relief : lit js/reliefs.js et rend la hauteur en tout point ----------
const lire = ({ n, h, cote }, pas) => {
  const k = 89, sg = c => { let v = c - 35; if (c > 36) v--; if (c > 92) v--; if (c > 96) v--; return v; }, q = new Int32Array((n + 1) * (n + 1)), H = new Float32Array(n * n); let i = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let v = sg(h.charCodeAt(i++)); if (v >= k - 12) v = (v - k + 12) * k + sg(h.charCodeAt(i++)) + k - 12; const e = v & 1 ? -(v + 1) / 2 : v / 2, o = (y + 1) * (n + 1) + x + 1; q[o] = e + q[o - 1] + q[o - n - 1] - q[o - n - 2]; H[y * n + x] = q[o] * pas; }
  const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), en = (x, y) => H[borne(y, 0, n - 1) * n + borne(x, 0, n - 1)];
  return (x, z) => { x = (x / cote + .5) * (n - 1); z = (z / cote + .5) * (n - 1); const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, L = k => cr(en(i - 1, k), en(i, k), en(i + 1, k), en(i + 2, k), f); return cr(L(j - 1), L(j), L(j + 1), L(j + 2), g); };
};
// echelle : unités par mètre ; hausse : relief accentué ; base : altitude ramenée à zéro. Rend altitude(x, z) en mètres.
const vrai = (id, echelle) => { let R, A, B, d; return (x, z) => { if (!R) { R = RELIEFS[id]; A = lire(R.pres, R.pas); B = lire(R.loin, R.loin.pas); d = R.pres.cote / 2; } x /= echelle; z /= echelle; const m = Math.max(Math.abs(x), Math.abs(z)), k = doux(d * .98, d * .80, m); return k >= 1 ? A(x, z) : k <= 0 ? B(x, z) : A(x, z) * k + B(x, z) * (1 - k); }; };

// ---------- La maille : fine au milieu, large au loin. masque(x, z, y, pente) est gardé dans la seconde coordonnée, le creux dans la première ----------
const maille = (h, { fin = 1100, loin = 6000, n = 110, m = 30, centre = [0, 0], masque = () => 0 }) => {
  const p = fin / n, L = []; for (let i = -n - m; i <= n + m; i++) { const a = Math.abs(i), e = a - n; L.push(Math.sign(i) * (e <= 0 ? a * p : fin + p * e + (loin - fin - p * m) * (e / m) ** 2.6)); }
  const N = L.length, Y = new Float32Array(N * N), P = new Float32Array(N * N * 8), I = new Uint32Array((N - 1) * (N - 1) * 6), en = (i, k) => Y[borne(i, 0, N - 1) * N + borne(k, 0, N - 1)], X = i => L[borne(i, 0, N - 1)];
  for (let i = 0; i < N; i++) for (let k = 0; k < N; k++) Y[i * N + k] = h(L[i] + centre[0], L[k] + centre[1]);
  let o = 0; for (let i = 0; i < N; i++) for (let k = 0; k < N; k++) {
    const y = Y[i * N + k], gx = (en(i + 1, k) - en(i - 1, k)) / (X(i + 1) - X(i - 1)), gz = (en(i, k + 1) - en(i, k - 1)) / (X(k + 1) - X(k - 1)), l = 1 / Math.hypot(gx, 1, gz); let c = 0;
    for (const r of [2, 5, 11]) { let s = 0; for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r], [r * .7 | 0, r * .7 | 0], [-r * .7 | 0, r * .7 | 0], [r * .7 | 0, -r * .7 | 0], [-r * .7 | 0, -r * .7 | 0]]) s += borne((en(i + a, k + b) - y) / (Math.hypot(X(i + a) - X(i), X(k + b) - X(k)) + 1), -.6, 1.4); c += s / 8; }
    P.set([L[i] + centre[0], y, L[k] + centre[1], -gx * l, l, -gz * l, borne(1 - c * .55, .25, 1.12), masque(L[i] + centre[0], L[k] + centre[1], y, 1 - l)], o); o += 8;
  }
  o = 0; for (let i = 0; i < N - 1; i++) for (let k = 0; k < N - 1; k++) { const q = i * N + k; I.set([q, q + 1, q + N, q + 1, q + N + 1, q + N], o); o += 6; }
  return { P, I };
};

// ---------- Les lumières du jour. az : direction du soleil par rapport à la première vue, el : sa hauteur ----------
const LUMIERES = {
  aube: { nom: 'Sunrise', teinte: [1, .72, .58], az: 2.1, el: .16, zen: [.13, .25, .56], hor: [1, .64, .44], brume: [.74, .60, .70], cle: [1.95, 1.10, .70], ciel: [.34, .40, .64], sol: [.30, .24, .24], clair: [1, .78, .66], sombre: [.46, .42, .60], nuages: .5, disque: [1, .86, .62] },
  jour: { nom: 'Daylight', teinte: [.62, .84, 1], az: .9, el: .72, zen: [.09, .27, .62], hor: [.60, .79, .95], brume: [.64, .79, .93], cle: [1.36, 1.26, 1.08], ciel: [.28, .40, .62], sol: [.30, .30, .26], clair: [1, 1, 1], sombre: [.66, .74, .86], nuages: .5, disque: [1, .97, .86] },
  soir: { nom: 'Sunset', teinte: [1, .54, .26], az: -2.3, el: .13, zen: [.16, .17, .42], hor: [1, .50, .24], brume: [.80, .46, .38], cle: [1.95, .90, .42], ciel: [.36, .32, .54], sol: [.32, .20, .16], clair: [1, .60, .40], sombre: [.42, .28, .44], nuages: .62, disque: [1, .74, .36] },
  nuit: { nom: 'Moonlight', teinte: [.60, .76, 1], az: -.8, el: .55, zen: [.012, .025, .085], hor: [.07, .13, .28], brume: [.055, .10, .21], cle: [.50, .66, 1], ciel: [.10, .16, .32], sol: [.05, .07, .12], clair: [.36, .46, .68], sombre: [.05, .08, .17], nuages: .35, disque: [.94, .97, 1], etoiles: 1 },
};

// ---------- Le ciel, partagé par le fond et par les reflets ----------
const VOUTE = `uniform vec3 uZen, uHor, uBrume, uAstre, uDisque, uClair, uSombre; uniform float uNuages, uEtoiles;
vec3 voute(vec3 d){
  float y = max(d.y, 0.), l = max(dot(d, uAstre), 0.); vec3 c = mix(uHor, uZen, 1. - exp(-y*5.5)); c = mix(c, uBrume, exp(-y*26.)*.7); c += uDisque*(.30*pow(l, 9.) + .45*pow(l, 90.))*(1. - .72*uEtoiles)*(1. - .45*y);
  if (uEtoiles > .5) { vec3 g = d*150.; float e = h3(floor(g)); c += vec3(.85,.92,1.)*step(.975, e)*smoothstep(.32, 0., length(fract(g) - .5))*(e - .972)*42.*(.7 + .3*sin(uT*(1. + e*3.) + e*900.))*smoothstep(.0, .22, y); float v = dot(d, normalize(vec3(.55,.42,-.72))), b = exp(-v*v*26.); c += b*(.05 + .30*pow(fbm(d*5.), 2.))*vec3(.62,.66,1.)*smoothstep(.02, .35, y)*(.35 + .9*fbm(d*17.)); }
  float r = acos(min(l, 1.)); c = mix(c, uEtoiles > .5 ? uDisque*(.62 + .5*fbm(d*46.)) : uDisque*1.25, smoothstep(.034, .031, r));
  if (uNuages > .01 && y > .004) { vec2 q = d.xz/(y + .16)*1.15 + uT*vec2(.006, .002); float n = fbm(q + .5*fbm(q*1.7)), s = 1. - uNuages, m = smoothstep(s, s + .24, n)*smoothstep(.0, .12, y), o = fbm(q + uAstre.xz*.16); vec3 nu = mix(uSombre, uClair, clamp(.62 + (n - o)*2.6 + .5*pow(l, 4.) - (n - s)*.9, 0., 1.15)); c = mix(c, nu + uDisque*pow(l, 24.)*.35*(1. - uEtoiles), m*.92); }
  return c;
}`;
const BRUME = `uniform float uVoile, uBas; vec3 brume(vec3 c, vec3 p, vec3 oeil){ vec3 e = p - oeil; float d = length(e), f = 1. - exp(-pow(d*uVoile, 1.45)); f = clamp(f*(1.05 - .45*smoothstep(uBas, uBas + 520., p.y)), 0., 1.); vec3 b = mix(uBrume, uHor, .25) + uDisque*(1. - .75*uEtoiles)*.32*pow(max(dot(e/d, uAstre), 0.), 7.); return mix(c, b, f); }`;
// Des outils pour les matières : une surface grenue, des couches, une fourrure d'arbres.
const OUTILS = `uniform float uMir, uNiv, uClicAge, uNeige; uniform vec2 uClicXY;
vec3 grenu(vec3 p){ return vec3(bruit(p), bruit(p + 17.3), bruit(p + 41.7)) - .5; }
float proche(vec3 p, float d){ return smoothstep(d*1.6, d*.5, length(uOeil - p)); }
`;

const VS_NAPPE = `#version 300 es
precision highp float; layout(location=0) in vec3 a; layout(location=1) in vec3 n; layout(location=2) in vec2 c; uniform mat4 uVue; uniform float uT; out vec3 W, N; out vec2 q;
HOULE
void main(){ vec3 p = a, m = n; q = c; houle(p, m); W = p; N = m; gl_Position = uVue*vec4(p, 1.); }`;
const PLATE = 'void houle(inout vec3 p, inout vec3 n){}';
const FS_NUEE = b => `#version 300 es
precision highp float; precision highp int; in vec3 W, N; in vec2 q; out vec4 o; uniform float uT, uDense, uGrain2; uniform vec3 uOeil;
${b}
${VOUTE}
${BRUME}
void main(){ vec2 s = W.xz*uGrain2 + uT*vec2(.010, .004); float f = fbm(s + .6*fbm(s*2.1 - uT*.006)), a = smoothstep(uDense, uDense + .17, f)*smoothstep(4., 90., q.x)*q.y; if (a < .01) discard; float g = fbm(s + uAstre.xz*.12); vec3 n = normalize(N + vec3(g - f, 0., g - f)*1.4); float l = clamp(dot(n, uAstre)*.6 + .42 + (f - g)*1.8, 0., 1.1);
  vec3 V = normalize(uOeil - W); a *= smoothstep(.0, .22, abs(dot(V, normalize(N)))); o = vec4(brume(mix(uSombre, uClair, l), W, uOeil), a*.94); }`;
const FS_EAU = (b, plus, houle) => `#version 300 es
precision highp float; precision highp int; in vec3 W, N; in vec2 q; out vec4 o; uniform float uT, uRide, uTrouble, uClicAge, uMiroir; uniform vec3 uOeil, uPeu, uFond, uCle; uniform vec4 uZone; uniform sampler2D uReflet; uniform vec2 uClicXY;
${b}
${VOUTE}
${BRUME}
float onde(vec2 p){ return bruit(vec3(p*.055, uT*.34)) + .55*bruit(vec3(p.yx*.13 + 9., uT*.6)) + .28*bruit(vec3(p*.31 + 3., uT)); }
${plus || 'void enPlus(inout vec3 c, inout vec3 n, vec3 p, vec2 q){}'}
void main(){
  if (q.x < -40.) discard; vec3 V = uOeil - W; float d = length(V); V /= d; float k = exp(-d*.00045), h = onde(W.xz), e = 1.6; vec3 n = normalize(normalize(N) + vec3(h - onde(W.xz + vec2(e, 0.)), 0., h - onde(W.xz + vec2(0., e)))*uRide*k*vec3(1.,0.,1.)); if (dot(n, V) < .02) n = normalize(n + V*(.03 - dot(n, V)));
  float fr = .025 + .975*pow(1. - max(dot(n, V), 0.), 5.); vec3 r = reflect(-V, n); r.y = abs(r.y); vec3 ciel = voute(r);
  ${houle ? '' : 'vec2 s = (gl_FragCoord.xy - uZone.xy)/uZone.zw + n.xz*vec2(.10, .20)*(.35 + 240./(d + 240.)); ciel = texture(uReflet, clamp(s, .002, .998)).rgb;'}
  vec3 fond = mix(uPeu, uFond, 1. - exp(-max(q.x, 0.)*uTrouble)), c = mix(fond*(.35 + .75*uCle*max(uAstre.y, .18)), ciel, fr);
  c += uCle*pow(max(dot(n, normalize(uAstre + V)), 0.), 420.)*2.2*step(.0, uAstre.y);
  enPlus(c, n, W, q); o = vec4(brume(c, W, uOeil), 1.);
}`;
const VS_GRAIN = (b, g) => `#version 300 es
precision highp float; precision highp int; uniform float uT, uClicAge, uGraine; uniform vec2 uClicXY; uniform mat4 uVue; uniform vec3 uOeil, uCle, uClair, uSombre, uAstre; uniform float uEtoiles; out vec2 q; out vec4 vC;
${b}
${g}
void main(){ float i = float(gl_InstanceID); vec4 c = vec4(1.); vec2 e = vec2(1.); vec3 file = vec3(0.); vec4 p = grain(i, c, e, file); vec4 s = uVue*vec4(p.xyz, 1.); vec2 a = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; q = a; c.a *= smoothstep(45., 130., s.w); vC = c;
  if (dot(file, file) > .0) { vec4 s2 = uVue*vec4(p.xyz + file, 1.); vec2 t = s2.xy/s2.w - s.xy/s.w; t = length(t) > 1e-5 ? normalize(t*vec2(.9114, 1.)) : vec2(0., 1.); vec4 m = a.y > 0. ? s2 : s; m.xy += (vec2(-t.y, t.x)*a.x + t*a.y)*p.w*vec2(CHAMP/.9114, CHAMP); gl_Position = c.a < .004 ? vec4(9.) : m; }
  else { s.xy += a*e*p.w*vec2(CHAMP/.9114, CHAMP); gl_Position = c.a < .004 ? vec4(9.) : s; } }`;
const FS_GRAIN = `#version 300 es
precision highp float; in vec2 q; in vec4 vC; out vec4 o; uniform float uNet; void main(){ float d = length(q), a = uNet > .5 ? smoothstep(1., .72, d) : (1. - d)*(1. - d)*step(d, 1.)*1.4; if (a < .004) discard; o = vec4(vC.rgb, vC.a*min(a, 1.)); }`;

// ---------- Un paysage complet ----------
// sol(x, z) ; mailles ; matiere (GLSL : terre() et choses()) ; eau : { y, ... } ; nuees : nappes de nuages ; grains : particules ; peupler(atelier, r, S) : modèles et poses ; vue : caméra.
const paysage = d => {
  const lum = Object.fromEntries(['aube', 'jour', 'soir', 'nuit'].map(k => [k, { ...LUMIERES[k], ...(d.commun || {}), ...(d.lumieres?.[k] || {}) }])), ordre = d.ordre || ['jour', 'aube', 'soir', 'nuit'], CH = d.champ || 2.5;
  CREATIONS.push({
    ville: d.ville, maitresse: d.maitresse, largeur: 744, hauteur: 816, repos: d.repos || 5, pastille: 'd', id: d.id, nom: d.nom, envie: d.envie, autre: d.autre, teinte: d.teinte, astuce: d.astuce,
    palettes: Object.fromEntries(ordre.map(k => [k, pal(lum[k].nom, lum[k].zen, lum[k].brume, lum[k].clair, lum[k].teinte)])),
    source: [d.sol && '// The shape of the land\nconst sol = ' + d.sol.toString(), '// The materials\n' + d.matiere.trim(), d.grains && '// The particles\n' + [d.grains].flat().map(g => g.glsl.trim()).join('\n\n')].filter(Boolean).join('\n\n'),
    preparer(gl, outils) {
      const { programme, plein, VS_PLEIN, ENTETE, communs, vide, BRUIT } = outils, E = d.eau, houle = E?.houle;
      const MAT = `${OUTILS}${d.matiere}
void matiere(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){ if (uMir > .5 && W.y < uNiv) discard; if (k > 9.5 && k < 10.5) { if (dos > .5) n = -n; terre(q, W, n, V, m); m.c *= mix(1., q.x, .85); } else choses(k, q, g, dos, n, V, m); }`;
      const atelier = monter(gl, outils, { matiere: MAT, vent: d.vent, plie: d.plie, air: `${VOUTE.split('\n')[0]}\n${BRUME}\nvec3 air(vec3 c, vec3 p){ return brume(c, p, uOeil); }`, carte: d.carte || 2048 });
      const ciel = programme(VS_PLEIN, ENTETE + `uniform vec3 uDroite, uHaut, uAvant; uniform float uMir;\n${VOUTE}\nvoid main(){ vec2 e = uv*2. - 1.; vec3 d = normalize(uAvant*${CH.toFixed(3)} + uDroite*e.x*.9114 + uHaut*e.y); if (uMir > .5) d.y = -d.y; o = vec4(voute(d), 1.); }`);
      const nuee = d.nuees ? programme(VS_NAPPE.replace('HOULE', PLATE), FS_NUEE(BRUIT)) : null, eau = E ? programme(VS_NAPPE.replace('HOULE', houle || PLATE), FS_EAU(BRUIT, E.plus, !!houle)) : null;
      const poudre = (Array.isArray(d.grains) ? d.grains : d.grains ? [d.grains] : []).map(g => ({ ...g, p: programme(VS_GRAIN(BRUIT, g.glsl).replaceAll('CHAMP', CH.toFixed(3)), FS_GRAIN) }));
      const V = { D: 1500, vise: [0, 200, 0], tang: .24, lacet: 0, bas: 60, ...d.vue }, SOL = d.sol || (() => 0); let m = null, garde = null, g0 = null, vies = [], miroir = null;
      // De chaque côté, la caméra monte assez pour ne jamais passer derrière une autre montagne.
      const batir = () => {
        m = { sol: d.sol ? atelier.solide(maille(d.sol, { ...d.maille, masque: d.masque }), 10) : null, nuees: (d.nuees || []).map(c => { const h = (x, z) => c.y + (c.bosse ?? 60) * (fbm(x * .0032 + 5, z * .0032, 4) - .5) * 2; return { ...c, m: atelier.solide(maille(h, { fin: 1300, loin: c.loin || 5600, n: 46, m: 22, masque: () => 1 }), 0) }; }) };
        if (E) m.eau = atelier.solide(maille(() => E.y, { fin: 1100, loin: 7000, n: 60, m: 24, ...E.maille }), 0);
        garde = new Float32Array(97); if (d.sol && !V.libre) { for (let i = 0; i < 96; i++) { const a = i / 96 * TAU; let t = V.mini ?? .02; for (let r = V.D * .3; r <= V.D * 1.04; r += V.D * .035) t = Math.max(t, Math.atan2(SOL(V.vise[0] + Math.sin(a) * r, V.vise[2] + Math.cos(a) * r) + V.bas * r / V.D - V.vise[1], r)); garde[i] = t; } for (let k = 0; k < 5; k++) { const c = garde.slice(); for (let i = 0; i < 96; i++) garde[i] = Math.max(k < 2 ? c[i] : -9, (c[(i + 95) % 96] + 2 * c[i] + c[(i + 1) % 96]) / 4); } garde[96] = garde[0]; }
      };
      // La profondeur de l'eau et l'écart entre nuages et sol sont écrits une fois dans la maille.
      const nappe = (h, o) => { const M = maille(h, o); for (let i = 0; i < M.P.length; i += 8) { const x = M.P[i], z = M.P[i + 2], r = Math.hypot(x, z); M.P[i + 6] = o.ecart ? o.ecart(x, z) : M.P[i + 1] - SOL(x, z); M.P[i + 7] = o.bord ? doux(o.bord, o.bord * .55, r) : 1; } return atelier.solide(M, 0); };
      const doublure = (w, h) => { if (miroir?.w === w && miroir.h === h) return; const avant = gl.getParameter(gl.FRAMEBUFFER_BINDING); if (miroir) { gl.deleteTexture(miroir.tex); gl.deleteFramebuffer(miroir.fb); gl.deleteRenderbuffer(miroir.r); } gl.activeTexture(gl.TEXTURE0); miroir = outils.cible(w, h, true); gl.bindFramebuffer(gl.FRAMEBUFFER, avant); };
      return (t, o) => {
        if (!m) { batir(); m.nuees.forEach((c, i) => { const s = d.nuees[i]; m.nuees[i].m = nappe((x, z) => s.y + (s.bosse ?? 60) * (fbm(x * .0032 + 5 + i * 9, z * .0032, 4) - .5) * 2, { fin: 1300, loin: s.loin || 5600, n: 50, m: 22, bord: s.loin || 5600 }); }); if (E) m.eau = nappe(() => E.y, { fin: 1100, loin: 7500, n: 70, m: 26, ...E.maille, ecart: E.ecart }); }
        if (g0 !== o.graine) { g0 = o.graine; vies = d.peupler ? d.peupler({ atelier, r: Moteur.hasard((g0 || 0) * 31 + 5), sol: SOL, m, graine: g0 || 0 }) : []; }
        const L = lum[o.palette] || lum[ordre[0]], u = communs(t, o, this.palettes[o.palette]), age = u.uClic[2];
        const lacet = V.lacet - u.uAngle[0] * 1.21 + (V.tourne ?? .020) * (t - 9) + u.uSouris[0] * .05, g = ((lacet / TAU % 1 + 1) % 1) * 96, i = Math.floor(g), libre = garde[i] + (garde[(i + 1) % 96] - garde[i]) * (g - i), D = V.D * (1 + .22 * (1 - doux(0, 6, t))), tang = borne(Math.max(V.tang + u.uAngle[1] * .75, libre), V.mini ?? .02, 1.42);
        const oeil = plus(V.vise, [Math.sin(lacet) * Math.cos(tang) * D, Math.sin(tang) * D, Math.cos(lacet) * Math.cos(tang) * D]), az = V.lacet + L.az, astre = unite([Math.sin(az) * Math.cos(L.el), Math.sin(L.el), Math.cos(az) * Math.cos(L.el)]);
        Object.assign(u, { uZen: L.zen, uHor: L.hor, uBrume: L.brume, uAstre: astre, uDisque: L.disque, uClair: L.clair, uSombre: L.sombre, uNuages: L.nuages, uEtoiles: L.etoiles || 0, uCle: L.cle, uCiel: L.ciel, uSol: L.sol, uVoile: (d.voile || .00021), uBas: d.bas || 0, uMir: 0, uNiv: E ? E.y : -1e4, uClicAge: age, uClicXY: [u.uClic[0], u.uClic[1]], uNeige: d.neige || 0, uGraine: o.graine || 0 }, d.reglages?.(t, u, o.palette) || {}, o.vie?.paysage || {});
        const av = unite(moins(V.vise, oeil)), dr = unite(croix(av, [0, 1, 0])), ha = croix(dr, av), cadre = { oeil, vise: V.vise, champ: CH, ratio: 576 / 632, soleil: astre, centre: d.ombre?.centre || V.vise, rayon: d.ombre?.rayon || 1500, flou: 1.4, loin: 12000, pres: V.pres || 60 };
        const poses = [...(m.sol ? [{ m: m.sol }] : []), ...vies, ...(d.vivre ? d.vivre(t, u, { atelier, m, sol: SOL }) : [])], fond = mir => { gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); ciel.utiliser({ ...u, uDroite: dr, uHaut: ha, uAvant: av, uMir: mir }); plein(); };
        const fbo = gl.getParameter(gl.FRAMEBUFFER_BINDING), zone = [...gl.getParameter(gl.VIEWPORT)];
        if (E && !houle) { doublure(Math.max(8, zone[2] >> 1), Math.max(8, zone[3] >> 1)); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, miroir.fb); gl.viewport(0, 0, miroir.w, miroir.h); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); fond(1); atelier.dessiner(poses.filter(p => !p.sec), { ...u, uMir: 1 }, { ...cadre, miroir: E.y }); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(...zone); }
        fond(0); const { vue } = atelier.dessiner(poses, u, { ...cadre, garder: !!(E && !houle) });
        gl.enable(gl.DEPTH_TEST);
        if (E) { gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, miroir ? miroir.tex : null); gl.activeTexture(gl.TEXTURE0); const c = E.couleurs?.[o.palette] || {}; eau.utiliser({ ...u, uVue: vue, uOeil: oeil, uReflet: 4, uZone: zone, uPeu: c.peu || E.peu || [.10, .42, .42], uFond: c.fond || E.fond || [.01, .08, .14], uRide: E.ride ?? .5, uTrouble: E.trouble ?? .03 }); gl.bindVertexArray(m.eau.solide); gl.drawElements(gl.TRIANGLES, m.eau.nb, gl.UNSIGNED_INT, 0); }
        gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false);
        for (const c of m.nuees) { nuee.utiliser({ ...u, uVue: vue, uOeil: oeil, uDense: c.dense?.[o.palette] ?? c.dense ?? .42, uGrain2: c.grain || .0022 }); gl.bindVertexArray(c.m.solide); gl.drawElements(gl.TRIANGLES, c.m.nb, gl.UNSIGNED_INT, 0); }
        for (const p of poudre) { if (p.lumiere) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ZERO, gl.ONE); p.p.utiliser({ ...u, uVue: vue, uOeil: oeil, uNet: p.net ? 1 : 0 }); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, p.n); if (p.lumiere) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); }
        gl.depthMask(true); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
        if (t < 1.2) { /* le fondu d'arrivée est fait par le rapprochement de la caméra */ }
      };
    },
  });
};
// Des sapins, des arbres ronds : un seul modèle pour toute une forêt.
const foret = (S, points, dessin) => { for (const [x, y, z, s] of points) S.dans([x, y, z], [0, 1, 0], s, () => dessin(S)); };
// Des points tirés au hasard là où le terrain le permet.
const semer = (r, n, rayon, ok, centre = [0, 0]) => { const L = []; for (let i = 0, e = 0; i < n && e < n * 14; e++) { const a = r() * TAU, d = rayon * Math.sqrt(r()), x = centre[0] + Math.cos(a) * d, z = centre[1] + Math.sin(a) * d, p = ok(x, z, r); if (p) { L.push([x, p[0], z, p[1]]); i++; } } return L; };
return { paysage, vrai, bruit, fbm, cretes, borne, doux, foret, semer, maille, LUMIERES };
})();
