// Créations : huit arbres. Chacun décrit sa façon de pousser, sa feuille et son paysage ; js/flore.js fait le reste.
{
const { pal, arbre, pousser, CIEL } = FLORE, HAUT = -Math.PI / 2;
// Dépose n feuilles en boule autour d'un point ; la teinte suit la lumière, plus claire en haut à gauche.
const boule = (L, x, y, n, rx, ry, taille, t, o = {}) => { for (let i = 0; i < n; i++) { const a = L.r() * 6.283, d = Math.sqrt(L.r()), X = Math.cos(a) * d, Y = Math.sin(a) * d; L.feuille(x + X * rx, y + Y * ry, taille * (.7 + .6 * L.r()), t + L.r() * 1.2, L.r() * 6.283, Math.max(0, Math.min(1, .5 - .32 * Y - .16 * X + L.j(.22) + (o.clair || 0))), o.type || 0, o.souple || 0); } };
const MONTS = `float mont(float x, float k, float h){ return h*(.55*bruit(vec2(x*.006 + k*9. + uGraine, k)) + .30*bruit(vec2(x*.018 + k*5., k)) + .15*bruit(vec2(x*.05, k))); }`;

arbre({
  id: 'erable', nom: 'The red maple', envie: 'I want a maple', autre: 'Grow another maple', teinte: '#ff5533', pastille: 'b', eau: 508, voile: 1, trier: 1,
  palettes: { rouge: pal('Red', [.20,.09,.20], [.90,.05,.04], [1,.36,.14], [1,.62,.46]), or: pal('Gold', [.14,.14,.24], [.95,.46,.03], [1,.90,.34], [1,.80,.52]), vert: pal('Spring', [.05,.18,.24], [.20,.56,.14], [.80,1,.40], [.72,.94,.78]), violet: pal('Crimson', [.12,.05,.26], [.56,.08,.42], [1,.50,.72], [.84,.58,1]) },
  composer(L) {
    const bois = [.20, .10, .10]; for (const [dx, w] of [[-34, 11], [30, 12], [8, 10]]) L.branche([292 + dx * .1, 470], [292 + dx * .4, 488], [292 + dx * 1.5, 506], w, 2, bois, 0, .5);
    const o = { bois, tord: .18, ecart: .78, court: .80, monte: .03, trois: .55, des: 1, long: (x, y, X, Y, t) => boule(L, (x + X) / 2, (y + Y) / 2, 10, 30, 20, 7.5, t + .5), bout: (x, y, a, t) => boule(L, x, y, 26, 36, 22, 8, t + .3) };
    pousser(L, 292, 500, HAUT + .1 + L.v * L.j(.15), 92, 21, 5, .1, o); pousser(L, 290, 452, HAUT - .85, 74, 13, 4, .5, o); pousser(L, 296, 450, HAUT + .92, 76, 13, 4, .6, o);
  },
  feuille: `vec4 feuille(vec2 q, float t, float k){ float a = atan(q.x, -q.y), r = length(q), R = .34 + .62*pow(abs(cos(a*2.5)), 1.4)*(.72 + .28*cos(a)); float al = smoothstep(R, R - .14, r); vec3 c = t < .5 ? mix(uB*.30, uB, t*2.) : mix(uB, uC, (t - .5)*1.7); return vec4(c*(1. - .25*smoothstep(.12, 0., abs(q.x))), al); }`,
  chute: { nb: 46, zone: [40, 130, 480, 240], vitesse: 34, taille: 6, sol: 520 },
  fond: CIEL + MONTS + `vec3 ciel(vec2 p){ vec3 c = mix(uA*.9, uD*.80, smoothstep(0., 470., p.y)); vec2 l = p - vec2(420., 150.); float r = length(l); c += uD*exp(-r/80.)*.40; c = mix(c, mix(uD, uC, .5), smoothstep(37., 34., r)); float n = fbm(vec2(p.x*.005 + uT*.010, p.y*.020)); c = mix(c, uD*.95, smoothstep(.46, .8, n)*.4);
    for (float k = 0.; k < 4.; k++) { float y = 420. + 26.*k - mont(p.x + k*200., k + 1., 210. - 38.*k); if (p.y > y) c = mix(mix(uD*.66, uA*.62, (k + 1.)/4.5), uD*.72, smoothstep(0., 130., p.y - y)*.55); } return c; }
    void main(){ vec2 p = P; bool e = p.y > 508.; vec2 q = e ? vec2(p.x + 3.*sin(p.y*.35 - uT*1.4), 1016. - p.y) : p; vec3 c = ciel(q)*(e ? .72 : 1.); vec2 m = (q - vec2(292., 514.))/vec2(150., 30.); float h = 1. - length(m); if (h > 0.) c = mix(vec3(.10,.16,.07), mix(uB, uC, .4), step(.55, h2(floor(q/4.)))*.7)*(.55 + .7*h)*(e ? .55 : 1.); o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  devant: `void main(){ if (P.y < 508.) discard; float d = (P.y - 508.)/124.; vec3 c = uA*.75 + uC*.55*smoothstep(.68, .88, bruit(vec2(P.x*.02, P.y*.3 - uT*.6))); float a = length((P - uClic.xy)*vec2(1., 2.4)); c += uC*exp(-pow((a - uClic.z*120.)/6., 2.))*exp(-uClic.z*1.2); o = vec4(c, .30 + .45*d); }`,
});

arbre({
  id: 'saule', nom: 'The weeping willow', envie: 'I want a willow', autre: 'Grow another willow', teinte: '#a8e05f', pastille: 'b', eau: 520, voile: 1, trier: 1, vent: 10,
  palettes: { tendre: pal('Fresh green', [.03,.17,.20], [.20,.50,.12], [.82,1,.42], [.62,.92,.76]), brume: pal('Mist', [.10,.16,.26], [.22,.46,.40], [.80,1,.88], [.78,.88,1]), automne: pal('Autumn', [.20,.10,.10], [.74,.38,.05], [1,.90,.36], [1,.74,.48]), lune: pal('Moonlight', [.02,.04,.18], [.10,.28,.54], [.66,.94,1], [.60,.74,1]) },
  composer(L) {
    const rideau = (x, y, t, n) => { for (let i = 0; i < n; i++) { const X = x + L.j(26), Y = y + L.j(10), l = Math.min(505 - Y - 30 * L.r(), 90 + 270 * L.r()), c = L.r() * .55 + .08, cote = (X - 292) / 230; for (let d = 0; d < l; d += 7.5) { const f = d / l; L.feuille(X + cote * 26 * Math.sqrt(f) + L.j(2.5), Y + d, 7.6 - 2.6 * f, t + .3 + f * 1.8, L.j(.55), Math.min(1, c + .32 * f + L.j(.10)), 0, 11 * f); } } };
    const bois = [.17, .14, .10], o = { bois, tord: .2, ecart: .72, court: .74, monte: .05, trois: .7, des: 1, long: (x, y, X, Y, t) => rideau((x + X) / 2, (y + Y) / 2, t + .3, 2), bout: (x, y, a, t) => rideau(x, y, t, 3) };
    for (const d of [-30, 28]) L.branche([292, 478], [292 + d * .5, 500], [292 + d * 1.6, 518], 14, 2, bois, 0, .5);
    pousser(L, 292, 512, HAUT + L.v * L.j(.2), 120, 28, 4, 0, o); pousser(L, 288, 430, HAUT - .75, 90, 15, 3, .5, o); pousser(L, 296, 426, HAUT + .78, 92, 15, 3, .5, o);
  },
  feuille: `vec4 feuille(vec2 q, float t, float k){ float w = .36*sqrt(max(1. - q.y*q.y, 0.)); vec3 c = t < .5 ? mix(uB*.30, uB, t*2.) : mix(uB, uC, (t - .5)*1.8); return vec4(c, smoothstep(w, w - .14, abs(q.x))); }`,
  fond: CIEL + MONTS + `vec3 ciel(vec2 p){ vec3 c = mix(uA*.62, mix(uA, uD, .52), smoothstep(0., 520., p.y)) + etoiles(p, 9., .975)*smoothstep(260., 60., p.y)*.6; vec2 l = p - vec2(292., 220.); float r = length(l); c += uD*exp(-r*r/36000.)*.34; for (float k = 0.; k < 3.; k++) { float y = 516. - mont(p.x + 90.*k, k + 3., 150. - 40.*k); if (p.y > y) c = mix(mix(uD*.50, uA*.55, (k + 1.)/3.), uD*.5, smoothstep(0., 120., p.y - y)*.5); } return c; }
    void main(){ vec2 p = P; bool e = p.y > 520.; vec2 q = e ? vec2(p.x + 3.*sin(p.y*.35 - uT*1.2), 1040. - p.y) : p; vec3 c = ciel(q)*(e ? .8 : 1.); vec2 m = (q - vec2(292., 526.))/vec2(170., 26.); float h = 1. - length(m); if (h > 0.) c = mix(vec3(.03,.09,.05), uB*.7, h*.7)*(e ? .6 : 1.); o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  devant: `void main(){ if (P.y < 520.) discard; float d = (P.y - 520.)/112.; vec3 c = uA*.8 + uC*.5*smoothstep(.68, .88, bruit(vec2(P.x*.02, P.y*.3 - uT*.5))); float a = length((P - uClic.xy)*vec2(1., 2.4)); c += uC*exp(-pow((a - uClic.z*120.)/6., 2.))*exp(-uClic.z*1.2); o = vec4(c, .30 + .42*d); }`,
});

arbre({
  id: 'baobab', nom: 'The baobab', envie: 'I want a baobab', autre: 'Explore another savanna', teinte: '#ff8c3a', pastille: 'd', trier: 1, vent: 3,
  palettes: { feu: pal('Sunset', [.42,.05,.12], [.34,.30,.07], [1,.84,.30], [1,.44,.12]), rose: pal('Dawn', [.30,.14,.42], [.22,.34,.20], [1,.88,.74], [1,.52,.56]), sable: pal('Midday', [.10,.36,.52], [.30,.44,.12], [1,.96,.70], [.98,.74,.40]), nuit: pal('Night', [.02,.03,.18], [.08,.20,.30], [.86,.94,1], [.34,.40,.86]) },
  composer(L) {
    const B = [.40, .20, .14], sol = 548;
    for (const [d, w] of [[-92, 20], [-56, 24], [60, 24], [96, 18], [0, 26]]) L.branche([300 + d * .45, sol - 70], [300 + d * .7, sol - 26], [300 + d * 1.25, sol + 8], w, 5, B.map(v => v * .82), 0, .8);
    for (let i = 0; i < 9; i++) { const f = (i - 4) / 4; L.branche([300 + f * 62, sol], [300 + f * 74 + L.j(6), sol - 130], [300 + f * 40, sol - 262], 19, 13, B.map((v, c) => v * (1.05 - .45 * (f * .5 + .5) + L.j(.06)) + [.10, .03, 0][c] * (1 - f)), .1 + i * .03, 1.2); }
    for (let i = 0; i < 26; i++) { const f = L.j(1), y = sol - 20 - L.r() * 200; L.branche([300 + f * 62, y], [300 + f * 64 + L.j(4), y - 14], [300 + f * 60, y - 30 - 20 * L.r()], 1.6, .4, B.map(v => v * .5), .8, .8); }
    const o = { bois: B.map(v => v * .85), tord: .30, ecart: .80, court: .74, monte: -.05, trois: .5, affine: .60, bout: (x, y, a, t) => boule(L, x, y - 6, 24, 34, 12, 6, t) };
    for (const [x, a, l, w] of [[262, -1.15, 88, 21], [282, -.50, 86, 19], [302, .02, 78, 19], [320, .52, 88, 20], [338, 1.12, 90, 21]]) pousser(L, x, sol - 250, HAUT + a + L.v * L.j(.15), l, w, 3, 1, o);
  },
  feuille: `vec4 feuille(vec2 q, float t, float k){ vec3 c = t < .5 ? mix(uB*.35, uB, t*2.) : mix(uB, mix(uC, uD, .3), (t - .5)*1.5); return vec4(c, smoothstep(1., .75, length(q*vec2(1., 1.7)))); }`,
  fond: CIEL + MONTS + `void main(){ vec2 p = P; float h = 520.; vec3 c = mix(uA*.80, uD, smoothstep(0., h, p.y)); vec2 l = p - vec2(300., 372.); float r = length(l); c += uD*exp(-max(r - 150., 0.)/60.)*.35; c = mix(c, mix(uD, uC, clamp(.75 - l.y/300., 0., 1.))*1.02, smoothstep(152., 148., r)); float n = fbm(vec2(p.x*.004 + uT*.008, p.y*.030)); c = mix(c, mix(uA, uD, .5), smoothstep(.50, .72, n)*.60);
    for (float i = 0.; i < 9.; i++) { vec2 b = p - vec2(mod(90. + i*21. + uT*13. + 9.*sin(i*3.), 640.) - 30., 150. + 13.*abs(i - 4.) + 5.*sin(uT*.6 + i)); b.x = abs(b.x); float w = 3.5 + 3.*sin(uT*5. + i*1.7); c = mix(c, uA*.4, step(b.x, 10.)*smoothstep(1.7, .7, abs(b.y + w*sin(b.x*.33)))); }
    float y1 = 520. - mont(p.x, 2., 34.); if (p.y > y1) c = mix(uA, uD, .32)*.72;
    for (float i = 0.; i < 5.; i++) { float s = .5 + .35*h1(i + uGraine), x = 40. + i*128. + 30.*h1(i + 4.); vec2 q = (p - vec2(x, 524.))/s; float t = smoothstep(2.4, 1.2, abs(q.x - 5.*sin(q.y*.05)))*step(-48., q.y)*step(q.y, 0.), k = smoothstep(1., .86, length((q - vec2(0., -54.))/vec2(38. + 4.*sin(q.x*.4), 8. + 2.*sin(q.x*.7)))); c = mix(c, uA*.5, max(t, k)); }
    float y2 = 540. + 5.*sin(p.x*.02); if (p.y > y2) { float g = bruit(vec2(p.x*.5, p.y*.06)); c = mix(mix(uD, uA, .45)*.70, uA*.42, smoothstep(0., 90., p.y - y2)) + uD*.16*g; c *= 1. - .5*exp(-pow(length((p - vec2(300., 556.))/vec2(150., 15.)), 2.)); }
    o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  devant: `void main(){ float x = P.x/6., k = floor(x), h = 26. + 46.*h1(k + uGraine)*(.5 + .5*sin(k*.21)), d = 640. - P.y, s = (fract(x) - .5) - (d/h)*(d/h)*(.5*sin(uT*1.1 + k*.2) + 1.1*(h1(k + 3.) - .5)); float a = step(d, h)*smoothstep(.36, .16, abs(s)/(1.05 - d/h)); o = vec4(mix(uA*.34, uD*.55, d/90.), a); }`,
});

arbre({
  id: 'palmier', nom: 'Palm trees', envie: 'I want palm trees', autre: 'Try another island', teinte: '#ff7eb0', pastille: 'd', vent: 12,
  palettes: { tropique: pal('Sunset', [.24,.05,.38], [.10,.34,.20], [1,.86,.44], [1,.34,.42]), lagon: pal('Lagoon', [.02,.34,.60], [.12,.52,.20], [1,.98,.80], [.48,.92,.94]), miami: pal('Neon', [.10,.02,.36], [.06,.46,.56], [.50,1,.96], [1,.22,.76]), braise: pal('Ember', [.28,.03,.05], [.24,.30,.06], [1,.80,.36], [1,.42,.10]) },
  composer(L) {
    const palmier = (x, y, X, Y, s, t) => {
      const mx = x + (X - x) * .15, my = (y + Y) / 2, B = [.36, .22, .17], P = f => [(1 - f) ** 2 * x + 2 * f * (1 - f) * mx + f * f * X, (1 - f) ** 2 * y + 2 * f * (1 - f) * my + f * f * Y];
      L.branche([x, y], [mx, my], [X, Y], 10 * s, 6 * s, B, t, 1.5); for (let i = 1; i < 26; i++) { const [a, b] = P(i / 26), w = (10.5 - 4 * i / 26) * s; L.branche([a - w, b + 2], [a, b + 4], [a + w, b + 1], 1.3, 1.3, B.map(v => v * .55), t + 1.4 * i / 26, .2); }
      for (let i = 0; i < 11; i++) {
        const f = i / 10, a = -Math.PI * 1.06 + f * Math.PI * 1.12 + L.j(.07), l = (118 + 24 * L.r()) * s, ex = X + Math.cos(a) * l, chute = (16 + 50 * Math.abs(Math.cos(a))) * s, ey = Y + Math.sin(a) * l * .62 + chute, cx = X + Math.cos(a) * l * .55, cy = Y + Math.sin(a) * l * .75 - 24 * s, T = t + 1.3 + L.r() * .3, cl = .65 + .7 * L.r();
        L.branche([X, Y], [cx, cy], [ex, ey], 2.4 * s, .7, [.40, .46, .18], T, .9);
        for (let k = 3; k < 27; k++) { const u = k / 27, px = (1 - u) ** 2 * X + 2 * u * (1 - u) * cx + u * u * ex, py = (1 - u) ** 2 * Y + 2 * u * (1 - u) * cy + u * u * ey, dx = 2 * (1 - u) * (cx - X) + 2 * u * (ex - cx), dy = 2 * (1 - u) * (cy - Y) + 2 * u * (ey - cy), n = Math.hypot(dx, dy) || 1, w = (7 + 23 * Math.sin(Math.PI * Math.min(1, u * .9 + .12))) * s;
          for (const c of [-1, 1]) { const vx = dx / n * .62 - c * dy / n * .72, vy = dy / n * .62 + c * dx / n * .72 + .35; L.branche([px, py], [px + vx * w * .55, py + vy * w * .5], [px + vx * w, py + vy * w + 7 * s], 2.6 * s, .3, [.12 * cl + .16 * u, (.32 + (c < 0 ? .14 : 0)) * cl + .10 * u, .17 * cl], T + u * .7, .4); } }
      }
      for (const [a, b] of [[-7, 8], [6, 10], [0, 14]]) L.feuille(X + a * s, Y + b * s, 8 * s, t + 2, 0, .5, 1);
    };
    palmier(470, 560, 424 + L.v * L.j(30), 262, .74, .5); palmier(86, 566, 118 + L.v * L.j(30), 300, .62, .7); palmier(250, 590, 316 + L.v * L.j(40), 168, 1.12, 0);
  },
  feuille: `vec4 feuille(vec2 q, float t, float k){ float r = length(q); return vec4(vec3(.34,.18,.09)*(1.3 - .6*r + .5*smoothstep(.6, 0., length(q + vec2(.3, .35)))), smoothstep(1., .85, r)); }`,
  fond: CIEL + MONTS + `void main(){ vec2 p = P; float h = 452.; vec3 c = mix(uA, uD, smoothstep(20., h, p.y)); c += etoiles(p, 9., .975)*smoothstep(240., 40., p.y); vec2 s = vec2(292., 372.); float r = length(p - s); c += mix(uD, uC, .5)*exp(-r/120.)*.45; vec3 so = mix(uD, uC, clamp(.9 - (p.y - s.y)/170., 0., 1.)); float ba = step(.0, sin((p.y - 330.)*.23 + .6)) + step(p.y, 366.); c = mix(c, so*1.05, smoothstep(98., 95., r)*clamp(ba, 0., 1.)); float n = fbm(vec2(p.x*.005 + uT*.010, p.y*.028 + 3.)); c = mix(c, mix(uD, uC, .35), smoothstep(.50, .78, n)*.45*smoothstep(430., 200., p.y));
    float y = h - max(mont(p.x*1.3, 4., 70.) - 24., 0.); if (p.y > y) c = mix(uA, uD, .42)*.72;
    if (p.y > h) { float d = p.y - h; c = mix(mix(uD, uA, .35)*.85, mix(uA, uB, .35)*.75, smoothstep(0., 120., d)); float v = bruit(vec2(p.x*.02/(1. + d*.01), d*.45 - uT*.8)); c += mix(uD, uC, .6)*smoothstep(.45, .85, v)*exp(-pow((p.x - s.x)/(50. + d*.8), 2.))*.95 + uC*.10*smoothstep(.70, .9, v); }
    float pl = 556. + 14.*sin(p.x*.011 + 1.) + 4.*sin(uT*.7); if (p.y > pl) { c = mix(uC*.80, uD*.70, .35 + .3*smoothstep(0., 70., p.y - pl))*(.80 + .10*h2(floor(p/3.))); c = mix(c, vec3(1.), exp(-pow((p.y - pl - 3.)/3.5, 2.))*.85); c *= 1. - .38*exp(-pow(length((p - vec2(300., 594.))/vec2(110., 8.)), 2.)); }
    o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

arbre({
  id: 'sapin', nom: 'The Christmas tree', envie: 'I want a Christmas tree', autre: 'Decorate another tree', teinte: '#ffd36b', pastille: 'd', vent: 3, astuce: 'Click to shake off the snow, move the mouse to change the wind.',
  palettes: { noel: pal('Christmas', [.03,.07,.24], [.05,.32,.17], [1,.96,.84], [1,.66,.18]), glace: pal('Ice', [.02,.12,.28], [.06,.34,.44], [.90,1,1], [.40,.86,1]), rubis: pal('Ruby', [.16,.03,.14], [.04,.28,.20], [1,.92,.88], [1,.24,.26]), aurore: pal('Aurora', [.02,.10,.18], [.05,.30,.22], [.92,1,.92], [.36,1,.62]) },
  composer(L) {
    L.branche([288, 556], [288, 520], [288, 470], 15, 12, [.26, .15, .10], 0, .6); const N = 15;
    for (let k = 0; k < N; k++) { const f = k / (N - 1), y = 470 - 350 * f, W = 172 * (1 - f) ** .88 + 13, T = .3 + f * 1.4, m = 15 - Math.floor(f * 8);
      for (let i = 0; i < m; i++) { const u = m > 1 ? i / (m - 1) * 2 - 1 : 0, ex = 288 + u * W, prof = Math.sqrt(1 - u * u * .92), ey = y + 34 * prof * (1 - f * .6) + 12 + L.j(5), cx = 288 + u * W * .55, cy = y - 10, cl = .55 + .55 * prof + L.j(.12);
        const pas = 13; for (let q = 1; q <= pas; q++) { const v = q / pas, x = (1 - v) ** 2 * 288 + 2 * v * (1 - v) * cx + v * v * ex, Y = (1 - v) ** 2 * y + 2 * v * (1 - v) * cy + v * v * ey, lo = 17 * (1 - f * .45) * (1.05 - .4 * v); for (const c of [-1, 0, 1]) { const a = Math.atan2(ey - y, (ex - 288) || .1) + c * .75 + L.j(.2) + .1; L.branche([x, Y], [x + Math.cos(a) * lo * .5, Y + Math.sin(a) * lo * .5], [x + Math.cos(a) * lo, Y + Math.sin(a) * lo + 5], 2.5, .3, [.05 * cl + .02, (.25 + .11 * v) * cl, .16 * cl], T + v * .3, .4); } }
        for (let q = 0; q < 4; q++) L.feuille(ex + (288 - ex) * q * .07 + L.j(4), ey - 5 + L.j(3) - q * 2.4, 8.5 - q * .7, T + 1.2, 0, .5 + .5 * prof, 1);
        if ((i + k) % 2 === 0) L.feuille(288 + u * W * (.72 + .2 * L.r()), y + (ey - y) * .8 + 6, 19, T + 1.5, 0, L.r(), 2);
        if ((i * 3 + k) % 5 === 1) L.feuille(288 + u * W * .82, ey + 10, 8.5, T + 1.4, 0, L.r(), 3); } }
    L.feuille(288, 104, 32, 2.2, 0, 1, 4);
  },
  feuille: `vec4 feuille(vec2 q, float t, float k){ float r = length(q); if (k < .5) return vec4(uC, smoothstep(1., .2, r)*.85);
    if (k < 1.5) return vec4(mix(uA*1.6 + .18, vec3(.92,.96,1.), clamp(.62 - q.y*.7, 0., 1.))*(.55 + .45*t), smoothstep(1., .7, length(q*vec2(1., 1.7))));
    if (k < 2.5) { float b = .55 + .45*sin(uT*(1.4 + 2.*t) + t*50.); vec3 c = t < .34 ? uD : t < .67 ? uC : mix(uD, vec3(1., .35, .30), .6); return vec4(c*(.7 + .8*b*smoothstep(.45, 0., r)), max(smoothstep(.34, .22, r), exp(-r*r*7.)*.62*b)*step(r, 1.)); }
    if (k < 3.5) { vec3 c = t < .5 ? uD*.75 : vec3(.72,.08,.12); return vec4(c*(1.15 - .8*length(q - vec2(-.3, -.3))) + smoothstep(.28, 0., length(q + vec2(.35, .38)))*.8, smoothstep(1., .88, r)); }
    float a = atan(q.x, -q.y), R = .30 + .30*pow(abs(cos(a*2.5)), 3.); return vec4(mix(uC, uD, r), max(smoothstep(R, R - .07, r), .75*exp(-r*r*6.)*(.8 + .2*sin(uT*2.))*step(r, 1.))); }`,
  chute: { nb: 170, zone: [-60, -20, 700, 640], vitesse: 46, taille: 3.4, sol: 640 },
  fond: CIEL + MONTS + `void main(){ vec2 p = P; vec3 c = mix(uA*.7, mix(uA, uD, .20), smoothstep(0., 480., p.y)) + etoiles(p, 8., .955)*smoothstep(400., 200., p.y); vec2 l = p - vec2(470., 96.); c = mix(c, uC*.95, smoothstep(27., 25., length(l))) + uC*exp(-length(l)/60.)*.25; c += uD*exp(-dot(p - vec2(288., 330.), p - vec2(288., 330.))/42000.)*.16;
    for (float k = 0.; k < 3.; k++) { float y = 520. + 14.*k - mont(p.x + 150.*k, k + 2., 170. - 50.*k); if (p.y > y) { c = mix(uA*1.5 + .05, uA*1.0 + .16*uC, k/2.5)*(.62 + .16*k); float x = p.x/(15. + 5.*k), i = floor(x), H = (34. + 26.*h1(i + k*7.)), d = p.y - y; vec2 q = vec2(abs(fract(x) - .5), 0.); } float x = p.x/(17. + 6.*k) + k*.3, i = floor(x), H = (30. + 26.*h1(i + k*7.))*(1. + .2*k), yy = 520. + 14.*k - mont((i + .5)*(17. + 6.*k) + 150.*k, k + 2., 170. - 50.*k) + 6., v = (yy - p.y)/H; if (v > 0. && v < 1.) { float w = (1. - v)*.46*(.72 + .28*fract(v*4.)); c = mix(c, mix(uA*.75 + uB*.16, uC*.5, step(fract(v*4.), .24)*.55), smoothstep(w, w - .08, abs(fract(x) - .5))); } }
    vec2 m = p - vec2(104., 520.); float mu = step(abs(m.x), 40.)*step(-34., m.y)*step(m.y, 6.), to = step(abs(m.x), 52. - (-34. - m.y)*1.5)*step(m.y, -32.)*step(-68., m.y); c = mix(c, vec3(.20,.10,.08), mu); c = mix(c, vec3(.85,.90,1.)*.85, to); vec2 f = vec2(abs(m.x) - 18., m.y + 16.); c = mix(c, vec3(1.,.72,.30)*1.1, step(abs(f.x), 8.)*step(abs(f.y), 8.)*step(.8, abs(f.x))*step(.8, abs(f.y))); c += vec3(1.,.6,.2)*exp(-length(m + vec2(0., 12.))/42.)*.35; vec2 u = p - vec2(130., 452.); u.x += 9.*sin(u.y*.05 + uT*.7) - u.y*.15; c += .28*uC*smoothstep(0., -14., u.y)*smoothstep(-130., -10., u.y)*exp(-pow(u.x/(5. - u.y*.10), 2.))*step(u.y, 0.);
    float y = 536. + 9.*sin(p.x*.012 + 2.); if (p.y > y) { c = mix(vec3(.80,.88,1.)*.80, uA*2. + .10, smoothstep(0., 120., p.y - y)); c += uD*exp(-pow(length((p - vec2(288., 562.))/vec2(190., 26.)), 2.))*.40; c += .3*step(.988, h2(floor(p/3.)))*(.5 + .5*sin(uT*2. + p.x)); } o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

arbre({
  id: 'glycine', nom: 'The wisteria', envie: 'I want a wisteria', autre: 'Grow another wisteria', teinte: '#b48cff', pastille: 'b', trier: 1, vent: 9,
  palettes: { mauve: pal('Mauve', [.10,.08,.30], [.42,.20,.86], [.92,.80,1], [1,.72,.88]), rose: pal('Pink', [.20,.07,.24], [.92,.28,.60], [1,.88,.94], [1,.78,.62]), blanche: pal('White', [.03,.18,.22], [.50,.72,.62], [1,1,.92], [.78,1,.82]), bleue: pal('Blue', [.02,.07,.30], [.12,.30,.96], [.74,.92,1], [.66,.70,1]) },
  composer(L) {
    const grappe = (x, y, l, t) => { const c = L.r() * .25; for (let d = 0; d < l; d += 3.4) { const f = d / l, w = 12.5 * Math.pow(1 - f, .75) + 1.5; L.feuille(x + L.j(w), y + d, 5.6 - 2.4 * f, t + f * 1.4, L.r() * 6.28, Math.max(0, Math.min(1, .92 - .72 * f + L.j(.16) - c)), 0, 9 * f + 1); } };
    const bois = [.24, .15, .14], bout = (x, y, a, t) => { for (let i = 0; i < 4; i++) grappe(x + L.j(24), y + L.j(8), 62 + 105 * L.r(), t + .2 + L.r() * .5); boule(L, x, y - 9, 9, 30, 10, 6.5, t, { type: 1 }); };
    const o = { bois, tord: .28, ecart: .74, court: .78, monte: -.10, trois: .5, des: 1, long: (x, y, X, Y, t) => { grappe((x + X) / 2, (y + Y) / 2, 50 + 90 * L.r(), t + .5); boule(L, (x + X) / 2, (y + Y) / 2 - 6, 6, 26, 9, 6.5, t + .3, { type: 1 }); }, bout };
    L.branche([452, 540], [420, 440], [438, 330], 24, 17, bois, 0, .8); L.branche([474, 542], [476, 430], [430, 322], 15, 9, bois.map(v => v * .8), .1, .8); L.branche([430, 540], [456, 470], [446, 400], 11, 8, bois.map(v => v * 1.2), .1, .7);
    pousser(L, 438, 336, HAUT - .62 + L.v * L.j(.15), 100, 17, 3, .6, o); pousser(L, 432, 330, HAUT - 1.18, 122, 15, 3, .7, o); pousser(L, 440, 330, HAUT + .5, 80, 13, 3, .7, o); pousser(L, 380, 262, HAUT - 1.3, 130, 11, 3, 1, o);
  },
  feuille: `vec4 feuille(vec2 q, float t, float k){ if (k > .5) { float w = .42*sqrt(max(1. - q.y*q.y, 0.)); return vec4(mix(vec3(.10,.26,.12), vec3(.52,.72,.26), t), smoothstep(w, w - .14, abs(q.x))); } float r = length(q); vec3 c = t < .5 ? mix(uB*.45, uB, t*2.) : mix(uB, uC, (t - .5)*1.9); return vec4(c*(1.1 - .35*r) + uD*.25*smoothstep(.4, 0., length(q - .25)), smoothstep(1., .7, r*(1. + .18*cos(atan(q.y, q.x)*4.)))); }`,
  chute: { nb: 40, zone: [20, 200, 520, 200], vitesse: 26, taille: 3.6, sol: 590 },
  fond: CIEL + MONTS + `
    vec3 pont(vec2 p, vec3 c){ float x = p.x - 200., a = 486. + x*x*.0011*.9; vec3 r = vec3(.74,.12,.12); float in_ = step(abs(x), 214.); float ta = in_*smoothstep(7., 5., abs(p.y - a - 6.)), ma = in_*smoothstep(3.4, 2., abs(p.y - a + 34.)), mi = in_*smoothstep(2.4, 1.2, abs(p.y - a + 17.)), po = in_*step(a - 34., p.y)*step(p.y, a + 4.)*smoothstep(3.2, 2., abs(mod(x + 24., 48.) - 24.)), pi = in_*step(a, p.y)*step(p.y, 548.)*smoothstep(5., 3.6, abs(mod(x + 72., 144.) - 72.))*step(abs(x), 150.); c = mix(c, r*.45, pi); return mix(c, r*(.72 + .5*smoothstep(4., -4., p.y - a - 6.)), max(max(ta, ma), max(mi, po))); }
    vec3 ciel(vec2 p){ vec3 c = mix(uA*.85, mix(uA, uD, .62), smoothstep(0., 520., p.y)); vec2 l = p - vec2(150., 190.); c += uD*exp(-dot(l, l)/26000.)*.40; for (float k = 0.; k < 3.; k++) { float y = 520. - mont(p.x + 130.*k, k + 6., 190. - 50.*k); if (p.y > y) c = mix(mix(uD*.62, uA*.72 + uB*.10, (k + 1.)/3.), uD*.68, smoothstep(0., 120., p.y - y)*.5); } return pont(p, c); }
    void main(){ vec2 p = P; bool e = p.y > 548.; vec2 q = e ? vec2(p.x + 3.*sin(p.y*.35 - uT*1.2), 1096. - p.y) : p; vec3 c = ciel(q); if (e) { c = mix(c, uA, .35)*.85 + uC*.22*smoothstep(.66, .88, bruit(vec2(p.x*.02, p.y*.3 - uT*.5))); c = mix(c, uB*1.1, step(.93, h2(floor(p/4.) + floor(uGraine)))*.7*smoothstep(548., 580., p.y)); } vec2 m = (p - vec2(470., 566.))/vec2(170., 40.); float h = 1. - length(m); if (h > 0.) c = mix(vec3(.05,.13,.08), mix(vec3(.24,.40,.16), uB, step(.8, h2(floor(p/4.)))*.7), h*1.3);
    vec2 k = p - vec2(536., 560.); float la = max(max(step(abs(k.x), 5.)*step(-58., k.y)*step(k.y, 0.), step(abs(k.x), 13.)*step(abs(k.y + 72.), 13.)), step(abs(k.x), 24. + (k.y + 86.)*.9)*step(abs(k.y + 91.), 8.)); c = mix(c, uA*.5 + .10, la); c = mix(c, vec3(1.,.80,.42)*1.1, step(abs(k.x), 7.)*step(abs(k.y + 72.), 8.)); c += vec3(1.,.66,.28)*exp(-length(k + vec2(0., 72.))/34.)*.45; o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

arbre({
  id: 'bonsai', nom: 'The bonsai', envie: 'I want a bonsai', autre: 'Shape another bonsai', teinte: '#6fd08c', pastille: 'b', trier: 1, vent: 2.5,
  palettes: { pin: pal('Pine', [.05,.12,.12], [.08,.36,.16], [.70,.96,.46], [1,.72,.40]), fleurs: pal('In bloom', [.14,.06,.14], [.92,.30,.52], [1,.88,.92], [1,.68,.60]), erable: pal('Maple', [.15,.06,.05], [.86,.14,.05], [1,.68,.24], [1,.62,.34]), jade: pal('Jade', [.02,.12,.20], [.04,.44,.46], [.66,1,.88], [.56,.88,1]) },
  composer(L) {
    const B = [.40, .24, .17], v = L.v, T = [[296, 488], [340, 430], [262 + v * L.j(30), 352], [330 + v * L.j(36), 268], [282 + v * L.j(40), 196]];
    for (let i = 0; i < 4; i++) { const [a, b] = T[i], [c, d] = T[i + 1], w = [27, 19, 12, 7][i], W = [19, 12, 7, 3][i], m = [(a + c) / 2 + (i % 2 ? -24 : 24), (b + d) / 2 + 8]; L.branche([a, b], m, [c, d], w, W, B, i * .4, .5); for (let k = 0; k < 7; k++) { const s = L.j(.7); L.branche([a + s * w, b], [m[0] + s * w * .85, m[1]], [c + s * W, d], 1.5, .8, B.map(x => x * (k % 2 ? .55 : 1.35)), i * .4 + .1, .5); } }
    for (const d of [-52, -30, 34, 58]) L.branche([296 + d * .3, 466], [296 + d * .7, 484], [296 + d * 1.25, 497], 11, 3, B, 0, .5);
    const nuage = (x, y, w, h, t) => { boule(L, x, y, Math.round(w * 4.4), w, h, 7, t); for (let i = 0; i < w * 1.1; i++) { const u = L.j(1); L.feuille(x + u * w * .95, y + h * (.55 + .4 * L.r()) * Math.sqrt(1 - u * u * .8), 7, t + L.r(), L.r() * 6, .06 + .2 * L.r()); } };
    for (const [i, dx, dy, w, h] of [[2, -104, 2, 72, 25], [1, 106, -34, 76, 26], [3, 96, 6, 62, 23], [3, -92, -30, 58, 22], [4, 0, -26, 74, 32], [2, 60, -38, 40, 17]]) { const [x, y] = T[i], X = x + dx * (1 + v * L.j(.2)), Y = y + dy; L.branche([x, y], [x + dx * .5, y + dy * .2 - 10], [X, Y + 8], 7, 3, B.map(q => q * .85), .4 * i + .2, .6); nuage(X, Y, w, h, .4 * i + .7); }
  },
  feuille: `vec4 feuille(vec2 q, float t, float k){ float a = atan(q.y, q.x), r = length(q), R = .62 + .38*cos(a*5.); vec3 c = t < .5 ? mix(uB*.28, uB, t*2.) : mix(uB, uC, (t - .5)*1.7); return vec4(c, smoothstep(R, R - .3, r)); }`,
  chute: { nb: 12, zone: [150, 200, 300, 200], vitesse: 24, taille: 5, sol: 556 },
  fond: CIEL + MONTS + `void main(){ vec2 p = P, l = p - vec2(292., 286.); float r = length(l); vec3 mur = uA*(.62 + .10*bruit(p*.05))*(1. - .3*smoothstep(200., 420., r)) + uD*.20*exp(-max(r - 224., 0.)/34.); vec3 c = mix(mix(uD, uC, .55)*.95, uD*.62, smoothstep(80., 500., p.y)); float R = length(p - vec2(372., 190.)); c = mix(c, vec3(1.,.97,.90), smoothstep(36., 33., R)*.85); for (float k = 0.; k < 3.; k++) { float y = 470. + 10.*k - mont(p.x + 170.*k, k + 11., 250. - 70.*k); if (p.y > y) c = mix(mix(uD*.62, uA*1.5 + uB*.2, (k + 1.)/3.2), uD*.78, smoothstep(0., 110., p.y - y)*.6); }
    float n = fbm(vec2(p.x*.006 + uT*.015, p.y*.03)); c = mix(c, mix(uD, uC, .6)*.85, smoothstep(.45, .8, n)*.45); // On wide screens: the sliding paper doors on each side of the round window.
    float ex = abs(p.x - 292.) - 318.; if (ex > 0.) { float m = mod(ex, 236.), h = p.y - 40.; vec2 q = vec2(mod(m - 14., 52.), mod(h, 73.)); bool papier = m > 14. && m < 222. && h > 0. && p.y < 470.; vec3 bois = vec3(.17,.10,.07)*(.8 + .4*bruit(vec2(p.x*.5, p.y*.02))) + uD*.05*exp(-ex/90.); vec3 pa = (mix(uD, uC, .45)*(.20 + .16*exp(-ex/150.)) + uA*.5)*(.86 + .20*fbm(p*vec2(.03, .012) + 7.)); float bras = fbm(vec2(p.x*.012, p.y*.03 + uT*.02)); pa *= 1. - .30*smoothstep(.48, .62, bras); if (papier && (q.x < 2.6 || q.y < 2.6)) pa = bois*1.1; mur = papier ? pa : p.y >= 470. && m > 14. && m < 222. ? bois*(1.15 - .3*step(.94, fract(m/52.))) : bois*.8; }
    c = mix(mur, c, smoothstep(222., 219., r)); c = mix(c, vec3(.26,.15,.10)*(1.1 + .3*sin(atan(l.y, l.x)*40.)*.1), smoothstep(4.5, 3., abs(r - 226.)));
    if (p.y > 552.) { float d = p.y - 552.; c = mix(vec3(.30,.17,.11), vec3(.12,.06,.05), min(d/80., 1.))*(.8 + .3*bruit(vec2(p.x*.02, p.y*.7))); c += uD*.12*exp(-d/14.); } c *= 1. - .45*exp(-pow(length((p - vec2(296., 560.))/vec2(150., 9.)), 2.)); o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  devant: `void main(){ vec2 p = P - vec2(296., 524.); float w = 122. - max(p.y + 24., 0.)*.42, a = smoothstep(1.5, 0., abs(p.x) - w)*step(-24., p.y)*step(p.y, 28.); vec3 c = mix(uB*.55 + uA*.5, uA*.7, smoothstep(-24., 28., p.y))*(1.15 - .8*pow(abs(p.x)/w, 2.)); c += uC*.25*exp(-pow((p.x + 58.)/16., 2.)); float bo = step(p.y, -13.)*step(-28., p.y)*smoothstep(1.5, 0., abs(p.x) - 130.); c = mix(c, uB*.6 + uA*.5 + .10*step(p.y, -24.), bo); float pi = step(28., p.y)*step(p.y, 36.)*step(abs(abs(p.x) - 74.), 16.); c = mix(c, uA*.5, pi); float mo = smoothstep(1., .9, length(vec2(p.x/118., (p.y + 28.)/13.)))*step(p.y, -28.); vec3 mg = mix(vec3(.10,.22,.07), vec3(.40,.60,.20), h2(floor(P/3.))); o = vec4(mix(c, mg, mo), max(max(a, bo), max(pi, mo))*smoothstep(0., .8, uT)); }`,
});

arbre({
  id: 'bouleau', nom: 'The birch forest', envie: 'I want birches', autre: 'Walk farther', teinte: '#ffd04a', pastille: 'b', vent: 5,
  palettes: { or: pal('Gold', [.10,.16,.24], [1,.62,.05], [1,.92,.44], [1,.84,.52]), vert: pal('Summer', [.04,.20,.18], [.28,.66,.12], [.84,1,.44], [.84,1,.70]), rouge: pal('Flame', [.20,.08,.18], [.95,.24,.06], [1,.70,.28], [1,.60,.44]), hiver: pal('Frost', [.10,.16,.36], [.46,.66,.94], [.94,.99,1], [.74,.84,1]) },
  // The forest goes on beyond each side of the frame, for wide screens.
  composer(L) {
    for (const cote of [0, -1, 1]) for (let k = 0; k < 4; k++) {
      const n = [9, 6, 4, 3][k], w = [5, 9, 15, 25][k], cl = [.34, .54, .76, .96][k], sol = [470, 498, 540, 640][k];
      for (let i = 0; i < n; i++) {
        const x = k === 3 ? [52, 236, 520][i] + L.v * L.j(40) + cote * (600 + 40 * L.r()) : (i + .5 + L.j(.32)) / n * 600 - 12 + cote * 600, X = x + L.j(26), T = .1 + k * .15 + L.r() * .3, bl = [.94, .93, .88].map((v, c) => v * cl + [.10, .16, .22][c] * (1 - cl));
        { const g = 390 / (sol + 30), hx = X + (X - x) * g; L.branche([x, sol], [(x + hx) / 2 + L.j(8), (sol - 420) / 2], [hx, -420], w, w * .55, bl, T, 1.2); }
        for (let q = 0; q < 26; q++) { const f = L.r(), y = sol - f * (sol + 20), cx = x + (X - x) * f, s = L.r() < .5 ? -1 : 1, l = w * (.5 + 1.1 * L.r()); L.branche([cx + s * w * .92, y], [cx + s * (w - l * .5), y + 1.5], [cx + s * (w - l), y + L.j(2)], (.8 + 2.2 * L.r()) * (.4 + w / 25), .3, [.13, .11, .12], T + f + .1, .3); }
        for (let q = 0; q < 5; q++) { const y = 60 + 260 * L.r(), f = 1 - y / sol, bx = x + (X - x) * f, s = L.r() < .5 ? -1 : 1, l = 50 + 60 * L.r(); L.branche([bx, y], [bx + s * l * .5, y - 26], [bx + s * l, y - 34 + L.j(20)], w * .16 + .6, .5, [.20, .15, .15].map(v => v * (.6 + cl * .5)), T + f, .6); }
      }
      for (let i = 0; i < [420, 380, 330, 260][k]; i++) { const y = -10 + 330 * Math.pow(L.r(), 1.5), t = Math.min(1, Math.max(0, [.22, .42, .60, .78][k] + L.j(.24))); L.feuille(L.r() * 640 - 32 + cote * 640, y, [4.5, 6, 8, 10.5][k], .8 + k * .2 + L.r() * 1.2, L.r() * 6.28, t, 0, 2 + k); }
      if (!cote) for (let i = 0; i < [200, 170, 140, 90][k]; i++) L.feuille(L.r() * 640 - 32, -10 - 420 * L.r(), [4.5, 6, 8, 10.5][k], .8 + k * .2 + L.r() * 1.2, L.r() * 6.28, Math.min(1, Math.max(0, [.22, .42, .60, .78][k] + L.j(.24))), 0, 2 + k);   // higher up, for phones held upright
    }
  },
  feuille: `vec4 feuille(vec2 q, float t, float k){ float w = .62*sqrt(max(1. - q.y*q.y, 0.))*(1. - .35*q.y); vec3 c = t < .5 ? mix(uB*.42, uB, t*2.) : mix(uB, uC, (t - .5)*1.7); return vec4(c*(1. - .3*smoothstep(.10, 0., abs(q.x))), smoothstep(w, w - .16, abs(q.x))); }`,
  chute: { nb: 60, zone: [-40, 60, 660, 300], vitesse: 40, taille: 6.5, sol: 600 },
  fond: CIEL + `void main(){ vec2 p = P; vec3 c = mix(mix(uA, uD, .30), mix(uA, uD, .72), smoothstep(0., 440., p.y)); vec2 l = p - vec2(350., 300.); c += uD*exp(-dot(l, l)/30000.)*.42; float f = step(.5, bruit(vec2(p.x*.09, 1.)))*.16; c = mix(c, uA, f*smoothstep(460., 200., p.y)); c = mix(c, uB*.75, smoothstep(.42, .72, fbm(p*.02))*smoothstep(330., 60., p.y)*.6);
    float y = 462. + 6.*sin(p.x*.02); if (p.y > y) { float d = min((p.y - y)/170., 1.15); vec2 g = floor(p/(3. + 5.*d)); float n = h2(g); c = mix(mix(uB, uD, .45)*.80, uB*.50, d)*(.62 + .55*n); float x = abs(p.x - 330. - 60.*sin(d*3.)); c = mix(c, mix(uD, vec3(.45,.34,.24), .55)*.85, smoothstep(26. + 90.*d, 10. + 60.*d, x)*.75); } o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  devant: `void main(){ vec2 q = rot(-.5)*(P - vec2(350., -60.)); float r = pow(bruit(vec2(atan(q.x, q.y)*9. + uT*.05, uT*.12)), 2.5); vec3 c = mix(uD, uC, .5); o = vec4(c, r*.55*smoothstep(640., 100., P.y)*smoothstep(1., 3., uT)); }`,
});
}
