// Création : un cerisier qui pousse branche par branche, fleurit, puis perd ses pétales au vent.
{
const VENT = `
vec2 vent(vec2 p, float t, float f){ float h = clamp((600.-p.y)/520., 0., 1.5); p.x += f*sin(t*.8 + p.y*.008 + p.x*.004)*h*h; return p; }`;
const VS_FLEUR = `#version 300 es
precision highp float; layout(location=0) in vec4 a; layout(location=1) in vec4 b;   // x, y, size, birth; angle, tint, fall, -
uniform float uT, uForce, uNu, uGel; uniform vec2 uSouris; out vec2 q; out float vT, vG;
VENT
void main(){
  vec2 c = vec2(gl_VertexID&1, gl_VertexID>>1)*2.-1.; float g = smoothstep(0., 1., (uT - a.w)/.55)*step(uNu, fract(sin(dot(a.xy, vec2(12.9898, 78.233)))*43758.5453)); if (uGel > .5) c.y *= .6;
  g *= 1. + .25*sin(g*3.1416); vec2 p = vent(a.xy, uT, uForce);
  float an = b.x + .12*sin(uT + b.x*5.);
  p += mat2(cos(an), sin(an), -sin(an), cos(an))*c*a.z*g; q = c; vT = b.y; vG = g;
  gl_Position = vec4(p.x/288.-1., 1.-p.y/316., 0., 1.);
}`;
const FS_FLEUR = `#version 300 es
precision highp float; in vec2 q; in float vT, vG; out vec4 o; uniform vec3 uA, uB, uC, uD; uniform float uGel;
void main(){
  if (uGel > .5) { if (vG <= 0. || length(q) > 1.) discard; o = vec4(mix(vec3(.55,.66,.86), vec3(.98), clamp(.75 - .5*q.y, 0., 1.)), .95); return; }
  float r = length(q), a = atan(q.y, q.x), R = .62 + .34*abs(cos(a*2.5));           // five petals
  if (r > R || vG <= 0.) discard;
  vec3 c = mix(uB*.72, uC, vT*vT*.6 + vT*.4); c = mix(c, c*.60, smoothstep(.5, .1, r)); c = mix(c, uC, smoothstep(R - .26, R - .04, r)*(.18 + .55*vT));
  c = mix(c, uD, smoothstep(.26, .12, r)); o = vec4(c, .95);
}`;
const VS_CHUTE = `#version 300 es
precision highp float; precision highp int; uniform float uT; uniform vec2 uSouris; out vec2 q; out float vF;
BRUIT
void main(){
  float i = float(gl_InstanceID), v = 26. + 30.*h1(i + 1.), t = uT - 4.2 - 7.*h1(i + 2.);
  float vie = mod(max(t, 0.)*v, 640.), n = floor(max(t, 0.)*v/640.);
  vec2 p = vec2(60. + 470.*h1(i*3. + n), 120. + 160.*h1(i*5. + n) + vie);
  p.x += (26. + 60.*uSouris.x)*vie/160. + 22.*sin(uT*1.1 + i);
  vec2 c = vec2(gl_VertexID&1, gl_VertexID>>1)*2.-1.; q = c;
  float s = 3.4 + 2.6*h1(i + 9.); c.y *= .35 + .65*abs(sin(uT*2.2 + i)); c = rot(uT*1.4 + i)*c;
  vF = step(0., t)*smoothstep(640., 520., vie)*smoothstep(0., 40., vie);
  if (p.y > 612.) vF = 0.;
  gl_Position = vec4((p.x + c.x*s)/288.-1., 1.-(p.y + c.y*s)/316., 0., 1.);
}`;
const FS_CHUTE = `#version 300 es
precision highp float; in vec2 q; in float vF; out vec4 o; uniform vec3 uB, uC;
void main(){ if (length(q*vec2(1.,1.35)) > 1.) discard; o = vec4(mix(uB, uC, .5 + .5*q.x), .9*vF); }`;
const FOND = `
void main(){
  vec2 p = P, l = p - vec2(392. - uSouris.x*8., 176. - uSouris.y*6.); float r = length(l), ne = smoothstep(.1, 2., uT);
  vec3 c = uA*(.10 + .16*smoothstep(632., 200., p.y));
  float lune = smoothstep(104., 101., r);
  c = mix(c, uD*(.72 + .30*fbm(l*.022 + 4.) - .16*smoothstep(.5,.62,bruit(l*.03 + 9.))), lune*ne);
  c += uD*(exp(-max(r - 102., 0.)/13.)*.30 + exp(-max(r - 102., 0.)/80.)*.12)*(1.-lune)*ne;
  float br = fbm(vec2(p.x*.006 + uT*.03, p.y*.022)); c = mix(c, uB*.30, smoothstep(.42, .75, br)*smoothstep(330., 560., p.y)*.7*ne);
  vec2 g = floor(p/10.); float n = h2(g + 2.); c += uC*step(.975, n)*(1.-lune)*smoothstep(.3, 0., length(fract(p/10.)-.5))*.5*smoothstep(420., 200., p.y);
  // Au loin : un volcan enneigé
  float vx = abs(p.x - 128. + uSouris.x*5.), vy = 566. - 212.*min(exp(-vx/88.), .90 - .012*sin(vx*.5)) - 4.*bruit(p.x*.09 + vec2(0.));
  if (p.y > vy) { float ng = smoothstep(6., -6., p.y - 424. - 26.*bruit(vec2(p.x*.11, 2.)) - vx*.10); vec3 v = mix(uA*.42, mix(uD, uC, .5)*.62, ng);
    v *= .72 + .42*smoothstep(100., 170., p.x); v += uC*.30*exp(-(p.y - vy)*.5); c = mix(c, mix(v, uB*.22, smoothstep(440., 570., p.y)*.8), ne); }
  // Un torii sur la colline
  vec2 to = p - vec2(108., 590.); float ty = -to.y, tx = abs(to.x);
  float pil = step(abs(tx - 30. + ty*.045), 3.6)*step(ty, 88.), lin = step(abs(ty - 90. - tx*tx*.0040), 4.6)*step(tx, 47.), l2 = step(abs(ty - 72.), 2.6)*step(tx, 36.), cen = step(tx, 2.4)*step(72., ty)*step(ty, 88.);
  float tor = max(max(pil, lin), max(l2, cen))*step(-2., ty);
  c = mix(c, mix(vec3(.62,.13,.09), uC, .10)*(.55 + .5*smoothstep(-40., 45., to.x)) + uC*.5*lin*step(93., ty - tx*tx*.004), tor*ne);
  // Lanternes posées dans l'herbe
  for (float k = 0.; k < 2.; k++) { vec2 lq = p - vec2(k < 1. ? 176. : 404., 577.); float vac = .85 + .15*sin(uT*3. + k*2.)*sin(uT*7.1);
    c += vec3(1.,.55,.18)*(exp(-length(lq)/15.)*.75 + exp(-length(lq)/52.)*.20)*vac*ne;
    c = mix(c, vec3(1.,.82,.46)*vac, step(max(abs(lq.x)/6., abs(lq.y)/8.), 1.)*ne); c = mix(c, uA*.2, step(abs(lq.x), 8.5)*step(abs(abs(lq.y) - 9.), 1.8)*ne); }
  float col = 588. + 10.*sin(p.x*.011 + 1.) - 6.*bruit(vec2(p.x*.08, 1.));
  vec3 sol = uB*(.18 + .50*h2(floor(p/4.)))*max(smoothstep(640., 588., p.y), .16) + uC*.35*smoothstep(col + 5., col, p.y);
  c = mix(c, sol, smoothstep(col - 1., col + 1., p.y)*ne);
  o = vec4(c, 1.);
}`;

// L'arbre : chaque branche se divise en deux ou trois plus petites, jusqu'aux brindilles qui portent les fleurs.
function pousser(graine) {
  const r = Moteur.hasard(graine + 21), branches = [], fleurs = [], j = a => (r() * 2 - 1) * a;
  const brancher = (x, y, ang, long, ep, t, niv, teinte = .2) => {
    const courbe = j(.32), mx = x + Math.cos(ang) * long * .5, my = y + Math.sin(ang) * long * .5;
    const a2 = ang + courbe, fx = mx + Math.cos(a2) * long * .5, fy = my + Math.sin(a2) * long * .5, d = .28 + long * .0024;
    const v = .62 + r() * .3; if (niv === 4) teinte = r() * .5 - .08 + (300 - y) * .0012;
    branches.push({ a: [x, y], b: [mx, my], c: [fx, fy], l: [ep, ep * .70], t, d, rgb: [.44 * v, .30 * v, .30 * v] });
    if (niv >= 4) for (let k = 0; k < (niv > 5 ? 5 : 2); k++) {
      const u = r(), R = 15; fleurs.push([x + (fx - x) * u + j(R), y + (fy - y) * u + j(R), 5.2 + r() * 5.4, 2.4 + (t + d) * .55 + r() * .9, r() * 6.28, Math.min(1, Math.max(0, r() * .55 + teinte)), 0, 0]);
    }
    if (niv >= 7 || long < 12) return;
    const n = niv < 1 ? 3 : r() < .32 ? 3 : 2;
    for (let k = 0; k < n; k++) {
      const e = n === 1 ? 0 : k / (n - 1) * 2 - 1; let a = a2 + e * (.50 + r() * .26) + j(.14);
      a += (-Math.PI / 2 - a) * (niv > 3 ? .03 : .08);
      brancher(fx, fy, a, long * (.70 + r() * .16) * (niv ? 1 : .92), ep * .68, t + d * .82, niv + 1, teinte);
    }
  };
  brancher(270 + (graine ? j(24) : 0), 602, -Math.PI / 2 + (graine ? j(.22) : .10), 118, 17, .25, 0);
  for (const s of [-1, -.4, .5, 1]) branches.push({ a: [270 + s * 8, 580], b: [270 + s * 22, 600], c: [270 + s * 48, 610], l: [8, 1], t: .2, d: .5, rgb: [.34, .22, .22] });
  return { branches, fleurs };
}

const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'cerisier', nom: 'The cherry tree', envie: 'I want a tree', autre: 'Grow another tree', teinte: '#ffb3cf',
  astuce: 'Move the mouse to change the wind.',
  palettes: {
    printemps: pal('Spring', [.30,.16,.42], [.90,.38,.58], [1,.86,.92], [1,.90,.74]),
    automne: pal('Autumn', [.34,.14,.12], [.86,.24,.06], [1,.72,.28], [1,.84,.58]),
    hiver: pal('Winter', [.12,.22,.42], [.56,.74,.94], [.97,.99,1], [.84,.92,1]),
    ete: pal('Summer', [.06,.24,.30], [.16,.54,.24], [.72,.90,.42], [1,.96,.76]),
  },
  source: pousser.toString() + '\n' + VS_FLEUR.replace('VENT\n', VENT.trim() + '\n') + '\n' + FS_FLEUR,
  preparer(gl, { programme, plein, vide, VS_PLEIN, ENTETE, BRUIT, communs, alpha, rubans }) {
    const fond = programme(VS_PLEIN, ENTETE + FOND), fleur = programme(VS_FLEUR.replace('VENT', VENT), FS_FLEUR), chute = programme(VS_CHUTE.replace('BRUIT', BRUIT), FS_CHUTE);
    const bois = rubans(), vao = gl.createVertexArray(), tampon = gl.createBuffer(); let g0 = null, nb = 0;
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
    for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16); gl.vertexAttribDivisor(i, 1); }
    return (t, o) => {
      if (g0 !== o.graine) {
        g0 = o.graine; const a = pousser(g0); bois.remplir(a.branches); nb = a.fleurs.length;
        gl.bindBuffer(gl.ARRAY_BUFFER, tampon); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a.fleurs.flat()), gl.STATIC_DRAW);
      }
      const u = communs(t, o, this.palettes[o.palette]), force = 7 + 9 * Math.abs(u.uSouris[0]);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(u); plein(); alpha();
      bois.dessiner(t, { vent: [force, .8, 600, 520] });
      fleur.utiliser({ ...u, uForce: force }); gl.bindVertexArray(vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nb);
      if (u.uCalme) return; chute.utiliser(u); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 90);
    };
  },
});
}
