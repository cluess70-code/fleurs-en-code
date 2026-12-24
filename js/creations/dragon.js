// Création : un dragon qui serpente dans les nuages. Corps, tête, crinière et griffes suivent une même courbe 3D.
{
const COURBE = `
uniform float uT, uNe, uGraine, uGueule; uniform vec2 uAngle, uSouris; uniform vec3 uK[11];
// L'échine passe par onze points (Catmull-Rom), et une onde la parcourt de la tête à la queue.
vec3 echine(float s){
  float u = s + (1. - uNe)*1.25, f = min(u, 1.)*8.; int i = int(clamp(floor(f), 0., 7.)); float x = f - float(i);
  vec3 a = uK[i], b = uK[i+1], c = uK[i+2], d = uK[i+3];
  vec3 p = .5*(2.*b + (c-a)*x + (2.*a - 5.*b + 4.*c - d)*x*x + (3.*b - a - 3.*c + d)*x*x*x);
  if (u > 1.) p += normalize(uK[10] - uK[8])*(u - 1.)*1000.;
  float o = u*15. - uT*1.5, k = 4. + 11.*smoothstep(0., .3, s);
  return p + vec3(.25*cos(o), sin(o), .8*cos(o))*k + vec3(6.*sin(uT*.5), 7.*sin(uT*.8), 0.);
}
void repere(float s, out vec3 C, out vec3 T, out vec3 U, out vec3 S){          // T vers la tête, U vers le dos
  C = echine(s); T = normalize(echine(s - .008) - echine(s + .008));
  vec3 r = vec3(0., .88, .48); U = normalize(r - T*dot(r, T)); S = cross(T, U);
}
float rayon(float s){ return mix(23., 47., smoothstep(0., .34, s))*pow(max(1. - s*.985, 0.), .62); }
vec3 machoire(vec3 p){ float a = -uGueule; p -= vec3(30., -7., 0.); p.xy = mat2(cos(a), sin(a), -sin(a), cos(a))*p.xy; return p + vec3(30., -7., 0.); }
vec3 tourner(vec3 p){
  float l = -uAngle.x + uSouris.x*.22 + .06*sin(uT*.3), g = clamp(uAngle.y, -1.1, 1.1) + uSouris.y*.14;
  p.xz = mat2(cos(l), sin(l), -sin(l), cos(l))*p.xz; p.yz = mat2(cos(g), sin(g), -sin(g), cos(g))*p.yz; return p;
}
vec4 ecran(vec3 p){ float f = 1000./(1000. - p.z); return vec4(p.x*f/288., p.y*f/316., -p.z/900., 1.); }
`;
const CORPS = `
float bosse(float x, float c, float l){ x = (x - c)*l; return exp(-x*x); }
vec3 surface(vec2 a){
  float an = a.y*3.14159, co = cos(an), si = sin(an), x = clamp(a.x, 0., 1.); vec3 C, T, U, S, p;
  if (uPiece < .5) { repere(x, C, T, U, S); return C + (U*co + S*si)*rayon(x); }              // corps
  repere(0., C, T, U, S);
  if (uPiece < 1.5) {                                                                          // crâne et museau
    float bout = sqrt(clamp(1. - pow(max(x - .86, 0.)/.14, 2.), 0., 1.))*sqrt(clamp((x + .02)/.10, 0., 1.));
    float h = mix(25., 11., smoothstep(.36, .64, x)) + 8.*bosse(x, .36, 8.) + 7.*bosse(x, .86, 10.);
    float b = mix(20., 4., smoothstep(.05, .34, x)), l = mix(25., 14., smoothstep(.34, .64, x)) + 5.*bosse(x, .88, 9.) + 4.*bosse(x, .34, 9.);
    p = vec3(x*112. - 6., (co > 0. ? co*h : co*b)*bout, si*l*bout);
  } else {                                                                                     // mâchoire
    float bout = sqrt(clamp(1. - pow(max(x - .8, 0.)/.2, 2.), 0., 1.));
    p = machoire(vec3(26. + x*66., -9. + (co > 0. ? co*2. : co*mix(11., 6., x))*bout, si*mix(19., 10., x)*bout));
  }
  return C + (T*p.x + U*p.y + S*p.z)*1.12;
}`;
const VS = `#version 300 es
precision highp float; layout(location=0) in vec2 a; uniform float uPiece; out vec2 q; out vec3 N; out float vR;
${COURBE}${CORPS}
void main(){
  float e = uPiece < .5 ? .004 : .015;
  vec3 n = cross(surface(a + vec2(e, 0.)) - surface(a - vec2(e, 0.)), surface(a + vec2(0., .03)) - surface(a - vec2(0., .03)));
  q = a; N = tourner(n); vR = rayon(a.x); gl_Position = ecran(tourner(surface(a)));
}`;
const FS = `#version 300 es
precision highp float; in vec2 q; in vec3 N; in float vR; out vec4 o; uniform float uPiece, uT, uFeu; uniform vec3 uA, uB, uC, uD;
// Des écailles en arcs : chaque rang recouvre le suivant. Rend (lumière de l'écaille, liseré).
vec2 ecailles(vec2 p){
  vec2 m = vec2(0.);
  for (float k = 1.; k >= 0.; k--) {
    float r = floor(p.x) + k; vec2 f = vec2(p.x - r, fract(p.y + mod(r, 2.)*.5) - .5); float d = length(vec2(min(f.x, 0.)*.2 + max(f.x, 0.)*.62, f.y*1.02));
    if (d < .56) m = vec2(.45 + .55*smoothstep(-.2, .8, f.x + .3*(1. - 4.*f.y*f.y)), smoothstep(.40, .52, d));
  }
  return m;
}
void main(){
  vec3 n = normalize(N); if (n.z < 0.) n = -n;
  float an = q.y*3.14159, bas = -cos(an), jour = max(dot(n, normalize(vec3(.35, .75, .55))), 0.), contre = pow(1. - n.z, 2.2);
  vec2 e = uPiece < .5 ? ecailles(vec2(-q.x*66., q.y*7.)) : ecailles(vec2(-q.x*10., q.y*7.));
  vec3 c = mix(uA, uB, e.x*e.x)*1.25 + mix(uB, uC, .55)*e.y*.55;
  if (uPiece < .5) {
    c = mix(c, uC*.62, smoothstep(.62, .2, abs(q.y))*.30*e.x);                                // reflet doré sur le dos
    float v = smoothstep(.42, .56, bas), pl = fract(q.x*78.);
    c = mix(c, uC*(.40 + .55*smoothstep(0., .6, pl))*mix(1., .35, smoothstep(.90, 1., pl)), v);   // plaques du ventre
  } else if (uPiece < 1.5) {
    float s = q.x, k = abs(q.y);
    c = mix(c, uC*.85, smoothstep(.47, .52, k)*smoothstep(.62, .56, k)*step(.28, s));          // babines
    c = mix(c, vec3(.34, .03, .03), smoothstep(.60, .64, k)*step(.28, s));                     // palais
    c = mix(c, uC, smoothstep(.05, .02, abs(k - .20 - .25*abs(s - .40)))*step(abs(s - .40), .13));   // arcade
    vec2 y = vec2((s - .43)*13.5, (k - .315)*11.); float d = length(y);
    c = mix(c, vec3(.02), smoothstep(1.35, 1.1, d)); c = mix(c, vec3(1., .86, .30)*1.3, smoothstep(1., .8, d)); c = mix(c, vec3(.05, 0., 0.), smoothstep(.34, .2, abs(y.x))*step(d, .9));
    c = mix(c, vec3(.03, .0, .0), smoothstep(.055, .03, length(vec2(s - .915, (k - .20)*.5))));   // naseau
    if (d < 1.) { o = vec4(c, 1.); return; }
  } else { c = mix(c, uC*.7, smoothstep(.40, .60, bas)); c = mix(c, vec3(.55, .07, .06), smoothstep(-.1, -.5, bas)); }
  c = c*(.34 + 1.35*jour) + uD*contre*.9;
  if (uPiece > .5) c += vec3(1., .45, .12)*uFeu*.45*smoothstep(.3, 1., q.x);
  o = vec4(c, 1.);
}`;
// Cornes, crinière, pattes, griffes, dents et moustaches : des tubes effilés accrochés à l'échine.
const VS_BRIN = `#version 300 es
precision highp float; layout(location=0) in vec2 a; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec2 i3;
out vec3 N; out float vX, vT;
${COURBE}
void main(){
  vec3 A = i0.xyz, B = i1.xyz, D = i2.xyz, C, T, U, S; float x = a.x, an = a.y*3.14159, h = fract(sin(dot(i0, vec4(12.9, 78.2, 37.7, 9.1)))*4375.5);
  vec3 p = mix(mix(A, B, x), mix(B, D, x), x), t = normalize(mix(B - A, D - B, x) + 1e-4);
  p += i2.w*x*x*vec3(.5*cos(uT*1.7 + h*6. - x*2.), sin(uT*2.1 + h*6. - x*3.4), cos(uT*1.6 + h*9. - x*3.));
  vec3 v = normalize(cross(t, abs(t.z) < .8 ? vec3(0., 0., 1.) : vec3(0., 1., 0.))), w = cross(t, v), n = v*cos(an) + w*sin(an);
  p += n*mix(i0.w, i1.w, x)*sqrt(clamp((1. - x)*14., 0., 1.));
  if (i3.x < 0.) p = machoire(p);
  float s = max(i3.x, 0.); repere(s, C, T, U, S); float k = s < .001 ? 1.12 : 1.;
  N = tourner(T*n.x + U*n.y + S*n.z); vX = x; vT = i3.y; gl_Position = ecran(tourner(C + (T*p.x + U*p.y + S*p.z)*k));
}`;
const FS_BRIN = `#version 300 es
precision highp float; in vec3 N; in float vX, vT; out vec4 o; uniform vec3 uA, uB, uC, uD;
void main(){
  vec3 n = normalize(N); if (n.z < 0.) n = -n;
  vec3 c = vT < .5 ? uC*(.55 + .5*vX)*(.85 + .15*sin(vX*40.)) : vT < 1.5 ? mix(uD*.55, uC, vX*vX) : vT < 2.5 ? vec3(1., .96, .86) : mix(uA, uB, .4 + .6*abs(sin(vX*22.)));
  o = vec4(c*(.50 + 1.*max(dot(n, normalize(vec3(.35, .75, .55))), 0.)) + uD*pow(1. - n.z, 2.)*.5, 1.);
}`;
const FOND = `
float nuage(vec2 p, float k){ vec2 q = p*vec2(.0046, .0105) + vec2(uT*(.012 + .01*k) + k*7. + uGraine, k*3.); return fbm(q + 1.1*vec2(fbm(q*1.7 + 3.), fbm(q*1.5 + 8.))); }
void main(){
  vec2 p = P, l = p - vec2(338. - uSouris.x*7., 236. - uSouris.y*5.); float r = length(l), ne = smoothstep(0., 1.4, uT);
  vec3 c = mix(uA*.55, mix(uA*.9, uD*.5, .22), smoothstep(60., 600., p.y));
  vec2 g = floor(p/9.); float n = h2(g + 3.); c += uC*step(.972, n)*smoothstep(.32, 0., length(fract(p/9.) - .5))*.5*smoothstep(380., 60., p.y);
  float d = smoothstep(171., 167., r); vec3 as = mix(uD, uC, smoothstep(150., -170., l.y)*.6)*(.95 + .25*fbm(l*.018 + 3.));
  c = mix(c, as, d); c += uD*(exp(-max(r - 168., 0.)/16.)*.34 + exp(-max(r - 168., 0.)/110.)*.20)*(1. - d);
  for (float k = 0.; k < 3.; k++) {                                              // bancs de nuages ourlés de lumière
    float f = nuage(p, k), se = .60 - .20*smoothstep(150. + 90.*k, 610., p.y), m = smoothstep(se, se + .10, f);
    float ou = smoothstep(se + .10, se, f)*m*4.;
    c = mix(c, mix(uA*1.25, uD*.42, .06 + .10*k) + mix(uD, uC, .4)*ou*.26, m*.88);
  }
  o = vec4(c*ne, 1.);
}`;
const BRUME = `
void main(){                                                                      // un voile de nuages passe devant
  vec2 p = P; vec2 q = p*vec2(.005, .012) + vec2(-uT*.035, 4. + uGraine); float f = fbm(q + fbm(q*1.8 + 2.));
  float m = smoothstep(.40, .74, f + .30*smoothstep(500., 640., p.y))*smoothstep(400., 610., p.y);
  o = vec4(mix(mix(uA*1.2, uD, .35)*.7, mix(uD, uC, .4)*.8, smoothstep(.62, .40, f)*.6), m*.72*smoothstep(0., 1.4, uT));
}`;
const VS_FEU = `#version 300 es
precision highp float; precision highp int; uniform vec3 uClic; out vec2 q; out float vV, vH;
${COURBE}
BRUIT
float souffle(float t){ float c = uT - uClic.z, m = mod(t, 12.); return max(step(7.2, m)*step(m, 9.6)*step(5., t), step(c + .15, t)*step(t, c + 2.4)); }
void main(){
  float i = float(gl_InstanceID), vie = .75 + .45*h1(i + 3.), ph = uT/vie + h1(i), x = fract(ph), n = floor(ph), ne = uT - x*vie; bool br = i > 219.;
  vec3 C, T, U, S; repere(0., C, T, U, S); vec2 k = vec2(gl_VertexID&1, gl_VertexID>>1)*2.-1.; q = k; vH = h1(i + n*3.);
  vec3 e = vec3(h1(i + n*7.), h1(i*2. + n*5. + 1.), h1(i*3. + n)) - .5;
  vec3 p = C + (T*70. - U*13.)*1.12; T = normalize(T - U*.12);
  p += T*(250.*x - 40.*x*x) + (U*e.x + S*e.y)*(10. + 120.*x*x) + vec3(0., 60.*x*x, 0.); float s = (5. + 26.*x)*(.7 + .7*vH)*souffle(ne);
  vV = x;
  if (br) {                                                                       // braises qui montent
    float v = 18. + 30.*h1(i + 1.), y = mod(uT*v + 700.*h1(i + 2.), 700.); p = vec3(620.*(h1(i + 4. + floor((uT*v + 700.*h1(i + 2.))/700.)) - .5) + 20.*sin(uT + i), y - 350., 60.*e.z); s = 1.6 + 1.6*vH; vV = -1.;
  }
  gl_Position = ecran(tourner(p)); gl_Position.xy += k*s/vec2(288., 316.);
}`;
const FS_FEU = `#version 300 es
precision highp float; in vec2 q; in float vV, vH; out vec4 o; uniform vec3 uC, uD;
void main(){
  float r = length(q); if (r > 1.) discard; if (vV < 0.) { o = vec4(mix(uD, uC, vH), .7*(1. - r)); return; }
  vec3 c = mix(vec3(1., .95, .70), vec3(1., .55, .12), smoothstep(0., .35, vV)); c = mix(c, vec3(.85, .13, .04), smoothstep(.3, .9, vV)); o = vec4(c, (1. - r)*(1. - vV)*.62);
}`;

// Tout ce qui dépasse du corps. Chaque brin : départ, milieu et bout dans le repère de l'échine (avant, haut, côté).
function parer(graine) {
  const r = Moteur.hasard(graine + 5), l = [], j = a => (r() * 2 - 1) * a, R = s => (23 + 24 * Math.min(1, s / .34) ** 2 * (3 - 2 * Math.min(1, s / .34))) * (1 - s * .985) ** .62;
  const brin = (A, B, C, r0, r1, s, teinte, souple = 0) => l.push(...A, r0, ...B, r1, ...C, souple, s, teinte);
  for (const c of [-1, 1]) {
    brin([16, 22, c * 11], [-8, 52, c * 24], [-62, 62, c * 34], 6.5, 1.2, 0, 0); brin([-8, 45, c * 21], [-10, 62, c * 30], [-34, 82, c * 32], 4, .8, 0, 0);
    brin([10, 14, c * 21], [2, 24, c * 40], [-24, 26, c * 52], 7, .8, 0, 3);                                        // oreilles
    brin([98, 5, c * 14], [150, 34, c * 48], [70, 78, c * 104], 2.6, .7, 0, 0, 17);                                 // moustaches
    for (let k = 0; k < 5; k++) brin([48 + k * 11, -3, c * (14 - k * .6)], [49 + k * 11, -8, c * 13], [47 + k * 11, k === 3 ? -19 : -13, c * 12], 2.6, .3, 0, 2);
    for (let k = 0; k < 4; k++) brin([52 + k * 11, -9, c * (13 - k)], [53 + k * 11, -3, c * 12], [52 + k * 11, k === 3 ? 6 : 1, c * 11], 2.4, .3, -1, 2);
  }
  for (let k = 0; k < 14; k++) brin([34 + r() * 40, -18, j(9)], [26 + r() * 30, -34, j(12)], [r() * 34 - 4, -52 - r() * 20, j(20)], 2.8, .3, -1, 1, 6);   // barbe
  for (let k = 0; k < 110; k++) {                                                                                  // crinière
    const a = j(2.2), x = 16 - r() * 46, L = 40 + r() * 52, y = Math.cos(a), z = Math.sin(a);
    brin([x, y * 21, z * 22], [x - L * .4, y * 42 + 6, z * 42], [x - L, y * 40 + j(12) + 6, z * 44 + j(12)], 4.6, .3, 0, 1, 8);
  }
  for (let k = 0; k < 74; k++) { const s = .035 + k / 74 * .93, h = (24 + 9 * (k % 2)) * (1 - s * .45), y = R(s) * .9; brin([4, y, 0], [-2, y + h * .8, 0], [-h * 1.1, y + h * 1.25, 0], 7.5 * (1 - s * .5), .4, s, 1, 3); }
  for (let k = 0; k < 26; k++) brin([0, 0, 0], [-26, j(16), j(12)], [-56 - r() * 46, j(40), j(26)], 4, .3, .975, 1, 12);   // panache de la queue
  for (const s of [.20, .60]) for (const c of [-1, 1]) {                                                           // pattes
    const b = R(s), d = c > 0 ? 8 : -6, G = [14 + d, -b - 36, c * (b + 15)];
    brin([-6, -b * .35, c * b * .6], [-34 + d, -b - 6, c * (b + 22)], G, 13, 6, s, 3);
    for (let k = 0; k < 4; k++) { const e = (k - 1.5) * 9; brin([G[0] - 4, G[1] + 3, G[2]], [G[0] + 14, G[1] + 3 - Math.abs(e) * .2, G[2] + e], [G[0] + 25, G[1] - 12, G[2] + e * 1.5], 4.8, .4, s, k === 9 ? 3 : 2); }
    for (let k = 0; k < 9; k++) brin([-24 + d, -b * .8, c * (b + 12)], [-38 + d, -b + 2, c * (b + 18)], [-58 - r() * 22, -b + j(20), c * (b + 14) + j(12)], 3.4, .3, s, 1, 5);
  }
  return new Float32Array(l);
}
// Les points de l'échine, de la tête à la queue, légèrement déplacés pour chaque nouveau dragon.
function tracer(graine) {
  const r = Moteur.hasard(graine + 40), k = graine ? 1 : 0, u = {};
  [[-190, 20, 96], [-98, 82, 84], [-42, 168, 56], [78, 186, 0], [168, 96, -44], [96, -4, -26], [-46, -32, 26], [-168, -96, 44], [-92, -198, 14], [96, -196, -16], [240, -120, -30]]
    .forEach((p, i) => { u[`uK[${i}]`] = p.map((v, a) => v + (i > 1 && i < 10 ? k * (r() * 2 - 1) * [34, 26, 24][a] : 0)); });
  return u;
}
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'dragon', nom: 'Le dragon', envie: 'Je veux un dragon', autre: 'Appeler un autre dragon', teinte: '#ff9a5c',
  astuce: 'Clique pour qu’il crache du feu, glisse pour tourner autour.',
  palettes: {
    jade: pal('Jade', [.01,.17,.17], [.08,.66,.46], [1,.82,.42], [1,.36,.16]),
    braise: pal('Braise', [.26,.03,.05], [.92,.17,.08], [1,.82,.40], [1,.58,.22]),
    glace: pal('Glace', [.04,.13,.34], [.28,.62,.96], [.93,.98,1], [.50,.76,1]),
    nuit: pal('Améthyste', [.10,.05,.25], [.50,.28,.88], [1,.72,.88], [.90,.36,.86]),
  },
  source: parer.toString() + '\n' + COURBE.trim() + '\n' + CORPS.trim() + '\n' + FS,
  preparer(gl, { programme, plein, vide, VS_PLEIN, ENTETE, BRUIT, communs, alpha, additif, maille }) {
    const fond = programme(VS_PLEIN, ENTETE + FOND), brume = programme(VS_PLEIN, ENTETE + BRUME), corps = programme(VS, FS), brin = programme(VS_BRIN, FS_BRIN), feu = programme(VS_FEU.replace('BRUIT', BRUIT), FS_FEU);
    const mCorps = maille(280, 24), mTete = maille(48, 40), mBrin = maille(12, 6), tampon = gl.createBuffer(); let g0 = null, nb = 0, trace = null;
    gl.bindVertexArray(mBrin.vao); gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
    [[1, 4, 0], [2, 4, 16], [3, 4, 32], [4, 2, 48]].forEach(([i, n, d]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 56, d); gl.vertexAttribDivisor(i, 1); });
    return (t, o) => {
      if (g0 !== o.graine) { g0 = o.graine; const b = parer(g0); nb = b.length / 14; trace = tracer(g0); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); gl.bufferData(gl.ARRAY_BUFFER, b, gl.STATIC_DRAW); }
      const pal = this.palettes[o.palette], doux = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
      const m = t % 12, c = o.clic ? o.clic[2] : 99, feuT = Math.max(t > 5 ? doux(6.9, 7.3, m) * doux(10, 9.5, m) : 0, doux(0, .2, c) * doux(2.8, 2.3, c));
      const u = { ...communs(t, o, pal), ...trace, uNe: 1 - (1 - Math.min(1, t / 4)) ** 3, uFeu: feuT, uGueule: .16 + .05 * Math.sin(t * 1.3) + .36 * feuT };
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(u); plein();
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
      corps.utiliser(u); corps.mettre({ uPiece: 0 }); mCorps(); for (const p of [1, 2]) { corps.mettre({ uPiece: p }); mTete(); }
      brin.utiliser(u); mBrin(nb);
      gl.depthMask(false); additif(); feu.utiliser(u); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 250);
      gl.disable(gl.DEPTH_TEST); gl.depthMask(true); alpha(); brume.utiliser(u); plein();
    };
  },
});
}
