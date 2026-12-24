// Les montagnes : leur forme vient de vraies mesures d'altitude, tout le reste est peint par le code.
{
const { paysage, vrai, fbm, bruit, cretes, borne, doux, semer } = PAYSAGE, { sculpteur, tour, tournage, assembler, poser, terrain, unite } = RELIEF, TAU = 6.28319;
const sapin = (S, h = 9, c = [.075, .125, .085]) => { const g = S.r(); S.tube([0, h * .14, 0], [0, h * .3, 0], [0, h * .62, 0], h * .24, h * .06, c, { type: 1, g }); S.tube([0, h * .42, 0], [0, h * .6, 0], [0, h, 0], h * .17, .01, c, { type: 1, g }); };

// ---------- Le mont Blanc, vu de la vallée de Chamonix ----------
{
  const E = .105, H = .128, alt = vrai('montblanc', E), sol = (x, z) => { const a = alt(x, z), p = doux(2000, 3000, a); return (a - 1000) * H + (cretes(x * .021, z * .021, 4) - .42) * 26 * p + (fbm(x * .05, z * .05, 3) - .45) * 6; };
  paysage({
    id: 'montblanc', nom: 'Mont Blanc', envie: 'I want Mont Blanc', autre: 'Another dusting of snow', teinte: '#a9d4ff', maitresse: true, astuce: 'Drag to fly all the way around the summit, click to set off an avalanche.', repos: 9,
    sol, ordre: ['aube', 'jour', 'soir', 'nuit'], vue: { D: 1500, vise: [-60, 235, 60], tang: .20, lacet: Math.PI + .25, bas: 70 }, voile: .00020, bas: 20,
    lumieres: { aube: { az: 1.25, el: .24 }, jour: { az: .95, el: .62 }, soir: { az: -1.35, el: .17 }, nuit: { az: -.9 } },
    matiere: `
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){
  float alt = p.y/${H} + 1000., pente = 1. - n.y, f = fbm(p.xz*.012), g = bruit(p.xz*.16), z = proche(p, 900.); vec3 r = grenu(p*vec3(.10,.05,.10)) + .6*grenu(p*.27)*z;
  // Granite, éboulis, prairies, forêts
  float st = bruit(vec3(p.x*.03, p.y*.12, p.z*.03)); vec3 roche = mix(vec3(.23,.205,.20), vec3(.47,.41,.37), .25 + .75*st)*(.72 + .5*g); roche = mix(roche, vec3(.42,.30,.22), .4*smoothstep(.52, .75, f));
  vec3 herbe = mix(vec3(.15,.20,.09), vec3(.30,.30,.15), f*.8 + .4*g)*(.75 + .4*g), bois = mix(vec3(.030,.060,.045), vec3(.075,.115,.065), bruit(p.xz*.5))*(.7 + .6*bruit(p.xz*.9));
  float limite = 2050. + 240.*(f - .5) + 160.*(g - .5); vec3 c = mix(herbe, bois, smoothstep(.34, .52, bruit(p.xz*.028 + 4.) + pente*1.1 - .12)*smoothstep(1040., 1110., alt)*smoothstep(limite, limite - 120., alt)); c = mix(c, roche, max(smoothstep(.42, .56, pente + .1*g), smoothstep(limite + 60., limite + 520., alt)));
  n = normalize(n + r*mix(.35, 1.0, smoothstep(.12, .4, pente))*mix(.35, 1., smoothstep(1900., 2600., alt)));
  // Neige et glaciers : la neige tient sur ce qui n'est pas trop raide, les glaciers descendent plus bas
  float niv = 2650. + 520.*(f - .5) - 260.*uNeige, tient = smoothstep(.44, .27, pente - .10*smoothstep(3300., 4300., alt) + .24*(st - .5) + .10*(g - .5)), neige = smoothstep(niv - 160., niv + 260., alt)*tient;
  float glace = smoothstep(.17, .07, pente)*smoothstep(1750., 2250., alt)*smoothstep(1.02, .86, q.x); neige = max(neige, glace*.92); vec3 bl = mix(vec3(.62,.70,.82), vec3(.80,.83,.88), .3 + .7*f); float cr = abs(sin(p.x*.30 + 3.*bruit(p.xz*.06) + p.z*.12)); bl = mix(bl, vec3(.42,.66,.80), glace*smoothstep(.28, .05, cr)*.65*z);
  c = mix(c, bl, neige); n = normalize(mix(n, normalize(n + vec3(0.,.9,0.) + .25*r), neige*.55)); m.lustre = neige*.16; m.trans = neige*.1;
  float av = uClicAge < 9. ? smoothstep(1., .0, abs(length(p.xz - vec2(-190., 60.)) - uClicAge*70.)/50.) : 0.; m.feu = neige*vec3(.10,.12,.15)*av;
  m.c = c;
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (k < 1.5) { m.c = vC*(.6 + .8*g)*(.8 + .4*bruit(W*.8)); m.c = mix(m.c, vec3(.9), smoothstep(.55, .95, n.y)*smoothstep(190., 330., W.y + 90.*uNeige)); }
  else if (k < 2.5) { m.c = vC*(.8 + .3*g); m.feu = vec3(1.,.62,.28)*uEtoiles*step(abs(n.y), .4)*step(.45, g)*.9; }
  else m.c = vC;
}`,
    peupler({ atelier, r, sol, m }) {
      const S = sculpteur(r); for (const [x, y, z, s] of semer(r, 5200, 1050, (x, z) => { const y = sol(x, z), p = Math.abs(sol(x + 5, z) - y) + Math.abs(sol(x, z + 5) - y); return y > 6 && y < 128 + 20 * r() && p < 7 && (p > 1 || y < 60 && bruit(x * .03, z * .03) > .5) ? [y - .6, 1.1 + 1.1 * r()] : null; })) S.dans([x, y, z], [0, 1, 0], s, () => sapin(S));
      m.foret ||= atelier.modele(S, [2, 1], [1, 5]); return [{ m: m.foret, muet: true }];
    },
    nuees: [{ y: 105, bosse: 40, dense: { aube: .44, jour: .52, soir: .46, nuit: .44 }, loin: 5200, grain: .0026 }],
    grains: [{ n: 260, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float k = fract(uT*.10 + h1(i)), a = h1(i + 5.) - .5; vec3 p = vec3(-122., 488., 142.) + vec3(210.*k, 34.*k*k + 26.*a*k + 5.*sin(uT + i), 60.*k + 70.*a*k); c = vec4(uClair, .20*sin(3.14*k)); return vec4(p, 7. + 26.*k); }` },
      { n: 420, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float s = h1(i), k = clamp(uClicAge/(5. + 3.*s) - .12*s, 0., 1.), a = h1(i + 9.) - .5; vec3 A = vec3(-190., 372., 40.), B = vec3(-300., 60., -330.); vec3 p = mix(A, B, k*(1.6 - .6*k)) + vec3(a*(40. + 190.*k), 16.*h1(i + 3.)*(1. + 3.*k), (h1(i + 2.) - .5)*70.*k); c = vec4(mix(uSombre, uClair, .6 + .4*h1(i + 4.)), uClicAge > 12. || k <= 0. ? 0. : .42*smoothstep(1., .55, k)); return vec4(p, 6. + 34.*k*(.4 + h1(i + 7.))); }` }],
  });
}

// ---------- Le Kilimandjaro, vu des plaines d'Amboseli ----------
{
  const E = .0478, H = .094, alt = vrai('kilimandjaro', E), sol = (x, z) => { const a = alt(x, z), r = Math.hypot(x, z); return (a - 1080) * H * doux(2700, 1300, r) + (a - 1080) * .05 * (1 - doux(2700, 1300, r)) + (fbm(x * .02, z * .02, 4) - .45) * 22 * doux(1700, 3200, a) + (fbm(x * .006, z * .006, 3) - .5) * 10; };
  const { BETES, MARCHE } = CHAIR;
  const acacia = (S, r) => { const h = 34 + 10 * r(), R = 24 + 8 * r(), j = a => (r() * 2 - 1) * a, o = { type: 3 }; S.tube([0, -3, 0], [j(3), h * .3, j(3)], [j(4), h * .55, j(4)], 2.4, 1.6, [.20, .13, .09], o); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + j(.4), q = R * (.5 + .4 * r()); S.tube([0, h * .5, 0], [Math.cos(a) * q * .3, h * .78, Math.sin(a) * q * .3], [Math.cos(a) * q, h * .97 + j(1.5), Math.sin(a) * q], 1.2, .35, [.20, .13, .09], o); } for (let i = 0; i < 230; i++) { const a = r() * TAU, q = R * Math.sqrt(r()); S.dans([Math.cos(a) * q, h + 2.6 - q * q * .003 + j(1.6), Math.sin(a) * q], [j(.8), 1, j(.8)], 1, () => S.petale(r() * TAU, .5 + r() * .8, .4, 3.8 + 2 * r(), 1.9, { type: 0, creux: .3, onde: .2, forme: .8 })); } };
  const TROUPE = [...[[0, 1], [50, .84], [82, .46], [122, .92], [168, .72], [194, .38]].map(([d, s]) => ['elephant', d, s * .27, 1140]), ...[[60, 1], [104, .9], [-66, .96]].map(([d, s]) => ['girafe', d, s * .36, 1000]), ...Array.from({ length: 9 }, (_, i) => ['zebre', 236 + i * 21, .28, 1160 + (i % 3) * 20])];
  paysage({
    id: 'kilimandjaro', nom: 'Kilimanjaro', envie: 'I want Kilimanjaro', autre: 'Another savanna', teinte: '#ffb36b', maitresse: true, astuce: 'Drag to circle the volcano, click to hurry the herds along.',
    sol, plie: MARCHE, ordre: ['aube', 'soir', 'jour', 'nuit'], vue: { D: 1420, vise: [0, 300, 0], tang: -.165, mini: -.19, lacet: Math.PI - .12, bas: 26, pres: 40, tourne: .005 }, champ: 2.35, voile: .00019, bas: 60, ombre: { rayon: 1500, centre: [0, 120, 0] },
    lumieres: { aube: { az: 1.05, el: .20, nuages: .42 }, soir: { az: -1.2, el: .14 }, jour: { az: .8, el: .8 }, nuit: { az: -.7, el: .6 } },
    maille: { fin: 1500, n: 124, m: 26, loin: 5000 },
    matiere: `
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){
  float r0 = length(p.xz), alt = 1080. + p.y/${H}, pente = 1. - n.y, f = fbm(p.xz*.010), g = bruit(p.xz*.13), z = proche(p, 700.); alt += 420.*(f - .5) + 200.*(g - .5); vec3 r = grenu(p*.09) + .6*grenu(p*.3)*z;
  // Du bas vers le haut : la plaine dorée, la forêt de nuages, la lande, le désert de pierre, les glaces.
  vec3 plaine = mix(vec3(.42,.29,.12), vec3(.62,.47,.22), f)*(.72 + .5*bruit(p.xz*.4)); plaine = mix(plaine, vec3(.21,.23,.09), smoothstep(.50, .66, bruit(p.xz*.02 + 3.))*.75); plaine = mix(plaine, vec3(.55,.30,.16), smoothstep(.66, .74, bruit(p.xz*.011 + 8.))*.6);
  vec3 bois = mix(vec3(.03,.065,.035), vec3(.09,.14,.06), bruit(p.xz*.32))*(.7 + .6*g), lande = mix(vec3(.24,.23,.12), vec3(.36,.28,.17), f), pierre = mix(vec3(.24,.19,.17), vec3(.44,.35,.30), .4*g + .6*bruit(vec3(p.x*.03, p.y*.10, p.z*.03)));
  vec3 c = mix(plaine, bois, smoothstep(1650., 2000., alt)); c = mix(c, lande, smoothstep(2750., 3150., alt)); c = mix(c, pierre, max(smoothstep(3700., 4300., alt), smoothstep(.30, .45, pente)*smoothstep(2600., 3000., alt)));
  n = normalize(n + r*mix(.35, .8, smoothstep(3000., 4200., alt)));
  float a = atan(p.z, p.x), coul = fbm(vec2(a*9., p.y*.010)), neige = smoothstep(5020., 5320., alt + 900.*(coul - .5) + 300.*uNeige)*smoothstep(.55, .35, pente + .2*(g - .5)); c = mix(c, mix(vec3(.66,.75,.86), vec3(.86,.89,.94), g), neige); n = normalize(mix(n, vec3(0.,1.,0.), neige*.25)); m.lustre = neige*.2; m.c = c;
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (k < .5) { if (abs(q.y) > .85) discard; m.c = mix(vec3(.10,.14,.05), vec3(.26,.30,.10), g)*1.1; m.trans = .7; n = normalize(mix(n, vec3(0.,1.,0.), .55)); }
  else if (k < 1.5) { m.c = mix(vec3(.30,.21,.09), vec3(.80,.62,.30), q.x)*(.7 + .5*g); m.trans = .9; n = normalize(mix(n, vec3(0.,1.,0.), .7)); }
  else if (k > 19.5 && k < 20.5) { m.c = mix(vec3(.20,.165,.15), vec3(.40,.33,.29), fbm(vC*.05)); if (q.y > .6 && vC.x > 0.) m.c = vec3(.85,.80,.68); n = normalize(n + .3*grenu(vC*.4)); }
  else if (k < 21.5 && k > 20.5) { vec3 e = vC*.13; m.c = mix(vec3(.80,.62,.38), vec3(.46,.22,.09), smoothstep(.40, .52, bruit(e*1.3)*smoothstep(26., 60., vC.y))); }
  else if (k < 22.5 && k > 21.5) { float s = sin(vC.x*1.1 + .8*sin(vC.y*.2) + vC.y*.3*step(vC.y, 30.)*3.); m.c = mix(vec3(.90,.87,.80), vec3(.05), smoothstep(-.1, .1, s)); }
  else m.c = vC*(.7 + .5*bruit(W*.4));
}`,
    peupler({ atelier, r, sol, m, graine }) {
      const S = sculpteur(r); for (const [x, y, z, s] of semer(r, 46, 1330, (x, z, r) => { const d = Math.hypot(x, z), y = sol(x, z); return d > 930 && (d < 1160 || Math.abs(x) > 420) && d < 1230 && y < 90 ? [y, .8 + .6 * r()] : null; })) S.dans([x, y, z], [0, 1, 0], s, () => acacia(S, r));
      for (const [x, y, z, s] of semer(r, 5200, 1380, (x, z, r) => Math.hypot(x, z) > 1080 && bruit(x * .03, z * .03) > .3 ? [sol(x, z), .7 + .7 * r()] : null)) S.dans([x, y - .3, z], [S.j(.4), 1, S.j(.4)], s, () => S.petale(r() * TAU, .05, .6, 7, 1.1, { type: 1, creux: 1, onde: 0, forme: .7 }));
      m['foret' + graine] ||= atelier.modele(S, [3, 1], [3, 5]); if (!m.elephant) for (const n of ['elephant', 'girafe', 'zebre']) { const p = CHAIR.pate(); BETES[n].f(p); m[n] = atelier.solide(CHAIR.peau(p.L, BETES[n].pas * 1.5), BETES[n].type); } this.course = 0; this.avant = 0;
      return [{ m: m['foret' + graine] }];
    },
    vivre(t, u, { m, sol }) {
      const age = u.uClic[2], v = age < 8 ? doux(0, .6, age) * doux(8, 5, age) : 0, dt = t - (this.avant || 0); if (dt > 0 && dt < .2) this.course = (this.course || 0) + dt * v; this.avant = t;
      return TROUPE.map(([n, d, s, R], i) => { const B = BETES[n], av = t * 5.5 + (this.course || 0) * 46, a = Math.PI - .05 - (d + 50 - av) / R, x = Math.sin(a) * R, z = Math.cos(a) * R, dx = Math.cos(a), dz = -Math.sin(a), Rg = tour([0, 1, 0], Math.atan2(-dz, dx)); return { m: m[n], o: [x, sol(x, z) - .5, z], q: Rg, s, nage: av / (B.os[2] * s * 1.7) * TAU + i * 1.7, ouvre: .8 + v * .8, u: { uOs: B.os, uCou: [...B.cou, .06 * Math.sin(t * .6 + i)] } }; });
    },
    nuees: [{ y: 172, bosse: 34, dense: .40, loin: 4600, grain: .0024 }],
    grains: [{ n: 46, net: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float a = 3.3 + uT*.045 + h1(i)*.30, R = 900. + 80.*h1(i + 2.); c = vec4(uSombre*.25, 1.); e = vec2(1., .22 + .30*abs(sin(uT*4. + i*2.))); return vec4(sin(a)*R, 250. + 50.*h1(i + 3.) + 6.*sin(uT + i), cos(a)*R, 2.8); }` },
      { n: 90, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float a = 3.44 + (h1(i) - .75)*.34, R = 1180. + 90.*h1(i + 2.), k = fract(uT*.3 + h1(i + 4.)); c = vec4(mix(uClair, vec3(.80,.55,.32), .6), uClicAge < 8. ? .20*sin(3.14*k)*smoothstep(8., 5., uClicAge) : 0.); return vec4(sin(a)*R, 26. + 26.*k, cos(a)*R, 8. + 22.*k); }` }],
  });
}

// ---------- Le mont Fuji, au bord du lac Kawaguchi ----------
{
  const E = .0579, H = .108, LAC = 831, brut = vrai('fuji', E), alt = (x, z) => Math.hypot(x - 132, z + 828) < 30 ? LAC + 1 : brut(x, z), dansLac = (x, z) => Math.abs(x - 78) < 210 && Math.abs(z + 862) < 130;
  const sol = (x, z) => { const a = alt(x, z), l = dansLac(x, z) ? doux(12, 2, Math.abs(a - LAC)) : 0; const y = (a - LAC) * H, rive = doux(-900, -950, z) * doux(420, 260, Math.abs(x - 40)) * doux(-1700, -1400, z); return (y > 8 ? 8 + (y - 8) * (1 - .82 * rive) : y) - 6 * l + (1 - l) * ((fbm(x * .03, z * .03, 4) - .45) * 7 + 1.5); };
  const cerisier = (S, r) => { const h = 34 + 12 * r(), j = a => (r() * 2 - 1) * a; S.tube([0, -3, 0], [j(4), h * .25, j(4)], [j(3), h * .5, j(3)], 2.8, 1.7, [.16, .09, .08], { type: 3 }); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + j(.4), R = 17 + 10 * r(), b = [Math.cos(a) * R, h * (.72 + .3 * r()), Math.sin(a) * R]; S.tube([0, h * .42, 0], [b[0] * .4, h * .72, b[2] * .4], b, 1.4, .4, [.16, .09, .08], { type: 3 }); for (let k = 0; k < 46; k++) { const p = [b[0] + j(11), b[1] + j(7) + 2, b[2] + j(11)]; S.dans(p, [j(1), .8, j(1)], 1, () => S.petale(r() * TAU, .5 + r(), .5, 4.4 + 2.2 * r(), 3.2, { type: 0, creux: .4, onde: .2, forme: .9 })); } } };
  // La pagode à cinq étages : murs vermillon, toits gris aux coins relevés.
  const pagode = () => { const carre = (y0, y1, a, b, type) => { const s = tournage([[a * 1.414, y0], [b * 1.414, y1]], 4, 1); return poser(s, [0, 0, 0], tour([0, 1, 0], Math.PI / 4)); }, murs = [], toits = []; for (let i = 0; i < 5; i++) { const y = 6 + i * 13, w = 9.6 - i * 1.05; murs.push(carre(y, y + 9, w, w)); murs.push(carre(y + 1.2, y + 2.4, w + 1.8, w + 1.8)); const n = 14, T = terrain(-1, 1, -1, 1, n, n), W = w * 1.5 + 1.5; for (let k = 0; k < T.P.length; k += 8) { const x = T.P[k], z = T.P[k + 2], d = Math.max(Math.abs(x), Math.abs(z)), c = Math.min(Math.abs(x), Math.abs(z)); T.P[k] = x * W; T.P[k + 2] = z * W; T.P[k + 1] = y + 9 + 5.2 * (1 - d) ** 1.35 - .8 * d + 2.2 * (c * d) ** 4; const gl = 5 * (1 - d) ** .35 / W; T.P[k + 3] = (Math.abs(x) >= Math.abs(z) ? Math.sign(x) : 0) * gl; T.P[k + 4] = 1; T.P[k + 5] = (Math.abs(x) < Math.abs(z) ? Math.sign(z) : 0) * gl; } toits.push(T); } toits.push(tournage([[1.2, 72], [.8, 82], [1.8, 84], [.6, 86], [1.5, 88], [.4, 90], [0, 98]], 8, 2)); murs.push(carre(-14, 6, 13, 12)); return [assembler(murs), assembler(toits)]; };
  paysage({
    id: 'fuji', nom: 'Mount Fuji', envie: 'I want Mount Fuji', autre: 'Another spring', teinte: '#ffc0d4', maitresse: true, astuce: 'Drag to walk around the volcano, click to raise a gust of cherry blossom.',
    sol, ordre: ['aube', 'jour', 'soir', 'nuit'], vue: { D: 1240, vise: [10, 142, 0], tang: -.03, mini: -.06, lacet: Math.PI - .06, bas: 30, pres: 24 }, champ: 2.0, voile: .00020, bas: 20, ombre: { rayon: 1550, centre: [0, 100, 0] },
    lumieres: { aube: { az: 1.15, el: .20, clair: [1, .84, .82], hor: [1, .72, .66], zen: [.28, .36, .66] }, jour: { az: .8, el: .7 }, soir: { az: -1.25, el: .13 }, nuit: { az: -.45, el: .42 } },
    maille: { fin: 1500, n: 128, m: 26, loin: 4600 }, masque: (x, z, y) => doux(-1, 6, y),
    matiere: `
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){
  float alt = ${LAC}. + p.y/${H}, pente = 1. - n.y, f = fbm(p.xz*.012), g = bruit(p.xz*.15), z = proche(p, 700.), r0 = length(p.xz), a = atan(p.z, p.x); vec3 r = grenu(p*.09) + .6*grenu(p*.3)*z;
  vec3 bois = mix(vec3(.045,.085,.050), vec3(.12,.17,.075), bruit(p.xz*.38))*(.7 + .6*bruit(p.xz*.8)), champ = mix(vec3(.20,.27,.10), vec3(.42,.42,.18), step(.5, h2(floor(p.xz*.045 + .15*f))))*(.8 + .3*g), scorie = mix(vec3(.13,.085,.085), vec3(.32,.19,.16), .5*g + .5*bruit(vec2(a*50., r0*.02)));
  vec3 c = mix(champ, bois, max(max(smoothstep(.03, .10, pente), smoothstep(.45, .55, bruit(p.xz*.012 + 6.))), smoothstep(960., 1080., alt + 160.*(f - .5)))); c = mix(c, vec3(.62,.60,.60), step(.72, h2(floor(p.xz*.30)))*smoothstep(.03, .01, pente)*smoothstep(1050., 950., alt)*.7);
  c = mix(c, scorie, smoothstep(2150., 2700., alt + 500.*(f - .5))*smoothstep(700., 500., r0)); n = normalize(n + r*mix(.4, .55, smoothstep(2200., 2700., alt)));
  // La neige coule dans les ravines du cône.
  float rav = .62*bruit(vec2(a*17., r0*.006)) + .38*bruit(vec2(a*44. + 3., r0*.011)), neige = smoothstep(-90., 130., alt - 2560. - 1150.*(rav - .5) + 420.*uNeige)*smoothstep(520., 420., r0); c = mix(c, mix(vec3(.68,.74,.86), vec3(.88,.90,.95), .4*g + .6*rav), neige); m.lustre = neige*.14; n = normalize(n + neige*vec3(-sin(a), 0., cos(a))*(bruit(vec2(a*17. + .12, r0*.006)) - bruit(vec2(a*17. - .12, r0*.006)))*1.1);
  c = mix(vec3(.34,.30,.24), c, q.y); m.feu = vec3(1.,.70,.36)*uEtoiles*step(.90, h2(floor(p.xz*.16)))*smoothstep(.35, .1, length(fract(p.xz*.16) - .5))*smoothstep(.05, .02, pente)*smoothstep(1100., 980., alt)*step(r0, 1500.); m.c = c;
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (k < .5) { m.c = mix(vec3(.86,.44,.56), vec3(1.,.80,.86), .5*g + .5*q.x); m.trans = .8; n = normalize(mix(n, vec3(0.,1.,0.), .35)); m.feu = m.c*.05*uEtoiles; }
  else if (k > 11.5 && k < 12.5) { vec2 s = abs(fract(vec2(dot(q, vec2(4., 0.)), W.y*.1)) - .5); m.c = mix(vec3(.72,.12,.06), vec3(.90,.84,.74), step(.5, fract(q.x*12. + .25))*step(.35, q.y)*step(q.y, .8)); m.feu = vec3(1.,.55,.22)*uEtoiles*.55*step(.35, q.y)*step(q.y, .8); }
  else if (k > 12.5 && k < 13.5) { m.c = mix(vec3(.12,.15,.17), vec3(.25,.30,.32), .5 + .5*sin((abs(n.x) > abs(n.z) ? W.z : W.x)*3.2)); m.lustre = .25; }
  else if (k > 6.5 && k < 7.5) { m.c = vC; }
  else m.c = vC*(.7 + .5*bruit(W*.6));
}`,
    peupler({ atelier, r, sol, m, graine }) {
      const S = sculpteur(r), PG = [150, -985]; for (const [x, z, s] of [[-96, -975, .62], [-120, -985, .7], [-66, -968, .5], [-150, -962, .62], [100, -985, .55], [160, -978, .7], [186, -962, .6], [92, -960, .42], [-190, -970, .7]]) S.dans([x + S.j(9), sol(x, z), z + S.j(9)], [S.j(.1), 1, S.j(.1)], s, () => cerisier(S, r));
      for (const [x, y, z, s] of semer(r, 60, 1060, (x, z, r) => { const y = sol(x, z), d = Math.hypot(x, z); return d > 700 && y > 1.5 && y < 60 && !(Math.abs(x) < 80 && z < -900) ? [y, .35 + .3 * r()] : null; })) S.dans([x, y, z], [0, 1, 0], s, () => cerisier(S, r));
      m['foret' + graine] ||= atelier.modele(S, [3, 1], [4, 5]); if (!m.pagode) { const [a, b] = pagode(); m.pagode = [atelier.solide(a, 12), atelier.solide(b, 13)]; const B = sculpteur(r); B.tube([-13, 1, 0], [0, -1.5, 0], [13, 1.4, 0], 1.6, 1.4, [.30, .17, .10], { type: 7 }); B.tube([0, 0, 0], [0, 9, 0], [0, 19, 0], .4, .3, [.25, .16, .10], { type: 7 }); m.barque = atelier.modele(B, [3, 2], [6, 6]); }
      const o = [PG[0], sol(...PG) + 4, PG[1]]; return [{ m: m['foret' + graine] }, ...m.pagode.map(p => ({ m: p, o, q: tour([0, 1, 0], .5), s: .62 }))];
    },
    vivre: (t, u, { m }) => [[-20, -905, .55, .3], [120, -880, .45, -.4], [190, -900, .4, 1.8]].map(([x, z, s, a], i) => ({ m: m.barque, o: [x + 14 * Math.sin(t * .05 + i * 2), .6 + .5 * Math.sin(t * .9 + i), z + 5 * Math.sin(t * .04 + i)], q: tour([0, 1, 0], a + .1 * Math.sin(t * .2 + i)), s })),
    eau: { y: 0, maille: { fin: 340, n: 60, m: 2, loin: 360, centre: [78, -862] }, ecart: (x, z) => dansLac(x, z) ? -sol(x, z) : -99, ride: .30, trouble: .5, peu: [.12, .26, .28], fond: [.03, .09, .14] },
    nuees: [{ y: 128, bosse: 26, dense: { aube: .46, jour: .52, soir: .48, nuit: .50 }, loin: 4400, grain: .0024 }],
    grains: [{ n: 420, net: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float raf = uClicAge < 7. ? smoothstep(0., .5, uClicAge)*smoothstep(7., 3., uClicAge) : 0., k = fract(uT*(.045 + .03*h1(i)) + h1(i + 1.) + .10*uClicAge*raf); vec3 p = vec3((h1(i + 2.) - .5)*420. + 130.*k, 75.*(1. - k) + 14.*sin(uT*.9 + i)*k + raf*50.*h1(i + 6.), -945. + (h1(i + 3.) - .5)*130. + 20.*sin(uT*.5 + i*2.)); c = vec4(mix(vec3(1.,.62,.72), vec3(1.,.90,.93), h1(i + 5.))*mix(uCle*.45 + .35, vec3(1.), .3), step(h1(i + 8.), .35 + raf)*smoothstep(0., .1, k)*smoothstep(1., .9, k)); e = vec2(1., .45 + .5*abs(sin(uT*2.4 + i))); return vec4(p, .55 + .4*h1(i + 4.)); }` }],
  });
}

// ---------- Le Grand Canyon : chaque couche de roche a son âge et sa couleur ----------
{
  const E = .11, H = .165, alt = vrai('canyon', E);
  // Les couches dures font des falaises, les tendres des talus : l'altitude est légèrement resserrée en marches.
  const sol = (x, z) => { const a = alt(x, z), b = a + (fbm(x * .02, z * .02, 3) - .5) * 40, k = doux(800, 900, a) * doux(2250, 2050, a); return (a + k * 30 * Math.sin(b / 122 * TAU) + k * 9 * Math.sin(b / 41 * TAU) - 1450) * H + (fbm(x * .06, z * .06, 3) - .5) * 5; };
  const pin = (S, r) => { const h = 13 + 6 * r(), j = a => (r() * 2 - 1) * a; S.tube([0, -1, 0], [j(1), h * .3, 0], [j(1), h * .6, 0], .8, .4, [.22, .14, .10], { type: 3 }); for (let i = 0; i < 5; i++) S.grain([j(3), h * (.45 + i * .11), j(3)], [j(2), h * (.52 + i * .11), j(2)], 3.8 - i * .45, 2.8 - i * .4, [.10, .15, .08], { type: 1 }); };
  paysage({
    id: 'canyon', nom: 'Grand Canyon', envie: 'I want the Grand Canyon', autre: 'Another stretch of rim', teinte: '#ff9a5c', maitresse: true, astuce: 'Drag to soar over the canyon, click to send a cloud shadow racing across it.', repos: 8,
    sol, ordre: ['soir', 'jour', 'aube', 'nuit'], vue: { D: 1120, vise: [40, -20, -60], tang: .27, lacet: -1.06, bas: 60 }, voile: .00020, bas: -40, ombre: { rayon: 1450, centre: [0, 0, 0] },
    lumieres: { soir: { az: -1.45, el: .24, hor: [1, .60, .36] }, jour: { az: 1.0, el: .66 }, aube: { az: 1.6, el: .20 }, nuit: { az: -.9, el: .6 } }, masque: (x, z, y) => alt(x, z),
    matiere: `
vec3 couche(float a){                                                              // des plus jeunes, en haut, aux plus vieilles, au bord du fleuve
  vec3 c = vec3(.80,.74,.62); c = mix(vec3(.66,.52,.40), c, smoothstep(2060., 2090., a)); c = mix(vec3(.88,.80,.66), c, smoothstep(1965., 1985., a)); c = mix(vec3(.55,.20,.12), c, smoothstep(1860., 1876., a)); c = mix(mix(vec3(.60,.26,.16), vec3(.74,.44,.30), step(.5, fract(a/46.))), c, smoothstep(1770., 1785., a)); c = mix(vec3(.66,.30,.20), c, smoothstep(1500., 1515., a)); c = mix(vec3(.60,.50,.38), c, smoothstep(1330., 1350., a)); c = mix(vec3(.52,.45,.33), c, smoothstep(1225., 1245., a)); c = mix(vec3(.46,.30,.20), c, smoothstep(1095., 1110., a)); return mix(vec3(.20,.16,.155), c, smoothstep(1010., 1035., a)); }
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){
  float pente = 1. - n.y, g = bruit(p.xz*.17), f = fbm(p.xz*.012), z = proche(p, 800.), a = 1450. + p.y/${H} + 26.*(f - .5) + 14.*(bruit(p.xz*.05) - .5); vec3 r = grenu(p*vec3(.10,.22,.10)) + .6*grenu(p*vec3(.25,.6,.25))*z;
  vec3 c = couche(a); float fin = bruit(vec2(a*.12, f*4.)), trait = bruit(vec2(a*.42, g)); c *= (.70 + .45*fin)*(.84 + .28*trait); c = mix(c, vec3(.13,.07,.05), smoothstep(.16, .34, pente)*smoothstep(.58, .80, bruit(vec3(p.x*.16, p.y*.012, p.z*.16)))*.55);
  vec3 talus = mix(c, vec3(.52,.36,.25), .45)*(.8 + .35*g); talus = mix(talus, vec3(.29,.27,.17), smoothstep(.55, .75, bruit(p.xz*.42))*.42); c = mix(talus, c, smoothstep(.10, .30, pente));
  float plateau = smoothstep(2010., 2080., a)*smoothstep(.10, .03, pente); c = mix(c, mix(vec3(.115,.125,.075), vec3(.44,.35,.22), bruit(p.xz*.24)*.8 + .3*(f - .5)), plateau*.9);
  n = normalize(n + r*mix(.3, 1., smoothstep(.08, .3, pente)));
  // Le Colorado
  float eau = smoothstep(786., 768., q.y)*smoothstep(.07, .02, pente); if (eau > .01) { c = mix(c, mix(vec3(.10,.23,.18), vec3(.22,.36,.28), bruit(p.xz*.3 + uT*.4)), eau); n = normalize(mix(n, vec3(0.,1.,0.) + .12*grenu(vec3(p.xz*.3, uT)), eau)); m.lustre = .75*eau; m.feu = uHor*.10*eau; }
  float o = uClicAge < 8. ? smoothstep(210., 90., length(p.xz - vec2(-1100. + uClicAge*280., 200. - uClicAge*50.) + 120.*(f - .5))) : 0.; c *= 1. - .62*o; m.c = c;
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){ m.c = vC*(.65 + .7*g)*(.8 + .5*bruit(W*.7)); if (k > .5 && k < 1.5) n = normalize(n + grenu(W*.6)*1.4); }`,
    peupler({ atelier, r, sol, m, graine }) { const S = sculpteur(r); for (const [x, y, z, s] of semer(r, 1500, 1090, (x, z, r) => { const a = alt(x, z); return a > 2040 && Math.abs(alt(x + 9, z) - a) + Math.abs(alt(x, z + 9) - a) < 32 ? [sol(x, z), .55 + .55 * r()] : null; })) S.dans([x, y, z], [0, 1, 0], s, () => pin(S, r)); m['foret' + graine] ||= atelier.modele(S, [3, 1], [3, 5]); return [{ m: m['foret' + graine] }]; },
    nuees: [{ y: 330, bosse: 30, dense: { soir: .56, jour: .55, aube: .54, nuit: .58 }, loin: 5600, grain: .0017 }],
    grains: [{ n: 9, net: 1, glsl: `vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float a = uT*(.10 + .02*h1(i)) + i*2.1, R = 90. + 34.*i; vec3 p = vec3(cos(a)*R + 60., 190. + 14.*i + 12.*sin(uT*.3 + i), sin(a)*R + 180.); c = vec4(.05,.035,.03, 1.); e = vec2(1., .16 + .10*sin(uT*(.8 + h1(i)) + i)); return vec4(p, 7.5); }` }],
  });
}

// ---------- Le Geirangerfjord, en Norvège ----------
{
  const E = .157, H = .185, alt = vrai('fjord', E), sol = (x, z) => { const a = alt(x, z), d = doux(9, 1, a), p = doux(300, 900, a); return (a - 4) * H - 16 * d + (1 - d) * ((cretes(x * .016, z * .016, 4) - .42) * 26 * p + (fbm(x * .05, z * .05, 3) - .45) * 7); };
  // Une cascade suit la pente, pas à pas, jusqu'à l'eau.
  const chute = (S, x, z, large, D = null) => { let p = [x, sol(x, z) + 1.5, z]; for (let i = 0; i < 90 && p[1] > 1; i++) { const e = D ? 5 : 40, gx = sol(p[0] + e, p[2]) - sol(p[0] - e, p[2]), gz = sol(p[0], p[2] + e) - sol(p[0], p[2] - e), l = Math.hypot(gx, gz) || 1, pas = 5, v = D ? unite([D[0] * 6 - gx / l, 0, D[2] * 6 - gz / l]) : [-gx / l, 0, -gz / l], n = [p[0] + v[0] * pas, 0, p[2] + v[2] * pas]; D ||= v; n[1] = Math.min(p[1] - .6, sol(n[0], n[2]) + 1.4); S.tube(p, null, n, large * (.7 + .5 * S.r()), large, [1, 1, 1], { type: 5, g: (i % 8) / 8 }); p = n; } return D; };
  const cabane = (S, c) => { S.tube([-7, 3.4, 0], null, [7, 3.4, 0], 5.4, 5.4, c, { type: 6 }); S.tube([-8, 8.4, 0], null, [8, 8.4, 0], 5.6, 5.6, [.16, .15, .17], { type: 7 }); };
  paysage({
    id: 'fjord', nom: 'Norwegian fjord', envie: 'I want a Norwegian fjord', autre: 'Another snowfall', teinte: '#8fd8e8', maitresse: true, astuce: 'Drag to fly over the fjord, click to sound the ship’s horn and watch the gulls take off.', repos: 8,
    sol, ordre: ['jour', 'aube', 'soir', 'nuit'], vue: { D: 860, vise: [-10, 60, -30], tang: .15, lacet: 1.98, bas: 40, pres: 30 }, champ: 2.1, voile: .00034, bas: 30, ombre: { rayon: 1200, centre: [0, 60, 0] },
    lumieres: { jour: { az: .95, el: .60 }, aube: { az: 2.5, el: .22 }, soir: { az: -2.4, el: .20 }, nuit: { az: -.8, el: .5, aurore: 1 } },
    matiere: `
void terre(vec2 q, vec3 p, inout vec3 n, vec3 V, inout Matiere m){
  float alt = 4. + p.y/${H}, pente = 1. - n.y, f = fbm(p.xz*.014), g = bruit(p.xz*.17), z = proche(p, 700.); vec3 r = grenu(p*vec3(.10,.05,.10)) + .6*grenu(p*.28)*z; float st = bruit(vec3(p.x*.05, p.y*.02, p.z*.05));
  vec3 roche = mix(vec3(.15,.16,.18), vec3(.40,.40,.40), .3*g + .7*st)*(.75 + .4*g); roche = mix(roche, vec3(.05,.055,.06), smoothstep(.62, .82, bruit(vec3(p.x*.12, p.y*.008, p.z*.12)))*.6); vec3 herbe = mix(vec3(.12,.155,.075), vec3(.27,.28,.135), f*.7 + .4*g), bois = mix(vec3(.03,.065,.04), vec3(.09,.14,.06), bruit(p.xz*.45))*(.7 + .5*g);
  vec3 c = mix(herbe, bois, smoothstep(.40, .56, bruit(p.xz*.03 + 4.) + pente)*smoothstep(760., 560., alt + 200.*(f - .5))); c = mix(c, mix(roche, vec3(.27,.27,.17), .35), smoothstep(760., 1000., alt)); c = mix(c, roche, smoothstep(.34, .50, pente + .12*(st - .5)));
  float neige = smoothstep(1040., 1260., alt + 420.*(f - .5) + 260.*uNeige)*smoothstep(.40, .22, pente + .12*(g - .5)); c = mix(c, mix(vec3(.60,.68,.80), vec3(.82,.85,.90), f), neige); c = mix(c, vec3(.05,.055,.06), smoothstep(12., 2., alt)); m.lustre = neige*.14 + .3*smoothstep(12., 2., alt); n = normalize(n + r*mix(.35, 1., smoothstep(.12, .4, pente))*(1. - .6*neige)); m.c = c;
}
void choses(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  if (k < 1.5) { m.c = vC*(.6 + .8*g)*(.8 + .4*bruit(W*.8)); }
  else if (k > 4.5 && k < 5.5) { float s = bruit(vec2(q.y*7., (q.x + g*8.)*1.5 - uT*3.2)) + .6*bruit(vec2(q.y*15., (q.x + g*8.)*3. - uT*5.)); m.c = mix(vec3(.55,.70,.80), vec3(.98), smoothstep(.45, 1., s)); m.trans = .5; m.feu = (uCiel*.35)*smoothstep(.5, 1.1, s); }
  else if (k > 5.5 && k < 6.5) { m.c = vC*(.85 + .2*step(.5, fract(W.y*.5))); n = normalize(vec3(n.x, 0., n.z) + .001); if (fract(W.x*.14 + W.z*.14) > .55 && fract(W.y*.16) > .45) { m.c = vec3(.92,.88,.74); m.feu = vec3(1.,.66,.30)*uEtoiles; } }
  else if (k > 8.5 && k < 9.5) { m.c = vC; float h = fract(q.x*46.); if (abs(n.y) < .5 && h > .4 && h < .8) { m.c = vec3(.10,.14,.18); m.feu = vec3(1.,.78,.42)*uEtoiles; m.lustre = .6; } }
  else m.c = vC;
}`,
    peupler({ atelier, r, sol, m, graine }) {
      if (!m.vie) {
        const S = sculpteur(r); for (const [x, y, z, s] of semer(r, 7000, 1050, (x, z) => { const a = alt(x, z), y = sol(x, z), p = Math.abs(sol(x + 5, z) - y) + Math.abs(sol(x, z + 5) - y); return a > 12 && a < 760 && p < 13 && bruit(x * .03 + 4, z * .03) + p * .03 > .42 ? [y - .6, .9 + .9 * r()] : null; })) S.dans([x, y, z], [0, 1, 0], s, () => sapin(S, 10)); m.foret = atelier.modele(S, [2, 1], [1, 5]);
        // Les Sept Sœurs, et le Prétendant sur l'autre rive.
        const C = sculpteur(r), cap = chute(sculpteur(r), -47, -96, 1); for (let i = 0; i < 7; i++) chute(C, -104 + i * 17, -96 + 8 * Math.sin(i * 2), 1.1 + 1.1 * r(), cap); for (const [x, z, l] of [[-420, 60, 1.6], [230, -330, 1.8]]) chute(C, x, z, l); m.chutes = atelier.modele(C, [2, 1], [2, 7]);
        const K = sculpteur(r); let n = 0; for (const [x, y, z] of semer(r, 26, 620, (x, z) => { const a = alt(x, z), y = sol(x, z), p = Math.abs(sol(x + 6, z) - y) + Math.abs(sol(x, z + 6) - y); return a > 6 && a < 130 && p < 7 ? [y, 1] : null; })) K.dans([x, y, z], [0, 1, 0], .62, () => cabane(K, [[.62, .10, .07], [.62, .10, .07], [.80, .62, .22], [.84, .82, .76]][n++ % 4])); m.vie = atelier.modele(K, [2, 1], [2, 4]);
        const B = sculpteur(r), blanc = [.92, .93, .95]; B.tube([-34, 2, 0], [0, 1.4, 0], [40, 3.4, 0], 6.4, 1.4, [.07, .10, .20], { type: 8 }); for (const [y, a, b, R] of [[7, -30, 27, 5.2], [11, -27, 20, 4.4], [15, -22, 12, 3.6]]) B.tube([a, y, 0], null, [b, y, 0], R, R * .8, blanc, { type: 9 }); B.tube([-12, 17, 0], null, [-14, 26, 0], 2.6, 2.2, [.75, .12, .08], { type: 8 }); B.tube([14, 16, 0], null, [14, 27, 0], .4, .2, blanc, { type: 8 }); m.navire = atelier.modele(B, [2, 1], [8, 10]);
      }
      return [{ m: m.foret, muet: true }, { m: m.chutes, muet: true }, { m: m.vie }];
    },
    vivre(t, u, { m }) { const L = ROUTE(t); return [{ m: m.navire, o: [L[0], -.5 + .4 * Math.sin(t * .7), L[1]], q: tour([0, 1, 0], L[2]), s: .95 }]; },
    reglages: t => ({ uNavire: ROUTE(t) }),
    eau: { y: 0, ride: .34, trouble: .35, peu: [.10, .32, .32], fond: [.015, .075, .095], plus: `uniform vec3 uNavire; void enPlus(inout vec3 c, inout vec3 n, vec3 p, vec2 q){ vec2 d = p.xz - uNavire.xy; vec2 f = vec2(cos(uNavire.z), -sin(uNavire.z)); float a = -dot(d, f), l = abs(dot(d, vec2(-f.y, f.x))); float s = smoothstep(2.5, 0., abs(l - a*.24 - 3.))*step(0., a)*exp(-a*.012)*.6 + smoothstep(5., 0., l)*step(18., a)*exp(-a*.02)*.5*bruit(p.xz*.6); c = mix(c, uClair*.95, clamp(s, 0., .8)); float e = smoothstep(1.6, .2, q.x + 1.2*bruit(p.xz*.4 + uT*.3))*step(.0, q.x); c = mix(c, uClair*.8, e*.35); }` },
    nuees: [{ y: 150, bosse: 30, dense: { jour: .54, aube: .47, soir: .52, nuit: .55 }, loin: 4200, grain: .0036 }],
    grains: [{ n: 34, net: 1, glsl: `uniform vec3 uNavire; vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float s = uClicAge < 9. ? smoothstep(0., 2., uClicAge)*smoothstep(9., 5., uClicAge) : 0., a = uT*(.35 + .3*h1(i)) + i*2.4, R = 16. + 44.*h1(i + 2.) + 90.*s*h1(i + 6.); c = vec4(uClair*.98, 1.); e = vec2(1., .2 + .28*abs(sin(uT*(3. + 2.*h1(i)) + i))); return vec4(uNavire.x + cos(a)*R, 20. + 26.*h1(i + 3.) + 60.*s*h1(i + 7.), uNavire.y + sin(a)*R, 1.5); }` },
      { n: 60, glsl: `uniform vec3 uNavire; vec4 grain(float i, inout vec4 c, inout vec2 e, inout vec3 file){ float k = fract(uT*.12 + h1(i)); c = vec4(uClair, .16*(1. - k)*smoothstep(0., .1, k)); vec2 f = vec2(cos(uNavire.z), -sin(uNavire.z)); return vec4(uNavire.x - f.x*(8. + 46.*k), 17. + 20.*k, uNavire.y - f.y*(8. + 46.*k) + 6.*(h1(i + 2.) - .5), 2. + 9.*k); }` }],
  });
  // Le navire suit le milieu du fjord : le trajet est trouvé une fois, en restant loin des rives.
  let route = null; function ROUTE(t) {
    if (!route) { const libre = (x, z) => { let m = 1e9; for (let a = 0; a < 12; a++) for (let r = 12; r <= 84; r += 12) if (alt(x + Math.cos(a / 12 * TAU) * r, z + Math.sin(a / 12 * TAU) * r) > 4) { m = Math.min(m, r); break; } return alt(x, z) > 4 ? 0 : Math.min(m, 96); }; let p = [-20, 60], b = -1; for (let x = -160; x <= 160; x += 10) for (let z = -160; z <= 160; z += 10) { const l = libre(x, z) - Math.hypot(x, z) * .05; if (l > b) { b = l; p = [x, z]; } } const suivre = c => { const L = []; let [x, z] = p; for (let i = 0; i < 46; i++) { let m = -1, k = c; for (let e = -.5; e <= .5; e += .1) { const v = libre(x + Math.cos(c + e) * 18, z + Math.sin(c + e) * 18) - Math.abs(e) * 14; if (v > m) { m = v; k = c + e; } } if (m < 20) break; c = k; x += Math.cos(c) * 9; z += Math.sin(c) * 9; L.push([x, z]); } return L; }; let A = [], B = []; for (let a = 0; a < 16; a++) { const L = suivre(a / 16 * TAU); if (L.length > A.length) { A = L; B = suivre(a / 16 * TAU + Math.PI); } } route = [...B.reverse(), p, ...A]; for (let k = 0; k < 6; k++) route = route.map((q, i) => i && i < route.length - 1 ? [0, 1].map(j => (route[i - 1][j] + 2 * q[j] + route[i + 1][j]) / 4) : q); }
    const n = route.length - 1, s = t * .42 + n * .42, w = ((s % (2 * n)) + 2 * n) % (2 * n), sens = w > n ? -1 : 1, v = borne(w > n ? 2 * n - w : w, 0, n - .001), i = Math.floor(v), f = v - i, A = route[i], B = route[i + 1], C = route[Math.min(n, i + 2)], dx = ((B[0] - A[0]) * (1 - f) + (C[0] - B[0]) * f) * sens, dz = ((B[1] - A[1]) * (1 - f) + (C[1] - B[1]) * f) * sens; return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, Math.atan2(-dz, dx)];
  }
}
}
