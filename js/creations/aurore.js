// Création : une aurore boréale au-dessus d'un lac de montagne, avec son reflet.
{
const FS = `
float crete(float x, float k){
  float a = .5, s = 0.; vec2 p = vec2(x*(.0058 + k*.0016) + k*13. + 4.3 + uGraine*1.7, k*4.);        // arêtes vives : 1 - |bruit|
  for (int i = 0; i < 5; i++) { s += a*(1. - abs(bruit(p)*2. - 1.)); p = p*2.1 + 3.; a *= .47; }
  return s;
}
// Un rideau de lumière : une ligne qui ondule, étirée vers le haut en fins rayons.
float rideau(vec2 p, float k, out float haut){
  float t = uT*.10 + k*4.1 + uGraine;
  float x = p.x + 46.*sin(p.y*.011 + t*2. + k) + uSouris.x*(14. + 8.*k);
  float base = 236. - k*46. + 84.*(fbm(vec2(x*.0040 + t*.55, k*3. + t*.22)) - .5)*2. + 26.*sin(x*.013 + t*3.);
  haut = (base - p.y)/(150. + 95.*fbm(vec2(x*.008 - t, k)));
  float rai = .28 + .95*pow(fbm(vec2(x*.050 + t*1.8, k*5. + uT*.07)), 1.5)*1.9;
  float e = smoothstep(-.12, .10, haut)*exp(-max(haut, 0.)*2.7);
  return e*rai*(.30 + 1.1*smoothstep(.30, .62, fbm(vec2(x*.0055 + t*.8, k*9.))));
}
vec3 ciel(vec2 p){
  vec3 c = mix(uA*.38, uA*.85, smoothstep(0., 400., p.y));
  vec2 g = floor(p/8.); float n = h2(g + 5.);
  c += vec3(.9,.95,1.)*step(.955, n)*smoothstep(.36, 0., length(fract(p/8.)-.5))*(.45 + .4*sin(uT*(1. + n*2.) + n*80.));
  float ne = smoothstep(.2, 2.6, uT);
  for (float k = 0.; k < 3.; k++) {
    float h, r = rideau(p, k, h);
    vec3 t = mix(uB, uC, smoothstep(.08, .75, h)); t = mix(t, uD, smoothstep(.55, 1.5, h)); t = mix(vec3(.85,1.,.88), t, smoothstep(-.04, .07, h));
    c += t*r*(.80 - .14*k)*ne;
  }
  // Étoile filante de temps en temps
  float s = uT*.13, i = floor(s), f = fract(s)*7.; vec2 a = vec2(80. + 380.*h1(i), 30. + 110.*h1(i + 4.)), d = p - a - vec2(150.,64.)*f; vec2 v = normalize(vec2(150.,64.));
  float le = dot(d, v); c += vec3(1.)*smoothstep(2.6, .5, abs(dot(d, vec2(-v.y, v.x))))*smoothstep(-90., 0., le)*step(le, 0.)*step(f, 1.);
  return c;
}
vec3 decor(vec2 p){
  vec3 c = ciel(p);
  float lueur = .55 + .45*sin(uT*.35);
  for (float k = 0.; k < 3.; k++) {                                        // trois plans de montagnes
    float x = p.x + uSouris.x*(4. + 9.*k), y = 486. - 235.*crete(x, k)*(1. - .30*k) + 10.*k;
    if (p.y > y) {
      float neige = smoothstep(.40, .62, fbm(vec2(x*.034 + (p.y - y)*.03, p.y*.018 + k*3.)) + .34*exp(-(p.y - y)*.030));
      vec3 m = mix(uA*(.50 - .15*k), mix(vec3(.62,.72,.84), uB, .30)*(.62 - .15*k), neige*(1. - .30*k));
      m += uB*.55*exp(-(p.y - y)*.35)*lueur; c = mix(m, uA*.55, .32*(1. - k*.4));
    }
  }
  // Une cabane éclairée au bord de l'eau
  vec2 q = p - vec2(142. - uSouris.x*26., 461.); float ax = abs(q.x), hy = -q.y;
  float mur = step(ax, 25.)*step(0., hy)*step(hy, 24.), toit = step(ax*.72 + hy, 46.)*step(21., hy), che = step(abs(q.x - 14.), 3.6)*step(20., hy)*step(hy, 49.);
  vec3 bois = vec3(.20,.12,.08)*(.7 + .5*step(.4, fract(hy/4.8))); vec3 neig = mix(vec3(.55,.66,.76), uB, .30);
  c = mix(c, vec3(.13,.09,.08), che); c = mix(c, bois, mur); c = mix(c, neig*(.55 + .5*smoothstep(8., 0., 46. - ax*.72 - hy)), toit);
  float fen = max(step(max(abs(q.x + 12.)/4.8, abs(hy - 12.5)/5.), 1.), step(max(abs(q.x - 12.)/4., abs(hy - 8.)/8.), 1.));
  c = mix(c, vec3(1.,.70,.30)*(.92 + .08*sin(uT*5.)), fen);
  c += vec3(1.,.52,.18)*exp(-length(q + vec2(0., 11.))/26.)*.42;
  float fy = hy - 49., fx = q.x - 14. - fy*.22 - 7.*sin(fy*.05 - uT*.8)*fy/60.;
  c += vec3(.36,.38,.44)*step(0., fy)*exp(-fy/46.)*smoothstep(3. + fy*.13, 0., abs(fx))*(.4 + .8*fbm(vec2(fx*.12, fy*.07 - uT*.8)));
  // Sapins de la rive
  float x = p.x + uSouris.x*30.; for (float k = 0.; k < 2.; k++) {
    float pas = 21. + 8.*k, id = floor(x/pas + k*.5), u = (fract(x/pas + k*.5) - .5)*pas, h = (26. + 46.*h1(id + k*31. + uGraine))*(.45 + .75*smoothstep(.0, 1., abs(p.x - 300.)/280.));
    float v = (462. - p.y)/h; float la = (1. - v)*pas*.52*(.62 + .38*fract(v*6.)*-1. + .38);
    if (v > 0. && v < 1. && abs(u) < la && abs(p.x - 142. + uSouris.x*26.) > 34.) c = uA*.10 + uB*.42*smoothstep(la - 3., la, abs(u))*(.4 + .6*v);
  }
  return c;
}
void main(){
  vec2 p = P; float rive = 460.; vec3 c;
  if (p.y < rive) c = decor(p);
  else {                                                                   // le lac : on regarde le décor à l'envers, troublé
    float d = p.y - rive; vec2 q = vec2(p.x + (2. + d*.085)*sin(d*.42 - uT*1.7 + 3.*bruit(vec2(p.x*.02, d*.08 - uT*.5))), rive - d*1.75 - 3.*sin(d*.6 + uT));
    c = decor(q)*(.70 - .24*d/172.);
    c += uC*.16*smoothstep(.62, .80, bruit(vec2(p.x*.018, d*.24 - uT*.5)))*smoothstep(0., 60., d);
    c += uB*.35*exp(-d*.5);
  }
  o = vec4(c*smoothstep(0., .9, uT), 1.);
}`;
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'aurore', nom: 'L’aurore boréale', envie: 'Je veux une aurore', autre: 'Générer un autre paysage', teinte: '#7ff0b2',
  astuce: 'Déplace la souris pour regarder autour.',
  palettes: {
    boreale: pal('Verte', [.05,.10,.24], [.20,.94,.52], [.12,.72,.72], [.64,.26,.88]),
    magenta: pal('Magenta', [.11,.06,.24], [.98,.32,.62], [.66,.26,.94], [.26,.40,1]),
    azur: pal('Azur', [.03,.10,.26], [.32,.80,1], [.22,.42,1], [.66,.44,1]),
    or: pal('Dorée', [.15,.08,.17], [1,.76,.30], [1,.42,.26], [.80,.22,.56]),
  },
  source: FS,
  preparer(gl, { programme, plein, VS_PLEIN, ENTETE, communs }) {
    const prog = programme(VS_PLEIN, ENTETE + FS);
    return (t, o) => { gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); prog.utiliser(communs(t, o, this.palettes[o.palette])); plein(); };
  },
});
}
