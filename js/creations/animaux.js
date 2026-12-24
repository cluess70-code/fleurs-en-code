// Créations : sept animaux. Chacun décrit son squelette, son pelage et son décor ; js/faune.js fait le reste.
{
const { pal, CIEL } = FLORE, { bete } = FAUNE;
const MONT = `float mont(float x, float k, float h){ return h*(.55*bruit(vec2(x*.006 + k*9. + uGraine, k)) + .30*bruit(vec2(x*.018 + k*5., k)) + .15*bruit(vec2(x*.05, k))); }
vec3 lune(vec2 p, vec2 m, float R, vec3 c, vec3 t){ float r = length(p - m); c += t*(exp(-max(r - R, 0.)/(R*.35))*.20 + exp(-max(r - R, 0.)/(R*1.6))*.14); return mix(c, t*(.80 + .20*bruit((p - m)*5./R)), smoothstep(R, R - 2., r)); }
`;
const HALO = 'vec4 grain(vec2 q, float k){ float r = dot(q, q); if (r > 1.) return vec4(0.); return vec4(mix(uD, uC, k), exp(-r*4.)*(1. - r)); }';
const POUSSIERE = { nb: 60, place: `void place(float i, inout vec2 p, inout vec2 s, inout float an, inout float a, inout float k){ float z = h1(i + 3.); p = vec2(mod(h1(i)*640. + uT*(4. + 10.*z), 640.) - 32., mod(h1(i + 1.)*640. - uT*(5. + 9.*z), 640.)) + 8.*vec2(sin(uT + i), 0.); s = vec2(1.6 + 3.4*z); a = .55*(.5 + .5*sin(uT*1.3 + i*4.)); k = h1(i + 8.); }`, grain: HALO };

bete({
  id: 'lion', nom: 'The lion', envie: 'I want a lion', autre: 'Explore another savanna', teinte: '#ffb04a', pastille: 'b', astuce: 'Its eyes follow you. Click to send the wind through its mane.',
  palettes: { fauve: pal('Tawny', [.34,.08,.10], [.86,.44,.10], [1,.86,.60], [1,.58,.18]), blanc: pal('White lion', [.12,.20,.38], [.80,.74,.66], [1,.98,.94], [.62,.82,1]), feu: pal('Fiery', [.30,.02,.05], [.95,.20,.03], [1,.76,.30], [1,.42,.10]), nuit: pal('Night', [.05,.06,.24], [.36,.34,.72], [.80,.86,1], [.56,.66,1]) },
  nb: 21000, vue: { x: 288, y: 300, ech: 1.95, lacet: -.10 }, cou: [0, -10, -30], amb: .40,
  os(L) {
    const c = (t = 1) => ({ tete: t });
    L.os([0, 12, -4], [0, 12, -8], 55, 55, { ...c(), zone: 1, poids: 1.7 }); L.os([0, 24, 34], [0, -6, 58], 20, 15, { ...c(), zone: 1, poids: 2.6 }); L.os([0, -36, 38], [0, -40, 36], 16, 15, { ...c(), zone: 2, poids: 2 });
    L.deux(s => { L.os([s * 26, -14, 20], [s * 22, -20, 24], 29, 25, { ...c(), zone: 1, poids: 1.6 }); L.os([s * 12, -19, 54], [s * 13, -23, 52], 16, 15, { ...c(), zone: 2, poids: 3 }); L.os([s * 47, 56, 4], [s * 57, 70, 4], 18, 16, { ...c(), zone: 3, k: 4, e: [1, 1, .6], poids: 2.6 }); });
    L.os([0, 8, -38], [0, 0, -40], 78, 78, { zone: 4, tete: .85, k: 2, poids: 2.2 }); L.os([0, -70, -30], [0, -200, -30], 72, 96, { zone: 5, k: 14, poids: 1.1 });
  },
  peau(p) {
    const { x, y, z, zone, r } = p, ax = Math.abs(x);
    if (zone === 4 || zone === 5) { const n = Math.hypot(x, y - 8) || 1; p.d = zone === 4 ? [x / n, (y - 8) / n - .25, .35] : [x * .004, -1, .1]; p.flou = .45; p.l = zone === 4 ? 46 : 44; p.w = 3.6; p.n = Math.max(0, Math.min(.92, .30 + .50 * Math.min(1, (n - 58) / 46) + p.j(.30))); p.k = r < .16 ? .4 : .05; p.q = zone === 4 ? .8 : .5; return; }
    p.l = 6; p.k = .12 + .18 * r; const dx = x, dy = y - 4; p.d = [dx * .9, dy * .5 + (y > 0 ? 20 : -14), -20];
    if (zone === 1) { if (y > 0 && ax < 20 && z > 18) { p.d = [x * .3, 1 * 20, -6]; p.k = .10 + (ax < 5 ? .25 : 0); } const ex = ax - 24, ey = y - 15; const oe = Math.hypot(ex, ey * 1.3); if (oe < 16) p.k = .95; if (oe < 11.5) p.n = .9; if (ex < -5 && ex > -16 && ey < 2 && ey > -26 && Math.abs(ex + 9 + ey * .22) < 2.4) p.n = .75; if (y > 44 && ax < 20) p.n = .25 * (Math.sin(x * .8) > .3); if (y < -14 && ax > 14) p.k = .55; }
    if (zone === 2) { p.k = .96; p.l = y < -34 ? 13 : 5.5; if (y < -34) p.d = [x * .2, -10, 3]; const lig = Math.abs(y + 33 + Math.cos(x * .13) * 3.5 - 2); if (z > 38 && (lig < 1.8 && ax < 26 || ax < 1.2 && y < -8 && y > -32)) { p.n = 1; p.l = 3; } else if (ax > 6 && y > -30 && y < -12 && Math.sin(y * 1.1) > .72 && Math.sin(ax * 1.0) > .55) p.n = .8; }
    if (zone === 3) { p.l = 9; p.d = [x, y - 20, 0]; if (p.nz > .5 && Math.hypot(ax - 52, y - 63) < 12) { p.n = .55; p.k = .5; } }
  },
  geste: `vec3 geste(vec3 p, float q, float tete){ p += vec3(.4, .7, 0.)*sin(uT*1.4)*(1. - tete); if (q > 0.) { float g = exp(-uClic.z*1.1)*step(uClic.z, 8.); p.x += q*(3. + 16.*g)*sin(uT*(1.5 + 4.*g) + p.y*.03 + p.x*.02)*smoothstep(50., 110., length(p.xy)); } return p; }`,
  boules: [{ p: [0, -3, 71], r: 9, e: [1.5, .85, .7] }, ...[-1, 1].map(s => ({ p: [s * 23.5, 15, 45], r: 9.2, e: [1.05, .9, .8], oeil: 1, ton: [1, .62, .10], iris: .84, cote: [-s * .20, 0] }))],
  essaims: [POUSSIERE],
  fond: CIEL + MONT + `void main(){ vec2 p = P; float h = 500.; vec3 c = mix(uA, uD*.95, smoothstep(0., h, p.y)); vec2 l = p - vec2(288., 250.); float r = length(l); c += uD*exp(-max(r - 218., 0.)/60.)*.30; c = mix(c, mix(uD, uC, clamp(.7 - l.y/420., 0., 1.)), smoothstep(220., 216., r)); float n = fbm(vec2(p.x*.004 + uT*.008, p.y*.026)); c = mix(c, mix(uA, uD, .5), smoothstep(.50, .74, n)*.5);
    float y = h - mont(p.x, 2., 60.); if (p.y > y) c = mix(uA, uD, .30)*.7; for (float i = 0.; i < 4.; i++) { vec2 q = (p - vec2(30. + i*170. + 30.*h1(i + uGraine), 506.))/(.7 + .5*h1(i)); float t = smoothstep(2.4, 1.2, abs(q.x - 5.*sin(q.y*.05)))*step(-50., q.y)*step(q.y, 0.), k = smoothstep(1., .86, length((q - vec2(0., -56.))/vec2(42. + 4.*sin(q.x*.4), 9. + 2.*sin(q.x*.7)))); c = mix(c, uA*.5, max(t, k)); }
    if (p.y > 520.) c = mix(mix(uD, uA, .5)*.7, uA*.4, smoothstep(520., 632., p.y)) + uD*.12*bruit(vec2(p.x*.5, p.y*.07)); o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

bete({
  id: 'panda', nom: 'The panda', envie: 'I want a panda', autre: 'Try another bamboo grove', teinte: '#a6e87a', pastille: 'd', astuce: 'Its eyes follow you. Click to make it bite its bamboo.',
  palettes: { bambou: pal('Bamboo', [.04,.20,.16], [1,.97,.92], [.86,.80,.70], [.60,.95,.35]), aube: pal('Dawn', [.30,.14,.26], [1,.95,.92], [.90,.74,.70], [1,.66,.46]), neige: pal('Snow', [.10,.18,.36], [.96,.98,1], [.74,.84,.98], [.70,.88,1]), roux: pal('Ginger', [.14,.12,.08], [.92,.38,.10], [1,.86,.66], [1,.80,.34]) },
  nb: 21000, vue: { x: 288, y: 316, ech: 1.62, lacet: .08, tang: .06 }, cou: [0, 40, 0], amb: .46,
  os(L) {
    const t = { tete: 1 };
    L.os([0, -40, -10], [0, -108, -8], 66, 84, { zone: 0, poids: 1.1 }); L.os([0, 92, 0], [0, 88, 4], 62, 60, { ...t, zone: 1, e: [1.1, 1, .95], poids: 1.7 }); L.os([0, 70, 44], [0, 67, 56], 24, 16, { ...t, zone: 1, poids: 2.4 });
    L.deux(s => {
      L.os([s * 34, 72, 22], [s * 30, 68, 26], 30, 28, { ...t, zone: 1 }); L.os([s * 52, 142, -8], [s * 55, 146, -8], 20, 19, { ...t, zone: 2, k: 4, e: [1, 1, .7], poids: 1.8 });
      L.os([s * 54, -128, 46], [s * 84, -146, 92], 36, 30, { zone: 3, k: 5, poids: 1.3 }); L.os([s * 85, -145, 100], [s * 86, -143, 104], 29, 27, { zone: 4, k: 4, e: [.9, 1.05, .7], poids: 1.2 });
    });
    L.os([-52, 14, 8], [-84, -42, 40], 31, 27, { zone: 3, k: 6 }); L.os([-84, -42, 40], [-52, -26, 82], 26, 22, { zone: 3, k: 6, q: .3 }); L.os([52, 14, 8], [86, -34, 38], 31, 27, { zone: 3, k: 6 }); L.os([86, -34, 38], [44, 14, 88], 26, 21, { zone: 3, k: 6, q: 1, poids: 1.3 });
    // the bamboo, then its leaves
    const V = [.0, 1, 0]; for (let i = 0; i < 700; i++) { const u = L.r(), a = (L.r() - .5) * 3, x = -10 + u * 128, y = 4 + u * 34, R = 5.4; L.brin([x - .26 * R * Math.sin(a), y + R * Math.sin(a), 104 + R * Math.cos(a) - u * 14], [0, Math.sin(a), Math.cos(a)], [1, .27, 0], 9, 2.2, 1.55 + .3 * L.r(), Math.abs(u * 5 % 1 - .5) > .46 ? .6 : 0, { q: 1 }); }
    for (let i = 0; i < 26; i++) { const u = .72 + .3 * L.r(), a = L.j(1.5) + (i % 2 ? .9 : -.9); L.brin([-10 + u * 128, 4 + u * 34, 98], [0, .1, 1], [Math.cos(a), Math.sin(a), .1], 34 + 18 * L.r(), 6, 1.75 + L.j(.2), 0, { q: 1 }); }
  },
  peau(p) {
    const { x, y, z, zone, r } = p, ax = Math.abs(x); p.l = 13; p.k = .15 * r; p.w = 3; p.d = [x * .01, -1, .2];
    if (zone === 0) { if (y > -36) { p.n = Math.min(1, (y + 36) / 8 + p.j(.3)); if (p.n < 0) p.n = 0; } else p.k = .25 * r; }
    if (zone === 1) { p.l = z > 54 ? 5 : 10; p.d = [x, (y - 74) * .8, -24]; const X = ax - 27, Y = y - 93, c = .82, s = -.57, a = X * c - Y * s, b = X * s + Y * c; if (z > 10 && (a / 14) ** 2 + (b / 19.5) ** 2 < 1 + p.j(.12)) p.n = 1; const li = Math.abs(y - 58 + Math.cos(x * .16) * 3); if (z > 50 && (li < 1.7 && ax < 15 || ax < 1.2 && y < 74 && y > 56)) { p.n = 1; p.l = 3; } }
    if (zone === 2) { p.n = 1; p.l = 11; p.d = [x, y - 110, 0]; } if (zone === 3) { p.n = 1; p.l = 13; p.d = [x * .02, -1, .6]; }
    if (zone === 4) { p.n = 1; p.l = 7; const X = ax - 86, Y = y + 145; if (p.nz > .55 && (X * X / 210 + (Y + 7) ** 2 / 130 < 1 || [[-14, 13], [-5, 18], [6, 18], [15, 12]].some(([a, b]) => Math.hypot(X - a, Y - b) < 5))) { p.n = .30; p.k = .9; p.l = 4; } }
  },
  geste: `vec3 geste(vec3 p, float q, float tete){ p += vec3(.4, .8, 0.)*sin(uT*1.5)*smoothstep(-160., 0., p.y)*(1. - tete); float g = exp(-uClic.z*.8)*step(uClic.z, 6.), m = .5 + .5*sin(uT*.8); if (q > 0.) { vec2 c = vec2(86., -34.); p.xy = c + r2(-.10*m*q - .16*g*q*abs(sin(uClic.z*7.)))*(p.xy - c); } return p; }`,
  boules: [{ p: [0, 80, 72], r: 7.5, e: [1.4, .85, .7] }, ...[-1, 1].map(s => ({ p: [s * 24, 94, 53], r: 7.4, e: [1, 1, .8], oeil: 1, ton: [.40, .20, .08], iris: .95 }))],
  essaims: [POUSSIERE],
  fond: CIEL + `void main(){ vec2 p = P; vec3 c = mix(uA*1.1 + uD*.10, uA*.7, p.y/632.); vec2 l = p - vec2(330., 180.); c += uD*exp(-dot(l, l)/42000.)*.42; for (float k = 0.; k < 4.; k++) { float t = 34. + 18.*k, x = p.x/t + k*.41 + uGraine*.17 + uSouris.x*.05*k + .10*sin(uT*.5 + k)*(1. - p.y/632.), i = floor(x), u = fract(x) - .5 - .3*(h1(i + k*9.) - .5), w = .10 + .03*k*.5; if (h1(i + k*5. + 2.) > .25 && abs(u) < w) { float se = fract(p.y/(70. + 20.*k) + h1(i)*3.); vec3 b = mix(uA*1.1, mix(uD, vec3(.35,.60,.18), .4), .22 + .16*k)*(.55 + .75*sqrt(max(1. - pow(u/w + .3, 2.)*.6, 0.))); b *= 1. - .5*smoothstep(.04, .0, se) + .35*smoothstep(.10, .05, abs(se - .06)); c = mix(c, b, .55 + .14*k); }
      vec2 g = p/vec2(58. + 12.*k, 44.) + k*3.7, f = floor(g); float m = h2(f + uGraine); if (m > .52 && p.y < 420.) { vec2 q = rot(.5 + 1.6*(m - .75)*4. + .12*sin(uT + m*30.))*(fract(g) - .5); float le = smoothstep(.10, .06, abs(q.y)/(1.02 - pow(abs(q.x)*2.1, 2.) + .01))*step(abs(q.x), .46); c = mix(c, mix(uA*1.2, uD*.75, .25 + .16*k + .2*step(0., q.y)), le*.75); } }
    vec2 s = p - vec2(288., 584.); if (p.y > 520.) { float y = 548. + 9.*sin(p.x*.02); if (p.y > y) c = mix(uA*.9 + uD*.12*bruit(p*.12), uA*.35, smoothstep(y, 632., p.y)); c *= 1. - .5*exp(-pow(length(s/vec2(230., 26.)), 2.)); } o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

bete({
  id: 'chouette', nom: 'The owl', envie: 'I want an owl', autre: 'Try another branch', teinte: '#ffc65a', pastille: 'b', astuce: 'It turns its head toward your mouse. Click to make it puff up its feathers.',
  palettes: { brune: pal('Brown', [.05,.09,.25], [.56,.30,.13], [1,.88,.66], [1,.80,.42]), neige: pal('Snowy', [.06,.14,.34], [.86,.90,.98], [1,1,1], [.66,.86,1]), rousse: pal('Russet', [.20,.06,.14], [.86,.28,.08], [1,.80,.56], [1,.56,.30]), bleue: pal('Blue', [.03,.05,.24], [.16,.28,.70], [.76,.90,1], [.52,.80,1]) },
  nb: 9500, vue: { x: 282, y: 300, ech: 1.72, lacet: .22 }, cou: [0, 60, 0], regard: [1.15, .3], amb: .44,
  os(L) {
    L.os([0, -10, 0], [0, -86, -8], 62, 44, { zone: 0, e: [1.05, 1, .85], poids: 1.2 }); L.os([0, 78, 4], [0, 72, 6], 56, 56, { zone: 1, tete: 1, e: [1.12, .95, .9], poids: 1.6 });
    L.deux(s => { L.os([s * 54, 14, -4], [s * 38, -106, -16], 26, 11, { zone: 2, k: 4, e: [.7, 1, 1.2], poids: 1.7 }); L.os([s * 30, 118, 6], [s * 47, 142, 0], 10, 2, { zone: 3, tete: 1, k: 3, poids: 2.5 }); for (const d of [-9, 0, 9]) L.os([s * 24 + d, -121, 22], [s * 24 + d * 1.35, -133, 33], 5, 3.4, { zone: 4, k: 1, poids: 2 }); });
    L.os([0, -96, -26], [0, -178, -34], 26, 24, { zone: 5, k: 4, e: [1, 1, .5] });
  },
  peau(p) {
    const { x, y, z, zone, r } = p, ax = Math.abs(x); p.w = 5.5; p.l = 17; p.flou = .12; p.d = [x * .004, -1, .1];
    if (zone === 0) { p.k = .72 + .2 * r; const u = Math.sin(y * .42 + Math.cos(x * .5) * 1.6); p.n = z > 0 && u > .55 ? .62 : 0; if (z < 6) p.k = .2 * r; p.d = [x * .008, -1, .1]; }
    if (zone === 1) { p.w = 4.6; p.l = 12; p.d = [x * .02, y > 100 ? .5 : -.6, -.8]; p.k = .15 + .3 * r; p.n = r < .28 ? .55 : 0; const X = ax - 25, Y = y - 80, e = Math.hypot(X, Y * 1.02); if (z > 14 && e < 31) { p.d = [X * Math.sign(x), Y, -4]; p.flou = .08; p.w = 3; p.l = 10; p.k = .95 - .35 * (e > 17 && Math.sin(e * 1.1) > .2); p.n = e > 27 ? .85 : e < 15 ? .4 : 0; } if (ax < 8 && y > 82 && z > 20) { p.k = 1; p.n = 0; p.d = [x * .1, 1, 0]; } if (Math.hypot(ax, y - 58) < 9) { p.k = 1; p.n = 0; p.w = 3; } }
    if (zone === 2) { const f = Math.max(0, Math.min(1, (14 - y) / 120)); p.l = 20 + 20 * f; p.w = 6.5; p.k = .1 + .2 * r; p.n = Math.sin(y * .30 + x * .1) > .45 ? .62 : 0; if (Math.sin(y * .30 + 2) > .86) p.k = 1; p.d = [-x * .003, -1, -.05]; p.q = .5; }
    if (zone === 3) { p.w = 4.4; p.l = 15; p.d = [Math.sign(x) * .5, 1, 0]; p.n = .45; p.flou = .08; } if (zone === 4) { p.w = 2.4; p.l = 4; p.k = 1.6; } if (zone === 5) { p.l = 32; p.w = 7; p.n = Math.sin(y * .22) > .3 ? .6 : 0; p.k = .2; }
  },
  geste: `vec3 geste(vec3 p, float q, float tete){ float g = exp(-uClic.z*.9)*step(uClic.z, 7.)*smoothstep(0., .3, uClic.z); vec3 c = vec3(0., -30., 0.); p = c + (p - c)*(1. + (.010*sin(uT*1.5) + .16*g)*(1. - tete)); p.x += sign(p.x)*q*g*26.; p.y += 6.*g*tete; return p; }`,
  boules: [...[-1, 1].map(s => ({ p: [s * 24, 81, 42], r: 14.5, e: [1, 1, .75], oeil: 1, ton: [1, .60, .04], iris: .94, cote: [-s * .20, 0] })), { p: [0, 64, 56], r: 7, e: [.8, 1.5, 1], ton: [.95, .66, .25] }, { p: [0, 56, 58], r: 3.6, e: [.8, 1.6, .9], ton: [.70, .42, .14] }],
  fond: CIEL + MONT + `void main(){ vec2 p = P; vec3 c = mix(uA*.55, uA*1.3, p.y/632.) + etoiles(p, 8., .955); c = lune(p, vec2(330., 210.), 168., c, mix(uD, uC, .55)); float n = fbm(vec2(p.x*.005 + uT*.012, p.y*.020)); c = mix(c, uA*1.5, smoothstep(.52, .74, n)*.6); for (float k = 0.; k < 2.; k++) { float y = 600. - mont(p.x + 200.*k, k + 4., 170. - 50.*k); if (p.y > y) c = mix(uA*1.2, uA*.45, k); }
    float b = 548. + 14.*sin(p.x*.009 + 1.) - 16.*(p.x/576.), e = (p.y - b)/(15. + 5.*sin(p.x*.02) + 3.*bruit(vec2(p.x*.08, 2.))); if (abs(e) < 1.) c = mix(vec3(.24,.15,.11), vec3(.09,.05,.05), e*.5 + .5)*(.7 + .7*bruit(vec2(p.x*.05, e*4.))) + uD*.22*smoothstep(-.5, -1., e);
    for (float i = 0.; i < 9.; i++) { vec2 q = p - vec2(24. + i*66. + 20.*h1(i + uGraine), 540. - 14.*(i/9.) + 40.*(h1(i + 4.) - .45)); q = rot(1.2 + 2.6*h1(i + 7.) + .10*sin(uT + i))*q; if (abs(q.x) < 26. && abs(p.x - 285.) > 90.) { float w = 9.*(1. - pow(q.x/26., 2.)); c = mix(c, mix(uA*.9, vec3(.16,.30,.14) + uD*.10, .55 + .3*step(0., q.y)), smoothstep(w, w - 1.5, abs(q.y))); } } o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  essaims: [{ ...POUSSIERE, nb: 36 }],
});

bete({
  id: 'paon', nom: 'The peacock', envie: 'I want a peacock', autre: 'Try another garden', teinte: '#3fe0c0', pastille: 'b', astuce: 'Click to make it fold its tail and fan it out again.', dos: true,
  palettes: { royal: pal('Royal', [.03,.10,.16], [.02,.22,.86], [.10,.72,.42], [1,.76,.26]), blanc: pal('White', [.10,.12,.30], [.74,.82,1], [.96,.97,1], [.66,.86,1]), rose: pal('Pink', [.22,.04,.20], [.74,.08,.62], [1,.46,.62], [1,.82,.46]), or: pal('Gold', [.18,.07,.04], [.86,.24,.06], [1,.62,.14], [1,.92,.52]) },
  tour: .5, nb: 5200, vue: { x: 288, y: 420, ech: 1.5, lacet: 0 }, cou: [0, 96, 6], amb: .52,
  os(L) {
    // The fan: rows of long feathers, each ending in a four-colored eye.
    [[262, 23, 15], [218, 20, 14.5], [176, 17, 13], [136, 14, 11.5], [100, 11, 10]].forEach(([R, n, t], c) => { const N = n + 6; for (let i = 0; i < N; i++) {
      const f = ((i + (c % 2) * .5) / (N - .5) - .5) * 2, a = 1.571 - f * 1.86, dx = Math.cos(a), dy = Math.sin(a), z = -46 + c * 5, S = { q: f * 1.86 + 10, r: .5 }, pt = (d, e, k = 0) => [dx * d - dy * e, -30 + dy * d + dx * e, z + k];
      L.brin(pt(20, 0), [0, 0, 1], [dx, dy, 0], R - 10, 1.6, 1.3, .2, S); for (let k = 0; k < 16; k++) for (const s of [-1, 1]) { const d = R * (.42 + .55 * k / 16), b = s * .62; L.brin(pt(d, 0, -.5), [0, 0, 1], [dx * Math.cos(b) - dy * Math.sin(b), dy * Math.cos(b) + dx * Math.sin(b), 0], 21, 1.9, 1.0 + .12 * L.r(), .10 + .35 * L.r(), S); }
      const oeil = (d, w, l, k, no, z2, r) => L.brin(pt(R + d, 0, z2), [0, 0, 1], [dx, dy, 0], l, w, k, no, { ...S, r }); oeil(-22, t, 44, 1.12, .0, 1, .55); oeil(-15, t * .78, 33, 1.75, 0, 2, .75); oeil(-10, t * .56, 24, .75, 0, 3, .9); oeil(-7, t * .38, 16, 0, .15, 4, .6);
    } });
    L.os([0, -52, 8], [0, 0, 16], 40, 34, { zone: 0, k: 14, poids: 1.2 }); L.os([0, 0, 16], [6, 44, 10], 28, 15, { zone: 0, k: 14, poids: 1.6 }); L.os([6, 44, 10], [2, 92, 10], 13.5, 10, { zone: 0, k: 9, poids: 2.6 }); L.os([0, 104, 12], [0, 102, 18], 14, 12, { zone: 1, tete: 1, poids: 3 });
    for (let i = 0; i < 9; i++) { const a = 1.571 + (i - 4) * .17, d = [Math.cos(a), Math.sin(a), 0]; L.brin([0, 114, 8], [0, 0, 1], d, 34, .9, 0, .3, { tete: 1 }); L.brin([d[0] * 32, 114 + d[1] * 32, 9], [0, 0, 1], d, 11, 4.6, .1, 0, { tete: 1, r: .9 }); }
    L.deux(s => { L.os([s * 16, -88, 10], [s * 18, -132, 12], 4.5, 3, { zone: 3, k: 2, poids: 3 }); for (const d of [-9, 0, 9]) L.os([s * 18, -132, 12], [s * 18 + d, -137, 26], 2.8, 1.8, { zone: 3, k: 1, poids: 3 }); });
  },
  peau(p) { const { x, y, z, zone, r } = p; p.w = 4.2; p.l = 9; p.flou = .1; p.d = [x * .004, -1, .1]; p.k = zone === 0 ? (y < -40 ? .45 * r : .14 * r) : 0; if (zone === 0 && r > .8) p.k = .6; if (zone === 1) { p.w = 1.8; p.l = 4; const e = Math.abs(Math.hypot(x) - 9); if (Math.abs(y - 105) < 8 && z > 10 && Math.abs(x) > 3) { p.k = 1; if (Math.abs(y - 105) > 4.5) { p.k = 2; } } } if (zone === 3) { p.w = 1.8; p.l = 4; p.k = 2; p.n = .3; } },
  geste: `vec3 geste(vec3 p, float q, float tete){ if (q > 5.) { float a = q - 10., c = uClic.z, fe = c < 9. ? smoothstep(0., .7, c)*(1. - smoothstep(1.3, 3.2, c)) : 0., ou = smoothstep(.6, 3.6, uT)*(1. - .94*fe); vec2 v = p.xy - vec2(0., -30.); p.xy = vec2(0., -30.) + r2(a*(1. - ou) + .014*sin(uT*1.6 + a*3.) + .010*sin(uT*21. + a*30.)*smoothstep(.75, 1., sin(uT*.7)))*v; p.z += a*4.*(1. - ou); return p; } p += vec3(.5, .4, 0.)*sin(uT*1.6)*smoothstep(-100., 60., p.y); p.x += 3.*sin(uT*.7)*smoothstep(0., 90., p.y); return p; }`,
  boules: [{ p: [0, 100, 32], r: 4.6, e: [.8, .8, 2.2], ton: [.80, .74, .62] }, ...[-1, 1].map(s => ({ p: [s * 9, 106, 22], r: 3.8, oeil: 1, ton: [.35, .16, .05], iris: .95 }))],
  essaims: [{ ...POUSSIERE, nb: 40 }],
  fond: CIEL + `void main(){ vec2 p = P, l = p - vec2(288., 420.); float r = length(l); vec3 c = uA*(.75 + .5*exp(-r*r/90000.)); c += mix(uB, uC, .5)*.20*exp(-r*r/60000.); for (float k = 0.; k < 3.; k++) { float s = 96. - 18.*k; vec2 g = p/s + k*2.3 + uGraine*.1; vec2 f = floor(g); float m = h2(f + k*7.); vec2 q = rot(m*6.28 + .06*sin(uT*.8 + m*20.))*(fract(g) - .5); float w = .24*(1. - pow(q.x*2.1, 2.)); if (abs(q.x) < .47 && m > .25) c = mix(c, mix(uA*.55, mix(uA, uC, .30), m)*(.8 + .4*step(0., q.y)) + .10*uC*smoothstep(.02, .0, abs(q.y)), smoothstep(w, w - .05, abs(q.y))*(.45 + .15*k)*smoothstep(80., 330., r)); }
    if (p.y > 566.) { c = mix(uA*.9 + uC*.12*bruit(p*vec2(.5, .08)), uA*.3, smoothstep(566., 640., p.y)); } c *= 1. - .5*exp(-pow(length((p - vec2(288., 624.))/vec2(130., 14.)), 2.)); o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

bete({
  id: 'elephant', nom: 'The elephant', envie: 'I want an elephant', autre: 'Cross another plain', teinte: '#ff9d6b', pastille: 'd', astuce: 'Its eyes follow you. Click to make it raise its trunk and spray water.',
  palettes: { brume: pal('Sunset', [.32,.14,.26], [.48,.42,.46], [.90,.68,.62], [1,.60,.32]), bleu: pal('Blue', [.06,.14,.34], [.34,.46,.66], [.76,.74,.88], [.60,.86,1]), terre: pal('Red earth', [.30,.08,.05], [.66,.34,.22], [1,.72,.50], [1,.56,.22]), rose: pal('Dream', [.24,.10,.36], [.78,.50,.72], [1,.82,.88], [1,.72,.84]) },
  nb: 22000, vue: { x: 288, y: 268, ech: 1.42, lacet: .06 }, cou: [0, 0, -40], regard: [.35, .16], amb: .40,
  os(L) {
    const t = { tete: 1 };
    L.os([0, 0, -120], [0, -60, -120], 112, 112, { zone: 0, k: 14, poids: .9 }); L.os([0, -40, -56], [0, -86, -60], 62, 56, { zone: 0, k: 14, poids: 1.2 }); L.deux(s => { L.os([s * 58, -110, -96], [s * 60, -226, -92], 36, 33, { zone: 5, k: 14 });
      L.os([s * 20, 58, 0], [s * 22, 52, 0], 42, 42, { ...t, zone: 1, k: 16 }); L.os([s * 98, 22, -26], [s * 92, -12, -26], 66, 52, { ...t, zone: 2, k: 5, e: [1.05, 1.15, .13], q: (h, x) => Math.max(.01, Math.min(.98, (Math.abs(x) - 42) / 120)), poids: 1.5 });
      const D = [[30, -34, 30], [40, -72, 52], [46, -104, 84], [42, -118, 118]], R = [9, 8, 6, 2.5]; for (let i = 0; i < 3; i++) L.os([s * D[i][0], D[i][1], D[i][2]], [s * D[i + 1][0], D[i + 1][1], D[i + 1][2]], R[i], R[i + 1], { ...t, zone: 4, k: 2, sens: [0, -1, 1], poids: 4 }); });
    L.os([0, 26, 0], [0, -10, 16], 56, 42, { ...t, zone: 1, k: 18, poids: 1.3 });
    const T = [[0, 6, 38], [0, -40, 62], [2, -90, 70], [6, -138, 66], [18, -176, 70], [40, -192, 84], [58, -180, 98]], R = [35, 27, 21, 17, 13.5, 11, 9]; for (let i = 0; i < 6; i++) L.os(T[i], T[i + 1], R[i], R[i + 1], { ...t, zone: 3, k: 10, q: h => 1 + (i + h) / 6, sens: [1, .15, 0], poids: 2 });
  },
  peau(p) {
    const { x, y, z, zone, r } = p, ax = Math.abs(x); p.l = 5.5; p.w = 3.6; p.k = .10 * r; p.d = [x * .3, -10, 4]; p.flou = .5; if (r < .16) p.n = .28;
    if (zone === 1) { const e = Math.hypot(ax - 38, y - 18); if (e > 8 && e < 17 && Math.sin(e * 1.9) > .1) p.n = .40; if (y > 70 && r > .8) { p.l = 11; p.w = 1.4; p.n = .6; p.d = [x * .1, 1, 0]; } p.k += .25 * Math.max(0, 1 - Math.hypot(x, y - 40) / 40) * r; }
    if (zone === 2) { p.k = p.nz > 0 ? Math.min(.8, .22 + .55 * Math.max(0, 1 - Math.hypot(ax - 88, y - 10) / 62)) * (.7 + .5 * r) : 0; p.d = [x, (y - 10) * .8, 0]; p.l = 6; p.flou = .3; const v = Math.atan2(y - 20, ax - 45); if (Math.abs(Math.sin(v * 7 + Math.sin(ax * .05))) < .10) p.n = .30; }
    if (zone === 3) { p.d = [Math.sign(x || 1), .1, 0]; p.flou = .3; p.w = 3; const an = p.q * 118; if (Math.sin(an) > .72) p.n = .42; }
    if (zone === 4) { p.k = 1; p.n = 0; p.w = 2.4; p.l = 9; p.flou = .1; p.d = [0, -1, .8]; if (r > .4) p.k = .93; }
    if (zone === 5) { p.d = [1, 0, .2]; if (y < -236 && Math.sin(x * .5) > .1) { p.k = .9; } else if (Math.sin(y * .5) > .8) p.n = .35; }
  },
  geste: `vec3 geste(vec3 p, float q, float tete){ p.y += .8*sin(uT*1.2)*(1. - tete); float g = uClic.z < 6. ? smoothstep(0., .6, uClic.z)*(1. - smoothstep(2.4, 3.8, uClic.z)) : 0.; if (q > 0. && q < .995) { float s = sign(p.x); float a = q*(.22 + .30*sin(uT*1.5)*smoothstep(-.4, .6, sin(uT*.35)) + .3*g); p.x -= s*q*8.*a; p.z += 95.*q*a; } if (q > .999) { float b = q - 1.; b = b*b; p.x += 26.*b*sin(uT*.8) ; p.z += 10.*b*sin(uT*1.1); vec2 c = vec2(6., 38.); float an = g*1.9*smoothstep(0., .5, q - 1.); vec2 v = p.yz - c; v = mat2(cos(an), sin(an), -sin(an), cos(an))*v; p.yz = c + v; } return p; }`,
  boules: [-1, 1].map(s => ({ p: [s * 39, 19, 36], r: 6.2, oeil: 1, ton: [.62, .30, .08], iris: .95 })),
  essaims: [{ ...POUSSIERE, nb: 36 }, { nb: 110, place: `void place(float i, inout vec2 p, inout vec2 s, inout float an, inout float a, inout float k){ float t = uClic.z - .75 - 1.4*h1(i); if (t < 0. || t > 1.7 || uClic.z > 6.) return; float x = (h1(i + 2.) - .5); p = vec2(300. + 250.*x*t, 150. - (240. + 90.*h1(i + 3.))*t + 270.*t*t); s = vec2(2. + 3.*h1(i + 5.)); a = .9*smoothstep(1.7, 1., t); k = .8; }`, grain: 'vec4 grain(vec2 q, float k){ return vec4(mix(uD, vec3(1.), k), smoothstep(1., .4, length(q))); }' }],
  fond: CIEL + MONT + `void main(){ vec2 p = P; float h = 470.; vec3 c = mix(uA, uD, smoothstep(0., h, p.y)); vec2 l = p - vec2(430., 300.); float r = length(l); c += uD*exp(-r/110.)*.5; c = mix(c, mix(uD, vec3(1.,.95,.80), .65), smoothstep(62., 59., r)); float n = fbm(vec2(p.x*.005 + uT*.008, p.y*.024)); c = mix(c, mix(uD, uC, .5), smoothstep(.46, .78, n)*.45); for (float i = 0.; i < 7.; i++) { vec2 b = p - vec2(mod(60. + i*24. + uT*12., 660.) - 40., 34. + 10.*abs(i - 3.)); b.x = abs(b.x); float w = 3.5 + 3.*sin(uT*5. + i*1.7); c = mix(c, uA*.5, step(b.x, 9.)*smoothstep(1.7, .7, abs(b.y + w*sin(b.x*.35)))); }
    float y = h - mont(p.x, 3., 120.) + 10.; vec2 k = p - vec2(130., h); float ki = 150.*exp(-pow(k.x/110., 2.)); y = min(y, h - ki); if (p.y > y) c = mix(uA, uD, .40)*.85; if (p.y > h) { float d = min((p.y - h)/162., 1.15); c = mix(mix(uD, uA, .35)*.85, uA*.55, d)*(.8 + .35*bruit(vec2(p.x*.35, p.y*.09))); c *= 1. - .5*exp(-pow(length((p - vec2(288., 606.))/vec2(190., 24.)), 2.)); } o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});

bete({
  id: 'chat', nom: 'The cat', envie: 'I want a cat', autre: 'Try another neighborhood', teinte: '#ffcf5e', pastille: 'd', astuce: 'Its eyes follow your mouse. Click to make it flick its tail.',
  palettes: { noir: pal('Black', [.07,.07,.28], [.12,.12,.20], [.30,.30,.46], [1,.80,.36]), roux: pal('Ginger', [.18,.08,.26], [.95,.42,.10], [1,.88,.70], [1,.62,.36]), gris: pal('Gray', [.05,.14,.28], [.42,.48,.58], [.92,.95,1], [.62,.90,1]), blanc: pal('White', [.22,.06,.20], [.96,.92,.90], [1,1,1], [1,.62,.66]) },
  nb: 21000, vue: { x: 270, y: 306, ech: 1.62, lacet: .16 }, cou: [0, 62, 0], regard: [.7, .35], amb: .46,
  os(L) {
    const t = { tete: 1 };
    L.os([0, -96, -16], [0, -20, -4], 60, 42, { zone: 0, k: 14 }); L.os([0, -20, 0], [0, 40, 2], 40, 28, { zone: 0, k: 14, poids: 1.2 }); L.os([0, 92, 4], [0, 90, 6], 44, 44, { ...t, zone: 1, e: [1.12, .96, .95], poids: 2 }); L.os([0, 92, 32], [0, 80, 46], 14, 9, { ...t, zone: 1, poids: 3 }); L.os([0, 66, 36], [0, 65, 34], 10, 10, { ...t, zone: 2, poids: 2 });
    L.deux(s => { L.os([s * 21, 80, 24], [s * 19, 77, 26], 21, 19, { ...t, zone: 1, poids: 1.4 }); L.os([s * 8, 77, 42], [s * 9, 75, 41], 10, 9, { ...t, zone: 2, poids: 3 }); L.os([s * 27, 120, 0], [s * 39, 158, -4], 18, 2.5, { ...t, zone: 3, k: 5, e: [1, 1, .6], poids: 2.2 });
      L.os([s * 17, -10, 24], [s * 18, -132, 34], 19, 13, { zone: 4, k: 7, poids: 1.3 }); L.os([s * 18, -140, 38], [s * 19, -142, 54], 14, 12, { zone: 4, k: 6, e: [1, .8, 1], poids: 1.6 }); L.os([s * 50, -112, 6], [s * 54, -138, 40], 32, 16, { zone: 0, k: 10 });
      for (let i = 0; i < 6; i++) L.brin([s * 14, 79 - i * 2.2, 50], [0, 0, 1], [s, .18 - .09 * i, .05], 46, .8, 1, 0, { tete: 1, r: 1 }); });
    const q = [[30, -138, -46], [92, -146, -34], [120, -122, -6], [127, -84, 4], [118, -44, 6], [127, -8, 6]]; for (let i = 0; i < 5; i++) L.os(q[i], q[i + 1], 14 - i * .8, 13.2 - i * .9, { zone: 5, k: 5, q: h => (i + h) / 5, sens: q[i].map((v, k) => q[i + 1][k] - v), poids: 1.7 });
  },
  peau(p) {
    const { x, y, z, zone, r } = p, ax = Math.abs(x); p.l = 10; p.k = .22 * r; p.d = [x * .006, -1, .15]; const ray = Math.sin(y * .19 + Math.sin(x * .07) * 1.4) > .62 ? .42 : 0;
    if (zone === 0) { p.n = ax > 20 || z < 0 ? ray : 0; if (y > -40 && ax < 20 && z > 10) { p.k = .85; p.l = 15; p.w = 3; } } if (zone === 4) { p.l = 6.5; p.n = y > -110 ? ray * .8 : 0; if (y < -128) p.k = .85; if (y < -138 && z > 56 && Math.abs(Math.abs(ax - 18.5) - 4) < 1.1) p.n = .9; }
    if (zone === 1) { p.l = z > 34 ? 4 : 8; p.d = [x, (y - 80) * .7 + (y > 90 ? 14 : -6), -18]; const e = Math.hypot((ax - 20) * .9, (y - 94) * 1.15); if (e < 14.5) p.k = .6; if (e < 11.6) p.n = .9; if (y > 108 && z > 10 && Math.abs(Math.sin(x * .20)) > .86) p.n = .55; if (ax > 30 && Math.sin(y * .5) > .7) p.n = .5; }
    if (zone === 2) { p.k = .95; p.l = 4.5; const li = Math.abs(y - 70.5 + Math.cos(x * .30) * 2.4); if (z > 38 && (li < 1.3 && ax < 13 || ax < 1 && y > 70 && y < 82)) { p.n = .9; p.l = 2.6; } }
    if (zone === 3) { p.l = 6; p.d = [x * .2, 10, 0]; if (p.nz > .45 && ax < 20 + (y - 100) * .42 && y < 146) { p.k = 1.25; p.l = 5; } } if (zone === 5) { p.l = 13; p.w = 3; p.n = Math.sin(p.q * 34) > .4 ? .42 : 0; }
  },
  geste: `vec3 geste(vec3 p, float q, float tete){ p += vec3(.3, .7, 0.)*sin(uT*1.7)*smoothstep(-140., 20., p.y)*(1. - tete); if (q > 0.) { float g = exp(-uClic.z*.7)*step(uClic.z, 8.), b = q*q; p.x += b*(9.*sin(uT*1.2 - q*2.) + 34.*g*sin(uClic.z*9. - q*2.)); p.z += 10.*b*cos(uT*.9); } p.x += 1.8*step(140., p.y)*step(.96, sin(uT*1.3 + sign(p.x)))*sin(uT*34.)*tete; return p; }`,
  boules: [{ p: [0, 83, 55.5], r: 4.4, e: [1.4, .9, .7], ton: [.85, .42, .42] }, ...[-1, 1].map(s => ({ p: [s * 19.5, 94, 37], r: 9.6, e: [1.08, .92, .8], oeil: 1, ton: [.95, .82, .12], iris: .98, fente: 1, cote: [-s * .06, 0] }))],
  fond: CIEL + MONT + `void main(){ vec2 p = P; vec3 c = mix(uA*.55, mix(uA, uD, .30), smoothstep(0., 540., p.y)) + etoiles(p, 8., .955)*smoothstep(420., 120., p.y); c = lune(p, vec2(290., 236.), 176., c, mix(uD, vec3(1.,.97,.88), .45)); float n = fbm(vec2(p.x*.005 + uT*.010, p.y*.022)); c = mix(c, uA*1.7 + uD*.08, smoothstep(.54, .74, n)*.6);
    for (float k = 0.; k < 2.; k++) { float t = 92. - 26.*k, x = p.x/t + k*.4 + uGraine*.3, i = floor(x), u = (fract(x) - .5)*t, h = 60. + 70.*h1(i + k*7.), y = 560. - h*(1. - .35*k) - 20.*(1. - k), to = y - 20. + abs(u)*.55; float ch = step(abs(u - t*.22), 6.)*step(to - 26., p.y); if (p.y > to || ch > .5) { c = mix(uA*.95, uA*.55, k); vec2 f = vec2(mod(u + 46., 22.) - 11., mod(p.y - y, 26.) - 13.); if (p.y > y + 6. && h2(vec2(i + k*20., floor((u + 46.)/22.) + 5.*floor((p.y - y)/26.))) > .55) c = mix(c, uD*.95, step(abs(f.x), 4.5)*step(abs(f.y), 6.5)*step(.7, abs(f.x))); } vec2 s = p - vec2((i + .5)*t - (k*.4 + uGraine*.3)*t + t*.22, to - 30.); }
    float y = 546. + 5.*sin(p.x*.01); if (p.y > y) { float d = p.y - y; vec2 g = vec2(p.x/26. + .5*mod(floor(d/17.), 2.), d/17.), q = fract(g) - .5; float tu = 1. - smoothstep(.30, .52, length(q*vec2(1., .8) - vec2(0., -.10))); c = mix(vec3(.10,.05,.08), mix(vec3(.46,.17,.15), uA, .3)*(.75 + .4*h2(floor(g))), tu)*(1.1 - .5*d/90.) + uD*.25*exp(-d/4.); c *= 1. - .45*exp(-pow(length((p - vec2(285., 566.))/vec2(170., 14.)), 2.)); } o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
  essaims: [{ ...POUSSIERE, nb: 30 }],
});

bete({
  id: 'ara', nom: 'The parrot', envie: 'I want a parrot', autre: 'Try another jungle', teinte: '#ff5a4a', pastille: 'b', astuce: 'Its eyes follow you. Click to make it flap its wings.', dos: true,
  palettes: { rouge: pal('Scarlet macaw', [.03,.17,.14], [.95,.05,.06], [1,.78,.08], [.06,.34,1]), bleu: pal('Blue macaw', [.05,.12,.10], [.02,.34,.95], [1,.72,.06], [.02,.66,.52]), vert: pal('Green', [.10,.07,.20], [.18,.78,.16], [1,.88,.20], [1,.22,.22]), hyacinthe: pal('Hyacinth', [.16,.05,.16], [.14,.12,.86], [.56,.46,1], [.10,.80,1]) },
  nb: 8200, vue: { x: 262, y: 262, ech: 1.62, lacet: .62 }, cou: [0, 62, 6], regard: [.8, .35], amb: .48,
  os(L) {
    L.os([0, 30, 4], [0, -62, -20], 42, 28, { zone: 0, e: [.95, 1, 1], k: 12, poids: 1.2 }); L.os([0, 82, 12], [0, 78, 14], 36, 35, { zone: 1, tete: 1, k: 12, poids: 2 });
    L.os([0, 86, 44], [0, 78, 62], 17, 13, { zone: 6, tete: 1, k: 2, poids: 3 }); L.os([0, 78, 62], [0, 58, 68], 13, 3, { zone: 6, tete: 1, k: 6, poids: 4 }); L.os([0, 62, 44], [0, 57, 52], 10, 6, { zone: 7, tete: 1, k: 2, poids: 3 });
    L.deux(s => { L.os([s * 40, 30, -2], [s * 24, -96, -46], 24, 8, { zone: 2, k: 3, e: [.6, 1, 1.25], q: h => .05 + .9 * Math.max(0, Math.min(1, h)), poids: 2 }); for (const d of [-8, 8]) L.os([s * 17 + d * .3, -88, 14], [s * 17 + d, -98, 26], 5, 3.6, { zone: 4, k: 1, poids: 2 }); });
    for (let i = 0; i < 40; i++) { const u = L.j(1), l = 100 + 78 * (1 - Math.abs(u)) * L.r(); L.brin([u * 13, -74 - L.r() * 22, -30 + L.j(5)], [0, .2, 1], [u * .10, -1, -.16], l, 7.5, i < 14 ? 1.95 : i < 20 ? 1.1 : .05, 0, { q: 2 }); }
  },
  peau(p) {
    const { x, y, z, zone, r } = p, ax = Math.abs(x); p.w = 5; p.l = 15; p.flou = .1; p.d = [x * .004, -1, -.1]; p.k = .05 * r;
    if (zone === 1) { p.w = 4.2; p.l = 10; p.d = [x * .02, -.4, -1]; const e = Math.hypot(y - 78, z - 34); if (ax > 14 && e < 19) { p.w = 1.9; p.l = 4; p.k = 1; p.n = 0; p.n = Math.sin(y * 1.3) > .78 ? 0 : -.95; p.k = 0; } }
    if (zone === 2) { const f = p.q; p.l = 24 + 40 * f; p.w = 7; p.k = f < .24 ? .05 : f < .46 ? 1 + .1 * r : 1.9; p.d = [-Math.sign(x) * .04, -1, -.32]; p.flou = .07; }
    if (zone === 4) { p.w = 2.4; p.l = 4; p.n = .75; } if (zone === 6) { p.w = 2.6; p.l = 5; p.k = 1; p.k = .98; p.n = y < 64 ? .8 : -.75; p.d = [0, -1, .5]; } if (zone === 7) { p.w = 2.4; p.l = 4; p.n = .95; }
  },
  geste: `vec3 geste(vec3 p, float q, float tete){ float g = uClic.z < 5. ? smoothstep(0., .25, uClic.z)*(1. - smoothstep(1.8, 2.8, uClic.z)) : 0.; p.y += sin(uT*1.5)*.8*(1. - tete) + 5.*g*abs(sin(uClic.z*9.)); if (q > 0. && q < 1.) { float s = sign(p.x), a = g*(1.25 + .65*sin(uClic.z*11.)); vec2 c = vec2(s*36., 40.), v = p.xy - c; float cs = cos(a*s), sn = sin(a*s); p.xy = c + vec2(cs*v.x - sn*v.y, sn*v.x + cs*v.y); } if (q > 1.5) p.x += 6.*sin(uT*1.1)*smoothstep(-60., -240., p.y); return p; }`,
  boules: [-1, 1].map(s => ({ p: [s * 29, 87, 30], r: 6.6, e: [.8, 1, 1], oeil: 1, ton: [1, .86, .40], iris: .92, cote: [s * .55, 0] })),
  essaims: [{ ...POUSSIERE, nb: 36 }],
  fond: CIEL + `void main(){ vec2 p = P; vec3 c = mix(uA*1.3 + uC*.10, uA*.6, p.y/632.); vec2 l = p - vec2(400., 130.); c += mix(uC, vec3(.7,1.,.5), .5)*exp(-dot(l, l)/36000.)*.40; vec2 z = vec2(p.x < -12. ? -24. - p.x : p.x > 588. ? 1176. - p.x : p.x, abs(p.y)); for (float k = 0.; k < 3.; k++) for (float i = 0.; i < 7.; i++) { float a = h1(i + k*9. + uGraine), co = mod(i, 2.) < .5 ? -1. : 1.; vec2 b = vec2(co < 0. ? -30. + 20.*k : 606. - 20.*k, 20. + i*96. + 30.*a), q = rot(co*(.5 - 1.1*a) + .04*sin(uT*.7 + i) + (co < 0. ? 0. : 3.1416))*(z - b); float L = 300. - 46.*k, u = q.x/L; if (u > 0. && u < 1.) { float w = 58.*sin(3.1416*pow(u, .8))*(k > .5 ? 1. : .45 + .55*step(.30, fract(u*11. - abs(q.y)*.02))); if (abs(q.y) < w) { vec3 v = mix(uA*(1.5 - .3*k), vec3(.08,.42,.16), .35 + .12*k)*(.6 + .4*u + .25*step(0., q.y)); v += vec3(.10,.20,.08)*smoothstep(2.5, .5, abs(q.y)) + .05*step(.85, fract(u*11. - abs(q.y)*.02)); c = mix(c, v, .80); } } }
    float b = 424. + 10.*sin(p.x*.012) + p.x*.02, e = (p.y - b)/(13. + 3.*sin(p.x*.03)); if (abs(e) < 1.) c = mix(vec3(.42,.26,.15), vec3(.13,.07,.05), e*.5 + .5)*(.7 + .6*bruit(vec2(p.x*.05, e*4.))); o = vec4(c*smoothstep(0., 1., uT), 1.); }`,
});
}
