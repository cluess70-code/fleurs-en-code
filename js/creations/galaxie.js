// Création : une galaxie spirale de 38 000 étoiles, calculée étoile par étoile.
{
const VS = `#version 300 es
precision highp float; precision highp int;
uniform float uT, uGraine; uniform vec2 uAngle, uSouris; uniform vec3 uA, uB, uC, uD;
out vec3 vC; out float vN;
BRUIT
void main(){
  float i = float(gl_VertexID), a = h1(i*.0131 + 1.), b = h1(i*.0217 + 2.), c = h1(i*.0373 + 3.), d = h1(i*.0419 + 4.);
  float bras = uGraine < .5 ? 2. : 2. + floor(h1(uGraine)*4.), tours = uGraine < .5 ? 3.6 : 2.2 + 3.*h1(uGraine + 5.);
  float r = pow(a, .62);                                   // distance from the center
  float bulbe = step(.80, d); r = mix(r, .24*pow(a, 1.3), bulbe);
  float ecart = (b + h1(i*.0533) + h1(i*.0611) - 1.5)*(.95 - .45*r);
  float th = floor(c*bras)/bras*6.28318 + log(r*7. + .35)*tours*1.05 + 0.;
  float disque = step(.62, h1(i*.0457))*(1. - bulbe); ecart += disque*(h1(i*.0331) - .5)*3.2;   // stars between the arms
  th += ecart*mix(.95, 3., bulbe) - uT*.09;
  float naissance = smoothstep(0., 1., uT*.62 - r*.9);
  r *= mix(1.9, 1., naissance);
  vec3 p = vec3(cos(th)*r, (h1(i*.0713) - .5)*(.06 + .24*exp(-r*7.)), sin(th)*r)*300.;
  float tang = .98 + clamp(uAngle.y, -.9, .9) + uSouris.y*.12, lac = -uAngle.x + uSouris.x*.15;
  p.xz = rot(lac)*p.xz; p.yz = rot(tang)*p.yz; p.xy = rot(-.38)*p.xy;
  float prof = 900./(900. - p.z);
  vec2 q = vec2(288., 312.) + vec2(p.x, -p.y)*prof;
  vec3 k = mix(uA, uB, smoothstep(.06, .42, r)); k = mix(k, uC, smoothstep(.42, 1., r));
  float rose = step(.93, h1(i*.0911))*smoothstep(.25,.45,r)*(1.-smoothstep(.12,.3,abs(ecart)));
  k = mix(k, uD*1.5, rose);
  float grande = step(.985, h1(i*.0977));
  vC = k*(.46 + .55*h1(i*.0813) + grande*.9 + rose*.35)*naissance*(1. - .45*smoothstep(.2,.7,abs(ecart)));
  vC *= .85 + .15*sin(uT*2. + i);
  gl_Position = vec4(q.x/288.-1., 1.-q.y/316., 0., 1.);
  gl_PointSize = (1.8 + 3.*grande + 2.*rose)*prof; vN = 0.;
  if (gl_VertexID < 1500) {                                 // gas clouds: large, soft, along the arms
    vN = 1.; gl_PointSize = (18. + 34.*h1(i*.0171))*prof*smoothstep(.10, .5, r);
    vC = mix(k, uD, .45*step(.6, d))*.052*naissance*(1. - smoothstep(.3, .9, abs(ecart)));
  }
}`;
const FS = `#version 300 es
precision highp float; in vec3 vC; in float vN; out vec4 o;
void main(){ float d = length(gl_PointCoord-.5)*2.; o = vec4(vC, mix(smoothstep(1.05, .2, d), pow(max(0., 1.-d), 1.6), vN)); }`;
const FOND = `
void main(){
  vec2 p = P, d = p - vec2(288.,312.); vec3 c = vec3(0.);
  vec2 g = floor(p/8.); float n = h2(g + 11. + uGraine);
  c += vec3(.8,.85,1.)*step(.962, n)*smoothstep(.36, 0., length(fract(p/8.)-.5))*(.4 + .4*sin(uT*(1.+n*3.) + n*60.));
  float tang = .98 + clamp(uAngle.y,-.9,.9) + uSouris.y*.12;
  vec2 e = rot(-.38)*vec2(d.x, d.y); e.y /= max(.24, abs(sin(tang))*.9 + .1);
  float r = length(e), ouv = smoothstep(.1, 1.6, uT);
  c += uA*(exp(-length(d)/20.)*.75 + exp(-r/52.)*.42)*ouv;
  c += mix(uB, uC, .5)*exp(-r/120.)*.16*(.5 + fbm(e*.02 + uT*.02))*ouv;
  // Far away: clouds of dust, big stars and small galaxies all around.
  float loin = smoothstep(230., 460., length(d)), n1 = fbm(p*.0045 + 2. + uGraine), n2 = fbm(p*.009 + n1*2.);
  c += (mix(uC, uB, n2)*smoothstep(.46, .82, n1)*.42*n2 + uD*.10*smoothstep(.55, .85, n2))*loin*ouv;
  vec2 k = p/84., i = floor(k); float m = h2(i + 5. + uGraine); vec2 s = (fract(k) - .5 - .5*(vec2(h2(i + 1.), h2(i + 2.)) - .5))*84.; float l = length(s);
  if (m > .55) c += mix(vec3(1.), m > .8 ? uD : uC, .4)*loin*(exp(-l*l/3.)*1.1 + .5*exp(-abs(s.x)/7. - abs(s.y)*1.6) + .5*exp(-abs(s.y)/7. - abs(s.x)*1.6))*(.7 + .3*sin(uT + m*50.));
  else if (m > .44) { s = rot(m*90.)*s; s.y *= 2.4; float a = length(s); c += mix(uA, uB, smoothstep(0., 14., a))*loin*exp(-a/6.)*(.7 + .3*sin(atan(s.y, s.x)*2. + a*.5)); }
  o = vec4(c, 1.);
}`;
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'galaxie', nom: 'The galaxy', envie: 'I want a galaxy', autre: 'Generate another galaxy', teinte: '#b7a2ff',
  astuce: 'Drag to tilt it.',
  palettes: {
    nebuleuse: pal('Nebula', [1,.84,.60], [.86,.42,.86], [.32,.44,1], [1,.30,.52]),
    or: pal('Gold', [1,.94,.78], [1,.68,.30], [.76,.28,.14], [1,.86,.40]),
    glace: pal('Ice', [1,1,1], [.46,.86,1], [.18,.42,.92], [.62,1,.94]),
    jade: pal('Jade', [.96,1,.80], [.36,.92,.60], [.08,.52,.62], [.92,1,.42]),
  },
  source: VS.replace('BRUIT\n', ''),
  preparer(gl, { programme, plein, VS_PLEIN, ENTETE, BRUIT, communs, additif, points }) {
    const etoiles = programme(VS.replace('BRUIT', BRUIT), FS), fond = programme(VS_PLEIN, ENTETE + FOND);
    return (t, o) => {
      const u = communs(t, o, this.palettes[o.palette]);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(u); plein();
      additif(); etoiles.utiliser(u); points(38000);
    };
  },
});
}
