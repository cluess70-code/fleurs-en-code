// Créations : huit fleurs. Chacune décrit ses pétales, son cœur, ses couleurs et son décor ; js/flore.js fait le reste.
{
const { pal, fleur, CIEL } = FLORE, OR = 2.39996;   // l'angle d'or, celui des vraies fleurs
fleur({
  id: 'rose', nom: 'The rose', envie: 'I want a rose', autre: 'Grow another rose', teinte: '#ff5a70', pastille: 'b', finesse: [22, 18],
  palettes: { rouge: pal('Red', [.24,.01,.04], [.92,.05,.13], [1,.50,.50], [1,.40,.42]), the: pal('Tea rose', [.40,.13,.07], [1,.55,.32], [1,.88,.66], [1,.76,.50]), blanche: pal('White', [.20,.16,.26], [.74,.66,.70], [.98,.93,.90], [.80,.86,1]), bleue: pal('Blue', [.02,.05,.30], [.13,.27,.95], [.62,.80,1], [.50,.62,1]) },
  composer(L) {
    L.tige([300, 640], [330, 520], [292, 330], 9, 7, [.15, .30, .13], 0, 1.4);
    for (const [x, y, l, r] of [[304, 560, 125, .5], [312, 520, 118, 2.75], [308, 600, 96, 2.3], [306, 610, 104, .95]]) L.feuille(x, y, l + L.v * L.j(14), 34, .15, .35, r, { retard: .4 });
    const k = L.tete(288, 262, 1.18, -.16, -.62, { retard: .7, duree: 3 }), n = 46;
    for (let i = 0; i < 5; i++) L.petale(k, i * 1.257 + .3, 2.0, .7, 92, 15, { type: 9, forme: .8, pointe: 1.1, h: -14 });
    for (let i = 0; i < n; i++) { const f = i / (n - 1), e = f ** 1.25; L.petale(k, i * OR + L.j(.12), .03 + 1.22 * e, .10 + .55 * e * e + L.j(.05), 74 + 70 * e, 24 + 46 * f, { r: 1 + 7 * f, h: 34 * (1 - f) - 8, creux: 2.1 - 1.25 * e, onde: .10 + .35 * e, forme: 1.75, pointe: .52, ne: 1 - f }); }
  },
  motif: `vec3 motif(vec2 q, float k, float g, float dos){ vec3 c = mix(uA, uB, smoothstep(.05, .72, q.x)); c = mix(c, uC, smoothstep(.80, 1.02, q.x + .10*q.y*q.y)*.55); c *= .86 + .22*g; c *= .96 + .04*sin(q.y*34. + 3.*q.x); return dos > .5 ? mix(c, uC, .12)*.9 : c; }`,
  fond: CIEL + `void main(){ vec2 p = P; float r = length((p - vec2(288., 270.))/vec2(1., 1.1)); vec3 c = uA*(.30 + .55*exp(-r*r/70000.)) + uB*.16*exp(-r*r/46000.); float f = fbm(p*.007 + vec2(0., uT*.04)); c += uB*pow(f, 3.)*.55*smoothstep(80., 420., r); c += poussiere(p); o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

fleur({
  id: 'tournesol', nom: 'Sunflowers', envie: 'I want a sunflower', autre: 'Visit another field', teinte: '#ffc233', pastille: 'b', finesse: [12, 6],
  palettes: { ete: pal('High summer', [.36,.10,.04], [1,.56,.02], [1,.86,.20], [1,.66,.26]), couchant: pal('Sunset', [.32,.03,.10], [.96,.26,.05], [1,.62,.14], [1,.42,.30]), citron: pal('Lemon', [.10,.22,.10], [1,.82,.12], [1,.98,.60], [.76,1,.60]), nuit: pal('Moonlight', [.05,.09,.30], [.95,.60,.22], [1,.90,.62], [.55,.72,1]) },
  composer(L) {
    const plant = (x, y, s, lacet, tang, ret, sol) => {
      L.tige([sol, 640], [sol + (x - sol) * .2, (y + 640) / 2], [x, y], 11 * s, 8 * s, [.20, .34, .10], ret * .4, 1.3);
      for (const [f, c] of [[.45, 1], [.62, -1], [.82, 1]]) L.feuille(sol + (x - sol) * (1 - f) * .7, y + (640 - y) * f, 120 * s, 46 * s, .2 * c, .5, c > 0 ? .35 : 2.8, { retard: ret * .4 + .3, courbe: .7 });
      const k = L.tete(x, y, s, lacet, tang, { retard: ret, duree: 2.4 }), n = 26;
      for (let c = 0; c < 2; c++) for (let i = 0; i < n; i++) L.petale(k, (i + c * .5) / n * 6.283 + L.j(.06), 1.42 - c * .22 + L.j(.10), .15 + L.j(.25), 92 + L.j(9) - c * 8, 14, { r: 52, creux: .7, onde: .3, forme: .95, pointe: .85, ne: c * .4 + L.r() * .2, h: c * 3 });
      const g = 420; for (let i = 0; i < g; i++) { const f = i / g, R = 60 * Math.sqrt(f), a = i * OR, h = 13 * (1 - f * f) - 7 * Math.exp(-f * 9); L.grain(k, [Math.cos(a) * R, Math.sin(a) * R, h], [Math.cos(a) * R * 1.02, Math.sin(a) * R * 1.02, h + 5], 2.5, 1.9, 0, f); }
    };
    plant(118, 330 + L.v * L.j(30), .60, .42, -.18, .9, 96); plant(478, 292 + L.v * L.j(30), .66, -.40, -.16, .7, 506); plant(286 + L.v * L.j(20), 230, 1.22, -.08, -.20, .3, 300);
  },
  motif: `vec3 motif(vec2 q, float k, float g, float dos){ vec3 c = mix(uB*.72, uB, smoothstep(0., .3, q.x)); c = mix(c, uC, smoothstep(.25, 1., q.x)*.75); c *= .82 + .26*g; return c*(.90 + .14*sin(q.y*16.))*(dos > .5 ? .7 : 1.); }`,
  teintes: `vec3 teinte(float k, float g, float x){ vec3 c = mix(vec3(.20,.24,.06), vec3(.16,.06,.02), smoothstep(.02, .22, g)); c = mix(c, uB*.75, smoothstep(.62, .80, g)*.8); return mix(c, uC, x*(.12 + .55*smoothstep(.55, .9, g))); }`,
  fond: CIEL + `void main(){ vec2 p = P; float h = 452.; vec3 c = mix(uA*.62, uD*.62, smoothstep(-20., h, p.y)); vec2 l = p - vec2(420., 330.); float r = length(l); c += uD*exp(-r/90.)*.7; c = mix(c, mix(uD, uC, .6)*1.05, smoothstep(47., 44., r)); float n = fbm(vec2(p.x*.006 + uT*.012, p.y*.022)); c = mix(c, mix(uD, uC, .3)*.8, smoothstep(.45, .8, n)*.6);
    float co = h - 26.*fbm(vec2(p.x*.008 + 3., 1.)); c = mix(c, mix(uA, uD, .22)*.75, smoothstep(co - 2., co, p.y));
    for (float k = 0.; k < 5.; k++) { float y0 = 440. + k*k*8. + k*14., t = 13. + k*8., x = p.x/t + k*.37; vec2 q = vec2((fract(x) - .5)*t, p.y - y0 - 6.*h1(floor(x) + k)); if (p.y > y0) c = mix(c, vec3(.05,.10,.03) + uA*.10, .8); float a = atan(q.y, q.x), d = length(q), R = t*.46*(.8 + .2*abs(cos(a*6.))); c = mix(c, mix(uB, uC, .4)*(.62 + .06*k), smoothstep(R, R - 2., d)); c = mix(c, vec3(.12,.05,.02), smoothstep(t*.2, t*.16, d)); }
    o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

fleur({
  id: 'lotus', nom: 'The lotus', envie: 'I want a lotus', autre: 'Try another pond', teinte: '#ff9ac8', pastille: 'b', finesse: [18, 12], eau: 436,
  palettes: { rose: pal('Pink', [.08,.06,.26], [1,.36,.62], [1,.88,.94], [1,.72,.52]), blanc: pal('White', [.02,.14,.22], [.70,.88,.92], [1,1,.98], [1,.92,.60]), bleu: pal('Blue', [.03,.05,.28], [.28,.42,1], [.80,.92,1], [.52,1,.96]), feu: pal('Fire', [.18,.03,.10], [1,.32,.12], [1,.86,.50], [1,.60,.24]) },
  composer(L) {
    const lotus = (x, y, s, ret, ferme) => {
      const k = L.tete(x, y, s, 0, -.98, { retard: ret, duree: 3.2, bal: .5 });
      [[8, .30, 96, 25], [9, .62, 118, 30], [11, .98, 132, 32], [12, 1.30, 136, 31]].forEach(([n, ouv, l, w], c) => { for (let i = 0; i < n; i++) L.petale(k, (i + c * .5) / n * 6.283 + L.j(.05), ouv * ferme + L.j(.05), -.42 * ferme, l + L.j(6), w, { r: 10 + c * 5, creux: 1.15 - c * .16, onde: .06, forme: 1.0, pointe: .86, ne: 1 - c * .3, h: 6 - c * 4 }); });
      for (let i = 0; i < 90; i++) { const a = i * OR, R = 15 + 13 * L.r(), z = 26 + 20 * L.r(); L.grain(k, [Math.cos(a) * 11, Math.sin(a) * 11, 4], [Math.cos(a) * R, Math.sin(a) * R, z], .7, 1.9, 0); }
      for (let i = 0; i < 26; i++) { const R = 15 * Math.sqrt(i / 26), a = i * OR; L.grain(k, [Math.cos(a) * R * .5, Math.sin(a) * R * .5, 6], [Math.cos(a) * R, Math.sin(a) * R, 30], 3.6, 3.4, 1); }
    };
    lotus(118 + L.v * L.j(20), 414, .40, 1.2, .62); lotus(478 + L.v * L.j(16), 402, .34, 1.5, .40); lotus(292, 414, 1.32, .3, 1);
  },
  motif: `vec3 motif(vec2 q, float k, float g, float dos){ vec3 c = mix(uC, uB, smoothstep(.25, 1.02, q.x)*.95); c = mix(mix(uD, uC, .5), c, smoothstep(0., .32, q.x)); float v = sin(q.y*26.*(1. - .3*q.x)); return c*(.84 + .10*g)*(.93 + .08*v*q.x); }`,
  teintes: `vec3 teinte(float k, float g, float x){ return k < .5 ? mix(uD, vec3(1., .92, .55), x)*1.1 : mix(vec3(.35,.45,.10), vec3(.86,.84,.30), x); }`,
  fond: CIEL + `
vec3 ciel(vec2 p){ vec3 c = mix(uA*.55, mix(uA, uB, .30)*.75, smoothstep(0., 436., p.y)) + etoiles(p, 9., .965)*smoothstep(330., 100., p.y); vec2 l = p - vec2(292., 214.); float r = length(l); c += uD*(exp(-max(r - 132., 0.)/26.)*.28 + exp(-max(r - 132., 0.)/130.)*.16); c = mix(c, mix(uD, uC, .45)*(.50 + .16*fbm(l*.02)), smoothstep(135., 131., r));
  for (float k = 0.; k < 2.; k++) { float y = 436. - (52. - 22.*k)*fbm(vec2(p.x*.010 + k*7. + uGraine, 2.))*1.5; c = mix(c, uA*(.62 - .24*k) + uB*.07, smoothstep(y - 1., y + 1., p.y)); } return c; }
void main(){ vec2 p = P; vec3 c; if (p.y < 436.) c = ciel(p); else { float d = p.y - 436.; vec2 q = vec2(p.x + (1.5 + d*.07)*sin(d*.36 - uT*1.5 + 2.*bruit(vec2(p.x*.02, uT*.3))), 436. - d*1.7); c = ciel(q)*(.62 - .22*d/196.); c += uC*.18*smoothstep(.66, .86, bruit(vec2(p.x*.018, d*.22 - uT*.5)));
    float a = length((p - uClic.xy)*vec2(1., 2.4)); c += uC*exp(-pow((a - uClic.z*120.)/6., 2.))*exp(-uClic.z*1.2)*.5;
    for (float k = 0.; k < 7.; k++) { vec2 e = p - vec2(mod(k*173. + 40. + uGraine*31., 640.) - 30. + 4.*sin(uT*.4 + k), 474. + mod(k*61., 130.)); float s = 34. + 22.*h1(k + 2.) + d*.10; e /= vec2(s, s*.33); float r = length(e), an = atan(e.y, e.x); if (r < 1. && abs(an - 1.2 + k*.4) > .16) { vec3 v = mix(vec3(.03,.16,.12), vec3(.10,.38,.22), r) + .07*sin(an*18.); c = mix(v, uB*.4, .12) + uC*.24*smoothstep(.90, 1., r); } } }
  o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  devant: CIEL + `void main(){ vec3 c = poussiere(P)*1.2; o = vec4(c, clamp(max(c.r, max(c.g, c.b)), 0., 1.)); }`,
});

fleur({
  id: 'dahlia', nom: 'The dahlia', envie: 'I want a dahlia', autre: 'Compose another dahlia', teinte: '#c77dff', pastille: 'b', finesse: [10, 8],
  palettes: { violet: pal('Violet', [.18,.02,.34], [.62,.16,.95], [1,.72,.98], [1,.56,.86]), corail: pal('Coral', [.34,.03,.08], [1,.28,.24], [1,.80,.58], [1,.60,.40]), cafe: pal('Cream', [.34,.16,.12], [.92,.62,.50], [1,.95,.86], [1,.84,.70]), menthe: pal('Turquoise', [.01,.14,.26], [.05,.62,.74], [.76,1,.90], [.40,1,.86]) },
  composer(L) {
    L.tige([288, 640], [300, 560], [288, 380], 10, 8); for (const [x, y, l, r] of [[292, 590, 150, .45], [292, 580, 150, 2.7]]) L.feuille(x, y, l, 44, 0, .3, r, { retard: .3 });
    const k = L.tete(288, 290, 1.28, .10, -.20, { retard: .5, duree: 3.4 }), n = 210;
    for (let i = 0; i < n; i++) { const f = (i + 1) / n, e = Math.sqrt(f), a = i * OR; L.petale(k, a, .10 + 1.62 * e, -.30 * e, 30 + 62 * e, 7 + 13 * e, { r: 5 + 52 * e, h: 46 * (1 - f), creux: 1.75, onde: 0, forme: 1.15, pointe: .72, ne: (1 - f) * .9 + (L.v ? L.r() * .2 : 0) }); }
  },
  motif: `vec3 motif(vec2 q, float k, float g, float dos){ vec3 c = mix(uA, uB, smoothstep(.0, .55, q.x)); c = mix(c, uC, smoothstep(.55, 1., q.x)*.88); c *= 1. - .35*smoothstep(.35, 0., abs(q.y))*(1. - q.x); return dos > .5 ? c*.75 : c; }`,
  fond: CIEL + `void main(){ vec2 p = P, l = p - vec2(288., 290.); float r = length(l), a = atan(l.y, l.x); vec3 c = uA*(.36 + .25*exp(-r/200.)); for (float k = 0.; k < 4.; k++) { float R = 215. + 34.*k + 5.*sin(uT*.8 + k); float pe = R + 11.*abs(sin(a*(12. + 4.*k) + uT*.12*(mod(k, 2.) < .5 ? 1. : -1.))); c += uB*smoothstep(2.6, 0., abs(r - pe))*(.42 - .08*k); } c += poussiere(p); o = vec4(c*smoothstep(0., 1.2, uT), 1.); }`,
});

fleur({
  id: 'coquelicot', nom: 'Poppies', envie: 'I want poppies', autre: 'Sow another field', teinte: '#ff4b33', pastille: 'b', finesse: [16, 16],
  palettes: { rouge: pal('Red', [.26,.06,.10], [1,.09,.04], [1,.52,.24], [1,.70,.36]), pavot: pal('Blue poppy', [.05,.10,.30], [.18,.44,1], [.76,.90,1], [.80,.70,1]), abricot: pal('Apricot', [.32,.12,.12], [1,.46,.14], [1,.84,.56], [1,.80,.50]), rose: pal('Pink', [.22,.07,.24], [1,.32,.56], [1,.80,.86], [1,.66,.62]) },
  composer(L) {
    [[96, 372, .50, .4, -.55], [500, 352, .54, -.5, -.50], [198, 214, .60, .2, -.75], [430, 196, .66, -.25, -.70], [300, 336, 1.12, -.05, -.62]].forEach(([x, y, s, la, ta], i) => {
      x += L.v * L.j(22); y += L.v * L.j(18); const sol = 288 + (x - 288) * .72; L.tige([sol, 640], [sol + L.j(26), (y + 640) / 2], [x, y + 6], 3.6 * s + 1, 3 * s + 1, [.24, .34, .14], i * .15, 1.2);
      const k = L.tete(x, y, s, la, ta, { retard: .5 + i * .22, duree: 2, bal: 1.6 });
      for (let c = 0; c < 2; c++) for (let q = 0; q < 3; q++) L.petale(k, (q + c * .5) / 3 * 6.283 + L.j(.15), (c ? .78 : 1.08) + L.j(.08), .28 + L.j(.15), 104 - c * 8, 78, { r: 4, creux: 1.05, onde: .8, forme: 1.7, pointe: .45, ne: c * .3 });
      for (let q = 0; q < 70; q++) { const a = q * OR, R = 20 + 13 * L.r(), z = 18 + 14 * L.r(); L.grain(k, [Math.cos(a) * 8, Math.sin(a) * 8, 4], [Math.cos(a) * R, Math.sin(a) * R, z], .6, 2.3, 0); }
      L.grain(k, [0, 0, 6], [0, 0, 24], 9, 11, 1); for (let q = 0; q < 9; q++) L.grain(k, [0, 0, 36], [Math.cos(q * .698) * 11, Math.sin(q * .698) * 11, 33], 1.4, 1.1, 0);
    });
    for (let i = 0; i < 70; i++) { const x = L.r() * 600 - 12, h = 70 + 150 * L.r(); L.tige([x, 645], [x + L.j(8), 645 - h * .5], [x + L.j(34), 645 - h], 2.6, .4, [.13 + .12 * L.r(), .24 + .14 * L.r(), .10], L.r() * .6, 1); }
    for (let i = 0; i < 90; i++) { const x = i % 2 ? 600 + 400 * L.r() : -12 - 400 * L.r(), h = 70 + 150 * L.r(); L.tige([x, 645], [x + L.j(8), 645 - h * .5], [x + L.j(34), 645 - h], 2.6, .4, [.13 + .12 * L.r(), .24 + .14 * L.r(), .10], L.r() * .6, 1); }          // on each side, for wide screens
    for (let i = 0; i < 170; i++) { const x = L.r() * 640 - 32, h = 322 - 90 * L.r() ** 2; L.tige([x, 960], [x + L.j(12), 960 - h * .5], [x + L.j(40), 960 - h], 4.4, .5, [.11 + .10 * L.r(), .20 + .12 * L.r(), .09], L.r() * .6, 1); }          // below, for phones held upright
  },
  motif: `vec3 motif(vec2 q, float k, float g, float dos){ float pl = sin(q.y*20. + 5.*bruit(vec2(q.x*4., g*30.))) + .6*sin(q.y*43. + g*20.); vec3 c = mix(uB*.62, uB, smoothstep(.1, .7, q.x)); c = mix(c, uC, smoothstep(.72, 1.03, q.x)*.5) *(.90 + .10*pl); c = mix(c, vec3(.03,.0,.03), smoothstep(.34, .20, q.x + .10*abs(q.y))); return c*(dos > .5 ? .85 : 1.); }`,
  teintes: `vec3 teinte(float k, float g, float x){ return k < .5 ? mix(vec3(.05,.03,.06), vec3(.16,.10,.18), x) : vec3(.42,.52,.24); }`,
  fond: CIEL + `void main(){ vec2 p = P; vec3 c = mix(uA*.75, uD*.78, smoothstep(0., 420., p.y)); vec2 l = p - vec2(150., 338.); float r = length(l); c += uD*exp(-r/110.)*.55; c = mix(c, mix(uD, vec3(1.,.97,.85), .6), smoothstep(43., 40., r)); float n = fbm(vec2(p.x*.005 + uT*.012, p.y*.02 + 4.)); c = mix(c, mix(uC, uD, .5)*.9, smoothstep(.48, .8, n)*.55);
    for (float k = 0.; k < 3.; k++) { float y = 402. + 42.*k - 34.*fbm(vec2(p.x*.007 + k*5. + uGraine, k)); if (p.y > y) { c = mix(mix(uA, vec3(.16,.26,.10), .55), uD, .22 - .07*k)*(.80 - .14*k); float t = 9. + 6.*k; vec2 q = rot(.35 + k)*vec2(p.x, (p.y - y)*1.7)/t, g = floor(q); float m = h2(g + k*3.); c = mix(c, uB*(.72 - .10*k), step(.62, m)*smoothstep(.30, .22, length(fract(q) - .5 - .4*(vec2(h2(g + 8.), h2(g + 5.)) - .5)))); } }
    o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  devant: CIEL + `void main(){ vec3 c = poussiere(P); o = vec4(c, clamp(max(c.r, max(c.g, c.b)), 0., 1.)); }`,
});

fleur({
  id: 'tulipe', nom: 'Tulips', envie: 'I want tulips', autre: 'Pick another bunch', teinte: '#ff8a4d', pastille: 'b', finesse: [18, 12],
  palettes: { flamme: pal('Flame', [.22,.08,.26], [1,.20,.12], [1,.80,.22], [1,.58,.40]), rose: pal('Pink', [.16,.09,.32], [1,.34,.62], [1,.88,.92], [1,.66,.74]), noire: pal('Night', [.05,.06,.22], [.42,.08,.44], [.92,.58,.92], [.66,.56,1]), jaune: pal('Sunshine', [.10,.20,.34], [1,.70,.05], [1,.97,.62], [1,.84,.52]) },
  composer(L) {
    [[70, 372, .50], [506, 366, .52], [162, 300, .62], [420, 288, .64], [232, 392, .70], [360, 404, .72], [290, 236, .92]].forEach(([x, y, s], i) => {
      x += L.v * L.j(18); y += L.v * L.j(26); const sol = x + (x - 288) * -.10; L.tige([sol, 645], [sol + L.j(10), (y + 640) / 2], [x, y + 10], 6.5 * s + 1, 5.5 * s + 1, [.30, .50, .20], i * .08, 1.2);
      for (const c of [-1, 1]) L.feuille(sol, 640, (600 - y) * .72 + 40, 24 * s + 8, c * .3, .15, 1.571 + c * (.20 + .12 * L.r()), { courbe: .25, retard: .2 + i * .06, onde: .15 });
      const k = L.tete(x, y, s, L.j(.4), -1.42 + L.j(.10), { retard: .5 + i * .16, duree: 2.2, bal: 1.3 }), ty = L.v ? L.r() : [.1, .8, .5, .2, .9, .35, .6][i];
      for (let c = 0; c < 2; c++) for (let q = 0; q < 3; q++) L.petale(k, (q + c * .5) / 3 * 6.283 + ty * 3, c ? .62 : .72, -.92, 150, 56, { r: 5, creux: 1.35, onde: .12, forme: 1.05, pointe: .62, ne: c * .2, type: ty });
      for (let q = 0; q < 6; q++) L.grain(k, [0, 0, 6], [Math.cos(q) * 12, Math.sin(q) * 12, 62], 1.6, 3.4, 0);
    });
  },
  motif: `vec3 motif(vec2 q, float k, float g, float dos){ vec3 t = k < .3 ? uB : k < .55 ? mix(uB, uC, .5) : k < .7 ? uB*.72 : uC*.95; vec3 u = k < .7 ? uC : uB; float f = smoothstep(.55, .0, abs(q.y) + .20*sin(q.x*22. + g*9.)*q.x - .30*(1. - q.x)); vec3 c = mix(t, u, f*.50*smoothstep(1., .35, q.x)); c = mix(vec3(.55,.62,.20), c, smoothstep(.0, .16, q.x)); return c*(.92 + .08*sin(q.y*30.)); }`,
  teintes: `vec3 teinte(float k, float g, float x){ return mix(vec3(.4,.45,.15), vec3(.10,.05,.10), x); }`,
  fond: CIEL + `void main(){ vec2 p = P; vec3 c = mix(uA*.72, mix(uD, uA, .25)*.80, smoothstep(0., 400., p.y)); float n = fbm(vec2(p.x*.006 + uT*.014, p.y*.024)); c = mix(c, mix(uD, uC, .4)*.92, smoothstep(.42, .78, n)*.62*smoothstep(20., 300., p.y));
    float s = 408.; vec2 m = p - vec2(118., s); float h = -m.y, w = mix(27., 17., clamp(h/98., 0., 1.));                                  // le moulin
    vec3 noir = uA*.42; float corps = step(abs(m.x), w)*step(h, 98.), toit = step(length(m + vec2(0., 98.)), 18.); vec2 q = rot(uT*.35)*(m + vec2(0., 100.)); float ai = 0.; for (int i = 0; i < 4; i++) { float g = step(0., q.x)*step(q.x, 92.); ai = max(ai, g*step(abs(q.y), 1.5)); ai = max(ai, g*step(16., q.x)*step(0., q.y)*step(q.y, 15.)*max(step(fract(q.x/7.), .22), step(fract(q.y/5.), .28))); q = vec2(-q.y, q.x); }
    c = mix(c, noir, max(max(corps, toit), ai)); c += vec3(1.,.70,.30)*step(max(abs(m.x), abs(h - 44.)), 5.)*.9; if (p.y > s) { float d = (p.y - s)/224., b = floor(sqrt(d)*13. ); float te = h1(b + 3. + uGraine); vec3 r = te < .33 ? uB : te < .66 ? uC : mix(uB, uD, .6); float g = h2(floor(vec2(p.x/(3. + 9.*d), p.y/(3. + 6.*d)))); c = mix(r*(.42 + .42*g), vec3(.08,.20,.08), .22 + .45*d); }
    o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

fleur({
  id: 'orchidee', nom: 'The orchid', envie: 'I want an orchid', autre: 'Find another orchid', teinte: '#f58cff', pastille: 'b', finesse: [18, 14], vert: .15,
  palettes: { magenta: pal('Magenta', [.14,.03,.24], [.86,.14,.70], [1,.86,.98], [1,.62,.90]), blanche: pal('White', [.03,.12,.16], [.78,.70,.34], [.86,.90,.86], [.70,1,.88]), tigre: pal('Tiger', [.20,.10,.03], [.96,.58,.10], [1,.94,.60], [1,.72,.30]), bleue: pal('Blue', [.03,.05,.26], [.34,.38,1], [.88,.90,1], [.62,.70,1]) },
  composer(L) {
    const T = [.20, .36, .16]; L.tige([392, 650], [430, 470], [414, 300], 6, 5, T, 0, .9); L.tige([414, 300], [396, 96], [232, 92], 5, 4, T, .8, .8); L.tige([232, 92], [120, 92], [76, 190], 4, 2, T, 1.5, .7);
    for (const [l, r, w] of [[250, .30, 46], [230, 2.72, 44], [170, .95, 38], [170, 2.2, 36]]) L.feuille(392, 640, l, w, 0, .25, r, { courbe: .55, onde: .05 });
    [[428, 214, .72], [366, 118, .74], [262, 214, 1.16], [170, 118, .66], [112, 262, .74], [398, 376, .66]].forEach(([x, y, s], i) => {
      x += L.v * L.j(12); y += L.v * L.j(12); const k = L.tete(x, y, s, L.j(.32), .02 + L.j(.18), { roulis: L.j(.18), retard: 1 + i * .25, duree: 2 });
      for (const a of [1.571, -.60, 3.74]) L.petale(k, a, 1.42, .18, 78, 27, { r: 4, creux: .45, onde: .12, forme: 1.05, pointe: .60, ne: .1 });
      for (const a of [.22, 2.92]) L.petale(k, a, 1.36, .15, 88, 56, { r: 3, h: 4, creux: .42, onde: .28, forme: 1.25, pointe: .46, ne: .3, type: 1 });
      for (const a of [-.85, 3.99]) L.petale(k, a, .72, -.7, 34, 15, { h: 8, creux: 1.5, onde: .1, forme: 1.3, pointe: .5, ne: .7, type: 2 });
      L.petale(k, -1.571, .80, .75, 50, 17, { h: 6, creux: 1.1, onde: .4, forme: 1.5, pointe: .6, ne: .8, type: 2 });
      L.grain(k, [0, 2, 8], [0, -3, 24], 5.6, 6.4, 0); for (const c of [-1, 1]) L.grain(k, [c * 3, -10, 24], [c * 11, -30, 34], 1.2, .6, 1);
    });
    for (let i = 0; i < 4; i++) L.grain(L.tete(76 - i * 6, 196 + i * 17, 1, 0, 0, { suit: 0, retard: 1.4 }), [0, 0, 0], [-2, -9, 0], 8 - i * 1.3, 6 - i, 2);
  },
  motif: `vec3 motif(vec2 q, float k, float g, float dos){ if (k > 1.5) { vec3 c = mix(uB*.55, uB, q.x); c = mix(c, vec3(1.,.80,.25), smoothstep(.40, .05, q.x)); return mix(c, uA*.8, step(.62, bruit(q*vec2(16., 7.)))*.6); }
    vec3 c = mix(uC, uB, smoothstep(.05, .85, q.x)*.72); float v = 0.; for (float i = -4.; i < 5.; i++) v += smoothstep(.050, .0, abs(q.y - i*.21*(1. - .35*(1. - q.x)) - .03*sin(q.x*9. + i)))*smoothstep(1., .55, q.x); c = mix(c, uB*.72, min(v, 1.)*.62); vec2 s = q*vec2(15., 8.); vec2 f = floor(s); c = mix(c, uB*.45, step(.60, h2(f + 3.))*smoothstep(.34, .22, length(fract(s) - .5))*smoothstep(.62, .20, q.x)*.75); return c*(dos > .5 ? .8 : 1.); }`,
  teintes: `vec3 teinte(float k, float g, float x){ return k < .5 ? mix(uC, uB, .3*x) : k < 1.5 ? vec3(1.,.86,.40) : mix(vec3(.30,.45,.18), uB, .5); }`,
  fond: CIEL + `void main(){ vec2 p = P; vec3 c = mix(uA*.75, uA*.28, p.y/632.); float ray = pow(fbm(vec2((p.x + p.y*.55)*.012 - uT*.02, uT*.04)), 2.); c += mix(uB, uD, .5)*ray*.55*smoothstep(632., 0., p.y);
    for (float n = -1.; n < 2.; n++) for (float k = 0.; k < 2.; k++) for (float i = 0.; i < 6.; i++) { float a = h1(i + k*7. + n*31. + uGraine); vec2 q = rot(-.5 + a*1.9 + .05*sin(uT*.5 + i))*(p - vec2(mod(i*127. + k*60., 640.) - 30. + 640.*n, k < 1. ? -20. : 660.)); float L = 210. + 130.*a, u = abs(q.y)/L, w = 40.*sin(3.14*min(u, 1.))*(.7 + .3*step(.3, fract(u*9. - abs(q.x)*.035))); if (u < 1. && abs(q.x) < w) c = mix(c, mix(uA*.55, vec3(.05,.26,.16), .55)*(.55 + .5*smoothstep(0., 20., abs(q.x))), .75); }
    c += poussiere(p); o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

fleur({
  id: 'pissenlit', nom: 'The dandelion', envie: 'I want a dandelion', autre: 'Pick another dandelion', repos: 9.2, teinte: '#bfe3ff', pastille: 'd', astuce: 'Blow into your mic, or click: the seeds fly away.',
  palettes: { matin: pal('Morning', [.05,.16,.30], [.62,.80,.95], [1,1,1], [.62,.86,1]), couchant: pal('Sunset', [.28,.08,.20], [1,.62,.42], [1,.94,.84], [1,.62,.42]), foret: pal('Forest', [.02,.17,.14], [.56,.90,.62], [.96,1,.90], [.62,1,.66]), nuit: pal('Night', [.05,.04,.22], [.60,.52,1], [.96,.94,1], [.70,.60,1]) },
  composer(L) {
    const boule = (x, y, s, sol, n, ret, part) => {
      L.tige([sol, 645], [sol + 12, (y + 640) / 2], [x, y], 5 * s + 1, 4.4 * s + 1, [.36, .46, .26], ret * .3, 1.4); const k = L.tete(x, y, s, 0, 0, { retard: ret, duree: 2.4, bal: 1.5 });
      for (let i = 0; i < 60; i++) { const h = 1 - 2 * (i + .5) / 60, q = Math.sqrt(1 - h * h), a = i * OR; L.grain(k, [0, 0, 0], [q * Math.cos(a) * 13, h * 13, q * Math.sin(a) * 13], 3, 2.6, 1); }
      for (let i = 0; i < n; i++) {
        const h = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - h * h), a = i * OR, d = [q * Math.cos(a), h, q * Math.sin(a)], g = L.r(), R = 104 + L.j(4), B = d.map(v => v * R), H = i % 3 ? 0 : .1;
        const u = Math.abs(d[1]) < .9 ? [-d[2], 0, d[0]] : [1, 0, 0], lu = Math.hypot(...u), e = u.map(v => v / lu), f = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]];
        L.grain(k, d.map(v => v * 15), d.map(v => v * 30), 1.9, 1.2, 2, g); L.grain(k, d.map(v => v * 28), B, .5, .45, 3, g);
        for (let m = 0; m < 11; m++) { const b = m / 11 * 6.283 + g * 6, w = 24 + 4 * L.r(); L.grain(k, B, B.map((v, c) => v + (e[c] * Math.cos(b) + f[c] * Math.sin(b)) * w + d[c] * 13), .55, .3, 4, g); }
      }
    };
    boule(470 + L.v * L.j(20), 392, .46, 452, 70, .8); boule(108 + L.v * L.j(20), 430, .36, 122, 60, 1); boule(274, 226, 1.42, 300, 150, .2);
    for (let i = 0; i < 46; i++) { const x = L.r() * 600 - 12, h = 40 + 110 * L.r(); L.tige([x, 645], [x + L.j(8), 645 - h * .5], [x + L.j(40), 645 - h], 3.4, .4, [.10 + .10 * L.r(), .26 + .16 * L.r(), .13], L.r() * .6, 1); }
    for (let i = 0; i < 64; i++) { const x = i % 2 ? 600 + 400 * L.r() : -12 - 400 * L.r(), h = 40 + 110 * L.r(); L.tige([x, 645], [x + L.j(8), 645 - h * .5], [x + L.j(40), 645 - h], 3.4, .4, [.10 + .10 * L.r(), .26 + .16 * L.r(), .13], L.r() * .6, 1); }
    for (let i = 0; i < 170; i++) { const x = L.r() * 640 - 32, h = 322 - 90 * L.r() ** 2; L.tige([x, 960], [x + L.j(12), 960 - h * .5], [x + L.j(40), 960 - h], 4.4, .5, [.08 + .08 * L.r(), .22 + .14 * L.r(), .12], L.r() * .6, 1); }          // below, for phones held upright
  },
  // Les graines (type 2 et plus) se détachent une à une : quelques-unes toutes seules, toutes quand on souffle, puis elles repoussent.
  geste: `uniform vec3 uClic; void geste(inout vec3 A, inout vec3 B, vec4 i, inout float env){
    if (i.x < 1.5) return; float g = i.z, c = uClic.z - g*1.1, s = 0.; if (c > 0. && uClic.z < 9.) s = c; float k = mod(uT + g*41., 41.); if (k < 6. && uT > 6. && fract(g*7.) < .4) s = max(s, k); if (s <= 0.) return; if (s > 5.5) { float re = smoothstep(9., 7.5, max(s, uClic.z)); env = max(re, 0.); return; }
    vec3 v = vec3(52. + 40.*fract(g*13.), 24. + 34.*fract(g*29.), 60.*(fract(g*53.) - .5)), d = v*s*min(s*.8, 1.) + vec3(16.*sin(s*1.9 + g*30.), 12.*sin(s*1.4 + g*50.), 0.); A += d; B += d; env = smoothstep(4.6, 5.5, s); }`,
  motif: `vec3 motif(vec2 q, float k, float g, float dos){ return uC; }`,
  teintes: `vec3 teinte(float k, float g, float x){ return k < 1.5 ? vec3(.46,.40,.26) : k < 2.5 ? vec3(.50,.30,.14) : k < 3.5 ? mix(uB, uC, .6)*.85 : mix(uB, uC, .4 + .6*x)*(.85 + .3*x); }`,
  fond: CIEL + `void main(){ vec2 p = P; vec3 c = mix(uA*.80, mix(uA, uD, .30), smoothstep(0., 560., p.y)); vec2 l = p - vec2(274., 230.); float r = length(l); c += uD*exp(-r*r/52000.)*.24; for (float k = 0.; k < 16.; k++) { vec2 q = vec2(h1(k + 1. + uGraine)*620. - 20., h1(k + 5.)*600.) + vec2(8.*sin(uT*.3 + k), 6.*cos(uT*.25 + k)); float R = 14. + 34.*h1(k + 9.), d = length(p - q); c += mix(uD, uC, h1(k))*(smoothstep(R, R - 5., d)*.055 + smoothstep(3., 0., abs(d - R + 2.))*.07); }
    float y = 540. - 30.*fbm(vec2(p.x*.012, 3.)); c = mix(c, uA*.5 + vec3(.02,.10,.05), smoothstep(y - 14., y + 30., p.y)); o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});
}
