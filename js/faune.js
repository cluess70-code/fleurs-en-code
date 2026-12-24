// Outils communs aux animaux : un squelette de capsules fondues, couvert de milliers de poils, de plumes ou d'écailles.
window.FAUNE = (() => {
// Distance signée à la forme. Un os : { a, b, ra, rb, zone, k (fondu), e (étirement), sens, q (articulation), tete }.
function forme(OS, x, y, z, info) {
  let d = 1e9, pres = 1e9;
  for (let i = 0; i < OS.length; i++) {
    const o = OS[i], e = o.e; if (o.loin) { const cx = x - o.cx, cy = y - o.cy, cz = z - o.cz, m = Math.max(d, pres) + o.k + o.loin; if (m > 0 && cx * cx + cy * cy + cz * cz > m * m) continue; }
    const px = (x - o.a[0]) / e[0], py = (y - o.a[1]) / e[1], pz = (z - o.a[2]) / e[2], h = Math.max(0, Math.min(1, (px * o.bx + py * o.by + pz * o.bz) / o.n2)), ux = px - o.bx * h, uy = py - o.by * h, uz = pz - o.bz * h;
    const v = (Math.sqrt(ux * ux + uy * uy + uz * uz) - o.ra - (o.rb - o.ra) * h) * o.em; if (v < pres) { pres = v; if (info) { info.i = i; info.h = h; } }
    const m = Math.max(o.k - Math.abs(d - v), 0) / o.k; d = Math.min(d, v) - m * m * o.k * .25;
  }
  return d;
}
// Sème les poils sur la surface, puis demande à l'animal leur longueur, leur couleur et leur sens.
function* semis(d) {
  const r = Moteur.hasard(8), OS = [], j = a => (r() * 2 - 1) * a, l = [], info = {};
  const L = { r, j, os(a, b, ra, rb, o = {}) { const e = o.e || [1, 1, 1], bx = (b[0] - a[0]) / e[0], by = (b[1] - a[1]) / e[1], bz = (b[2] - a[2]) / e[2]; OS.push({ a, b, ra, rb, zone: 0, k: 9, sens: [0, -1, 0], q: 0, tete: 0, poids: 1, ...o, e, em: Math.min(...e), bx, by, bz, n2: bx * bx + by * by + bz * bz || 1, cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2, cz: (a[2] + b[2]) / 2, loin: e.every(v => v === 1) ? Math.hypot(bx, by, bz) / 2 + Math.max(ra, rb) : 0 }); },
    deux(f) { f(-1); f(1); },
    brin(p, n, dir, long, large, k = 0, noir = 0, o = {}) { l.push(...p, long, ...n, k, ...dir, o.r ?? r(), o.tete || 0, o.q || 0, noir, large); } };
  d.os(L); const poids = OS.map(o => (Math.hypot(o.bx * o.e[0], o.by * o.e[1], o.bz * o.e[2]) + (o.ra + o.rb) * Math.max(o.e[0], o.e[1])) * (o.ra + o.rb) * Math.max(o.e[0], o.e[1]) * o.poids), total = poids.reduce((a, b) => a + b);
  for (let essai = 0, n0 = l.length; l.length < d.nb * 16 + n0 && essai < d.nb * 5; essai++) {
    if (essai % 60 === 59) yield;
    let v = r() * total, i = 0; while ((v -= poids[i]) > 0 && i < OS.length - 1) i++;
    const o = OS[i], h = r() * 1.2 - .1, R = o.ra + (o.rb - o.ra) * h, a = r() * 6.283, c = r() * 2 - 1, s = Math.sqrt(1 - c * c);
    let x = o.a[0] + (o.bx * h + R * s * Math.cos(a)) * o.e[0], y = o.a[1] + (o.by * h + R * c) * o.e[1], z = o.a[2] + (o.bz * h + R * s * Math.sin(a)) * o.e[2], D = forme(OS, x, y, z);
    if (D < -8 - o.k * 1.1) continue; let nx = 0, ny = 1, nz = 0;
    for (let k = 0; k < 3; k++) { nx = forme(OS, x + 1, y, z) - D; ny = forme(OS, x, y + 1, z) - D; nz = forme(OS, x, y, z + 1) - D; const n = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= n; ny /= n; nz /= n; x -= nx * D; y -= ny * D; z -= nz * D; if (k < 2) D = forme(OS, x, y, z); }
    if (!d.dos && nz < -.45) continue; forme(OS, x, y, z, info); const os = OS[info.i];
    const p = { x, y, z, nx, ny, nz, zone: os.zone, h: info.h, os, r: r(), j, l: 9, w: 0, k: 0, n: 0, d: os.sens, tete: os.tete, q: typeof os.q === 'function' ? os.q(info.h, x, y, z) : os.q, flou: .25 }; if (d.peau(p) === false) continue;
    const N = Math.hypot(...p.d) || 1; let [dx, dy, dz] = p.d.map(v => v / N + j(p.flou)); const k = dx * nx + dy * ny + dz * nz; dx -= nx * k; dy -= ny * k; dz -= nz * k; if (p.l < 6 && dx * dx + dy * dy + dz * dz < .12) { const g = r() * 6.283, c = Math.cos(g), s = Math.sin(g); dx = ny * s - nz * c; dy = nz * .4 - nx * s; dz = nx * c - ny * .4; }
    // Sous-couche : de larges touches un peu plus profondes bouchent les trous entre les poils.
    const ep = (os.ra + (os.rb - os.ra) * info.h) * os.em; if (p.l < 22 && ep > 9 && r() < .20) { const c = Math.min(4, ep * .25); l.push(x - nx * c, y - ny * c, z - nz * c, 13, nx, ny, nz, p.k, dx, dy, dz, .15 + .3 * r(), p.tete, p.q, p.n < 0 ? p.n : Math.max(.06, p.n), 7.5); }
    l.push(x, y, z, p.l * (.75 + .5 * r()), nx, ny, nz, p.k, dx, dy, dz, r(), p.tete, p.q, p.n, p.w || (p.l < 6 ? 1.8 : p.l < 12 ? 2.3 : 3.1));
  }
  return new Float32Array(l);
}
// Le semis avance par petites tranches en arrière-plan, pour que l'ouverture d'un animal ne marque aucun arrêt.
const attente = [];
const semer = d => { while (!d.poils) avancer(d); return d.poils; }, avancer = d => { const e = d.semis.next(); if (e.done) { d.poils = e.value; d.semis = null; } };
const suite = () => { for (const fin = performance.now() + 4; attente.length && performance.now() < fin;) { if (attente[0].poils) attente.shift(); else avancer(attente[0]); } if (attente.length) setTimeout(suite, 24); };
addEventListener('load', () => setTimeout(suite, 1500));
const POSE = `
uniform float uT; uniform vec2 uAngle, uSouris, uTete, uVue; uniform vec3 uClic, uCou; uniform vec4 uLieu;
mat2 r2(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
GESTE
vec3 poser(vec3 p, float tete, float q){ p = geste(p, q, tete); if (tete > 0.) { vec3 v = p - uCou; v.xy = r2(.05*sin(uT*.6)*tete)*v.xy; v.yz = r2(-uTete.y*tete)*v.yz; v.xz = r2(-uTete.x*tete)*v.xz; p = uCou + v; } return p; }
vec3 tourner(vec3 p){ p.xz = r2(-uVue.x)*p.xz; p.yz = r2(uVue.y)*p.yz; return p; }
vec4 ecran(vec3 p){ float f = 1100./(1100. - p.z); vec2 s = r2(uLieu.w)*p.xy*uLieu.z*f; return vec4((uLieu.x + s.x)/288. - 1., 1. - (uLieu.y - s.y)/316., -p.z*uLieu.z/900., 1.); }`;
const VS = `#version 300 es
precision highp float; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec4 i3;
// i0 : place, longueur ; i1 : normale, nuance ; i2 : sens, hasard ; i3 : tête, articulation, encre, largeur
out vec3 vN; out vec2 q; out float vP, vH, vE, vL; uniform float uNe;
POSE
void main(){
  float bout = float(gl_VertexID>>1), cote = float(gl_VertexID&1)*2.-1., h = i2.w; vec3 n = i1.xyz, d = i2.xyz, p = i0.xyz; bool plume = i3.w > 4.; float leve = plume ? .10 : .32;
  float ne = smoothstep(0., 1., uNe*3.4 - 1.2*h - 1.2*clamp((p.y + 260.)/520., 0., 1.)), L = i0.w*ne, x = plume && bout < .5 ? -.12 : bout; vec3 o = p - n*(plume ? 1. : 3.);
  vec3 A = tourner(poser(o, i3.x, i3.y)), B = tourner(poser(o + (d + n*leve)*max(L, .1), i3.x, i3.y)); vec2 t = normalize(B.xy - A.xy + 1e-4), v = vec2(-t.y, t.x); vec3 Q = mix(A, B, x) ; Q += vec3(.8, .5, 0.)*sin(uT*1.4 + p.x*.05 + p.y*.04)*bout*min(L*.06, 1.5)*step(i3.w, 4.);
  Q.xy += v*cote*i3.w*(plume ? smoothstep(0., .6, ne) : 1. - .82*bout); q = vec2(cote, bout); vN = tourner(poser(p + n, i3.x, i3.y) - poser(p, i3.x, i3.y)); vP = i1.w; vH = h; vE = i3.z; vL = plume ? 1. : 0.; gl_Position = ne < .02 ? vec4(9.) : ecran(Q); if (i3.w == 7.5) gl_Position.z += .022*uLieu.z;
}`;
const FS = `#version 300 es
precision highp float; in vec3 vN; in vec2 q; in float vP, vH, vE, vL; out vec4 o; uniform vec3 uA, uB, uC, uD, uLum; uniform float uAmb;
void main(){
  float s = 1.; if (vL > .5) { float w = q.y < .55 ? 1. : sqrt(max(1. - pow((q.y - .55)/.45, 2.), 0.)); if (abs(q.x) > w) discard; s = (.70 + .30*q.y)*(1. - .35*smoothstep(w - .30, w, abs(q.x)))*(1. + .25*smoothstep(.16, .05, abs(q.x))); }
  vec3 n = normalize(vN); if (n.z < 0.) n = -n; vec3 c = vP < 1. ? mix(uB, uC, vP) : mix(uC, uD, vP - 1.); c *= .72 + .42*vH; c = mix(c, vec3(.035, .03, .045) + uA*.16 + .03*vH, max(vE, 0.)); c = mix(c, vec3(.96, .94, .90), max(-vE, 0.))*s;
  float jour = max(dot(n, normalize(uLum)), 0.), contre = pow(1. - n.z, 2.2); c *= uAmb + (vL > .5 ? .12 : .26*q.y) + .85*jour; c = mix(c, c*(.5 + uA), .35*(1. - jour)); c += mix(uD, vec3(1.), .25)*contre*(.10 + .42*max(n.y*.5 + .4, 0.))*(.4 + .6*q.y); o = vec4(c, 1.);
}`;
// Yeux, truffe, becs : de petites boules lisses. L'iris suit le regard.
const VS_BOULE = `#version 300 es
precision highp float; layout(location=0) in vec2 a; uniform vec4 uBoule; uniform vec3 uEch; uniform float uSurTete, uQ; out vec3 vN, vL;
POSE
void main(){ float an = a.y*3.14159, th = a.x*3.14159; vec3 n = vec3(cos(th), sin(th)*sin(an), sin(th)*cos(an)); vL = n; vN = tourner(poser(uBoule.xyz + n, uSurTete, uQ) - poser(uBoule.xyz, uSurTete, uQ)); gl_Position = ecran(tourner(poser(uBoule.xyz + n*uBoule.w*uEch, uSurTete, uQ))); }`;
const FS_BOULE = `#version 300 es
precision highp float; in vec3 vN, vL; out vec4 o; uniform vec3 uTon, uLum; uniform float uOeil, uFente, uIris, uT; uniform vec2 uTete, uCote;
void main(){
  vec3 n = normalize(vN), l = normalize(vL); float lu = pow(max(dot(n, normalize(vec3(-.35, .55, .75))), 0.), 40.); if (uOeil < .5) { o = vec4(uTon*(.35 + .75*max(dot(n, normalize(uLum)), 0.)) + .7*lu, 1.); return; }
  vec2 e = l.xy - uCote - uTete*vec2(.35, .30); if (l.z < 0.) e = vec2(2.); float r = length(e), cl = smoothstep(.988, 1., sin(uT*.8 + 1.)), pu = uFente > .5 ? length(e*vec2(2.6, .85)) - .42*uIris : r - .52*uIris;
  vec3 c = mix(uTon*1.25, uTon*.42, smoothstep(.25*uIris, uIris, r)); c *= .85 + .25*sin(atan(e.y, e.x)*22.); c = mix(c, vec3(.01), smoothstep(.05, .0, pu)); c = mix(c, uOeil > 1.5 ? vec3(.88) : vec3(.02), smoothstep(uIris - .06, uIris + .06, r));
  c += smoothstep(.20, .10, length(l.xy - vec2(-.26, .32)))*step(0., l.z) + .4*smoothstep(.12, .04, length(l.xy - vec2(.25, -.25)))*step(0., l.z); if (abs(l.y) > .96 - cl) c = uTon*.10; o = vec4(c, 1.);
}`;
const bete = d => { d.semis = semis(d); attente.push(d); FLORE.mise(d, {
  source: d.os.toString() + '\n' + d.peau.toString() + '\n' + forme.toString() + '\n' + VS + '\n' + FS,
  preparer(gl, outils) {
    const { programme, plein, VS_PLEIN, ENTETE, communs, alpha, maille } = outils, pose = POSE.replace('GESTE', d.geste || 'vec3 geste(vec3 p, float q, float tete){ p += vec3(.5, .6, 0.)*sin(uT*1.6)*smoothstep(-160., 0., p.y)*(1. - tete); return p; }'), avec = s => s.replace('POSE', pose);
    const fond = programme(VS_PLEIN, ENTETE + d.fond), devant = d.devant && programme(VS_PLEIN, ENTETE + d.devant), poil = programme(avec(VS), FS), boule = programme(avec(VS_BOULE), FS_BOULE), nuee = FLORE.essaims(d.essaims, gl, outils), mBoule = maille(12, 16), vao = gl.createVertexArray(), tete = [0, 0]; let nb = 0, avant = 0;
    semer(d); nb = d.poils.length / 16; gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d.poils, gl.STATIC_DRAW); for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 64, i * 16); gl.vertexAttribDivisor(i + 1, 1); }
    const V = { x: 288, y: 316, ech: 1.7, lacet: 0, tang: 0, ...d.vue };
    return (t, o) => {
      const u = communs(t, o, this.palettes[o.palette]), c = u.uClic, w = c[2] < 2.5, dt = Math.max(0, Math.min(.1, t - avant)), am = d.regard || [.5, .28]; avant = t;
      const vise = [(w ? (c[0] - V.x) / 260 : u.uSouris[0]) * am[0] + .10 * Math.sin(t * .37), -(w ? (c[1] - V.y) / 320 : u.uSouris[1]) * am[1]]; for (const i of [0, 1]) tete[i] += (vise[i] - tete[i]) * (1 - Math.exp(-dt * 5));
      Object.assign(u, { uTete: tete, uNe: Math.min(1, t / 3.2), uCou: d.cou || [0, 0, 0], uLum: d.lum || [-.45, .65, .6], uAmb: d.amb ?? .42 }); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(u); plein(); nuee(u, true);
      gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
      for (const v of d.copies ? d.copies(t, u) : [{}]) {
        if (d.copies) gl.clear(gl.DEPTH_BUFFER_BIT); const P = { ...V, ...v }, m = (d.tour || 1.2) * Math.tanh(u.uAngle[0]), lieu = { uLieu: [P.x, P.y, P.ech, P.roulis || 0], uVue: [P.lacet + m + .10 * u.uSouris[0], P.tang + .5 * Math.tanh(u.uAngle[1])], uPhase: P.phase || 0 };
        poil.utiliser({ ...u, ...lieu }); gl.bindVertexArray(vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nb); if (t < 2.1) continue; boule.utiliser({ ...u, ...lieu });
        for (const b of d.boules || []) { const p = this.palettes[o.palette], k = Math.min(1, (t - 2.1) / .5); boule.mettre({ uBoule: [...b.p, b.r * k], uEch: b.e || [1, 1, 1], uTon: typeof b.ton === 'string' ? p[b.ton] : b.ton || [.04, .03, .04], uOeil: b.oeil || 0, uFente: b.fente || 0, uIris: b.iris || .78, uCote: b.cote || [0, 0], uSurTete: b.tete ?? 1, uQ: b.q || 0 }); mBoule(); }
      }
      gl.disable(gl.DEPTH_TEST); if (devant) { alpha(); devant.utiliser(u); plein(); } nuee(u);
    };
  },
}); };
return { bete };
})();
