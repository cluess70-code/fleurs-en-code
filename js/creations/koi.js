// Création : un bassin de carpes koï vu du dessus. Chaque clic fait une onde dans l'eau.
{
const FS = `
// Un poisson nage sur un ovale : on déroule le pixel le long de ce chemin (x = le long du corps, y = en travers).
vec4 koi(vec2 p, float id, vec2 centre, vec2 ray, float vit, float taille, float dep){
  float t = uT*vit + dep; vec2 r = ray;
  vec2 tete = centre + r*vec2(cos(t), sin(t));
  vec2 dir = normalize(r*vec2(-sin(t), cos(t)))*sign(vit);
  float courbe = r.x*r.y/pow(length(r*vec2(sin(t), cos(t))), 3.)*sign(vit)*taille;          // le corps suit le virage
  vec2 q = p - tete; q = vec2(dot(q, dir), dot(q, vec2(-dir.y, dir.x)))/taille;
  float x = -q.x, y = q.y - .5*courbe*x*x*step(0., x)*.85;                                  // x : 0 au nez, 150 à la queue
  float nage = sin(x*.036 - uT*abs(vit)*17. + id*2.); y -= nage*(1. + 11.*pow(clamp(x/150., 0., 1.4), 1.8));
  vec4 res = vec4(0.);
  if (x < -14. || x > 215. || abs(y) > 80.) return res;
  float s = clamp(x/150., 0., 1.);
  float w = 25.*pow(sin(3.1416*pow(clamp(s*.93 + .055, 0., 1.), .62)), .82)*sqrt(clamp(x/13., 0., 1.))*step(x, 150.);
  float a = abs(y), bord = 0.; vec3 c = vec3(0.);
  // Nageoires : deux éventails sur les côtés, une grande queue en voile
  vec2 f = rot(-.62 - .16*sin(uT*2.2 + id))*vec2(x - 40., a - 17.);
  float fan = length(f*vec2(1., 1.9)) ; float na = smoothstep(43., 40., fan)*step(0., f.x + 3.)*step(-13., f.y)*step(w*.8, a);
  vec2 f2 = rot(-.5)*vec2(x - 92., a - 13.); float nb = smoothstep(23., 21., length(f2*vec2(1., 2.2)))*step(0., f2.x + 2.)*step(w*.8, a);
  float qx = (x - 142.)/62.; float ql = 5. + 34.*pow(clamp(qx, 0., 1.), .75);
  float fin = 1. - .46*smoothstep(1., 0., a/ql) ; float nq = step(0., qx)*step(qx, fin)*smoothstep(ql, ql - 2.5, a);
  float voile = max(max(na, nb), nq);
  if (voile > 0.) {
    float raies = .5 + .5*sin(nq > .5 ? y*1.5/(.35 + qx) : atan(f.y, f.x + 6.)*34.);
    c = mix(uB, uC, .55 + .3*raies)*(.42 + .35*raies); bord = max(max(smoothstep(35., 41., fan)*na, smoothstep(18., 22., length(f2*vec2(1.,2.2)))*nb), nq*smoothstep(fin - .10, fin - .02, qx));
    c = mix(c, uC, bord*.8); res = vec4(c, .72*voile);
  }
  if (a < w) {
    float u = a/w, vol = sqrt(max(0., 1. - u*u));
    float tache = smoothstep(.47, .53, bruit(vec2(x*.027 + id*7.3 + uGraine, y*.030 + id*3.)) + .09*bruit(vec2(x*.12, y*.12)));
    float noir = smoothstep(.70, .74, bruit(vec2(x*.05 + id*17. + uGraine, y*.05 + 5.)));
    vec3 k = mix(uC, uB, tache); k = mix(k, uA*.25, noir*.9*step(.5, mod(id, 2.)));
    vec2 e = vec2(x*.19 , y*.19); e.x += .5*mod(floor(e.y), 2.); float ec = length(fract(e) - vec2(.2, .5));  // écailles
    k *= .80 + .32*smoothstep(.62, .40, ec)*smoothstep(24., 42., x);
    k *= .56 + .62*vol;
    k += uC*.42*exp(-y*y*.07)*smoothstep(26., 46., x)*smoothstep(128., 104., x)*(.6 + .4*sin(x*.9));       // dorsale
    k = mix(k, vec3(.02), smoothstep(3.4, 2.4, length(vec2(x - 13., a - w*.72))));                          // yeux
    k = mix(k, uC*1.05, smoothstep(.86, .97, u)*.75);
    res = vec4(k, 1.);
  }
  return res;
}
float ondeClic(vec2 p){ float d = length(p - uClic.xy), a = uClic.z; return a > 6. ? 0. : sin((d - a*120.)*.16)*exp(-pow((d - a*120.)/34., 2.))*exp(-a*.8); }
float goutte(vec2 p, float k){
  float t = uT*.23 + k*.37, n = floor(t), a = fract(t)*4.3; vec2 c = vec2(h1(n*3.1 + k*7.), h1(n*5.7 + k*11.))*vec2(576., 632.);
  float d = length(p - c); return sin((d - a*62.)*.20)*exp(-pow((d - a*62.)/20., 2.))*exp(-a*.9);
}
void main(){
  vec2 p = P; float on = ondeClic(p)*1.6 + goutte(p, 0.) + goutte(p, 1.) + goutte(p, 2.);
  vec2 q = p + on*7. + uSouris*-6.;
  // Eau : reflets de lumière au fond, en mailles
  vec2 z = q*.017; float cau = 1.; vec2 i = z;
  for (float n = 1.; n < 4.; n++) { float t = uT*.42*(1. - .3/n); i = z*1.4 + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x)); cau = min(cau, abs(sin(i.x + n) + cos(i.y*1.1))*.5); }
  vec3 c = uA*(.20 + .22*fbm(q*.007 + uT*.03)) + uD*pow(1. - cau, 16.)*.17;
  c += uD*on*.55;
  float ne = smoothstep(.1, 1.5, uT);
  // Trois couches : les plus profondes d'abord
  for (float k = 0.; k < 5.; k++) {
    float g = uGraine > .5 ? h1(k*3.7 + uGraine)*6.28 : 0.;
    vec2 ctr = k < 1. ? vec2(300., 330.) : k < 2. ? vec2(286., 300.) : k < 3. ? vec2(170., 420.) : k < 4. ? vec2(400., 190.) : vec2(300., 330.);
    vec2 ray = k < 1. ? vec2(230., 245.) : k < 2. ? vec2(165., 175.) : k < 3. ? vec2(110., 130.) : k < 4. ? vec2(118., 112.) : vec2(165., 175.);
    float vit = k < 1. ? .20 : k < 2. ? .27 : k < 3. ? -.33 : k < 4. ? -.36 : .27;
    float dep = k < 1. ? 1.0 : k < 2. ? 3.6 : k < 3. ? .6 : k < 4. ? 3.7 : .85;
    float ta = k < 1. ? .80 : k < 2. ? 1.42 : k < 3. ? .72 : k < 4. ? .84 : 1.30;
    vec4 om = koi(q + vec2(-15., -22.), k, ctr, ray, vit, ta, dep + g); c *= 1. - .62*om.a*ne;
    vec4 f = koi(q, k, ctr, ray, vit, ta, dep + g); c = mix(c, f.rgb*(ta > 1. ? 1. : .72), f.a*ne);
  }
  // Nénuphars
  for (float k = 0.; k < 5.; k++) {
    vec2 ctr = k < 1. ? vec2(66., 78.) : k < 2. ? vec2(150., 34.) : k < 3. ? vec2(520., 566.) : k < 4. ? vec2(438., 606.) : vec2(548., 470.);
    float R = k < 1. ? 62. : k < 2. ? 38. : k < 3. ? 66. : k < 4. ? 36. : 30.;
    vec2 d = p - ctr - vec2(4.*sin(uT*.4 + k), 3.*cos(uT*.33 + k*2.)) - on*3.; float r = length(d), an = atan(d.y, d.x), am = abs(mod(an - k*1.9 + 3.1416, 6.28318) - 3.1416);
    if (r < R + 1.5 && am > .20) {
      vec3 v = mix(vec3(.08,.30,.16), vec3(.22,.52,.24), r/R)*(.85 + .3*pow(.5 + .5*cos(an*11.), 8.));
      v += vec3(.45,.75,.42)*(smoothstep(R - 5., R - 1., r) + smoothstep(.27, .21, am))*.8; c = mix(c, v, .96*ne);
    }
  }
  // Un lotus posé dessus
  vec2 d = p - vec2(66., 78.); float r = length(d), an = atan(d.y, d.x);
  for (float k = 0.; k < 3.; k++) { float R = (40. - k*11.)*(.62 + .38*pow(abs(cos(an*3.5 + k*1.1)), .7))*smoothstep(1., 2.4, uT); if (r < R) c = mix(mix(uC, uB, .35 + .4*r/R - k*.12), uC, smoothstep(R - 4., R - 1., r)); }
  if (r < 7.*ne) c = vec3(1.,.80,.30);
  o = vec4(c*smoothstep(0., .8, uT), 1.);
}`;
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'koi', nom: 'Les carpes koï', envie: 'Je veux des poissons', autre: 'Générer d’autres carpes', teinte: '#ff8a5c',
  astuce: 'Clique sur l’eau pour faire des ondes.',
  palettes: {
    kohaku: pal('Rouge et blanc', [.03,.24,.32], [.94,.24,.08], [.96,.92,.88], [.34,.78,.82]),
    or: pal('Or', [.03,.16,.34], [1,.60,.08], [1,.92,.62], [.42,.66,1]),
    sakura: pal('Rose', [.18,.08,.28], [.94,.30,.52], [1,.88,.92], [.80,.52,.94]),
    nuit: pal('Bleu nuit', [.02,.09,.22], [.20,.44,.96], [.86,.93,1], [.32,.52,.94]),
  },
  source: FS,
  preparer(gl, { programme, plein, VS_PLEIN, ENTETE, communs }) {
    const prog = programme(VS_PLEIN, ENTETE + FS);
    return (t, o) => { gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); prog.utiliser(communs(t, o, this.palettes[o.palette])); plein(); };
  },
});
}
