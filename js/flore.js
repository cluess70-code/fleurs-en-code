// Outils communs aux fleurs et aux arbres : des pétales en 3D, de petites tiges rondes, des feuilles.
window.FLORE = (() => {
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
// Étoiles et poussières de lumière, communes aux décors.
const CIEL = `vec3 etoiles(vec2 p, float t, float s){ vec2 g = floor(p/t); float n = h2(g + 2.); return uC*step(s, n)*smoothstep(.34, 0., length(fract(p/t) - .5))*(.4 + .4*sin(uT*(1. + n) + n*80.)); }
vec3 poussiere(vec2 p){ vec3 c = vec3(0.); for (float k = 0.; k < 3.; k++) { float t = 60. + 34.*k; vec2 q = p + vec2(12.*sin(uT*.4 + k + p.y*.01), uT*(7. + 5.*k)); vec2 g = floor(q/t); float n = h2(g + k*9.); vec2 e = fract(q/t) - .5 - .6*(vec2(h2(g + 3.), h2(g + 6.)) - .5); c += mix(uC, uD, n)*step(.6, n)*smoothstep(.05, 0., length(e))*(.35 + .35*sin(uT*1.3 + n*60.)); } return c; }`;
const mise = (creation, dessin) => { Object.assign(creation, dessin); if (!creation.horsGalerie) CREATIONS.push(creation); };

// ---------- Fleurs ----------
// Chaque tête de fleur a une position à l'écran, une taille et une orientation. L'axe de la fleur regarde d'abord vers nous.
const TETES = `
uniform float uT, uOuvre, uEclos, uSens, uEau; uniform vec4 uPos[24], uAxe[24];
vec3 orienter(vec3 p, vec4 a){
  float c = cos(a.w), s = sin(a.w); p.xy = mat2(c, s, -s, c)*p.xy; c = cos(a.y); s = sin(a.y); p.yz = mat2(c, s, -s, c)*p.yz; c = cos(a.x); s = sin(a.x); p.xz = mat2(c, -s, s, c)*p.xz; return p;
}
vec4 ecran(vec3 p, vec4 t){
  float f = 1200./(1200. - p.z); vec2 s = t.xy + vec2(p.x, -p.y)*f; if (uSens < 0.) s = vec2(s.x + 3.*sin(s.y*.09 + uT*1.6), 2.*uEau - s.y);
  return vec4(s.x/288. - 1., 1. - s.y/316., -(p.z + t.z)/1400., 1.);
}`;
const VS_PETALE = `#version 300 es
precision highp float; precision highp int; layout(location=0) in vec2 a; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec4 i3;
// i0: head, azimuth, start radius, height; i1: opening, curl, length, width; i2: hollow, ripple, shape, tip; i3: birth, seed, type, -
out vec2 q; out vec3 N; out float vG, vK, vZ;
${TETES}
vec3 petale(vec2 a, float g){
  float u = clamp(a.x, 0., 1.), v = a.y, ouv = i1.x*mix(.10, 1., g*uOuvre*(i3.z > 8.5 ? 1. : uEclos)), cb = i1.y*g + .0001, L = i1.z*mix(.25, 1., g), th = ouv + cb*u;
  float r = L*(cos(ouv) - cos(th))/cb, h = L*(sin(th) - sin(ouv))/cb;
  float w = i1.w*mix(.4, 1., g)*pow(max(sin(3.1416*pow(u*.955 + .03, i2.z)), 0.), i2.w), cr = i2.x + .0001, x = w*sin(v*cr)/cr, z = w*(1. - cos(v*cr))/cr;
  z += i2.y*u*u*(sin(v*5. + i3.y*40. + uT*.5) + .6*sin(v*11. + i3.y*17.))*abs(v)*i1.w*.22;
  vec2 R = vec2(cos(i0.y), sin(i0.y)), T = vec2(-R.y, R.x); float ra = i0.z + r - z*cos(th);
  return vec3(R*ra + T*x, i0.w + h + z*sin(th));
}
void main(){
  int k = int(i0.x + .5); vec4 t = uPos[k], ax = uAxe[k]; float g = smoothstep(0., 1., ax.z*1.7 - i3.x*.7);
  vec3 p = petale(a, g), n = cross(petale(a + vec2(.02, 0.), g) - petale(a - vec2(.02, 0.), g), petale(a + vec2(0., .06), g) - petale(a - vec2(0., .06), g));
  q = a; vG = i3.y; vK = i3.z; N = orienter(n, ax); p = orienter(p, ax)*t.w; vZ = p.z; gl_Position = g < .01 ? vec4(9.) : ecran(p, t);
}`;
const FS_PETALE = `#version 300 es
precision highp float; precision highp int; in vec2 q; in vec3 N; in float vG, vK, vZ; out vec4 o; uniform vec3 uA, uB, uC, uD; uniform float uT, uSens, uVert;
BRUIT
MOTIF
void main(){
  vec3 n = normalize(N); float dos = n.z < 0. ? 1. : 0.; if (n.z < 0.) n = -n; vec3 c;
  if (vK > 8.5) { float ne = abs(q.y), s = smoothstep(.10, .0, ne) + .5*smoothstep(.10, .0, abs(fract(q.x*7. - ne*2.2) - .5) - .02); vec3 v = mix(vec3(.05,.20,.08), vec3(.20,.50,.16), q.x*.7 + .3*vG); c = mix(v, uA + .1, uVert) + vec3(.10,.16,.05)*s; }
  else c = motif(q, vK, vG, dos);
  float l = max(dot(n, normalize(vec3(-.45, .70, .62))), 0.), bord = pow(1. - n.z, 2.4), liseré_ = smoothstep(.86, 1., max(abs(q.y), q.x));
  c = c*(.34 + .92*l) + c*c*.35*(1. - l) + mix(uD, c, .4)*(bord*.42 + liseré_*.12);
  o = vec4(c*(uSens < 0. ? .42 : 1.), 1.);
}`.replaceAll('liseré_', 'lis');
// Étamines, graines, tiges fines : des capsules éclairées comme de petits cylindres.
const VS_GRAIN = `#version 300 es
precision highp float; precision highp int; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2;
out vec2 q; out float vK, vG, vR; flat out vec2 vD;
${TETES}
GESTE
void main(){
  int k = int(i2.y + .5); vec4 t = uPos[k], ax = uAxe[k]; float g = smoothstep(0., 1., ax.z*2.2 - 1.05 - i2.z*.15); vec3 A = i0.xyz, B = i1.xyz; float env = 0.; geste(A, B, i2, env);
  vec4 a = ecran(orienter(A, ax)*t.w, t), b = ecran(orienter(B, ax)*t.w, t); vec2 pa = a.xy*vec2(288., 316.), pb = b.xy*vec2(288., 316.), d = pb - pa; float L = length(d); d = L < .01 ? vec2(1., 0.) : d/L;
  vec2 c = vec2(gl_VertexID&1, gl_VertexID>>1); float ra = i0.w*t.w*g, rb = i1.w*t.w*g, r = mix(ra, rb, c.x); vec2 p = mix(pa, pb, c.x) + d*(c.x*2. - 1.)*r + vec2(-d.y, d.x)*(c.y*2. - 1.)*r;
  q = vec2(c.x*(L + ra + rb) - ra, (c.y*2. - 1.)); vK = i2.x; vG = i2.z; vR = L; vD = d; gl_Position = vec4(p/vec2(288., 316.), mix(a.z, b.z, c.x) - .004, 1.); if (g < .01 || env > .99) gl_Position = vec4(9.);
}`;
const FS_GRAIN = `#version 300 es
precision highp float; in vec2 q; in float vK, vG, vR; flat in vec2 vD; out vec4 o; uniform vec3 uA, uB, uC, uD; uniform float uT, uSens;
TEINTE
void main(){ float h = 1. - q.y*q.y; if (h < 0.) discard; vec3 n = normalize(vec3(vec2(-vD.y, vD.x)*q.y, sqrt(h))); vec3 c = teinte(vK, vG, clamp(q.x/max(vR, 1.), 0., 1.));
  o = vec4((c*(.45 + .75*max(dot(n, normalize(vec3(-.45, .7, .62))), 0.)) + .25*uD*pow(1. - n.z, 2.))*(uSens < 0. ? .42 : 1.), 1.); }`;
const SANS_GESTE = 'void geste(inout vec3 A, inout vec3 B, vec4 i, inout float env){}';

// composer(outils, graine) range pétales, grains, tiges et têtes ; le reste est commun à toutes les fleurs.
const fleur = d => mise(d, {
  astuce: d.astuce || 'Click to make it close and bloom again, drag to turn around it.', source: d.composer.toString() + '\n' + d.motif.trim() + '\n' + VS_PETALE,
  preparer(gl, { programme, plein, vide, VS_PLEIN, ENTETE, BRUIT, communs, alpha, additif, maille, rubans }) {
    const fond = programme(VS_PLEIN, ENTETE + d.fond), devant = d.devant && programme(VS_PLEIN, ENTETE + d.devant), petale = programme(VS_PETALE, FS_PETALE.replace('BRUIT', BRUIT).replace('MOTIF', d.motif)), grain = programme(VS_GRAIN.replace('GESTE', d.geste || SANS_GESTE), FS_GRAIN.replace('TEINTE', d.teintes || 'vec3 teinte(float k, float g, float x){ return k < .5 ? uC : k < 1.5 ? uB : uD; }'));
    const m = maille(...(d.finesse || [16, 12])), tP = gl.createBuffer(), tG = gl.createBuffer(), vG = gl.createVertexArray(), bois = rubans(); let g0 = null, v0, r0, nP = 0, nG = 0, tetes = [];
    const brancher = (vao, tampon, n) => { gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); for (let i = 0; i < n; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, n * 16, i * 16); gl.vertexAttribDivisor(i + 1, 1); } };
    brancher(m.vao, tP, 4); brancher(vG, tG, 3);
    return (t, o) => {
      const regle = this.regle;   // les nombres changés dans la page « Code »
      if (g0 !== o.graine || v0 !== d.version || r0 !== regle) {
        v0 = d.version; r0 = regle; g0 = o.graine; const P = [], G = [], tiges = []; tetes = []; const r = Moteur.hasard(g0 * 7 + 3), j = a => (r() * 2 - 1) * a;
        const L = {
          r, j, v: g0 ? 1 : 0,
          tete(x, y, s, lacet = 0, tang = 0, o = {}) { tetes.push({ x, y, z: 0, s, lacet, tang, roulis: 0, retard: 0, duree: 2.6, suit: 1, bal: 1, ...o }); return tetes.length - 1; },
          petale(k, az, ouv, courbe, long, large, o = {}) { if (regle && !o.type) { az *= (regle.turn ?? 137.5) / 137.5; ouv *= regle.open; long *= regle.length; } P.push(k, az, o.r || 0, o.h || 0, ouv, courbe, long, large, o.creux ?? .6, o.onde ?? .3, o.forme ?? 1.2, o.pointe ?? .7, o.ne ?? 0, r(), o.type || 0, 0); },
          grain(k, A, B, ra, rb, type = 0, g = r()) { G.push(...A, ra, ...B, rb, type, k, g, 0); },
          feuille(x, y, long, large, lacet, tang, roulis, o = {}) { const k = L.tete(x, y, 1, lacet, tang, { roulis, suit: 0, bal: .4, retard: .3, ...o }); L.petale(k, 0, 1.45, o.courbe ?? .35, long, large, { creux: .5, onde: o.onde ?? .25, forme: .85, pointe: 1, type: 9 }); return k; },
          tige(a, b, c, l0, l1, rgb = [.16, .36, .14], t = 0, d = 1.6) { if (a[1] >= 630) { const k = 380 / Math.max(40, a[1] - b[1]), p = [a[0] - (b[0] - a[0]) * k * .5, a[1] + 380]; tiges.push({ a: p, b: [a[0] - (b[0] - a[0]) * k * .42, a[1] + 170], c: a, l: [l0 * 1.08, l0], rgb, t: 0, d: .2 }); }   // la tige continue sous le cadre, pour les écrans tout en hauteur
            tiges.push({ a, b, c, l: [l0, l1], rgb, t, d }); },
        };
        d.composer(L, g0); nP = P.length / 16; nG = G.length / 12; bois.remplir(tiges);
        gl.bindBuffer(gl.ARRAY_BUFFER, tP); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(P), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, tG); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(G), gl.STATIC_DRAW);
      }
      const u = communs(t, o, this.palettes[o.palette]), age = u.uClic[2], vent = y => 7 * Math.sin(t * .8 + y * .008) * ((632 - y) / 632) ** 2;
      Object.assign(u, { uSens: 1, uEau: d.eau || 0, uVert: d.vert || 0, uOuvre: 1 - .62 * Math.min(1, age / .35) * Math.exp(-Math.max(0, age - .35) * 1.5) + .025 * Math.sin(t * .9) });
      if (d.regler) d.regler(u);
      const tanh = Math.tanh, doux = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
      tetes.forEach((k, i) => {
        const b = k.bal * (d.eau ? .3 : 1); u[`uPos[${i}]`] = [k.x + vent(k.y) * b, k.y + (d.eau ? 2 * Math.sin(t * .9) : 0), k.z, k.s];
        u[`uAxe[${i}]`] = [k.lacet + k.suit * (u.uSuivre + 1.25 * tanh(u.uAngle[0]) + .16 * u.uSouris[0]) + .05 * k.bal * Math.sin(t * .7 + i * 1.7), k.tang + k.suit * (1.1 * tanh(u.uAngle[1]) + .10 * u.uSouris[1]) + .04 * k.bal * Math.sin(t * .55 + i), doux((t - k.retard) / k.duree) * (k.max ?? 1), k.roulis + .04 * k.bal * Math.sin(t * .6 + i * 2)];
      });
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(u); plein(); alpha();
      if (nP) for (const sens of d.eau ? [-1, 1] : [1]) {
        gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); u.uSens = sens;
        if (sens > 0) { gl.depthMask(false); alpha(); bois.dessiner(t, { vent: [7, .8, 632, 632] }); gl.disable(gl.BLEND); gl.depthMask(true); }
        petale.utiliser(u); m(nP); if (nG) { grain.utiliser(u); gl.bindVertexArray(vG); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nG); }
      } else { bois.dessiner(t, { vent: [7, .8, 632, 632] }); u.uSens = 1; gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); grain.utiliser(u); gl.bindVertexArray(vG); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nG); }
      gl.disable(gl.DEPTH_TEST); if (devant) { alpha(); devant.utiliser(u); plein(); }
    };
  },
});

// ---------- Arbres ----------
const VS_FEUILLE = `#version 300 es
precision highp float; layout(location=1) in vec4 a; layout(location=2) in vec4 b;   // x, y, size, birth; angle, tint, type, flexibility
uniform float uT, uForce, uSens, uEau, uNu, uGel; uniform vec3 uClic; out vec2 q; out float vT, vK, vY;
void main(){
  vec2 c = vec2(gl_VertexID&1, gl_VertexID>>1)*2.-1., p = a.xy; float g = smoothstep(0., 1., (uT - a.w)/.6)*step(uNu, fract(sin(dot(a.xy, vec2(12.9898, 78.233)))*43758.5453)), h = clamp((600. - p.y)/520., 0., 1.5), an = b.x + .14*sin(uT*1.1 + b.x*5.);
  p.x += uForce*sin(uT*.8 + p.y*.008 + p.x*.004)*h*h + b.w*sin(uT*1.1 + p.y*.013 + p.x*.02);
  vec2 d = p - uClic.xy; float r = length(d), on = exp(-pow((r - uClic.z*300.)/60., 2.))*exp(-uClic.z*1.3); p += d/(r + 1.)*on*16.; an += on*1.6;
  if (uGel > .5) { an = 0.; c.y *= .62; } p += mat2(cos(an), sin(an), -sin(an), cos(an))*c*a.z*g*(1. + .25*sin(g*3.1416)); if (uSens < 0.) p = vec2(p.x + 3.*sin(p.y*.09 + uT*1.6), 2.*uEau - p.y);
  q = c; vT = b.y; vK = b.z; vY = a.y; gl_Position = g < .01 ? vec4(9.) : vec4(p.x/288.-1., 1.-p.y/316., 0., 1.);
}`;
const FS_FEUILLE = `#version 300 es
precision highp float; in vec2 q; in float vT, vK, vY; out vec4 o; uniform vec3 uA, uB, uC, uD; uniform float uT, uSens, uGel;
FEUILLE
void main(){ vec4 c = feuille(q, vT, vK); if (uGel > .5) c = vec4(mix(vec3(.55,.66,.86), vec3(.98), clamp(.75 - .5*q.y, 0., 1.)), smoothstep(1., .7, length(q))); if (c.a < .02) discard; o = vec4(c.rgb*(uSens < 0. ? .55 : 1.), c.a); }`;
const VS_CHUTE = `#version 300 es
precision highp float; precision highp int; uniform float uT, uSol; uniform vec2 uSouris; uniform vec4 uZone; uniform vec3 uPluie; out vec2 q; out float vT, vK, vY, vF;
BRUIT
void main(){
  float i = float(gl_InstanceID), v = uPluie.x*(.6 + .8*h1(i + 1.)), t = uT - 3.6 - 6.*h1(i + 2.), H = uSol - uZone.y, vie = mod(max(t, 0.)*v, H), n = floor(max(t, 0.)*v/H);
  vec2 p = vec2(uZone.x + uZone.z*h1(i*3. + n), uZone.y + uZone.w*h1(i*5. + n) + vie); p.x += (24. + 60.*uSouris.x)*vie/160. + 20.*sin(uT*1.1 + i); p.y = min(p.y, uSol + 26.*h1(i + 7.));
  vec2 c = vec2(gl_VertexID&1, gl_VertexID>>1)*2.-1.; q = c; float s = uPluie.y*(.7 + .6*h1(i + 9.)); c.y *= .35 + .65*abs(sin(uT*2.2 + i)); c = rot(uT*1.4 + i)*c; vT = h1(i + 11.); vK = 0.; vY = p.y;
  gl_Position = t < 0. ? vec4(9.) : vec4((p.x + c.x*s)/288.-1., 1.-(p.y + c.y*s)/316., 0., 1.);
}`;
const arbre = d => mise(d, {
  astuce: d.astuce || 'Click to shake the branches, move the mouse to change the wind.', source: d.composer.toString() + '\n' + d.feuille.trim() + '\n' + VS_FEUILLE,
  preparer(gl, { programme, plein, vide, VS_PLEIN, ENTETE, BRUIT, communs, alpha, rubans }) {
    const fond = programme(VS_PLEIN, ENTETE + d.fond), devant = d.devant && programme(VS_PLEIN, ENTETE + d.devant), fs = FS_FEUILLE.replace('FEUILLE', d.feuille), feuille = programme(VS_FEUILLE, fs), chute = d.chute && programme(VS_CHUTE.replace('BRUIT', BRUIT), fs);
    const bois = rubans(), vao = gl.createVertexArray(), tampon = gl.createBuffer(); let g0 = null, r0, nb = 0;
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); for (const i of [0, 1]) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 32, i * 16); gl.vertexAttribDivisor(i + 1, 1); }
    return (t, o) => {
      if (g0 !== o.graine || r0 !== this.regle) {
        g0 = o.graine; r0 = this.regle; const r = Moteur.hasard(g0 * 5 + 11), j = a => (r() * 2 - 1) * a, branches = [], feuilles = [];
        const L = { r, j, v: g0 ? 1 : 0, ecart: this.regle ? this.regle.spread : 1, branche(a, b, c, l0, l1, rgb, t = 0, d = 1) { branches.push({ a, b, c, l: [l0, l1], rgb, t, d }); }, feuille(x, y, taille, ne, angle = r() * 6.28, teinte = r(), type = 0, souple = 0) { feuilles.push([x, y, taille, ne, angle, teinte, type, souple]); } };
        d.composer(L, g0); if (d.trier) feuilles.sort((a, b) => a[5] - b[5]); bois.remplir(branches); nb = feuilles.length; gl.bindBuffer(gl.ARRAY_BUFFER, tampon); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(feuilles.flat()), gl.STATIC_DRAW);
      }
      const u = communs(t, o, this.palettes[o.palette]), force = (d.vent ?? 8) * u.uVent * (1 + 1.2 * Math.abs(u.uSouris[0])); Object.assign(u, { uForce: force, uEau: d.eau || 0 });
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); fond.utiliser(u); plein(); alpha();
      for (const sens of d.eau ? [-1, 1] : [1]) {
        bois.dessiner(t, { vent: [force, .8, 600, 520], ...(sens < 0 ? { decal: [0, 2 * d.eau], echelle: [1, -1] } : {}) });
        feuille.utiliser({ ...u, uSens: sens }); gl.bindVertexArray(vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nb);
        if (sens < 0 && d.voile) { devant.utiliser(u); plein(); }
      }
      if (chute && !u.uCalme) { chute.utiliser({ ...u, uSens: 1, uZone: d.chute.zone, uPluie: [d.chute.vitesse, d.chute.taille, 0], uSol: d.chute.sol }); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, d.chute.nb); }
      if (devant && !d.voile) { devant.utiliser(u); plein(); }
    };
  },
});
// Fait pousser un arbre : chaque branche se courbe, se divise et s'affine ; bout() est appelé à chaque extrémité.
const pousser = (L, x, y, angle, long, large, n, t, o) => {
  const { r, j } = L, a2 = angle + j(o.tord ?? .25), x2 = x + Math.cos(a2) * long, y2 = y + Math.sin(a2) * long, xm = (x + x2) / 2 + j(long * .16), ym = (y + y2) / 2 + j(long * .16), fin = large * (o.affine ?? .68), d = .28 + long * .0032, f = .8 + .3 * r();
  L.branche([x, y], [xm, ym], [x2, y2], large, fin, o.bois.map(v => v * f), t, d);
  if (o.long && n <= (o.des ?? 2)) o.long(x, y, x2, y2, t, n);
  if (n <= 0) return o.bout && o.bout(x2, y2, a2, t + d);
  const m = n > 1 && r() < (o.trois ?? .35) ? 3 : 2, e = (o.ecart ?? .55) * L.ecart;
  for (let i = 0; i < m; i++) { let a = a2 + (i - (m - 1) / 2) * e * (m > 2 ? .85 : 1.15) + j(.2); a += (-1.571 - a) * (o.monte ?? .08); pousser(L, x2, y2, a, long * ((o.court ?? .78) + j(.08)), fin * (.72 + .2 * r()), n - 1, t + d * .8, o); }
};
// Une scène peinte pixel par pixel, avec par-dessus des essaims : lanternes, lucioles, étincelles, pluie...
const VS_ESSAIM = `#version 300 es
precision highp float; precision highp int; uniform float uT, uGraine; uniform vec2 uSouris; uniform vec3 uClic, uA, uB, uC, uD; uniform float uNb, uVie; uniform vec2 uSuite; out vec2 q; out float vA, vK;
BRUIT
// suite: [period, number offset], continues the swarm on each side when the scene fills a wide screen.
// place() donne la position, la demi-taille, l'inclinaison, l'éclat et la nuance du grain numéro i.
PLACE
void main(){ vec2 p = vec2(-99.), s = vec2(0.); float an = 0.; vA = 0.; vK = 0.; float n = floor(float(gl_InstanceID)/uNb), i = float(gl_InstanceID) - n*uNb; n = n < .5 ? 0. : n < 1.5 ? -1. : 1.; place(i + n*uSuite.y, p, s, an, vA, vK); p.x += n*uSuite.x; q = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; vec2 c = q*s; float C = cos(an), S = sin(an); c = vec2(C*c.x - S*c.y, S*c.x + C*c.y);
  gl_Position = vA < .004 ? vec4(9.) : vec4((p.x + c.x)/288. - 1., 1. - (p.y + c.y)/316., 0., 1.); }`;
const FS_ESSAIM = `#version 300 es
precision highp float; in vec2 q; in float vA, vK; out vec4 o; uniform vec3 uA, uB, uC, uD; uniform float uT;
GRAIN
void main(){ vec4 c = grain(q, vK); o = vec4(c.rgb, c.a*vA); }`;
const essaims = (liste, gl, { programme, vide, BRUIT, additif, alpha }) => {
  const es = (liste || []).map(e => ({ ...e, p: programme(VS_ESSAIM.replace('BRUIT', BRUIT).replace('PLACE', e.place), FS_ESSAIM.replace('GRAIN', e.grain)) }));
  return (u, avant = false) => { gl.bindVertexArray(vide); for (const e of es) if (!!e.derriere === avant) { e.opaque ? alpha() : additif(); e.p.utiliser({ ...u, uNb: e.nb, uSuite: e.suite || [0, 0] }); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, e.suite ? e.nb * 3 : e.nb); } };
};
const scene = d => mise(d, { source: d.fond + (d.essaims || []).map(e => '\n' + e.place + '\n' + e.grain).join(''), preparer(gl, outils) {
  const { programme, plein, VS_PLEIN, ENTETE, communs } = outils, p = programme(VS_PLEIN, ENTETE + d.fond), nuee = essaims(d.essaims, gl, outils);
  return (t, o) => { const u = communs(t, o, this.palettes[o.palette]); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); p.utiliser(u); plein(); nuee(u); };
} });
return { pal, CIEL, mise, essaims, fleur, arbre, pousser, scene };
})();
