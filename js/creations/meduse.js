// Création : trois méduses de verre qui nagent. L'ombrelle est une surface 3D, les tentacules des rubans.
{
const NAGE = `
uniform float uT, uGraine, uTaille, uPhase; uniform vec2 uLieu, uAngle, uSouris;
float pouls(float r){ float x = uT*1.55 + uPhase - r; return .5 + .5*sin(x + .55*sin(x)); }   // contraction
vec3 ombrelle(float a, float v){                                                              // v : 0 sommet, 1 bord
  float k = pouls(v*.9), R = 92.*(sin(v*1.72)*(1. + .10*v) - .26*k*v*v);
  R *= 1. + .035*v*v*sin(a*16.);
  return vec3(cos(a)*R, 76.*cos(v*1.62) + 15.*k*(1.-v) - 6.*v*v*v*sin(a*8.), sin(a)*R);
}
vec4 placer(vec3 p){
  float lac = uT*.12 - uAngle.x + uPhase, tang = .34 + clamp(uAngle.y, -.8, .8) + uSouris.y*.12;
  p.xz = rot(lac)*p.xz; p.yz = rot(tang)*p.yz;
  p.xy = rot(.20*sin(uT*.31 + uPhase) + uSouris.x*.14)*p.xy;
  vec2 q = uLieu + vec2(14.*sin(uT*.27 + uPhase*2.), -13.*pouls(1.4) + 12.*sin(uT*.21 + uPhase)) + vec2(p.x, -p.y)*uTaille;
  return vec4(q.x/288.-1., 1.-q.y/316., -p.z/900., 1.);
}`;
const VS_OMBRELLE = `#version 300 es
precision highp float; precision highp int; layout(location=0) in vec2 a; out vec2 s; out vec3 N;
BRUIT NAGE
void main(){
  float an = a.x*6.28318, v = (a.y*.5+.5);
  vec3 p = ombrelle(an, v), du = ombrelle(an+.02, max(v,.02)) - ombrelle(an-.02, max(v,.02)), dv = ombrelle(an, v+.02) - ombrelle(an, v-.02);
  vec4 c = placer(p); s = vec2(an, v);
  vec3 n = normalize(cross(du, dv)); float tang = .34 + clamp(uAngle.y,-.8,.8);
  n.xz = rot(uT*.12 - uAngle.x + uPhase)*n.xz; n.yz = rot(tang)*n.yz; N = n; gl_Position = c;
}`;
const FS_OMBRELLE = `#version 300 es
precision highp float; in vec2 s; in vec3 N; out vec4 o; uniform vec3 uA, uB, uC, uD; uniform float uT, uPhase, uFondu;
void main(){
  float v = s.y, bord = pow(1. - abs(normalize(N).z), 2.2);
  float cote = pow(.5 + .5*cos(s.x*16.), 14.)*smoothstep(.12, .5, v);
  float onde = exp(-pow((fract(uT*.25 + uPhase*.1) *1.4 - v)*7., 2.));                       // lueur qui descend
  vec3 c = uA*(.10 + .16*v) + uB*bord*.95 + uC*cote*(.22 + .5*onde) + uB*onde*.18;
  float trefle = smoothstep(.09, .0, abs(length(vec2(v*2.6 - .62, 0.)) - .24 - .12*abs(cos(s.x*2.))));
  c += uD*trefle*.50*step(v, .52);
  c += uC*smoothstep(.93, 1., v)*.75;
  c += vec3(1.)*pow(bord, 5.)*.35;
  o = vec4(c*uFondu, .62);
}`;
const VS_TENTACULE = `#version 300 es
precision highp float; precision highp int; layout(location=0) in vec2 a; out vec3 vC; out float vA;
uniform vec3 uA, uB, uC, uD; uniform float uFondu, uPousse, uBras;
BRUIT NAGE
void main(){
  float i = float(gl_InstanceID), h = h1(i + 3. + uPhase), h_ = h1(i*2.3 + 8.);
  float an, L, w, s = a.x; vec3 p;
  if (uBras > .5) { an = i*1.2566 + .4; L = 215. + 55.*h; w = 11.*(1. - s*.85)*(.65 + .5*sin(s*34. + i*2. - uT*1.6)); p = vec3(cos(an)*16., 34., sin(an)*16.); }
  else { an = (i + .35*h)*6.28318/34.; L = 190. + 230.*h; w = 1.5; p = ombrelle(an, 1.); }
  float d = s*L*uPousse, on = uT*1.55 + uPhase - s*4.6;
  float amp = s*(uBras > .5 ? 20. : 34.);
  p.y -= d;
  p.x += amp*sin(on + h*2.) + cos(an)*(-22.*s + 16.*s*pouls(1.2 + s*3.)) + 14.*s*s*sin(uT*.4 + i);
  p.z += amp*.8*cos(on*.8 + h_*3.) + sin(an)*(-22.*s + 16.*s*pouls(1.2 + s*3.));
  p.x += a.y*w;
  vC = (uBras > .5 ? mix(uD, uB, s)*.36 : mix(uC, uA, s)*(.42 + .25*h_ + .9*exp(-pow((fract(uT*.22 + h) - s)*9., 2.))))*(1. - s*s*.85)*uFondu;
  vA = a.y; gl_Position = placer(p);
}`;
const FS_TENTACULE = `#version 300 es
precision highp float; in vec3 vC; in float vA; out vec4 o;
void main(){ o = vec4(vC*(.55 + .75*vA*vA), .85); }`;
const FOND = `
void main(){
  vec2 p = P; float y = p.y/632.;
  vec3 c = uA*mix(.30, .03, smoothstep(0., .85, y));
  float x = (p.x - 330. - uSouris.x*20.)/(120. + p.y*.75);                                  // rayons venus de la surface
  float ray = pow(fbm(vec2(x*4.2 + uT*.05, uT*.07)), 2.)*1.5 + .3*fbm(vec2(x*11. - uT*.06, 3.));
  c += uB*ray*smoothstep(1., .0, y)*smoothstep(1.7, .2, abs(x))*.36;
  for (float k = 0.; k < 3.; k++) {                                                         // plancton
    float t = 26. + k*13.; vec2 q = p + vec2(8.*sin(uT*.3 + p.y*.02 + k), uT*(5. + k*4.)); vec2 g = floor(q/t); float n = h2(g + k*7. + uGraine);
    vec2 e = fract(q/t) - .5 - .5*(vec2(h2(g+1.), h2(g+2.)) - .5);
    c += uC*step(.80, n)*smoothstep(.13 - k*.03, 0., length(e))*(.30 + .30*sin(uT + n*50.));
  }
  o = vec4(c*smoothstep(0., .9, uT), 1.);
}`;
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'meduse', nom: 'Les méduses', envie: 'Je veux des méduses', autre: 'Générer d’autres méduses', teinte: '#7fe3e8',
  astuce: 'Glisse dessus pour tourner autour.',
  palettes: {
    lagon: pal('Lagon', [.05,.26,.52], [.24,.66,.92], [.72,.96,1], [1,.52,.72]),
    rose: pal('Rose', [.36,.08,.36], [.92,.36,.66], [1,.80,.88], [1,.72,.36]),
    absinthe: pal('Absinthe', [.02,.28,.24], [.26,.86,.56], [.86,1,.68], [.42,.82,1]),
    braise: pal('Braise', [.36,.08,.05], [1,.44,.20], [1,.86,.56], [1,.30,.44]),
  },
  source: NAGE + VS_TENTACULE.replace('BRUIT NAGE\n', '') + '\n' + FS_OMBRELLE,
  preparer(gl, { programme, plein, VS_PLEIN, ENTETE, BRUIT, communs, additif, maille }) {
    const vs = s => s.replace('BRUIT', BRUIT).replace('NAGE', NAGE);
    const fond = programme(VS_PLEIN, ENTETE + FOND), omb = programme(vs(VS_OMBRELLE), FS_OMBRELLE), tent = programme(vs(VS_TENTACULE), FS_TENTACULE);
    const mOmb = maille(96, 26), mTent = maille(44, 2);
    let g0 = null, troupe;
    return (t, o) => {
      if (g0 !== o.graine) {
        g0 = o.graine; const r = Moteur.hasard(g0 + 5);
        troupe = [[470, 150, .42], [96, 420, .50], [272, 212, 1.42]].map(([x, y, s], i) => ({ x: x + (g0 ? r() * 70 - 35 : 0), y: y + (g0 ? r() * 60 - 30 : 0), s: s * (g0 ? .8 + r() * .35 : 1), p: i * 2.1 + (g0 ? r() * 6 : 0) }));
      }
      const u = communs(t, o, this.palettes[o.palette]);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(u); plein(); additif();
      const ne = Math.min(1, t / 2.6), monte = (1 - ne) ** 3 * 210;
      for (const m of troupe) {
        const v = { ...u, uTaille: m.s, uPhase: m.p, uLieu: [m.x, m.y + monte * m.s], uFondu: Math.min(1, t / 1.3) * (m.s > 1 ? 1 : .55), uPousse: .3 + .7 * ne };
        tent.utiliser({ ...v, uBras: 0 }); mTent(34); tent.mettre({ uBras: 1 }); mTent(5);
        omb.utiliser(v); mOmb();
      }
    };
  },
});
}
