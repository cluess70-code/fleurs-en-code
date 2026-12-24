// Pièce maîtresse de la nuit : une ville sur son île, allumée fenêtre par fenêtre.
{
const { pal } = FLORE, { plus, moins, unite, croix, produit, regard, perspective } = RELIEF, TAU = Math.PI * 2, PAS = 84, R = 336, SOL = 7;
const hasard = g => () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Un volume : lieu, rotation, demi-largeur, hauteur, demi-profondeur, resserrement du haut, matière, graine, rond ou carré, taille des fenêtres, couleur, part de fenêtres allumées.
const volume = (l, x, y, z, a, hx, h, hz, type, k, { pointe = 1, g = 0, rond = 0, f = 7, part = .5 } = {}) => l.push(x, y, z, a, hx, h, hz, pointe, type, g, rond, f, ...k, part);
const lueur = (l, x, y, z, r, k, clignote = 0, g = 0) => l.push(x, y, z, r, ...k, clignote + g * .5);
const VERRE = 0, PIERRE = 1, BRIQUE = 2, RAIL = 3, ECRAN = 4, METAL = 5, COURONNE = 6, AUTO = 7, COQUE = 8;
const PONTS = [[.80, -.60], [-.66, .75]], PARC = [[-1, 2], [0, 2]];

// ---------- Bâtir la ville ----------
const batir = graine => {
  const r = hasard(graine * 977 + 5), B = [], G = [], A = [], j = a => (r() * 2 - 1) * a, pierre = () => [[.62, .54, .46], [.50, .44, .42], [.70, .64, .56], [.44, .42, .48]][r() * 4 | 0], brique = () => [[.46, .22, .16], [.52, .30, .20], [.36, .20, .18], [.56, .42, .32]][r() * 4 | 0], verre = () => [[.10, .20, .32], [.08, .24, .28], [.16, .16, .28], [.12, .18, .22]][r() * 4 | 0];
  const toit = (x, y, z, hx, hz) => {                                                             // ce qu'on trouve sur les toits
    if (r() < .5 && hx > 9) { const a = x + j(hx * .5), b = z + j(hz * .5); volume(B, a, y, b, 0, 2.6, 5, 2.6, METAL, [.22, .16, .12]); volume(B, a, y + 5, b, 0, 3.6, 6.5, 3.6, METAL, [.46, .28, .18], { rond: 1 }); volume(B, a, y + 11.5, b, 0, 3.9, 3, 3.9, METAL, [.30, .20, .15], { rond: 1, pointe: .05 }); }
    for (let i = 0; i < 2; i++) if (r() < .6) volume(B, x + j(hx * .6), y, z + j(hz * .6), 0, 1.6 + r() * 2, 2 + r() * 2.4, 1.6 + r() * 2, METAL, [.34, .35, .38]);
  };
  const immeuble = (x, z, hx, hz, h) => {
    const s = r(), g = r() * 100, o = { g, part: .50 + r() * .34 };
    if (h > 118 && s < .50) {                                                                     // une tour de verre, carrée ou ronde
      const rond = r() < .32 ? 1 : 0, c = verre(), m = Math.min(hx, hz); if (rond) hx = hz = m; volume(B, x, SOL, z, 0, hx + 1.5, 13, hz + 1.5, PIERRE, pierre(), { ...o, rond, part: 1 }); volume(B, x, SOL + 13, z, 0, hx, h - 13, hz, VERRE, c, { ...o, rond, f: 6.4 });
      if (r() < .5) { volume(B, x, SOL + h, z, 0, hx * .7, 16, hz * .7, VERRE, c, { ...o, rond }); h += 16; } if (r() < .6) { volume(B, x, SOL + h, z, 0, 1.2, 34, 1.2, METAL, [.6, .62, .66], { pointe: .1 }); lueur(G, x, SOL + h + 35, z, 7, [1, .10, .06], 1, r()); } else toit(x, SOL + h, z, hx, hz);
    } else if (h > 92) {                                                                          // un gratte-ciel de pierre, en gradins
      const c = pierre(); let y = SOL, k = 1; for (const [part, e] of [[.52, 1], [.26, .78], [.15, .56], [.07, .36]]) { volume(B, x, y, z, 0, hx * e, h * part, hz * e, PIERRE, c, { ...o, g: g + k++ }); y += h * part; }
      if (r() < .55) { volume(B, x, y, z, 0, hx * .30, 22, hz * .30, COURONNE, [1, .78, .42], { pointe: .04, g }); lueur(G, x, y + 23, z, 6, [1, .82, .5], 0); } else toit(x, y, z, hx * .36, hz * .36);
    } else { const t = s < .62 ? BRIQUE : PIERRE, c = t === BRIQUE ? brique() : pierre(); volume(B, x, SOL, z, 0, hx, h, hz, t, c, { ...o, f: 6.6 }); volume(B, x, SOL + h, z, 0, hx + .7, 1.6, hz + .7, METAL, c.map(v => v * .8), { g }); if (hx > 14 && r() < .45) { volume(B, x, SOL + h + 1.6, z, 0, hx * .55, 10, hz * .55, t, c, { ...o, g: g + 3 }); } else toit(x, SOL + h + 1.6, z, hx, hz); }
  };
  for (let i = -4; i <= 4; i++) for (let k = -4; k <= 4; k++) {
    const x = i * PAS, z = k * PAS, d = Math.hypot(x, z); if (d > R - 58) continue;
    if (PARC.some(p => p[0] === i && p[1] === k)) { for (let n = 0; n < 34; n++) { const a = x + j(29), b = z + j(29); if (Math.hypot(a - x - 6, b - z) < 15) continue; A.push(a, SOL, b, 4 + r() * 4.5, r() * 100, r(), 0, 0); } continue; }
    if (!i && !k) {                                                                               // la grande tour, au centre
      const c = [.66, .60, .54]; let y = SOL; for (const [e, h] of [[29, 74], [23, 84], [17, 72], [11.5, 34]]) { volume(B, x, y, z, 0, e, h, e, PIERRE, c, { g: y, part: .62, f: 6.2 }); if (e < 29) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) volume(B, x + a * e, y, z + b * e, 0, 2.2, 13, 2.2, COURONNE, [1, .74, .40], { pointe: .1 }); y += h; }
      volume(B, x, y, z, 0, 9, 13, 9, COURONNE, [1, .74, .38], { rond: 1, pointe: .72 }); volume(B, x, y + 13, z, 0, 6.5, 22, 6.5, COURONNE, [1, .80, .46], { rond: 1, pointe: .12 }); volume(B, x, y + 35, z, 0, .9, 42, .9, METAL, [.8, .8, .85], { pointe: .1 }); lueur(G, x, y + 78, z, 9, [1, .12, .07], 1, 0); lueur(G, x, y + 12, z, 30, [.5, .34, .14]); continue;
    }
    const centre = Math.exp(-((d / 165) ** 2)), haut = () => 34 + 40 * r() + centre * (70 + 120 * r()) * (r() < .25 ? 1.25 : 1) * (z > 150 ? .5 : 1), forme = r();
    if (forme < .16 + .34 * centre) immeuble(x, z, 24 + r() * 4, 24 + r() * 4, haut() + 26 * centre);
    else if (forme < .60) { const s = r() < .5; for (const e of [-1, 1]) immeuble(x + (s ? e * 15.2 : 0), z + (s ? 0 : e * 15.2), s ? 13 : 26, s ? 26 : 13, haut()); }
    else for (const e of [-1, 1]) for (const f of [-1, 1]) immeuble(x + e * 15, z + f * 15, 12.5 + r() * 1.5, 12.5 + r() * 1.5, haut() * .92);
    if (d < 130 && r() < .9) { const s = r() < .5 ? 1 : -1; volume(B, x + s * 29.4, SOL + 14, z + j(8), 0, .9, 30, 13, ECRAN, [1, 1, 1], { g: r() * 100 }); volume(B, x + j(8), SOL + 16, z + 29.4, 0, 12, 24, .9, ECRAN, [1, 1, 1], { g: r() * 100 }); }
  }
  // Les réverbères des rues et de la promenade.
  for (let i = -4; i < 4; i++) { const l = (i + .5) * PAS, L = Math.sqrt(Math.max(0, (R - 28) ** 2 - l * l)); for (let s = -9.5 * PAS / 2; s <= 9.5 * PAS / 2; s += PAS / 2) if (Math.abs(s) < L) for (const c of [-12, 12]) { lueur(G, l + c, SOL + 9, s + 21, 5.4, [1, .66, .30]); lueur(G, s + 21, SOL + 9, l + c, 5.4, [1, .66, .30]); } }
  for (let i = 0; i < 90; i++) { const a = i / 90 * TAU; lueur(G, Math.cos(a) * (R - 3), SOL + 7, Math.sin(a) * (R - 3), 5, [1, .78, .48]); }
  // Le viaduc du métro, puis les ponts suspendus et leurs guirlandes.
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; volume(B, Math.cos(a) * (R - 15), SOL + 15, Math.sin(a) * (R - 15), Math.PI / 2 - a, 17.6, 2.4, 4.6, METAL, [.44, .50, .56]); lueur(G, Math.cos(a) * (R - 9.6), SOL + 14, Math.sin(a) * (R - 9.6), 5, [.50, .80, 1]); volume(B, Math.cos(a) * (R - 15), SOL, Math.sin(a) * (R - 15), -a, 1.5, 15, 1.5, METAL, [.28, .32, .36]); }
  for (const [px, pz] of PONTS) {
    const a = Math.atan2(px, pz), en = (s, c) => [px * s + pz * c, pz * s - px * c]; for (let s = 340; s < 1300; s += 40) { const [x, z] = en(s, 0); volume(B, x, 15, z, a, 11, 3, 20.2, METAL, [.36, .30, .30]); }
    for (const s of [450, 750, 1050]) for (const c of [-11, 11]) { const [x, z] = en(s, c); volume(B, x, 0, z, a, 3, 118, 4, PIERRE, [.60, .46, .40], { part: 0, pointe: .8, g: 50 }); lueur(G, x, 121, z, 8, [1, .14, .08], 1, s / 700); }
    for (const s of [450, 750, 1050]) for (const y of [70, 108]) { const [x, z] = en(s, 0); volume(B, x, y, z, a, 11, 5, 2.4, METAL, [.60, .46, .40]); }
    for (let s = 345; s < 1200; s += 9.5) { const n = Math.min(2, Math.floor((s - 300) / 300)), u = (s - 450) / 300, k = Math.abs(u - Math.round(u)), y = s < 450 ? 22 + 92 * ((s - 340) / 110) ** 1.5 : 34 + 80 * (1 - 2 * Math.min(.5, Math.abs((u % 1) < .5 ? u % 1 : 1 - u % 1))) ** 2; for (const c of [-11.5, 11.5]) { const [x, z] = en(s, c); lueur(G, x, y, z, 3.4, [.86, .92, 1]); if (!(Math.round(s / 9.5) % 3)) lueur(G, x, 24, z, 4, [1, .70, .36]); } }
  }
  // Les voitures, chacune dans sa file.
  const V = []; for (let i = -4; i < 4; i++) for (const axe of [0, 1]) { const l = (i + .5) * PAS, L = Math.sqrt(Math.max(0, (R - 34) ** 2 - l * l)); for (const sens of [-1, 1]) { const n = Math.round(L / 17), v = 13 + r() * 7; for (let k = 0; k < n; k++) V.push({ axe, l: l + sens * (r() < .5 ? 2.6 : 6.6), L, sens, v, s: (k + r() * .55) / n, g: r() * 100, taxi: r() < .28 }); } }
  const P = []; PONTS.forEach((p, i) => { for (const sens of [-1, 1]) for (let k = 0; k < 26; k++) P.push({ p, sens, s: (k + r() * .6) / 26, g: r() * 100, l: sens * (r() < .5 ? 3 : 7) }); });
  return { B: new Float32Array(B), G: new Float32Array(G), A: new Float32Array(A), V, P };
};

// ---------- Les programmes ----------
const PRISME = `layout(location=0) in vec4 i0; layout(location=1) in vec4 i1; layout(location=2) in vec4 i2; layout(location=3) in vec4 i3; uniform mat4 uVue; uniform float uMiroir; uniform float uSeg;
out vec3 W, N, T, L; out vec2 U; flat out vec4 vS; flat out vec4 vC; flat out vec3 vD; flat out float vF;
void main(){
  int k, c; vec2 e; int sg = int(uSeg); bool haut = gl_VertexID >= sg*6; if (haut) { k = (gl_VertexID - sg*6)/3; c = (gl_VertexID - sg*6)%3; e = vec2(c == 2 ? 1. : 0., 1.); } else { k = gl_VertexID/6; c = gl_VertexID%6; e = vec2(c == 1 || c == 2 || c == 4 ? 1. : 0., c == 2 || c == 4 || c == 5 ? 1. : 0.); }
  float f = (float(k) + e.x)/uSeg, s = floor((float(k) + .5)/uSeg*4.), a = i2.z > .5 ? f*6.283185 : s*1.5707963, h = f*4. - s; vec3 n = vec3(sin(a), 0., cos(a)), t = vec3(cos(a), 0., -sin(a)), p = i2.z > .5 ? n : n + t*(h*2. - 1.); float demi = i2.z > .5 ? 3.14159*i1.x : (mod(s, 2.) < .5 ? i1.x : i1.z);
  if (haut && c == 0) p = vec3(0.); float re = mix(1., i1.w, e.y); L = vec3(p.x*i1.x*re, e.y*i1.y, p.z*i1.z*re); U = vec2(i2.z > .5 ? f*2.*demi : h*2.*demi, L.y); vF = demi; vD = i1.xyz; vS = vec4(i2.xy, haut ? 1. : 0., i2.w); vC = i3; if (haut) n = vec3(0., 1., 0.);
  float co = cos(i0.w), si = sin(i0.w); mat3 m = mat3(co, 0., -si, 0., 1., 0., si, 0., co); W = i0.xyz + m*L; N = m*n; T = m*t; gl_Position = uVue*vec4(W.x, W.y*uMiroir, W.z, 1.);
}`;
const LUMIERES = `
uniform float uT, uGraine, uNeige, uPanne; uniform vec3 uA, uB, uC, uD, uOeil, uLune; uniform float uMiroir;
BRUIT
vec3 brume(vec3 c, vec3 p){ float d = length(p - uOeil); return mix(c, mix(uB*.8, uD, .14), 1. - exp(-max(d - 1100., 0.)*.00030)); }
// Au clic, une panne part du centre ; puis chaque fenêtre se rallume à son heure.
float courant(vec2 p, float h){ float d = length(p)*.0022, m = smoothstep(0., .25, uT*.75 - .15 - d*1.3 - h*2.4), a = uPanne - d; return m*(1. - smoothstep(0., .10, a - h*.22)*(1. - smoothstep(0., .12, a - 1.7 - d*1.4 - h*2.6))); }
float rue(vec2 p){ vec2 g = (.5 - abs(fract(p/84. + .5) - .5))*84.; g = 42. - (42. - g); return min(42. - min(g.x, 42.), 42. - min(g.y, 42.)); }
`;
const VILLE_FS = `in vec3 W, N, T, L; in vec2 U; flat in vec4 vS; flat in vec4 vC; flat in vec3 vD; flat in float vF; out vec4 o;
vec3 teinte(float h){ return h < .62 ? mix(vec3(1.,.62,.26), vec3(1.,.80,.50), h/.62) : h < .80 ? vec3(1.,.92,.78) : h < .92 ? vec3(.66,.84,1.) : h < .96 ? vec3(1.,.34,.62) : vec3(.36,1.,.86); }
float dans(vec2 e, vec2 a, vec2 b, vec2 f){ vec2 m = smoothstep(a - f, a + f, e)*(1. - smoothstep(b - f, b + f, e)); return m.x*m.y; }
// Derrière la vitre, une vraie petite pièce : un sol, un plafond, des murs, un meuble, parfois quelqu'un.
vec3 piece(vec2 e, vec3 d, vec3 t, float h, float g){
  vec3 q = vec3(e, 0.), v = vec3(d.x, d.y, max(d.z, .02))/vec3(1., 1., 1.5); vec3 k = (step(0., v) - q)/v; k.z = (1. - q.z)/v.z; float s = min(k.x, min(k.y, k.z)); vec3 p = q + v*s; vec3 mur = mix(vec3(.95,.90,.82), .55 + .45*cos(6.28*(vec3(0., .33, .67) + h1(g + 3.))), .38); vec3 c;
  if (s == k.y) c = v.y > 0. ? vec3(.96) : mix(vec3(.46,.28,.15), vec3(.60,.42,.26), step(.5, fract(p.x*5.))); else if (s == k.x) c = mur*.72; else { c = mur; float m = h1(g + 7.);
    if (m < .30) { vec2 b = (p.xy - vec2(.18, .06))/vec2(.64, .66); if (b.x > 0. && b.x < 1. && b.y > 0. && b.y < 1.) { vec2 l = vec2(b.x*13., b.y*4.); c = fract(l.y) < .14 ? vec3(.30,.18,.10) : (.45 + .4*cos(6.28*(vec3(0.,.33,.67) + h2(floor(l) + g))))*(fract(l.y) < .55 + .4*h2(floor(l) + g + 2.) ? 1. : .3); } }      // une bibliothèque
    else if (m < .62) { vec2 b = (p.xy - vec2(.30, .42))/vec2(.40, .34); if (b.x > 0. && b.x < 1. && b.y > 0. && b.y < 1.) c = min(min(b.x, 1. - b.x), min(b.y, 1. - b.y)) < .09 ? vec3(.22,.14,.08) : mix(vec3(.90,.45,.25), vec3(.18,.42,.62), smoothstep(.3, .7, b.y + .3*sin(b.x*6. + g))); }     // un tableau
    else if (p.y < .34) c = p.y > .27 ? mur*.5 : .32 + .35*cos(6.28*(vec3(.1,.4,.7) + h1(g + 11.))); }                                                                                                                                       // un canapé
  float lampe = exp(-length(p - vec3(.5, .92, .55))*1.9)*1.9 + .30; vec3 r = c*t*lampe;
  float z = .45/v.z; vec2 f = q.xy + v.xy*z; float x = .5 + .26*sin(uT*.22 + g*9.), pe = h1(g + 17.); if (pe < .34 && z < s) { vec2 a = f - vec2(x, 0.); float co = min(length((a - vec2(0., .56))*vec2(1., .92)) - .085, max(abs(a.x) - .11 - .05*smoothstep(.45, .1, a.y), a.y - .47 + a.x*a.x*4.)); if (co < 0.) r = mix(vec3(.05,.035,.03), t*.24, smoothstep(-.03, 0., co)); }      // quelqu'un passe
  if (pe > .86) { float tv = .5 + .5*bruit(vec2(uT*3.4 + g*50., g)); r = r*.25 + vec3(.30,.52,1.)*tv*(.35 + .8*exp(-length(p - vec3(.2, .3, .8))*2.)); }                                                                                 // la télévision
  float ri = h1(g + 23.)*.42; if (h1(g + 29.) < .45 && (e.x < ri || e.x > 1. - ri)) r = mix(r, t*(.42 + .20*cos(e.x*62.))*(.55 + .5*cos(6.28*(vec3(0.,.3,.6) + h1(g + 31.)))), .82); if (h1(g + 37.) < .22 && e.y > .45) r = mix(r, t*.52, .85);                                                                    // rideaux et stores
  if (h1(g + 41.) < .16) { vec2 a = (e - vec2(.5 + .22*sin(g*80.), .13)); if (length(a*vec2(1.2, 1.)) < .10 || length(a - vec2(.0, .13)) < .06 || abs(a.x - .10 - .03*sin(a.y*30.)) < .015 && a.y > 0. && a.y < .2) r = vec3(.02); }                                                                           // un chat à la fenêtre
  return r;
}
vec3 affiche(vec2 q, float g){                                                                    // les écrans géants
  float k = floor(uT/6. + g), n = floor(h1(k + floor(g))*4.), a = fract(uT/6. + g); vec3 x = uD, y = uC, c; q = q*2. - 1.;
  if (n < .5) { float r = length(q), t = atan(q.y, q.x) + uT*.25; float p = .55 + .30*cos(t*7.); c = mix(mix(uA, uB, .8), mix(x, vec3(1.,.4,.7), r), smoothstep(p + .03, p - .03, r)); c = mix(c, vec3(1.,.9,.4), smoothstep(.20, .15, r)); }
  else if (n < 1.5) { float v = sin(q.x*4. + uT*1.6 + sin(q.y*3. + uT)) + sin(q.y*6. - uT*1.2); c = mix(y, x, .5 + .5*sin(v*2.)); }
  else if (n < 2.5) { float h = floor(q.x*7.), b = h1(h + floor(uT*3.))*.9; c = q.y*.5 + .5 < b ? mix(x, y, q.y*.5 + .5) : uA*.6; c *= step(.12, fract(q.x*7.)); }
  else { float w = .5*sin(q.x*3.6 + uT*1.4); c = mix(vec3(.04,.16,.42), vec3(.06,.62,.80), smoothstep(-.04, .04, w*.5 - q.y - .1)); c = mix(c, vec3(1.,.72,.32), smoothstep(.27, .23, length(q - vec2(.3, .45)))); }
  return c*smoothstep(0., .04, a)*smoothstep(1., .96, a);
}
void main(){
  float type = vS.x, g = vS.y; vec3 V = normalize(W - uOeil), n = normalize(N), c = vC.rgb, feu = vec3(0.); vec2 u = U; if (uMiroir < 0.) { V.y = -V.y; float a = W.y + 8.; u.x += sin(W.y*.32 + uT*2.1 + W.x*.05)*.02*a + sin(W.y*.11 - uT*1.3)*.016*a; }
  float h = W.y - 7., bas = exp(-max(h, 0.)/17.), lu = max(dot(n, uLune), 0.), co = courant(W.xz, .3); vec3 lum = uC*(.15 + .55*lu) + uB*.26 + uA*.4 + vec3(1.,.58,.26)*bas*.62*co*(vS.z > .5 ? .3 : 1.); float lustre = 0.;
  if (vS.z > .5) {                                                                                // les toits
    vec2 q = L.xz, b = vD.xz - abs(q); float m = min(b.x, b.y), s = h1(g + 3.); if (type < 2.5) { c = mix(c*.35, vec3(.12,.13,.16), .7)*(.8 + .4*bruit(W.xz*1.3)); if (m < 1.) c = vC.rgb*.8;
      if (vD.x > 11. && vD.z > 11. && uNeige < .5) { float r = length(q); if (s < .16) { vec2 p = abs(q) - vec2(vD.x*.42, vD.z*.26); if (max(p.x, p.y) < 0.) feu = vec3(.06,.62,.72)*(.75 + .35*sin(q.x*1.7 + uT*1.5 + sin(q.y*1.9 + uT)))*co; else if (max(p.x, p.y) < 1.6) c = vec3(.6,.56,.5); } else if (s < .40) { c = mix(vec3(.05,.14,.05), vec3(.12,.24,.08), bruit(W.xz*.6)); if (abs(q.x + 3.*sin(q.y*.2)) < 1.4) c = vec3(.44,.38,.30); } else if (s < .52) { if (abs(r - 8.) < .7 || (abs(abs(q.x) - 2.6) < .7 && abs(q.y) < 4.) || (abs(q.y) < .7 && abs(q.x) < 2.6)) feu = vec3(.95,.85,.5)*.55*co; } } }
    c = mix(c, vec3(.86,.90,.98), uNeige*(type > 2.5 && type < 4.5 ? .3 : .92)); if (type > 5.5 && type < 6.5) feu = c*.8*co; if (type > 6.5) c = vC.rgb*.7;
  } else if (type < 2.5) {                                                                        // les façades
    float nb = max(floor(2.*vF/vS.w), 1.), cw = 2.*vF/nb, ch = type < .5 ? 7.2 : 7.8; vec2 q = vec2(u.x/cw, (u.y - (type < .5 ? 0. : .4))/ch), i = floor(q), e = q - i, f = fwidth(U.xy/vec2(cw, ch))*.6 + .002; float cote = floor(atan(n.x, n.z)*1.3 + 9.5), id = h2(i + vec2(g*7.13 + cote*3.7 + uGraine*5., g*3.1)), heure = floor(uT/(16. + 30.*h1(id*91.)) + id*7.), oc = h1(id*317. + heure*13.7); vec2 A = type < .5 ? vec2(.045, .10) : type < 1.5 ? vec2(.24, .16) : vec2(.20, .24), Bb = type < .5 ? vec2(.955, .93) : type < 1.5 ? vec2(.76, .86) : vec2(.80, .82); bool complet = U.y > vD.y - ch*.35;
    float part = vC.a, al = step(oc, part)*courant(W.xz, h1(id*77.)), m = complet ? 0. : dans(e, A, Bb, f), flou = smoothstep(.35, .9, max(f.x, f.y)); vec3 te = teinte(h1(id*53.)); float gr = .62 + .55*h1(id*29.);
    bool boutique = h < 9.5 && type > .5 && part > 0.; if (type > 1.5) c *= .82 + .3*step(.12, fract(U.y*1.1))*step(.06, fract(U.x*.55 + .5*floor(U.y*1.1)))*(1. - smoothstep(.2, .6, fwidth(U.y))) - .1; if (type > .5 && type < 1.5) c *= .80 + .28*smoothstep(.0, .14, abs(e.x - .02)) ; c *= .72 + .4*bruit(vec3(W*.09));
    vec3 vitre; { vec3 r = reflect(V, n); vitre = mix(uA*.7, uB*.8, smoothstep(-.1, .5, r.y)) + uC*.10*smoothstep(.86, 1., dot(r, uLune)); vitre += vC.rgb*(type < .5 ? .28 : .05); }
    if (boutique) { float id2 = floor(U.x/11.), hb = h2(vec2(id2, g + cote)); vec3 tb = teinte(hb); float ab = courant(W.xz, hb); vec2 s = vec2(fract(U.x/11.), U.y/9.5); if (s.y > .72 && s.y < .92) { c = mix(vec3(.8,.12,.16), vec3(.1,.4,.6), step(.5, h1(hb*9.)))*mix(1., .25, step(.5, fract(U.x*.9))) + .2; feu = c*tb*.55*ab; } else if (s.y < .70 && s.y > .06 && s.x > .06 && s.x < .94) { feu = tb*(.75 + .35*bruit(vec2(U.x*2.4, U.y*1.6)))*ab*1.05; if (abs(s.x - .5) < .04) feu *= .3; } }
    else { c = mix(c, vitre, m*(type < .5 ? 1. : .9)); lustre = m; if (al > .003 && !complet) { vec3 r; vec2 z = clamp((e - A)/(Bb - A), 0., 1.); if (max(f.x, f.y) < .22 && uMiroir > 0.) { vec3 d = vec3(dot(V, normalize(T)), V.y, dot(V, -n)); r = piece(z, d/vec3(cw*(Bb.x - A.x), ch*(Bb.y - A.y), 6.)*6., te, id, id*131.)*gr*1.55; } else r = te*gr*(.85 + .35*e.y); feu = r*m*al*1.12; if (type < .5) feu *= 1. - .75*smoothstep(.03, .0, abs(e.x - .5))*(1. - flou); } feu += teinte(.3)*al*(1. - m)*.05; }
    if (type > .5 && type < 1.5) { float p = exp(-U.y/15.)*smoothstep(.5, .1, abs(fract(U.x/(cw*2.)) - .5)*2. - .2); lum += vec3(1.,.70,.36)*p*.95*co; }                       // les projecteurs au pied des gradins
    if (part < .01) lum += vec3(1.,.62,.34)*(.25 + .75*exp(-abs(U.y - 24.)/26.))*.8;
  }
  else if (type < 3.5) { vec2 s = vec2(fract(u.x/3.6), u.y/vD.y); float v = dans(s, vec2(.10, .40), vec2(.90, .80), vec2(fwidth(U.x/3.6), .04)); feu = vec3(1.,.88,.62)*v*1.25; c = mix(vC.rgb, vec3(.9), step(.86, s.y)); if (vF < vD.z*.9) { feu = vec3(1.,.9,.7)*dans(vec2(U.x/(2.*vF), s.y), vec2(.12, .38), vec2(.88, .82), vec2(.03)); } }
  else if (type < 4.5) { vec2 q = vec2(u.x/(2.*vF), U.y/vD.y); c = vec3(.03); if (vF > 3.) { float m = dans(q, vec2(.03), vec2(.97), vec2(.01)); feu = affiche(q, g)*m*1.15*co; } }
  else if (type < 5.5) { c *= .7 + .4*bruit(W*.35); lustre = .15; }
  else if (type < 6.5) { feu = vC.rgb*(.55 + .5*smoothstep(1., .0, U.y/vD.y) + .25*step(.5, fract(U.y*.22)))*(.75 + .35*max(dot(n, -V), 0.))*co; c *= .4; }
  else if (type < 7.5) { float a = U.y/vD.y, x = U.x/(2.*vF); c = a > .52 ? mix(vec3(.03,.04,.06), vC.rgb, step(.9, a) + step(abs(x - .5), .04)) : vC.rgb; lustre = .5; if (vF < vD.z*.9) { float ph = step(abs(abs(x - .5) - .34), .11)*step(abs(a - .32), .14); feu = (dot(n, vec3(sin(g), 0., cos(g))) > .3 ? vec3(1.,.96,.84)*1.5 : vec3(1.,.07,.04)*1.2)*ph; } }
  else { float a = U.y/vD.y; c = vC.rgb; if (a > .35 && fract(U.x*.28) > .3 && a < .75) feu = vec3(1.,.82,.5)*.95; }
  vec3 r = reflect(V, n); vec3 k = c*lum + feu + uC*lustre*pow(max(dot(r, uLune), 0.), 60.)*.7; k += uB*.16*pow(1. - max(dot(n, -V), 0.), 4.)*(1. + lustre*2.); if (uMiroir < 0.) k *= smoothstep(520., 60., W.y); o = vec4(brume(k, W), 1.);
}`;
const SOL_FS = `in vec3 W, N, T, L; in vec2 U; flat in vec4 vS; flat in vec4 vC; flat in vec3 vD; flat in float vF; out vec4 o; uniform vec2 uParc[2];
void main(){
  float r = length(W.xz), co = courant(W.xz, .35); vec3 c, feu = vec3(0.); vec3 lum = uC*.22 + uB*.14 + uA*.4;
  if (vS.z < .5) { c = vec3(.34,.32,.32)*(.7 + .5*step(.06, fract(U.x*.12 + .5*floor(W.y*.5)))*step(.10, fract(W.y*.5))); lum += vec3(1.,.72,.4)*.35*co; }
  else { vec2 p = W.xz, b = (fract(p/84. + .5) - .5)*84., a = 42. - abs(b); vec2 id = floor(p/84. + .5); float d = min(a.x, a.y), autre = max(a.x, a.y), le = a.x < a.y ? b.y : b.x, fw = fwidth(d) + .02; bool quai = r > 306., parc = false; for (int i = 0; i < 2; i++) if (id == uParc[i]) parc = true;
    vec2 l = vec2(abs(fract((le + 21.)/42. + .5) - .5)*42., d - 12.); float pool = exp(-dot(l, l)/150.);
    if (quai) { c = mix(vec3(.30,.27,.26), vec3(.38,.34,.31), step(.5, fract(atan(p.y, p.x)*90.)))*(.8 + .3*bruit(p*.7)); if (r > 333.) c = vec3(.5,.48,.46); float t = atan(p.y, p.x)*14.3239; pool = exp(-(pow((fract(t + .5) - .5)*23., 2.) + pow(r - 333., 2.))/160.)*.9; }
    else if (d < 10.) { c = vec3(.085,.085,.10)*(.85 + .3*bruit(p*2.1)); if (autre < 10.) c *= 1.1; else { float ligne = smoothstep(fw, 0., abs(d - .5) - .22) + smoothstep(fw, 0., abs(d - 4.9) - .16)*step(.5, fract(le/7.)); c = mix(c, vec3(.75,.62,.30), clamp(ligne, 0., 1.)*.7); if (autre > 11. && autre < 16. && fract(d/1.7) > .45) c = mix(c, vec3(.75), .75); } c += vec3(1.,.62,.30)*.07*bruit(p*vec2(.5, 3.) + 4.); }
    else if (d < 14.) c = vec3(.30,.28,.28)*(.8 + .25*step(.08, fract(p.x*.4))*step(.08, fract(p.y*.4)));
    else if (parc) { c = mix(vec3(.05,.13,.05), vec3(.12,.24,.08), bruit(p*.35)); float e = length(b - vec2(6., 0.)); if (e < 13. || abs(abs(b.x) - abs(b.y)) < 1.4 && e > 15.) c = e < 13. ? vec3(.02,.05,.09) : vec3(.46,.38,.28); if (e < 13.) { feu = uC*.16*pow(bruit(p*vec2(.5, 2.2) + vec2(0., uT*.8)), 3.) + vec3(1.,.65,.3)*.25*pow(bruit(p*vec2(.35, 1.9) - vec2(uT*.4, 0.)), 5.)*co; } else if (e < 15.) c = vec3(.5,.45,.38); }
    else c = vec3(.16,.15,.17)*(.8 + .3*bruit(p*.8));
    c = mix(c, vec3(.82,.87,.96), uNeige*(d < 10. && !quai ? .22 : .85)*(.7 + .4*bruit(p*.5))); lum += vec3(1.,.64,.30)*(pool*1.6 + .16)*co; }
  o = vec4(brume(c*lum + feu, W), 1.);
}`;

CREATIONS.push({
  id: 'metropole', nom: 'La ville illuminée', envie: 'Je veux la ville illuminée', autre: 'Rebâtir la ville', teinte: '#ffb35c', pastille: 'd', maitresse: true, largeur: 744, hauteur: 816, repos: 5,
  astuce: 'Glisse pour survoler l’île, clique pour couper le courant.',
  palettes: { nuit: pal('Nuit claire', [.02,.035,.11], [.12,.20,.42], [.62,.78,1], [1,.62,.24]), soir: pal('Dernière lueur', [.09,.05,.17], [.50,.20,.26], [1,.72,.62], [1,.52,.20]), neon: pal('Néons', [.05,.01,.13], [.38,.10,.52], [.36,.90,1], [1,.22,.62]), neige: pal('Nuit de neige', [.05,.08,.15], [.26,.33,.46], [.82,.90,1], [1,.70,.36]) },
  source: VILLE_FS.trim(),
  preparer(gl, outils) {
    const { programme, plein, VS_PLEIN, ENTETE, communs, vide, BRUIT } = outils, TETE = `#version 300 es
precision highp float; precision highp int;` + LUMIERES.replace('BRUIT', BRUIT);
    const VT = `#version 300 es
precision highp float; precision highp int;
`, ville = programme(VT + PRISME, TETE + VILLE_FS), sol = programme(VT + PRISME, TETE + SOL_FS);
    const ciel = programme(VS_PLEIN, ENTETE + `uniform vec3 uDroite, uHaut, uAvant, uLune; uniform float uNeige; void main(){ vec2 e = uv*2. - 1.; vec3 d = normalize(uAvant*3.06 + uDroite*e.x*.9114 + uHaut*e.y); float y = max(d.y, 0.), a = atan(d.x, d.z); vec3 c = mix(uB*.95, uA*1.1, smoothstep(0., .34, y)); c = mix(c, mix(uB*.95, uD, .20), .9*exp(-y*13.)); float n = fbm(vec3(d.xz/(y + .16)*1.2 + vec2(uT*.012, 0.), 2.)); c = mix(c, uB*.75 + uD*.12*exp(-y*6.), smoothstep(.48, .78, n)*(.55 + .4*uNeige)*smoothstep(0., .08, y));
      vec3 p = d*105., i = floor(p); float h = h3(i); if (h > .975) c += uC*smoothstep(.22, 0., length(fract(p) - .5))*(h - .975)*34.*smoothstep(.06, .25, y)*(.7 + .3*sin(uT*2. + h*900.))*(1. - uNeige)*smoothstep(.7, .4, n);
      float l = dot(d, uLune), r = sqrt(max(1. - l*l, 0.)); if (l > 0.) { vec3 X = normalize(cross(vec3(0.,1.,0.), uLune)), Y = cross(uLune, X); vec2 q = vec2(dot(d, X), dot(d, Y))/.030; float m = smoothstep(1.03, .97, length(q)); c = mix(c, vec3(1.,.96,.86)*(.60 + .30*smoothstep(.35, .65, fbm(q*1.6 + 3.)) - .22*dot(q, q)*.4), m*(1. - .8*uNeige)); c += mix(uC, vec3(1.,.9,.7), .5)*(.42*exp(-r*17.) + .13*exp(-r*4.)); }
      // L'autre rive, au loin.
      float s = floor(a*96.), hs = h1(s + 3.), ht = .004 + .017*hs*hs*bruit(vec2(a*3. + 5., 1.)) + .013*exp(-pow((bruit(vec2(a*2.3, 4.)) - .7)*6., 2.)); if (d.y < ht && d.y > -.03) { vec2 w = vec2(a*96.*4., d.y*760.); vec3 b = mix(uA, uB, .38); b += mix(uD, vec3(1.,.85,.6), .4)*.62*step(.82, h2(floor(w)))*smoothstep(.5, .3, abs(fract(w.x) - .5)); c = mix(c, b, .82); } o = vec4(c*smoothstep(-.3, 1.4, uT), 1.); }`);
    const eau = programme(VT + 'uniform mat4 uVue; out vec3 W; void main(){ vec2 a = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; W = vec3(a.x*9000., 0., a.y*9000.); gl_Position = uVue*vec4(W, 1.); }', TETE + `in vec3 W; out vec4 o; void main(){ vec3 V = normalize(W - uOeil); float d = length(W - uOeil), f = 1./(1. + max(d - 700., 0.)*.0025); vec2 p = W.xz; vec2 g = (vec2(bruit(vec3(p*.055, uT*.5)), bruit(vec3(p*.055 + 40., uT*.5))) - .5)*.34*f + (vec2(bruit(vec3(p*.19, uT*.9)), bruit(vec3(p*.19 + 40., uT*.9))) - .5)*.24*f; vec3 n = normalize(vec3(g.x, 1., g.y)), r = reflect(V, n); float k = .30 + .62*pow(1. - max(-V.y, 0.), 2.2); vec3 c = mix(uA*.5, uB*.42, k*smoothstep(-.1, .4, 1. - r.y)); c += mix(uC, vec3(1.,.9,.7), .5)*(pow(max(dot(r, uLune), 0.), 260.)*.75 + pow(max(dot(r, uLune), 0.), 16.)*.12); float ri = length(p), on = exp(-max(ri - 338., 0.)*.020); c += uD*.17*on*smoothstep(.42, .75, bruit(vec3(p*.13, uT*.7)))*courant(p*.9, .3); c = mix(c, uC*.6, .5*smoothstep(3.5, 0., abs(ri - 340. - 2.*bruit(vec3(p*.2, uT)))));
      float al = 1. - k*.95*smoothstep(1500., 700., d); al = clamp(al + (n.x + n.z)*.55, 0., 1.); al = mix(al, 1., smoothstep(1200., 1900., d)); o = vec4(brume(c, W)*al, al); }`);
    const halos = programme(VT + 'layout(location=0) in vec4 i0; layout(location=1) in vec4 i1; uniform mat4 uVue; uniform vec3 uX, uY; uniform float uMiroir; out vec2 q; out vec4 K; out vec3 W; void main(){ vec2 a = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; q = a; K = i1; W = i0.xyz; vec3 p = i0.xyz; p.y *= uMiroir; if (uMiroir < 0.) a.y *= 1.8; gl_Position = uVue*vec4(p + (uX*a.x + uY*a.y)*i0.w, 1.); gl_Position.z -= .0015*gl_Position.w; }', TETE + 'in vec2 q; in vec4 K; in vec3 W; out vec4 o; void main(){ float r = length(q), a = exp(-r*r*38.)*1.5 + .36*exp(-r*3.6); a *= smoothstep(1., .75, r); float cl = K.w >= 1. ? .15 + .85*smoothstep(.0, .3, sin(uT*2.6 + K.w*9.)) : 1.; if (uMiroir < 0.) a *= .55; float d = length(W - uOeil); o = vec4(K.rgb*a*cl*(K.w < -.5 ? 1. : courant(W.xz, .2))*exp(-max(d - 1000., 0.)*.0009), 0.); }');
    const arbres = programme(VT + 'layout(location=0) in vec4 i0; layout(location=1) in vec4 i1; uniform mat4 uVue; uniform vec3 uX, uY, uZ; out vec2 q; out vec3 W; out vec2 K; void main(){ vec2 a = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; q = a*1.15; K = i1.xy; W = i0.xyz + vec3(0., i0.w*1.5, 0.) + (uX*q.x + vec3(0.,1.,0.)*q.y*1.3)*i0.w; gl_Position = uVue*vec4(W, 1.); }', TETE + `in vec2 q; in vec3 W; in vec2 K; out vec4 o; uniform vec3 uX, uY, uZ; void main(){ float r = length(q), f = fbm(q*3.2 + K.x*3.); if (r > .72 + .42*f) { if (abs(q.x) < .09 && q.y < 0.) { o = vec4(vec3(.12,.08,.06), 1.); return; } discard; } vec3 n = normalize(uX*q.x + uY*q.y + uZ*.7 + (f - .5)*1.3); vec3 c = mix(mix(vec3(.05,.15,.05), vec3(.16,.30,.08), K.y), vec3(.85,.9,1.), uNeige*.8*smoothstep(-.1, .6, n.y)); vec3 k = c*(uC*(.18 + .6*max(dot(n, uLune), 0.)) + uB*.25 + vec3(1.,.62,.3)*(.55 - .4*q.y)*courant(W.xz, .3)); vec2 g = floor(q*7. + K.x); float h = h2(g); if (h > .86) k += (h > .95 ? uC : uD)*smoothstep(.34, .05, length(fract(q*7. + K.x) - .5))*(.6 + .5*sin(uT*2. + h*200.))*courant(W.xz, h1(h*60.)); o = vec4(brume(k*(.6 + .6*f), W), 1.); }`);
    const rayon = programme(VT + 'uniform mat4 uVue; uniform vec3 uDe, uVers, uOeil; out vec2 q; void main(){ vec2 a = vec2(gl_VertexID&1, (gl_VertexID>>1)*2 - 1); q = a; vec3 n = normalize(cross(uVers, uOeil - uDe)); gl_Position = uVue*vec4(uDe + uVers*a.x*620. + n*a.y*(2. + 60.*a.x), 1.); }', TETE + 'in vec2 q; out vec4 o; void main(){ o = vec4(mix(uC, vec3(1.), .3)*.34*exp(-q.x*3.)*pow(max(1. - q.y*q.y, 0.), 2.)*courant(vec2(0.), .3), 0.); }');
    const flocons = programme(VT + `uniform mat4 uVue; uniform vec3 uX, uY; uniform float uT; ${BRUIT} out vec2 q; out float vA; void main(){ float i = float(gl_InstanceID); vec2 a = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; q = a; vec3 p = vec3(h1(i) - .5, h1(i + 3.), h1(i + 7.) - .5)*vec3(1100., 480., 1100.); p.y = mod(p.y - uT*(16. + 16.*h1(i + 9.)), 480.); p.xz += 14.*vec2(sin(uT*.6 + i), cos(uT*.5 + i*1.7)); vA = smoothstep(0., 40., p.y)*smoothstep(480., 420., p.y); gl_Position = uVue*vec4(p + (uX*a.x + uY*a.y)*(1.2 + 1.6*h1(i + 5.)), 1.); }`, VT + 'in vec2 q; in float vA; out vec4 o; void main(){ float a = smoothstep(1., .2, length(q))*vA*.75; o = vec4(vec3(.92,.95,1.)*a, a); }');
    const lot = (n, tampon = gl.createBuffer(), vao = gl.createVertexArray()) => { gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); for (let i = 0; i < n; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, n * 16, i * 16); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null); return { vao, n: 0, mettre(d, usage) { gl.bindVertexArray(null); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); gl.bufferData(gl.ARRAY_BUFFER, d, usage); this.n = d.length / (n * 4); } }; };
    const murs = lot(4), lampes = lot(2), feuillage = lot(2), mobiles = lot(4), phares = lot(2), ile = lot(4); { const l = []; volume(l, 0, 0, 0, 0, R, SOL, R, METAL, [.3, .3, .3], { rond: 1 }); ile.mettre(new Float32Array(l), gl.STATIC_DRAW); }
    let cite = null, bati = null; const prismes = (l, seg = 24) => { gl.bindVertexArray(l.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, seg * 9, l.n); }, points = l => { gl.bindVertexArray(l.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, l.n); };
    let vol = [0, 0]; const doux = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, BLANC = [[.75, .76, .80], [.10, .11, .14], [.46, .08, .08], [.10, .18, .36], [.42, .44, .48]];
    return (t, o) => {
      const g = o.graine || 0; if (bati !== g) { cite = batir(g + 3); bati = g; murs.mettre(cite.B, gl.STATIC_DRAW); lampes.mettre(cite.G, gl.STATIC_DRAW); feuillage.mettre(cite.A, gl.STATIC_DRAW); }
      const u = communs(t, o, this.palettes[o.palette]); vol = [0, 1].map(i => vol[i] + (u.uSouris[i] - vol[i]) * (t < .1 ? 1 : .05));
      const lacet = -u.uAngle[0] * 1.1 - .30 + .16 * Math.sin(t * .07) - vol[0] * .10, tang = Math.max(.07, Math.min(1.45, .175 + u.uAngle[1] * .8 - vol[1] * .05)), D = 1080 + 420 * (1 - doux(t / 5)) ** 2, vise = [0, 84, 0], oeil = plus(vise, [Math.sin(lacet) * Math.cos(tang) * D, Math.sin(tang) * D, Math.cos(lacet) * Math.cos(tang) * D]), vue = produit(perspective(3.06, 576 / 632, 30, 14000), regard(oeil, vise));
      const av = unite(moins(vise, oeil)), dr = unite(croix(av, [0, 1, 0])), ha = croix(dr, av), lune = unite([.11, .112, -.98]); Object.assign(u, { uVue: vue, uOeil: oeil, uLune: lune, uX: dr, uY: ha, uZ: av.map(v => -v), uSeg: 24, uNeige: o.palette === 'neige' ? 1 : 0, uPanne: u.uClic[2] < 12 ? u.uClic[2] * 1.1 : 99 });
      // Tout ce qui roule, vogue ou vole.
      const M = [], H = [], ici = (x, y, z, a) => { const s = Math.sin(a), c = Math.cos(a); return (d, l) => [x + s * d + c * l, y, z + c * d - s * l]; };
      const auto = (x, y, z, a, v) => { const f = ici(x, y + 1.3, z, a); volume(M, x, y, z, a, 1.7, 2.8, 3.7, AUTO, v.taxi ? [.95, .62, .08] : BLANC[v.g % 5 | 0], { g: a }); lueur(H, ...f(5.5, 0), 6, [.62, .58, .46], -1); lueur(H, ...f(-4, 0), 3.4, [.70, .05, .03], -1); };
      for (const v of cite.V) { const s = ((v.s + t * v.v / (2 * v.L)) % 1 * 2 - 1) * v.L * v.sens; v.axe ? auto(s, SOL, v.l, v.sens * Math.PI / 2, v) : auto(-v.l + 0, SOL, s, v.sens > 0 ? 0 : Math.PI, v); }
      for (const v of cite.P) { const s = 345 + ((v.s + t * .022) % 1) * 900, e = v.sens > 0 ? s : 1590 - s, [px, pz] = v.p; auto(px * e - pz * v.l, 18, pz * e + px * v.l, Math.atan2(px, pz) + (v.sens > 0 ? 0 : Math.PI), v); }
      for (const [n0, sens] of [[.2, 1], [1.8, 1], [3.6, 1], [5, 1]]) for (let i = 0; i < 6; i++) { const a = n0 + t * .085 * sens - i * .099, x = Math.cos(a) * (R - 15), z = Math.sin(a) * (R - 15); volume(M, x, SOL + 17.4, z, Math.PI / 2 - a, 15, 6.6, 3.1, RAIL, [.62, .66, .72]); if (!i) lueur(H, Math.cos(a + .055) * (R - 15), SOL + 20, Math.sin(a + .055) * (R - 15), 11, [1, .92, .70], -1); }
      for (let i = 0; i < 5; i++) { const a = 1.1 + i * 1.37 + t * .012 * (i % 2 ? -1 : 1.3), rr = 405 + 42 * ((i * 7) % 4), x = Math.cos(a) * rr, z = Math.sin(a) * rr, c = -a + (i % 2 ? Math.PI : 0), f = ici(x, 14, z, c), y = Math.sin(t * .9 + i) * .4; volume(M, x, y - 1, z, c, 5.4, 5.5, 17, METAL, [.72, .74, .80]); volume(M, x, y + 4.5, z, c, 4, 4.2, 11, COQUE, [.80, .80, .84]); volume(M, x, y + 8.7, z, c, 2.8, 3, 5, COQUE, [.80, .80, .84]); lueur(H, ...f(15, 0), 8, [1, .86, .58], -1); lueur(H, ...f(-14, 0), 5, [1, .1, .06], -1); }
      { const a = -t * .10 + 1.2, x = Math.cos(a) * 215, z = Math.sin(a) * 215, f = ici(x, 262, z, -a + Math.PI); volume(M, x, 258, z, -a + Math.PI, 2.6, 5, 6, METAL, [.20, .24, .34]); volume(M, ...f(-10, 0), -a + Math.PI, .7, 1.4, 6, METAL, [.20, .24, .34]); volume(M, x, 264, z, t * 19, .5, .4, 12, METAL, [.5, .5, .55]); lueur(H, x, 257, z, 9, [1, 1, 1], -1); lueur(H, ...f(-15, 0), 7, Math.sin(t * 7) > 0 ? [1, .1, .1] : [.1, .1, .1], -1); }
      mobiles.mettre(new Float32Array(M), gl.DYNAMIC_DRAW); phares.mettre(new Float32Array(H), gl.DYNAMIC_DRAW);

      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); ciel.utiliser({ ...u, uDroite: dr, uHaut: ha, uAvant: av }); plein();
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const scene = m => { gl.disable(gl.BLEND); ville.utiliser({ ...u, uMiroir: m }); prismes(murs); prismes(mobiles); }, feux = m => { gl.enable(gl.BLEND); gl.depthMask(false); halos.utiliser({ ...u, uMiroir: m }); points(lampes); points(phares); gl.depthMask(true); };
      scene(-1); feux(-1); eau.utiliser({ ...u, uMiroir: 1 }); gl.bindVertexArray(vide); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disable(gl.BLEND);          // le reflet, puis l'eau par-dessus
      sol.utiliser({ ...u, uMiroir: 1, uSeg: 96, 'uParc[0]': PARC[0], 'uParc[1]': PARC[1] }); prismes(ile, 96); scene(1); arbres.utiliser({ ...u, uMiroir: 1 }); points(feuillage); feux(1); gl.depthMask(false);
      for (const k of [0, 1]) { const a = t * .22 + k * Math.PI * .9; rayon.utiliser({ ...u, uDe: [0, 292, 0], uVers: unite([Math.cos(a), .34 + .1 * Math.sin(t * .3 + k), Math.sin(a)]) }); gl.bindVertexArray(vide); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      if (u.uNeige) { flocons.utiliser(u); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 900); }
      gl.depthMask(true); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    };
  },
});
}
