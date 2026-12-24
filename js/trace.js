// Le dessin à la main : chaque trait du visiteur devient vivant (lierre qui pousse, feu, eau, étoiles, papillons, poissons). Tout reste dans son navigateur.
window.TRACE = (() => {
const PINCEAUX = { lierre: 'Vine', lumiere: 'Light', feu: 'Fire', eau: 'Water', etoiles: 'Stars', papillons: 'Butterflies', poissons: 'Fish' };
const SYMETRIES = { aucune: 'None', miroir: 'Mirror', mandala: 'Mandala' }, DECORS = { nuit: 'Night', soir: 'Dusk', abysse: 'Deep sea', foret: 'Forest' };
const COULEURS = ['#ff5d8f', '#ff8a3c', '#ffd24a', '#7fe08a', '#56c8ff', '#a48bff', '#ffffff'];
const etat = { pinceau: 'lierre', couleur: '#ff5d8f', taille: 9, symetrie: 'aucune', decor: 'nuit', traits: [], exemple: true, version: 1 };
const TAU = Math.PI * 2, ids = Object.keys(PINCEAUX), calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rvb = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 1.25), alea = n => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };

// a : position, angle, demi-taille ; b : genre, hasard, naissance, distance le long du trait ; c : couleur, réglage propre au genre.
const VS = `#version 300 es
precision highp float; precision highp int; layout(location=0) in vec4 a; layout(location=1) in vec4 b; layout(location=2) in vec4 c;
uniform float uT; uniform vec2 uSouris; uniform vec4 uSym; out vec2 q; flat out int vK; flat out vec4 vC; out float vA, vS; flat out float vG;
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
void main(){
  int k = int(b.x + .5); q = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; vK = k; vC = c; vG = b.y; vS = b.w; vA = 1.;
  float age = uT - b.z, g = smoothstep(0., .9, age), an = a.z; vec2 p = a.xy, s = vec2(a.w), d = vec2(cos(an), sin(an)); if (age < 0.) { gl_Position = vec4(9.); return; }
  vec2 vent = vec2(3.*sin(uT*.9 + p.y*.014 + p.x*.006), 1.6*sin(uT*1.2 + p.x*.018));
  if (k == 0) { p += .4*vent; s *= 1.5*smoothstep(0., .25, age); vA = .62 + .30*sin(b.w*.045 - uT*3.) + 1.5*exp(-pow((fract(b.w/420. - uT*.32) - .5)*14., 2.)); }
  else if (k == 1) { p += vent; s = vec2(a.w + c.w*.7, c.w*smoothstep(0., .4, age)); }
  else if (k == 2) { an += .16*sin(uT*1.4 + b.y*9.); d = vec2(cos(an), sin(an)); s = vec2(a.w, a.w*.62)*g; p += vent + d*s.x*.9; }
  else if (k == 3) { an += .12*sin(uT*.8 + b.y*7.); p += vent*1.3; float e = 1. + .35*sin(min(g*3.1416, 3.1416)); s *= g*e; }
  else if (k == 4) { float v = fract(uT*(.55 + .5*b.y) + b.y*7.), n = floor(uT*(.55 + .5*b.y) + b.y*7.); p.y -= v*c.w*(.7 + .7*h1(n + b.y)); p.x += (h1(n*3. + b.y) - .5)*a.w*1.6 + 9.*sin(v*5. + uT*2. + p.y*.04)*v; s *= (1. - v)*(.55 + .7*v)*1.35*smoothstep(0., .3, age); an = 0.; vA = v; }
  else if (k == 5) { p += .5*vent; s *= smoothstep(0., .4, age); an = 0.; vA = .25 + .75*pow(.5 + .5*sin(uT*(1.2 + 2.*b.y) + b.y*60.), 2.); }
  else if (k == 6) { p += vec2(-d.y, d.x)*2.5*sin(b.w*.03 - uT*2.6); s = vec2(a.w + 1.5, c.w*smoothstep(0., .4, age)); }
  else if (k == 7) { float v = fract(uT*.7 + b.y*5.); p += vec2(-d.y, d.x)*(b.y*13. - floor(b.y*13.) - .5)*a.w*9. + vec2(0., -26.*v*(1. - v)*4. + 14.*v); s *= 1. - v; an = 0.; vA = .8; }
  else { vA = c.w*smoothstep(0., .5, age); }
  float C = cos(an), S = sin(an); vec2 z = q*s; p += vec2(C*z.x - S*z.y, S*z.x + C*z.y);
  p -= vec2(288., 316.); p.x *= uSym.w; p = vec2(uSym.x*p.x - uSym.y*p.y, uSym.y*p.x + uSym.x*p.y) + vec2(288., 316.);
  gl_Position = vec4(p.x/288. - 1., 1. - p.y/316., 0., 1.);
}`;
// Couleur déjà multipliée par son opacité : une opacité nulle ajoute de la lumière, une opacité pleine recouvre.
const FS = `#version 300 es
precision highp float; precision highp int; in vec2 q; flat in int vK; flat in vec4 vC; in float vA, vS; flat in float vG; out vec4 o; uniform float uT;
float h2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float bruit(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec3 c = vC.rgb; float r = length(q), a = 0.; vec3 l = vec3(0.);
  if (vK == 0) { float e = max(0., 1. - r); l = (c*e*e*.62 + vec3(1., .96, .9)*pow(e, 6.)*.55)*vA; }
  else if (vK == 1) { float y = abs(q.y); a = step(y, 1.); c = mix(vec3(.10,.26,.09), vec3(.42,.66,.24), .5 - .5*q.y)*(1.1 - .5*y*y); }
  else if (vK == 2) { float x = q.x*.5 + .5, w = .95*pow(max(sin(3.1416*pow(x, .8)), 0.), .8); a = step(abs(q.y), w); c = mix(vec3(.08,.28,.10), vec3(.36,.68,.22), .35 + .4*x - .3*q.y)*(.82 + .4*vG); c += vec3(.16,.22,.08)*smoothstep(.12, 0., abs(q.y)); }
  else if (vK == 3) { float an = atan(q.y, q.x), p = abs(cos(an*2.5)), R = .58 + .40*pow(p, .7); a = step(r, R); vec3 v = mix(c*.62, mix(c, vec3(1.), .42), smoothstep(.15, 1., r)); v *= .78 + .30*p + .16*q.x*-.6 - .18*q.y; c = mix(v, vec3(1.,.80,.26)*(1.1 - r), smoothstep(.27, .20, r)); }
  else if (vK == 4) { float e = max(0., 1. - r); vec3 f = mix(vec3(1.,.93,.66), c, smoothstep(.05, .45, vA)); f = mix(f, c*vec3(.75,.28,.22), smoothstep(.45, 1., vA)); l = f*e*e*(1. - vA)*.95; }
  else if (vK == 5) { float e = exp(-r*r*26.) + .55*exp(-abs(q.x)*22.)*max(0., 1. - abs(q.y))*max(0., 1. - abs(q.y)) + .55*exp(-abs(q.y)*22.)*max(0., 1. - abs(q.x))*max(0., 1. - abs(q.x)); l = mix(c, vec3(1.), exp(-r*r*40.)*.8)*e*vA*1.5*step(r, 1.); }
  else if (vK == 6) { float y = abs(q.y), s = vS + q.x*3.; a = smoothstep(1., .86, y)*.94; float n = bruit(vec2(s*.05 - uT*2.4, q.y*2.6)), v = bruit(vec2(s*.11 - uT*4., q.y*5. + 9.)); c = c*(.34 + .75*n)*(1. - .35*y*y) + vec3(.8,.95,1.)*smoothstep(.62, .85, v)*.75 + c*smoothstep(.70, .95, y)*.6; }
  else if (vK == 7) l = mix(c, vec3(1.), .5)*max(0., 1. - r)*vA;
  else if (vK == 8) {                                                                                       // butterfly, seen from above, wings beating
    float b = .30 + .70*abs(sin(uT*(7. + 3.*vG) + vG*40.)); vec2 z = vec2(q.x, abs(q.y)/b), h = z - vec2(.26, .50), k = z - vec2(-.34, .40); h = mat2(.88, .47, -.47, .88)*h; float H = length(h/vec2(.40, .52)), K = length(k/vec2(.34, .38)), w = min(H, K);
    a = step(w, 1.); c = mix(mix(c, vec3(1.), .35), c*.8, smoothstep(.1, .7, w)); c = mix(c, c*.16, smoothstep(.72, .86, w)); c = mix(c, vec3(1.,.96,.86), smoothstep(.16, .10, length(h - vec2(.08, .22)))); c *= .55 + .55*b;
    float corps = step(length(q/vec2(.52, .075)), 1.); a = max(a, corps); c = mix(c, vec3(.09,.06,.08), corps); a *= vA;
  }
  else {                                                                                                    // fish, seen from the side
    float o1 = .16*sin(uT*9. + vG*40. - q.x*3.)*(.6 - q.x*.6); vec2 z = q - vec2(.12, o1); float corps = length(z/vec2(.68, .36)), queue = step(q.x, -.42)*step(abs(q.y - o1), (-q.x - .36)*.95)*step(-.98 + .22*(1. - abs(q.y - o1)*1.6), q.x), nage = step(abs(z.x + .05), .26)*step(-.56 + .5*abs(z.x), z.y)*step(z.y, 0.);
    a = max(max(step(corps, 1.), queue), nage); c = mix(c*.75, mix(c, vec3(1.), .55), smoothstep(-.3, .32, z.y)); c *= .85 + .3*step(.5, fract(z.x*6. + .5*cos(z.y*9.)))*step(corps, 1.); c = mix(c, vec3(1.,.97,.9), step(corps, 1.)*smoothstep(.06, .03, abs(z.x - .26))); c = mix(c, vec3(.03), smoothstep(.085, .06, length(z - vec2(.46, -.07)))); a *= vA;
  }
  if (a < .01 && dot(l, l) < 1e-5) discard; o = vec4(c*a + l, a);
}`;
const FOND = `uniform float uDecor; void main(){ vec2 p = P; float h = p.y/632., n = fbm(p*.006 + vec2(uT*.015, 0.)); vec3 c;
  if (uDecor < .5) { c = mix(vec3(.035,.03,.12), vec3(.11,.05,.20), h) + vec3(.16,.10,.34)*pow(n, 3.); vec2 g = floor(p/21.); float s = h2(g + 2.); c += vec3(.9,.92,1.)*step(.88, s)*smoothstep(.13, 0., length(fract(p/21.) - .5))*(.3 + .3*sin(uT*(1. + s) + s*80.)); }
  else if (uDecor < 1.5) { c = mix(vec3(.14,.07,.28), vec3(.80,.26,.22), pow(h, 1.5)); c += vec3(1.,.55,.30)*smoothstep(.45, .85, fbm(vec2(p.x*.004 + uT*.012, p.y*.022)))*.45*h; }
  else if (uDecor < 2.5) { c = mix(vec3(.02,.22,.34), vec3(.01,.04,.13), h); float x = (p.x - 288.)/(240. + p.y*.7); c += vec3(.20,.62,.70)*pow(fbm(vec2(x*5. + uT*.05, uT*.09)), 2.)*smoothstep(1., 0., h)*.8; }
  else { c = mix(vec3(.03,.10,.09), vec3(.02,.05,.05), h) + vec3(.16,.34,.14)*exp(-length(p - vec2(300., 150.))/190.)*.8; for (float k = 0.; k < 3.; k++) { float t = 118. - 22.*k, x = p.x/t + k*.37 + .06*sin(p.y*.01 + k*3.), i = floor(x), w = .10 + .08*h1(i + k*9.); c = mix(c, vec3(.05,.12,.10)*(1. - k*.34), smoothstep(w, w - .02, abs(fract(x) - .5 + .3*(h1(i + 4.) - .5)))*.85); } vec2 q = p + 18.*vec2(sin(uT*.5 + p.y*.01), cos(uT*.4 + p.x*.01)), g = floor(q/74.); float s = h2(g + 5.); c += vec3(.85,1.,.45)*step(.62, s)*exp(-length((fract(q/74.) - .5)*74.)*.5)*(.5 + .5*sin(uT*2. + s*70.)); }
  o = vec4(c*smoothstep(0., .6, uT), 1.); }`;

// Un trait : ses points [x, y, temps], lissés puis repris à pas réguliers.
const lisser = pts => {
  if (pts.length < 3) return pts; const s = [pts[0]]; for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1]; s.push([0, 1, 2].map(k => (a[k] + 2 * b[k] + c[k]) / 4)); } s.push(pts.at(-1)); return s;
};
const suivre = (trait, pas) => {
  const p = lisser(lisser(trait.pts)), s = []; let L = 0, reste = 0;
  for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]); if (!d) continue; for (; reste <= d; reste += pas) { const f = reste / d; s.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, an, L + reste, a[2] + (b[2] - a[2]) * f]); } reste -= d; L += d; }
  if (!s.length) s.push([p[0][0], p[0][1], -1.57, 0, 0]); return { s, L };
};
const garnir = trait => {
  const G = [], { pinceau: k, w } = trait, c = rvb(trait.couleur), ne = t => trait.t0 + trait.k * t, g = (x, y, an, r, genre, hasard, t, s, reglage = 0, teinte = c) => G.push(x, y, an, r, genre, hasard, ne(t), s, ...teinte, reglage), H = n => alea(n + trait.sel * 91);
  if (k === 'lumiere') for (const [x, y, a, s, t] of suivre(trait, Math.max(1.6, w * .42)).s) g(x, y, a, w * 1.5, 0, H(s), t, s);
  if (k === 'lierre') {
    const { s: S, L } = suivre(trait, 5), l = Math.max(1.3, w * .20); if (L > 6) for (const [x, y, a, s, t] of S) g(x, y, a, 3.4, 1, 0, t, s, l);
    let n = 0; for (const [x, y, a, s, t] of S) { if (L > 6 && n % 3 === 1) { const c = n % 2 ? 1 : -1; g(x, y, a + c * (.7 + .5 * H(n)), w * (.85 + .7 * H(n + 5)), 2, H(n + 9), t + .15, s); } n++; }
    n = 0; for (const [x, y, a, s, t] of S) { if (n % 11 === (L > 60 ? 6 : 0)) { const e = w * (1 + .7 * H(n + 3)); g(x + (H(n) - .5) * w, y + (H(n + 1) - .5) * w, a, e, 3, H(n + 2), t + .5, s, 0, c.map(v => v * (.8 + .4 * H(n + 7)))); } n++; }
  }
  if (k === 'feu') { const { s: S } = suivre(trait, Math.max(2, w * .28)); S.forEach(([x, y, a, s, t], i) => { for (let j = 0; j < (S.length < 3 ? 14 : 3); j++) g(x + (H(i * 3 + j) - .5) * w, y, a, w * 1.15, 4, H(i * 7 + j * 3.3), t, s, 26 + w * 4.2); }); }
  if (k === 'eau') { const { s: S } = suivre(trait, 5); for (const [x, y, a, s, t] of S) g(x, y, a, 3.6, 6, 0, t, s, w); S.forEach(([x, y, a, s, t], i) => { if (i % 2 === 0) g(x, y, a, 1.6 + w * .14, 7, H(i), t, s); }); }
  if (k === 'etoiles') { const { s: S } = suivre(trait, Math.max(3, w * .5)); S.forEach(([x, y, a, s, t], i) => { const e = H(i), d = w * 1.5 * (e - .5), gros = H(i + 40) > .82; g(x - Math.sin(a) * d, y + Math.cos(a) * d, 0, w * (gros ? 2.1 : .45 + .6 * H(i + 8)), 5, H(i + 3), t, s, 0, H(i + 6) > .5 ? c : c.map(v => .5 + .5 * v)); }); }
  if (k === 'papillons' || k === 'poissons') {
    const { s: S, L } = suivre(trait, 6); trait.voie = { S, L }; S.forEach(([x, y, a, s, t], i) => { if (i % (k === 'poissons' ? 5 : 3) === 0) g(x + (H(i) - .5) * w * 2, y + (H(i + 1) - .5) * w * 2, 0, 2 + w * .22 * H(i + 2), 5, H(i + 4), t, s, 0, c.map(v => v * .55)); });
  }
  return G;
};
// Papillons et poissons avancent le long du trait ; leur place est recalculée à chaque image.
const passants = (trait, t, G) => {
  const v = trait.voie; if (!v) return; const pap = trait.pinceau === 'papillons', w = trait.w * (pap ? 2.3 : 2.2), n = Math.min(14, 1 + Math.floor(v.L / (w * (pap ? 3.4 : 3.8)))), c = rvb(trait.couleur), fin = trait.pts.at(-1)[2], boucle = v.L > 80 && Math.hypot(trait.pts[0][0] - trait.pts.at(-1)[0], trait.pts[0][1] - trait.pts.at(-1)[1]) < 40;
  for (let i = 0; i < n; i++) {
    const h = alea(i * 3 + trait.sel), ne = trait.t0 + trait.k * fin * i / n, f = v.L < 12 ? 0 : (((i + .4 * h) / n + (t - trait.t0) * (pap ? 34 : 46) * (.85 + .3 * h) / v.L) % 1 + 1) % 1, r = f * (v.S.length - 1), j = Math.floor(r), a = v.S[j], b = v.S[Math.min(j + 1, v.S.length - 1)], e = r - j;
    const tour = v.L < 12 ? t * .8 + h * 6 : 0, o = (pap ? 9 : 4) + trait.w * .3, x = a[0] + (b[0] - a[0]) * e + o * Math.sin(t * (1.3 + h) + i * 2.1) + (tour ? 16 * Math.cos(tour) : 0), y = a[1] + (b[1] - a[1]) * e + o * Math.cos(t * (1.6 + h) + i * 3.3) + (tour ? 12 * Math.sin(tour) : 0);
    let an = v.L < 12 ? tour + 1.57 : a[2] + .22 * Math.sin(t * (1.3 + h) + i); if (!pap && Math.cos(an) < 0) an += 0; G.push(x, y, an, w * (.8 + .4 * h), pap ? 8 : 9, h, ne, 0, ...c.map(q => q * (.85 + .3 * h)), boucle || v.L < 12 ? 1 : Math.min(1, f * 9, (1 - f) * 9));
  }
};

// Le lien : pinceau, couleur, épaisseur, puis les points, sur 12 bits chacun, serrés en texte.
const A64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', c12 = n => { n = Math.max(0, Math.min(4095, Math.round(n))); return A64[n >> 6] + A64[n & 63]; }, d12 = (s, i) => A64.indexOf(s[i]) * 64 + A64.indexOf(s[i + 1]);
const alleger = (p, e) => { if (p.length < 3) return p; const [a, b] = [p[0], p.at(-1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 0, k = 0; for (let i = 1; i < p.length - 1; i++) { const d = L < 1 ? Math.hypot(p[i][0] - a[0], p[i][1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L; if (d > m) { m = d; k = i; } } return m > e ? [...alleger(p.slice(0, k + 1), e).slice(0, -1), ...alleger(p.slice(k), e)] : [a, b]; };
const etaler = p => { const s = [p[0]]; for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 9)); for (let j = 1; j <= n; j++) s.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); } let t = 0; return s.map((q, i) => { if (i) t += Math.hypot(q[0] - s[i - 1][0], q[1] - s[i - 1][1]) / 520; return [q[0], q[1], t]; }); };
let sel = 1; const trait = (pinceau, couleur, w, pts) => ({ pinceau, couleur, w, pts, t0: 0, k: 1, sel: sel++ });
// Au redémarrage, les traits se redessinent l'un après l'autre, en six secondes au plus.
const derouler = () => { const d = etat.traits.map(x => x.pts.at(-1)[2] + .18), T = d.reduce((a, b) => a + b, 0), k = calme ? 0 : Math.min(1, 5.5 / (T || 1)); let t = calme ? 0 : .3; etat.traits.forEach((x, i) => { x.t0 = t; x.k = k; t += d[i] * k; }); etat.version++; };
const exemple = () => {
  const f = (n, g) => etaler(Array.from({ length: n }, (_, i) => g(i / (n - 1))));
  etat.traits = [
    trait('lierre', '#ff5d8f', 11, f(70, u => { const a = u * TAU + Math.PI; return [288 - 12.4 * 16 * Math.sin(a) ** 3 * -1, 300 - 12.4 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; })),
    trait('papillons', '#ffb84a', 11, f(50, u => [288 + 118 * Math.cos(u * TAU), 268 + 62 * Math.sin(u * TAU * 2)])),
    trait('etoiles', '#a48bff', 8, f(30, u => [40 + 496 * u, 585 - 26 * Math.sin(u * 6)])),
  ]; etat.exemple = true; derouler();
};
let live = null, liveNeuf = false, dernier = 0;
const c = {
  id: 'trace', nom: 'Your drawing', teinte: '#ff8fb0', pastille: 'b', palettes: { perso: { nom: 'Yours', a: [.05, .04, .14], b: [1, .4, .6], c: [1, 1, 1], d: [1, .8, .5] } }, etat, PINCEAUX, SYMETRIES, DECORS, COULEURS, exemple,
  debut(p) { if (etat.exemple) { etat.traits = []; etat.exemple = false; etat.version++; } live = trait(etat.pinceau, etat.couleur, etat.taille, [[...p, 0]]); live.t0 = calme ? 0 : dernier; live.k = calme ? 0 : 1; live.depart = performance.now(); liveNeuf = true; },
  suite(p) { if (!live || live.pts.length > 900) return; const [x, y] = live.pts.at(-1); if (Math.hypot(p[0] - x, p[1] - y) < 2.5) return; live.pts.push([...p, (performance.now() - live.depart) / 1000]); liveNeuf = true; },
  fin(garder = true) { if (!live) return; if (garder) { etat.traits.push(live); if (etat.traits.length > 80) etat.traits.shift(); } live = null; etat.version++; },
  annuler() { if (etat.exemple) { etat.traits = []; etat.exemple = false; } else etat.traits.pop(); etat.version++; },
  vider() { etat.traits = []; etat.exemple = false; etat.version++; },
  derouler,
  lien() { return [etat.decor, etat.symetrie, ...etat.traits.map(x => ids.indexOf(x.pinceau) + x.couleur.slice(1) + c12(x.w * 10) + alleger(x.pts, 1.6).map(p => c12(p[0] * 2 + 1400) + c12(p[1] * 2 + 1400)).join(''))].join('.'); },
  lire(texte) {
    const [decor, sym, ...l] = String(texte).split('.'); if (!Object.hasOwn(DECORS, decor) || !Object.hasOwn(SYMETRIES, sym)) return false; etat.decor = decor; etat.symetrie = sym;
    etat.traits = l.slice(0, 80).filter(s => /^[0-6][0-9a-f]{6}[\w-]{6,}$/i.test(s)).map(s => { const p = []; for (let i = 9; i + 3 < s.length && p.length < 900; i += 4) p.push([(d12(s, i) - 1400) / 2, (d12(s, i + 2) - 1400) / 2]); return trait(ids[s[0]], '#' + s.slice(1, 7), Math.max(3, Math.min(24, d12(s, 7) / 10)), etaler(p)); }); etat.exemple = false; derouler(); return etat.traits.length > 0;
  },
  preparer(gl, { programme, plein, VS_PLEIN, ENTETE, communs }) {
    const fond = programme(VS_PLEIN, ENTETE + FOND), vie = programme(VS, FS), lots = Array.from({ length: 3 }, () => { const vao = gl.createVertexArray(), t = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, t); for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i, 1); } return { vao, t, n: 0 }; }); let faite = 0;
    const remplir = (l, G) => { l.n = G.length / 12; gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, l.t); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(G), gl.DYNAMIC_DRAW); };
    return (t, o) => {
      if (t < dernier - .4) derouler(); dernier = t;
      if (faite !== etat.version) { faite = etat.version; const G = []; for (const x of etat.traits) for (const v of x.garni?.de === x.t0 + x.k ? x.garni.G : (x.garni = { de: x.t0 + x.k, G: garnir(x) }).G) G.push(v); remplir(lots[0], G); }
      if (live && liveNeuf) { liveNeuf = false; remplir(lots[1], garnir(live)); } const M = []; for (const x of etat.traits) passants(x, t, M); if (live) passants(live, t, M); remplir(lots[2], M);
      const u = communs(t, o, c.palettes.perso); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); fond.utiliser({ ...u, uDecor: Object.keys(DECORS).indexOf(etat.decor) }); plein();
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const S = etat.symetrie === 'aucune' ? [[0, 1]] : etat.symetrie === 'miroir' ? [[0, 1], [0, -1]] : Array.from({ length: 12 }, (_, i) => [Math.floor(i / 2) * TAU / 6, i % 2 ? -1 : 1]);
      for (const l of [lots[0], live ? lots[1] : null, lots[2]]) if (l && l.n) for (const [a, m] of S) { vie.utiliser({ uT: t, uSouris: u.uSouris, uSym: [Math.cos(a), Math.sin(a), 0, m] }); gl.bindVertexArray(l.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, l.n); }
      gl.bindVertexArray(null); gl.disable(gl.BLEND);
    };
  },
};
c.source = VS + FS; exemple(); return c;
})();
