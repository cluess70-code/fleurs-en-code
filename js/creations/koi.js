// Création : un bassin de carpes koï vu du dessus. Chaque clic fait une onde dans l'eau.
{
const ONDES = `
float ondeClic(vec2 p){ float d = length(p - uClic.xy), a = uClic.z; return a > 6. ? 0. : sin((d - a*120.)*.16)*exp(-pow((d - a*120.)/34., 2.))*exp(-a*.8); }
float goutte(vec2 p, float k){
  float t = uT*.23 + k*.37, n = floor(t), a = fract(t)*4.3; vec2 c = vec2(h1(n*3.1 + k*7.), h1(n*5.7 + k*11.))*vec2(576., 632.);
  float d = length(p - c); return sin((d - a*62.)*.20)*exp(-pow((d - a*62.)/20., 2.))*exp(-a*.9);
}
float ondes(vec2 p){ return ondeClic(p)*1.6 + goutte(p, 0.) + goutte(p, 1.) + goutte(p, 2.); }
`;
const EAU = `
void main(){
  vec2 p = P; float on = ondes(p);
  vec2 q = p + on*7. + uSouris*-6.;
  // Water: a net of light on the bottom
  vec2 z = q*.017; float cau = 1.; vec2 i = z;
  for (float n = 1.; n < 4.; n++) { float t = uT*.42*(1. - .3/n); i = z*1.4 + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x)); cau = min(cau, abs(sin(i.x + n) + cos(i.y*1.1))*.5); }
  vec3 c = uA*(.20 + .22*fbm(q*.007 + uT*.03)) + uD*pow(1. - cau, 16.)*.17;
  c += uD*on*.55;
  o = vec4(c*smoothstep(0., .8, uT), 1.);
}`;
const KOI = `
uniform vec2 uCtr, uRay; uniform float uId, uVit, uTa, uDep, uOmbre, uVoile;
// A fish swims along an oval: the pixel is unrolled along that path (x = along the body, y = across).
vec4 koi(vec2 p, float id, vec2 centre, vec2 r, float vit, float taille, float dep){
  float t = uT*vit + dep;
  vec2 tete = centre + r*vec2(cos(t), sin(t));
  vec2 dir = normalize(r*vec2(-sin(t), cos(t)))*sign(vit);
  float courbe = r.x*r.y/pow(length(r*vec2(sin(t), cos(t))), 3.)*sign(vit)*taille;          // the body follows the bend
  vec2 q = p - tete; q = vec2(dot(q, dir), dot(q, vec2(-dir.y, dir.x)))/taille;
  float x = -q.x, y = q.y - .5*courbe*x*x*step(0., x)*.85;                                  // x: 0 at the nose, 150 at the tail
  float nage = sin(x*.036 - uT*abs(vit)*17. + id*2.); y -= nage*(1. + 11.*pow(clamp(x/150., 0., 1.4), 1.8));
  vec4 res = vec4(0.);
  if (x < -14. || x > 215. || abs(y) > 80.) return res;
  float s = clamp(x/150., 0., 1.);
  float w = 25.*pow(sin(3.1416*pow(clamp(s*.93 + .055, 0., 1.), .62)), .82)*sqrt(clamp(x/13., 0., 1.))*step(x, 150.);
  float a = abs(y), bord = 0.; vec3 c = vec3(0.);
  // Fins: two fans at the sides, a big veil tail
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
    vec2 e = vec2(x*.19 , y*.19); e.x += .5*mod(floor(e.y), 2.); float ec = length(fract(e) - vec2(.2, .5));  // scales
    k *= .80 + .32*smoothstep(.62, .40, ec)*smoothstep(24., 42., x);
    k *= .56 + .62*vol;
    k += uC*.42*exp(-y*y*.07)*smoothstep(26., 46., x)*smoothstep(128., 104., x)*(.6 + .4*sin(x*.9));       // dorsal fin
    k = mix(k, vec3(.02), smoothstep(3.4, 2.4, length(vec2(x - 13., a - w*.72))));                          // eyes
    k = mix(k, uC*1.05, smoothstep(.86, .97, u)*.75);
    res = vec4(k, 1.);
  }
  return res;
}
void main(){
  vec2 p = P, q = p + ondes(p)*7. + uSouris*-6.;
  vec4 f = koi(q - uOmbre*vec2(15., 22.), uId, uCtr, uRay, uVit, uTa, uDep);
  o = uOmbre > .5 ? vec4(0., 0., 0., f.a*.62*uVoile) : vec4(f.rgb*(uTa > 1. ? 1. : .72), f.a*uVoile);
}`;
const NENUPHARS = `
void main(){
  vec2 p = P; float on = ondes(p), ne = smoothstep(.1, 1.5, uT), al = 0.; vec3 c = vec3(0.);
  // Water lilies
  for (float k = 0.; k < 5.; k++) {
    vec2 ctr = k < 1. ? vec2(66., 78.) : k < 2. ? vec2(150., 34.) : k < 3. ? vec2(520., 566.) : k < 4. ? vec2(438., 606.) : vec2(548., 470.);
    float R = k < 1. ? 62. : k < 2. ? 38. : k < 3. ? 66. : k < 4. ? 36. : 30.;
    vec2 d = p - ctr - vec2(4.*sin(uT*.4 + k), 3.*cos(uT*.33 + k*2.)) - on*3.; float r = length(d), an = atan(d.y, d.x), am = abs(mod(an - k*1.9 + 3.1416, 6.28318) - 3.1416);
    if (r < R + 1.5 && am > .20) {
      vec3 v = mix(vec3(.08,.30,.16), vec3(.22,.52,.24), r/R)*(.85 + .3*pow(.5 + .5*cos(an*11.), 8.));
      v += vec3(.45,.75,.42)*(smoothstep(R - 5., R - 1., r) + smoothstep(.27, .21, am))*.8; c = v; al = .97*ne;
    }
  }
  // Petals fallen on the surface
  for (float k = 0.; k < 9.; k++) {
    vec2 ct = vec2(mod(h1(k + 3.)*600. + uT*(3. + 3.*h1(k)), 620.) - 20., h1(k + 9.)*600. + 14.*sin(uT*.3 + k*2.));
    vec2 e = rot(k*1.7 + .4*sin(uT*.35 + k))*(p - ct - on*9.); e.y *= 1.7; float rr = length(e);
    if (rr < 7. && !(e.x > 3.5 && abs(e.y) < 1.8)) { c = mix(uC, uB, .22 + .25*smoothstep(4., -6., e.x)); al = .95*ne; }
  }
  // A lotus resting on top
  vec2 d = p - vec2(66., 78.); float r = length(d), an = atan(d.y, d.x);
  for (float k = 0.; k < 3.; k++) { float R = (40. - k*11.)*(.62 + .38*pow(abs(cos(an*3.5 + k*1.1)), .7))*smoothstep(1., 2.4, uT); if (r < R) { al = ne; c = mix(mix(uC, uB, .35 + .4*r/R - k*.12), uC, smoothstep(R - 4., R - 1., r)); } }
  if (r < 7.*ne) c = vec3(1.,.80,.30);
  o = vec4(c, al);
}`;
// Chaque carpe est dessinée seulement dans un carré autour d'elle, pour rester fluide.
const VS_CARRE = `#version 300 es
uniform vec4 uCarre; out vec2 uv;
void main(){ vec2 c = vec2(gl_VertexID&1, gl_VertexID>>1)*2.-1.; vec2 p = uCarre.xy + c*uCarre.z; uv = vec2(p.x/576., 1.-p.y/632.); gl_Position = vec4(uv*2.-1., 0., 1.); }`;
// centre et rayons de l'ovale, vitesse, taille, départ ; les plus profondes d'abord
const BANC = [[300, 330, 230, 245, .20, .80, 1.0], [286, 300, 165, 175, .27, 1.42, 3.6], [170, 420, 110, 130, -.33, .72, .6], [400, 190, 118, 112, -.36, .84, 3.7], [300, 330, 165, 175, .27, 1.30, .85]];
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'koi', nom: 'Koi', envie: 'I want fish', autre: 'Generate other koi', teinte: '#ff8a5c',
  astuce: 'Click the water to make ripples.',
  palettes: {
    kohaku: pal('Red and white', [.03,.24,.32], [.94,.24,.08], [.96,.92,.88], [.34,.78,.82]),
    or: pal('Gold', [.03,.16,.34], [1,.60,.08], [1,.92,.62], [.42,.66,1]),
    sakura: pal('Pink', [.18,.08,.28], [.94,.30,.52], [1,.88,.92], [.80,.52,.94]),
    nuit: pal('Midnight blue', [.02,.09,.22], [.20,.44,.96], [.86,.93,1], [.32,.52,.94]),
  },
  source: KOI + EAU + NENUPHARS,
  preparer(gl, { programme, plein, vide, VS_PLEIN, ENTETE, communs, alpha }) {
    const eau = programme(VS_PLEIN, ENTETE + ONDES + EAU), koi = programme(VS_CARRE, ENTETE + ONDES + KOI), nen = programme(VS_PLEIN, ENTETE + ONDES + NENUPHARS);
    let avant = 0; const banc = BANC.map(([x, y]) => [x, y, 0]);
    return (t, o) => {
      const u = communs(t, o, this.palettes[o.palette]), voile = Math.min(1, Math.max(0, (t - .1) / 1.4)), r = Moteur.hasard(o.graine || 0);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); eau.utiliser(u); plein(); alpha();
      koi.utiliser({ ...u, uVoile: voile });
      const [ax, ay, faim] = u.uAppat, dt = Math.min(.05, Math.max(0, t - avant)); avant = t; this.tetes = [];
      BANC.forEach(([cx0, cy0, rx0, ry0, vit, ta, dep], id) => {
        // Quand on les nourrit, elles resserrent leur ronde autour des granulés.
        const b = banc[id], k = 1 - Math.exp(-dt * 1.1), f = b[2] += (faim - b[2]) * k; b[0] += ((faim > .05 ? ax : cx0) - b[0]) * k; b[1] += ((faim > .05 ? ay : cy0) - b[1]) * k; const cx = cx0 + (b[0] - cx0) * f, cy = cy0 + (b[1] - cy0) * f, serre = 1 - .52 * f, rx = rx0 * serre, ry = ry0 * serre;
        const d = dep + (o.graine ? r() * 6.28 : 0), a = t * vit + d, sg = Math.sign(vit), tx = -rx * Math.sin(a) * sg, ty = ry * Math.cos(a) * sg, L = Math.hypot(tx, ty);
        const x = cx + rx * Math.cos(a) - tx / L * 95 * ta, y = cy + ry * Math.sin(a) - ty / L * 95 * ta;   // milieu du corps
        this.tetes.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
        koi.mettre({ uCtr: [cx, cy], uRay: [rx, ry], uId: id, uVit: vit, uTa: ta, uDep: d });
        gl.bindVertexArray(vide);
        for (const ombre of [1, 0]) { koi.mettre({ uOmbre: ombre, uCarre: [x + ombre * 15, y + ombre * 22, 150 * ta + 14, 0] }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      });
      nen.utiliser(u); plein();
    };
  },
});
}
