// Création : des papillons. Chaque aile est une surface qui bat autour du corps.
{
const VS_AILE = `#version 300 es
precision highp float; layout(location=0) in vec2 a;
uniform float uCote, uBas, uBat, uTaille, uCap, uLac, uTang, uGraine; uniform vec2 uLieu;
out vec2 q; out float vO, vK;
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,s,-s,c); }
void main(){
  float r = a.x, k = a.y*.5 + .5, th, R;                                  // éventail : r du corps vers le bord, k le long du bord
  if (uBas < .5) { th = mix(-.30, 1.02, k); R = 190.*pow(sin(3.1416*(k*.80 + .13)), .50)*(.80 + .30*smoothstep(.15, .84, k)) - 9.*sin(k*3.1416)*(1.+sin(k*30.)*.35); }
  else { th = mix(-1.38, .10, k); R = 136.*pow(sin(3.1416*(k*.84 + .10)), .42)*(1. + .045*cos(k*31.4)) + 20.*exp(-pow((k-.17)*8., 2.)); }
  vec2 p = vec2(cos(th), sin(th))*R*r;
  float bat = uBat + (uBas > .5 ? .10 : 0.) + .16*r*r*sin(uBat*1.4);      // l'aile se cambre en battant
  vec3 w = vec3((p.x*cos(bat) + 4.)*uCote, p.y + (uBas > .5 ? -12. : 14.), p.x*sin(bat));
  w.xy = rot(uCap)*w.xy; w.xz = rot(uLac)*w.xz; w.yz = rot(uTang)*w.yz;
  float prof = 1000./(1000. - w.z*uTaille);
  vec2 s = uLieu + vec2(w.x, -w.y)*uTaille*prof;
  q = vec2(r, k); vO = .72 + .28*cos(bat*1.1 + uCote*.25); vK = R;
  gl_Position = vec4(s.x/288.-1., 1.-s.y/316., -w.z/900., 1.);
}`;
const FS_AILE = `#version 300 es
precision highp float; in vec2 q; in float vO, vK; out vec4 o;
uniform vec3 uA, uB, uC, uD; uniform float uBas, uT, uGraine, uFondu;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.98,78.23)))*43758.54); }
void main(){
  float r = q.x, k = q.y, px = max(fwidth(r), .004);
  float n = uBas > .5 ? 7. : 8., cel = fract(k*n), id = floor(k*n);
  vec3 c = mix(uA, uB, smoothstep(.15, .85, r + .18*sin(k*9. + uGraine)));
  c = mix(c, uD, .40*exp(-pow((r-.34)*5., 2.)));
  c *= .92 + .16*h(floor(gl_FragCoord.xy/3.));
  c *= .62 + .55*smoothstep(.0, .42, r) ;
  float reflet = .5 + .5*sin(r*9. - uT*1.3 + k*5.); c += uB*.20*reflet;
  float marge = smoothstep(.70, .76, r + .045*cos(cel*6.283)); if (uBas < .5) marge = max(marge, smoothstep(.86, .93, k));
  c = mix(c, uA*.13, marge);
  float larg = .0062/(r + .08);                                     // nervures
  float ner = smoothstep(larg*2.2, larg*.6, min(cel, 1.-cel)/n*1.4);
  c = mix(c, uA*.10, ner*.92*smoothstep(.10, .26, r));                    // nervures sombres, comme un vitrail
  c += uB*.35*exp(-pow((r-.62)*9., 2.))*(1.-ner)*(1.-marge);
  float arc = smoothstep(.022, .010, abs(r - .40 - .03*cos(cel*6.283))); c = mix(c, uA*.10, arc*.9*smoothstep(.05,.12,k));
  vec2 pt = vec2((cel-.5)/n*3.0, r - .905); c = mix(c, uC, smoothstep(.040, .024, length(pt)));
  vec2 p2 = vec2((fract(cel*2.)-.5)/n*1.6, r - .81); c = mix(c, uD, smoothstep(.026, .014, length(p2))*marge);
  if (uBas > .5) { vec2 oc = vec2((cel-.5)/n*3., r - .66); float d = length(oc)*step(abs(id-3.), 1.5) + 9.*step(1.5, abs(id-3.));
    c = mix(c, uA*.15, smoothstep(.085, .07, d)); c = mix(c, uD, smoothstep(.058, .044, d)); c = mix(c, uC, smoothstep(.024, .012, d)); }
  c = mix(c, uC, 1. - smoothstep(px*1.6, px*3.8, 1.-r));
  c = mix(c, uC, (1. - smoothstep(.012, .028, min(k, 1.-k)))*.8);
  o = vec4(c*vO*uFondu, .94);
}`;
const FOND = `
void main(){
  vec2 p = P; vec3 c = uA*.16*pow(fbm(p*.006 + vec2(uT*.03, 1. + uGraine)), 2.)*2.;
  c += uB*.12*exp(-length((p - vec2(288.,300.))/vec2(220.,230.))*1.6);
  for (float k = 0.; k < 3.; k++) {                                       // poussière d'ailes
    float t = 30. + k*12.; vec2 q = p + vec2(16.*sin(uT*.4 + p.y*.012 + k*2.), -uT*(7. + 5.*k)); vec2 g = floor(q/t); float n = h2(g + k*5.);
    vec2 e = fract(q/t) - .5 - .55*(vec2(h2(g+1.), h2(g+2.)) - .5);
    c += mix(uC, uD, n)*step(.76, n)*smoothstep(.10, 0., length(e))*(.35 + .35*sin(uT*1.6 + n*70.));
  }
  o = vec4(c*smoothstep(0., .8, uT), 1.);
}`;
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'papillon', nom: 'Les papillons', envie: 'Je veux des papillons', autre: 'Générer d’autres papillons', teinte: '#ffb46b',
  astuce: 'Bouge la main devant ta caméra : ils viennent à toi. Clique pour les faire s’envoler.',
  palettes: {
    monarque: pal('Monarque', [.72,.20,.04], [1,.52,.10], [1,.93,.80], [1,.78,.26]),
    morpho: pal('Morpho', [.04,.16,.62], [.12,.56,1], [.88,.97,1], [.42,.92,1]),
    prune: pal('Prune', [.34,.06,.42], [.82,.28,.76], [1,.88,.96], [1,.62,.42]),
    menthe: pal('Menthe', [.03,.32,.24], [.32,.84,.52], [.94,1,.86], [.98,.90,.38]),
  },
  source: VS_AILE + '\n' + FS_AILE,
  preparer(gl, { programme, plein, VS_PLEIN, ENTETE, communs, alpha, maille, rubans }) {
    const fond = programme(VS_PLEIN, ENTETE + FOND), aile = programme(VS_AILE, FS_AILE), m = maille(30, 72), corps = rubans();
    let g0 = null, vol, suivi = 0; const pres = [288, 316];
    return (t, o) => {
      const P = this.palettes[o.palette], angle = o.angle || [0, 0], souris = o.souris || [0, 0];
      if (g0 !== o.graine) {
        g0 = o.graine; const r = Moteur.hasard(g0 + 3), v = x => g0 ? (r() * 2 - 1) * x : 0;
        vol = [[452, 112, .30, -.5, 3.1], [92, 150, .24, .55, 5.2], [478, 520, .34, -.8, 1.2], [104, 540, .22, .7, 2.2], [290, 318, 1.22, -.16, 0]]
          .map(([x, y, s, cap, p]) => ({ x: x + v(40), y: y + v(36), s: s * (1 + v(.22)), cap: cap + v(.35), p: p + v(3) }));
      }
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(communs(t, o, P)); plein();
      // Une main devant la caméra attire les papillons, un clic ou un souffle les disperse.
      const main = o.main || [288, 316, 0], clic = o.clic || [0, 0, 99], peur = clic[2] < 3.4 ? Math.sin(Math.min(1, clic[2] / .7) * 1.5708) * (1 - Math.min(1, Math.max(0, clic[2] - 1.2) / 2.2)) ** 2 : 0;
      suivi += (main[2] - suivi) * .04; for (const k of [0, 1]) pres[k] += (main[k] - pres[k]) * .09;
      vol.forEach((b, i) => {
        const gros = b.s > .7, ne = Math.min(1, Math.max(0, (t - (gros ? .1 : .9 + i * .25)) / 1.5)); if (!ne) return;
        const e = 1 - (1 - ne) ** 3, vit = gros ? 2.3 : 7;
        const onde = Math.sin(t * vit + b.p + 9 * peur), bat = (gros ? .26 : .5) + (gros ? .46 : .75) * onde + (1 - e) * .9;
        let x = b.x + (gros ? 16 : 46) * Math.sin(t * (gros ? .5 : .33) + b.p) + (1 - e) * (b.x < 288 ? -260 : 260) * (gros ? .4 : 1);
        let y = b.y + (gros ? 14 : 34) * Math.sin(t * .47 + b.p * 2) - onde * (gros ? 7 : 5) + (1 - e) * 220;
        const tour = t * (.7 + i * .13) + i * 1.6, loin = gros ? 0 : 118 + 16 * i; x += (pres[0] + Math.cos(tour) * loin - x) * suivi * .9; y += (pres[1] + Math.sin(tour) * loin * .8 - y) * suivi * .9;
        if (peur) { const dx = x - clic[0] + (i - 2) * 9, dy = y - clic[1] - 40, d = Math.hypot(dx, dy) || 1, f = (gros ? 150 : 300) * peur; x += dx / d * f; y += dy / d * f - 40 * peur; }
        const cap = b.cap + .10 * Math.sin(t * .6 + b.p), lac = -angle[0] + souris[0] * .35 + .15 * Math.sin(t * .4 + b.p), tang = -.30 + Math.max(-1, Math.min(1, angle[1])) - souris[1] * .25;
        const u = { uA: P.a, uB: P.b, uC: P.c, uD: P.d, uT: t, uGraine: g0 % 17, uTaille: b.s * (.4 + .6 * e), uCap: cap, uLac: lac, uTang: tang, uLieu: [x, y], uFondu: e * (gros ? 1 : .8), uBat: bat };
        alpha(); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.depthFunc(gl.LEQUAL);
        aile.utiliser(u);
        for (const bas of [1, 0]) for (const cote of [-1, 1]) { aile.mettre({ uBas: bas, uCote: cote }); m(); }
        gl.disable(gl.DEPTH_TEST);
        // Corps et antennes, dans le même repère que les ailes
        const S = u.uTaille, pt = (px, py, pz = 0) => {
          let X = px * Math.cos(cap) - py * Math.sin(cap), Y = px * Math.sin(cap) + py * Math.cos(cap), Z = pz;
          [X, Z] = [X * Math.cos(lac) - Z * Math.sin(lac), X * Math.sin(lac) + Z * Math.cos(lac)];
          Y = Y * Math.cos(tang) - Z * Math.sin(tang);
          return [x + X * S, y - Y * S];
        };
        const sombre = P.a.map(v => v * .35 + .10), clair = P.c;
        corps.remplir([
          { a: pt(0, 44), b: pt(-20, 88, 12), c: pt(-54, 118, 20), l: [1.5 * S, 1.1 * S], rgb: clair },
          { a: pt(0, 44), b: pt(20, 88, 12), c: pt(54, 118, 20), l: [1.5 * S, 1.1 * S], rgb: clair },
          { a: pt(-50, 114, 20), b: pt(-54, 118, 20), c: pt(-59, 120, 20), l: [3.6 * S, 2 * S], rgb: P.d },
          { a: pt(50, 114, 20), b: pt(54, 118, 20), c: pt(59, 120, 20), l: [3.6 * S, 2 * S], rgb: P.d },
          { a: pt(0, 20), b: pt(0, -30, 6), c: pt(0, -92), l: [8.5 * S, 2.4 * S], rgb: P.a.map((v, j) => v * .6 + clair[j] * .22) },
          { a: pt(0, 40), b: pt(0, 16, 8), c: pt(0, -10), l: [10 * S, 9 * S], rgb: P.a.map((v, j) => v * .5 + clair[j] * .42) },
          { a: pt(0, 54), b: pt(0, 47), c: pt(0, 38), l: [5 * S, 7.5 * S], rgb: clair.map(v => v * .8) },
        ]);
        corps.dessiner(1);
      });
    };
  },
});
}
