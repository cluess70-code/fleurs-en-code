// Création : un feu d'artifice au-dessus d'une ville, avec son reflet dans le fleuve. Chaque étincelle est calculée.
{
const FEU = `#version 300 es
precision highp float; precision highp int;
uniform vec3 uTir, uC1, uC2; uniform float uAge, uGenre, uSel, uMiroir, uPuissance, uT; uniform vec2 uDe; out vec4 vC;
BRUIT
const int TRAINE = 16;
void main(){
  int id = gl_VertexID/TRAINE, k = gl_VertexID - id*TRAINE; float i = float(id), f = float(k)/float(TRAINE);
  float a = uAge - 1.05; vec2 p; float s = 0.; vec3 c = vec3(0.); float al = 0.;
  if (a < 0.) {                                                            // la fusée monte
    if (id < 5) { float u = clamp((uAge - (i + f)*.030)/1.05, 0., 1.), e = 1. - (1.-u)*(1.-u); p = mix(uDe, uTir.xy, e); p.x += 2.*sin(uAge*22. + i*3.)*(i + f)*.4;
      c = mix(vec3(1.,.90,.66), uC1, .3); al = (1. - (i + f)/5.)*step(.001, u)*.9; s = 3.2 - (i + f)*.35; }
  } else {
    float vie = uGenre > 2.5 ? 3.3 : 2.3, r1 = h1(i*.731 + uSel), r2 = h1(i*.377 + uSel*2.), r3 = h1(i*.917 + uSel*3.);
    float t = max(a - f*(uGenre > 2.5 ? .55 : .30)*min(1., a*2.), 0.);
    vec3 d; float v;
    if (uGenre < .5) { float z = r1*2.-1., an = r2*6.28318; d = vec3(sqrt(1.-z*z)*vec2(cos(an), sin(an)), z); v = .92 + .12*r3; }          // chrysanthème
    else if (uGenre < 1.5) { float an = i*2.39996, w = step(.72, r3); d = vec3(cos(an), sin(an)*.40, 0.); d.xy = rot(uSel)*d.xy; v = 1.08;       // anneau autour d'un coeur
      if (w > .5) { float z = r1*2.-1.; d = vec3(sqrt(1.-z*z)*vec2(cos(an), sin(an)), z); v = .46; } }
    else if (uGenre < 2.5) { float an = floor(r2*13.)/13.*6.28318 + uSel; d = vec3(cos(an), sin(an), 0.); v = .30 + .85*r1; d.xy += .05*vec2(r3-.5, r2-.5); }  // palmier
    else { float z = r1*2.-1., an = r2*6.28318; d = vec3(sqrt(1.-z*z)*vec2(cos(an), sin(an)), z); v = .62 + .42*r3; }                         // saule doré
    float R = uTir.z*v*(1. - exp(-t*2.6)), g = (uGenre > 2.5 ? 26. : 13.)*t*t;
    p = uTir.xy + d.xy*R + vec2(3.*sin(t*2. + i)*t, g);
    float x = a/vie; al = pow(1. - f, 1.3)*(1. - smoothstep(.55, 1., x))*(uGenre > 2.5 ? .8 : 1.);
    c = mix(uC1, uC2, uGenre < .5 ? step(.5, abs(d.z) < .55 ? 1. : 0.) : smoothstep(.1, .7, x + .3*r3 - .15));
    c = mix(vec3(1.,.97,.90), c, smoothstep(.0, .09, x));
    al *= mix(1., .35 + .9*step(.5, fract(uT*7. + r1*13.)), smoothstep(.45, .75, x)*step(f, .15));                                         // crépitement
    s = (k == 0 ? 4.6 : 3.5 - f*1.7)*(1.15 - .4*x); if (x >= 1.) al = 0.;
  }
  if (uMiroir > .5) { float dy = 470. - p.y; p.y = 474. + dy*.42; p.x += 5.*sin(p.y*.35 + uT*2.2)*(p.y - 470.)/90.; al *= .42*step(0., dy)*smoothstep(640., 520., p.y); }
  else if (p.y > 470.) al = 0.;
  vC = vec4(c, al*uPuissance); gl_PointSize = al > 0. ? s*1.25 : 0.; gl_Position = al > 0. ? vec4(p.x/288.-1., 1.-p.y/316., 0., 1.) : vec4(9.);
}`;
const FS_FEU = `#version 300 es
precision highp float; in vec4 vC; out vec4 o;
void main(){ float d = length(gl_PointCoord - .5)*2.; o = vec4(vC.rgb, vC.a*smoothstep(1.05, .15, d)); }`;
const VILLE = `
uniform vec4 uLueur[4]; uniform vec3 uTeinte[4];
float tour(vec2 q, out float lum){                                         // grande tour de fer, ajourée
  float y = q.y, h = 232.; lum = 0.; if (y < 0. || y > h) return 0.;
  float w = 2.2 + 46.*pow(1. - min(y/h, 1.), 3.1) + 3.*(1. - y/h), x = abs(q.x), inter = w - 5. - 10.*pow(1. - y/h, 3.);
  float m = step(x, w); float vide = 0.;
  if (y < 40.) vide = step(x, 27.*sqrt(max(0., 1. - pow(y/36., 2.)))); else if (y < 118.) vide = step(x, inter - 3.);
  float cro = min(abs(fract((x + y)*.085) - .5), abs(fract((x - y)*.085) - .5)); float tre = step(.17, cro)*step(x, w - 2.2)*step(y, 190.);
  float pl = step(abs(y - 45.), 3.4)*step(x, w + 4.) + step(abs(y - 98.), 2.8)*step(x, w + 3.) + step(abs(y - 204.), 2.6)*step(x, 6.5);
  m = max(m*(1. - vide)*(1. - .72*tre), min(pl, 1.)); lum = m; return m;
}
vec3 immeubles(vec2 p, vec3 c, vec3 lueur){
  for (float k = 0.; k < 3.; k++) {
    float pas = 44. - 9.*k, x = p.x + uSouris.x*(3. + 4.*k) + k*17., id = floor(x/pas), u = fract(x/pas)*pas, r = h1(id*1.3 + k*41. + uGraine);
    float h = (74. - 21.*k)*(.45 + .75*r)*mix(.42, 1., smoothstep(24., 90., abs((id + .5)*pas - k*17. - 300.))), y = 470. - p.y, toit = r > .62 ? 9.*max(0., 1. - abs(u/pas - .5)*2.) : r > .34 ? 6.*step(abs(u - pas*.3), 3.) : 0.;
    if (y < h + toit && y > 0.) {
      vec3 b = uA*(.16 + .09*k)*(.75 + .4*r) + lueur*(.05 + .10*smoothstep(h - 14., h, y));
      vec2 g = vec2(u/5.6, y/7.4), ig = floor(g), fg = fract(g); float n = h2(ig + vec2(id*13. + k*5., k*7.));
      float al = step(.60, n)*step(.24, fg.x)*step(fg.x, .78)*step(.28, fg.y)*step(fg.y, .80)*step(y, h - 4.);
      b += mix(vec3(1.,.72,.34), vec3(.80,.90,1.), step(.92, n))*al*(.42 + .42*h2(ig + 9.))*(.92 + .08*sin(uT*2. + n*70.));
      c = b + lueur*.30*smoothstep(2.2, 0., h + toit - y);
    }
  }
  return c;
}
vec3 decor(vec2 p){
  vec3 c = mix(uA*.10, uA*.46, smoothstep(40., 470., p.y)), l = vec3(0.);
  vec2 g = floor(p/9.); float n = h2(g + 5.); c += vec3(.9,.94,1.)*step(.972, n)*smoothstep(.34, 0., length(fract(p/9.)-.5))*.45*smoothstep(430., 100., p.y);
  float fum = fbm(p*.012 + vec2(uT*.03, -uT*.02));
  for (int i = 0; i < 4; i++) {                                            // chaque explosion éclaire la fumée et la ville
    float d = length(p - uLueur[i].xy); c += uTeinte[i]*uLueur[i].z*(exp(-d/66.)*.50 + exp(-d/190.)*.24)*(.35 + 1.3*fum); l += uTeinte[i]*uLueur[i].z;
  }
  float lm, m = tour(vec2(p.x - 300. + uSouris.x*5., 470. - p.y), lm);
  float sci = step(.90, h2(floor(p/4.) + floor(uT*5.)))*step(.5, fract(uT*.045));
  c = mix(c, mix(vec3(.92,.56,.20), vec3(1.,.80,.44), smoothstep(470., 260., p.y))*(.80 + .2*fum) + l*.12 + vec3(1.)*sci, m);
  c += vec3(1.,.60,.24)*.11*exp(-abs(p.x - 300.)/(16. + (470.-min(p.y,470.))*-.03 + 14.))*smoothstep(210., 470., p.y);
  float ph = uT*.30; vec2 f = p - vec2(300. - uSouris.x*-5., 240.); vec2 dir = vec2(cos(ph), sin(ph)*.22 - .06);                            // faisceau du phare
  float lo = dot(f, normalize(dir)); c += vec3(.8,.88,1.)*exp(-abs(dot(f, vec2(-normalize(dir).y, normalize(dir).x)))/(1.5 + abs(lo)*.045))*exp(-abs(lo)/210.)*.26;
  return immeubles(p, c, l);
}
void main(){
  vec2 p = P; vec3 c;
  if (p.y < 470.) c = decor(p);
  else {
    float d = p.y - 470.; vec2 q = vec2(p.x + (1.5 + d*.06)*sin(d*.45 - uT*1.8 + 3.*bruit(vec2(p.x*.02, d*.09 - uT*.6))), 470. - d*2.2);
    c = decor(q)*(.50 - .16*d/162.); c += uA*.10*bruit(vec2(p.x*.03, d*.3 - uT));
    c = mix(c, vec3(1.,.74,.40)*.75, step(d, 5.)*step(.60, fract(p.x/19.))*.65); c = mix(c, uA*.07, step(d, 1.6));
  }
  o = vec4(c*smoothstep(0., .8, uT), 1.);
}`;
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'artifice', nom: 'Le feu d’artifice', envie: 'Je veux un feu d’artifice', autre: 'Changer de ville', teinte: '#ffd166',
  astuce: 'Clique dans le ciel pour lancer une fusée.',
  palettes: {
    fete: pal('Fête', [.16,.18,.46], [1,.30,.42], [1,.80,.32], [.34,.72,1]),
    or: pal('Or', [.26,.16,.20], [1,.62,.16], [1,.90,.60], [1,.38,.14]),
    glace: pal('Glace', [.08,.20,.44], [.36,.72,1], [.88,.97,1], [.52,.42,1]),
    neon: pal('Néon', [.24,.08,.40], [1,.22,.78], [.26,1,.86], [.96,.96,.28]),
  },
  source: FEU.replace('BRUIT\n', '') + '\n' + VILLE,
  preparer(gl, { programme, plein, VS_PLEIN, ENTETE, BRUIT, communs, additif, points }) {
    const ville = programme(VS_PLEIN, ENTETE + VILLE), feu = programme(FEU.replace('BRUIT', BRUIT), FS_FEU);
    const h = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
    let mains = [], vu = null, dernier = 0;
    return (t, o) => {
      const P = this.palettes[o.palette], u = communs(t, o, P), clic = o.clic || [0, 0, 99], teintes = [P.b, P.c, P.d];
      if (t < dernier) mains = []; dernier = t;
      // Une fusée par clic, là où l'on a cliqué
      const cle = clic[0] + ',' + clic[1]; if (clic[2] < .5 && (cle !== vu || !mains.length || t - mains[mains.length - 1].t0 > clic[2] + .15)) {
        vu = cle; const g = t * 7.3; mains.push({ t0: t - clic[2] - .45, x: clic[0], y: Math.min(clic[1], 400), r: 120 + 50 * h(g), genre: Math.floor(h(g + 1) * 4), n: g }); mains = mains.slice(-6);
      }
      // Le spectacle : six rampes de lancement qui tirent chacune à leur rythme
      const tirs = [...mains];
      for (let k = 0; k < 6; k++) {
        const periode = 3.9 + k * .31, dec = k * .66 - .15, n = Math.floor((t - dec) / periode); if (n < 0) continue;
        const g = n * 7.7 + k * 31.3; tirs.push({ t0: dec + n * periode, x: 80 + 416 * h(g), y: 70 + 185 * h(g + 2), r: 96 + 92 * h(g + 3), genre: Math.floor(h(g + 4) * 4), n: g });
      }
      const vifs = tirs.map(s => ({ ...s, age: t - s.t0 })).filter(s => s.age > 0 && s.age < 4.4);
      for (const s of vifs) { const q = Math.floor(h(s.n + 5) * 3); s.c1 = s.genre === 3 ? P.c : teintes[q]; s.c2 = s.genre === 3 ? P.b : teintes[(q + 1 + Math.floor(h(s.n + 6) * 2)) % 3]; const a = s.age - 1.05; s.eclat = a < 0 ? 0 : Math.min(1, a * 14) * Math.exp(-a * 1.1); }
      const forts = [...vifs].sort((a, b) => b.eclat - a.eclat).slice(0, 4);
      for (let i = 0; i < 4; i++) { const s = forts[i]; u[`uLueur[${i}]`] = s ? [s.x, s.y, s.eclat, 0] : [0, 0, 0, 0]; u[`uTeinte[${i}]`] = s ? s.c1 : [0, 0, 0]; }
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); ville.utiliser(u); plein();
      additif(); feu.utiliser({ uT: t });
      for (const s of vifs) for (const m of [1, 0]) {
        feu.mettre({ uTir: [s.x, s.y, s.r], uDe: [s.x + (h(s.n + 8) - .5) * 90, 468], uC1: s.c1, uC2: s.c2, uAge: s.age, uGenre: s.genre, uSel: s.n % 50, uMiroir: m, uPuissance: 1 });
        points((s.age < 1.05 ? 5 : m ? 130 : 260) * 16);
      }
    };
  },
});
}
