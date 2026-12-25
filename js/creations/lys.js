// Création : deux lys lumineux et un bouton, qui poussent puis s'ouvrent dans la fumée.
// Tout est calculé : aucune image, aucun modèle 3D importé.
{
// Repère de la scène : 576 x 632, origine en haut à gauche, z vers le spectateur.

const FS_FUMEE = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform float uT, uAge, uGraine; uniform vec3 uFumee;
float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float bruit(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s += a*bruit(p); p = mat2(1.6,1.2,-1.2,1.6)*p; a *= .5; } return s; }
void main(){
  vec2 p = vec2(uv.x*2.9, uv.y*2.3) + uGraine;
  float t = uT*.055;
  // Space is warped twice: that is what folds the smoke like a veil.
  vec2 q = vec2(fbm(p + vec2(0., -t*1.6)), fbm(p + vec2(5.2, 1.3 - t)));
  vec2 r = vec2(fbm(p*.9 + 2.6*q + vec2(1.7, 9.2) + t), fbm(p*.9 + 2.6*q + vec2(8.3, 2.8) - t));
  float n = fbm(p*.8 + 2.4*r);
  float pli = abs(sin(n*11.));
  float bord = pow(1. - pli, 9.);
  float voile = smoothstep(.36, .60, r.x)*(.25 + .75*pli);
  float drap = fract(n*5.5); drap = .10 + .90*drap*drap*smoothstep(1., .93, drap);   // sharp folds, like fabric
  // Where the smoke sits around the bouquet: x, y, width, height.
  float zone = 0.; vec2 e = uv + (r-.5)*.22;
  vec4 N[12] = vec4[12](vec4(.10,.13,.24,.18), vec4(.44,.93,.22,.20), vec4(.92,.74,.16,.34), vec4(.84,.24,.21,.24), vec4(.10,.52,.10,.16), vec4(.42,.25,.20,.16), vec4(-.20,.30,.24,.22), vec4(-.40,.72,.26,.20), vec4(-.62,.24,.22,.26), vec4(1.24,.40,.22,.24), vec4(1.42,.80,.26,.20), vec4(1.64,.34,.22,.28));
  for(int i=0;i<12;i++){ vec2 k = (e-N[i].xy)/N[i].zw; zone += exp(-dot(k,k)); }
  zone = smoothstep(.22, .85, zone);
  vec2 d = uv - vec2(.57, 0.);
  float depart = smoothstep(0., .9, uAge - 1.7*length(d*vec2(1.,.95)));   // the smoke starts at the base
  float sol = smoothstep(-.7, -.2, uv.y)*smoothstep(1.7, 1.2, uv.y);
  vec3 c = uFumee*(voile*drap*1.9 + bord*.75*voile + .10)*zone*depart*sol;
  o = vec4(c, 1.);
}`;

const VS_PETALE = `#version 300 es
precision highp float;
layout(location=0) in vec2 a;            // a.x: 0 = heart, 1 = tip; a.y: -1..1 across
uniform vec2 uCentre, uPointe, uAxe, uTorsion, uIncl;
uniform float uOuvert, uLarge, uCreux, uBombe, uPhase, uProf, uPli, uBouton, uT;
out vec2 sv; out vec3 vN; out float vR;
const float PLI = .50;                   // beyond this, the edge of the petal folds back

vec3 nervure(float s){
  float L = length(uPointe), b = uOuvert;
  vec3 p1f = vec3(uAxe*L*.36 + uPointe*.20, 10.),  p2f = vec3(uAxe*L*.62 + uPointe*.10, 14.);     // closed
  vec2 cote = vec2(-uPointe.y, uPointe.x)/L*uBombe;
  vec3 p1 = vec3(uPointe*(.46+.20*uBouton) + uAxe*L*.13 + cote, 58.), p2 = vec3(uPointe, uProf);              // open
  p1 = mix(p1f, p1, b); p2 = mix(p2f, p2, b);
  return (2.*s*(1.-s)*p1 + s*s*p2)*mix(.36, 1., smoothstep(0., .8, b));
}
vec3 surface(float s, float v){
  vec3 m = nervure(s), T = normalize(nervure(s+.01) - nervure(s-.01));
  vec3 A = normalize(vec3(-T.y, T.x, 1e-3));
  vec3 Z = normalize(cross(T, A));
  float roulis = mix(uTorsion.x, uTorsion.y, s);
  vec3 D = cos(roulis)*A + sin(roulis)*Z, N = cross(T, D);
  float w = uLarge*(.20*(1.-s) + pow(max(sin(3.14159*pow(s, 1.30 + .55*uBouton)), 0.), .66));
  w *= mix(.20, 1., uOuvert);
  float onde = sin(s*13. + uPhase + v*1.5 + uT*.5)*.13*abs(v*v*v)*smoothstep(.2,.5,s);
  float q = v*sign(uPli), x = q, z = 0.;
  if (uPli != 0. && q > PLI) {
    float f = abs(uPli)*smoothstep(.10, .40, s)*uOuvert, d = q - PLI;
    x = PLI + d*mix(1., -.42, f);
    z = d*f*(1.3 - d);
  }
  if (uPli != 0.) v = x*sign(uPli);
  return m + D*v*w + N*w*(uCreux*(v*v - .25) + onde + z);
}
vec3 pencher(vec3 p){
  float y = uIncl.x, x = uIncl.y;
  p = vec3(cos(y)*p.x + sin(y)*p.z, p.y, cos(y)*p.z - sin(y)*p.x);
  return vec3(p.x, cos(x)*p.y - sin(x)*p.z, cos(x)*p.z + sin(x)*p.y);
}
void main(){
  float s = a.x, v = a.y;
  vec3 p = surface(s, v);
  vec3 ds = surface(s+.012, v) - surface(s-.012, v), dv = surface(s, v+.03) - surface(s, v-.03);
  vN = pencher(cross(ds, dv));
  p = pencher(p); sv = a; vR = length(p.xy);
  gl_Position = vec4((uCentre.x+p.x)/288.-1., 1.-(uCentre.y+p.y)/316., -p.z/400., 1.);
}`;

const FS_PETALE = `#version 300 es
precision highp float;
in vec2 sv; in vec3 vN; in float vR; out vec4 o;
uniform vec3 uRose, uSombre, uIrise, uCoeur, uLisere;
uniform float uOuvert, uPhase, uT, uBouton, uPli;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.98,78.23)))*43758.54); }
void main(){
  float s = sv.x, v = sv.y, a = abs(v);
  float face = abs(normalize(vN).z);
  float px = fwidth(v) + 1e-4;

  vec3 c = mix(uSombre, uRose, smoothstep(.05, .95, a*.75 + .35*sin(s*5. + uPhase)*.5 + .15));
  float veine = pow(.5 + .5*cos(v*22. + 2.5*s*sign(v)), 6.);
  c += uRose*.40*veine*smoothstep(1., .3, s);
  c = mix(c, uIrise, .26*smoothstep(.55, .95, sin(s*7. + v*3. + uPhase*2.)));
  c = mix(c, uIrise, .85*pow(1.-face, 1.4));                              // glassy sheen, depending on the angle
  c += uIrise*.35*smoothstep(.55, 1., a);
  float q = v*sign(uPli), rabat = uPli == 0. ? 0. : step(.50, q)*smoothstep(.15,.4,s)*abs(uPli);
  c = mix(c, mix(uRose, uIrise, .75), rabat*.8);                          // back of the petal, more mauve
  float grain = h(floor(gl_FragCoord.xy/3.));
  c *= .86 + .28*grain;
  c += vec3(.30,.10,.22)*step(.975, h(floor(gl_FragCoord.xy/3.) + 9.));

  float gorge = 1.-smoothstep(44., 100., vR + 30.*a + 9.*sin(v*9.+uPhase)); // cream heart, in rays
  gorge = max(gorge*(1.-uBouton), (1.-smoothstep(.15,.55,uOuvert))*.85);
  c = mix(c, uCoeur, gorge*.94);
  float centre = exp(-v*v*70.)*smoothstep(.75,.1,s);
  c = mix(c, uCoeur, centre*(.30 + .45*uBouton));

  float lisere = 1.-smoothstep(1.6, 3.6, (1.-a)/px);
  if (uPli != 0.) lisere = max(lisere, smoothstep(.12,.35,s)*(1.-smoothstep(1.8, 4., abs(q-.50)/px)));
  lisere = max(lisere, .8*(1.-smoothstep(.04, .16, face)));
  c = mix(c, uLisere, lisere*.94);
  o = vec4(c, mix(.88, 1., max(lisere, gorge)));
}`;

const VS_TIGE = `#version 300 es
precision highp float;
layout(location=0) in vec2 a;
uniform vec2 uA, uB, uC, uLarge; uniform float uPousse, uFeuille, uT, uMin, uVent;
out vec2 sv; out float vY;
vec2 courbe(float s){ return mix(mix(uA,uB,s), mix(uB,uC,s), s); }
void main(){
  float s = a.x*uPousse;
  vec2 p = courbe(s), T = normalize(courbe(s+.01) - courbe(s-.01) + 1e-5);
  float w = mix(uLarge.x, uLarge.y, s);
  w = mix(w, uLarge.x*pow(max(sin(3.1416*pow(s,.75)),0.),.8) + uLarge.y, uFeuille);
  w *= smoothstep(0., .10, 1.-a.x + .02 + step(.999, uPousse)*(1.-uFeuille));
  p += vec2(-T.y, T.x)*a.y*max(w, uMin);
  float haut = clamp((632.-p.y)/632., 0., 1.);
  p.x += uVent*sin(uT*.7 + p.y*.006)*haut*haut;
  sv = a; vY = p.y;
  gl_Position = vec4(p.x/288.-1., 1.-p.y/316., 0., 1.);
}`;

const FS_TIGE = `#version 300 es
precision highp float;
in vec2 sv; in float vY; out vec4 o;
uniform vec3 uTeinte, uPied; uniform float uPousse, uAlpha, uFeuille;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.98,78.23)))*43758.54); }
void main(){
  float a = abs(sv.y);
  vec3 c = mix(uTeinte, uPied, smoothstep(430., 600., vY));
  c *= mix(1.15 - .55*a*a, .62 + .55*a*a*a + .45*exp(-a*a*60.), uFeuille);
  c *= .82 + .36*h(floor(gl_FragCoord.xy/3.));
  float tete = exp(-(1.-sv.x)*14.)*(1.-smoothstep(.85, 1., uPousse));     // la pointe brille en poussant
  c += vec3(.55,.75,.45)*tete;
  o = vec4(c, uAlpha);
}`;

// Petites étoiles à quatre branches, dessinées nettes par-dessus.
const VS_ETOILE = `#version 300 es
precision highp float;
uniform vec3 uE; out vec2 q;
void main(){ q = vec2(gl_VertexID&1, gl_VertexID>>1)*2.-1.; vec2 p = uE.xy + q*uE.z; gl_Position = vec4(p.x/288.-1., 1.-p.y/316., 0., 1.); }`;
const FS_ETOILE = `#version 300 es
precision highp float; in vec2 q; out vec4 o; uniform float uI; uniform vec3 uLisere;
void main(){
  vec2 a = abs(q); float d = length(q);
  float l = (exp(-a.x*20.)*exp(-a.y*2.4) + exp(-a.y*20.)*exp(-a.x*2.4))*smoothstep(1., .4, d) + exp(-d*d*50.);
  o = vec4(uLisere*l*uI, 1.);
}`;

// ---------- Composition ----------
// pointe : où finit le pétale par rapport au coeur ; torsion : comment il se tourne vers nous.
const LYS_HAUT = {
  centre: [290, 186], axe: [0, -1], debut: 1.85, ouvre: 2.45,
  petales: [
    { pointe: [-176, -22], pli: -1,  large: 60, torsion: [-.5, -.95], creux: .55, prof: -20 },
    { pointe: [126, -112], pli: 0.9,  large: 52, torsion: [.5, .75],   creux: .50, prof: -14 },
    { pointe: [-132, 116], pli: -0.8,  large: 56, torsion: [.35, .5],   creux: .45, prof: 0 },
    { pointe: [180, 16], pli: 1,    large: 78, torsion: [-.55, -.85], creux: .75, prof: 6 },
    { pointe: [-56, -160], pli: -0.75,  large: 80, torsion: [.15, .12],  creux: .50, prof: 10 },
    { pointe: [82, 134], pli: 0.6,    large: 58, torsion: [-.35, -.45], creux: .40, prof: 16 },
  ],
  etamines: [[-46, -112], [14, -122], [48, -84], [-14, -70], [-72, -66], [62, -46]], anthere: [.85, .16, .24],
};
const LYS_BAS = {
  centre: [192, 412], axe: [-.55, -.83], debut: 1.45, ouvre: 1.95,
  petales: [
    { pointe: [22, -162], pli: -1,   large: 54, torsion: [.7, .85],   creux: .65, prof: -16 },
    { pointe: [108, 58], pli: 0.35,    large: 52, torsion: [.35, .45],  creux: .40, prof: -10 },
    { pointe: [-148, 86], pli: -1,   large: 52, torsion: [.45, .6],   creux: .50, prof: 0 },
    { pointe: [122, -108], pli: 1,  large: 70, torsion: [-.6, -.8],  creux: .60, prof: 6 },
    { pointe: [-40, 134], pli: -0.7,   large: 52, torsion: [-.25, -.35], creux: .50, prof: 14 },
    { pointe: [-146, -76], pli: -0.9,  large: 84, torsion: [.12, .1],   creux: .50, prof: 10 },
  ],
  etamines: [[-62, -104], [-88, -64], [-80, -30], [-34, -96], [-4, -104], [-46, -56]], anthere: [.88, .48, .10],
};
const BOUTON = { base: [361, 472], pointe: [58, -186], debut: 2.05 };

// a, b, c : début, courbure, fin ; l : largeurs ; t : instant où ça commence à pousser.
const FEUILLES = [
  { a: [312, 600], b: [272, 512], c: [172, 478], l: [10, 1], t: 1.25 },
  { a: [340, 606], b: [362, 535], c: [436, 488], l: [10, 1], t: 1.3 },
  { a: [360, 482], b: [402, 440], c: [462, 374], l: [9, 1], t: 1.7 },
  { a: [303, 296], b: [350, 246], c: [452, 212], l: [10, 1], t: 1.45 },
  { a: [316, 484], b: [340, 476], c: [366, 452], l: [6, 1], t: 1.5 },
  { a: [318, 618], b: [262, 580], c: [184, 520], l: [5, 1], t: 1.35 },
];
const TIGES = [
  { a: [326, 634], b: [318, 470], c: [294, 196], l: [10, 5], t: .45, d: 1.45 },
  { a: [318, 634], b: [300, 520], c: [224, 440], l: [9, 4], t: .55, d: 1.2 },
  { a: [338, 634], b: [342, 545], c: [361, 468], l: [9, 5], t: .6, d: 1.3 },
  { a: [328, 634], b: [328, 600], c: [329, 556], l: [23, 6], t: .4, d: .8 },
];

const PALETTES = {
  rose:   { nom: 'Pink',   rose: [.67,.24,.38], sombre: [.40,.12,.20], irise: [.62,.40,.66], coeur: [.88,.83,.77], lisere: [1,.90,.97], fumee: [.50,.23,.32] },
  corail: { nom: 'Coral', rose: [.80,.31,.17], sombre: [.54,.13,.08], irise: [.82,.42,.50], coeur: [.84,.78,.60], lisere: [1,.94,.86], fumee: [.50,.25,.18] },
  ivoire: { nom: 'Ivory', rose: [.70,.67,.64], sombre: [.42,.42,.46], irise: [.58,.66,.84], coeur: [.74,.78,.52], lisere: [1,.99,.95], fumee: [.32,.33,.40] },
  bleu:   { nom: 'Blue',   rose: [.24,.38,.84], sombre: [.10,.16,.52], irise: [.54,.48,.94], coeur: [.74,.78,.82], lisere: [.90,.96,1], fumee: [.20,.27,.50] },
};

const borne = x => Math.min(1, Math.max(0, x));
const doux = x => (x = borne(x), x * x * (3 - 2 * x));
const elan = x => { x = borne(x) - 1; return 1 + 2.1 * x ** 3 + 1.1 * x ** 2; };   // dépasse un peu, puis se pose
const hasard = graine => () => { graine = (graine + 0x6D2B79F5) | 0; let t = Math.imul(graine ^ graine >>> 15, 1 | graine); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// La graine 0 donne la composition de référence ; les autres en font varier les formes.
function composer(graine) {
  const r = hasard(graine + 11), jeu = graine ? 1 : 0, j = a => (r() * 2 - 1) * a;
  const lys = [LYS_HAUT, LYS_BAS].map(f => ({
    ...f, centre: [f.centre[0] + jeu * j(16), f.centre[1] + jeu * j(14)],
    petales: f.petales.map(p => {
      const a = jeu * j(.20), k = 1 + jeu * j(.13), [x, y] = p.pointe;
      return { ...p, pointe: [(x * Math.cos(a) - y * Math.sin(a)) * k, (x * Math.sin(a) + y * Math.cos(a)) * k],
        large: p.large * (1 + jeu * j(.16)), torsion: p.torsion.map(t => t + jeu * j(.22)), phase: r() * 6.28 };
    }),
    etamines: f.etamines.map(([x, y]) => [x + jeu * j(12), y + jeu * j(12)]),
  }));
  const brins = Array.from({ length: 46 }, (_, i) => {
    const u = i / 45 * 2 - 1, large = u * (90 + r() * 85), haut = 150 + r() * 235 * (1 - .45 * u * u), x0 = 328 + u * 16;
    const retombe = r() < .28 ? 60 + r() * 60 : 0;
    return { a: [x0, 632], b: [x0 + large * .22 + j(12), 632 - haut * .62], c: [x0 + large + j(14), 632 - haut + retombe],
      l: [1.3, .5], t: .75 + r() * .8, d: .9 + r() * .5, alpha: .42 + r() * .5, vert: r() };
  });
  const etoiles = Array.from({ length: 44 }, () => ({ x: 14 + r() * 548, y: 60 + r() * 540, r: 9 + r() * 8, p: r() * 6.28, v: .5 + r() * .8 }));
  return { lys, brins, etoiles, fumee: jeu * r() * 40 };
}

function preparer(gl, { programme, plein, vide, VS_PLEIN }) {
  const pFumee = programme(VS_PLEIN, FS_FUMEE), pPetale = programme(VS_PETALE, FS_PETALE);
  const pTige = programme(VS_TIGE, FS_TIGE), pEtoile = programme(VS_ETOILE, FS_ETOILE);

  const maille = (n, m) => {
    const pts = [], idx = [];
    for (let i = 0; i <= n; i++) for (let k = 0; k <= m; k++) pts.push(i / n, k / m * 2 - 1);
    for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const q = i * (m + 1) + k; idx.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); }
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return () => { gl.bindVertexArray(vao); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0); };
  };
  const dessinePetale = maille(56, 22), dessineRuban = maille(40, 4);
  let scene = null, graineActuelle = null;

  const moi = this; return function dessiner(t, { graine = 0, palette = 'rose', souris = [0, 0], angle = [0, 0] } = {}) {
    if (graine !== graineActuelle) { scene = composer(graine); graineActuelle = graine; }
    const P = moi.palettes[palette], VENT = 5;
    const vent = y => VENT * Math.sin(t * .7 + y * .006) * ((632 - y) / 632) ** 2;

    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    pFumee.utiliser({ uT: t, uAge: t - 1.15, uFumee: P.fumee, uGraine: scene.fumee }); plein();

    // Verdure
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    pTige.utiliser({ uT: t, uVent: VENT, uMin: 0, uFeuille: 0 });
    const ruban = (e, duree, extra) => {
      const g = doux((t - e.t) / duree); if (g <= 0) return;
      pTige.mettre({ uA: e.a, uB: e.b, uC: e.c, uLarge: e.l, uPousse: g, ...extra }); dessineRuban();
    };
    const vert = [.22, .42, .23], pied = [.66, .67, .49];
    for (const b of scene.brins) ruban(b, b.d, { uAlpha: b.alpha, uMin: 1.0, uTeinte: b.vert > .5 ? [.40, .46, .30] : P.fumee.map(x => x * 1.15 + .08), uPied: pied });
    pTige.mettre({ uMin: 0, uAlpha: .95, uPied: pied, uTeinte: vert });
    for (const f of FEUILLES) ruban(f, .95, { uFeuille: 1 });
    for (const s of TIGES) ruban(s, s.d, { uFeuille: 0, uTeinte: [.38, .45, .28] });

    // Un groupe de pétales : on pose d'abord la profondeur, puis la couleur translucide.
    const couleurs = { uRose: P.rose, uSombre: P.sombre, uIrise: P.irise, uCoeur: P.coeur, uLisere: P.lisere };
    const petales = (liste, communs) => {
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
      pPetale.utiliser({ ...couleurs, uT: t, ...communs });
      for (const passe of [0, 1]) {
        gl.colorMask(!!passe, !!passe, !!passe, !!passe); gl.depthMask(!passe);
        for (const p of liste) {
          pPetale.mettre({ uPointe: p.pointe, uTorsion: p.torsion, uLarge: p.large, uCreux: p.creux, uProf: p.prof, uPhase: p.phase || 0, uBombe: p.bombe || 0, uPli: p.pli || 0 });
          dessinePetale();
        }
      }
      gl.depthMask(true); gl.disable(gl.DEPTH_TEST);
    };

    // Bouton
    const gb = doux((t - BOUTON.debut) / .85);
    if (gb > 0) {
      const [x, y] = BOUTON.pointe, pt = k => [x * k * gb, y * k * gb];
      petales([
        { pointe: pt(.97), large: 24 * gb, torsion: [0, 0], creux: -.3, prof: 0, bombe: 27 * gb },
        { pointe: pt(.97), large: 24 * gb, torsion: [0, 0], creux: -.3, prof: 0, bombe: -27 * gb },
        { pointe: pt(1),   large: 17 * gb, torsion: [0, 0], creux: -.4, prof: 24 },
      ], { uCentre: [BOUTON.base[0] + vent(400), BOUTON.base[1]], uAxe: [0, 0], uIncl: [.05 * Math.sin(t * .6), 0], uOuvert: 1, uBouton: 1 });
    }

    // Lys
    for (const [i, f] of scene.lys.entries()) {
      const ne = elan((t - f.debut) / .5); if (t < f.debut) continue;
      const b = (doux((t - f.ouvre) / 1.1) + .05 * Math.sin(Math.PI * borne((t - f.ouvre - .7) / .9))) * (1 + .012 * Math.sin(t * .9 + i * 2));
      const centre = [f.centre[0] + vent(f.centre[1]), f.centre[1]];
      const tour = (x, m) => m * Math.tanh(x / m);          // on peut l'incliner, sans la retourner
      const incl = [.13 * Math.sin(t * .55 + i * 1.4) + souris[0] * .16 + tour(angle[0], .6), .07 * Math.sin(t * .43 + i) - souris[1] * .10 - tour(angle[1], .4)];
      petales(f.petales.map(p => ({ ...p, large: p.large * ne, pointe: p.pointe.map(x => x * (.25 + .75 * ne)) })),
        { uCentre: centre, uAxe: f.axe, uIncl: incl, uOuvert: b, uBouton: 0 });

      // Étamines
      const k = doux((t - f.ouvre - .25) / .8); if (k <= 0) continue;
      const dep = [incl[0] * 60, -incl[1] * 60];
      pTige.utiliser({ uT: t, uVent: 0, uMin: 0, uFeuille: 0, uPousse: 1, uPied: P.coeur });
      f.etamines.forEach(([x, y], n) => {
        const X = centre[0], Y = centre[1], ex = X + (x + dep[0]) * k, ey = Y + (y + dep[1]) * k, axe = f.axe;
        const mx = X + axe[0] * 46 * k + x * .12, my = Y + axe[1] * 46 * k + y * .12;
        pTige.mettre({ uA: [X, Y + 6], uB: [mx, my], uC: [ex, ey], uLarge: n === 1 ? [9, 5.5] : [8, 3], uAlpha: .93, uTeinte: n % 2 ? [.55, .60, .47] : [.62, .64, .54] });
        dessineRuban();
        if (n === 1) return;                                   // le pistil n'a pas d'anthère
        const dx = ex - mx, dy = ey - my, L = Math.hypot(dx, dy) || 1, u = [dx / L * .8 - dy / L * .6, dy / L * .8 + dx / L * .6];
        pTige.mettre({ uA: [ex - u[0] * 11 * k, ey - u[1] * 11 * k], uB: [ex + 2, ey], uC: [ex + u[0] * 11 * k, ey + u[1] * 11 * k], uLarge: [4.6, 1], uFeuille: 1, uTeinte: f.anthere, uPied: f.anthere });
        dessineRuban();
        pTige.mettre({ uFeuille: 0, uPied: P.coeur });
      });
    }

    return () => {
      const v = doux((t - 3.2) / 1.2); if (v <= 0) return;
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.bindVertexArray(vide);
      pEtoile.utiliser({ uLisere: P.lisere });
      for (const e of scene.etoiles) {
        const i = Math.max(0, Math.sin(t * e.v + e.p)) ** 3 * v; if (i < .02) continue;
        pEtoile.mettre({ uE: [e.x, e.y, e.r], uI: i * .9 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
  };
}

CREATIONS.push({
  id: 'lys', nom: 'Lilies', envie: 'I want a flower', autre: 'Generate another flower', astuce: 'Drag to turn around the flowers.', teinte: '#e58bb0', largeur: 576, hauteur: 632, palettes: PALETTES,
  source: [VS_PETALE, FS_PETALE, FS_FUMEE].join('\n\n'), preparer,
});
}
