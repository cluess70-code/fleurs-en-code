// Outils des pièces maîtresses : une vraie scène en 3D, avec une caméra qui tourne et une lumière qui porte des ombres.
// Trois matériaux de base suffisent : des feuillets (pétales, feuilles, ailes, nageoires), des tubes (tiges, branches, graines) et des solides (vase, sol).
window.RELIEF = (() => {
// ---------- Petits calculs ----------
const plus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], moins = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], fois = (a, k) => [a[0] * k, a[1] * k, a[2] * k], mele = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const scal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], croix = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unite = a => fois(a, 1 / (Math.hypot(...a) || 1));
const qx = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const tour = (axe, a) => [...fois(unite(axe), Math.sin(a / 2)), Math.cos(a / 2)], tourner = (q, v) => { const t = fois(croix(q, v), 2); return plus(plus(v, fois(t, q[3])), croix(q, t)); };
// La rotation qui amène l'axe z sur une direction, puis tourne autour d'elle.
const vers = (d, roulis = 0) => { d = unite(d); const c = d[2]; let q; if (c < -.9999) q = [1, 0, 0, 0]; else { const v = [-d[1], d[0], 0], l = Math.hypot(...v, 1 + c); q = [v[0] / l, v[1] / l, 0, (1 + c) / l]; } return qx(q, [0, 0, Math.sin(roulis / 2), Math.cos(roulis / 2)]); };
const produit = (a, b) => { const o = new Array(16).fill(0); for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) o[i * 4 + k] += a[j * 4 + k] * b[i * 4 + j]; return o; };
const regard = (o, c, haut = [0, 1, 0]) => { const z = unite(moins(o, c)), x = unite(croix(haut, z)), y = croix(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -scal(x, o), -scal(y, o), -scal(z, o), 1]; };
const perspective = (f, r, n, l) => [f / r, 0, 0, 0, 0, f, 0, 0, 0, 0, (l + n) / (n - l), -1, 0, 0, 2 * l * n / (n - l), 0], boite = (r, p) => [1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -1 / p, 0, 0, 0, 0, 1];

// ---------- Les programmes ----------
const COMMUN = `#version 300 es
precision highp float; precision highp int; uniform float uT, uG, uOuvre, uTaille, uNage; uniform vec3 uLieu; uniform vec4 uTourne; uniform mat4 uVue, uOmbre;
vec3 tourne(vec4 q, vec3 v){ return v + 2.*cross(q.xyz, cross(q.xyz, v) + q.w*v); }
VENT
vec3 monde(vec3 p){ return vent(uLieu + tourne(uTourne, p*uTaille)); }
`;
const VS_FEUILLET = `layout(location=0) in vec2 a; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec4 i3; layout(location=5) in vec4 i4;
// i0 : attache, naissance ; i1 : orientation ; i2 : ouverture, courbure, longueur, largeur ; i3 : creux, ondulation, forme, pointe ; i4 : graine, type, nuance, papillonnement
out vec2 q; out vec3 N, W; out float vG, vK; out vec3 vC; out vec4 vO;
vec3 feuillet(vec2 a, float g){
  float u = clamp(a.x, 0., 1.), v = a.y, ouv = i2.x*mix(.12, 1., g*uOuvre), cb = i2.y*g + .0001, L = i2.z*mix(.25, 1., g), th = ouv + cb*u;
  float r = L*(cos(ouv) - cos(th))/cb, h = L*(sin(th) - sin(ouv))/cb;
  float w = i2.w*mix(.4, 1., g)*pow(max(sin(3.1416*pow(u*.955 + .03, i3.z)), 0.), i3.w), cr = i3.x + .0001, x = w*sin(v*cr)/cr, z = w*(1. - cos(v*cr))/cr;
  z += i3.y*u*u*(sin(v*5. + i4.x*40. + uT*.5) + .6*sin(v*11. + i4.x*17.))*abs(v)*i2.w*.22;
  return i0.xyz + tourne(i1, vec3(r - z*cos(th), x, h + z*sin(th)));
}
void main(){
  float g = smoothstep(0., 1., uG*1.7 - i0.w*.7); vec3 p = feuillet(a, g); q = a; vG = i4.x; vK = i4.y; vC = vec3(i4.z); W = monde(p);
#ifdef OMBRE
  gl_Position = g < .01 ? vec4(9.) : uOmbre*vec4(W, 1.);
#else
  float du = a.x > .5 ? -.03 : .03, dv = a.y > 0. ? -.08 : .08; N = tourne(uTourne, cross(feuillet(a + vec2(du, 0.), g) - p, feuillet(a + vec2(0., dv), g) - p)*sign(du*dv));
  vO = uOmbre*vec4(W, 1.); gl_Position = g < .01 ? vec4(9.) : uVue*vec4(W, 1.);
#endif
}`;
const VS_TUBE = `layout(location=0) in vec2 a; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec4 i3; layout(location=5) in vec4 i4;
// i0 : départ, rayon ; i1 : milieu, naissance ; i2 : arrivée, rayon ; i3 : couleur, type ; i4 : graine, rond, -, -
out vec2 q; out vec3 N, W; out float vG, vK; out vec3 vC; out vec4 vO;
void main(){
  float g = smoothstep(0., 1., uG*2.2 - i1.w*1.2), u = a.x, s = u*g; vec3 A = i0.xyz, B = i1.xyz, C = i2.xyz, T = mix(B - A, C - B, s); T = normalize(length(T) < .001 ? vec3(0., 1., 0.) : T);
  vec3 p = mix(mix(A, B, s), mix(B, C, s), s), X = normalize(cross(T, abs(T.y) < .8 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), Y = cross(T, X); float t = a.y*3.14159, r = mix(i0.w, i2.w, u)*g; vec3 R = X*cos(t) + Y*sin(t), n = R;
  if (i4.y > .5) { float c = u*2. - 1., k = sqrt(max(1. - c*c, 0.)); p += T*c*r; n = normalize(R*k + T*c + 1e-4); r *= k; }
  p += R*r; q = vec2(u, a.y); vG = i4.x; vK = i3.w; vC = i3.xyz; W = monde(p);
#ifdef OMBRE
  gl_Position = g < .01 ? vec4(9.) : uOmbre*vec4(W, 1.);
#else
  N = tourne(uTourne, n); vO = uOmbre*vec4(W, 1.); gl_Position = g < .01 ? vec4(9.) : uVue*vec4(W, 1.);
#endif
}`;
const VS_SOLIDE = `layout(location=0) in vec3 a; layout(location=1) in vec3 n; layout(location=2) in vec2 c; uniform float uType; out vec2 q; out vec3 N, W; out float vG, vK; out vec3 vC; out vec4 vO;
PLIE
void main(){ q = c; vG = 0.; vK = uType; vC = PLACE; vec3 m = n, b = plie(a, c, m); W = monde(b);
#ifdef OMBRE
  gl_Position = uOmbre*vec4(W, 1.);
#else
  N = tourne(uTourne, m); vO = uOmbre*vec4(W, 1.); gl_Position = uVue*vec4(W, 1.);
#endif
}`;
const FS_OMBRE = `#version 300 es
precision mediump float; void main(){}`;
const FS = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow; in vec2 q; in vec3 N, W; in float vG, vK; in vec3 vC; in vec4 vO; out vec4 o;
uniform float uT, uFlou; uniform vec3 uK1, uK2, uK3, uA, uB, uC, uD, uOeil, uSoleil, uCle, uCiel, uSol; uniform sampler2DShadow uCarte;
BRUIT
// matiere() reçoit le type de surface et remplit : couleur, brillance, transparence à la lumière, lumière propre. Elle peut aussi corriger la normale.
struct Matiere { vec3 c; float lustre, trans; vec3 feu; };
MATIERE
float ombre(){ vec3 s = vO.xyz/vO.w*.5 + .5; if (s.x < 0. || s.y < 0. || s.x > 1. || s.y > 1. || s.z > 1.) return 1.; s.z -= .0022; float e = 0., a = h2(gl_FragCoord.xy)*6.283; vec2 d = vec2(cos(a), sin(a))*uFlou; for (int i = 0; i < 4; i++) { e += texture(uCarte, s + vec3(d*(i < 2 ? 1. : .5), 0.)); d = vec2(-d.y, d.x); } return e*.25; }
void main(){
  vec3 n = normalize(N), V = normalize(uOeil - W); float dos = 0.; if (dot(n, V) < 0.) { n = -n; dos = 1.; }
  Matiere m = Matiere(vec3(.5), 0., 0., vec3(0.)); matiere(vK, q, vG, dos, n, V, m); float voile = 1.; vec3 fondu = vec3(0.); float ao = creux(W, n);
  float l = dot(n, uSoleil), om = ombre(); vec3 H = normalize(uSoleil + V); float bord = pow(1. - max(dot(n, V), 0.), 3.);
  vec3 c = m.c*((mix(uSol, uCiel, n.y*.5 + .5)*(.62 + .5*max(dot(n, V), 0.)) + uCiel*.55*max(dot(n, normalize(vec3(-uSoleil.x, .25, -uSoleil.z) + V*1.2)), 0.))*ao + uCle*om*(max(l, 0.) + m.trans*max(-l, 0.)*1.1 + .06)) + m.c*m.c*m.trans*uCle*.16*ao;
  c += uCle*om*m.lustre*pow(max(dot(n, H), 0.), mix(12., 160., m.lustre))*1.6 + (uCiel*.8 + m.c*.35)*bord*ao*(.30 + m.lustre) + m.feu;
  o = vec4(air(c, W), 1.);
}`;

// ---------- Construire des modèles ----------
// Un modèle est une petite sculpture (une rose, un poisson) posée ensuite autant de fois qu'on veut.
const sculpteur = r => {
  const F = [], G = [], pile = [{ o: [0, 0, 0], q: [0, 0, 0, 1], s: 1 }], ici = () => pile[pile.length - 1], point = p => { const m = ici(); return plus(m.o, tourner(m.q, fois(p, m.s))); }, j = a => (r() * 2 - 1) * a;
  const S = {
    F, G, r, j, point,
    // Tout ce que dessine f est placé là, tourné vers cette direction, à cette échelle.
    dans(o, dir, s, f, roulis = 0) { const m = ici(); pile.push({ o: point(o), q: qx(m.q, vers(dir, roulis)), s: m.s * s }); f(); pile.pop(); },
    petale(az, ouv, courbe, long, large, o = {}) { const m = ici(), a = point([Math.cos(az) * (o.r || 0), Math.sin(az) * (o.r || 0), o.h || 0]); F.push(...a, o.ne ?? 0, ...qx(m.q, [0, 0, Math.sin(az / 2), Math.cos(az / 2)]), ouv, courbe, long * m.s, large * m.s, o.creux ?? .6, o.onde ?? .3, o.forme ?? 1.2, o.pointe ?? .7, o.g ?? r(), o.type || 0, o.nuance ?? 1, 0); },
    tube(A, B, C, ra, rc, rgb, o = {}) { const s = ici().s; G.push(...point(A), ra * s, ...point(B || mele(A, C, .5)), o.ne ?? 0, ...point(C), rc * s, ...rgb, o.type ?? 40, o.g ?? r(), o.rond ? 1 : 0, 0, 0); },
    grain(A, C, ra, rc, rgb, o = {}) { S.tube(A, null, C, ra, rc, rgb, { rond: 1, ...o }); },
  };
  return S;
};
// Un solide de révolution : profil = [[rayon, hauteur], ...], lissé.
const tournage = (profil, n = 48, pas = 6) => {
  const P = [], pts = [], I = [], cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), en = i => profil[Math.max(0, Math.min(profil.length - 1, i))];
  for (let i = 0; i < profil.length - 1; i++) for (let k = 0; k < pas; k++) pts.push([0, 1].map(c => cr(en(i - 1)[c], en(i)[c], en(i + 1)[c], en(i + 2)[c], k / pas))); pts.push(profil[profil.length - 1]);
  pts.forEach(([r, y], i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nr = (b[1] - a[1]) / d, ny = -(b[0] - a[0]) / d; for (let k = 0; k <= n; k++) { const t = k / n * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t); P.push(r * c, y, r * s, nr * c, ny, nr * s, k / n, i / (pts.length - 1)); } });
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < n; k++) { const q = i * (n + 1) + k; I.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); } return { P, I };
};
// Un sol ou un relief : h(x, z) donne la hauteur.
const terrain = (x0, x1, z0, z1, n, m, h = () => 0) => {
  const P = [], I = []; for (let i = 0; i <= n; i++) for (let k = 0; k <= m; k++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * k / m, e = 2, y = h(x, z), N = unite([h(x - e, z) - h(x + e, z), 2 * e, h(x, z - e) - h(x, z + e)]); P.push(x, y, z, ...N, i / n, k / m); }
  for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const q = i * (m + 1) + k; I.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); } return { P, I };
};

// ---------- L'atelier : il garde les modèles et dessine la scène, d'abord vue de la lumière (les ombres), puis de la caméra ----------
const VENT = 'vec3 vent(vec3 p){ return p; }', CREUX = 'float creux(vec3 p, vec3 n){ return 1.; }', AIR = 'vec3 air(vec3 c, vec3 p){ return c; }';
const monter = (gl, outils, { matiere, vent = VENT, creux = CREUX, air = AIR, plie = null, carte = 1024 }) => {                    // plie : fait marcher un solide, en pliant ses pattes point par point
  const fs = FS.replace('BRUIT', outils.BRUIT).replace('MATIERE', [creux, air, matiere].join('\n')), tete = COMMUN.replace('VENT', vent), nuit = tete.replace('precision highp int;', 'precision highp int;\n#define OMBRE\n');
  const paire = vs => [outils.programme(tete + vs, fs), outils.programme(nuit + vs, FS_OMBRE)], prog = { feuillet: paire(VS_FEUILLET), tube: paire(VS_TUBE), solide: paire(VS_SOLIDE.replace('PLIE', plie || 'vec3 plie(vec3 a, vec2 c, inout vec3 n){ return a; }').replace('PLACE', plie ? 'a' : 'vec3(1.)')) };
  const grilles = new Map(), grille = (n, m) => {
    const cle = n + 'x' + m; if (grilles.has(cle)) return grilles.get(cle); const p = [], x = []; for (let i = 0; i <= n; i++) for (let k = 0; k <= m; k++) p.push(i / n, k / m * 2 - 1); for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const q = i * (m + 1) + k; x.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); }
    const v = gl.createBuffer(), e = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(p), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(x), gl.STATIC_DRAW); const g = { v, e, nb: x.length }; grilles.set(cle, g); return g;
  };
  const brancher = (tampon, n, m) => { const g = grille(n, m), vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, g.v); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, g.e); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); for (let i = 0; i < 5; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 80, i * 16); gl.vertexAttribDivisor(i + 1, 1); } gl.bindVertexArray(null); return { vao, nb: g.nb }; };
  const lot = (liste, fin, gros) => { if (!liste.length) return null; const t = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, t); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(liste), gl.STATIC_DRAW); return { t, n: liste.length / 20, vaos: [brancher(t, ...fin), brancher(t, ...gros)] }; };
  let ombres = null, lum = null, instant = -9, repos = false; const preparerOmbres = () => {
    const tex = gl.createTexture(), fb = gl.createFramebuffer(), avant = gl.getParameter(gl.FRAMEBUFFER_BINDING); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, carte, carte);
    for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE'], ['COMPARE_MODE', 'COMPARE_REF_TO_TEXTURE'], ['COMPARE_FUNC', 'LEQUAL']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, avant); ombres = { tex, fb };
  };
  const ZERO = [0, 0, 0], DROIT = [0, 0, 0, 1], GRIS = [.5, .5, .5];
  return {
    // finesse : découpe d'un feuillet, puis d'un tube.
    modele(S, finesse = [10, 6], tube = [5, 6]) { return { feuillet: lot(S.F, finesse, [Math.max(3, finesse[0] >> 1), Math.max(2, finesse[1] >> 1)]), tube: lot(S.G, tube, [Math.max(2, tube[0] >> 1), 4]) }; },
    solide({ P, I }, type) { const vao = gl.createVertexArray(), v = gl.createBuffer(), e = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(P), gl.STATIC_DRAW); [[3, 0], [3, 12], [2, 24]].forEach(([n, d], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, d); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(I), gl.STATIC_DRAW); gl.bindVertexArray(null); return { solide: vao, nb: I.length, type }; },
    // miroir : dessine le reflet dans une eau à cette hauteur. garder : reprend les ombres du dessin précédent.
    // poses : { m: modèle, o: lieu, q: orientation, s: taille, g: éclosion, ouvre, nage: valeur libre pour vent() (ondulation d'un poisson, souplesse), k: [trois couleurs], muet: sans ombre }
    dessiner(poses, u, { oeil, vise, champ, ratio, soleil, centre, rayon, flou = 1.6, hauteurVue = [0, 1, 0], loin = 4000, miroir = null, garder = false, pres = 20 }) {
      if (!ombres) preparerOmbres(); const L = unite(soleil), vue = produit(perspective(champ, ratio, pres, loin), regard(oeil, vise, hauteurVue)), suite = u.uT - instant; if (miroir !== null) for (let i = 0; i < 4; i++) { vue[12 + i] += 2 * miroir * vue[4 + i]; vue[4 + i] *= -1; } if (!garder) { instant = u.uT; repos = !!lum && suite > 0 && suite < .03 && !repos; } else repos = true;   // en mouvement, les ombres ne sont recalculées qu'une image sur deux : l'œil ne le voit pas
      if (!repos) lum = produit(boite(rayon, rayon * 2), regard(plus(centre, fois(L, rayon * .2)), centre, Math.abs(L[1]) > .98 ? [0, 0, 1] : [0, 1, 0]));
      const fbo = gl.getParameter(gl.FRAMEBUFFER_BINDING), zone = gl.getParameter(gl.VIEWPORT), com = { ...u, uVue: vue, uOmbre: lum, uOeil: oeil, uSoleil: L, uCarte: 5, uFlou: flou / carte };
      gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
      const passe = k => {
        for (const genre of ['solide', 'feuillet', 'tube']) {
          prog[genre][k].utiliser(com); const P = prog[genre][k];
          for (const p of poses) {
            const l = p.m[genre]; if (!l || (k && p.muet) || p.g <= 0) continue; const c = p.k || [GRIS, GRIS, GRIS];
            P.mettre({ uLieu: p.o || ZERO, uTourne: p.q || DROIT, uTaille: p.s ?? 1, uG: p.g ?? 1, uOuvre: p.ouvre ?? 1, uNage: p.nage ?? 0, ...(k ? {} : { uK1: c[0], uK2: c[1], uK3: c[2] || c[1] }), ...(genre === 'solide' ? { uType: p.m.type } : {}), ...p.u });
            if (genre === 'solide') { gl.bindVertexArray(l); gl.drawElements(gl.TRIANGLES, p.m.nb, gl.UNSIGNED_INT, 0); } else { const v = l.vaos[k]; gl.bindVertexArray(v.vao); gl.drawElementsInstanced(gl.TRIANGLES, v.nb, gl.UNSIGNED_SHORT, 0, l.n); }
          }
        }
      };
      if (!repos) { gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, ombres.fb); gl.viewport(0, 0, carte, carte); gl.clear(gl.DEPTH_BUFFER_BIT); passe(1); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(...zone); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, ombres.tex); gl.activeTexture(gl.TEXTURE0); passe(0);
      return { vue, lum, oeil, L };
    },
  };
};
// Un gros tronc qui suit une ligne de points : rayon(u) et relief(u, angle) sculptent l'écorce.
const tronc = (pts, rayon, relief, n = 28, pas = 7) => {
  const P = [], I = [], L = [], cr = (a, b, c, d, t) => a.map((_, i) => .5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t * t * t)), en = i => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < pas; k++) L.push(cr(en(i - 1), en(i), en(i + 1), en(i + 2), k / pas)); L.push(pts[pts.length - 1]); const m = L.length - 1; let X = null, long = 0; const G = [];
  L.forEach((p, i) => { const T = unite(moins(L[Math.min(m, i + 1)], L[Math.max(0, i - 1)])); X = unite(X ? moins(X, fois(T, scal(X, T))) : croix(T, Math.abs(T[1]) < .9 ? [0, 1, 0] : [0, 0, 1])); const Y = croix(T, X), u = i / m, r = rayon(u); if (i) long += Math.hypot(...moins(p, L[i - 1])); G.push(Array.from({ length: n + 1 }, (_, k) => { const a = k / n * 2 * Math.PI, R = r * relief(u, a, long); return plus(p, plus(fois(X, Math.cos(a) * R), fois(Y, Math.sin(a) * R))); })); G[i].long = long; });
  for (let i = 0; i <= m; i++) for (let k = 0; k <= n; k++) { const a = G[Math.max(0, i - 1)][k], b = G[Math.min(m, i + 1)][k], c = G[i][(k + n - 1) % n], d = G[i][(k + 1) % n], N = unite(croix(moins(d, c), moins(b, a))); P.push(...G[i][k], ...N, G[i].long, k / n); }
  for (let i = 0; i < m; i++) for (let k = 0; k < n; k++) { const q = i * (n + 1) + k; I.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); } return { P, I, ligne: L };
};
const assembler = liste => { const P = [], I = []; for (const s of liste) { const d = P.length / 8; for (const v of s.P) P.push(v); for (const i of s.I) I.push(i + d); } return { P, I }; };
// Un solide déplacé : échelle (un nombre ou trois), rotation, lieu ; du : décale la coordonnée u, pour ranger une variante dedans.
const poser = ({ P, I }, o = [0, 0, 0], q = [0, 0, 0, 1], s = 1, du = 0) => { const e = Array.isArray(s) ? s : [s, s, s], N = new Array(P.length); for (let i = 0; i < P.length; i += 8) { const p = plus(o, tourner(q, [P[i] * e[0], P[i + 1] * e[1], P[i + 2] * e[2]])), n = unite(tourner(q, [P[i + 3] / e[0], P[i + 4] / e[1], P[i + 5] / e[2]])); N[i] = p[0]; N[i + 1] = p[1]; N[i + 2] = p[2]; N[i + 3] = n[0]; N[i + 4] = n[1]; N[i + 5] = n[2]; N[i + 6] = P[i + 6] + du; N[i + 7] = P[i + 7]; } return { P: N, I }; };
return { poser, tronc, assembler, plus, moins, fois, mele, scal, croix, unite, qx, tour, tourner, vers, produit, regard, perspective, sculpteur, tournage, terrain, monter };
})();
