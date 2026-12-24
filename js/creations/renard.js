// Création : un renard assis dans la neige. Son corps est une forme 3D couverte de plusieurs milliers de poils.
{
// Le squelette : des capsules { a, b, ra, rb, zone, sens du poil }, l'avant vers x, le haut vers y.
const OS = (() => {
  const l = [], os = (a, b, ra, rb, zone, sens) => l.push({ a, b, ra, rb, zone, sens }), bas = [-.25, -1, 0];
  for (const c of [-1, 1]) {
    os([-34, 40, c * 24], [-14, 50, c * 27], 34, 24, 0, [-.5, -1, 0]); os([-4, 9, c * 33], [28, 6, c * 31], 10, 7, 2, [1, -.2, 0]);     // cuisse, patte arrière
    os([36, 100, c * 15], [47, 14, c * 15], 15, 8.5, 0, bas); os([47, 8, c * 15], [60, 6, c * 15], 9, 7, 2, [1, -.3, 0]);                 // patte avant
    os([62, 180, c * 15], [70, 176, c * 13], 16, 10, 1, [-.7, -.6, c * .7]);                                                               // joues
    os([46, 212, c * 17], [38, 252, c * 27], 12, 2.4, 3, [-.1, 1, c * .3]);                                                               // ears
  }
  os([-36, 50, 0], [24, 126, 0], 42, 32, 0, [-.6, -1, 0]); os([30, 112, 0], [44, 158, 0], 32, 25, 0, bas); os([44, 160, 0], [56, 192, 0], 25, 27, 1, [-.8, -.6, 0]);
  os([58, 194, 0], [66, 192, 0], 28, 22, 1, [-1, .1, 0]); os([76, 186, 0], [112, 178, 0], 14, 5.5, 1, [-1, .15, 0]);                        // tête, museau
  const q = [[-66, 18, 0], [-92, 24, -34], [-72, 27, -76], [-18, 26, -92], [36, 20, -80], [72, 12, -62]], rq = [11, 21, 27, 26, 18, 4];
  for (let i = 0; i < 5; i++) { const a = q[i], b = q[i + 1]; os(a, b, rq[i], rq[i + 1], 4, [b[0] - a[0], b[1] - a[1], b[2] - a[2]]); l[l.length - 1].rang = i; }
  return l;
})();
// Distance signée à la forme, en fondant les os les uns dans les autres.
function forme(x, y, z, info) {
  let d = 1e9, pres = 1e9;
  for (let i = 0; i < OS.length; i++) {
    const o = OS[i], [ax, ay, az] = o.a, bx = o.b[0] - ax, by = o.b[1] - ay, bz = o.b[2] - az, px = x - ax, py = y - ay, pz = z - az;
    const h = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))), k = o.zone === 3 ? 4 : 9;
    const e = Math.hypot(px - bx * h, py - by * h, pz - bz * h) - o.ra - (o.rb - o.ra) * h;
    if (e < pres) { pres = e; if (info) { info.i = i; info.h = h; } }
    const m = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - m * m * k * .25;
  }
  return d;
}
// Sème les poils : on tire des points près d'un os, puis on les ramène sur la surface.
function semer(nb) {
  const r = Moteur.hasard(8), l = [], info = {}, poids = OS.map(o => (Math.hypot(o.a[0] - o.b[0], o.a[1] - o.b[1], o.a[2] - o.b[2]) + o.ra + o.rb) * (o.ra + o.rb) * (o.zone === 1 ? 2.4 : o.zone === 3 ? 3 : 1)), total = poids.reduce((a, b) => a + b);
  for (let essai = 0; l.length < nb * 14 && essai < nb * 4; essai++) {
    let v = r() * total, i = 0; while ((v -= poids[i]) > 0 && i < OS.length - 1) i++;
    const o = OS[i], h = r() * 1.2 - .1, R = o.ra + (o.rb - o.ra) * h, a = r() * 6.283, c = r() * 2 - 1, s = Math.sqrt(1 - c * c);
    let x = o.a[0] + (o.b[0] - o.a[0]) * h + R * s * Math.cos(a), y = o.a[1] + (o.b[1] - o.a[1]) * h + R * c, z = o.a[2] + (o.b[2] - o.a[2]) * h + R * s * Math.sin(a), d = forme(x, y, z);
    if (d < -7) continue; let nx = 0, ny = 1, nz = 0;
    for (let k = 0; k < 2; k++) {
      nx = forme(x + 1, y, z) - d; ny = forme(x, y + 1, z) - d; nz = forme(x, y, z + 1) - d; const n = Math.hypot(nx, ny, nz) || 1; nx /= n; ny /= n; nz /= n;
      x -= nx * d; y -= ny * d; z -= nz * d; d = forme(x, y, z);
    }
    if (y < 1) continue; forme(x, y, z, info); const p = OS[info.i], S = p.sens, n = Math.hypot(...S), j = () => (r() - .5) * .5;
    let [dx, dy, dz] = S.map(q => q / n + j()); const k = dx * nx + dy * ny + dz * nz; dx -= nx * k; dy -= ny * k; dz -= nz * k;
    const tete = p.zone === 1 || p.zone === 3 ? Math.max(p.zone === 3 ? 1 : 0, Math.min(1, (y - 150) / 34)) : 0, queue = p.zone === 4 ? (p.rang + info.h) / 5 : 0;
    // Coat: 0 red, 1 white, 2 black
    let blanc = 0, noir = 0, long = 13;
    if (p.zone === 0) { blanc = x > 34 && Math.abs(z) < 25 && y > 70 && nx > .15 ? 1 : 0; noir = y < 52 && x > 34 && Math.abs(z) < 26 ? 1 : 0; if (blanc) long = 19; }
    if (p.zone === 1) { long = x > 74 ? 4.5 : y < 172 ? 15 : 7.5; blanc = (x > 78 ? y < 183 : x > 50 ? y < 187 - Math.max(0, 14 - Math.abs(z)) * .4 : x > 34 && y < 178 && nx > -.2) ? 1 : 0; }
    if (p.zone === 2) { noir = 1; long = 5; } if (p.zone === 3) { long = 6.5; noir = nx < .2 || y > 240 ? 1 : 0; blanc = nx > .45 && y < 240 ? .55 : 0; if (nx > .45) noir = 0; }
    if (p.zone === 4) { long = 22; blanc = queue > .70 + r() * .06 ? 1 : 0; }
    l.push(x, y, z, long * (.7 + r() * .6), nx, ny, nz, noir ? 2 : blanc, dx, dy, dz, r(), tete, queue);
  }
  return new Float32Array(l);
}
const POSE = `
uniform float uT, uMode; uniform vec2 uAngle, uSouris, uTete;
mat2 r2(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
// The head follows the mouse, the chest breathes, the tip of the tail sways, one ear twitches.
vec3 poser(vec3 p, float tete, float queue, float n){
  p += vec3(.6, .5, 0.)*sin(uT*1.7)*smoothstep(60., 130., p.y)*n;
  if (queue > 0.) { float b = queue*queue; p.y += 9.*b*max(sin(uT*1.3), -.3); p.xz += 7.*b*vec2(cos(uT*1.3), sin(uT*.9)); }
  vec3 c = vec3(48., 172., 0.);
  float f = smoothstep(.93, 1., sin(uT*1.1 + sign(p.z)*1.2))*sin(uT*26.)*smoothstep(214., 250., p.y)*tete; p.z += 5.*f;
  vec3 q = p - c; q.xy = r2(uTete.y*tete + .03*sin(uT*.7))*q.xy; q.xz = r2(uTete.x*tete)*q.xz; q.yz = r2(.10*sin(uT*.43)*tete)*q.yz; return mix(p, c + q, step(.001, tete));
}
vec3 tourner(vec3 p){ p.xz = r2(2.02 - uAngle.x + uSouris.x*.10)*p.xz; p.yz = r2(-.16 + clamp(uAngle.y, -.25, .7))*p.yz; return p; }
vec4 ecran(vec3 p){ float f = 900./(900. - p.z); return vec4((p.x*1.72*f - 8.)/288., (p.y*1.72*f - 256.)/316., -p.z/600., 1.); }
`;
const VS = `#version 300 es
precision highp float; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec2 i3;
out vec3 vN; out float vX, vP, vH; uniform float uNe, uPoil;
${POSE}
void main(){
  float bout = float(gl_VertexID>>1), cote = float(gl_VertexID&1)*2.-1., h = i2.w; vec3 n = i1.xyz, d = i2.xyz, p = i0.xyz;
  float ne = smoothstep(0., 1., (uNe*1.5 - p.y/260. - h*.2)*3.), L = i0.w*ne*uPoil;
  vec3 q = p - n*3. + (d + n*(.34 + .10*sin(uT*1.3 + p.x*.05 + p.y*.04)))*L*bout;
  vec3 A = tourner(poser(p - n*3., i3.x, i3.y, 1.)), B = tourner(poser(p - n*3. + (d + n*.34)*max(L, .1), i3.x, i3.y, 1.));
  vec2 t = normalize(B.xy - A.xy + 1e-4), v = vec2(-t.y, t.x); vec3 P = tourner(poser(q, i3.x, i3.y, 1.));
  float w = (i0.w < 6. ? 1.7 : i0.w < 12. ? 2.3 : 3.1)*(1. - .82*bout); P.xy += v*cote*w;
  vN = tourner(poser(p + n, i3.x, i3.y, 0.) - poser(p, i3.x, i3.y, 0.)); vX = bout; vP = i1.w; vH = h; gl_Position = ne < .02 ? vec4(9.) : ecran(P);
}`;
const FS = `#version 300 es
precision highp float; in vec3 vN; in float vX, vP, vH; out vec4 o; uniform vec3 uA, uB, uC, uD;
void main(){
  vec3 n = normalize(vN), roux = mix(uB*.62, uB*1.12, vH), noir = mix(uB*.10, uA*.45, .5 + .3*vH);
  vec3 c = vP > 1.5 ? noir : mix(roux, uC*(.80 + .2*vH), clamp(vP, 0., 1.));
  float jour = max(dot(n, normalize(vec3(.62, .62, .48))), 0.), contre = pow(1. - max(n.z, 0.), 2.);
  c *= .46 + .28*vX + .85*jour; c = mix(c, c*(.5 + uA), .35*(1. - jour)); c += uD*contre*(.18 + .55*max(dot(n, normalize(vec3(.8, .5, -.4))), 0.))*(.4 + .6*vX);
  o = vec4(c, 1.);
}`;
// Yeux, truffe : de petites boules lisses.
const VS_BOULE = `#version 300 es
precision highp float; layout(location=0) in vec2 a; uniform vec4 uBoule; uniform vec3 uEch; out vec3 vN, vL;
${POSE}
void main(){
  float an = a.y*3.14159, th = a.x*3.14159; vec3 n = vec3(cos(th), sin(th)*sin(an), sin(th)*cos(an)); vL = n;
  vN = tourner(n); gl_Position = ecran(tourner(poser(uBoule.xyz + n*uBoule.w*uEch, 1., 0., 0.)));
}`;
const FS_BOULE = `#version 300 es
precision highp float; in vec3 vN, vL; out vec4 o; uniform vec3 uB, uD; uniform float uOeil, uT, uCoteO; uniform vec2 uTete;
void main(){
  vec3 n = normalize(vN); if (uOeil < .5) { o = vec4(vec3(.03) + vec3(.8)*pow(max(dot(n, normalize(vec3(.3, .8, .5))), 0.), 12.), 1.); return; }
  vec3 l = normalize(vL); vec2 e = vec2(l.z*uCoteO - .42, l.y - .02); float r = length(e*vec2(1., 1.)), cl = smoothstep(.985, 1., sin(uT*.9 + .5));   // clignement
  vec3 c = mix(vec3(1., .66, .14), vec3(.75, .30, .03), smoothstep(.15, .60, r)); c = mix(c, vec3(.01), smoothstep(.06, .0, length(e*vec2(1.5, .8)) - .26)); c = mix(c, vec3(.02), smoothstep(.62, .74, r));
  c += vec3(1.)*smoothstep(.17, .08, length(e - vec2(.16, .22))); if (abs(l.y) > .95 - cl) c = uB*.3; o = vec4(c, 1.);
}`;
const FOND = `uniform vec3 uTapis;
float tronc(vec2 p, float x, float l, out float u){ u = (p.x - x - 5.*sin(p.y*.012 + x))/l; return step(abs(u), 1.); }
void main(){
  vec2 p = P; float ne = smoothstep(0., 1.2, uT), sol = 446. + 14.*sin(p.x*.012 + 2. + uGraine) + 7.*bruit(vec2(p.x*.03, uGraine)); vec2 l = p - vec2(420. - uSouris.x*8., 128.); float r = length(l);
  vec3 c = mix(uA*.38, mix(uA, uD, .30), smoothstep(-40., 470., p.y));
  c += uD*(exp(-max(r - 54., 0.)/12.)*.35 + exp(-max(r - 54., 0.)/120.)*.24); c = mix(c, mix(uD, vec3(1.), .55)*(.82 + .22*fbm(l*.05 + 5.)), smoothstep(56., 53., r));
  vec2 g = floor(p/8.); float n = h2(g + 2.); c += vec3(.8)*step(.978, n)*smoothstep(.35, 0., length(fract(p/8.) - .5))*smoothstep(260., 40., p.y)*step(60., r);
  // Sapins enneigés, trois plans dans la brume
  for (float k = 0.; k < 3.; k++) {
    float pas = 44. + 30.*k, x = p.x/pas + k*.37 + uSouris.x*(.03 + .03*k) + uGraine*.31;
    for (float j = -1.; j < 2.; j++) {
      float id = floor(x) + j, a = h1(id + k*17. + uGraine*.7), u = (x - id - .5 - .3*(a - .5))*pas, h = (120. + 150.*a)*(.72 + .30*k), v = (sol + 12. - p.y)/h; if (v < 0. || v > 1. || a < .12*k) continue;
      float et = fract(v*7.), la = (1. - v)*h*.23*(1.25 - .62*et) + 1.5; if (abs(u) > la) continue;
      vec3 s = mix(uA*(.50 - .13*k), uC*(.62 - .06*k), smoothstep(.40, .05, et + .25*bruit(vec2(u*.3, v*30.)))*.80); s *= .72 + .5*smoothstep(-la, la, u);
      c = mix(s, mix(uA, uD, .32), .52 - .22*k);
    }
  }
  // Deux bouleaux
  for (float k = 0.; k < 2.; k++) { float u, m = tronc(p, k < 1. ? 52. - uSouris.x*22. : 548. - uSouris.x*26., k < 1. ? 17. : 13., u)*step(p.y, 506. + 14.*k);
    vec3 b = uC*(.34 + .42*smoothstep(-1., .8, u)); float ta = smoothstep(.60, .70, bruit(vec2(u*1.6 + k*9., p.y*.085))); b = mix(b, uA*.22, ta*.9); c = mix(c, b, m); }
  // Le sol : neige, ombre du renard et traces de pas
  if (p.y > sol) {
    float d = (p.y - sol)/(632. - sol); vec3 s = mix(mix(uA, uD, .45)*.95, mix(uA*.9, uC, .62), smoothstep(0., .85, d)); s *= .86 + .30*fbm(vec2(p.x*.012, p.y*.035) + uGraine); s += uC*.30*exp(-(p.y - sol)*.30);
    vec2 q = (p - vec2(258., 572.))/vec2(176., 44.); s = mix(s, uA*.62, smoothstep(1.15, .25, length(q))*.78);
    float tr = 0.; for (float k = 0.; k < 9.; k++) { float z = 1. - k*.085; vec2 e = p - vec2(424. + k*13. + (mod(k, 2.) < .5 ? 9. : -9.)*z, 588. - k*15.5); tr += smoothstep(1.1, .7, length(e/vec2(9., 4.4)/z)); } s = mix(s, uA*.75, min(tr, 1.)*.62);
    vec2 w = floor(p/4.); s += vec3(1.)*step(.985, h2(w))*max(0., sin(uT*2. + h2(w + 3.)*40.))*.55; c = s;
  }
  o = vec4(c*ne, 1.);
}`;
const VS_FLOCON = `#version 300 es
precision highp float; precision highp int; uniform float uT, uDevant; uniform vec2 uSouris; uniform vec3 uClic; out vec2 q; out float vF;
BRUIT
void main(){
  float i = float(gl_InstanceID) + uDevant*500., k = h1(i + 1.), v = (22. + 46.*k)*(1. + uDevant*.6), y = uT*v + 660.*h1(i + 2.), n = floor(y/660.); y = mod(y, 660.) - 14.; vec2 c = vec2(gl_VertexID&1, gl_VertexID>>1)*2.-1.; q = c;
  vec2 p = vec2(mod(700.*h1(i*3. + n) + 16.*sin(uT*.7 + i) + uT*9. + uSouris.x*40.*k, 640.) - 32., y); float s = (1.5 + 2.4*k)*(1. + uDevant*.7); vF = (.45 + .5*k)*smoothstep(0., 1.5, uT);
  float a = uClic.z - .02*h1(i); if (uDevant > .5 && gl_InstanceID < 70) {                  // une gerbe de neige là où l'on clique
    float an = 6.283*h1(i + 7.), f = 60. + 170.*h1(i + 8.); p = uClic.xy + vec2(cos(an)*f*.7, -abs(sin(an))*f - 40.)*a + vec2(0., 190.*a*a); s = 1.6 + 3.4*h1(i + 9.); vF = a < 1.6 ? .95*smoothstep(1.5, .6, a) : 0.; }
  gl_Position = vec4((p.x + c.x*s)/288.-1., 1.-(p.y + c.y*s)/316., 0., 1.);
}`;
const FS_FLOCON = `#version 300 es
precision highp float; in vec2 q; in float vF; out vec4 o; void main(){ o = vec4(vec3(.95, .98, 1.), vF*smoothstep(1., .35, length(q))); }`;
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
CREATIONS.push({
  id: 'renard', nom: 'The fox', envie: 'I want a fox', autre: 'Try another forest', teinte: '#ffa66b',
  astuce: 'Its eyes follow you. Click to stir up the snow.',
  palettes: {
    roux: pal('Ginger', [.13,.22,.46], [1,.33,.06], [1,.97,.93], [.66,.80,1]),
    aube: pal('Dawn', [.32,.20,.44], [.94,.36,.12], [1,.93,.90], [1,.62,.52]),
    polaire: pal('Arctic', [.10,.27,.40], [.80,.88,.96], [1,1,1], [.50,.95,.86]),
    argente: pal('Silver', [.11,.13,.27], [.36,.39,.50], [.90,.93,1], [.74,.76,1]),
  },
  source: 'const OS = [];   // the fox’s skeleton\n' + forme.toString() + '\n' + semer.toString() + '\n' + VS + '\n' + FS,
  preparer(gl, { programme, plein, vide, VS_PLEIN, ENTETE, BRUIT, communs, alpha, maille }) {
    const fond = programme(VS_PLEIN, ENTETE + FOND), poil = programme(VS, FS), boule = programme(VS_BOULE, FS_BOULE), flocon = programme(VS_FLOCON.replace('BRUIT', BRUIT), FS_FLOCON);
    const mBoule = maille(12, 16), vao = gl.createVertexArray(), poils = semer(15000), nb = poils.length / 14, tete = [0, 0]; let avant = 0;
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, poils, gl.STATIC_DRAW);
    [[1, 4, 0], [2, 4, 16], [3, 4, 32], [4, 2, 48]].forEach(([i, n, d]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 56, d); gl.vertexAttribDivisor(i, 1); });
    return (t, o) => {
      // Il regarde la souris, et l'endroit où l'on vient de cliquer.
      const u = communs(t, o, this.palettes[o.palette]), c = u.uClic, w = c[2] < 2.5 ? 1 : 0, brun = o.palette === 'polaire' && (u.uSaison === 2 || u.uSaison === 1), dt = Math.max(0, Math.min(.1, t - avant)); avant = t;
      const vise = [(w ? (c[0] - 190) / 260 : u.uSouris[0]) * .55 + .10 * Math.sin(t * .37), -(w ? (c[1] - 230) / 320 : u.uSouris[1]) * .32]; for (const i of [0, 1]) tete[i] += (vise[i] - tete[i]) * (1 - Math.exp(-dt * 5));
      u.uTete = [-tete[0] - .22, tete[1]]; u.uNe = Math.min(1, t / 3.2); if (brun) u.uB = [.46, .38, .32];                  // le renard polaire perd sa robe blanche en été
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(u); plein();
      alpha(); if (!u.uSaison) flocon.utiliser({ ...u, uDevant: 0 }), gl.bindVertexArray(vide), gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 130); gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
      poil.utiliser(u); gl.bindVertexArray(vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nb);
      if (t > 2.6) {
        boule.utiliser(u); boule.mettre({ uOeil: 0, uBoule: [116, 180, 0, 6.4], uEch: [.9, .8, 1.1] }); mBoule();
        for (const k of [-1, 1]) { boule.mettre({ uOeil: 1, uCoteO: k, uBoule: [80, 197, k * 14.5, 6.6], uEch: [.9, .9, 1] }); mBoule(); }
      }
      gl.disable(gl.DEPTH_TEST); alpha(); if (!u.uSaison) flocon.utiliser({ ...u, uDevant: 1 }), gl.bindVertexArray(vide), gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 130);
    };
  },
});
}
