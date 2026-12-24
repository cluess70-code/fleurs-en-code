// Pièce maîtresse de l'eau : un récif corallien en vraie 3D, avec ses coraux, ses anémones, ses poissons et la lumière qui danse au fond.
{
const { pal } = FLORE, { plus, moins, fois, mele, unite, croix, qx, tour, tourner, vers, sculpteur, tronc, assembler, terrain, tournage, poser, monter } = RELIEF, TAU = 6.28319;
const bosse = (x, z, a, b, h, r) => { const d = Math.hypot(x - a, (z - b) * 1.1) / r; return h * Math.exp(-d * d * d); };
// Le relief : cinq massifs de corail mort, recouverts de vivants, et un couloir de sable qui serpente entre eux.
const roche = (x, z) => bosse(x, z, -215, -40, 150, 135) + bosse(x, z, 205, -110, 205, 130) + bosse(x, z, -30, -230, 245, 165) + bosse(x, z, -70, 95, 62, 82) + bosse(x, z, 235, 85, 74, 88) + bosse(x, z, -290, 150, 80, 90) + bosse(x, z, 420, -60, 190, 150) + bosse(x, z, -440, -120, 230, 160);
const sol = (x, z) => { const h = roche(x, z), k = Math.min(1, h / 45); return h * (1 + .13 * Math.sin(x * .061 + z * .03) * Math.cos(z * .055)) + k * (9 * Math.sin(x * .11 + z * .06) * Math.cos(z * .13) + 5 * Math.sin(x * .23) * Math.sin(z * .19)) - 22 + 5 * Math.sin(x * .013 + z * .02); };

const MATIERE = `
uniform float uNuit, uCause;
float reflet(vec3 p){ vec2 q = p.xz*.020 + p.y*.007; float t = uT*.42; q += .55*vec2(bruit(vec3(q*1.4, t)), bruit(vec3(q*1.4 + 7., t))); float a = 1. - abs(bruit(vec3(q*1.7, t*.7)) - .5)*2., b = 1. - abs(bruit(vec3(q*2.3 + 4., t*.9)) - .5)*2.; return pow(a, 9.) + .7*pow(b, 9.); }
vec3 grenu(vec3 p, float f){ return vec3(bruit(p*f), bruit(p*f + 5.), bruit(p*f + 11.)) - .5; }
void matiere(float k, vec2 q, float g, float dos, inout vec3 n, vec3 V, inout Matiere m){
  vec3 c = vC; float vif = 0.;
  if (k < 1.5) { c = mix(uK1, uK2, q.x); m.trans = .8; vif = .5; }                                          // les plumes de mer
  else if (k < 2.5) { float ne = abs(q.y); c = mix(uK1, uK2, smoothstep(.1, 1., q.x))*(.8 + .4*g); m.trans = .9; if (ne > .86 + .14*sin(q.x*40.)) discard; vif = .4; }     // les algues
  else if (k < 10.5) {                                                                                     // le sable, puis la roche couverte de croûtes colorées
    float r = smoothstep(.10, .45, q.x + .25*(fbm(W*.05) - .5)); float v = sin(W.x*.16 + W.z*.30 + 5.*bruit(W.xz*.018)); vec3 s = vec3(.74,.64,.46)*(.80 + .10*v + .22*bruit(W.xz*.9)); s = mix(s, vec3(.95,.60,.55), .5*step(.86, bruit(W.xz*.55)));
    float f = fbm(W*.045), h = bruit(W*.028 + 3.), i = bruit(W*.075 + 8.); vec3 b = mix(vec3(.32,.24,.24), vec3(.62,.50,.44), f); b = mix(b, vec3(.80,.26,.42), smoothstep(.55, .72, h)*.8); b = mix(b, vec3(.92,.52,.16), smoothstep(.70, .80, i)*.85); b = mix(b, vec3(.40,.56,.20), smoothstep(.36, .22, h)*.75); b = mix(b, vec3(.50,.30,.70), smoothstep(.30, .20, i)*.8);
    b *= .65 + .7*bruit(W*.34); { vec2 e = fract(W.xz*.42 + W.y*.31) - .5; b *= .72 + .56*bruit(W*1.4); b = mix(b, b*1.7 + .05, smoothstep(.30, .16, length(e))*step(.45, bruit(W*.11 + 2.))); } n = normalize(n + mix(vec3(-.30*cos(W.x*.16 + W.z*.30 + 5.*bruit(W.xz*.018)), 0., -.45*cos(W.x*.16 + W.z*.30 + 5.*bruit(W.xz*.018)))*.5, .95*grenu(W, .17), r)); c = mix(s, b, r); vif = r*.35;
  }
  else if (k < 11.5) {                                                                                     // les coraux cerveaux et leur labyrinthe
    float va = floor(q.x); float l = abs(sin(bruit(W*.075 + va*3.)*19. + 1.4*bruit(W*.17))), z = smoothstep(.25, .75, l); vec3 cr = va < .5 ? vec3(.80,.72,.36) : va < 1.5 ? vec3(.86,.46,.34) : vec3(.56,.74,.42), cx = va < .5 ? vec3(.10,.34,.20) : va < 1.5 ? vec3(.34,.10,.24) : vec3(.10,.28,.34);
    c = mix(cx, cr, z)*(.8 + .35*bruit(W*.8)); n = normalize(n + (z - .5)*.3*n + .25*grenu(W, .5)); m.lustre = .15; vif = 1.1*(1. - z);
  }
  else if (k < 12.5) {                                                                                     // les coraux tables : des anneaux de pousse, un bord clair
    float va = floor(q.x); vec3 b = va < .5 ? vec3(.66,.44,.78) : va < 1.5 ? vec3(.36,.62,.58) : va < 2.5 ? vec3(.88,.56,.34) : vec3(.78,.40,.52); float r = q.y; c = b*(.62 + .5*bruit(W*.3))*(.85 + .15*sin(r*70.)); c = mix(c, vec3(1.,.95,.86), smoothstep(.70, .80, r)*smoothstep(.92, .82, r)*.75); n = normalize(n + .8*grenu(W, .42)); vif = .6;
  }
  else if (k < 13.5) {                                                                                     // les éponges : des tubes creux et côtelés
    float va = floor(q.x), a = fract(q.x)*6.2832; vec3 b = va < .5 ? vec3(1.,.78,.10) : va < 1.5 ? vec3(.66,.26,.82) : vec3(.86,.34,.18); float co = .5 + .5*sin(a*11. + 1.5*sin(W.y*.15)); c = b*(.55 + .5*co)*(.8 + .4*bruit(W*.4)); c = mix(c, b*.10, smoothstep(.62, .74, q.y)); c = mix(c, b*1.2 + .1, smoothstep(.52, .58, q.y)*smoothstep(.66, .60, q.y)*.7); n = normalize(n + .5*grenu(W, .35)); m.trans = .3; vif = .5;
  }
  else if (k < 14.5) { float s = .5 + .5*sin(q.y*46.); c = mix(vec3(.52,.47,.40), vec3(.92,.88,.78), s*.6 + .4*bruit(W*.3)); c = mix(c, vec3(.60,.34,.44), .5*smoothstep(.5, .7, bruit(W*.08))); n = normalize(n + .5*grenu(W, .3)); }          // la coquille du bénitier
  else if (k < 15.5) {                                                                                     // son manteau, tacheté de bleu électrique
    vec2 p = vec2(q.x*34., q.y*5.); float b = bruit(p*1.3); vec3 a = mix(vec3(.02,.16,.55), vec3(.10,.72,.86), smoothstep(.3, .7, b)); float t = smoothstep(.36, .26, length(vec2(fract(p.x) - .5, (fract(p.y) - .5)*.8))); c = mix(a, vec3(.02,.03,.18), t*.85); c = mix(c, vec3(.36,1.,.80), smoothstep(.12, .02, abs(q.y - .93))*.8); m.lustre = .75; m.feu = c*(.18 + .3*pow(max(dot(n, V), 0.), 3.)); vif = 1.;
  }
  else if (k < 16.5) {                                                                                     // la carapace de la tortue
    vec2 p = vec2(q.x*13., q.y*7.); vec2 i = floor(p), f = fract(p); float d1 = 9., d2 = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 e = vec2(float(x), float(y)); vec2 w = i + e; w.x = mod(w.x, 13.); float d = length(e + .5 + .28*(vec2(h2(w), h2(w + 9.)) - .5) - f); if (d < d1) { d2 = d1; d1 = d; } else d2 = min(d2, d); }
    float j = smoothstep(.02, .16, d2 - d1); c = mix(vec3(.86,.76,.46), mix(vec3(.20,.13,.06), vec3(.62,.36,.12), bruit(vec2(atan(f.y - .5, f.x - .5)*4., d1*3.) + i*3.)), j); if (q.y > .74) c = vec3(.90,.82,.58)*(.8 + .2*j); m.lustre = .35;
  }
  else if (k < 17.5) { float t = smoothstep(.10, .22, abs(bruit(W*.24 + g*30.) - .5)); vec2 p = vec2(q.x*12., q.y*5.); float e = smoothstep(.5, .36, length(fract(p + vec2(.5*mod(floor(p.y), 2.), 0.)) - .5)); c = mix(vec3(.88,.80,.54), vec3(.24,.24,.16), e*.85); m.lustre = .25; }        // sa peau
  else if (k < 29.5) {                                                                                     // les poissons : q.x va du museau (0) à la queue (1), au-delà ce sont les nageoires
    float u = q.x, a = q.y*6.2832, h = sin(a), nag = step(1.5, u); u -= nag*2.; float ec = .5 + .5*sin(u*150. + 3.14*step(0., sin(a*22.)))*sin(a*22.);
    vec3 b = mix(uK2, uK1, smoothstep(-.55, .45, h)); if (nag > .5) b = uK3*(.72 + .28*sin(q.y*60.));
    if (k < 20.5) { float w = 9.; for (int i = 0; i < 3; i++) { float x = i == 0 ? .235 : i == 1 ? .52 : .83; w = min(w, abs(u + .025*h*(i == 1 ? 1. : .4) - x) - (i == 1 ? .052 : .036)); } if (nag < .5 || u < .99) { b = mix(b, vec3(.03,.02,.02), smoothstep(.026, .016, w)); b = mix(b, vec3(1.,.98,.95), smoothstep(.006, -.004, w)); } if (nag > .5) b = mix(b, vec3(.03,.02,.02), smoothstep(.74, .84, q.y)); }       // le clown
    else if (k < 21.5) { if (nag < .5) { float e = length(vec2((u - .60)/.20, (h - .30)/.34)), l = smoothstep(.20, .28, u)*step(.08 - .5*smoothstep(.55, .95, u), h); b = mix(b, vec3(.015,.02,.06), l*smoothstep(.75, 1., e)); if (u > .93) b = uK3; } else if (u < .99) b = mix(uK1, vec3(.02), smoothstep(.6, .9, q.y)); }      // le chirurgien bleu
    else if (k < 23.5 && k > 22.5) { float l = sin((u*17. + h*3.2)*2.6); if (nag < .5) { b = mix(b, uK3*.55, smoothstep(.55, .9, l)*step(.24, u)*.7); b = mix(b, vec3(.02), smoothstep(.040, .025, abs(u - .135 - .02*h))); b = mix(b, uK3, smoothstep(.70, .95, u)); } else b = mix(b, vec3(.02), smoothstep(.10, .05, abs(q.y - .80))); }       // le papillon
    else if (k > 23.5 && k < 24.5) { b = mix(b, uK3, .75*smoothstep(.35, .8, ec)*(1. - nag)); b = mix(b, vec3(1.,.42,.55), smoothstep(.16, .08, u)*(1. - nag)); if (nag > .5) b = mix(uK3, uK2, smoothstep(.2, .8, q.y)); }                       // le perroquet
    else if (k > 24.5) { float t = bruit(vec2(u*46., q.y*18.)); b = mix(uK1, uK2, smoothstep(.42, .55, t)); }                                            // la murène
    c = b*(.84 + .20*ec*(1. - nag)); m.trans = nag*.8; m.lustre = nag > .5 ? .1 : .62; c = mix(c, vec3(1.), .10*pow(max(dot(n, V), 0.), 6.)*(1. - nag));
    if (nag < .5) { float r = length(vec2((u - (k > 24.5 ? .035 : .115))*(k > 24.5 ? 5. : 1.55), (abs(abs(q.y - .25) - (k > 24.5 ? .13 : .135)))*2.1)); if (cos(a)*cos(a) > .15) { float R = k > 24.5 ? .055 : .050; c = mix(c, vec3(.95,.90,.70), smoothstep(R, R*.86, r)); c = mix(c, vec3(.01), smoothstep(R*.72, R*.6, r)); } }
    vif = .25;
  }
  else if (k < 30.5) { c = mix(vC, mix(vC*1.5 + .15, vec3(1.,.90,.96), .6), smoothstep(.70, 1., q.x)); m.trans = .7; m.lustre = .3; vif = 1.; }            // les anémones
  else if (k < 31.5) { float p = smoothstep(.62, .78, bruit(W*.62)); c = vC*(.68 + .4*g); c = mix(c, vC*.55 + vec3(.50,.47,.40), smoothstep(.60, 1., q.x)*step(.5, g)*.8); c = mix(c, c*1.4 + .04, p*.5); c *= .74 + .5*bruit(W*1.7); n = normalize(n + .7*grenu(W, .55)); vif = .7; }        // les coraux branchus
  else if (k < 32.5) { c = vC*(.75 + .5*g); m.trans = .5; vif = .6; }                                        // les éventails de mer
  else m.lustre = k > 41.5 ? .55 : .2;
  // La lumière du soleil, froissée par les vagues, danse sur tout ce qui la reçoit.
  float ca = reflet(W)*smoothstep(-.15, .7, n.y)*smoothstep(-60., 260., W.y + 120.); m.c = c*(1. + uCause*ca);
  m.feu += uNuit*vif*c*c*2.6*(.7 + .3*sin(uT*.8 + W.x*.02 + W.y*.03));
}`;
const VENT = `uniform float uSouffle;
vec3 vent(vec3 p){
  if (uNage > .001) { vec4 r = vec4(-uTourne.xyz, uTourne.w); vec3 l = tourne(r, p - uLieu)/uTaille; float a = smoothstep(14., -46., l.x); p += tourne(uTourne, vec3(0., 0., uTaille*(a*a*9.*sin(uT*(7. + 3.*uSouffle) + uNage*7. + l.x*.075)))); }
  else if (uNage < -.001) { float h = max(0., p.y - uLieu.y)/60.; h = -uNage*h*sqrt(h + .05)*(1. + 1.6*uSouffle); p.x += h*(9.*sin(uT*.85 + p.x*.013 + p.z*.02) + 2.6*sin(uT*2.1 + p.x*.09 + p.y*.05)); p.z += h*(6.*sin(uT*.7 + p.x*.02) + 2.6*cos(uT*1.9 + p.z*.10 + p.y*.04)); }
  return p; }`;
const CREUX = 'float creux(vec3 p, vec3 n){ return mix(.34, 1., smoothstep(-.7, .5, n.y))*mix(.46, 1., smoothstep(-40., 130., p.y + 60.*n.y)); }';
const AIR = 'uniform vec3 uBrume, uAbsorbe; vec3 air(vec3 c, vec3 p){ float d = max(0., length(uOeil - p) - 960.); c = max(mix(vec3(dot(c, vec3(.3, .55, .15))), c, 1.42), 0.); c *= exp(-uAbsorbe*d*.0011); float b = 1. - exp(-d*d*.0000021); return mix(c, uBrume*(.58 + .40*clamp(p.y/420., 0., 1.)), b); }';

// ---------- Les coraux ----------
const CORAUX = {
  // Un buisson de corne de cerf : chaque branche se divise, les pointes neuves sont blanches.
  buisson(S, r, rgb, n = 7, L = 30, w = 4.2, haut = .8) {
    const pousse = (p, d, l, e, k) => { const f = plus(p, fois(d, l)), c = plus(mele(p, f, .5), [0, l * .08, 0]); S.tube(p, c, f, e, k ? e * .8 : e * .42, rgb, { type: 31, g: k ? .1 + .39 * r() : .51 + .48 * r() }); if (!k) return; for (let i = 0, m = r() < .45 ? 3 : 2; i < m; i++) pousse(f, unite(plus(d, [S.j(.9), S.j(.4) + .35, S.j(.9)])), l * (.68 + .22 * r()), e * .78, k - 1); if (r() < .7) { const q = plus(p, fois(d, l * .55)); S.tube(q, null, plus(q, fois(unite([S.j(1), .9, S.j(1)]), l * .5)), e * .6, e * .34, rgb, { type: 31, g: .8 }); } };
    for (let i = 0; i < n; i++) { const a = i / n * TAU + S.j(.4); pousse([Math.cos(a) * 5, -4, Math.sin(a) * 5], unite([Math.cos(a), haut + .5 * r(), Math.sin(a)]), L * (.7 + .4 * r()), w, 3); }
  },
  // Un éventail de mer : un arbre plat, tendu en travers du courant.
  eventail(S, r, rgb, H = 120) {
    const bout = (p, a, l, e, k) => { const f = plus(p, [Math.sin(a) * l, Math.cos(a) * l, S.j(1.5)]); S.tube(p, plus(mele(p, f, .5), [S.j(2), S.j(2), 0]), f, e, e * .8, rgb, { type: 32 }); if (k <= 0) return; const m = k > 5 ? 3 : 2; for (let i = 0; i < m; i++) bout(f, Math.max(-1.75, Math.min(1.75, a + (i - (m - 1) / 2) * (.52 + .16 * r()) + S.j(.10))), l * (.80 + .12 * r()), Math.max(.42, e * .70), k - 1); };
    bout([0, -6, 0], S.j(.1), H * .22, 4.2, 7);
  },
  anemone(S, r, rgb) { S.grain([0, -3, 0], [0, 5, 0], 25, 22, fois(rgb, .6), { type: 42 }); for (let i = 0; i < 240; i++) { const a = i * 2.39996, d = 25 * Math.sqrt(i / 240), c = Math.cos(a), s = Math.sin(a), l = 24 + 12 * r(), o = (d / 25) ** 2; S.tube([c * d, 6 - 6 * o, s * d], [c * (d + l * o * .62), 6 + l * (.60 - .34 * o), s * (d + l * o * .62)], [c * (d + l * (.12 + .72 * o)) + S.j(6), 6 + l * (1.02 - 1.12 * o) + S.j(4), s * (d + l * (.12 + .72 * o)) + S.j(6)], 2.7, 2.1, rgb, { type: 30, ne: 0 }); } },
  // Une comatule : vingt bras de plumes.
  comatule(S) { for (let b = 0; b < 18; b++) { const a = b * 2.39996, o = .35 + .5 * S.r(), P = f => [Math.cos(a) * 30 * f * (o + f * .4), 34 * f * (1.25 - .55 * f), Math.sin(a) * 30 * f * (o + f * .4)]; for (let i = 0; i < 18; i++) { const f = .08 + .9 * (i >> 1) / 9, c = i % 2 ? 1 : -1; S.dans(P(f), [Math.cos(a) * .5 - Math.sin(a) * c, .35, Math.sin(a) * .5 + Math.cos(a) * c], 1, () => S.petale(1.571, .06, .4, 8 * (1 - f * .6), 1.3, { type: 1, onde: 0, forme: .8 })); } } },
  algue(S) { for (let i = 0; i < 10; i++) S.dans([S.j(6), -2, S.j(6)], [S.j(.35), 1, S.j(.35)], 1, () => S.petale(0, .02, .5, 34 + 16 * S.r(), 4.2, { type: 2, creux: .3, onde: 1, forme: .8, pointe: .5 }), S.r() * 6); },
  // Les vers arbres de Noël : deux spirales de plumes, qui rentrent d'un coup dans le corail.
  ver(S) { for (const c of [-1, 1]) for (let i = 0; i < 26; i++) { const f = i / 26, a = f * 20 * c, R = 4.6 * (1 - f) + .5; S.dans([c * 3.4, 1 + f * 13, 0], [Math.cos(a), .5, Math.sin(a)], 1, () => S.petale(0, 1.2, .3, R, 1.5, { type: 1, onde: 0, forme: .8 })); } },
};
// Un poisson : deux profils (dos et ventre), une épaisseur, puis des nageoires fines cousues dessus.
const poisson = ({ L = 40, dos, ventre, large = .34, queue = [12, 13, .4], dorsale = [.22, .86, 7], anale = [.55, .86, 6], pec = 9 }) => {
  const P = [], I = [], lis = (t, u) => { const x = u * (t.length - 1), i = Math.min(t.length - 2, Math.floor(x)), f = x - i, k = f * f * (3 - 2 * f); return t[i] + (t[i + 1] - t[i]) * k; }, X = u => L * (.5 - u), nr = 22, na = 14;
  const pt = (u, a) => { const s = Math.sin(a), h = s > 0 ? lis(dos, u) : lis(ventre, u), e = (lis(dos, u) + lis(ventre, u)) * large * (1 - .35 * u); return [X(u), s * h, Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 1.15 * e]; };
  for (let i = 0; i <= nr; i++) for (let k = 0; k <= na; k++) { const u = (i / nr) ** 1.25, a = k / na * TAU, d1 = moins(pt(Math.min(1, u + .02), a), pt(Math.max(0, u - .02), a)), d2 = moins(pt(u, a + .12), pt(u, a - .12)); let n = croix(d2, d1); n = Math.hypot(...n) < 1e-6 ? [1, 0, 0] : unite(n); const p = pt(u, a); if (n[1] * p[1] + n[2] * p[2] < 0) n = fois(n, -1); P.push(...p, ...n, u, k / na); }
  for (let i = 0; i < nr; i++) for (let k = 0; k < na; k++) { const q = i * (na + 1) + k; I.push(q, q + 1, q + na + 1, q + 1, q + na + 2, q + na + 1); }
  const voile = (A, B, u0, u1, n = 10) => { const d = P.length / 8; for (let i = 0; i <= n; i++) for (const [f, v] of [[A, 0], [B, 1]]) P.push(...f(i / n), 0, 0, 1, 2 + u0 + (u1 - u0) * i / n, v); for (let i = 0; i < n; i++) { const q = d + i * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } };
  const crete = (s, [a, b, h], t) => voile(f => { const u = a + (b - a) * f; return [X(u), s * lis(t, u) * .93, 0]; }, f => { const u = a + (b - a) * f; return [X(u) - h * .5 * f - 1, s * (lis(t, u) + h * Math.sin(Math.min(1, f * 3.2) * 1.571) * (1 - .35 * f) * (f > .97 ? .5 : 1)), 0]; }, a, b);
  if (dorsale) crete(1, dorsale, dos); if (anale) crete(-1, anale, ventre);
  if (queue) { const h = lis(dos, 1), [l, e, c] = queue; voile(f => [-L * .5 + 1.5, (f * 2 - 1) * h, 0], f => [-L * .5 - l * (1 - c * (1 - (f * 2 - 1) ** 2)), (f * 2 - 1) * e, 0], 1, 1.2, 12); }
  if (pec) for (const s of [-1, 1]) { const x = X(.30), z = s * lis(dos, .3) * large * 1.6, d = P.length / 8; for (let i = 0; i <= 6; i++) { const f = i / 6, a = -.9 + 1.5 * f; for (const v of [0, 1]) P.push(x - v * pec * Math.cos(a * .8) , -lis(ventre, .3) * .25 + v * pec * .75 * Math.sin(a), z + s * v * pec * .42, 0, .3, s, 2.3, v); } for (let i = 0; i < 6; i++) { const q = d + i * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
  return { P, I };
};
const POISSONS = {
  clown: { t: 20, k: [[1, .42, .03], [1, .52, .10], [1, .46, .05]], p: { L: 34, dos: [1, 7, 9.5, 9, 6, 3.4], ventre: [1, 6, 9, 8.5, 5.5, 3.4], large: .33, queue: [10, 7.5, -.15], dorsale: [.24, .84, 5], anale: [.55, .84, 5], pec: 9 } },
  chirurgien: { t: 21, k: [[.03, .20, .95], [.08, .34, 1], [1, .84, .06]], p: { L: 46, dos: [1, 10, 14, 13.5, 9, 3], ventre: [1, 9, 13, 12.5, 8, 3], large: .20, queue: [12, 13, .45], dorsale: [.18, .92, 5], anale: [.45, .92, 4.5] } },
  jaune: { t: 22, k: [[1, .84, .05], [1, .90, .20], [1, .78, .02]], p: { L: 38, dos: [1, 9, 15, 15, 9, 2.6], ventre: [1, 7, 13, 13.5, 8, 2.6], large: .18, queue: [10, 10, .2], dorsale: [.22, .92, 11], anale: [.44, .92, 9] } },
  papillon: { t: 23, k: [[1, .97, .84], [1, 1, .95], [1, .78, .06]], p: { L: 40, dos: [1, 6, 16, 17, 11, 3], ventre: [1, 5.5, 14, 15, 10, 3], large: .16, queue: [9, 9, .05], dorsale: [.26, .94, 8], anale: [.50, .94, 8] } },
  perroquet: { t: 24, k: [[.02, .42, .56], [.16, .72, .44], [.98, .34, .46]], p: { L: 74, dos: [5, 14, 17, 16, 11, 6], ventre: [5, 13, 16, 15, 10, 6], large: .30, queue: [15, 15, .5], dorsale: [.24, .88, 6], anale: [.58, .88, 5], pec: 15 } },
  anthias: { t: 22, k: [[1, .32, .10], [1, .52, .34], [1, .36, .52]], p: { L: 26, dos: [1, 5, 6.4, 5.8, 3.8, 1.8], ventre: [1, 4.6, 5.8, 5.2, 3.4, 1.8], large: .28, queue: [13, 9, .75], dorsale: [.24, .84, 3.4], anale: [.55, .84, 3], pec: 6 } },
  demoiselle: { t: 22, k: [[.02, .20, .98], [.10, .46, 1], [.40, .72, 1]], p: { L: 22, dos: [1, 5, 6.6, 6, 4, 1.8], ventre: [1, 4.6, 6, 5.6, 3.6, 1.8], large: .28, queue: [9, 7, .6], dorsale: [.24, .84, 3], anale: [.55, .84, 2.6], pec: 5 } },
  murene: { t: 25, k: [[.98, .86, .30], [.20, .13, .06], [.60, .48, .14]], p: { L: 170, dos: [4, 9.5, 9, 9, 8.5, 8, 7, 5], ventre: [4, 8.5, 8, 8, 7.5, 7, 6, 4], large: .40, queue: null, dorsale: [.07, .98, 5], anale: null, pec: 0 } },
};
const tortue = () => {
  const c = poser(tournage([[0, 25], [16, 23], [31, 15], [40, 5], [43, 0], [38, -5], [22, -9], [0, -10]], 36, 5), [0, 0, 0], [0, 0, 0, 1], [1.12, 1, .92]), aile = (L, l) => { const P = [], I = []; for (let i = 0; i <= 12; i++) for (let k = 0; k <= 8; k++) { const f = i / 12, a = k / 8 * TAU, w = l * Math.sin(Math.PI * Math.min(1, f * .86 + .13)) ** .6; P.push(-f * f * L * .55 + Math.cos(a) * w * .5, Math.sin(a) * w * .10, f * L, Math.cos(a) * .25, Math.sin(a), 0, f, k / 8); } for (let i = 0; i < 12; i++) for (let k = 0; k < 8; k++) { const q = i * 9 + k; I.push(q, q + 1, q + 9, q + 1, q + 10, q + 9); } return { P, I }; };
  return { carapace: c, avant: aile(66, 21), arriere: aile(30, 15), tete: poser(tournage([[0, 15], [6, 13], [9.5, 6], [9, -2], [7, -10], [7, -20]], 18, 4), [0, 0, 0], tour([0, 0, 1], -Math.PI / 2), [1, 1, .9]) };
};
const benitier = () => {
  const n = 72, P = [], I = [], bord = (a, k, s) => { const o = 11 * Math.sin(a * 5) * (.4 + .6 * k); return [Math.cos(a) * 46 * k, 26 * k ** 1.6 + s * (3 + 5 * k) + o * .42 * k, Math.sin(a) * (24 + o * .6) * k]; };
  const nappe = (f, m) => { const d = P.length / 8; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const e = .01, A = f(i / n, j / m), B = f(i / n + e, j / m), C = f(i / n, Math.min(1, j / m + e)), D = f(i / n, Math.max(0, j / m - e)); P.push(...A, ...unite(croix(moins(C, D), moins(B, A))), i / n, j / m); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = d + i * (m + 1) + j; I.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); } };
  nappe((u, v) => { const a = u * TAU, r = 1 + .06 * Math.sin(a * 26) * v; return fois(bord(a, .12 + .88 * v, 0), r); }, 10); const coque = { P: P.splice(0), I: I.splice(0) };
  nappe((u, v) => { const a = u * TAU, k = .16 + .90 * v, p = bord(a, k, 0); return [p[0], p[1] * .55 + 13 + 6 * v + 2.4 * Math.sin(a * 11 + v * 4) * v - 9 * (1 - v) ** 3, p[2] * (.55 + .5 * v)]; }, 12); return { coque, manteau: { P, I } };
};

CREATIONS.push({
  id: 'barriere', nom: 'Le grand récif', envie: 'Je veux le grand récif', autre: 'Plonger ailleurs', teinte: '#ff8f6b', pastille: 'a', maitresse: true, largeur: 744, hauteur: 816, repos: 5,
  astuce: 'Glisse pour nager autour du récif, déplace la souris pour bouger le soleil, clique pour surprendre les poissons.',
  palettes: { lagon: pal('Lagon', [.01,.36,.62], [.06,.66,.82], [.56,.96,.98], [1,.96,.82]), large: pal('Grand bleu', [.01,.16,.46], [.04,.38,.80], [.40,.80,1], [.80,.94,1]), couchant: pal('Couchant', [.26,.14,.42], [.72,.36,.52], [1,.76,.50], [1,.70,.42]), nuit: pal('Nuit fluorescente', [.02,.03,.16], [.05,.08,.36], [.22,.30,.80], [.34,.44,1]) },
  source: Object.values(CORAUX).map(f => f.toString()).join('\n\n') + '\n\n' + poisson.toString() + '\n' + MATIERE.trim(),
  preparer(gl, outils) {
    const { programme, plein, VS_PLEIN, ENTETE, communs, vide, additif, BRUIT } = outils, atelier = monter(gl, outils, { matiere: MATIERE, vent: VENT, creux: CREUX, air: AIR, carte: 1280 });
    // L'eau : la surface brillante tout en haut, les massifs lointains, puis le bleu.
    const eau = programme(VS_PLEIN, ENTETE + `uniform vec4 uCam; uniform float uNuit; void main(){ vec2 p = P; float hz = uCam.y; vec2 s = p - uCam.zw; float y = clamp(p.y/hz, 0., 1.4); vec3 c = mix(mix(uC*.80, uB*.78, smoothstep(0., .34, y)), uA*.62, smoothstep(.12, .95, y)); float sf = smoothstep(120., 0., p.y); vec2 v = vec2(p.x*.012 + uCam.x*4., 26./(p.y + 26.)*6. + uT*.12); c += uD*sf*(.42*pow(1. - abs(bruit(v*vec2(1.6, 1.) + uT*.10) - .5)*2., 6.) + .10*bruit(v*3.));
      c += uD*(.55*exp(-dot(s, s)/9000.) + .20*exp(-length(s)/130.)); float a = atan(s.x, s.y + 90.), r = bruit(vec2(a*13. + uCam.x*3., uT*.16))*bruit(vec2(a*29. - 4., uT*.23 + 3.)); c += uD*r*.42*smoothstep(620., 40., p.y)*smoothstep(1.4, .3, abs(a))*mix(1., .5, uNuit);
      for (float k = 0.; k < 3.; k++) { float X = p.x + uCam.x*(520. + 160.*k) + 170.*k, h = hz - 34. + 26.*k - (100. - 14.*k)*smoothstep(.35, .8, bruit(vec2(X*.0062 + k*7., 1.))) - 26.*bruit(vec2(X*.031, k)) - 9.*bruit(vec2(X*.13, k + 4.)); float d = smoothstep(h - 1.5, h + 2., p.y); c = mix(c, mix(uB, uA, .52 + .20*k)*(.74 - .15*k + .14*bruit(p*.07)), d*(.55 + .12*k)); } o = vec4(c*smoothstep(0., 1., uT), 1.); }`);
    const rayons = programme(VS_PLEIN, ENTETE + `precision highp sampler2DShadow; uniform sampler2DShadow uCarte; uniform mat4 uOmbre; uniform vec3 uOeil, uDroite, uHaut, uAvant; uniform float uForce; void main(){ vec2 e = uv*2. - 1.; vec3 d = normalize(uAvant*3.06 + uDroite*e.x*.9114 + uHaut*e.y); float s = 0., b = h2(gl_FragCoord.xy); for (float i = 0.; i < 12.; i++) { vec3 q = uOeil + d*(960. + 640.*(i + b)/12.); vec4 l = uOmbre*vec4(q, 1.); vec3 u = l.xyz*.5 + .5; float v = texture(uCarte, vec3(u.xy, u.z - .003)); float f = bruit(vec3(l.xy*7., uT*.22)); s += v*smoothstep(.42, .80, f)*smoothstep(-20., 200., q.y); } o = vec4(uD*s/12.*uForce*smoothstep(1., 4., uT), 1.); }`);
    // Des bulles qui montent, et le plancton en suspension.
    const poussiere = programme(`#version 300 es
precision highp float; precision highp int; uniform float uT, uAge; uniform mat4 uVue; out vec2 q; out float vA, vB;
${BRUIT}
void main(){ float i = float(gl_InstanceID); vec3 p; float r; vB = step(90., i);
  if (i < 90.) { p = vec3(h1(i + 1.) - .5, h1(i + 2.), h1(i + 3.) - .5)*vec3(760., 560., 560.); p += vec3(26.*sin(uT*.16 + i), 14.*sin(uT*.23 + i*2.), 20.*cos(uT*.19 + i*2.)); r = 1. + 1.3*h1(i + 7.); vA = .22 + .25*sin(uT*(.5 + h1(i)) + i*3.); }
  else if (i < 150.) { float c = floor(h1(i)*4.), f = fract(uT*(.10 + .03*h1(c)) + h1(i + 4.)*.7 + c*.25); p = vec3(c < 1. ? -150. : c < 2. ? 190. : c < 3. ? 40. : -260., 20. + 620.*f, c < 1. ? 120. : c < 2. ? 60. : -60.); p.xz += (6. + 18.*f)*vec2(sin(f*24. + i*2.), cos(f*21. + i)); r = (1.4 + 3.*h1(i + 9.))*(1. + f*.6); vA = .8*smoothstep(0., .05, f)*smoothstep(1., .85, f)*step(.45, fract(uT*.10 + c*.37)); }
  else { float a = h1(i)*6.283, k = max(0., uAge - h1(i + 5.)*.7), v = 90. + 120.*h1(i + 6.); p = vec3(cos(a)*(20. + 90.*h1(i + 8.))*(1. - exp(-k*2.)), 80. + 60.*h1(i + 3.) + v*k, 120. + sin(a)*60.); p.x += 7.*sin(k*6. + i); r = 1.4 + 4.4*h1(i + 9.)*h1(i + 10.); vA = step(.01, k)*smoothstep(4.5, 3.4, k)*.9; }
  vec4 c = uVue*vec4(p, 1.); q = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; c.xy += q*r*vec2(3.36, 3.06); vA *= smoothstep(1., 3., uT); gl_Position = c; }`, `#version 300 es
precision highp float; in vec2 q; in float vA, vB; out vec4 o; uniform vec3 uD, uC; void main(){ float d = length(q); if (d > 1.) discard; float b = smoothstep(.62, .92, d)*smoothstep(1., .94, d)*.8 + .9*smoothstep(.34, .10, length(q - vec2(-.34, .38))) + .10; o = vec4(mix(uD, uC, .4*vB), max(vA, 0.)*mix(smoothstep(1., 0., d), b, vB)); }`);
    let m = null, g0 = null, scene = [], bancs = [], vers_ = [], foyers = [], lampe = [0, 0];
    const batir = () => {
      m = {}; for (const [n, d] of Object.entries(POISSONS)) m[n] = atelier.solide(poisson(d.p), d.t);
      const S0 = terrain(-760, 760, -560, 760, 190, 165, sol); for (let i = 0; i < S0.P.length; i += 8) S0.P[i + 6] = Math.min(1, roche(S0.P[i], S0.P[i + 2]) / 60); m.sol = atelier.solide(S0, 10);
      for (const n of ['comatule', 'algue', 'ver']) { const S = sculpteur(Moteur.hasard(n.length * 31 + 5)); CORAUX[n](S); m[n] = atelier.modele(S, n === 'algue' ? [8, 2] : [3, 1]); }
      const T = tortue(); for (const n of ['avant', 'arriere', 'tete']) m['tortue_' + n] = atelier.solide(T[n], 17); m.tortue = atelier.solide(T.carapace, 16); const B = benitier(); m.coque = atelier.solide(B.coque, 14); m.manteau = atelier.solide(B.manteau, 15);
    };
    const composer = graine => {
      const r = Moteur.hasard(graine * 23 + 11), j = a => (r() * 2 - 1) * a, S = sculpteur(r), cerveaux = [], tables = [], eponges = []; scene = [{ m: m.sol }]; bancs = []; vers_ = []; foyers = [];
      const pente = (x, z) => unite([sol(x - 6, z) - sol(x + 6, z), 14, sol(x, z - 6) - sol(x, z + 6)]), pris = [], libre = (x, z, d) => { if (pris.some(p => Math.hypot(p[0] - x, p[1] - z) < p[2] + d)) return false; pris.push([x, z, d]); return true; };
      const chercher = (d, min, zmin = -240, zmax = 210, lim = 380) => { for (let i = 0; i < 90; i++) { const x = j(lim), z = zmin + (zmax - zmin) * r(); if (roche(x, z) > min && libre(x, z, d)) return [x, sol(x, z), z]; } return null; };
      const eventail = (x, z, H, rgb, a) => { const E = sculpteur(r); CORAUX.eventail(E, r, rgb, H); scene.push({ m: atelier.modele(E, [2, 1], [1, 3]), o: [x, sol(x, z), z], q: tour([0, 1, 0], a), nage: -.55, croit: [.6, 2.4] }); pris.push([x, z, 20]); };
      const anemone = (x, z, s, rgb) => { const E = sculpteur(r); CORAUX.anemone(E, r, rgb); const y = sol(x, z) + 1; scene.push({ m: atelier.modele(E, [2, 1], [5, 5]), o: [x, y, z], s, nage: -1, croit: [1, 1.8] }); pris.push([x, z, 30 * s]); foyers.push([x, y + 34 * s, z, s]); };
      // Les grandes pièces d'abord, placées à la main ; le hasard remplit ensuite les trous.
      anemone(-62, 118, 1.25, [.86, .50, .62]); anemone(196, 30, 1.0, [.50, .74, .50]); eventail(262, 40, 150, [.72, .16, .58], -.25); eventail(-300, 10, 165, [.96, .46, .10], .3); eventail(70, -120, 130, [.90, .16, .22], .12); eventail(-165, -120, 150, [.60, .22, .78], -.2);
      const Ben = [92, sol(92, 168) + 5, 168]; pris.push([92, 168, 62]); scene.push({ m: m.coque, o: Ben, q: qx(tour([0, 1, 0], -.35), tour([1, 0, 0], .38)), s: 1.12 }, { m: m.manteau, o: Ben, q: qx(tour([0, 1, 0], -.35), tour([1, 0, 0], .38)), s: 1.12 });
      const profil = tournage([[0, 4], [5, 6], [7, -10], [11, -4], [36, 4], [54, 9], [59, 12.5], [56, 14], [34, 10], [0, 7.5]], 44, 3); for (let i = 0; i < profil.P.length; i += 8) { const x = profil.P[i], z = profil.P[i + 2], a = Math.atan2(z, x), k = 1 + .10 * Math.sin(a * 5 + 1) + .05 * Math.sin(a * 13); profil.P[i] *= k; profil.P[i + 2] *= k; }
      const table = (x, z, s, h, v) => { const y = sol(x, z), q = qx(tour([1, 0, .4], j(.10) + .10), tour([0, 1, 0], r() * 6)), o = [x, y + h, z]; tables.push(poser(profil, o, q, s, v)); S.tube([x + j(6), y - 8, z], null, [x, y + h + 4 * s, z], 13 * s, 8 * s, [.44, .36, .34], { type: 31, g: .2 }); const rgb = [[.72, .50, .86], [.42, .72, .66], [.96, .64, .40], [.88, .48, .60]][v]; for (let i = 0; i < 150 * s; i++) { const a = r() * TAU, d = 53 * Math.sqrt(r()) * s, p = [Math.cos(a) * d, (8 + 5 * (d / 53 / s) ** 2) * s, Math.sin(a) * d], w = plus(o, tourner(q, p)); S.tube(w, null, plus(w, [j(3), 5 + 5 * r(), j(3)]), 1.9, 1.1, rgb, { type: 31, g: .55 + .4 * r() }); } pris.push([x, z, 40 * s]); };
      table(-205, 20, 1.25, 34, 0); table(-262, -50, 1.05, 74, 2); table(168, -40, 1.15, 40, 1); table(-20, -135, 1.3, 40, 3); table(250, -130, 1.2, 46, 0); table(-120, -170, 1, 60, 1);
      const boule = tournage([[31, -14], [34, 2], [30, 16], [18, 27], [0, 31]], 40, 5); for (const [x, z, s, v] of [[-122, 62, 1.15, 0], [232, 118, 1.25, 1], [-8, 74, .72, 2], [150, 88, .7, 0], [-250, 150, 1.2, 2]]) { const y = sol(x, z) + 2; cerveaux.push(poser(boule, [x, y, z], tour([0, 1, 0], r() * 6), [s * 1.1, s, s], v)); pris.push([x, z, 34 * s]); for (let i = 0; i < 7; i++) { const a = r() * TAU, e = .25 + .75 * r(), n = [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e) * .7 + .35], d = unite(n); vers_.push({ o: plus([x, y, z], [d[0] * 34 * s * 1.1, d[1] * 30 * s, d[2] * 33 * s]), q: vers(d, r() * 6), s: .8 + .4 * r(), k: [[[.9, .10, .16], [1, .74, .5]], [[.10, .24, .9], [.6, .9, 1]], [[1, .72, .06], [1, 1, .7]], [[.62, .10, .7], [1, .7, 1]]][i % 4], f: r() }); } }
      const tubeE = tournage([[7, -8], [8, 10], [9.5, 34], [11.5, 52], [12.5, 58], [10.5, 60], [8.6, 56], [7, 40], [0, 22]], 26, 3); for (const [x, z, n, v] of [[32, -52, 6, 0], [-176, -28, 5, 1], [214, -40, 6, 1], [-300, 90, 5, 0], [126, -140, 5, 2]]) { for (let i = 0; i < n; i++) { const a = i / n * TAU, d = i ? 15 : 0; eponges.push(poser(tubeE, [x + Math.cos(a) * d, sol(x, z) - 4, z + Math.sin(a) * d], qx(tour([Math.sin(a), 0, -Math.cos(a)], i ? .16 + .12 * r() : 0), tour([0, 1, 0], r() * 6)), [.9 + .3 * r(), .75 + .65 * r(), .9 + .3 * r()], v)); } pris.push([x, z, 26]); }
      const tonneau = tournage([[17, -8], [26, 8], [32, 30], [30, 52], [27, 58], [23, 57], [20, 44], [0, 26]], 40, 4); eponges.push(poser(tonneau, [12, sol(12, 22) - 2, 22], [0, 0, 0, 1], 1, 2)); pris.push([12, 22, 34]);
      const TONS = [[.96, .52, .30], [.34, .46, .92], [.94, .80, .42], [.86, .36, .56], [.56, .80, .50], [.70, .48, .88], [.96, .66, .62]];
      for (let i = 0; i < 46; i++) { const p = chercher(17, 26); if (!p) continue; const s = .6 + .55 * r(); S.dans(p, mele([0, 1, 0], pente(p[0], p[2]), .5), s, () => CORAUX.buisson(S, r, TONS[Math.floor(r() * TONS.length)], 5 + Math.floor(r() * 3), 20 + 10 * r(), 3.4 + 1.6 * r(), .4 + .9 * r())); }
      for (let i = 0; i < 26; i++) { const p = chercher(9, 12); if (!p) continue; const v = Math.floor(r() * 3), s = .22 + .32 * r(); cerveaux.push(poser(boule, p, vers(pente(p[0], p[2])).map((x, i) => x), [s * 1.2, s, s], v)); }
      // Des doigts de corail partout où il reste de la place.
      for (let i = 0; i < 1500; i++) { const x = j(420), z = -230 + 450 * r(); if (roche(x, z) < 14) continue; const n = pente(x, z), y = sol(x, z), c = fois(TONS[Math.floor(Math.abs(Math.sin(x * .021 + 2) + Math.cos(z * .027 + x * .009)) * 3.4 + r() * .25) % TONS.length], .72), l = 5 + 8 * r(), d = unite(plus(n, [j(.5), .5, j(.5)])); S.tube([x, y - 2, z], null, plus([x, y, z], fois(d, l)), 2.6 + 1.6 * r(), 1.6 + 1.4 * r(), c, { type: 31, g: r() }); }
      const etoile = [58, 206]; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + .3, y = sol(...etoile) + 4; S.tube([etoile[0], y + 2, etoile[1]], null, [etoile[0] + Math.cos(a) * 24, y - 2, etoile[1] + Math.sin(a) * 24], 6, 3, [.10, .34, .96], { type: 31, g: .3 }); }
      scene.push({ m: atelier.modele(S, [2, 1], [2, 4]), croit: [.2, 2.6] }, { m: atelier.solide(assembler(cerveaux), 11) }, { m: atelier.solide(assembler(tables), 12) }, { m: atelier.solide(assembler(eponges), 13) });
      for (let i = 0; i < 9; i++) { const p = chercher(10, 40); if (p) scene.push({ m: m.comatule, o: plus(p, [0, 2, 0]), s: .8 + .4 * r(), q: tour([0, 1, 0], r() * 6), nage: -.6, k: [[[.95, .74, .05], [1, .95, .4]], [[.5, .04, .08], [.98, .3, .2]], [[.06, .08, .10], [.4, .9, .6]]][i % 3], croit: [1.5, 1.5] }); }
      for (let i = 0; i < 16; i++) { const x = j(330), z = -40 + 250 * r(); if (roche(x, z) > 30 || !libre(x, z, 8)) continue; scene.push({ m: m.algue, o: [x, sol(x, z), z], s: .7 + .5 * r(), q: tour([0, 1, 0], r() * 6), nage: -.9, k: i % 3 ? [[.10, .30, .08], [.56, .74, .18]] : [[.40, .08, .14], [.90, .36, .34]], croit: [1.2, 1.6] }); }
      // Qui nage où : chaque poisson suit sa propre courbe autour de son coin.
      const banc = (n, qui, c, e, v, s, serre = 1) => { const f = r() * 9; for (let i = 0; i < n; i++) bancs.push({ qui, c, e, v: v * (serre ? 1 : .8 + .4 * r()), f: serre ? f : r() * 40, d: serre ? [j(e[3] || 60), j((e[3] || 60) * .55), j((e[3] || 60) * .8)] : [0, 0, 0], s: s * (.85 + .3 * r()), h: 1 + 9 * r() }); };
      banc(46, 'anthias', [30, 300, -70], [170, 40, 90, 95], .22, .80); banc(16, 'demoiselle', [-190, 175, 60], [46, 14, 34, 52], .40, .85); banc(9, 'chirurgien', [120, 246, 40], [190, 34, 80, 100], .20, .95); banc(5, 'jaune', [-130, 240, 70], [120, 26, 60, 66], .24, .95);
      banc(2, 'papillon', [150, 150, 130], [60, 16, 34, 18], .30, 1.05); banc(2, 'papillon', [-250, 250, 40], [50, 18, 40, 18], .28, 1); banc(1, 'perroquet', [-40, 150, 190], [190, 26, 40], .17, .95, 0); banc(1, 'perroquet', [220, 330, -40], [120, 30, 90], .16, .9, 0); foyers.forEach(([x, y, z, s], i) => banc(i ? 2 : 4, 'clown', [x, y + 14, z + 12], [34 * s, 9, 20 * s], .75, (i ? .72 : .92) * s, 0));
    };
    const doux = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, cap = d => qx(tour([0, 1, 0], Math.atan2(-d[2], d[0])), tour([0, 0, 1], Math.asin(Math.max(-.5, Math.min(.5, d[1]))) * .8));
    return (t, o) => {
      if (!m) batir(); if (g0 !== o.graine) { g0 = o.graine; composer(g0 || 0); }
      const u = communs(t, o, this.palettes[o.palette]), nuit = o.palette === 'nuit' ? 1 : 0, age = u.uClic[2], peur = age < 9 ? Math.min(1, age * 2.6) * Math.exp(-Math.max(0, age - .9) * .75) : 0;
      lampe = mele(lampe, u.uSouris, t < .1 ? 1 : .08); const lacet = -u.uAngle[0] * 1.1 + .14 * Math.sin(t * .15), tang = Math.max(.02, Math.min(.85, .13 + u.uAngle[1] * .6 + .012 * Math.sin(t * .4))), D = 1200, vise = [0, 234, 0], oeil = plus(vise, [Math.sin(lacet) * Math.cos(tang) * D, Math.sin(tang) * D, Math.cos(lacet) * Math.cos(tang) * D]);
      const soleil = unite([-.34 + lampe[0] * .7, 1, .42 - lampe[1] * .4]), pose = [], C = this.palettes[o.palette];
      Object.assign(u, { uNuit: nuit, uSouffle: peur, uCause: nuit ? .5 : 1.5, uCle: fois(u.uD, nuit ? .5 : 1.08), uCiel: nuit ? [.09, .13, .34] : mele([.36, .42, .46], fois(u.uC, .5), .4), uSol: fois(plus(u.uA, [.34, .28, .24]), nuit ? .12 : .32), uBrume: mele(u.uA, u.uB, .30), uAbsorbe: nuit ? [1, .8, .3] : o.palette === 'couchant' ? [.3, .9, .7] : [.62, .10, .02] });
      for (const p of scene) { const q = { ...p }; if (p.croit) { q.g = Math.min(1, Math.max(0, (t - p.croit[0]) / p.croit[1])); if (!q.g) continue; } pose.push(q); }
      for (const v of vers_) { const s = v.s * doux((t - 2 - v.f) * 2) * (age < 7 ? doux((age - 2.4 - v.f * 2) * .8) + (age < .12 ? 1 - age / .12 : 0) : 1); if (s > .02) pose.push({ m: m.ver, o: v.o, q: v.q, s, k: v.k, muet: true }); }
      for (const b of bancs) {
        const P = T => { const e = b.e; return [b.c[0] + Math.sin(T) * e[0] + b.d[0] * (1 + .25 * Math.sin(T * 1.7 + b.h)), b.c[1] + Math.sin(T * 1.7 + 1) * e[1] + b.d[1] + 5 * Math.sin(T * 3.1 + b.h * 3), b.c[2] + Math.cos(T * (1 + .0)) * e[2] + b.d[2] * (1 + .25 * Math.cos(T * 1.3 + b.h * 2))]; }, T = t * b.v + b.f, a = P(T), d = unite(moins(P(T + .02), a)), fuite = unite([a[0] + 20, .35 * (a[1] - 150), a[2] - 90 + 60 * Math.sin(b.h)]), k = peur * (b.qui === 'clown' ? 0 : 120), l = plus(a, fois(fuite, k)); if (b.qui === 'clown') l[1] -= 30 * peur; l[1] = Math.max(l[1], sol(l[0], l[2]) + 16);
        const s = b.s * doux((t - 1.2 - (b.h % 1)) * .8), f = POISSONS[b.qui], vit = b.qui === 'clown' ? 0 : Math.max(0, 1 - Math.abs(age - .35) * 1.8) * (age < 1.2 ? 1 : 0); if (s > .02) pose.push({ m: m[b.qui], o: l, q: cap(unite(mele(d, fuite, vit))), s, k: f.k, nage: b.h, muet: b.s < .9 });
      }
      // La tortue plane au-dessus du récif ; la murène guette dans son trou, et sort quand on clique.
      const T = t * .085 + 2.3, pt = x => [Math.sin(x) * 210 - 10, 415 + 26 * Math.sin(x * 2.1), 30 + Math.cos(x) * 130], a = pt(T), q = qx(cap(unite(moins(pt(T + .02), a))), tour([1, 0, 0], .22 * Math.sin(T * 2))), bat = Math.sin(t * 1.25), S = 1.02 * doux((t - 1.5) / 2);
      if (S > .02) { pose.push({ m: m.tortue, o: a, q, s: S }, { m: m.tortue_tete, o: plus(a, tourner(q, [58 * S, 3 * S, 0])), q: qx(q, tour([0, 0, 1], .10 * Math.sin(t * .7))), s: S }); for (const c of [1, -1]) { const h = c > 0 ? [0, 0, 0, 1] : [1, 0, 0, 0]; pose.push({ m: m.tortue_avant, o: plus(a, tourner(q, [30 * S, -1 * S, c * 25 * S])), q: qx(q, qx(tour([1, 0, 0], -c * (.10 + .55 * bat)), qx(tour([0, 1, 0], c * .12 * Math.cos(t * 1.25)), h))), s: S }, { m: m.tortue_arriere, o: plus(a, tourner(q, [-34 * S, -2 * S, c * 20 * S])), q: qx(q, qx(tour([1, 0, 0], -c * .22 * Math.sin(t * 1.25 + 1)), qx(tour([0, 1, 0], -c * .5), h))), s: S }); } }
      const so = .5 + .5 * Math.sin(t * .5), sort = -66 + 10 * so + (age < 6 ? 72 * doux(age * 1.6 - .5) * (1 - doux((age - 3.2) / 2)) : 0), dm = unite([-.42, .30, .86]); pose.push({ m: m.murene, o: plus([176, sol(176, 128) + 6, 128], fois(dm, sort)), q: qx(cap(dm), tour([0, 1, 0], .05 * Math.sin(t * .9))), s: 1, k: POISSONS.murene.k, nage: 3 });
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); eau.utiliser({ ...u, uCam: [lacet, 400 - tang * 330, 200 + lampe[0] * 150 + 180 * lacet, -34] }); plein();
      const { vue, lum } = atelier.dessiner(pose, u, { oeil, vise, champ: 3.06, ratio: 576 / 632, soleil, centre: [0, 170, 0], rayon: 430, flou: 1.8 });
      const av = unite(moins(vise, oeil)), dr = unite(croix(av, [0, 1, 0])), ha = croix(dr, av); gl.disable(gl.DEPTH_TEST); additif(); gl.blendFunc(gl.ONE, gl.ONE); rayons.utiliser({ ...u, uCarte: 5, uOmbre: lum, uOeil: oeil, uAvant: av, uDroite: dr, uHaut: ha, uForce: nuit ? .10 : .17 }); plein();
      additif(); gl.enable(gl.DEPTH_TEST); gl.depthMask(false); poussiere.utiliser({ ...u, uVue: vue, uAge: age }); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, age < 6 ? 230 : 150); gl.depthMask(true); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    };
  },
});
}
