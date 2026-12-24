// Les grands espaces : la pleine mer, l'Amazonie, le Sahara, la baie d'Ha Long et les chutes d'Iguazu.
{
const { paysage, fbm, bruit, cretes, borne, doux, semer } = PAYSAGE, { sculpteur, tour, tournage, terrain, tronc, assembler, poser, unite, plus, fois } = RELIEF, TAU = 6.28319;
// Une houppe : la couronne ronde d'un grand arbre, en quelques boules.
const houppe = (S, R, c, n = 3) => { const r = S.r, j = a => (r() * 2 - 1) * a, g = r(); S.grain([0, -R * .3, 0], [0, R * .25, 0], R, R * .8, c, { type: 1, g }); for (let i = 0; i < n; i++) { const a = r() * TAU, d = R * (.45 + .3 * r()), k = R * (.42 + .22 * r()); S.grain([Math.cos(a) * d, -R * .1 + j(R * .2), Math.sin(a) * d], [Math.cos(a) * d, R * .2 + j(R * .2), Math.sin(a) * d], k, k * .8, c, { type: 1, g: borne(g + j(.2)) }); } };
const palme = (S, r, h, o = {}) => { const j = a => (r() * 2 - 1) * a, b = [j(h * .22), h, j(h * .22)]; S.tube([0, -2, 0], [b[0] * .2, h * .5, b[2] * .2], b, h * .05, h * .032, o.tronc || [.20, .12, .07], { type: 3 }); for (let i = 0; i < 15; i++) { const a = i / 15 * TAU + j(.3), l = h * (.30 + .10 * r()); S.dans(b, [Math.cos(a), .55 + .7 * (i % 3) / 2, Math.sin(a)], 1, () => { for (const c of [-1, 1]) S.petale(Math.PI / 2 * c, .22, 1.35, l, h * .055, { type: 0, creux: .3, onde: .2, forme: .75 }); }); } };

// ---------- La pleine mer ----------
{
  const VAGUES = [[.94, .34, 210, 9.5, .62], [.55, -.84, 128, 5.2, .80], [-.28, .96, 74, 2.6, 1.05], [.99, -.10, 41, 1.3, 1.4]];
  const hauteur = (x, z, t, f = 1) => VAGUES.reduce((s, [a, b, l, h, v]) => s + h * f * Math.sin((a * x + b * z) * TAU / l - t * v), 0);
  const coque = () => { const T = terrain(0, 1, 0, 1, 40, 22), P = T.P; const pt = (u, v) => { const x = -62 + 128 * u, w = 13.5 * Math.pow(Math.sin(Math.PI * borne(u * .82 + .13)), .62) * (u > .86 ? Math.pow((1 - u) / .14, .7) : 1), a = (v - .5) * Math.PI, y = 9 + 5 * (2 * u - 1) ** 2 + 4 * u ** 6; return [x + (1 - Math.abs(Math.sin(a))) * -8 * u ** 5, y - Math.cos(a) * (y + 9), Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), .7) * w]; }; for (let i = 0; i < P.length; i += 8) { const u = P[i], v = P[i + 2], p = pt(u, v), A = pt(Math.min(1, u + .01), v), B = pt(Math.max(0, u - .01), v), C = pt(u, Math.min(1, v + .01)), D = pt(u, Math.max(0, v - .01)), a = A.map((q, k) => q - B[k]), b = C.map((q, k) => q - D[k]), n = unite([a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]); P.splice(i, 8, ...p, ...n.map(q => -q), u, v); } return T; };
  const voile = (A, B, C, D, ventre) => { const T = terrain(0, 1, 0, 1, 9, 9), P = T.P; for (let i = 0; i < P.length; i += 8) { const u = P[i], v = P[i + 2], q = [0, 1, 2].map(k => (A[k] * (1 - u) + B[k] * u) * (1 - v) + (D[k] * (1 - u) + C[k] * u) * v); q[2] += ventre * Math.sin(Math.PI * u) * Math.sin(Math.PI * (.12 + .8 * v)); P.splice(i, 8, ...q, .25 * Math.cos(Math.PI * u) * -1, .2 * (v - .5), 1, u, v); } return T; };
  paysage({
    id: 'mer', nom: 'The open sea', envie: 'I want the open sea', autre: 'Another crossing', teinte: '#6fd3ff', maitresse: true, astuce: 'Drag to sail around the ship, click and the dolphins leap together.', repos: 6,
    ordre: ['jour', 'aube', 'soir', 'nuit'], vue: { D: 330, vise: [2, 54, 0], tang: .10, lacet: .75, mini: .0, libre: true, pres: 14, tourne: .016 }, champ: 1.9, voile: .00016, ombre: { rayon: 260, centre: [0, 40, 0] },
    lumieres: { jour: { az: 2.2, el: .55, nuages: .56 }, aube: { az: 2.75, el: .13, nuages: .52 }, soir: { az: -2.8, el: .11, nuages: .60 }, nuit: { az: 2.7, el: .30, nuages: .38 } },
    matiere: `
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){ m.c = vec3(0.); }
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (k > 13.5 && k < 14.5) { float b = abs(q.y - .5)*2.; vec3 bois = mix(vec3(.13,.07,.045), vec3(.30,.17,.09), bruit(vec2(q.x*40., q.y*90.))); m.c = mix(vec3(.72,.70,.64), bois, step(b, .80)); m.c = mix(m.c, vec3(.42,.10,.07), step(b, .52)); if (b > .84 && b < .93 && fract(q.x*13.) > .35 && fract(q.x*13.) < .65) m.c = vec3(.05); m.lustre = .25; if (abs(b - .82) < .012) m.c = vec3(.85,.62,.24); }
  else if (k > 14.5 && k < 15.5) { m.c = vec3(.92,.88,.78)*(.86 + .14*smoothstep(.0, .06, abs(fract(q.x*6.) - .5)))*(.9 + .1*bruit(q*30.)); m.trans = .75; m.feu = vec3(.30,.16,.05)*uEtoiles*smoothstep(.9, .1, q.y); }
  else if (k > 15.5 && k < 16.5) { float ve = smoothstep(.1, -.5, vC.z); m.c = mix(vec3(.16,.22,.30), vec3(.72,.76,.78), ve); m.lustre = .75; }
  else if (k > 16.5 && k < 17.5) { m.c = vec3(.40,.27,.15)*(.8 + .4*bruit(vec2(W.x*.3, W.z*3.))); }
  else { m.c = vC; if (k > 8.5 && k < 9.5) m.feu = vec3(1.4,.85,.35)*uEtoiles; }
}`,
    peupler({ atelier, r, m }) {
      if (!m.coque) {
        m.coque = atelier.solide(coque(), 14); const V = [], pont = tournage([[0, 0], [1, 0]], 24, 2); const M = [[34, 104, 1], [-2, 118, 1.1], [-38, 98, .95]];
        for (const [x, h, k] of M.slice(0, 2)) for (const [y0, y1, w0, w1] of [[24, 52, 25, 22], [54, 78, 21, 17], [80, 98, 16, 11]]) V.push(voile([x - .5, y0 * k, -w0 * k], [x - .5, y0 * k, w0 * k], [x - .5, y1 * k, w1 * k], [x - .5, y1 * k, -w1 * k], 0)); 
        for (let i = 0; i < V.length; i++) { const P = V[i].P; for (let e = 0; e < P.length; e += 8) { const u = P[e + 6], v = P[e + 7]; P[e] += 10 * Math.sin(Math.PI * u) * Math.sin(Math.PI * (.10 + .75 * v)) + 2; P[e + 3] = 1; P[e + 4] = .3 * (v - .4); P[e + 5] = -.5 * Math.cos(Math.PI * u); } }
        V.push(voile([-38, 26, 0], [-72, 24, 5], [-60, 74, 3], [-38, 84, 0], 5)); for (const [a, b] of [[88, 40], [76, 34], [66, 30]]) V.push(voile([38, b * .9, 0], [a, 25 + (88 - a) * .2, 0], [40, 74 + (a - 66), 0], [40, 74 + (a - 66), 0], 5)); m.voiles = atelier.solide(assembler(V), 15);
        const S = sculpteur(r), bois = [.36, .22, .12]; for (const [x, h] of M) { S.tube([x, 4, 0], null, [x, h * 1.06, 0], 1.6, .5, bois); S.tube([x, h * 1.06, 0], null, [x - 8, h * 1.08, 1], .1, .1, [.8, .15, .1]); for (const z of [-12, 12]) for (const d of [-5, 0, 5]) S.tube([x + d, 13, z * .95], null, [x, h * .72, 0], .16, .12, [.12, .09, .07]); } for (const [x, h, k] of M.slice(0, 2)) for (const [y, w] of [[53, 24], [79, 19], [99, 12]]) S.tube([x, y * k, -w * k], null, [x, y * k, w * k], .75, .75, bois); S.tube([60, 16, 0], null, [92, 27, 0], 1.3, .5, bois); S.tube([90, 26, 0], null, [34, 102, 0], .14, .14, [.12, .09, .07]); S.tube([-38, 24, 0], null, [-74, 22, 5], .8, .5, bois);
        S.tube([-54, 13, 0], null, [-40, 12.6, 0], 7, 7, [.42, .26, .14]); for (const [x, y, z] of [[-60, 21, 6], [-60, 21, -6], [66, 19, 0], [-2, 24, 0]]) S.grain([x, y, z], [x, y + 1.4, z], 1.3, 1.3, [1, .75, .4], { type: 9 }); m.gree = atelier.modele(S, [2, 1], [3, 6]);
        const P = tournage([[0, 0], [1, 0]], 30, 1); for (let i = 0; i < P.P.length; i += 8) { P.P[i] = P.P[i] * 56 - 2; P.P[i + 1] = 10; P.P[i + 2] *= 11.4; P.P[i + 3] = 0; P.P[i + 4] = 1; P.P[i + 5] = 0; } m.pont = atelier.solide(P, 17);
        const D = CHAIR.pate(); D.un([-14, 0, 0], [8, 0, 0], 3.4, 5.2, 0, 0, 3); D.un([8, 0, 0], [15, -.4, 0], 5, 3, 0, 0, 3); D.un([16, -1.2, 0], [22, -1.6, 0], 1.7, 1, 0, 0, 1.4); D.un([-14, 0, 0], [-25, 0, 0], 3.2, 1.1, 0, 0, 2); D.un([-2, 4, 0], [-5, 10, 0], 2.2, .5, 0, 0, 1.6); D.deux([-25, 0, 1], [-30, .6, 6.5], 1.5, .7, 0, 0, 1); D.deux([7, -3.4, 3], [2, -7, 8], 1.8, .6, 0, 0, 1.4); m.dauphin = atelier.solide(CHAIR.peau(D.L, 1.1), 16);
      }
      return [];
    },
    plie: `vec3 plie(vec3 a, vec2 c, inout vec3 n){ if (uType > 15.5 && uType < 16.5) { float s = a.x*.05; a.y += -s*s*6.*uOuvre; } else if (uType > 14.5 && uType < 15.5) a.x += .6*sin(uT*3. + a.y*.2 + a.z*.3)*c.y; return a; }`,
    vivre(t, u, { m }) {
      const y = (hauteur(26, 0, t) + hauteur(-26, 0, t)) / 2, tan = Math.atan2(hauteur(40, 0, t) - hauteur(-40, 0, t), 80) * .8, rou = Math.atan2(hauteur(0, 14, t) - hauteur(0, -14, t), 28) * .5 + .05, q = RELIEF.qx(tour([0, 0, 1], tan), tour([1, 0, 0], -rou)), o = [0, y * .8 - 2, 0], L = [m.coque, m.pont, m.voiles, m.gree].map(k => ({ m: k, o, q })), age = u.uClic[2];
      for (let i = 0; i < 9; i++) { const c = age < 6 ? age - .12 * (i % 5) : -1, saut = c > 0 && c < 2.4 && c / 2.4, per = 5.2 + i % 4, k = saut || ((t + i * 1.73) % per) / 2.6, x0 = 30 + (i % 3) * 34 - i * 8, z = (i % 2 ? 1 : -1) * (54 + 13 * (i % 4)), h = (saut ? 40 : 19) + i % 4 * 3; if (k > 1.15) continue; const x = x0 + (k - .5) * 84, yy = hauteur(x, z, t) - 9 + h * 4 * k * (1 - k), p = Math.atan2(h * 4 * (1 - 2 * k), 84); L.push({ m: m.dauphin, o: [x, yy, z], q: tour([0, 0, 1], p), s: .95, ouvre: 1 }); }
      return L;
    },
    eau: {
      y: 0, ride: .95, trouble: .02, peu: [.02, .20, .26], fond: [.02, .20, .26], maille: { fin: 900, n: 150, m: 30, loin: 9000 }, ecart: () => 50,
      houle: `void houle(inout vec3 p, inout vec3 n){ vec3 o = p; float a = exp(-length(p.xz)*.00035); vec2 g = vec2(0.); ${VAGUES.map(([a, b, l, h, v]) => `{ vec2 d = vec2(${a.toFixed(3)}, ${b.toFixed(3)}); float k = ${(TAU / l).toFixed(5)}, f = dot(d, o.xz)*k - uT*${v.toFixed(3)}, h = ${h.toFixed(2)}*a; p.y += h*sin(f); p.xz += d*h*.55*cos(f); g += d*k*h*cos(f); }`).join(' ')} n = normalize(vec3(-g.x, 1., -g.y)); }`,
      plus: `void enPlus(inout vec3 c, inout vec3 n, vec3 p, vec2 q){ float d = length(uOeil - p), m = fbm(p.xz*.07 + vec2(uT*.10, 0.)), f = bruit(p.xz*.55 + uT*.2);
  c += vec3(.02,.17,.16)*uCle*smoothstep(2., 15., p.y)*(1. - n.y)*4.*max(.25, uAstre.y);                                   // la lumière traverse les crêtes
  float fil = bruit(vec2(p.x*.05 + p.z*.02, p.z*.30 - p.x*.10) + uT*.12), e = smoothstep(9.5, 17., p.y + 7.*(m - .5))*smoothstep(.45, .85, f*.35 + fil*.8)*exp(-d*.0007)*.8;
  float s = -p.x - 34., l = abs(p.z), w = 9. + max(s, 0.)*.10; float si = smoothstep(w, w*.2, l)*step(0., s)*exp(-max(s, 0.)*.006)*(.25 + .75*f) + smoothstep(4.5, 0., abs(l - 13. - (66. - p.x)*.20))*step(p.x, 66.)*exp(-max(66. - p.x, 0.)*.011)*(.3 + .7*f);
  c = mix(c, uClair*.95 + uCle*.05, clamp(e*.85 + si*.8, 0., .92)); }`,
    },
    grains: [{ n: 26, net: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float a = uT*(.16 + .12*h1(i)) + i*2.4, R = 50. + 90.*h1(i + 2.); c = vec4(uClair, 1.); e = vec2(1., .16 + .28*abs(sin(uT*(2. + 2.*h1(i)) + i))); return vec4(cos(a)*R - 10., 70. + 80.*h1(i + 3.) + 8.*sin(uT*.6 + i), sin(a)*R, 2.3); }` },
      { n: 90, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float k = fract(uT*(.5 + .3*h1(i)) + h1(i + 1.)), s = h1(i + 2.) > .5 ? 1. : -1.; c = vec4(uClair, .30*(1. - k)); return vec4(62. - 26.*k - 8.*h1(i + 3.), 1. + 16.*k*(1. - k)*4.*h1(i + 4.) + 3., s*(3. + 24.*k*h1(i + 5.)), 1.6 + 4.*k); }` }],
  });
}

// ---------- L'Amazonie : un fleuve qui serpente dans la canopée ----------
{
  const lit = z => 210 * Math.sin(z * .0043 + .4) + 74 * Math.sin(z * .0101 + 1.2), rive = (x, z) => { const e = 1.5, p = (lit(z + e) - lit(z - e)) / (2 * e); return Math.abs(x - lit(z)) / Math.hypot(1, p) - 66 - 16 * Math.sin(z * .013) - 9 * (bruit(x * .03, z * .03) - .5); };
  const ruis = z => 520 + 120 * Math.sin(z * .006 + 2), bras = (x, z) => Math.abs(z - (.35 * x + 120 + 90 * Math.sin(x * .012))) - (x > lit(z) ? 20 : -99), sol = (x, z) => { const d = Math.min(rive(x, z), x > lit(z) ? bras(x, z) : 999); return -9 + 13 * doux(-8, 10, d) + doux(6, 60, d) * (3 + 9 * fbm(x * .006, z * .006, 3)) + 60 * doux(1900, 4200, Math.hypot(x, z)) * fbm(x * .0011, z * .0011, 3); };
  paysage({
    id: 'amazonie', nom: 'Amazon rainforest', envie: 'I want the Amazon', autre: 'Another bend of the river', teinte: '#7fe08a', maitresse: true, astuce: 'Drag to fly over the canopy, click to startle the macaws.', repos: 9,
    sol, ordre: ['aube', 'jour', 'soir', 'nuit'], vue: { D: 620, vise: [30, 20, 0], tang: .30, lacet: .55, bas: 64, pres: 24 }, champ: 1.9, voile: .00040, bas: 10, ombre: { rayon: 850, centre: [0, 0, 0] },
    lumieres: { aube: { az: 2.6, el: .22, brume: [.80, .74, .70], hor: [1, .78, .56] }, jour: { az: 1.2, el: .80, brume: [.66, .80, .84], nuages: .62 }, soir: { az: -2.7, el: .16 }, nuit: { az: 2.6, el: .42 } },
    matiere: `
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){
  float d = length(p.xz), g = bruit(p.xz*.12), f = fbm(p.xz*.035), b = 0.; vec3 r = grenu(p*.10) + .7*grenu(p*.26); vec3 c = mix(vec3(.030,.062,.026), vec3(.13,.20,.065), g*.7 + .5*(f - .3)); c = mix(vec3(.016,.030,.018), c, smoothstep(780., 1000., d)); n = normalize(n + r*1.5*smoothstep(780., 1000., d));
  c = mix(c, vec3(.40,.28,.17)*(.7 + .5*g), smoothstep(4.6, 1.2, p.y)*smoothstep(-9., -2., p.y)); m.c = c; m.lustre = .3*smoothstep(2.5, .3, p.y);
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (k < .5) { m.c = mix(vec3(.06,.12,.04), vec3(.22,.33,.10), g); m.trans = .8; }
  else if (k < 1.5) { float a = bruit(W*.42), b = bruit(W*1.1); m.c = vC*(.50 + .75*a + .30*b)*(.45 + .65*smoothstep(-.5, .7, n.y)); n = normalize(n + grenu(W*.34)*1.5 + grenu(W*.9)*1.0); m.trans = .25; m.lustre = .05; }
  else if (k > 3.5 && k < 4.5) m.c = vC*(.7 + .5*bruit(W*.3));
  else m.c = vC;
}`,
    peupler({ atelier, r, sol, m, graine }) {
      const S = sculpteur(r), COUL = () => { const v = r(); return v < .012 ? [.52, .34, .05] : v < .020 ? [.42, .13, .22] : v < .30 ? [.13, .22, .06] : v < .6 ? [.075, .155, .055] : v < .85 ? [.105, .185, .075] : [.17, .24, .09]; };
      const pas = 19; for (let x = -900; x <= 900; x += pas) for (let z = -900; z <= 900; z += pas) { const X = x + (r() - .5) * pas, Z = z + (r() - .5) * pas, d = Math.hypot(X, Z); if (d > 930) continue; const w = Math.min(rive(X, Z), X > lit(Z) ? bras(X, Z) : 999); if (w < 5) continue; const R = 9 + 7 * r(), h = 15 + 12 * r() * doux(0, 40, w); S.dans([X, sol(X, Z) + h, Z], [S.j(.1), 1, S.j(.1)], 1, () => houppe(S, R, COUL(), d < 620 ? 2 : 0)); }
      // Les géants qui dépassent la canopée, puis les palmiers des berges.
      for (const [x, y, z, s] of semer(r, 34, 780, (x, z) => Math.min(rive(x, z), x > lit(z) ? bras(x, z) : 999) > 22 ? [sol(x, z), .9 + .4 * r()] : null)) { S.tube([x, y, z], [x + 1, y + 30, z], [x, y + 58 * s, z], 2.8, 1.7, [.55, .49, .42], { type: 4 }); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + r(), d = 14 * s; S.tube([x, y + 46 * s, z], null, [x + Math.cos(a) * d, y + 60 * s, z + Math.sin(a) * d], 1.2, .6, [.5, .45, .38], { type: 4 }); S.dans([x + Math.cos(a) * d, y + 62 * s, z + Math.sin(a) * d], [0, 1, 0], 1, () => houppe(S, 10 * s, [.12, .21, .075], 2)); } }
      for (const [x, y, z] of semer(r, 46, 700, (x, z) => { const w = rive(x, z); return w > 3 && w < 12 ? [sol(x, z), 1] : null; })) S.dans([x, y, z], [S.j(.25), 1, S.j(.25)], 1, () => palme(S, r, 24 + 12 * r()));
      if (!m.pirogue) { const B = sculpteur(r); B.tube([-15, 1.6, 0], [0, -1, 0], [15, 1.8, 0], 1.9, 1, [.30, .18, .09]); for (const x of [-5, 5]) { B.tube([x, 1, 0], null, [x + .6, 6, 0], 1.5, 1.2, [[.70, .22, .12], [.85, .72, .35]][x > 0 ? 1 : 0]); B.grain([x + .8, 7.2, 0], [x + .8, 7.8, 0], 1.1, 1.1, [.25, .14, .09]); B.tube([x + .8, 5, 0], null, [x + 4, .5, 3], .25, .3, [.45, .30, .16]); } m.pirogue = atelier.modele(B, [2, 1], [6, 6]); }
      m['foret' + graine] ||= atelier.modele(S, [5, 2], [4, 6]); return [{ m: m['foret' + graine] }];
    },
    vivre(t, u, { m }) { const z = 260 - ((t * 4 + 60) % 620), x = lit(z) + 14, p = (lit(z - 2) - lit(z + 2)) / 4; return [{ m: m.pirogue, o: [x, .9 + .2 * Math.sin(t * 1.3), z], q: tour([0, 1, 0], Math.atan2(1, p)), s: .8 }]; },
    eau: { y: 0, ride: .24, trouble: .5, peu: [.28, .20, .11], fond: [.13, .115, .07] },
    nuees: [{ y: 46, bosse: 22, dense: { aube: .43, jour: .55, soir: .47, nuit: .46 }, loin: 3600, grain: .0042 }],
    grains: [{ n: 26, net: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float f = floor(i/2.), v = uClicAge < 9. ? 1. : 0., a = 1. + f*.9, s = uT*(16. + 6.*h1(f)) + f*190., x = mod(s, 1100.) - 550.; vec3 p = vec3(x*cos(a), 78. + 40.*h1(f + 3.) + 7.*sin(uT*.7 + f), x*sin(a)) + vec3(9.*mod(i, 2.), 3.*mod(i, 2.), 7.*mod(i, 2.)); if (v > .5 && f > 3.) { float k = uClicAge, b = f*1.9 + i; p = vec3(60. + cos(b)*k*(16. + 9.*h1(i)), 40. + 16.*k + 10.*h1(i), 10. + sin(b)*k*(16. + 9.*h1(i + 1.))); } float w = mod(f, 3.); c = vec4(w < .5 ? vec3(.85,.10,.06) : w < 1.5 ? vec3(.10,.35,.90) : vec3(.95,.68,.08), 1.); c.rgb *= .35 + .65*uCle; e = vec2(1.15, .22 + .45*abs(sin(uT*6. + i))); return vec4(p, 2.6); }` }],
  });
}

// ---------- Le Sahara : les dunes, une oasis et une caravane ----------
{
  const OA = [-60, 30], dune = (x, z, e, d) => { const w = fbm(x * e * .5 + d, z * e * .5, 3) * 2.6, u = x * e + z * e * .35 + w, p = u - Math.floor(u), a = .35 + .9 * bruit(z * e * .55 + Math.floor(u) * 3.7 + d, x * e * .2); return a * (p < .70 ? Math.pow(p / .70, 1.5) : Math.pow(1 - (p - .70) / .30, 1.15)); };
  const sol = (x, z) => { const d = Math.hypot(x - OA[0], z - OA[1]), c = doux(70, 330, d); return c * (96 * dune(x, z, .0024, 0) * (.55 + .45 * doux(200, 700, d)) + 20 * dune(x + 90, z, .0092, 5)) - 8 * doux(74, 40, d + 14 * Math.sin(Math.atan2(z - OA[1], x - OA[0]) * 3)) + 2; };
  const chameau = () => { const D = CHAIR.pate(), { un, deux } = D; un([-20, 60, 0], [18, 60, 0], 12, 12.5, 0, 0, 6); un([-6, 70, 0], [2, 80, 0], 11, 4.5, 0, 0, 6); un([20, 58, 0], [36, 50, 0], 9.5, 6.5, 5, 0, 5); un([36, 50, 0], [46, 78, 0], 6, 4, 5, 0, 4); un([46, 80, 0], [58, 76, 0], 5, 3.2, 5, 0, 3); deux([45, 84, 2.6], [43, 87, 4], 1.4, .8, 5, 0, 1); deux([16, 54, 7], [17, 28, 7], 6, 3, 1, 0, 4); deux([17, 28, 7], [16, 3, 7], 2.7, 2.2, 1, 0, 2); deux([16, 1.6, 7], [18.4, 1.6, 7], 3.6, 3, 1, 1, 1.4); deux([-22, 56, 7], [-18, 31, 7], 8, 3.4, 3, 0, 4); deux([-18, 31, 7], [-22, 3, 7], 2.9, 2.2, 3, 0, 2); deux([-22, 1.6, 7], [-19.4, 1.6, 7], 3.6, 3, 3, 1, 1.4); un([-31, 60, 0], [-34, 38, 0], 1.6, 1, 6, 0, 1.6); un([-13, 72, 0], [12, 72, 0], 9, 9, 0, .8, 3); return D.L; };
  paysage({
    id: 'sahara', nom: 'The Sahara', envie: 'I want the Sahara', autre: 'Let the wind reshape the camp', teinte: '#ffc46b', maitresse: true, astuce: 'Drag to circle the oasis, click to raise a sandstorm.', repos: 10,
    sol, plie: CHAIR.MARCHE, ordre: ['soir', 'jour', 'aube', 'nuit'], vue: { D: 540, vise: [-30, 36, 30], tang: .25, lacet: .7, bas: 40, pres: 24 }, champ: 2.05, voile: .00027, bas: 0, ombre: { rayon: 900, centre: [0, 30, 0] },
    lumieres: { soir: { az: -1.9, el: .20, nuages: .30, zen: [.20, .22, .46], hor: [1, .60, .34] }, jour: { az: 1.3, el: .62, nuages: .10, brume: [.86, .80, .70], hor: [.70, .80, .90] }, aube: { az: 1.9, el: .17, nuages: .25 }, nuit: { az: -.9, el: .40, nuages: .06 } },
    matiere: `
uniform float uTempete;
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){
  float f = fbm(p.xz*.010), g = bruit(p.xz*.8), z = proche(p, 420.), pente = 1. - n.y, d = length(p.xz - vec2(${OA})); vec3 c = mix(vec3(.66,.36,.15), vec3(.86,.56,.27), .35 + .5*f + .25*n.y - .1*g); c = mix(c, vec3(.60,.29,.12), smoothstep(.10, .20, pente)*.5);
  float u = p.x*.62 + p.z*.18 + 6.*bruit(p.xz*.05) + uT*.10, r = sin(u) + .45*sin(u*2.1 + 2.*bruit(p.xz*.11)); n = normalize(n + vec3(.75,0.,.25)*cos(u)*.20*z*smoothstep(.22, .10, pente)); c *= 1. + .05*r*z;
  float v = smoothstep(116., 66., d + 26.*(fbm(p.xz*.05) - .5)); c = mix(c, mix(vec3(.16,.20,.06), vec3(.34,.34,.12), g), v*.85); c = mix(c, vec3(.22,.15,.09), smoothstep(1.4, .1, p.y)*step(d, 120.)); m.lustre = .04; m.c = c;
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (k < .5) { m.c = mix(vec3(.09,.13,.04), vec3(.30,.34,.11), g*.6 + .4*q.x); m.trans = .7; }
  else if (k > 3.5 && k < 4.5) { float r = fract(q.y*6. + .02*W.y); m.c = mix(vec3(.10,.075,.06), vec3(.42,.12,.07), step(.82, r)); m.feu = vec3(1.,.5,.16)*uEtoiles*.10; }
  else if (k > 8.5 && k < 9.5) { m.c = vec3(1.,.5,.15); m.feu = vec3(1.6,.75,.22)*(.8 + .3*sin(uT*11. + g*20.)); }
  else if (k > 19.5) { float t = q.y; m.c = mix(vec3(.62,.42,.23), vec3(.78,.58,.36), bruit(vC*.12))*(.85 + .25*n.y); if (t > .6 && vC.y > 60. && vC.x < 20.) m.c = mix(vec3(.62,.10,.08), vec3(.10,.22,.42), step(.5, fract(vC.x*.14)))*(.8 + .4*step(.3, fract(vC.y*.4))); if (length(vC.xy - vec2(50., 81.)) < 1.3) m.c = vec3(.04); }
  else m.c = vC*(.75 + .4*bruit(W*.7));
}`,
    peupler({ atelier, r, sol, m, graine }) {
      const S = sculpteur(r); for (const [x, y, z, s] of semer(r, 15, 104, (x, z) => { const y = sol(x, z), d = Math.hypot(x - OA[0], z - OA[1]); return y > .8 && d > 48 ? [y, .7 + .6 * r()] : null; }, OA)) S.dans([x, y, z], [S.j(.2), 1, S.j(.2)], s, () => palme(S, r, 78 + 26 * r()));
      for (const [x, y, z] of semer(r, 380, 100, (x, z) => { const y = sol(x, z); return y > .2 && y < 6 ? [y, 1] : null; }, OA)) S.dans([x, y, z], [S.j(.5), 1, S.j(.5)], 1, () => { for (let i = 0; i < 3; i++) S.petale(r() * TAU, .1, .5, 6 + 5 * r(), .7, { type: 0, creux: 1, onde: 0 }); });
      const T = [70 + S.j(20), 95 + S.j(14)]; for (const [a, b, s] of [[0, 0, 1], [34, -20, .8], [-26, 26, .75]]) { const x = T[0] + a, z = T[1] + b, y = sol(x, z); S.tube([x, y - 1, z], null, [x, y + 17 * s, z], 17 * s, .8, [1, 1, 1], { type: 4 }); } const f = [T[0] - 14, T[1] - 22]; S.grain([f[0], sol(...f), f[1]], [f[0], sol(...f) + 3, f[1]], 1.8, 1, [1, .5, .2], { type: 9 });
      m['vie' + graine] ||= atelier.modele(S, [6, 2], [5, 9]); if (!m.chameau) { m.chameau = atelier.solide(CHAIR.peau(chameau(), 1.7), 20); const H = sculpteur(r); H.tube([0, 0, 0], null, [0, 15, 0], 4.4, 2.2, [.10, .22, .50]); H.grain([0, 17, 0], [0, 18, 0], 2.7, 2.6, [.12, .28, .62]); H.tube([2, 11, 1], null, [6, 6, 1], .8, .6, [.10, .22, .50]); m.homme = atelier.modele(H, [2, 1], [4, 7]); }
      return [{ m: m['vie' + graine] }];
    },
    vivre(t, u, { m, sol }) {
      const L = [], R = 258, B = { os: [16, -21, 54, 28], cou: [34, 52, 40] }, C = [OA[0] + 20, OA[1]]; for (let i = 0; i < 11; i++) { const chef = i === 0 || i === 6, av = t * 5 + 300 - i * 34, a = av / R, x = C[0] + Math.cos(a) * R, z = C[1] - Math.sin(a) * R, q = tour([0, 1, 0], a + Math.PI / 2); if (chef) L.push({ m: m.homme, o: [x, sol(x, z) + .5 * Math.abs(Math.sin(t * 3)), z], q, s: .72 }); else { const s = i === 9 ? .22 : .32, y = sol(x, z); L.push({ m: m.chameau, o: [x, y - .4, z], q, s, nage: av / (54 * s * 1.7) * TAU + i, ouvre: .75, u: { uOs: B.os, uCou: [...B.cou, .05 * Math.sin(t + i)] } }); if (i % 3 === 1) L.push({ m: m.homme, o: [x, y + 24, z], q, s: .5 }); } } return L;
    },
    reglages: (t, u) => { const a = u.uClic[2], k = a < 10 ? doux(0, 2, a) * doux(10, 5, a) : 0; return { uTempete: k, uVoile: .00027 + .0011 * k }; },
    eau: { y: 0, maille: { fin: 90, n: 24, m: 2, loin: 96, centre: OA }, ride: .22, trouble: .3, peu: [.10, .26, .24], fond: [.02, .10, .12] },
    grains: [{ n: 420, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float s = uClicAge < 10. ? smoothstep(0., 2., uClicAge)*smoothstep(10., 5., uClicAge) : 0., k = fract(uT*(.05 + .05*h1(i)) + h1(i + 1.)); vec3 p = vec3((k - .5)*1300., 14. + 90.*h1(i + 2.)*h1(i + 6.) + 60.*s*h1(i + 4.), (h1(i + 3.) - .5)*1000. + 300.*(k - .5)); c = vec4(mix(vec3(.90,.62,.34), uClair, .4)*(1. - .8*uEtoiles), (.05 + .20*s)*sin(3.14*k)); e = vec2(2.2, .6); return vec4(p, 16. + 40.*h1(i + 5.)); }` }],
  });
}

// ---------- La baie d'Ha Long ----------
{
  const r0 = Moteur.hasard(41), ILES = []; for (let i = 0; i < 900 && ILES.length < 150; i++) { const a = r0() * TAU, d = 130 + 2900 * r0() ** 1.7, x = Math.cos(a) * d, z = Math.sin(a) * d, R = 26 + 46 * r0() + d * .012; if (ILES.every(o => Math.hypot(o.x - x, o.z - z) > (o.R + R) * (r0() < .3 ? .72 : 1.25)) && !(Math.abs(z * .9 + x * .35) < 88 && d < 760)) ILES.push({ x, z, R, h: (70 + 130 * r0()) * (.6 + R / 90), p: 3 + 4 * r0() }); }
  const cases = new Map(); for (const o of ILES) for (let i = Math.floor((o.x - o.R * 1.6) / 100); i <= (o.x + o.R * 1.6) / 100; i++) for (let k = Math.floor((o.z - o.R * 1.6) / 100); k <= (o.z + o.R * 1.6) / 100; k++) { const c = i + ',' + k; cases.has(c) ? cases.get(c).push(o) : cases.set(c, [o]); }
  const sol = (x, z) => { let y = -30; const w = (fbm(x * .022, z * .022, 4) - .47) * 1.5; for (const o of cases.get(Math.floor(x / 100) + ',' + Math.floor(z / 100)) || []) { const d = Math.hypot(x - o.x, z - o.z) / o.R + w * .55; if (d < 1.12) y = Math.max(y, -30 + (30 + o.h * (1 + .5 * w)) * Math.pow(1 - borne(d / 1.12) ** o.p, .8) + 14 * cretes(x * .03, z * .03, 3) * doux(1.1, .8, d)); } return y; };
  paysage({
    id: 'halong', nom: 'Ha Long Bay', envie: 'I want Ha Long Bay', autre: 'Another morning mist', teinte: '#7fe6cf', maitresse: true, astuce: 'Drag to glide between the islands, click to light the floating lanterns.', repos: 12,
    sol, ordre: ['aube', 'jour', 'soir', 'nuit'], vue: { D: 560, vise: [0, 40, 0], tang: .19, lacet: -1.02, bas: 44, pres: 22 }, champ: 1.95, voile: .00042, bas: 0, ombre: { rayon: 850, centre: [0, 30, 0] }, maille: { fin: 1100, n: 150, m: 30, loin: 4200 },
    lumieres: { aube: { az: 2.6, el: .20, brume: [.80, .72, .72] }, jour: { az: 1.0, el: .62 }, soir: { az: -2.6, el: .15 }, nuit: { az: 2.5, el: .36 } },
    matiere: `
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){
  float pente = 1. - n.y, g = bruit(p.xz*.22), z = proche(p, 600.), st = bruit(vec3(p.x*.13, p.y*.018, p.z*.13)), f = fbm(p*.045); vec3 r = grenu(p*vec3(.13,.05,.13)) + .7*grenu(p*.33)*z;
  vec3 roche = mix(vec3(.30,.29,.27), vec3(.66,.62,.55), st*.8 + .3*g - .1); roche = mix(roche, vec3(.60,.42,.26), .5*smoothstep(.55, .8, bruit(p*.035 + 4.))); roche *= .55 + .5*smoothstep(.25, .55, st);
  vec3 vert = mix(vec3(.04,.085,.035), vec3(.17,.24,.08), bruit(p*.45))*(.7 + .6*g); float v = smoothstep(.40, .56, f + .62*(n.y - .45) + .10*(g - .5)); vec3 c = mix(roche, vert, v); n = normalize(n + r*mix(1.1, 1.3, v));
  float e = smoothstep(9., 5., p.y); c = mix(c, vec3(.12,.11,.09), e*.85); c = mix(c, vec3(.62,.58,.48), smoothstep(.8, .2, abs(p.y - 9.5))*.35); m.c = c; m.lustre = .25*e;
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (k < 1.5) { m.c = vC*(.5 + .9*bruit(W*.5))*(.5 + .6*smoothstep(-.5, .7, n.y)); n = normalize(n + grenu(W*.45)*1.6); m.trans = .2; }
  else if (k > 14.5 && k < 15.5) { float l = smoothstep(.40, .5, abs(fract(q.y*7.) - .5)); m.c = mix(vec3(.62,.20,.08), vec3(.80,.34,.13), q.y)*(1. - .55*l); m.trans = .9; m.feu = vec3(.45,.13,.03)*uEtoiles*(.4 + .6*(1. - q.y)); }
  else if (k > 8.5 && k < 9.5) { m.c = vC; m.feu = vec3(1.3,.55,.18)*uEtoiles; }
  else m.c = vC*(.7 + .5*bruit(W*.5));
}`,
    peupler({ atelier, r, sol, m, graine }) {
      if (!m.jonque) {
        const S = sculpteur(r); for (const [x, y, z, s] of semer(r, 2600, 1000, (x, z) => { const y = sol(x, z), p = Math.abs(sol(x + 4, z) - y) + Math.abs(sol(x, z + 4) - y); return y > 14 && p < 7 ? [y, .6 + .7 * r()] : null; })) S.dans([x, y, z], [0, 1, 0], s, () => houppe(S, 5.4, [[.075, .14, .05], [.12, .20, .07], [.17, .23, .08]][Math.floor(r() * 3)], 1)); m.verdure = atelier.modele(S, [2, 1], [4, 6]);
        const V = []; for (const [x, w, h, b] of [[-15, 19, 34, 9], [3, 24, 44, 9], [20, 15, 28, 11]]) { const T = terrain(0, 1, 0, 1, 8, 14); for (let i = 0; i < T.P.length; i += 8) { const u = T.P[i], v = T.P[i + 2], W = w * (.72 + .28 * Math.sin(Math.PI * Math.min(v * .85 + .1, 1))) * (1 - .55 * Math.max(0, v - .72) / .28), arr = (u - .28) * W; T.P.splice(i, 8, x - arr + 3 * v, b + h * v + 5 * (1 - u) * -.4 * (v - .5), 3.4 * Math.sin(Math.PI * u) + 2 * u, .15 * Math.cos(Math.PI * u), 0, 1, u, v); } V.push(T); } m.voiles = atelier.solide(assembler(V), 15);
        const B = sculpteur(r), b = [.27, .15, .08]; B.tube([-32, 8, 0], [0, -1.5, 0], [34, 8, 0], 6.2, 2.6, b); B.tube([-31, 9, 0], null, [-16, 8, 0], 5, 5, [.45, .27, .13]); B.tube([-34, 14, 0], null, [-14, 13, 0], 5.6, 5.6, [.55, .16, .09]); for (const [x, h] of [[-15, 44], [3, 56], [20, 40]]) B.tube([x, 4, 0], null, [x + 2, h, 0], .7, .35, [.36, .22, .12]); for (const [x, y] of [[-34, 11], [-12, 11], [32, 11]]) B.grain([x, y, 0], [x, y + 1.6, 0], 1.3, 1.3, [1, .5, .2], { type: 9 }); m.jonque = atelier.modele(B, [2, 1], [8, 8]);
        const K = sculpteur(r); K.tube([-9, 1, 0], [0, -.4, 0], [9, 1, 0], 1.5, .8, [.24, .15, .09]); K.tube([-1, 0, 0], null, [-1, 5, 0], 1.3, 1, [.20, .22, .30]); K.tube([-1, 5.6, 0], null, [-1, 7.4, 0], 2.6, .1, [.80, .68, .42]); m.barque = atelier.modele(K, [2, 1], [5, 7]);
      }
      return [{ m: m.verdure }];
    },
    vivre: (t, u, { m }) => [...[[0, 0, 0, 1.45, 3.4], [150, -70, 1.4, 1.1, 2.6], [-250, 85, 2.8, 1, 2.2]].flatMap(([x, z, f, s, v], i) => { const d = ((t * v + i * 90 + 200) % 420) - 210, X = x + d * .93, Z = z - d * .36, q = RELIEF.qx(tour([0, 1, 0], i ? .36 : -.55), tour([0, 0, 1], .015 * Math.sin(t * .8 + f))), o = [i ? X : 26 * Math.sin((t - 9) * .03), -.6 + .5 * Math.sin(t * .8 + f), i ? Z : 16 * Math.sin((t - 9) * .03)]; return [m.jonque, m.voiles].map(k => ({ m: k, o, q, s })); }), ...[[64, 60, .8], [84, 74, 2.1], [-70, 44, 4]].map(([x, z, a], i) => ({ m: m.barque, o: [x + 5 * Math.sin(t * .1 + i), .5 + .2 * Math.sin(t + i), z], q: tour([0, 1, 0], a + .1 * Math.sin(t * .2 + i)), s: .9 }))],
    eau: { y: 0, ride: .26, trouble: .06, peu: [.10, .40, .34], fond: [.03, .21, .20] },
    nuees: [{ y: 34, bosse: 14, dense: { aube: .45, jour: .57, soir: .50, nuit: .48 }, loin: 3800, grain: .0036 }],
    grains: [{ n: 90, lumiere: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float v = uClicAge < 14. ? smoothstep(0., 1.5, uClicAge - h1(i)*2.)*smoothstep(14., 10., uClicAge) : 0., a = h1(i + 1.)*6.283, R = 34. + 250.*sqrt(h1(i + 2.)); c = vec4(vec3(1.,.55,.20), max(v, uEtoiles*step(h1(i + 5.), .3))*(.8 + .2*sin(uT*3. + i))); return vec4(cos(a)*R, 2.4 + .6*sin(uT*.9 + i) + v*smoothstep(3., 13., uClicAge)*90.*h1(i + 4.), sin(a)*R, 3.2); }` },
      { n: 12, net: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float s = uT*9. + 340.; vec3 p = vec3(mod(s, 900.) - 450. - 9.*abs(i - 6.), 118. + 3.*sin(uT + i), 40. + 9.*(i - 6.)); c = vec4(mix(uSombre*.4, vec3(.9), .55), 1.); e = vec2(1., .16 + .3*abs(sin(uT*2.6 + i*.5))); return vec4(p, 2.2); }` }],
  });
}

// ---------- Les chutes d'Iguazu ----------
{
  const HAUT = 128, F = -230;                                                                                // le bord de la gorge, en fer à cheval
  const bord = z => z < F ? -1 : 112 * Math.sqrt(borne((z - F) / 120)) + Math.max(0, z - F - 120) * .20 + 17 * (fbm(z * .021, 3, 3) - .5) * doux(F, F + 60, z);
  const dist = (x, z) => { const b = bord(z), e = 4, p = z > F ? (bord(z + e) - bord(Math.max(F, z - e))) / (2 * e) : 0; return z < F ? Math.hypot(x, z - F) : (Math.abs(x) - b) / Math.hypot(1, Math.min(p, 6)); };      // positif : sur le plateau
  const flots = (x, z) => fbm(x * .010 + 7, z * .010, 3), eauHaut = (x, z) => { const d = dist(x, z); return d > -6 && z < 420 && d < 760 ? doux(.36, .44, flots(x, z) + .16 * doux(140, 0, d) - .30 * doux(330, 560, d) - .20 * doux(200, 420, z)) : 0; };
  const sol = (x, z) => { const d = dist(x, z) + (fbm(x * .05, z * .05, 3) - .5) * 9, e = eauHaut(x, z), t = .46 * doux(-34, -25, d) + .54 * doux(-7, 1, d); return -16 + (HAUT + 16) * t + (1 - e) * 10 * doux(6, 40, d) * fbm(x * .02, z * .02, 3) + 5 * (fbm(x * .06, z * .06, 3) - .5) * (t < .98 ? 2 : 1 - e) + doux(1200, 3600, Math.hypot(x, z)) * 60 * fbm(x * .0012, z * .0012, 3); };
  // Le rideau d'eau épouse le bord : une bande verticale qui tombe en deux marches.
  const rideau = () => { const L = []; for (let z = 420; z > F + 1; z -= 5) L.push([-bord(z), z]); for (let i = 0; i <= 8; i++) L.push([0, F]); for (let z = F + 5; z <= 420; z += 5) L.push([bord(z), z]); const N = []; for (let i = 0; i < L.length; i++) { const a = L[i], b = N[N.length - 1]; if (!b || Math.hypot(a[0] - b[0], a[1] - b[1]) > 3) N.push(a); } let C = [N[0]]; for (let i = 1; i < N.length; i++) { const a = N[i - 1], b = N[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5); for (let k = 1; k <= n; k++) C.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } const m = 16, P = [], I = []; let s = 0; C.forEach(([x, z], i) => { const a = C[Math.max(0, i - 2)], b = C[Math.min(C.length - 1, i + 2)], t = unite([b[0] - a[0], 0, b[1] - a[1]]), n = [-t[2], 0, t[0]]; if (n[0] * -x + n[2] * (60 - z) < 0) { n[0] *= -1; n[2] *= -1; } if (i) s += Math.hypot(x - C[i - 1][0], z - C[i - 1][1]); const e = eauHaut(x - n[0] * 9, z - n[2] * 9); for (let k = 0; k <= m; k++) { const v = k / m, h = v < .5 ? 1 - v * 1.08 : .46 - (v - .5) * .92, o = v < .5 ? 3 + 9 * Math.sqrt(v * 2) : 32 + 8 * Math.sqrt((v - .5) * 2), j = v === .5 ? 17 : o * (v > .5 ? .62 : 1); P.push(x + n[0] * j, HAUT * h + 1.5, z + n[2] * j, n[0], .25, n[2], s, v + 2 * Math.round(e * 60)); } }); for (let i = 0; i < C.length - 1; i++) for (let k = 0; k < m; k++) { const q = i * (m + 1) + k; I.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); } return { P, I }; };
  paysage({
    id: 'iguazu', nom: 'Iguazu Falls', envie: 'I want Iguazu Falls', autre: 'Another rainy season', teinte: '#9fe8d0', maitresse: true, astuce: 'Drag to circle the horseshoe of water, click to send a surge down the falls.', repos: 8,
    sol, ordre: ['jour', 'aube', 'soir', 'nuit'], vue: { D: 560, vise: [0, 66, -40], tang: .30, lacet: .22, bas: 40, pres: 24 }, champ: 1.95, voile: .00034, bas: 40, ombre: { rayon: 800, centre: [0, 60, 0] }, maille: { fin: 760, n: 150, m: 34, loin: 4200 },
    masque: (x, z, y) => y > HAUT - 14 ? eauHaut(x, z) : 0,
    lumieres: { jour: { az: .9, el: .66 }, aube: { az: 1.7, el: .24 }, soir: { az: -1.5, el: .20 }, nuit: { az: 2.6, el: .5 } },
    matiere: `
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){
  float pente = 1. - n.y, g = bruit(p.xz*.20), f = fbm(p.xz*.03); vec3 r = grenu(p*vec3(.12,.05,.12)) + .7*grenu(p*.33); float st = bruit(vec3(p.x*.10, p.y*.03, p.z*.10));
  vec3 roche = mix(vec3(.085,.07,.06), vec3(.30,.22,.16), .3*g + .6*st)*(.8 + .3*bruit(vec2(p.y*.3, 1.))), mousse = mix(vec3(.05,.10,.03), vec3(.18,.26,.08), g), c = mix(roche, mousse, smoothstep(.42, .60, f + .35*n.y)); n = normalize(n + r);
  vec3 bois = mix(vec3(.022,.05,.022), vec3(.12,.19,.06), bruit(p.xz*.16)*.8 + .4*(f - .3)); c = mix(c, bois, smoothstep(118., 132., p.y)*smoothstep(.3, .1, pente));
  float e = smoothstep(.35, .75, q.y); if (e > .01) { float s = bruit(vec2(p.x*.07, p.z*.07) + uT*.22) + .5*bruit(p.xz*.24 - uT*.5); c = mix(c, mix(vec3(.17,.20,.13), vec3(.72,.76,.74), smoothstep(1.02, 1.42, s)), e); n = normalize(mix(n, vec3(0.,1.,0.) + .18*grenu(vec3(p.xz*.16, uT*.7)), e)); m.lustre = .7*e; m.feu = uHor*.16*e; }
  m.c = c;
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (k < .5) { m.c = mix(vec3(.07,.13,.04), vec3(.24,.34,.10), g); m.trans = .8; }
  else if (k < 1.5) { m.c = vC*(.5 + .8*bruit(W*.45) + .3*bruit(W*1.1))*(.45 + .65*smoothstep(-.5, .7, n.y)); n = normalize(n + grenu(W*.36)*1.7); m.trans = .25; }
  else if (k > 14.5 && k < 15.5) { float eau = floor(q.y*.5 + .001)/60., v = q.y - 2.*floor(q.y*.5 + .001), t = uT*1.5 + sqrt(v)*0.; eau = clamp(eau + (uClicAge < 8. ? .7*smoothstep(0., 1.5, uClicAge)*smoothstep(8., 5., uClicAge) : 0.), 0., 1.);
    float h = W.y*.05, s = bruit(vec2(q.x*.34, h*1.6 + t)) + .5*bruit(vec2(q.x*.9, h*3.6 + t*1.7)) + .35*bruit(vec2(q.x*2.2, h*8. + t*2.6)), tr = bruit(vec2(q.x*.11, 4. + h*.12)) + .30*(bruit(vec2(q.x*.9, h*.8 + t*.6)) - .5); if (tr > .16 + eau*.66) discard; m.c = mix(vec3(.30,.40,.41), vec3(.82), smoothstep(.45, 1.15, s)); m.trans = .6; m.feu = uCiel*.20*smoothstep(.6, 1.3, s); n = normalize(n + vec3(0.,.25,0.) + .35*(s - .8)*vec3(1.,0.,1.)); }
  else m.c = vC*(.7 + .5*bruit(W*.6));
}`,
    peupler({ atelier, r, sol, m, graine }) {
      m.rideau ||= atelier.solide(rideau(), 15); const S = sculpteur(r), COUL = () => [[.10, .185, .06], [.075, .15, .05], [.15, .23, .08], [.19, .25, .08]][Math.floor(r() * 4)], pas = 17;
      for (let x = -800; x <= 800; x += pas) for (let z = -800; z <= 800; z += pas) { const X = x + (r() - .5) * pas, Z = z + (r() - .5) * pas, h = Math.hypot(X, Z); if (h > 830) continue; const y = sol(X, Z); if (y < HAUT - 6 || eauHaut(X, Z) > .1 || dist(X, Z) < 7) continue; S.dans([X, y + 7 + 6 * r(), Z], [0, 1, 0], 1, () => houppe(S, 7 + 5 * r(), COUL(), h < 480 ? 2 : 0)); }
      for (const [x, y, z] of semer(r, 80, 520, (x, z) => { const y = sol(x, z); return y > HAUT - 4 && eauHaut(x, z) < .1 && dist(x, z) > 6 ? [y, 1] : null; })) S.dans([x, y, z], [S.j(.2), 1, S.j(.2)], 1, () => palme(S, r, 24 + 9 * r()));
      for (const [x, y, z, s] of semer(r, 260, 420, (x, z) => { const y = sol(x, z); return y > 44 && y < 72 ? [y, .4 + .4 * r()] : null; })) S.dans([x, y + 1, z], [0, 1, 0], s, () => houppe(S, 8, COUL(), 1));
      m['foret' + graine] ||= atelier.modele(S, [5, 2], [4, 6]); return [{ m: m['foret' + graine] }, { m: m.rideau, muet: true }];
    },
    eau: { y: 0, ride: .55, trouble: .12, peu: [.24, .30, .22], fond: [.07, .13, .10], plus: 'void enPlus(inout vec3 c, inout vec3 n, vec3 p, vec2 q){ float s = bruit(vec2(p.x*.06, p.z*.04 - uT*.5)) + .6*bruit(vec2(p.x*.17, p.z*.12 - uT*1.1)), e = smoothstep(16., 5., q.x)*.7 + .35*smoothstep(300., -200., p.z); c = mix(c, uClair*.92, smoothstep(1.05 - e, 1.35 - e*.6, s)*.8); }' },
    grains: [{ n: 460, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float cr = uClicAge < 8. ? smoothstep(1., 2.5, uClicAge)*smoothstep(8., 5., uClicAge) : 0., k = fract(uT*(.05 + .05*h1(i)) + h1(i + 1.)), u = h1(i + 2.)*2. - 1., t = u*u; vec3 p = vec3(sign(u)*(30. + 62.*sqrt(min(t*2., 1.)) + 60.*t), 4., -188. + 420.*t); p.y += (60. + 110.*h1(i + 3.))*k*(1.1 - .7*t)*(1. + .5*cr); p.x *= 1. - .35*k; p.z += 26.*k; c = vec4(mix(uSombre, uClair, .75), (.13 + .10*cr)*sin(3.14*k)*(1. - .5*t)); return vec4(p, 16. + 44.*k); }` },
      { n: 700, lumiere: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float b = mod(i, 7.), k = floor(i/7.)/99., a = 3.14159*(.08 + .84*k), R = 118. + b*2.6; vec3 A = vec3(uOeil.x, 0., uOeil.z); vec3 v = normalize(vec3(20., 0., -60.) - A), s = vec3(-v.z, 0., v.x); vec3 p = vec3(20., 14., -60.) + s*cos(a)*R + vec3(0., sin(a)*R*.86, 0.); float h = (6. - b)/6.; vec3 t = clamp(abs(fract(vec3(h*.78) + vec3(0., .667, .333))*6. - 3.) - 1., 0., 1.); c = vec4(t, (1. - uEtoiles)*.10*sin(a)*step(.25, uAstre.y)); return vec4(p, 5.2); }` },
      { n: 34, net: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float a = uT*(.5 + .3*h1(i)) + i*2.4, R = 40. + 70.*h1(i + 2.); c = vec4(uSombre*.18, 1.); e = vec2(1., .2 + .3*abs(sin(uT*7. + i))); return vec4(cos(a)*R, 90. + 60.*h1(i + 3.) + 14.*sin(a*2.), -90. + sin(a)*R, 1.7); }` }],
  });
}
}
