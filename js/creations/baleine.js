// Création : une baleine à bosse et son petit. Le corps, les nageoires et la queue sont des surfaces 3D calculées.
{
const CORPS = `
uniform float uT, uTaille, uPhase, uPiece, uCote; uniform vec2 uLieu, uAngle, uSouris;
float arc(float s, float p, float q){ return pow(max(sin(3.14159*pow(clamp(s*.955 + .012, 0., 1.), p)), 0.), q); }
// La colonne : s = 0 au museau, 1 à la naissance de la queue. L'onde de nage grandit vers l'arrière.
vec3 colonne(float s){ return vec3(-190. + 372.*s, (3. + 30.*s*s)*sin(uT*1.25 + uPhase - s*2.7) + 12.*s*s, 0.); }
vec3 surface(vec2 a){
  if (uPiece < .5) {                                                       // corps
    float s = clamp(a.x, 0., 1.), an = a.y*3.14159, bout = sqrt(clamp(s/.035, 0., 1.));
    float h = 37.*arc(s, .70, .72), b = 50.*arc(s, .60, .80), l = 42.*arc(s, .66, .74);
    b *= 1. + .10*exp(-pow((s-.20)*6., 2.)); h *= 1. - .22*exp(-pow((s-.07)*13., 2.));
    vec3 c = colonne(s); float co = cos(an), si = sin(an);
    return c + vec3(0., co > 0. ? co*h : co*b, si*l)*bout;
  }
  if (uPiece < 1.5) {                                                      // queue : deux lobes horizontaux
    float u = a.x, v = a.y*.5 + .5; vec3 c = colonne(1.), av = c - colonne(.94); float pli = atan(av.y, av.x) + .55*cos(uT*1.25 + uPhase - 3.1);
    float corde = mix(40., 5., pow(u, 1.25)), rec = 62.*pow(u, 1.55) - 6.;
    vec3 p = vec3(rec + (v - .35)*corde - 10.*(1.-u)*v, 4.*u*sin(uT*1.25 + uPhase - 4.), uCote*(u*108. + 1.));
    p.y += sin(3.14*v)*2.5*(1.-u); p.xy = mat2(cos(pli), sin(pli), -sin(pli), cos(pli))*p.xy;
    return c + p;
  }
  if (uPiece < 2.5) {                                                      // longues nageoires, au bord bosselé
    float u = a.x, v = a.y*.5 + .5, bat = .42*sin(uT*.85 + uPhase + 1.) - .55;
    float corde = 30.*pow(max(1.-u*.93, 0.), .55)*(.72 + .5*sin(3.14*min(u + .18, 1.)));
    vec3 p = vec3(u*62. + (v - .3)*corde - 2.6*(1.-v)*sin(u*31.), 0., uCote*u*112.); p.y = sin(3.14*v)*3.*(1.-u);
    float cb = bat*(.55 + .6*u); p.yz = vec2(p.y*cos(cb) + abs(p.z)*sin(cb), p.z*cos(cb));
    return colonne(.27) + vec3(-8., -20., uCote*30.) + p;
  }
  float u = a.x, v = a.y*.5 + .5;                                          // petit aileron du dos
  return colonne(.69) + vec3((v - .5)*46.*(1.-u) + 24.*u*u, 17. + 21.*u - 6.*v*(1.-u), 0.);
}
vec3 tourner(vec3 p){
  float lac = .46 + .10*sin(uT*.21) + uAngle.x + uSouris.x*.16, tang = .40 + clamp(uAngle.y, -1., 1.) + uSouris.y*.12;
  p.xy = mat2(cos(.13), -sin(.13), sin(.13), cos(.13))*p.xy;
  p.xz = mat2(cos(lac), sin(lac), -sin(lac), cos(lac))*p.xz; p.yz = mat2(cos(tang), sin(tang), -sin(tang), cos(tang))*p.yz; return p;
}`;
const VS = `#version 300 es
precision highp float; layout(location=0) in vec2 a; out vec2 q; out vec3 N, M; out float vZ;
${CORPS}
void main(){
  vec3 p = surface(a), n = cross(surface(a + vec2(.012,0.)) - surface(a - vec2(.012,0.)), surface(a + vec2(0.,.03)) - surface(a - vec2(0.,.03)));
  M = p; q = a; N = tourner(n); p = tourner(p); vZ = p.z;
  float prof = 1100./(1100. - p.z*uTaille); vec2 s = uLieu + vec2(p.x, -p.y)*uTaille*prof;
  gl_Position = vec4(s.x/288.-1., 1.-s.y/316., -p.z/900., 1.);
}`;
const FS = `#version 300 es
precision highp float; precision highp int; in vec2 q; in vec3 N, M; in float vZ; out vec4 o;
uniform vec3 uA, uB, uC, uD; uniform float uT, uPiece, uFondu, uPhase, uGraine;
BRUIT
void main(){
  vec3 n = normalize(N); if (n.z < 0.) n = -n;
  float s = q.x, an = q.y*3.14159, bas = uPiece < .5 ? -cos(an) : 0., px;
  float jour = .5 + .5*dot(n, normalize(vec3(-.25, .92, .35)));
  vec3 dos = mix(uA*.75, uB*.80, .25 + .5*fbm(M*.022)), ventre = uC*.72, c;
  if (uPiece < .5) {
    float lim = -.10 + .40*smoothstep(.45, .95, s) + .09*sin(s*17.) + .16*(bruit(vec2(s*22., q.y*3.)) - .5);
    float v = smoothstep(lim, lim + .10, bas); c = mix(dos, ventre, v);
    // Sillons de la gorge
    float sil = .5 + .5*cos(an*58.); float zone = v*smoothstep(.54, .40, s)*smoothstep(.015, .05, s);
    c *= 1. - .62*zone*smoothstep(.45, .85, sil);
    // Bouche et œil
    float cote = abs(q.y), bouche = cote - .56 - .10*smoothstep(.10, .20, s) + .05*sin(s*20.);
    c = mix(c, uA*.10, smoothstep(.022, .008, abs(bouche))*step(s, .205));
    vec2 e = vec2((s - .232)*390., (cote - .585)*105.); float de = length(e);
    c = mix(c, uC*.72, smoothstep(6.6, 5., de)); c = mix(c, vec3(.01), smoothstep(4.4, 3.4, de)); c += vec3(1.)*smoothstep(1.7, .6, length(e + vec2(1.2, 1.4)));
    // Bosses de la tête
    vec2 g = vec2(s*52., cote*13.), id = floor(g); float bo = smoothstep(.36, .16, length(fract(g) - .5))*step(s, .17)*step(cote, .42)*step(.45, h2(id));
    c += uC*.40*bo;
    // Constellations sur le dos
    vec2 k = vec2(s*62., q.y*21.), ik = floor(k); float et = h2(ik + 7. + uGraine);
    c += mix(uD, uC, h2(ik + 2.))*step(.80, et)*smoothstep(.36, .05, length(fract(k) - .5))*(1.-v)*step(.14, s)*(.55 + .55*sin(uT*1.6 + et*80.));
  } else if (uPiece < 1.5) {
    c = mix(dos, ventre*.9, smoothstep(.45, .62, fbm(vec2(q.x*5., q.y*2. + 4.)))*.55); c *= .85 + .3*smoothstep(.6, 1., abs(q.y));
  } else if (uPiece < 2.5) { c = mix(dos, ventre, .30 + .45*smoothstep(.40, .62, fbm(vec2(q.x*7., q.y*2.)))); }
  else c = dos;
  c *= .34 + 1.05*pow(jour, 1.5);
  float cau = pow(1. - abs(sin(M.x*.052 + 1.7*sin(M.z*.05 + uT*.7) + uT*.5)*cos(M.z*.06 - uT*.4 + 1.3*sin(M.x*.03))), 5.);   // reflets de la surface
  c += uD*cau*.34*smoothstep(.55, .95, jour);
  float bord = pow(1. - abs(n.z), 2.6); c += uD*bord*(.35 + .65*jour);
  if (uPiece > .5) c = mix(c, uD, .55*(1. - smoothstep(.0, .10, min(1.-abs(q.y), (1.-q.x)*2.))));
  o = vec4(mix(uA*.30, c, uFondu), 1.);
}`;
const FOND = `
void main(){
  vec2 p = P; float y = p.y/632.;
  vec3 c = mix(uB*.42, uA*.16, smoothstep(-.05, .62, y));
  float x = (p.x - 250. - uSouris.x*20.)/(110. + p.y*.85);
  float ray = pow(fbm(vec2(x*4.6 + uT*.05, uT*.08)), 2.)*1.7 + .35*fbm(vec2(x*13. - uT*.07, 3.));
  c += uD*ray*smoothstep(.95, 0., y)*smoothstep(1.6, .2, abs(x))*.40;
  float su = pow(1. - abs(sin(p.x*.035 + 2.*sin(p.y*.05 + uT*.6) + uT*.4)), 6.); c += uC*su*smoothstep(46., 0., p.y)*.55;   // la surface, tout en haut
  float fo = 566. + 34.*(fbm(vec2(p.x*.010 + 3. + uGraine, 1.)) - .5)*2.; vec3 roc = uA*(.10 + .12*fbm(p*.03));
  c = mix(c, roc + uD*.10*exp(-max(p.y - fo, 0.)*.3), smoothstep(fo - 1., fo + 1., p.y));
  for (float k = 0.; k < 2.; k++) {                                                  // algues
    float pas = 26. + 13.*k, id = floor(p.x/pas), h = (46. + 90.*h1(id + k*9. + uGraine))*step(.42, h1(id*1.7 + k)), v = (606. - p.y)/max(h, 1.);
    float xx = (fract(p.x/pas) - .5)*pas - 9.*v*sin(uT*.8 + id + v*2.6); if (v > 0. && v < 1.) c = mix(c, mix(uA*.35, uD*.55, v), smoothstep(4.6*(1.-v)*(.7 + .5*sin(v*26.)) + 1., .6, abs(xx)));
  }
  for (float k = 0.; k < 3.; k++) {                                                  // plancton
    float t = 24. + k*14.; vec2 q = p + vec2(uT*(9. + 7.*k), 6.*sin(uT*.4 + p.x*.02 + k)); vec2 g = floor(q/t); float n = h2(g + k*7.);
    c += uC*step(.80, n)*smoothstep(.12 - k*.02, 0., length(fract(q/t) - .5 - .5*(vec2(h2(g+1.), h2(g+2.)) - .5)))*(.26 + .22*sin(uT + n*50.));
  }
  float a = uClic.z; vec2 src = vec2(96., 292.);                                    // le chant : des cercles qui partent de la tête
  for (float k = 0.; k < 4.; k++) { float b = a - k*.34, d = length(p - src); if (b > 0. && a < 7.) c += uD*exp(-pow((d - b*165.)/(4. + b*3.), 2.))*exp(-b*.75)*.9; }
  o = vec4(c*smoothstep(0., .9, uT), 1.);
}`;
const VS_BANC = `#version 300 es
precision highp float; precision highp int; uniform float uT, uGraine; uniform vec3 uC, uD; out vec3 vC; out vec2 q;
BRUIT
void main(){                                                                          // un banc de petits poissons
  float i = float(gl_InstanceID), a = h1(i + 1.), b = h1(i*1.7 + 2.), t = uT*.30;
  vec2 c = vec2(430. + 130.*sin(t + .5), 470. + 46.*sin(t*1.7)), v = normalize(vec2(-130.*cos(t + .5), 78.*cos(t*1.7))*-1.);
  vec2 e = vec2((a - .5)*150., (b - .5)*74.)*(1. + .25*sin(uT*.6 + i)); c += e + 5.*vec2(sin(uT*1.8 + i), cos(uT*1.5 + i*2.));
  vec2 k = vec2(gl_VertexID&1, gl_VertexID>>1)*2.-1.; q = k; float s = 6.5 + 4.*h1(i + 5.);
  vec2 p = c + v*k.x*s + vec2(-v.y, v.x)*(k.y*s*.42 + 1.4*sin(uT*9. + i)*step(k.x, 0.));
  vC = mix(uD, uC, a)*(.45 + .5*smoothstep(-.4, 1., sin(uT*1.2 + a*5.)))*smoothstep(1.2, 2.6, uT);
  gl_Position = vec4(p.x/288.-1., 1.-p.y/316., 0., 1.);
}`;
const FS_BANC = `#version 300 es
precision highp float; in vec3 vC; in vec2 q; out vec4 o;
void main(){ float x = q.x*.5 + .5, w = x > .25 ? sqrt(max(0., 1. - pow((x - .62)/.38, 2.))) : 1. - x*3.2; if (abs(q.y) > w) discard; o = vec4(vC*(.7 + .5*(1. - abs(q.y))), .95); }`;
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'baleine', nom: 'La baleine', envie: 'Je veux une baleine', autre: 'Changer de fond marin', teinte: '#6fb6ff',
  astuce: 'Clique pour voir son chant se propager, glisse pour tourner autour.', pastille: 'd',
  palettes: {
    abysse: pal('Abysse', [.05,.17,.40], [.16,.44,.76], [.86,.94,1], [.42,.78,1]),
    lagon: pal('Lagon', [.02,.24,.30], [.12,.56,.60], [.92,1,.94], [.40,1,.86]),
    crepuscule: pal('Crépuscule', [.20,.10,.36], [.56,.28,.62], [1,.90,.90], [1,.58,.66]),
    lune: pal('Pleine lune', [.11,.13,.21], [.36,.41,.54], [.98,.98,.94], [.80,.88,1]),
  },
  source: CORPS + '\n' + FS.replace('BRUIT\n', ''),
  preparer(gl, { programme, plein, vide, VS_PLEIN, ENTETE, BRUIT, communs, alpha, maille }) {
    const fond = programme(VS_PLEIN, ENTETE + FOND), corps = programme(VS, FS.replace('BRUIT', BRUIT)), banc = programme(VS_BANC.replace('BRUIT', BRUIT), FS_BANC);
    const mCorps = maille(80, 48), mNage = maille(30, 12);
    return (t, o) => {
      const u = communs(t, o, this.palettes[o.palette]);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(u); plein();
      alpha(); banc.utiliser(u); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 46); gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); corps.utiliser(u);
      const ne = 1 - (1 - Math.min(1, t / 3.4)) ** 3;
      // Le petit nage au-dessus et un peu en arrière
      for (const [x, y, s, p, f] of [[404, 158, .42, 2.2, .74], [262, 322, 1.10, 0, 1]]) {
        gl.clear(gl.DEPTH_BUFFER_BIT);
        corps.mettre({ uLieu: [x + (1 - ne) * 420 + 12 * Math.sin(t * .23 + p), y + 13 * Math.sin(t * .42 + p)], uTaille: s, uPhase: p, uFondu: f * Math.min(1, t / 1.4), uCote: 1, uPiece: 0 }); mCorps();
        for (const piece of [1, 2]) for (const cote of [-1, 1]) { corps.mettre({ uPiece: piece, uCote: cote }); mNage(); }
        corps.mettre({ uPiece: 3 }); mNage();
      }
      gl.disable(gl.DEPTH_TEST);
    };
  },
});
}
