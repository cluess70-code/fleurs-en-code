// La visite : un musée en 3D où l'on avance de halte en halte, avec des flèches posées au sol. Un hall à huit côtés, une salle derrière chacun, toutes les créations aux murs.
// Mètres : x vers la droite, y vers le haut, z vers l'arrière. Chaque salle a son repère : u en travers, v en profondeur depuis le centre du hall.
window.Visite = (() => {
  const COTE = 9, A = COTE / 2 * (1 + Math.SQRT2), MUR = .4, V0 = A + MUR, LONG = 17, V1 = V0 + LONG, DEMI = 4.3, HAUT = 5.2, HALL = 7.4, YEUX = 1.65, PORTE = [2.3, 2.5, 4.7];   // porte : demi-largeur, début de l'arche, sommet
  const POUFS = [[-1.9, V0 + 5.2], [1.9, V0 + 10.6]];
  const VEDETTES = { jardin: 'bouquet', arbres: 'millenaire', eau: 'barriere', animaux: 'savane', paysages: 'montblanc', ciel: 'systeme', nuit: 'metropole', tableaux: 'nuit-etoilee' };   // l'œuvre géante au fond de chaque salle
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), borne = (x, a, b) => Math.max(a, Math.min(b, x)), tour = a => Math.atan2(Math.sin(a), Math.cos(a));

  const VUE = `#version 300 es
precision highp float; precision highp int;
uniform vec3 uOeil; uniform vec4 uLens; uniform vec2 uRegard; uniform float uMiroir;
vec4 voir(vec3 p){
  p.y *= uMiroir; p -= uOeil; float c = cos(uRegard.x), s = sin(uRegard.x); vec3 q = vec3(p.x*c + p.z*s, p.y, p.x*s - p.z*c);
  c = cos(uRegard.y); s = sin(uRegard.y); q = vec3(q.x, q.y*c - q.z*s, q.z*c + q.y*s); return vec4(q.xy*uLens.xy + uLens.zw*q.z, 1.0011*q.z - .1001, q.z);
}`;
  const VS_PAN = `${VUE}
uniform vec3 uO, uU, uV; uniform vec2 uTaille; out vec2 p; out vec3 w;
void main(){ p = vec2(gl_VertexID&1, gl_VertexID>>1)*uTaille; w = uO + uU*p.x + uV*p.y; gl_Position = voir(w); }`;
  const TETE = `#version 300 es
precision highp float; out vec4 o;
float h2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float bruit(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float arche(vec2 q, vec3 a){ return q.y < a.y ? abs(q.x) - a.x : (length(vec2(q.x/a.x, (q.y - a.y)/(a.z - a.y))) - 1.)*a.x; }
uniform float uStyle, uBat, uT; uniform vec3 uCiel, uCiel2;                      // le décor d'un parcours : 0 aucun, 1 nuit, 2 eau, 3 couleurs, 4 jardin
float onde(vec2 p){ float s = 0.; for (int i = 0; i < 3; i++) { p += vec2(sin(p.y*1.7 + uT*.55), cos(p.x*1.5 - uT*.42))*.46; s += abs(sin(p.x*1.5 + p.y*.9 + float(i))); } return pow(max(0., 1. - s/3.), 2.6)*3.2; }
vec3 teintes(float h){ return clamp(abs(fract(h + vec3(0., .667, .333))*6. - 3.) - 1., 0., 1.); }
`;
  // La voûte : un berceau posé sur les murs. p garde la place vue d'en bas, w la vraie position.
  const VS_VOUTE = `${VUE}
uniform vec3 uO, uU, uV; uniform vec2 uTaille; uniform float uVoute; out vec2 p; out vec3 w;
void main(){ float a = 3.14159*float(gl_VertexID>>1)/32.; p = vec2(.5 - .5*cos(a), gl_VertexID&1)*uTaille; w = uO + uU*p.x + uV*p.y + vec3(0., uVoute*sin(a), 0.); gl_Position = voir(w); }`;
  // L'architecture classique : la pierre, les moulures, les fenêtres et ce qu'on voit dehors. uFenT : demi-largeur, appui, début de l'arche, sommet.
  const ARCHI = `
uniform vec4 uFenT; uniform vec3 uJ1, uJ2, uJ3, uSoleil; uniform float uVue, uPierre;
vec3 pierre(vec3 mur){ return mix(mur, vec3(.72, .61, .46), .30*(1. - uPierre)); }
float bande(float y, float a, float b){ float t = (y - a)/(b - a); return t < 0. || t > 1. ? 0. : t - .5; }                       // une moulure ronde, claire en haut, sombre en bas
float fenetre(vec2 q){ return max(arche(q, vec3(uFenT.x, uFenT.z, uFenT.w)), uFenT.y - q.y); }
float bois(vec2 q, float d, float e){ float v = abs(q.x), k = min(min(v - .032, abs(v - uFenT.x*.5) - .015), min(abs(q.y - uFenT.z) - .035, abs(fract((q.y - uFenT.y)/.62 + .5) - .5)*.62 - .015)); return smoothstep(e, -e, min(k, -d - .055)); }
vec3 vitrail(vec2 q){ return teintes(h2(vec2(floor(q.x/uFenT.x*2.), floor((q.y - uFenT.y)/.62)) + 11.) + uT*.015)*(.52 + .30*h2(vec2(floor((q.y - uFenT.y)/.62), floor(q.x/uFenT.x*2.)))) + vec3(.20, .14, .12); }
// Le dehors, à travers la vitre : q sur le mur en mètres, d le regard. Les plans lointains glissent moins vite que les proches.
vec3 dehors(vec2 q, vec2 d){
  if (uVue > 4.5) return vitrail(q)*(.75 + .35*bruit(q*3. + d*1.5));
  if (uVue > 3.5) { vec3 c = mix(uJ2, uJ1, smoothstep(.9, -.5, d.y)); float r = bruit(vec2(d.x*2.6 - d.y*.9 + uT*.05, 3.)); return c*(.55 + 1.1*r*smoothstep(-.6, .8, d.y)) + uJ2*onde(d*2.4 + q*.2)*.35; }
  float n = bruit(vec2(d.x*1.3 + uT*.012, d.y*2.6))*.65 + bruit(vec2(d.x*3.4 + uT*.02, d.y*6.5))*.35; vec3 c = mix(uJ2, uJ1, smoothstep(-.05, 1.15, d.y)); c = mix(c, mix(uJ2, vec3(1.), .35)*1.08, smoothstep(.46, .80, n)*.75);
  if (uVue > 2.5) { float h = -d.y; if (h > 0.) { vec2 g = vec2(d.x/(h + .04), 1./(h + .04))*1.5; c = mix(uJ2, uJ3, smoothstep(0., .22, h)) + uJ2*smoothstep(.62, .95, bruit(g + vec2(uT*.25, uT*.4)))*.5*smoothstep(.5, .03, h); } return c; }
  vec2 a = q + d*30., b = q + d*13.;
  if (uVue > 1.5) { float k = floor(a.x/5.5), h = 4. + 13.*h2(vec2(k, 2.)), e = fwidth(a.y) + .02; vec2 f = fract(a/vec2(1.1, 1.5)); float l = step(.45, h2(floor(a/vec2(1.1, 1.5)) + 4.))*step(.28, f.x)*step(f.x, .74)*step(.3, f.y)*step(f.y, .78); return mix(c, uJ3 + vec3(1., .70, .34)*l*.85, smoothstep(e, -e, a.y - h)); }
  if (uVue > .5) {                                                                                                               // la cour d'un palais : une façade de pierre, ses fenêtres et son toit d'ardoise
    float e = fwidth(a.y) + .02; vec2 f = vec2(abs(fract(a.x/3.6) - .5)*3.6, a.y); float etage = step(5.6, a.y), y = a.y - 1.1 - etage*5.4, o1 = max(f.x - .62, max(-y, y - 2.6 - etage*.2 + f.x*f.x*.8));
    vec3 m = uJ3*(.92 + .12*bruit(a*1.3)); m *= 1. - .22*smoothstep(e, 0., abs(a.y - 5.7) - .12) + .16*smoothstep(e, 0., abs(a.y - 11.) - .18); m *= .90 + .16*smoothstep(1.2, 1.5, f.x); m = mix(m, mix(uJ1*.32, uJ2*.75, bruit(a*.25)), smoothstep(.05, -.05, o1)); m = mix(m, vec3(.27, .31, .38) + uJ1*.08, smoothstep(-e, e, a.y - 11.3)); c = mix(c, m, smoothstep(e, -e, a.y - 14.2 - .7*step(.82, abs(sin(a.x*.11)))*3.));
  } else { float e = fwidth(a.y) + .05, h = 2.6 + 5.5*bruit(vec2(a.x*.13, 1.)) + 1.5*bruit(vec2(a.x*.8, 5.)); c = mix(c, mix(uJ3, uJ2, .42)*(.75 + .5*bruit(a*.9)), smoothstep(e, -e, a.y - h)); }
  { float e = fwidth(b.y) + .03, k = fract(b.x/4.4) - .5, h = max(.95 + .06*bruit(vec2(b.x*9., 1.)), 3.5 - abs(k)*4.4*3.1 + .15*bruit(b*6.)); vec3 v = uVue > .5 ? vec3(.10, .17, .08) + uJ2*.05 : uJ3; c = mix(c, v*(.62 + .50*bruit(b*4. + 1.8*bruit(b.yx*9.)))*(1.1 - .9*k), smoothstep(e, -e, b.y - h)); }
  if (d.y < 0.) { float loin = q.y/max(-d.y, .01); c = mix(c, mix(uVue > .5 ? vec3(.50, .42, .31) : uJ3*1.15, uJ2, .30)*(.85 + .2*bruit(vec2(q.x + d.x*loin, loin)*2.)), step(loin, 11.5)); }
  return c;
}
`;
  // Les murs : chaque œuvre reçoit son projecteur, porte une ombre et colore la peinture autour d'elle.
  const FS_MUR = `${TETE}${ARCHI}
in vec2 p; in vec3 w; uniform vec2 uTaille, uCoin; uniform vec3 uMur, uFilet, uPorte, uOeil, uU; uniform vec4 uO5[5], uFen, uPil[2], uPlaque; uniform vec3 uT5[5]; uniform float uNb, uAmb, uMilieu, uPuls, uH, uVoute, uMiroir;
void main(){
  float H = uH, y = p.y, al = 1., coin = min(p.x + uCoin.x, uTaille.x - p.x + uCoin.y); vec3 st = pierre(uMur)*uAmb, or = mix(vec3(.95, .68, .30), uFilet, .30);
  if (y > H) { float x = (p.x/uTaille.x - .5)*2., a = y - H - uVoute*sqrt(max(0., 1. - x*x)); al = clamp(.5 - a/max(fwidth(a), 1e-4), 0., 1.); if (al < .02) discard; }
  // Ce qui ne se verra pas n'est pas calculé : le vide d'une porte, et le mur derrière une vitre.
  float aP = arche(vec2(p.x - uMilieu, y), uPorte), fP = max(fwidth(aP), 1e-4); if (uPorte.x > 0. && aP < -.49*fP) discard;
  vec3 v = w - vec3(uOeil.x, uOeil.y*uMiroir, uOeil.z); vec2 dir = vec2(dot(v, uU), v.y)/max(abs(dot(v, vec3(-uU.z, 0., uU.x))), .02); float e = fwidth(p.y) + fwidth(p.x);
  vec3 c = uMur*uAmb*(.72 + .28*smoothstep(H, 1., y)), lu = vec3(0.), halo = vec3(0.); float ombre = 1., vitre = 1e3; for (int i = 0; i < 4; i++) { if (uFen[i] < -50.) break; vitre = min(vitre, fenetre(vec2(p.x - uFen[i], y))); }
  if (vitre > -e*.5) {
  if (uPierre > .5 && y > .6 && y < H - .64) { vec2 g = vec2(p.x/1.24 + .5*mod(floor(y/.56), 2.), y/.56), f = abs(fract(g) - .5); c *= .93 + .13*h2(floor(g) + 5.); c *= 1. - .20*smoothstep(.010/1.24 + e*.4, 0., .5 - f.x) - .20*smoothstep(.010/.56 + e*.9, 0., .5 - f.y); }
  for (int i = 0; i < 5; i++) { if (float(i) >= uNb) break;
    vec4 e = uO5[i]; vec2 d = p - e.xy; float haut = max(H + .1 - y, .05), large = e.z*(.42 + .30*haut); lu += vec3(1.30, 1.16, .98)*exp(-d.x*d.x/(large*large))*smoothstep(0., .8, haut)*exp(-haut*.16);
    vec2 q = abs(d) - e.zw + .06; float s = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .16; halo += uT5[i]*(exp(-max(s, 0.)*2.1)*.36 + exp(-max(s, 0.)*9.)*.24);
    q = abs(d + vec2(0., .12)) - e.zw - .02; s = length(max(q, 0.)) - .10; ombre *= 1. - .60*smoothstep(.22, -.04, s); }
  // Le soubassement, les pilastres cannelés et l'entablement.
  float bas = smoothstep(e, -e, y - .60), haut = smoothstep(-e, e, y - H + .64);
  c = mix(c, st*(.60 + .9*bande(y, .50, .60) + .5*bande(y, .10, .20) - .22*step(y, .10)), bas);
  for (int i = 0; i < 8; i++) { float x = i < 4 ? uPil[0][i] : uPil[1][i - 4]; if (x < -50.) break; float d = p.x - x, k = abs(d); if (k > .50 || y > H - .6) continue; float base = smoothstep(.80, .76, y), chap = smoothstep(H - 1.04, H - 1.0, y), l = .19 + .035*base + .055*chap*smoothstep(H - 1., H - .64, y), m = smoothstep(e, -e, k - l)*step(.02, y);
    vec3 t = st*(1.02 + .30*sin(d*3.14159/.19*5.)*smoothstep(.17, .14, k)*(1. - base)*(1. - chap)*smoothstep(.09, .02, e) - d*.7); t = mix(t, st*(1.05 + bande(y, .60, .70) + bande(y, .70, .80)), base*step(.6, y)); t = mix(t, mix(st, or, .55)*(.85 + .5*abs(sin(k*26. + y*9.))*smoothstep(.08, .02, e) + .8*bande(y, H - 1.04, H - .97)), chap); if (y < .6) t = st*(.72 + .9*bande(y, .50, .60) - .18*step(y, .12));
    c *= 1. - .30*smoothstep(.16, 0., abs(k - l))*(1. - m)*(1. - bas); c = mix(c, t, m); }
  c = mix(c, c*(1. - .45*exp(-(H - .64 - y)*4.5)), step(y, H - .64));
  { float t = H - y, x = fract(p.x/.17); vec3 k = st*(1. + .9*bande(t, .64, .54) + 1.1*bande(t, .16, 0.)); k *= 1. - .42*step(.20, t)*step(t, .34)*mix(step(.6, x), .4, smoothstep(.03, .10, e)); k *= 1. - .25*step(.16, t)*step(t, .20); k = mix(k, or*(.75 + .25*uPuls*0.), smoothstep(e + .008, 0., abs(t - .46) - .012)); c = mix(c, k, haut*step(y, H)); }
  if (y > H) { c = st*(.80 - .10*(y - H)); }
  c += uMur*lu*1.9*ombre + (uMur*.9 + .05)*halo; c *= mix(1., ombre, .4);
  if (uMiroir > 0.) c *= .95 + .07*bruit(p*42.) + .05*bruit(p*2.3);
  c *= (1. - .35*exp(-y*2.6))*(1. - .42*exp(-coin*1.7));                                                                        // le creux des angles
  if (uStyle == 1.) c += uFilet*.11*exp(-y*1.3);
  else if (uStyle == 2.) c += uFilet*onde(p*.8)*(.035 + .11*exp(-y*.55));
  else if (uStyle == 3.) { float z = fract(p.x*.22 + y*.16); c *= .90 + .24*smoothstep(.0, .012, z - .5)*smoothstep(1., .988, z); c += uFilet*smoothstep(.040, .015, abs(y - .64))*(.40 + .8*uBat); }
  }
  // Les baies : un encadrement de pierre, une embrasure profonde, des petits bois, et le dehors derrière la vitre.
  for (int i = 0; i < 4; i++) { if (uFen[i] < -50.) break; vec2 q = vec2(p.x - uFen[i], y); if (abs(q.x) > 4.) continue; float d = fenetre(q); c += (st*.8 + .05)*uJ2*exp(-max(d, 0.)*1.3)*.34*(1. - .5*smoothstep(H, H + .5, y));
    if (d < .30) { float clef = step(abs(q.x) - .10 - .05*(y - uFenT.w), 0.)*step(uFenT.z, y), m = smoothstep(e, -e, d - .20 - .08*clef); if (y < uFenT.y) m = smoothstep(e, -e, max(abs(q.x) - uFenT.x - .30, uFenT.y - .16 - y)); c = mix(c, st*(1.12 + 1.0*bande(d, .20, .11) - .7*bande(d, .11, .03) + .15*clef + (y < uFenT.y ? .5*bande(y, uFenT.y - .16, uFenT.y) : 0.)), m); }
    if (d < e) { vec2 q2 = q + dir*.36; float d2 = fenetre(q2), g = smoothstep(e, -e, d2); vec3 f = st*.55 + st*uJ2*.75; if (g > 0.) { vec3 vue = uMiroir < 0. ? (uVue > 4.5 ? vitrail(q2) : mix(mix(uJ3, uJ2, .4), mix(uJ2, uJ1, .4), smoothstep(-.1, .35, dir.y))) : dehors(q2, dir); float b = bois(q2, d2, e*.8 + .003); f = mix(f, mix(vue, st*.55 + uJ2*.10, b), g); } c = mix(c, f, smoothstep(e*.5, -e*.5, d)); } }
  if (uVoute > 1.6 && y > H - .2) { vec2 q = vec2(p.x - uTaille.x*.5, y - H - .14); float l = length(q), R = uVoute*.72, d = max(l - R, -q.y), a = abs(fract(atan(q.y, q.x)/3.14159*6. + .5) - .5)/6.*3.14159*l; c += st*uJ2*exp(-max(d, 0.)*1.4)*.30; c = mix(c, st*(1.1 + bande(d, .20, .02)), smoothstep(e, -e, d - .20)); float b = min(min(a, abs(l - R*.5)) - .025, -d - .05); c = mix(c, mix(dehors(vec2(q.x, y), dir), st*.5, smoothstep(e, -e, b)), smoothstep(e, -e, d)); }   // la lunette, au bout de la voûte
  if (uPorte.x > 0.) { float a = aP, clef = step(abs(p.x - uMilieu) - .13 - .07*(y - uPorte.z), 0.)*step(uPorte.y, y), m = smoothstep(e, -e, a - .30 - .10*clef); al *= clamp(a/fP + .5, 0., 1.);
    c = mix(c, st*(1.05 + .9*bande(a, .30, .20) + .5*bande(a, .20, .06) + .22*clef), m); c = mix(c, or*(.85 + .12*uPuls), smoothstep(e*.6 + .012, 0., abs(a - .045) - .014)); c += uFilet*exp(-max(a, 0.)*2.6)*.16; }
  if (uPlaque.z > 0.) {                                                                                                         // une tablette de marbre aux coins échancrés, bordée d'une moulure dorée
    vec2 q = abs(p - uPlaque.xy), k = q - uPlaque.zw; float d = max(max(k.x, k.y), .13 - length(k)); c *= 1. - .45*smoothstep(.16, 0., d - .02)*step(y, uPlaque.y + uPlaque.w);
    float n = bruit(p*2.3 + 3.*bruit(p*1.4)), veine = smoothstep(.055, 0., abs(n - .5)) + .5*smoothstep(.04, 0., abs(bruit(p*5. + 2.*n) - .5)); vec3 m = mix(vec3(.30, .085, .085), vec3(.42, .15, .13), n)*(.62 + .38*uAmb) + vec3(.42, .27, .21)*veine*.30; m *= 1. - .35*smoothstep(-.16, -.06, d);
    c = mix(c, m, smoothstep(e, -e, d)); vec3 dore = vec3(.96, .70, .33)*(.66 + .30*uAmb); c = mix(c, dore*(.78 + 1.0*bande(d, .035, -.075) + .30*sign(p.y - uPlaque.y)*step(k.x, k.y)), smoothstep(e, -e, abs(d + .020) - .055)); c = mix(c, dore*.95, smoothstep(e*.6 + .004, 0., abs(d + .125) - .007)); }
  if (uStyle == 4. && y < H) { float h = H - .10 - y, g = .22 + .62*bruit(vec2(p.x*.8, 3.)) + .30*bruit(vec2(p.x*3.1, 7.)); vec2 k = p*7. + bruit(p*2.)*2.; float f = bruit(k), al2 = smoothstep(.10, -.02, h - g*(.55 + .75*f))*step(0., h); c = mix(c, mix(uCiel, uCiel2, bruit(k*.6 + 9.))*(.30 + .75*f)*(.55 + .45*smoothstep(0., .5, h)), al2); }   // la guirlande de feuillage
  if (al < .02) discard; o = vec4(c, al);
}`;
  // L'épaisseur du mur dans le passage.
  const VS_ARCHE = `${VUE}
uniform vec3 uO, uU, uV, uPorte; out vec2 p;
void main(){ int i = gl_VertexID>>1; float t = float(i)/30., k = float(gl_VertexID&1); vec2 q; if (i == 0) q = vec2(-uPorte.x, 0.); else if (i == 31) q = vec2(uPorte.x, 0.); else { float a = 3.14159*(1. - (t*31. - 1.)/29.*30./31.*31./30.); a = 3.14159*(1. - float(i - 1)/29.); q = vec2(cos(a)*uPorte.x, uPorte.y + sin(a)*(uPorte.z - uPorte.y)); }
  p = vec2(k, q.y); gl_Position = voir(uO + uU*q.x + vec3(0., q.y, 0.) + uV*k); }`;
  const FS_ARCHE = `${TETE}
in vec2 p; uniform vec3 uMur, uFilet;
void main(){ vec3 c = mix(uMur, vec3(.72, .61, .46), .30)*(.50 + .14*p.y/4.); vec2 g = abs(fract(vec2(p.x, p.y/.62)) - .5); c *= 1. - .30*step(.36, max(g.x, g.y)) + .25*smoothstep(.05, .0, abs(max(g.x, g.y) - .34)); o = vec4(c + uFilet*.13*(exp(-p.x*6.) + exp(-(1. - p.x)*6.)), 1.); }`;
  // Le sol : une pierre polie qui laisse voir le reflet de la salle.
  const FS_SOL = `${TETE}${ARCHI}
in vec2 p; in vec3 w; uniform vec3 uOeil, uMur, uFilet; uniform vec2 uTaille; uniform float uHall, uNb; uniform vec4 uS[10]; uniform vec3 uTs[10], uPortes[8], uMarque; uniform vec4 uFenS; uniform vec3 uRayon;
// Le point de Hongrie : des lames de chêne en chevrons. Rend le ton de la lame et son bord.
vec2 parquet(vec2 q){ q = vec2(q.x + q.y, q.y - q.x)*.7071/.15; vec2 i = floor(q), f = fract(q); float m = mod(i.x - i.y, 12.), l; vec2 id, b; if (m < 6.) { l = m + f.x; id = vec2(i.x - m, i.y); b = vec2(l, f.y); } else { l = 11. - m + f.y; id = vec2(i.x, i.y - 11. + m) + 77.; b = vec2(l, f.x); } float e = fwidth(q.x) + fwidth(q.y); return vec2(h2(id)*.75 + .25*bruit(vec2(l*.8, b.y*5.) + id), smoothstep(.04 + e*.5, 0., min(min(b.y, 1. - b.y), min(b.x, 6. - b.x)))*smoothstep(1.2, .3, e)); }
void main(){
  vec3 v = w - uOeil; float d = length(v), rase = pow(1. - clamp(-v.y/d, 0., 1.), 4.); vec3 c = uMur*.16 + .012, l = vec3(0.);
  if (uHall > .5) {
    float r = length(w.xz), a = atan(w.x, -w.z), m = -1e3; for (int i = 0; i < 8; i++) { float t = float(i)*.785398; vec2 n = vec2(sin(t), -cos(t)); m = max(m, dot(w.xz, n)); float s = dot(w.xz, vec2(cos(t), sin(t))); l += uPortes[i]*exp(-s*s*.16)*exp(-(${A.toFixed(3)} - dot(w.xz, n))*.62)*.55; }
    if (m > ${A.toFixed(3)} + .02) discard;
    float e = fwidth(r), et = abs(mod(a + .3927, .785398) - .3927), f = smoothstep(e*1.5 + .02, 0., abs(r - 3.6)) + smoothstep(e*1.5 + .02, 0., abs(m - 9.3)) + smoothstep(e*1.5 + .025, 0., et*r)*step(3.6, r)*step(m, 9.3); c += vec3(.62, .40, .20)*.30*min(f, 1.);
    float pet = smoothstep(.06, -.04, r - 3.3*(.52 + .48*abs(cos(a*4.)))); c = mix(c, c*1.7 + vec3(.05, .012, .02), pet); l += vec3(1., .42, .50)*exp(-r*r*.07)*.34;
  } else {
    for (int i = 0; i < 10; i++) { if (float(i) >= uNb) break; vec2 q = (p - uS[i].xy)*uS[i].zw; l += (uTs[i]*.75 + .30)*exp(-dot(q, q)); }
    float bord = min(min(p.x, uTaille.x - p.x), min(p.y, uTaille.y - p.y)), e = fwidth(p.x) + fwidth(p.y);
    if (uPierre > .5 || uStyle == 2. || uStyle == 3.) { vec2 k = (p - uTaille*.5)/1.15, g = abs(fract(k) - .5); vec3 st = pierre(uMur); c = st*(.44 + .10*h2(floor(k) + 3.) + .06*bruit(p*5.)); c *= 1. - .30*smoothstep(.008 + e*.4, 0., .5 - max(g.x, g.y)); c = mix(c, st*vec3(.09, .06, .07), smoothstep(e, -e, 1. - g.x - g.y - .155)); }   // des dalles claires à cabochons sombres
    else { vec2 k = parquet(p - uTaille*.5); c = mix(vec3(.40, .235, .125), uMur*.8 + .02, .34)*(.40 + .42*k.x)*(1. - .55*k.y); }
    c = mix(c, uMur*.16 + .015, smoothstep(e, -e, bord - .62)); c = mix(c, uFilet*.30, smoothstep(e*.6 + .02, 0., abs(bord - .66)));
  }
  if (uStyle == 2.) c += uFilet*onde(w.xz*.7)*.16;
  else if (uStyle == 3.) { vec2 k = p/1.36, g = abs(fract(k) - .5); float n = h2(floor(k) + 3.), a = pow(.5 + .5*sin(n*40. + uT*1.1), 3.); c = mix(c, teintes(n*.35 + uT*.02 + uMur.r)*.5 + uFilet*.3, .10 + (.16 + .5*uBat)*a); c *= 1. - .75*smoothstep(.455, .475, max(g.x, g.y)); }
  else if (uStyle == 4.) { float q = length(p - vec2(uTaille.x*.5, uTaille.y*.5 + .2)), e = fwidth(q); vec3 h = uCiel*(.13 + .26*bruit(p*21.)*bruit(p*4. + 2.) + .05*bruit(p*70.)); c = mix(c, h*(.7 + .5*bruit(p*.9)), smoothstep(e, -e, q - 2.9)); c += uFilet*.30*smoothstep(.06 + e, .03, abs(q - 3.02)); }
  // Le soleil passe par les baies : la forme de chaque fenêtre se pose au sol, avec l'ombre des petits bois et des feuilles qui bougent.
  if (uRayon.x != 0. && uHall < .5) { float a = uRayon.x > 0. ? p.x : uTaille.x - p.x, y = a*uRayon.y, x = p.y + a*uRayon.z, e = .02 + .012*a; vec3 s = vec3(0.); for (int i = 0; i < 4; i++) { vec2 q = vec2(x - uFenS[i], y); if (abs(q.x) > uFenT.x + .4 || y > uFenT.w + .4) continue; float d = fenetre(q), m = smoothstep(e, -e, d)*(1. - .85*bois(q, d, e)); s += m*(uVue > 4.5 ? vitrail(q)*1.3 : vec3(1.)); s += .10*exp(-max(d, 0.)*2.2); }
    c += uSoleil*s*(c*2.6 + .05)*(.80 + .20*sin(uT*.21))*(uVue > 4.5 ? 1. : .52 + .75*bruit(vec2(x*1.7 + uT*.16, y*1.9 - uT*.07))); }
  c += (uMur*.55 + .05)*l; c *= .94 + .10*bruit(w.xz*3.1);
  float mq = length(w.xz - uMarque.xy), em = fwidth(mq) + .01; c += vec3(1., .93, .86)*uMarque.z*(smoothstep(.07 + em, .07, abs(mq - .62))*.75 + smoothstep(.62, .2, mq)*.16);      // où mène le clic
  o = vec4(c, mix(.86, .42, rase));
}`;
  const FS_PLAFOND = `${TETE}${ARCHI}
in vec2 p; in vec3 w; uniform vec3 uMur, uFilet; uniform vec2 uTaille; uniform float uHall, uNb; uniform vec4 uS[10];
void main(){
  vec3 c = uMur*.20;
  if (uHall > .5) {
    float r = length(w.xz), a = atan(w.x, -w.z), m = -1e3; for (int i = 0; i < 8; i++) { float t = float(i)*.785398; m = max(m, dot(w.xz, vec2(sin(t), -cos(t)))); } if (m > ${A.toFixed(3)} + .02) discard;
    c *= 1.5 - .06*r; vec2 q = w.xz*.9; vec3 nuit = mix(vec3(.030, .035, .12), vec3(.10, .05, .19), bruit(q*.45 + 3.)) + vec3(.30, .16, .34)*pow(bruit(q*.8 + 9.), 3.);
    vec2 s = floor(w.xz*7.), f = fract(w.xz*7.) - .5; float n = h2(s); nuit += vec3(1., .95, .85)*step(.90, n)*smoothstep(.28*fract(n*57.), 0., length(f))*(.6 + .4*sin(uT*1.5 + n*90.));
    float bord = m - 6.6, e = fwidth(m); c = mix(nuit*1.5, c, smoothstep(-e, e, bord)); c += vec3(1., .80, .52)*(exp(-abs(bord)*2.2)*.26 + smoothstep(.07, .03, abs(bord))*.9); float et = abs(mod(a + .3927, .785398) - .3927)*r; c = mix(c, uMur*.10, smoothstep(.07, .04, et)*step(bord, 0.));   // la verrière
  } else {
    // La voûte : des arcs doubleaux dorés, des caissons à rosace, et une verrière au milieu.
    vec3 st = pierre(uMur), or = mix(vec3(.95, .68, .30), uFilet, .30); float x = p.x/uTaille.x*2. - 1., a = acos(clamp(-x, -1., 1.))/3.14159, larg = 1.57*uTaille.x*.5, e = fwidth(p.y) + fwidth(p.x), pas = uTaille.y/max(1., floor(uTaille.y/2.9 + .5)), z = abs(fract(p.y/pas + .5) - .5)*pas; vec3 lum = st*(.62 + .25*sin(a*3.14159)) + st*uJ2*.18;
    if (uStyle != 1. && abs(a - .5)*larg*2. > (uStyle == 0. || uPierre > .5 ? uTaille.x*.23 : 0.)) { vec2 k = vec2(a*12., p.y/pas*4.), f = abs(fract(k) - .5), t = vec2(larg*2./12., pas/4.); float d = min((.5 - f.x)*t.x, (.5 - f.y)*t.y), r = length((fract(k) - .5)*t); c = lum*(1. - .42*smoothstep(.07, .09 + e, d)); c = mix(c, or*.7, smoothstep(e + .012, 0., abs(d - .085) - .004)*.7); if (r < .08 + e) c = mix(c, or*.75, smoothstep(.075 + e, .06, r)*(.6 + .4*cos(atan(f.y*t.y, f.x*t.x)*8.))*smoothstep(.12, .03, e)); }
    float ver = uStyle == 0. || uPierre > .5 ? smoothstep(e, -e, abs(a - .5)*larg*2. - uTaille.x*.24) : 0.; if (ver > 0.) { float n = bruit(w.xz*.42 + uT*.03)*.6 + bruit(w.xz*1.1 + uT*.05)*.4; vec3 ciel = mix(mix(uJ2, uJ1, .72), mix(uJ2, vec3(1.), .35), smoothstep(.42, .80, n)*.85); vec2 g = vec2(abs(fract((a - .5)*larg*2./.92 + .5) - .5)*.92, abs(fract(p.y/pas*4.) - .5)*pas/4.); c = mix(c, mix(ciel, st*.34, smoothstep(e + .03, .012, min(g.x, pas/8. - g.y))), ver); }
    if (uPierre > .5 || uStyle == 0.) c = mix(c, or*.8, smoothstep(e + .05, .03, abs(abs(a - .5)*larg*2. - uTaille.x*.24)));
    float rail = smoothstep(.05, .03, abs(abs(p.x - uTaille.x*.5) - uTaille.x*.5 + 1.95));
    if (uPierre > .5) rail = 0.;
    if (uStyle == 1. && uPierre < .5) { vec2 k = floor(w.xz*6.), f = fract(w.xz*6.) - .5; float n = h2(k); c = mix(uCiel, uCiel2, bruit(w.xz*.4 + 3.))*.5 + uCiel2*pow(bruit(w.xz*.7 + 9.), 3.) + vec3(1., .95, .86)*step(.86, n)*smoothstep(.30*fract(n*57.), 0., length(f))*(.55 + .45*sin(uT*1.4 + n*90.)); }
    else if (uStyle == 2.) c = c*.75 + uFilet*onde(w.xz*.55)*.24;
    else if (uStyle == 3.) { float z = abs(fract(p.y/2.4) - .5)*2.4; c = c*.62 + teintes(floor(p.y/2.4)*.13 + uT*.03)*(smoothstep(.06, .03, z)*(.7 + .8*uBat) + exp(-z*4.)*(.05 + .16*uBat)); }
    else if (uStyle == 4.) { vec2 b = min(p, uTaille - p); float m = min(b.x, b.y) - 1.25, e = fwidth(m); vec2 g = abs(fract((p - uTaille*.5)/2.1 + .5) - .5)*2.1; vec3 ciel = mix(mix(uJ2, uJ1, .6), vec3(1.), .8*smoothstep(.45, .85, bruit(w.xz*.45 + uT*.05)))*.9; c = mix(ciel, c, max(smoothstep(-e, e, m*-1.), smoothstep(.06, .035, min(g.x, g.y)))); }
    vec2 b4 = min(p, uTaille - p); if (uStyle == 4.) c = mix(c, or*.8, smoothstep(e + .05, .03, abs(min(b4.x, b4.y) - 1.25)));
    if (uPierre < .5 && uStyle != 0.) { float d = z - .10; if (uStyle != 4. || min(b4.x, b4.y) < 1.25) { c = mix(c, lum*(1.05 - 3.*z), smoothstep(e, -e, d)); c = mix(c, or*.8, smoothstep(e*.6 + .014, 0., abs(d + .012) - .004)); } }
    else { float d = z - .17; c = mix(c, lum*(1.15 - .5*step(.10, z)), smoothstep(e, -e, d)*(1. - ver*.0)); c = mix(c, or*.8, smoothstep(e*.6 + .014, 0., abs(d + .015) - .006)); }
    c = mix(c, vec3(.015), rail);
    for (int i = 0; i < 10; i++) { if (float(i) >= uNb) break; float d = length(p - uS[i].xy); c += vec3(1.4, 1.18, .90)*(smoothstep(.13, .09, d)*1.6 + exp(-d*2.4)*.16); }
  }
  o = vec4(c, 1.);
}`;
  const FS_IMAGE = `${TETE}
in vec2 p; uniform vec2 uTaille; uniform sampler2D uImg; uniform vec4 uBout; uniform vec3 uFilet; uniform float uClair, uRond, uTexte, uPlein, uFlou;
void main(){
  vec2 uv = p/uTaille; uv.y = 1. - uv.y; vec4 t = texture(uImg, uBout.xy + uv*uBout.zw, uFlou);
  if (uTexte > 1.5) { o = vec4(t.rgb*uFilet, t.a*uClair); return; } if (uTexte > .5) { o = vec4(uFilet, t.a*uClair); return; }
  vec2 q = abs(p - uTaille*.5) - uTaille*.5 + uRond; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRond, al = clamp(.5 - d/max(fwidth(d), 1e-4), 0., 1.); if (al < .02) discard;
  if (uPlein > 1.5) { vec2 b = min(p, uTaille - p); float m = min(b.x, b.y), t2 = b.x < b.y ? p.y : p.x, e = fwidth(m); if (m > .125) discard; float cote = b.x < b.y ? .92 + .10*sign(p.x - uTaille.x*.5) : 1. + .22*sign(p.y - uTaille.y*.5), pr = .82 + .34*sin(m*62. + .4)*smoothstep(.03, .006, e) + .16*sin(t2*70.)*smoothstep(.016, .008, abs(m - .062))*smoothstep(.012, .003, e); o = vec4(uFilet*max(pr, .18)*cote, al); return; }   // le cadre doré, sa moulure et ses perles
  o = vec4(uPlein > .5 ? uFilet : t.rgb*uClair, al);
}`;
  // Les poufs et le socle : des cylindres faits sans maillage.
  const VS_ROND = `${VUE}
uniform vec3 uLieu; uniform vec2 uGalbe; uniform float uDessus, uGenre; out vec3 n; out vec2 p;
void main(){ int i = gl_VertexID>>1; float a = float(i)/40.*6.28319, k = float(gl_VertexID&1); vec2 d = vec2(cos(a), sin(a)); vec3 q; if (uDessus > .5) { q = vec3(d.x*k, 1., d.y*k); n = vec3(0., 1., 0.); } else { float b = uGenre == 3. ? mix(1.32, .94, k) : uGenre == 4. ? mix(.86, 1.30, k) : 1.; q = vec3(d.x*b, k, d.y*b); n = vec3(d.x, 0., d.y); } p = vec2(k, a); gl_Position = voir(uLieu + q*vec3(uGalbe.x, uGalbe.y, uGalbe.x)); }`;
  const FS_ROND = `${TETE}
in vec3 n; in vec2 p; uniform vec3 uMur, uFilet; uniform float uDessus, uGenre;
void main(){
  float l = .62 + .38*dot(n.xz, vec2(-.55, .83)), y = p.x, a = p.y; vec3 c;
  if (uGenre < .5) { c = uMur*(uDessus > .5 ? 1.30 - .45*pow(p.x, 6.) : (.35 + .75*y)*(.6 + .4*l)*(.86 + .14*abs(sin(a*20.)))); if (uDessus < .5) c = mix(c, vec3(.62, .42, .18)*l, smoothstep(.10, .07, abs(y - .10))); }                      // un pouf de velours
  else { float v = bruit(vec2(a*2.2, y*5.*(uGenre == 2. ? 2.5 : 1.)) + 4.), veine = smoothstep(.055, 0., abs(bruit(vec2(a*3., y*(uGenre == 2. ? 11. : 3.)) + v*3.) - .5)); c = uMur*(.82 + .34*v) + uMur*.35*veine;                               // du marbre
    if (uDessus > .5) c *= 1.05 - .25*pow(p.x, 8.); else if (uGenre == 1.) c *= l*(1. - .42*smoothstep(.035, 0., abs(y - .13)) - .42*smoothstep(.035, 0., abs(y - .86)) + .22*smoothstep(.05, 0., abs(y - .94)) + .15*smoothstep(.05, 0., abs(y - .06)));
    else if (uGenre == 2.) c *= l*(.86 + .20*cos(a*22.)*smoothstep(.0, .015, y)*smoothstep(1., .985, y))*(.86 + .14*y);
    else if (uGenre == 3.) c *= l*(.70 + .45*abs(sin(y*9.4)));
    else { float f = abs(sin(a*6. + 1.57))*(1. - y*.5); c = mix(c, vec3(.98, .68, .28), .62)*l*(.62 + .30*y + .40*smoothstep(.25, .0, abs(f - y*.9)) + .3*step(.88, y)); } }
  o = vec4(c, 1.);
}`;
  // Un rai de lumière : une tranche d'air éclairée, de la fenêtre jusqu'au sol, où passe un peu de poussière.
  const FS_RAI = `${TETE}
in vec2 p; uniform vec2 uTaille; uniform vec3 uFilet; uniform float uForce;
void main(){ vec2 q = p/uTaille; float d = bruit(vec2(p.x*1.1 - uT*.10, p.y*1.7 + uT*.05))*.6 + .55; o = vec4(uFilet, uForce*pow(1. - q.x, 1.3)*smoothstep(0., .12, q.y)*smoothstep(1., .82, q.y)*smoothstep(0., .05, q.x)*d); }`;
  // Au centre du hall, un lotus de lumière : cinq rangs de huit pétales gravés de caractères, qui s'ouvre et se referme.
  const VS_LOTUS = `${VUE}
uniform float uT; out vec2 q; out vec3 n; out float vR;
vec3 petale(float s, float v, float rang, float num){
  float r = rang/4., o = .74 + .26*sin(uT*.32 - r*.6), l = mix(.86, 1.42, r), th = (mix(.10, 1.0, r) + mix(.14, .52, r)*s*s)*o + .04*sin(uT*.7 + num*2.), w = v*mix(.24, .37, r)*pow(sin(3.14159*pow(s*.965 + .02, .82)), .75), az = (num + mod(rang, 2.)*.5)*.785398 + uT*.10;
  float ray = .08 + l*s*sin(th) - .30*v*v*w*sign(v)*1.2, y = l*s*cos(th) + .16*v*v*s*r; return vec3(cos(az)*ray - sin(az)*w, .80 + y, sin(az)*ray + cos(az)*w);
}
void main(){
  int i = gl_VertexID%6, c = gl_VertexID/6; ivec2 d = ivec2(i == 1 || i == 2 || i == 4 ? 1 : 0, i == 2 || i == 4 || i == 5 ? 1 : 0); float v = float(c%6 + d.x)/3. - 1., s = float(c/6 + d.y)/14., k = float(gl_InstanceID), rang = floor(k/8.), num = mod(k, 8.);
  vec3 p = petale(s, v, rang, num); n = cross(petale(s + .02, v, rang, num) - petale(s - .02, v, rang, num), petale(s, v + .05, rang, num) - petale(s, v - .05, rang, num)); q = vec2(v, s); vR = rang + num*.13; gl_Position = voir(p);
}`;
  const FS_LOTUS = `${TETE}
in vec2 q; in vec3 n; in float vR; uniform sampler2D uGlyphes; uniform float uNbG;
void main(){
  float s = q.y, v = q.x, r = floor(vR)/4.; vec3 N = normalize(n); float f = .55 + .45*abs(N.y);
  vec3 c = mix(vec3(1., .72, .24), vec3(1., .22, .42), smoothstep(.05, .50, s)); c = mix(c, vec3(.86, .42, 1.), smoothstep(.55, 1., s)*(.35 + .5*r)); c *= (.20 + .34*s)*f;
  vec2 g = vec2(v*4.5 + 9., s*17.), k = floor(g), e = fract(g); float h = h2(k + vR*7.), lu = clamp(.35 + .5*s + .35*sin(s*9. - uT*1.4 + vR), 0., 1.), gl = min(1. + floor(lu*9. + h*2.), uNbG - 1.);
  c += c*texture(uGlyphes, vec2((gl + e.x)/uNbG, 1. - e.y)).r*2.6*(.5 + .7*h); float b = 1. - abs(v); c += mix(vec3(1., .62, .55), vec3(1., .74, 1.), s)*(smoothstep(fwidth(b)*1.6 + .02, 0., b)*.85 + exp(-b*9.)*.22); c += vec3(1., .66, .25)*exp(-s*5.)*.55; o = vec4(c, 1.);
}`;
  // Quelques caractères s'en échappent et montent vers la verrière.
  const VS_FLEUR = `${VUE}
uniform float uT, uTailleP; out vec3 vC; out float vK, vA;
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
void main(){
  float i = float(gl_VertexID) + 1., e = fract(uT*(.030 + .030*h1(i*5.)) + h1(i*3.)), a = i*2.4 + e*3., l = .15 + 1.25*h1(i*7.)*(.4 + e); vec3 q = vec3(cos(a)*l, 1. + e*5.4, sin(a)*l); vA = sin(e*3.14159)*.85;
  vC = mix(vec3(1., .72, .34), vec3(.95, .45, 1.), h1(i*9.)); vK = 3. + floor(h1(i*11. + floor(uT*1.2 + h1(i)*9.))*8.); gl_Position = voir(q); gl_PointSize = clamp(uTailleP/gl_Position.w*(.6 + .8*h1(i*2.)), 1., 64.);
}`;
  const FS_FLEUR = `#version 300 es
precision highp float; in vec3 vC; in float vK, vA; out vec4 o; uniform sampler2D uGlyphes; uniform float uNbG;
void main(){ vec2 q = vec2((gl_PointCoord.x - .5)*1.25 + .5, gl_PointCoord.y); if (q.x < 0. || q.x > 1.) discard; o = vec4(vC, texture(uGlyphes, vec2((vK + q.x)/uNbG, q.y)).r*vA); }`;
  // Ce qui flotte dans une salle de parcours : lucioles, bulles, confettis, pétales, feuilles ou neige. Toujours des caractères.
  const VS_GRAIN = `${VUE}
uniform float uT, uTailleP, uGenre, uNbG; uniform vec3 uO, uU, uV, uVol, uC1, uC2; out vec3 vC; out float vK, vA;
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
void main(){
  float i = float(gl_VertexID) + 1., vite = uGenre == 1. ? .012 : uGenre == 2. ? .055 : uGenre == 3. ? .085 : .045, e = fract(uT*vite*(.6 + .8*h1(i*5.)) + h1(i*3.)), h = uGenre == 2. ? e : 1. - e, x = h1(i*7.) + .05*sin(uT*(.5 + h1(i)) + i), z = h1(i*11.) + .04*cos(uT*(.4 + h1(i*2.)) + i*2.);
  if (uGenre == 1.) h = .15 + .6*h1(i*13.) + .08*sin(uT*.6 + i); vec3 q = uO + uU*(x*2. - 1.)*uVol.x*.96 + uV*z*uVol.z + vec3(0., h*uVol.y, 0.);
  vA = (uGenre == 1. ? pow(.5 + .5*sin(uT*(.8 + h1(i*17.)) + i*3.), 2.) : sin(e*3.14159)); vC = mix(uC1, uC2, h1(i*9.)); vK = floor(uNbG*(.38 + .55*h1(i*19.)));
  gl_Position = voir(q); vA *= smoothstep(.8, 2.6, gl_Position.w)*.9; gl_PointSize = clamp(uTailleP/max(gl_Position.w, .1)*(.5 + .8*h1(i*2.)), 1., 40.);
}`;
  // Les statues : la lumière d'un projecteur, celle du ciel gardée dans chaque point, et des caractères qui passent dessus en remontant.
  const VS_STATUE = `${VUE}
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in float aO; uniform vec3 uBas, uHaut, uLieu; uniform float uCap; out vec3 vP, vN, vW, vL; out float vO;
void main(){ vec3 q = mix(uBas, uHaut, aP); float c = cos(uCap), s = sin(uCap); vP = q; vL = aN; vO = aO; vN = vec3(aN.x*c - aN.z*s, aN.y, aN.x*s + aN.z*c); vW = uLieu + vec3(q.x*c - q.z*s, q.y, q.x*s + q.z*c); gl_Position = voir(vW); }`;
  const FS_STATUE = `${TETE}
in vec3 vP, vN, vW, vL; in float vO; uniform vec3 uOeil, uOmbre, uClarte, uFilet, uMur, uLieu; uniform float uBrille, uNbG, uH, uCap; uniform sampler2D uGlyphes;
void main(){
  vec3 N = normalize(vN), V = normalize(uOeil - vW); float c = cos(uCap), s = sin(uCap); vec3 L = normalize(vec3(-.55*c - .75*s, .95, -.55*s + .75*c)), L2 = normalize(vec3(.9*c + .35*s, .25, .9*s - .35*c));
  float ao = vO*vO*.55 + vO*.45, d = max(0., dot(N, L)*.80 + .20), d2 = max(0., dot(N, L2)), bord = pow(1. - max(0., dot(N, V)), 3.), sp = pow(max(0., dot(N, normalize(L + V))), mix(18., 42., uBrille));
  vec3 k = mix(uOmbre, uClarte, d*(.35 + .65*ao)); vec3 col = k*(ao*(.30 + .95*d)) + uFilet*uClarte*d2*ao*.26 + uMur*uClarte*(.5 - .5*N.y)*.35*ao;
  col += mix(vec3(1., .96, .9), uClarte*1.4, uBrille)*sp*(.10 + .60*uBrille)*ao + mix(uFilet, vec3(1.), .25)*bord*(.16 + .22*uBrille)*ao;
  vec2 g = vec2((abs(vL.x) > abs(vL.z) ? vP.z : vP.x)*22., vP.y*16.), cel = floor(g), e = fract(g); float h = h2(cel + 3.), y = fract(uT*.045)*2.6 - .6, bande = exp(-pow((vP.y/uH - y)*5.5, 2.)), l = clamp(dot(col, vec3(.33))*1.25, 0., 1.), num = min(1. + floor(l*8. + h*2.5), uNbG - 1.);
  float gl = texture(uGlyphes, vec2((num + e.x)/uNbG, 1. - e.y)).r; col = col/(1. + col*.22); col = mix(col, col*.34, bande*.8) + mix(uFilet, uClarte, .35)*gl*(bande*(.45 + 1.1*l) + .05);
  o = vec4(col, 1.);
}`;
  // La porte du grand musée : deux vantaux de bois sculpté, ouverts sur l'enfilade des salles. Tout est calculé à travers l'ouverture, avec une vraie profondeur.
  const FS_PORTE = `${TETE}
in vec2 p; in vec3 w; uniform vec2 uTaille; uniform vec3 uPorte, uOeil; uniform float uMiroir;
const float LARGE = 3.4, NAISSANCE = 3.1, PAS = 7.; const vec3 BAIE = vec3(1.75, 2.5, 4.2), PIERRE = vec3(.70, .59, .45), OR = vec3(.98, .70, .32);
float ruban(float d, float l, float e){ return smoothstep(l + e, l - e, abs(d)); }
vec3 mur(float k){ k = mod(k, 6.); return k < .5 ? vec3(.46, .11, .14) : k < 1.5 ? vec3(.10, .32, .22) : k < 2.5 ? vec3(.14, .24, .48) : k < 3.5 ? vec3(.44, .15, .34) : k < 4.5 ? vec3(.06, .34, .37) : vec3(.36, .20, .10); }
// La fleur de lumière, tout au bout.
vec3 fleur(vec2 q){ float a = atan(q.y, q.x), l = length(q), c = 0.; for (int i = 0; i < 3; i++) { float f = float(i), r = (1.15 - .30*f)*(.62 + .38*abs(cos(a*(4. - f*.5) + f + uT*.05))); c += smoothstep(r, r - .30, l)*(.24 + .5*smoothstep(r - .34, r, l)); } return mix(vec3(1., .46, .62), vec3(1., .86, .60), smoothstep(1., 0., l))*(c + .7*exp(-l*4.)) + vec3(.95, .60, .40)*(.34 + .3*exp(-l*.7)); }
// Une galerie voûtée, coupée par des arches. ro : le départ, z vers le fond.
vec3 galerie(vec3 ro, vec3 rd, float px, out float t, out float sol){
  sol = 0.; float tm = rd.x == 0. ? 1e4 : (sign(rd.x)*LARGE - ro.x)/rd.x, ts = rd.y < 0. ? -ro.y/rd.y : 1e4, b = ro.x*rd.x + (ro.y - NAISSANCE)*rd.y, a = max(dot(rd.xy, rd.xy), 1e-6), c = ro.x*ro.x + (ro.y - NAISSANCE)*(ro.y - NAISSANCE) - LARGE*LARGE, tv = (-b + sqrt(max(0., b*b - a*c)))/a;
  if (ro.y + rd.y*tm > NAISSANCE) tm = 1e4; if (ro.y + rd.y*tv <= NAISSANCE) tv = 1e4; t = min(tm, min(ts, tv)); float fond = PAS*6. + .5, bout = (fond - ro.z)/rd.z;
  for (int i = 1; i < 7; i++) { float k = (float(i)*PAS - ro.z)/rd.z; if (k <= 0.) continue; if (k > t) break; vec2 q = (ro + rd*k).xy; float d = arche(q, BAIE), e = k*px;
    if (d > 0.) { t = k; vec3 m = mix(PIERRE, mur(float(i) - 1.), .30)*(.62 + .20*q.y/5.); m *= 1. - .16*step(.46, abs(fract(q.y/.56) - .5))*smoothstep(.10, .02, e); m *= .78 + .30*exp(-d*1.6); m = mix(m, PIERRE*(1.16 - .5*smoothstep(.20, .34, d)), smoothstep(.34 + e, .34 - e, d)); m = mix(m, OR, ruban(d - .06, .035, e)*.9); m = mix(m, OR*.8, ruban(q.y - NAISSANCE - 1.55, .03, e)*step(.34, d)); return m; } }
  if (bout > 0. && bout < t) { t = bout; return fleur(((ro + rd*bout).xy - vec2(0., 2.1))*.52); }
  vec3 q = ro + rd*t; float e = t*px, k = floor(q.z/PAS), z = q.z - k*PAS, jour = .80 + .35*sin(3.14159*clamp(z/PAS, 0., 1.)); vec3 c1 = mur(k);
  if (t == ts) { vec2 g = vec2(q.x + q.z, q.x - q.z)*.62; vec2 f = abs(fract(g) - .5); float dame = step(.5, fract((floor(g.x) + floor(g.y))*.5 + .25)); vec3 m = mix(vec3(.26, .16, .13), vec3(.66, .56, .43), mix(dame, .5, smoothstep(.12, .5, e))); m *= 1. - .35*smoothstep(.485 - e, .5, max(f.x, f.y)); m = mix(m, c1*.8, step(LARGE - .55, abs(q.x))); sol = 1.; return m*jour*.72; }
  if (t == tv) { float a2 = atan(q.x, q.y - NAISSANCE), u = abs(a2)/1.5708; if (u < .26) { float g = min(abs(fract(z/PAS*7.) - .5)*2., 1.); vec3 ciel = mix(vec3(.40, .62, .92), vec3(1., .94, .84), .35 + .5*bruit(vec2(a2*4., q.z*.7 + uT*.03))); return mix(ciel, OR*.45, smoothstep(.86 - e, .92, g)*smoothstep(.3, .05, e)); }
    vec2 f = abs(fract(vec2(u*9., z/PAS*7.)) - .5); float cr = max(f.x, f.y); vec3 m = PIERRE*(.86 - .34*smoothstep(.40 + e, .34 - e, cr)); m = mix(m, OR, smoothstep(.10 + e, .07, length(f))*.7*smoothstep(.3, .05, e)); m = mix(m, OR, ruban(u - .285, .018, e*.4)); return m*jour; }
  vec3 m = c1*(1.05 - .12*q.y/NAISSANCE)*1.25; if (q.y < .62) m = PIERRE*.62; m = mix(m, OR*.9, ruban(q.y - .64, .025, e) + ruban(q.y - NAISSANCE + .10, .05, e));      // les murs, leurs tableaux et leurs cadres
  float n = floor(z/PAS*2.); vec2 v = vec2(z - (n + .5)*PAS*.5, q.y - 1.85), h = vec2(.72 + .45*h2(vec2(k, n)), .74), dv = abs(v) - h; float d = max(dv.x, dv.y); m *= 1. - .35*smoothstep(.30, 0., d); if (d < .12) { float g = h2(vec2(k*3. + n, sign(q.x) + 2.)); vec3 ciel = mix(vec3(.95, .66, .38), .55 + .4*teintes(g + .5), .55), terre = teintes(g)*.45 + .10; float hz = -.12 + .30*(bruit(vec2(v.x*2.2 + g*30., 1.)) - .3); m = mix(terre, ciel*(.8 + .3*v.y), smoothstep(-.03, .03, v.y - hz)); m = mix(m, OR*(.70 + .5*sin(d*50.)*smoothstep(.06, .01, e)), smoothstep(-e, e, d)); }
  return m*jour; }
void main(){
  vec3 v = w - vec3(uOeil.x, uOeil.y*uMiroir, uOeil.z), rd = normalize(vec3(v.x, v.y, -v.z)), ro = vec3(p.x - uTaille.x*.5, p.y, 0.); float px = max(fwidth(rd.x), fwidth(rd.y)), t, sol, t2, s2; vec3 c = galerie(ro, rd, px, t, sol);
  if (sol > .5) { vec3 r = galerie(ro + rd*t + vec3(0., .002, 0.), vec3(rd.x, -rd.y, rd.z), px*2., t2, s2); c = mix(c, r, .22 + .45*pow(1. - abs(rd.y), 6.)); }
  c = mix(c, vec3(1., .76, .52), .42*(1. - exp(-t*.020)));
  // Les vantaux, ouverts vers l'intérieur.
  for (int i = 0; i < 2; i++) { float s = i == 0 ? -1. : 1.; vec2 g = vec2(s*uPorte.x, .10), d = vec2(-s*.50, .866), q = ro.xz - g; float det = rd.x*d.y - rd.z*d.x; if (abs(det) < 1e-4) continue; float k = (d.x*q.y - d.y*q.x)/det, u = (rd.x*q.y - rd.z*q.x)/det, y = ro.y + rd.y*k; if (k < 0. || k > t || u < 0. || u > uPorte.x || arche(vec2(uPorte.x - u, y), uPorte) > 0.) continue;
    float e = k*px*2., bord = min(min(u, uPorte.x - u), min(y, -arche(vec2(uPorte.x - u, y), uPorte))); vec3 bois = vec3(.30, .145, .075)*(.82 + .22*bruit(vec2(u*26., y*1.6)) + .14*bruit(vec2(u*70., y*4.)));
    float n = y < .95 ? 0. : y < 2.75 ? 1. : 2., bas = n < .5 ? .18 : n < 1.5 ? 1.10 : 2.90, haut = n < .5 ? .82 : n < 1.5 ? 2.62 : 9.; float f = min(min(u - .22, uPorte.x - .22 - u), min(y - bas, haut - y)); if (n > 1.5) f = min(f, bord - .22);      // trois panneaux moulurés
    bois *= 1. + .55*smoothstep(-.02, .03, f)*smoothstep(.10, .04, f) - .30*smoothstep(-.06, -.01, f)*smoothstep(.02, 0., f); vec3 m = mix(bois, OR*(.80 + .3*sin(y*3. + u)), ruban(f - .015, .020, e) + .8*ruban(f - .13, .010, e)); m = mix(m, OR*.85, ruban(bord - .035, .035, e));
    vec2 o2 = vec2(u - uPorte.x*.5, y - (n < .5 ? .50 : n < 1.5 ? 1.86 : 3.62)); float l = length(o2), an = atan(o2.y, o2.x), ro2 = (n < .5 ? .17 : n < 1.5 ? .40 : .34)*(.72 + .28*abs(cos(an*4.))); if (f > .13) m = mix(m, OR*(.55 + .75*smoothstep(ro2*.2, ro2, l)), smoothstep(ro2 + e, ro2 - e, l)*.92);      // une fleur dorée au cœur de chaque panneau
    m = mix(m, OR*1.15, smoothstep(.055 + e, .055 - e, length(vec2(u - uPorte.x + .11, y - 1.02)))); m *= .72 + .42*u/uPorte.x; c = m; t = k; }
  o = vec4(c*(.90 + .10*smoothstep(0., .5, p.y)), 1.);
}`;
  const FS_FIN = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D uImg; uniform float uFondu;
void main(){ vec3 c = texture(uImg, uv).rgb; vec2 q = uv - .5; c *= 1. - .55*dot(q, q); c = c*(1.06 + .10*c)/(1. + .16*c); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)))*43758.5453) - .5)/160.; o = vec4(c*uFondu, 1.); }`;

  // ---------- Le jour : ce qu'on voit par les baies de chaque salle ----------
  // [zénith, horizon, feuillage ou façade, soleil, force du soleil, vue : 0 jardin, 1 cour de palais, 2 ville, 3 mer, 4 sous l'eau, 5 vitrail]
  const jour = l => { const [a, b, c, d, f, v] = l || ['#6fa4dc', '#ffe2b8', '#3f5a34', '#ffe0ac', .9, 0]; return { uJ1: rgb(a), uJ2: rgb(b), uJ3: rgb(c), uSoleil: rgb(d).map(x => x * f), uVue: v }; }, PENTE = [.82, .34];
  // Les baies se placent seules, là où un mur est libre ; les pilastres habillent ce qui reste.
  const percer = s => {
    const { demi, haut } = s, bout = s.v1 - s.v0, dec = s.v0 < 0 ? 0 : s.v0; s.murs = {};
    for (const m of ['g', 'd', 'f', 'e']) {
      const large = m === 'f' || m === 'e', a0 = large ? -demi : dec, a1 = large ? demi : s.v1, pris = s.oeuvres.filter(e => (m === 'g' ? e.nl[0] > 0 : m === 'd' ? e.nl[0] < 0 : m === 'f' && e.nl[1] < 0)).map(e => [(large ? e.u : e.v) - e.l / 2 - .30, (large ? e.u : e.v) + e.l / 2 + .30]);
      for (const [mur, place, q] of s.sorties || []) if (mur === m) { const l = Math.max(q.porte[0] + .42, s.hall ? 2.1 : 1.5); pris.push([place - l, place + l]); }
      if (m === 'f' && s.portail) pris.push([-s.portail[0] - .5, s.portail[0] + .5]); if (m === 'e' && (s.porte || s.hall)) { const l = s.porte ? s.porte[0] + .42 : 2.9; pris.push([-l, l]); }
      s.murs[m] = { a0, a1, pris: pris.sort((a, b) => a[0] - b[0]), fen: [] };
    }
    const trous = m => { const { a0, a1, pris } = s.murs[m], l = []; let k = a0 + .15; for (const [a, b] of [...pris, [a1 - .15, a1]]) { if (a > k) l.push([k, a]); k = Math.max(k, b); } return l; };
    const grand = Math.max(0, ...['g', 'd', 'f'].flatMap(m => trous(m).map(([a, b]) => b - a))), hw = s.hall ? 1.05 : grand > 2.9 ? .92 : .64, haute = Math.min(haut - .95, s.hall ? 5.6 : 4.5); s.fenT = [hw, .84, haute - hw, haute];
    for (const m of ['g', 'd', 'f', 'e']) for (const [a, b] of trous(m)) { const n = Math.floor((b - a - .1) / (2 * hw + .72)); for (let i = 0; i < n; i++) if (s.murs[m].fen.length < 4) s.murs[m].fen.push(a + (b - a) * (i + .5) / n); }
    for (const m of ['g', 'd', 'f', 'e']) { const M = s.murs[m], l = [...M.pris.map(([a, b]) => [a + .1, b - .1]), ...M.fen.map(x => [x - hw - .22, x + hw + .22])].sort((a, b) => a[0] - b[0]); let k = M.a0; M.pil = []; for (const [a, b] of [...l, [M.a1, M.a1]]) { const d = a - k; if (d >= .56) { if (d < 1.7) M.pil.push((a + k) / 2); else M.pil.push(k + .34, a - .34); } k = Math.max(k, b); } }
    const c = s.murs.g.fen.length ? 1 : s.murs.d.fen.length ? -1 : 0; s.jour = { ...jour(s.jourDe), uFenT: s.fenT, uPierre: s.hall ? 1 : 0, uVoute: s.voute }; s.rayon = { uRayon: [c, ...PENTE], uFenS: quatre(s.murs[c < 0 ? 'd' : 'g'].fen.map(x => x - s.v0)) }; s.soleil = c;
  };
  const quatre = (l, k = 0) => [0, 1, 2, 3].map(i => l[i + k] ?? -99);
  // Ce qu'un pan montre de son mur. f : de la place sur le mur à la place sur le pan.
  const garnir = (p, m, f, l) => { const M = p.s.murs[m], dans = x => x > -1.6 && x < l + 1.6, fen = M.fen.map(f).filter(dans), pil = M.pil.map(f).filter(dans), c = [f(M.a0), f(M.a1)]; p.archi = { uH: p.s.haut, uVoute: m === 'f' || m === 'e' ? p.s.voute : 0, uFen: quatre(fen), 'uPil[0]': quatre(p.s.hall ? [] : pil), 'uPil[1]': quatre(p.s.hall ? [] : pil, 4), uCoin: [-Math.min(...c), Math.max(...c) - l] }; };

  // ---------- Le plan du musée ----------
  const batir = (salles, trouver, entree) => {
    const lieux = salles.map((s, i) => {
      const a = (i - 3) * Math.PI / 4, d = [Math.sin(a), -Math.cos(a)], r = [Math.cos(a), Math.sin(a)], monde = (u, v) => [r[0] * u + d[0] * v, r[1] * u + d[1] * v], v = s.ids.filter(x => x !== VEDETTES[s.id]), g = v.slice(0, v.length >> 1), dr = v.slice(v.length >> 1), oeuvres = [];
      const poser = (id, u, vv, n, l) => { const [x, z] = monde(u, vv), c = trouver(id), h = l * 632 / 576, y = l > 3 ? 2.71 : 1.95; oeuvres.push({ c, x, z, y, l, h, u, v: vv, n: [r[0] * n[0] + d[0] * n[1], r[1] * n[0] + d[1] * n[1]], nl: n, teinte: rgb(c.teinte), geant: l > 3, large: n[0] ? DEMI * 2 - .75 : LONG - 2.4 }); };
      const place = (k, n) => V0 + (n > 4 ? 1.9 + k * 3.3 : 2.35 + k * 4.1);
      g.forEach((id, k) => poser(id, -DEMI, place(k, g.length), [1, 0], 2.2)); poser(VEDETTES[s.id], 0, V1, [0, -1], 3.6); [...dr].reverse().forEach((id, k) => poser(id, DEMI, place(dr.length - 1 - k, dr.length), [-1, 0], 2.2));
      const o = { ...s, i, a, d, r, monde, oeuvres, demi: DEMI, haut: HAUT, v0: A, v1: V1, porte: PORTE, dehors: A - 1.3, dedans: V0 + 1, seuil: A, poufs: POUFS, amb: .62, couleur: rgb(s.mur).map(x => x * .92 + .02), filet: rgb({ jardin: '#ff8fc0', arbres: '#8be08f', eau: '#5fe0e6', animaux: '#ff9a5c', paysages: '#a8e6ff', ciel: '#9aa4ff', nuit: '#c79bff', tableaux: '#ffcf6e' }[s.id] || '#ffd9a8') };
      o.voute = DEMI * .30; percer(o); for (const e of oeuvres) e.salle = o; return o;
    });
    const plat = ([x, z], y = 0) => [x, y, z], pans = [];
    for (const s of lieux) {
      const { monde, d, r } = s, pd = plat(d), pr = plat(r), neg = v => v.map(x => -x), sur = (n, f) => s.oeuvres.filter(e => e.nl[0] === n[0] && e.nl[1] === n[1]).map(e => ({ x: f(e), e }));
const T = [DEMI * 2, HAUT + s.voute], n0 = pans.length; pans.push({ s, o: plat(monde(-DEMI, V1)), u: neg(pd), n: r, t: [LONG, HAUT], sur: sur([1, 0], e => V1 - e.v) }, { s, o: plat(monde(DEMI, V0)), u: pd, n: neg(r), t: [LONG, HAUT], sur: sur([-1, 0], e => e.v - V0) }, { s, o: plat(monde(-DEMI, V1)), u: pr, n: neg(d), t: T, sur: sur([0, -1], e => e.u + DEMI) }, { s, o: plat(monde(DEMI, V0)), u: neg(pr), n: d, t: T, sur: [], porte: DEMI, trou: PORTE });
      garnir(pans[n0], 'g', v => V1 - v, LONG); garnir(pans[n0 + 1], 'd', v => v - V0, LONG); garnir(pans[n0 + 2], 'f', u => u + DEMI, DEMI * 2); garnir(pans[n0 + 3], 'e', u => DEMI - u, DEMI * 2);
      pans.push({ s, hall: true, o: plat(monde(-COTE / 2, A)), u: pr, n: neg(d), t: [COTE, HALL], sur: [], porte: COTE / 2, trou: PORTE, nom: s.i, grand: 5, dessus: 5.42, archi: { uH: HALL, uVoute: 0, uFen: quatre([]), 'uPil[0]': [.42, 1.5, COTE - 1.5, COTE - .42], 'uPil[1]': quatre([]), uCoin: [0, 0] } });
    }
    // Le mur de gauche se lit de l'entrée vers le fond, puis l'œuvre géante, puis le mur de droite en revenant.
    return { lieux, pans, oeuvres: lieux.flatMap(s => s.oeuvres), entree: rgb(entree), style: 0, allure: 1, pause: 12000, roulis: 0 };
  };
  // ---------- Le grand bâtiment : un hall d'entrée, et derrière ses portes les salles des parcours, à la suite ----------
  // salle : { demi, long, haut, mur, filet, porte (celle par où l'on entre), oeuvres: [[création, mur 'g' 'd' ou 'f', place, largeur]], statues: [[statue, u, v, cap en degrés, rang dans la visite]], sortie: ['g' | 'd' | 'f', place] }
  const HALL_ENTREE = {
    id: 'hall', hall: true, nom: 'Entrance hall', allure: 1, pause: 14000, style: 1, taille: 2.2, amb: .92, ton: '#ffd9a8',
    salle: { nom: 'Entrance hall', mur: '#b08e6c', filet: '#ffcf9a', son: 'parcours-aube', demi: 7.4, long: 23.5, haut: 7, voute: 2.7, jour: ['#4f8fd6', '#ffe3bd', '#c9ab7c', '#ffd79a', 1.25, 1], ciel: ['#0d1040', '#4a1f62'], grain: [1, '#ffd9a8', '#e6a4ff', 70], poufs: [[-6.3, 15.4], [6.3, 15.4], [-6.3, 4.6], [6.3, 4.6]], oeuvres: [], statues: [['eve', -2.9, 7, 28, 0], ['hermes', 3, 7, -28, 1], ['athena', 3.2, 15.4, -28, 2], ['theodoric', -3.2, 15.4, 28, 3]] },
    portes: { couleurs: ['g', 11.5, [1.7, 2.4, 3.9]], eau: ['d', 11.5, [1.7, 2.4, 3.9]], nuit: ['g', 19.5, [1.5, 2.2, 3.5]], jardin: ['d', 19.5, [1.7, 2.4, 3.9]] }, portail: [2.3, 2.9, 5.2],
  };
  const plat = ([x, z]) => [x, 0, z], neg = v => v.map(x => -x), autre = { g: 'd', d: 'g', f: 'f' };
  // Un parcours posé en miroir tourne de l'autre côté, pour ne pas revenir dans le hall.
  const retourner = s => ({ ...s, oeuvres: s.oeuvres.map(([id, m, k, l]) => [id, autre[m], m === 'f' ? -k : k, l]), statues: (s.statues || []).map(([id, u, v, c, k]) => [id, -u, v, -c, k]), poufs: (s.poufs || []).map(([u, v]) => [-u, v]), sortie: s.sortie && [autre[s.sortie[0]], s.sortie[0] === 'f' ? -s.sortie[1] : s.sortie[1]] });
  const poserSalle = (s, [x0, z0], a, tour, trouver) => {
    const d = [Math.sin(a), -Math.cos(a)], r = [Math.cos(a), Math.sin(a)], monde = (u, v) => [x0 + r[0] * u + d[0] * v, z0 + r[1] * u + d[1] * v], { demi, long } = s, sens = n => [r[0] * n[0] + d[0] * n[1], r[1] * n[0] + d[1] * n[1]];
    const o = { poufs: [], ...s, a, d, r, monde, tour, enfants: [], sorties: [], couleur: rgb(s.mur).map(x => x * .92 + .02), filet: rgb(s.filet), ciel: (s.ciel || ['#0b1030', '#2a1748']).map(rgb), v0: -MUR, v1: long, dehors: -MUR - 1.2, dedans: 1, seuil: -MUR, amb: s.amb || tour.amb || .62, voute: s.voute || Math.min(1.7, s.demi * .30), jourDe: s.jour }; if (tour.portail) o.portail = tour.portail, o.hall = true;
    o.oeuvres = s.oeuvres.map(([id, mur, place, l = tour.taille || 2.2]) => { const [u, v, n] = mur === 'g' ? [-demi, place, [1, 0]] : mur === 'd' ? [demi, place, [-1, 0]] : [place, long, [0, -1]], [x, z] = monde(u, v), c = trouver(id), h = l * 632 / 576; return { c, x, z, y: l > 3 ? 2.71 : .745 + h / 2, l, h, u, v, n: sens(n), nl: n, teinte: rgb(c.teinte), geant: l > 3, large: mur === 'f' ? long - 1.6 : demi * 2 - .75, salle: o }; });
    // Une statue se tient sur son socle. n : le côté d'où on la regarde, qui change quand on tourne autour.
    o.statues = (window.Statues ? s.statues || [] : []).map(([id, u, v, cap]) => { const c = Statues.LISTE[id], [x, z] = monde(u, v), g = cap * Math.PI / 180, face = sens([Math.sin(g), -Math.cos(g)]), pied = c.socle[1] - (c.assise || 0), h = c.h + Math.min(pied, .5); return { c, statue: true, x, z, u, v, y: pied + c.h - h / 2, pied, l: c.l + .5, h, face, n: face, large: s.libre || 4.2, salle: o, r: c.socle[0] }; });
    o.suite = [...o.oeuvres]; (s.statues || []).forEach(([, , , , k], i) => { if (o.statues[i]) o.suite.splice(k, 0, o.statues[i]); }); return o;
  };
  const suivre = (p, ou, a, trouver) => p.salles.map((s, rang) => {
    if (p.miroir) s = retourner(s); const o = Object.assign(poserSalle(s, ou, a, p, trouver), { rang });
    if (s.sortie) { const [m, e] = s.sortie; ou = m === 'f' ? o.monde(e, s.long + MUR) : o.monde((s.demi + MUR) * (m === 'd' ? 1 : -1), e); a += m === 'f' ? 0 : m === 'd' ? Math.PI / 2 : -Math.PI / 2; } return o;
  });
  // Un parcours tout seul : de quoi dessiner son plan et compter ses œuvres.
  const batirParcours = (p, trouver) => { const salles = suivre(p, [0, 0], 0, trouver); return { salles, oeuvres: salles.flatMap(s => s.suite) }; };
  const batirEnsemble = (parcours, trouver) => {
    const H = HALL_ENTREE, hall = Object.assign(poserSalle(H.salle, [0, 0], 0, H, trouver), { rang: 0 }), lieux = [hall], pans = [], suites = new Map([['hall', [hall]]]);
    const ouvrir = (s, q, mur, place) => { q.parent = s; s.enfants.push(q); s.sorties.push([mur, place, q]); };
    for (const p of parcours) {
      const [m, e, porte] = H.portes[p.id], l = suivre({ ...p, salles: [{ ...p.salles[0], porte }, ...p.salles.slice(1)] }, hall.monde((hall.demi + MUR) * (m === 'd' ? 1 : -1), e), m === 'd' ? Math.PI / 2 : -Math.PI / 2, trouver); for (const s of l) s.tour = p; ouvrir(hall, l[0], m, e); for (let i = 1; i < l.length; i++) ouvrir(l[i - 1], l[i], ...l[i - 1].sortie); lieux.push(...l); suites.set(p.id, l);
    }
    lieux.forEach((s, i) => { s.i = i; percer(s); }); const enseignes = lieux.map(s => s.parent === hall ? s.tour.nom : s.nom); enseignes[0] = 'Fleurs en code'; const portail = enseignes.push('The whole museum') - 1;
    for (const s of lieux) {
      const { monde, demi, long, haut } = s, d = plat(s.d), r = plat(s.r);
      // Un mur percé de deux portes est fait de deux pans.
      for (const [m, u, n, l] of [['g', neg(d), s.r, long], ['d', d, neg(s.r), long], ['f', r, neg(s.d), demi * 2]]) {
        const portes = s.sorties.filter(x => x[0] === m).sort((a, b) => a[1] - b[1]), coupes = [m === 'f' ? -demi : 0, ...portes.slice(1).map((x, i) => (x[1] + portes[i][1]) / 2), m === 'f' ? demi : l];
        for (let i = 1; i < coupes.length; i++) {
          const [a, b] = [coupes[i - 1], coupes[i]], f = m === 'g' ? v => b - v : v => v - a, k = e => m === 'f' ? e.u : e.v, sur = s.oeuvres.filter(e => (m === 'g' ? e.nl[0] > 0 : m === 'd' ? e.nl[0] < 0 : e.nl[1]) && k(e) >= a && k(e) <= b).map(e => ({ x: f(k(e)), e })), x = portes[i - 1];
          const q = { s, o: plat(monde(m === 'g' ? -demi : m === 'd' ? demi : a, m === 'g' ? b : m === 'd' ? a : long)), u, n, t: [b - a, m === 'f' ? haut + s.voute : haut], sur }, nommer = (porte, trou, lueur, nom) => Object.assign(q, { porte, trou, lueur, nom, grand: Math.min(s === hall ? 3.9 : 3.4, 2 * Math.min(porte, b - a - porte) - .3), dessus: trou[2] + (s === hall ? .52 : .40) }); garnir(q, m, f, b - a);
          if (x) nommer(f(x[1]), x[2].porte, s === hall ? rgb(x[2].tour.ton) : x[2].filet, x[2].i); else if (s === hall && m === 'f') nommer(demi, H.portail, rgb('#ffcf9a'), portail); pans.push(q);
        }
      }
const q = { s, o: plat(monde(demi, 0)), u: neg(r), n: s.d, t: [demi * 2, haut + s.voute], sur: [], ...(s.parent ? { porte: demi, trou: s.porte } : { nom: 0, grand: 5.4, dessus: 3.1 }) }; garnir(q, 'e', u => demi - u, demi * 2); pans.push(q);
    }
    hall.colonnes = [...hall.murs.g.pil.map(v => [-hall.demi + .12, v]), ...hall.murs.d.pil.map(v => [hall.demi - .12, v])];
    const ens = { ensemble: true, lieux, pans, hall, enseignesDe: enseignes, toutes: lieux.flatMap(s => s.oeuvres), portail: H.portail };
    // Le musée prend l'allure, la musique et la liste d'œuvres de la partie où l'on se trouve.
    ens.installer = tour => { const p = tour || H, salles = suites.get(p.id); Object.assign(ens, { id: p.id, parcours: p, titre: p.nom, salles, oeuvres: salles.flatMap(s => s.suite), style: p.style, allure: p.allure, pause: p.pause, roulis: p.roulis || 0 }); }; ens.installer(H); return ens;
  };
  // pres : la salle d'où l'on vient. Les couloirs peuvent se croiser sur le plan, on ne cherche donc qu'à côté.
  const reperer = (musee, x, z, pres) => {
    if (musee.ensemble) { let m = null, loin = 1e9; for (const s of pres ? [pres, ...(pres.parent ? [pres.parent] : []), ...pres.enfants] : musee.lieux) { const [x0, z0] = s.monde(0, 0), v = (x - x0) * s.d[0] + (z - z0) * s.d[1], u = (x - x0) * s.r[0] + (z - z0) * s.r[1], e = Math.max(Math.abs(u) - s.demi, s.v0 - v, v - s.v1); if (e < loin - 1e-6) { loin = e; m = { s, u, v }; } } return m; }
    for (const s of musee.lieux) { const v = x * s.d[0] + z * s.d[1], u = x * s.r[0] + z * s.r[1]; if (v > A - .02 && Math.abs(u) < DEMI + .1) return { s, u, v }; } return { s: null }; };
  // Les haltes : huit autour de la fleur du hall, une devant chaque porte, et trois au milieu de chaque salle.
  const jalonner = musee => {
    if (musee.ensemble) {
      const toutes = [], lier2 = (a, b) => { a.liens.push(b); b.liens.push(a); }, poser = (s, u, v, nom, cap) => { const [x, z] = s.monde(u, v), h = { x, z, cap, s, nom, liens: [] }; toutes.push(h); return h; }, cote = m => m === 'd' ? Math.PI / 2 : m === 'g' ? -Math.PI / 2 : 0, devant = new Map();
      for (const s of musee.lieux) {
        if (s === musee.hall) {
          const debut = poser(s, 0, 2, 'The entrance', 0), milieu = poser(s, 0, 11.5, 'The middle of the hall', 0), fond = poser(s, 0, 19.5, 'The door to the whole museum', 0); s.haltes = [debut, milieu, fond]; lier2(debut, milieu); lier2(milieu, fond);
          for (const [m, e, q] of s.sorties) { const h = poser(s, (s.demi - 1.9) * (m === 'd' ? 1 : -1), e, `Go to the door: ${q.tour.nom}`, cote(m)); s.haltes.push(h); devant.set(q, h); lier2(h, e < 15 ? milieu : fond); }
          const seuil = poser(s, 0, s.long + .5, 'Enter the whole museum', 0); seuil.passage = true; lier2(fond, seuil); continue;
        }
        const t = s.sorties[0], l = [poser(s, 0, 1.6, s.rang ? `Enter: ${s.nom}` : `Enter: ${s.tour.nom}`, s.a)]; if (s.long > 11.5) l.push(poser(s, 0, s.long / 2, 'The middle of the room', s.a));
        l.push(t ? t[0] === 'f' ? poser(s, t[1], s.long - 1.6, 'The way out', s.a) : poser(s, (s.demi - 1.5) * (t[0] === 'd' ? 1 : -1), t[1], 'The way out', s.a + cote(t[0])) : poser(s, 0, s.long * .55, 'The middle of the room', s.a));
        for (let i = 1; i < l.length; i++) lier2(l[i - 1], l[i]); lier2(devant.get(s), l[0]); if (t) devant.set(t[2], l.at(-1)); s.haltes = l;
      }
      return { entree: musee.hall.haltes[0], toutes };
    }
    const hall = Array.from({ length: 8 }, (_, i) => { const a = (i - 3) * Math.PI / 4, s = musee.lieux[i], R = 7.2; return { x: Math.sin(a) * R, z: -Math.cos(a) * R, cap: a, hall: true, nom: `Go to the door: ${s.nom}`, liens: [] }; });
    hall.forEach((h, i) => h.liens.push(hall[(i + 7) % 8], hall[(i + 1) % 8]));
    for (const s of musee.lieux) {
      s.haltes = [[1.6, `Enter: ${s.nom}`], [7.9, 'The middle of the room'], [12.6, 'The far end of the room']].map(([v, nom]) => { const [x, z] = s.monde(0, V0 + v); return { x, z, cap: s.a, s, nom, liens: [] }; });
      const l = [hall[s.i], ...s.haltes]; for (let i = 1; i < l.length; i++) { l[i].liens.push(l[i - 1]); l[i - 1].liens.push(l[i]); }
    }
    return { hall, entree: hall[7], toutes: [...hall, ...musee.lieux.flatMap(s => s.haltes)] };
  };

  const creer = ({ toile, moteur, salles, parcours, trouver, image, entree, calme, scene, finesse, change, fleches, marges = () => [0, 0], battement = () => 0 }) => {
    const { gl, outils, glyphes, nbGlyphes } = moteur, { programme, plein, vide, lier, VS_PLEIN } = outils, libre = batir(salles, trouver, entree); let musee = libre, haltes = jalonner(musee); musee.haltes = haltes;
    const P = { mur: programme(VS_PAN, FS_MUR), arche: programme(VS_ARCHE, FS_ARCHE), sol: programme(VS_PAN, FS_SOL), plafond: programme(VS_VOUTE, FS_PLAFOND), rai: programme(VS_PAN, FS_RAI), image: programme(VS_PAN, FS_IMAGE), rond: programme(VS_ROND, FS_ROND), fleur: programme(VS_FLEUR, FS_FLEUR), grain: programme(VS_GRAIN, FS_FLEUR), lotus: programme(VS_LOTUS, FS_LOTUS), statue: programme(VS_STATUE, FS_STATUE), porte: programme(VS_PAN, FS_PORTE), fin: programme(VS_PLEIN, FS_FIN) };
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic'), reglerTex = () => { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); };
    const texture = src => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); reglerTex(); return t; };

    // ---------- Les images : petites partout, entières dans la salle où l'on est ----------
    const petite = document.createElement('canvas'); petite.width = 288; petite.height = 316; const pc = petite.getContext('2d'), file = [];
    const noir = (() => { const c = document.createElement('canvas'); c.width = c.height = 4; return texture(c); })();
    const images = new Map(), imageDe = c => { if (!images.has(c.id)) images.set(c.id, { c }); return images.get(c.id); };
    const lire = e => new Promise((ok, non) => { const i = new Image(); i.onload = () => i.decode().then(() => ok(i), () => ok(i)); i.onerror = non; i.src = window.VIGNETTES ? VIGNETTES[e.c.id] : image(e.c); });
    const aVoir = () => musee.ensemble ? (musee.parcours.hall ? musee.hall.enfants.flatMap(s => s.oeuvres) : musee.oeuvres.filter(e => !e.statue)) : musee.oeuvres.slice().sort((a, b) => b.geant - a.geant);
    const demander = () => { for (const e of aVoir().map(e => imageDe(e.c)).filter(e => !e.demandee)) { e.demandee = true; lire(e).then(i => file.push(() => { if (e.tex) return; pc.drawImage(i, 0, 0, 288, 316); e.tex = texture(petite); }), () => {}); } };
    const affiner = s => { if (!s || s.fine || location.protocol === 'file:') return; s.fine = true; for (const e of s.oeuvres.map(e => imageDe(e.c)).filter(e => !e.fine)) { e.fine = true; lire(e).then(i => file.push(() => { const t = e.tex; e.tex = texture(i); if (t) gl.deleteTexture(t); }), () => {}); } };
    // Ouvert depuis un fichier, le navigateur interdit de lire les images : de petites copies les remplacent.
    let copies = location.protocol !== 'file:'; if (!copies) { const s = document.createElement('script'); s.src = 'js/vignettes.js'; s.onload = () => { copies = true; demander(); }; document.head.append(s); } else demander();

    // Les formes des statues arrivent quand on entre dans une salle voisine.
    const formes = new Map(), sculpter = s => { for (const e of s ? [s, ...(s.parent ? [s.parent] : []), ...s.enfants].flatMap(q => q.statues || []) : []) { const { id } = e.c; if (formes.has(id)) continue; formes.set(id, null); Statues.demander(id).then(f => file.unshift(() => {
      const vao = gl.createVertexArray(), tampon = (cible, o) => { const b = gl.createBuffer(); gl.bindBuffer(cible, b); gl.bufferData(cible, o, gl.STATIC_DRAW); }, n = f.points, m = f.faces * 3, o = f.octets; gl.bindVertexArray(vao);
      tampon(gl.ARRAY_BUFFER, o.subarray(0, n * 6)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.UNSIGNED_SHORT, true, 6, 0); tampon(gl.ELEMENT_ARRAY_BUFFER, o.subarray(n * 6, n * 6 + m * 2));
      let k = n * 6 + m * 2; tampon(gl.ARRAY_BUFFER, o.subarray(k, k + n * 3)); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 3, 0); k += n * 3; tampon(gl.ARRAY_BUFFER, o.subarray(k, k + n)); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 1, gl.UNSIGNED_BYTE, true, 1, 0);
      gl.bindVertexArray(vide); gl.bindBuffer(gl.ARRAY_BUFFER, null); formes.set(id, { vao, m, bas: f.bas, haut: f.haut });
    }), () => { formes.delete(id); }); } };

    // ---------- Les textes : cartels et noms des salles, dessinés dans deux planches ----------
    const ecrire = async musee => {
      try { await Promise.all([document.fonts.load('700 60px Unbounded'), document.fonts.load('500 40px Figtree'), document.fonts.load('700 60px Cinzel')]); } catch { /* la police de secours suffit */ }
      // Un vrai cartel de musée : une carte ivoire cernée de laiton, le nom en capitales romaines, puis l'auteur et la technique.
      const c = document.createElement('canvas'), liste = [...(musee.toutes || musee.oeuvres), ...(musee.ensemble ? musee.lieux.flatMap(s => s.statues || []) : [])], rangs = Math.ceil(liste.length / 4); c.width = 2048; c.height = rangs * 176; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      const couper = (t, l) => { const lignes = ['']; for (const m of t.split(' ')) { const k = lignes.length - 1, e = (lignes[k] + ' ' + m).trim(); if (x.measureText(e).width > l && lignes[k]) lignes.push(m); else lignes[k] = e; } return lignes; };
      liste.forEach((e, i) => {
        e.cartel = [(i % 4) / 4, Math.floor(i / 4) / rangs, .25, 1 / rangs]; const cx = (i % 4) * 512 + 256, cy = Math.floor(i / 4) * 176 + 84, nom = '700 40px Cinzel, serif', petit = '500 24px Figtree, sans-serif';
        const sous = e.c.artiste ? [`${e.c.artiste}, ${e.c.date}`, ...(e.statue ? [] : ['Repainted in code'])] : [`${e.salle.nom && !musee.ensemble ? e.salle.nom + ', drawn' : 'Living illustration, drawn'} in code`];
        x.font = nom; const l = couper(e.c.nom, 430), grand = Math.max(...l.map(t => x.measureText(t).width)); x.font = petit; const large = Math.min(488, Math.max(250, Math.min(450, grand), Math.min(450, Math.max(...sous.map(t => x.measureText(t).width)))) + 40), pas = l.length > 1 ? 36 : 42, h = 24 + l.length * pas + sous.length * 27, y0 = cy - h / 2, x0 = cx - large / 2;
        x.save(); x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 12; x.shadowOffsetY = 6; x.fillStyle = '#b98d4c'; x.beginPath(); x.roundRect(x0, y0, large, h, 7); x.fill(); x.restore();
        const laiton = x.createLinearGradient(x0, y0, x0 + large, y0 + h); for (const [k, t] of [[0, '#f3d79a'], [.4, '#a87a3a'], [.7, '#e8c582'], [1, '#8c6229']]) laiton.addColorStop(k, t); x.fillStyle = laiton; x.beginPath(); x.roundRect(x0, y0, large, h, 7); x.fill();
        const ivoire = x.createLinearGradient(0, y0, 0, y0 + h); ivoire.addColorStop(0, '#fbf5e6'); ivoire.addColorStop(1, '#ece2cc'); x.fillStyle = ivoire; x.beginPath(); x.roundRect(x0 + 4, y0 + 4, large - 8, h - 8, 4); x.fill();
        let y = y0 + 10; x.fillStyle = '#2a1410'; x.font = nom; for (const t of l) { x.fillText(t, cx, y + pas - 8, 450); y += pas; } x.fillStyle = '#5d463c'; x.font = petit; for (const t of sous) { x.fillText(t, cx, y + 21, 450); y += 27; }
      });
      musee.cartels = texture(c); const d = document.createElement('canvas'), noms = musee.enseignesDe || musee.lieux.map(s => s.nom); d.width = 1280; d.height = noms.length * 160; const z = d.getContext('2d'); z.textAlign = 'center'; z.textBaseline = 'middle';
      // Des capitales romaines gravées dans le marbre et dorées à la feuille : une ombre au-dessus, un reflet en dessous.
      musee.nbNoms = noms.length; musee.largeurs = noms.map((t, i) => {
        const y = i * 160 + 86, mot = t.toUpperCase(); z.letterSpacing = '5px'; z.font = '700 100px Cinzel, serif'; const taille = Math.min(100, 100 * 1210 / z.measureText(mot).width); z.font = `700 ${taille}px Cinzel, serif`; z.letterSpacing = taille * .05 + 'px';
        const or = z.createLinearGradient(0, y - taille * .4, 0, y + taille * .4); or.addColorStop(0, '#d99a45'); or.addColorStop(.45, '#ffdf9a'); or.addColorStop(1, '#fff0c4');
        for (const [teinte, k] of [['#1c0505', -.045], ['#c98b62', .035], [or, 0]]) { z.fillStyle = teinte; z.fillText(mot, 640, y + k * taille); } return z.measureText(mot).width / 1280;
      }); musee.enseignes = texture(d);
    }; ecrire(libre);

    // ---------- L'œuvre vivante : celle qu'on regarde est redessinée par le moteur, en direct ----------
    const VL = 920, VH = 990, vif = { fb: gl.createFramebuffer(), tex: gl.createTexture(), w: VL, h: VH }; gl.bindTexture(gl.TEXTURE_2D, vif.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, VL, VH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); reglerTex(); gl.bindFramebuffer(gl.FRAMEBUFFER, vif.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, vif.tex, 0);
    let vivante = null, depuis = 0, palette = '', clic = [0, 0, -1e9], devant = null, calmeDepuis = 0, chauffee = null; const mire = [0, 0];

    // ---------- La toile du musée, lissée puis finie en une passe ----------
    let ecran = null;
    const tailler = (l, h) => {
      if (ecran && ecran.l === l && ecran.h === h) return; if (ecran) { gl.deleteFramebuffer(ecran.fb); gl.deleteFramebuffer(ecran.fin); gl.deleteTexture(ecran.tex); for (const r of ecran.r) gl.deleteRenderbuffer(r); }
      const n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), r = [gl.RGBA8, gl.DEPTH_COMPONENT24].map(f => { const b = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, b); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, f, l, h); return b; }), fb = gl.createFramebuffer(), fin = gl.createFramebuffer(), tex = gl.createTexture();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, r[0]); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r[1]);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, l, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fin); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); ecran = { l, h, fb, fin, tex, r };
    };

    // ---------- Le visiteur ----------
    const moi = { x: 0, z: 7.2, cap: 0, haut: .03 }; let piece = null, elan = 0, trajet = null, ici = haltes.entree, zoom = 1, zoomVise = 1, virage = null, lens = [1, 1, 0, 0], decalage = 0, cible = null, margeH = 0, margeB = 0, hauteur = 1;
    const avant = c => [Math.sin(c), -Math.cos(c)];
    const objectif = (l, h) => { [margeH, margeB] = marges(l, h); let fy = Math.tan(31 * Math.PI / 180); if (fy * l / h < .53) fy = Math.min(1.02, .53 * h / l); hauteur = h; return [h / l / fy * zoom, zoom / fy, 0, decalage]; };
    // L'endroit d'où l'on voit bien une œuvre, au-dessus du bandeau du bas.
    const BAS = .62, sousCadre = e => e.statue ? 0 : BAS, recul = e => { const d = Math.max((e.h + sousCadre(e)) / 2 / (Math.max(.25, .95 * (1 - (margeH + margeB) / hauteur)) / lens[1]), e.l / 2 / (.86 / lens[0])); return Math.min(d, e.large); };
    const poste = e => { const d = recul(e); return { x: e.x + e.n[0] * d, z: e.z + e.n[1] * d, cap: Math.atan2(-e.n[0], e.n[1]), haut: 0, s: e.salle }; };
    const viseeVerticale = () => { if (!cible) return 0; const d = (moi.x - cible.x) * cible.n[0] + (moi.z - cible.z) * cible.n[1], loin = Math.hypot(moi.x - cible.x - cible.n[0] * d, moi.z - cible.z - cible.n[1] * d), pres = borne(2.2 - Math.max(loin, (d - recul(cible)) * .55) / 1.3, 0, 1); if (!trajet && pres <= 0) cible = null; return cible ? ((margeB - margeH) / hauteur - (cible.y - sousCadre(cible) / 2 - YEUX) / Math.max(d, 1) * lens[1]) * pres : 0; };
    // Les portes à franchir pour aller d'une salle à une autre, et dans quel sens.
    const portesEntre = (de, a) => {
      if (de === a) return []; if (!musee.ensemble) return [de && [de, false], a && [a, true]].filter(Boolean);
      const monte = s => { const l = [s]; while (l[0].parent) l.unshift(l[0].parent); return l; }, p = monte(de), q = monte(a); let k = 0; while (p[k] && p[k] === q[k]) k++; return [...p.slice(k).reverse().map(s => [s, false]), ...q.slice(k).map(s => [s, true])];
    };
    const aller = (but, droit) => {
      virage = null; zoomVise = 1; elan = 0;
      const de = reperer(musee, moi.x, moi.z, piece).s, a = musee.ensemble ? but.s : reperer(musee, but.x, but.z).s, pts = [[moi.x, moi.z]], franchies = portesEntre(de, a);
      for (const [q, entre] of franchies) pts.push(...(entre ? [q.monde(0, q.dehors), q.monde(0, q.dedans)] : [q.monde(0, q.dedans), q.monde(0, q.dehors)]));
      pts.push([but.x, but.z]);
      // On contourne la fleur au centre du hall, et les statues.
      const obstacles = musee.ensemble ? [...new Set([de, a, ...franchies.flatMap(([q]) => [q, q.parent])])].flatMap(s => s.statues.map(e => [e.x, e.z, e.r + .35, e.r + .8])) : [[0, 0, 3.2, 4.3]];
      for (let i = 0; i < pts.length - 1 && pts.length < 60; i++) { const [p, q] = [pts[i], pts[i + 1]], dx = q[0] - p[0], dz = q[1] - p[1], n = Math.hypot(dx, dz); if (n < .5) continue; for (const [ox, oz, r0, r1] of obstacles) { const k = borne(((ox - p[0]) * dx + (oz - p[1]) * dz) / n / n, 0, 1), m = [p[0] + dx * k - ox, p[1] + dz * k - oz], r = Math.hypot(...m); if (r < r0 && k > .02 && k < .98) { const s = r > .05 ? [m[0] / r, m[1] / r] : [-dz / n, dx / n]; pts.splice(i + 1, 0, [ox + s[0] * r1, oz + s[1] * r1]); i++; break; } } }
      const long = [0]; for (let i = 1; i < pts.length; i++) long.push(long[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const total = long.at(-1); if (calme || total < .05) { Object.assign(moi, { x: but.x, z: but.z, cap: but.cap, haut: but.haut }); trajet = null; piece = a; return; }
      const sur = s => { s = borne(s, 0, total); let i = 1; while (i < pts.length - 1 && long[i] < s) i++; const k = (s - long[i - 1]) / Math.max(.001, long[i] - long[i - 1]); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; };
      // Un chemin adouci : la moyenne de quelques points voisins arrondit les virages.
      const doux = s => { const r = Math.min(1.5, s, total - s); let x = 0, z = 0; for (let i = -3; i <= 3; i++) { const p = sur(s + r * i / 3); x += p[0]; z += p[1]; } return [x / 7, z / 7]; };
      trajet = { but, total, doux, cap: moi.cap, haut: moi.haut, droit: droit || (de === a && total < 12), t: 0, d: borne(.8 + total / 8, 1.1, 6) / musee.allure };
    };
    let quittee = null; const voir = (e, tourne) => { if (e.statue) { if (!tourne) e.n = e.face; } else chauffer(e); affiner(e.salle); cible = null; aller(poste(e)); cible = quittee = e; ici = { e, x: poste(e).x, z: poste(e).z, s: e.salle }; };
    let attendue = null; const chauffer = e => { if (chauffee === e || calme) return; chauffee = e; if (!e.c.preparer) { Paquets.creation(e.c).then(() => { if (chauffee === e) { chauffee = null; chauffer(e); } }, () => { chauffee = null; }); return; } try { moteur.chauffer(e.c); } catch { /* la création se préparera à l'arrivée */ } };
    // Vers une halte : on regarde où l'on va, sauf si l'on recule.
    const cheminer = (h, face) => {
      const a = Math.atan2(h.x - moi.x, moi.z - h.z), recule = Math.abs(tour(a - moi.cap)) > 1.75, voisine = ici.liens && ici.liens.includes(h); if (h.s) affiner(h.s);
      cible = null; const sort = musee.ensemble && ici.s && h.s === ici.s.parent, cap = face !== undefined ? face : sort ? ici.s.a + Math.PI : !voisine || (h.hall && ici.hall) ? h.cap : recule ? moi.cap : h.s && !ici.hall ? h.cap + (Math.abs(tour(a - h.cap)) > 1.6 ? Math.PI : 0) : a; ici = h; aller({ x: h.x, z: h.z, cap, haut: .02, s: h.s }, voisine && !h.passage && h.s === piece);
    };
    const entrer = s => s ? cheminer(s.haltes[0]) : cheminer(haltes.entree, 0);       // dans le hall, on arrive face à la fleur
    const destination = h => h.passage ? 'The whole museum' : h.s === ici.s ? h.nom : h.s === musee.hall ? 'Back to the entrance hall' : h.s.parent === musee.hall ? h.s.tour.nom : h.s.parent === ici.s ? `Next room: ${h.s.nom}` : `Back to ${h.s.nom}`;
    // Les passages possibles depuis l'endroit où l'on est.
    const passages = () => {
      const l = [], vers = (x, z, nom, f, a = Math.atan2(x - moi.x, moi.z - z), o) => { if (l.every(q => Math.abs(tour(q.a - a)) > (musee.ensemble ? .85 : .5))) l.push({ a, nom, f, oeuvre: !!o }); }, halte = h => vers(h.x, h.z, h.nom, () => cheminer(h)), oeuvre = e => vers(e.x, e.z, `See: ${e.c.nom}`, () => voir(e), undefined, true);
      if (ici.e && ici.e.statue) {
        // Devant une statue : on en fait le tour, ou l'on repart vers la salle.
        const e = ici.e, face = Math.atan2(-e.n[0], e.n[1]), l2 = [...e.salle.haltes].filter(h => !h.passage).sort((a, b) => Math.hypot(a.x - moi.x, a.z - moi.z) - Math.hypot(b.x - moi.x, b.z - moi.z))[0];
        for (const k of [-1, 1]) vers(0, 0, 'Walk around the statue', () => { const c = Math.cos(k * Math.PI / 3), s = Math.sin(k * -Math.PI / 3), n = e.n; e.n = [n[0] * c - n[1] * s, n[0] * s + n[1] * c]; voir(e, true); }, face + k * Math.PI / 2);
        vers(0, 0, 'Step back into the room', () => cheminer(l2), face + Math.PI); return l;
      }
      if (ici.e) {
        // Devant une œuvre : ses deux voisines de chaque côté, et un pas en arrière vers le milieu de la salle.
        const o = ici.e.salle.oeuvres, i = o.indexOf(ici.e), face = Math.atan2(-ici.e.n[0], ici.e.n[1]), h = [...ici.e.salle.haltes].sort((a, b) => Math.hypot(a.x - ici.e.x, a.z - ici.e.z) - Math.hypot(b.x - ici.e.x, b.z - ici.e.z))[0];
        for (const k of [-1, 1]) if (o[i + k]) vers(0, 0, `See: ${o[i + k].c.nom}`, () => voir(o[i + k]), face + k * Math.PI / 2); vers(0, 0, 'Step back into the room', () => cheminer(h), face + Math.PI); return l;
      }
      // Une flèche qui mène à une porte la fait franchir d'un coup, et porte le nom de la salle d'après.
      for (const h of ici.liens) { const k = musee.ensemble && h.s === ici.s ? h.liens.find(x => x.s !== h.s) || h : h; if (musee.ensemble) vers(h.x, h.z, destination(k), () => cheminer(k)); else halte(h); } if (!ici.s) return l; const g = ici.s.oeuvres.find(e => !e.nl[0]); if (g && ici === ici.s.haltes.at(-1)) oeuvre(g);
      for (const c of [-1, 1]) { const e = ici.s.oeuvres.filter(e => e.nl[0] === -c).sort((a, b) => Math.hypot(a.x - moi.x, a.z - moi.z) - Math.hypot(b.x - moi.x, b.z - moi.z))[0]; if (e) oeuvre(e); } for (const e of ici.s.statues || []) if (Math.hypot(e.x - moi.x, e.z - moi.z) < 7) oeuvre(e); return l;
    };
    // Les flèches au sol : de vrais boutons, couchés en perspective, qui tournent avec le regard.
    const disque = fleches.querySelector('.disque'), legende = fleches.querySelector('p'); let posees = [], dites = [], lue = '', pourQui = null, capPose = 9;
    // Au sol, seulement des lieux : les œuvres se touchent, ou se suivent avec la barre du bas. La flèche d'en face dit toujours où elle mène.
    const nommer = () => { let m = null, e = .6; for (const p of dites) { const d = Math.abs(tour(p.a - moi.cap)); if (d < e) { e = d; m = p; } } for (const p of dites) p.b.classList.toggle('visee', p === m); const t = lue || (m ? m.nom : ''); if (legende.textContent !== t) legende.textContent = t; };
    const poserFleches = () => {
      const libre = !trajet && !ici.e; fleches.classList.toggle('partie', !libre); if (libre && pourQui !== ici) {
        pourQui = ici; posees = passages(); const avait = disque.contains(document.activeElement); lue = '';
        capPose = 9; dites = posees.filter(p => !p.oeuvre); disque.replaceChildren(...dites.map(p => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', p.nom); b.style.setProperty('--a', p.a + 'rad'); b.innerHTML = '<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M8 34 32 12 56 34"/></svg>'; b.addEventListener('click', () => { guidee = 0; p.f(); }); for (const [n, t] of [['pointerenter', p.nom], ['focus', p.nom], ['pointerleave', ''], ['blur', '']]) b.addEventListener(n, () => { lue = t; nommer(); }); p.b = b; return b; })); if (avait) scene.focus({ preventScroll: true });
      }
      if (Math.abs(moi.cap - capPose) > 1e-4) { capPose = moi.cap; disque.style.setProperty('--cap', -moi.cap + 'rad'); nommer(); }
    };
    const vers = a => { let m = null, e = 1.15; for (const p of posees) { const d = Math.abs(tour(p.a - a)); if (d < e) { e = d; m = p; } } return m; };

    // ---------- Clavier, souris, doigt ----------
    const TOUCHES = { ArrowUp: 'av', KeyW: 'av', ArrowDown: 'ar', KeyS: 'ar', ArrowLeft: 'g', ArrowRight: 'd', KeyA: 'g', KeyD: 'd' }, marque = [0, 0, 0]; let prise = null, actif = false, survol = null;
    const rayon = (px, py) => { const b = toile.getBoundingClientRect(), x = ((px - b.left) / b.width * 2 - 1) / lens[0], y = (1 - (py - b.top) / b.height * 2 - lens[3]) / lens[1], c = Math.cos(moi.haut), s = Math.sin(moi.haut), y2 = y * c + s, d2 = c - y * s, f = avant(moi.cap); return [x * Math.cos(moi.cap) + f[0] * d2, y2, x * Math.sin(moi.cap) + f[1] * d2]; };
    const viser = (px, py) => {
      const r = rayon(px, py), chez = reperer(musee, moi.x, moi.z, piece).s; let mieux = null, dist = 1e9;
      for (const e of musee.ensemble ? [...visibles.keys()].flatMap(s => s.suite) : musee.oeuvres) { let n = e.n; if (e.statue) { const dx = moi.x - e.x, dz = moi.z - e.z, k = Math.hypot(dx, dz) || 1; n = [dx / k, dz / k]; } const nd = r[0] * n[0] + r[2] * n[1]; if (nd > -1e-3) continue; const t = ((e.x - moi.x) * n[0] + (e.z - moi.z) * n[1]) / nd; if (t < 0 || t > dist) continue; const x = moi.x + r[0] * t, y = YEUX + r[1] * t, z = moi.z + r[2] * t, u = -(x - e.x) * n[1] + (z - e.z) * n[0]; if (Math.abs(u) > (e.statue ? e.l * .42 : e.l / 2) || Math.abs(y - e.y) > e.h / 2) continue; if (e.salle !== chez && !passe(e.salle, chez, x, z)) continue; mieux = { e, x: .5 - u / e.l, y: (e.y + e.h / 2 - y) / e.h }; dist = t; }
      if (mieux) return mieux;
      // Dans le hall, toucher une porte ou son nom suffit pour y entrer.
      if (musee.ensemble && chez === musee.hall) { const s = chez, t = Math.abs(r[0]) > 1e-3 ? ((r[0] > 0 ? s.demi : -s.demi) - moi.x) / r[0] : 1e9, f = r[2] < 0 ? (-s.long - moi.z) / r[2] : 1e9, d = Math.min(t, f), y = YEUX + r[1] * d; if (d > 0 && y > 0 && y < 5.8) { if (f < t) { if (Math.abs(moi.x + r[0] * f) < musee.portail[0] + .3) return { h: haltes.toutes.find(h => h.passage) }; } else { const v = -(moi.z + r[2] * t), q = s.sorties.find(([m, e, q]) => (m === 'd') === r[0] > 0 && Math.abs(v - e) < q.porte[0] + .6); if (q) return { h: q[2].haltes[0] }; } } }
      if (r[1] > -.03) return null;
      // Sur le sol : la halte la plus proche du point visé, ou à défaut le passage dans cette direction.
      const t = -YEUX / r[1], x = moi.x + r[0] * t, z = moi.z + r[2] * t, la = reperer(musee, x, z, chez).s; if (la !== chez && !passe(la || chez, la ? chez : null, x, z)) return null;
      let h = null, loin = 3.4; for (const k of haltes.toutes) { const d = Math.hypot(k.x - x, k.z - z); if (k !== ici && !k.passage && (k.s || null) === la && d < loin) { loin = d; h = k; } } if (h) return { h }; const p = Math.hypot(x - moi.x, z - moi.z) > 1.2 && vers(Math.atan2(x - moi.x, moi.z - z)); return p ? { p } : null;
    };
    // Une œuvre d'une autre salle se voit seulement à travers les portes.
    const passe = (s, ici, x, z) => { const l = portesEntre(ici, s); return l.length < 3 && l.every(([q]) => { const [x0, z0] = q.monde(0, 0), a = (moi.x - x0) * q.d[0] + (moi.z - z0) * q.d[1], b = (x - x0) * q.d[0] + (z - z0) * q.d[1], k = (q.seuil - a) / (b - a); if (k <= 0 || k >= 1) return true; const u = (moi.x + (x - moi.x) * k - x0) * q.r[0] + (moi.z + (z - moi.z) * k - z0) * q.r[1]; return Math.abs(u) <= q.porte[0]; }); };
    const lacher = () => { if (!trajet) guidee = 0; virage = null; };
    scene.addEventListener('pointerdown', e => { if (!actif || e.target !== toile) return; prise = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now() }; toile.setPointerCapture(e.pointerId); elan = 0; scene.focus({ preventScroll: true }); });
    scene.addEventListener('pointermove', e => {
      if (!actif) return;
      const b = toile.getBoundingClientRect(); mire[0] = (e.clientX - b.left) / b.width * 2 - 1; mire[1] = (e.clientY - b.top) / b.height * 2 - 1;
      if (!prise) { if (e.pointerType === 'mouse') { const v = e.target === toile && !trajet ? viser(e.clientX, e.clientY) : null; toile.style.cursor = v ? 'pointer' : 'grab'; survol = v && v.h; } return; } if (prise.id !== e.pointerId) return;
      if (trajet) { prise.x = e.clientX; prise.y = e.clientY; return; } const loin = Math.hypot(e.clientX - prise.x0, e.clientY - prise.y0); if (loin < 7 && !prise.tire) return; if (!prise.tire) { prise.tire = true; lacher(); prise.x = e.clientX; prise.y = e.clientY; toile.style.cursor = 'grabbing'; }
      const k = 2 / b.height / lens[1]; elan = -(e.clientX - prise.x) * k; moi.cap += elan; moi.haut = borne(moi.haut + (e.clientY - prise.y) * k, -.85, .95); prise.x = e.clientX; prise.y = e.clientY;
    });
    const finir = e => {
      if (!prise || prise.id !== e.pointerId) return; const p = prise; prise = null; toile.style.cursor = 'grab'; if (p.tire || e.type === 'pointercancel') return; guidee = 0; survol = null; if (Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 12) return;
      const v = viser(e.clientX, e.clientY); if (!v || tenu || trajet && !v.e && !v.h) return;   // en marchant, on peut déjà choisir une autre destination
      if (v.e) { const q = poste(v.e); if (v.e === devant && Math.hypot(q.x - moi.x, q.z - moi.z) < 1.2) { if (v.e.statue) { const p = vers(moi.cap + Math.PI / 2); if (p) p.f(); return; } if (vivante === v.e) { clic = [v.x * 576, v.y * 632, performance.now()]; change({ toucher: v.e }); } return; } voir(v.e); }
      else if (v.h) cheminer(v.h); else v.p.f();
    };
    for (const n of ['pointerup', 'pointercancel']) scene.addEventListener(n, finir);
    // La molette rapproche la vue ; les flèches du clavier avancent, reculent et tournent.
    scene.addEventListener('wheel', e => { if (e.target !== toile) return; e.preventDefault(); if (!trajet) zoomVise = borne(zoomVise * Math.exp(-borne(e.deltaY, -60, 60) * .004), 1, 2.6); }, { passive: false });
    addEventListener('keydown', e => {
      const k = TOUCHES[e.code]; if (!actif || tenu || !k || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return; e.preventDefault(); if (trajet) return; guidee = 0;
      if (devant && (k === 'g' || k === 'd')) { if (!e.repeat) avancer(k === 'g' ? -1 : 1); return; }
      if (k === 'g' || k === 'd') { virage = (virage ?? moi.cap) + (k === 'g' ? -1 : 1) * Math.PI / (e.repeat ? 24 : 6); if (calme) { moi.cap = virage; virage = null; } return; }
      if (e.repeat) return; const p = vers(moi.cap + (k === 'ar' ? Math.PI : 0)); if (p) p.f();
    });

    // La visite guidée passe d'une œuvre à l'autre, douze secondes devant chacune.
    let guidee = 0, tenu = false; const voisine = n => { const l = musee.oeuvres, s0 = piece || lieu, d = ici.e || (quittee && s0 && quittee.salle === s0 ? quittee : null), i = d ? l.indexOf(d) : -1; if (i >= 0) return musee.ensemble ? l[i + n] : l[(i + n + l.length) % l.length]; const s = reperer(musee, moi.x, moi.z, piece).s || musee.lieux[0]; if (musee.ensemble) { const p = s.suite[0] || l[0]; return n > 0 ? p : l[l.indexOf(p) - 1] || p; } return n > 0 ? s.oeuvres[0] : s.oeuvres.at(-1); };
    // Au bout d'un parcours il n'y a plus de voisine : la page propose la suite.
    const avancer = n => { const e = voisine(n); if (e) voir(e); else if (n > 0) { guidee = 0; change({ fini: musee.parcours }); } };
    const marcher = dt => {
      zoom += (zoomVise - zoom) * (1 - Math.exp(-dt * 9));
      if (trajet) {
        const j = trajet; j.t += dt; const k = Math.min(1, j.t / j.d), s = k * k * k * (k * (k * 6 - 15) + 10), [x, z] = j.doux(s * j.total); moi.x = x; moi.z = z;
        if (j.droit) { moi.cap = j.cap + tour(j.but.cap - j.cap) * s; moi.haut = j.haut + (j.but.haut - j.haut) * s; if (k >= 1) trajet = null; return; }
        const reste = j.total * (1 - s), p = j.doux(Math.min(j.total, s * j.total + 2.4)), chemin = Math.atan2(p[0] - x, z - p[1]), fin = 1 - borne((reste - 1.2) / 3.2, 0, 1), voulu = chemin + tour(j.but.cap - chemin) * fin, v = 1 - Math.exp(-dt * (2.2 + 4.5 * k * k));
        moi.cap += tour(voulu - moi.cap) * v; moi.haut += ((fin > .3 ? j.but.haut : 0) - moi.haut) * v; if (k >= 1 && Math.abs(tour(j.but.cap - moi.cap)) < .002) { moi.cap = j.but.cap; moi.haut = j.but.haut; trajet = null; } return;
      }
      if (virage !== null) { moi.cap += (virage - moi.cap) * (1 - Math.exp(-dt * 8)); if (Math.abs(virage - moi.cap) < .001) virage = null; return; }
      if (tenu) { if (!calme) moi.cap += dt * .045; return; } if (!prise) { elan *= Math.exp(-dt * 5); moi.cap += elan; }
    };

    // ---------- Ce qu'on regarde ----------
    let lieu = null, pasDe = null;
    const observer = maintenant => {
      const s = reperer(musee, moi.x, moi.z, piece).s; if (s !== lieu) {
        lieu = piece = s; affiner(s); if (musee.ensemble) { sculpter(s); if (s !== musee.hall) s.enfants.forEach(affiner); if (s.tour !== musee.parcours) { musee.installer(s.tour); if (copies) demander(); change({ musee, lieu }); } else change({ lieu }); } else change({ lieu });
      }
      if (pasDe !== ici) { pasDe = ici; change({ pas: true }); }
      if (!trajet && ici.passage) { ici = haltes.entree; change({ passage: true }); return; }
      const mieux = !trajet && ici.e && Math.abs(tour(poste(ici.e).cap - moi.cap)) < .8 ? ici.e : null;
      if (mieux !== devant) { devant = mieux; calmeDepuis = maintenant; change({ devant }); }
      const repos = !trajet; if (!repos) calmeDepuis = maintenant; if (devant && !calme && !devant.statue) chauffer(devant);
      if (devant && !calme && !devant.statue && vivante !== devant && maintenant - calmeDepuis > 500) animer(devant, 9);
      if (guidee && !trajet && devant && maintenant - calmeDepuis > musee.pause) avancer(1);
      if (guidee && !trajet && !devant && maintenant - calmeDepuis > 1500) { calmeDepuis = maintenant; avancer(1); }
    };
    const animer = (e, t) => { if (!e.c.preparer || !calme && !moteur.prete(e.c)) { if (attendue !== e) { attendue = e; moteur.attendre(e.c).then(() => { if (attendue === e) attendue = null; }, () => setTimeout(() => { if (attendue === e) attendue = null; }, 4000)); } return; } try { moteur.charger(e.c); } catch (x) { console.error(e.c.id, x); calmeDepuis = Infinity; return; } vivante = e; palette = Object.keys(e.c.palettes)[0]; depuis = performance.now() - t * 1000; clic = [0, 0, -1e9]; };

    // ---------- Dessin ----------
    const vecs = (nom, l, n, plein) => { const o = {}; for (let i = 0; i < n; i++) o[`${nom}[${i}]`] = l[i] || plein; return o; };
    const preparer = musee => {
    for (const p of musee.pans) { p.t5 = vecs('uT5', p.sur.map(q => q.e.teinte), 5, [0, 0, 0]); p.o5 = vecs('uO5', p.sur.map(q => [q.x, q.e.y, q.e.l / 2, q.e.h / 2]), 5, [0, 0, 1, 1]); }
    for (const s of musee.lieux) { s.sol = { ...vecs('uS', s.oeuvres.map(e => [e.u + s.demi + e.nl[0] * 1.1, e.v - s.v0 + e.nl[1] * 1.6, e.nl[0] ? .62 : .42, e.nl[0] ? .80 : .50]), 10, [0, 0, 1, 1]), ...vecs('uTs', s.oeuvres.map(e => e.teinte), 10, [0, 0, 0]) }; s.lampes = vecs('uS', s.oeuvres.map(e => [e.u + s.demi + e.nl[0] * 1.95, e.v - s.v0 + e.nl[1] * 2.6, 1, 1]), 10, [0, 0, 1, 1]); }
    }; preparer(libre);
    const portes = vecs('uPortes', Array.from({ length: 8 }, (_, i) => { const s = libre.lieux[(i + 3) % 8]; return s ? s.filet : [0, 0, 0]; }), 8, [0, 0, 0]);
    const carre = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    // Un pan est dessiné s'il nous fait face et si l'un de ses coins peut être à l'écran.
    const paraitre = (o, u, v, l, h, my) => {
      let g = 0, d = 0, b = 0, t = 0, der = 0; const c = Math.cos(moi.cap), s = Math.sin(moi.cap), cp = Math.cos(moi.haut), sp = Math.sin(moi.haut);
      for (let i = 0; i < 4; i++) { const a = i & 1 ? l : 0, e = i > 1 ? h : 0, x = o[0] + u[0] * a + v[0] * e - moi.x, y = (o[1] + u[1] * a + v[1] * e) * my - oeilY, z = o[2] + u[2] * a + v[2] * e - moi.z, X = x * c + z * s, Z = x * s - z * c, D = Z * cp + y * sp, Y = y * cp - Z * sp + D * lens[3] / lens[1]; if (D < .05) der++; if (X * lens[0] < -D) g++; if (X * lens[0] > D) d++; if (Y * lens[1] < -D) b++; if (Y * lens[1] > D) t++; }
      return !(g === 4 || d === 4 || b === 4 || t === 4 || der === 4);
    };
    let oeilY = YEUX;
    let bat = 0; const decor = s => musee.ensemble ? { ...s.jour, uCiel: s.ciel[0], uCiel2: s.ciel[1], uStyle: s.tour.style === 1 && s.hall ? 0 : s.tour.style } : { ...s.jour, uStyle: 0 }, arc = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 66);
    // Les salles à dessiner : celles qu'on aperçoit vraiment par les portes ouvertes, de proche en proche.
    let visibles = new Map(); const chercher = () => {
      visibles = new Map(); const voirDepuis = (s, d, w) => {
        visibles.set(s, d); if (d > 3) return; for (const [q, v] of [...(s.parent ? [[s, s.parent]] : []), ...s.enfants.map(q => [q, q])]) {
          if (visibles.has(v)) continue; const [x0, z0] = q.monde(0, q.seuil + MUR / 2), dx = x0 - moi.x, dz = z0 - moi.z, large = q.porte[0] + .1; if (d === 0 && Math.abs(dx * q.d[0] + dz * q.d[1]) < .75 && Math.abs(dx * q.r[0] + dz * q.r[1]) < large) { voirDepuis(v, d + 1, w); continue; }
          const c = Math.atan2(dx, -dz), b = [-1, 1].flatMap(k => [-1, 1].map(e => tour(Math.atan2(dx + q.r[0] * large * k + q.d[0] * e * MUR / 2, -(dz + q.r[1] * large * k + q.d[1] * e * MUR / 2)) - c))), dec = w ? tour(w[0] - c) : 0, lo = Math.max(Math.min(...b), w ? dec - w[1] : -9), hi = Math.min(Math.max(...b), w ? dec + w[1] : 9); if (hi > lo) voirDepuis(v, d + 1, [c + (lo + hi) / 2, (hi - lo) / 2]);
        }
      }; voirDepuis(reperer(musee, moi.x, moi.z, piece).s, 0, null);
    };
    const peindre = (t, my) => {
      const vue = { uOeil: [moi.x, oeilY, moi.z], uLens: lens, uRegard: [moi.cap, moi.haut], uMiroir: my, uT: t, uStyle: musee.style, uBat: bat }, haut = [0, 1, 0]; gl.bindVertexArray(vide); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.disable(gl.BLEND);
      P.mur.utiliser({ ...vue, uPuls: Math.sin(t * 1.3) }); const vus = [];
      for (const p of musee.pans) { if (musee.ensemble && !visibles.has(p.s)) continue; if ((moi.x - p.o[0]) * p.n[0] + (moi.z - p.o[2]) * p.n[1] < 0 || !paraitre(p.o, p.u, haut, p.t[0], p.t[1], my)) continue; vus.push(p); const c = p.hall ? musee.entree : p.s.couleur; P.mur.mettre({ uO: p.o, uU: p.u, uV: haut, uTaille: p.t, uMur: c, uFilet: p.lueur || p.s.filet, uPorte: p.trou || [0, 0, 0], uMilieu: p.porte || 0, uNb: p.sur.length, uAmb: p.hall ? 1.05 : p.s.amb, ...decor(p.s), ...p.archi, uPlaque: p.nom === undefined || p.grand < .8 ? [0, 0, 0, 0] : [p.porte || p.t[0] / 2, p.dessus + p.grand / 16, p.grand * (musee.largeurs ? musee.largeurs[p.nom] : 1) / 2 + .24, p.grand / 16 + .12], ...p.o5, ...p.t5 }); carre(); }
      P.arche.utiliser({ ...vue }); for (const s of musee.lieux) { if (musee.ensemble && (!s.parent || !visibles.has(s) && !visibles.has(s.parent))) continue; const p = s.porte, [x, z] = s.monde(0, s.seuil), g = s.monde(-p[0], s.seuil); if (!paraitre([g[0], 0, g[1]], [s.r[0], 0, s.r[1]], haut, p[0] * 2, p[2], my) && lieu !== s) continue; P.arche.mettre({ uPorte: p, uO: [x, 0, z], uU: [s.r[0], 0, s.r[1]], uV: [s.d[0] * MUR, 0, s.d[1] * MUR], uMur: s.couleur, uFilet: s.filet }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 64); }
      P.plafond.utiliser({ ...vue }); if (!musee.ensemble) { P.plafond.mettre({ uO: [-A, HALL, -A], uU: [1, 0, 0], uV: [0, 0, 1], uTaille: [2 * A, 2 * A], uHall: 1, uVoute: 0, uMur: musee.entree }); arc(); }
      const salles = musee.lieux.filter(s => vus.some(p => p.s === s && !p.hall)); P.plafond.mettre({ uHall: 0 }); for (const s of salles) { const [x, z] = s.monde(-s.demi, s.v0); P.plafond.mettre({ ...decor(s), uFilet: s.filet, uTaille: [s.demi * 2, s.v1 - s.v0], uO: [x, s.haut, z], uU: [s.r[0], 0, s.r[1]], uV: [s.d[0], 0, s.d[1]], uMur: s.couleur, uNb: s.oeuvres.length, ...s.lampes }); arc(); }
      P.image.utiliser({ ...vue, uImg: 0, uV: haut, uRond: .13, uTexte: 0, uBout: [0, 0, 1, 1] });
      for (const s of salles) for (const e of s.oeuvres) {
        if ((moi.x - e.x) * e.n[0] + (moi.z - e.z) * e.n[1] < 0) continue; const u = [e.n[1] * -1, 0, e.n[0]].map(x => -x), pose = k => [e.x + e.n[0] * k - u[0] * e.l / 2, e.y - e.h / 2, e.z + e.n[1] * k - u[2] * e.l / 2]; if (!paraitre(pose(.1), u, haut, e.l, e.h, my)) continue;
        const pres = Math.hypot(e.x - moi.x, e.z - moi.z) < 14; const B = .12, cadre = k => [e.x + e.n[0] * k - u[0] * (e.l / 2 + B), e.y - e.h / 2 - B, e.z + e.n[1] * k - u[2] * (e.l / 2 + B)], or = [.80, .56, .24].map((x, i) => x * .78 + e.salle.filet[i] * .16); P.image.mettre({ uU: u, uTaille: [e.l + 2 * B, e.h + 2 * B], uPlein: 1, uFilet: or.map(x => x * .28), uRond: .05 }); if (pres) for (const k of [.02, .04, .06]) { P.image.mettre({ uO: cadre(k) }); carre(); } P.image.mettre({ uO: cadre(.085), uPlein: 2, uFilet: or }); carre();
        lier(0, e === vivante ? vif.tex : imageDe(e.c).tex || noir); P.image.mettre({ uO: pose(.075), uTaille: [e.l, e.h], uRond: .01, uPlein: 0, uClair: e === devant ? 1.08 : .96, uFlou: e === vivante ? borne(.95 - (e.h / Math.max(.5, Math.hypot(moi.x - e.x, moi.z - e.z)) * lens[1] * ecran.h / 2 / 198 / fin[0] - 1.8) * .45, 0, .95) : 0, uBout: e === vivante ? [0, 1, 1, -1] : [0, 0, 1, 1] }); carre();
      }
      P.rond.utiliser({ ...vue }); const cyl = (lieuP, g, c, f, k = 0) => { P.rond.mettre({ uGenre: k, uLieu: lieuP, uGalbe: g, uMur: c, uFilet: f, uDessus: 0 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 82); P.rond.mettre({ uDessus: 1 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 82); };
      if (musee.ensemble) {
        const statues = salles.flatMap(s => s.statues); for (const e of statues) { const [r, , dx = 0, dz = 0] = e.c.socle, c = Math.cos(capDe(e)), s = Math.sin(capDe(e)); cyl([e.x + dx * c - dz * s, 0, e.z + dx * s + dz * c], [r, e.c.socle[1]], e.salle.couleur.map((x, i) => x * .40 + [.34, .28, .23][i] * (.55 + .45 * e.salle.amb)), e.salle.filet, 1); }
        const H = musee.hall; if (visibles.has(H)) for (const [u, v] of H.colonnes) { const [x, z] = H.monde(u, v), marbre = [.52, .30, .27], clair = [.62, .52, .40], y = H.haut - .64; if (!paraitre([x - .5 * Math.cos(moi.cap), 0, z - .5 * Math.sin(moi.cap)], [Math.cos(moi.cap), 0, Math.sin(moi.cap)], haut, 1, y, my)) continue; cyl([x, 0, z], [.44, .34], clair, H.filet, 1); cyl([x, .34, z], [.31, .20], clair, H.filet, 3); cyl([x, .54, z], [.29, y - 1.14], marbre, H.filet, 2); cyl([x, y - .6, z], [.34, .6], clair, H.filet, 4); }
        lier(0, glyphes); P.statue.utiliser({ ...vue, uGlyphes: 0, uNbG: nbGlyphes }); for (const e of statues) { const f = formes.get(e.c.id); if (!f || !paraitre([e.x - .9 * Math.cos(moi.cap) * e.l, 0, e.z - .9 * Math.sin(moi.cap) * e.l], [Math.cos(moi.cap), 0, Math.sin(moi.cap)], haut, 1.8 * e.l, e.pied + e.c.h, my)) continue; const m = e.c.matiere; P.statue.mettre({ uBas: f.bas, uHaut: f.haut, uLieu: [e.x, e.pied, e.z], uCap: capDe(e), uOmbre: m[0], uClarte: m[1], uBrille: m[2], uFilet: e.salle.filet, uMur: e.salle.couleur, uH: e.c.h }); gl.bindVertexArray(f.vao); gl.drawElements(gl.TRIANGLES, f.m, gl.UNSIGNED_SHORT, 0); }
        gl.bindVertexArray(vide); if (visibles.has(musee.hall)) { const [a, , b] = musee.portail, s = musee.hall; P.porte.utiliser({ ...vue, uPorte: musee.portail }); const [x, z] = s.monde(-a - .3, s.long + .25); P.porte.mettre({ uO: [x, 0, z], uU: [1, 0, 0], uV: haut, uTaille: [2 * a + .6, b + .3] }); carre(); }
      }
      P.rond.utiliser({ ...vue }); if (!musee.ensemble) { cyl([0, 0, 0], [1.35, .5], musee.entree.map(x => x * .9 + .08), [1, .72, .45], 1); cyl([0, .5, 0], [.95, .22], musee.entree.map(x => x * 1.1 + .10), [1, .72, .45], 1); } for (const s of salles) for (const [u, v] of s.poufs) { const [x, z] = s.monde(u, v); cyl([x, 0, z], [.62, .44], s.hall ? [.46, .13, .15] : s.couleur.map(x => x * 1.15 + .03), s.filet); }
      if (!musee.ensemble) lier(0, glyphes), P.lotus.utiliser({ ...vue, uGlyphes: 0, uNbG: nbGlyphes }), gl.drawArraysInstanced(gl.TRIANGLES, 0, 504, 40);
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); return { salles, vue, vus, haut };
    };
    const capDe = e => Math.atan2(-e.face[0], e.face[1]);
    const textes = ({ salles, vue, vus, haut }, my) => {
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); P.image.utiliser({ ...vue, uImg: 0, uV: haut, uTexte: 1, uPlein: 0, uFlou: 0 });
      if (musee.cartels) {
        lier(0, musee.cartels); const poser = (e, x, z, n, l, y, amb) => { const d = Math.hypot(x - moi.x, z - moi.z); if (d > 16 || (moi.x - x) * n[0] + (moi.z - z) * n[1] < 0) return; const u = [n[1], 0, -n[0]], c = .74 + .26 * Math.min(1, amb); P.image.mettre({ uO: [x + n[0] * .02 - u[0] * l / 2, y, z + n[1] * .02 - u[2] * l / 2], uU: u, uTaille: [l, l * .34375], uBout: e.cartel, uFilet: [c, c * .985, c * .95], uClair: borne((16 - d) / 3, 0, 1), uTexte: 2 }); carre(); };
        for (const s of salles) for (const e of s.oeuvres) poser(e, e.x, e.z, e.n, e.geant ? 2.15 : 1.8, e.geant ? 0 : .03, s.amb ?? 1);
        // Celui d'une statue est vissé sur le devant de son socle.
        if (musee.ensemble) for (const s of salles) for (const e of s.statues) { const [r, h, dx = 0, dz = 0] = e.c.socle, a = capDe(e), c = Math.cos(a), i = Math.sin(a), l = Math.min(1.5 * r, h * 2.3); poser(e, e.x + dx * c - dz * i + e.face[0] * (r + .03), e.z + dx * i + dz * c + e.face[1] * (r + .03), e.face, l, h * .46 - l * .172, s.amb ?? 1); }
      }
      if (musee.enseignes) { lier(0, musee.enseignes); for (const p of vus) if (p.nom !== undefined) { const i = p.nom, l = p.grand, h = l / 8, k = p.porte || p.t[0] / 2, v = [p.n[1], 0, -p.n[0]]; P.image.mettre({ uO: [p.o[0] + p.u[0] * k - v[0] * l / 2 + p.n[0] * .03, p.dessus, p.o[2] + p.u[2] * k - v[2] * l / 2 + p.n[1] * .03], uU: v, uTaille: [l, h], uBout: [0, i / musee.nbNoms, 1, 1 / musee.nbNoms], uFilet: [1, 1, 1].map(x => x * (.70 + .30 * Math.min(1, p.hall ? 1 : p.s.amb))), uTexte: 2, uClair: 1 }); carre(); } }
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      // Les rais de lumière, de chaque baie ensoleillée jusqu'au sol.
      if (my > 0) { P.rai.utiliser({ ...vue, uV: haut }); for (const s of salles) if (s.soleil) { const c = s.soleil, [hw, bas, arc0, top] = s.fenT, [K, S] = PENTE, d = [s.r[0] * c - s.d[0] * S, -K, s.r[1] * c - s.d[1] * S], n = 4, f = s.jour.uSoleil; for (const v of s.murs[c < 0 ? 'd' : 'g'].fen) for (let i = 0; i < n; i++) { const k = ((i + .5) / n * 2 - 1) * hw, h = arc0 + (top - arc0) * Math.sqrt(1 - k * k / hw / hw), [x, z] = s.monde(-s.demi * c, v + k), w = s.jour.uVue === 5 ? [0, 1, 2].map(j => .35 + .65 * Math.max(0, Math.cos((i / n + j / 3) * 6.283))) : [1, 1, 1]; P.rai.mettre({ uO: [x, bas, z], uU: d, uTaille: [Math.min(top / K, s.demi * 2), h - bas], uFilet: f.map((x, j) => x * w[j]), uForce: .13 }); carre(); } } }
      lier(0, glyphes);
      if (!musee.ensemble) { P.fleur.utiliser({ ...vue, uGlyphes: 0, uNbG: nbGlyphes, uTailleP: ecran.h * .05 * lens[1] }); gl.drawArrays(gl.POINTS, 0, 160); }
      else { P.grain.utiliser({ ...vue, uGlyphes: 0, uNbG: nbGlyphes, uTailleP: ecran.h * .042 * lens[1] }); for (const s of salles) { const g = s.grain || s.tour.grain, [x, z] = s.monde(0, 0); P.grain.mettre({ uGenre: g[0], uC1: rgb(g[1]), uC2: rgb(g[2]), uO: [x, 0, z], uU: [s.r[0], 0, s.r[1]], uV: [s.d[0], 0, s.d[1]], uVol: [s.demi, s.haut, s.long] }); gl.drawArrays(gl.POINTS, 0, g[3]); } }
      gl.depthMask(true); gl.disable(gl.BLEND);
    };
    const debut = performance.now(); const FIN = [1.5, 1.5, 0], GROS = [1, 1, 0]; let fin = FIN, fondu = 0, tours = 0, capAvant = 0, tAvant = 0;
    const rendre = maintenant => {
      if (file.length && (!trajet || file.length > 20)) file.shift()(); tours++;                      // une image à la fois, jamais pendant un déplacement
      const d = Math.min(devicePixelRatio || 1, 1.5), L = scene.clientWidth || 1, H = scene.clientHeight || 1, r = Math.min(d, Math.sqrt(2.6e6 / (L * H))) * finesse(), l = Math.max(2, Math.round(L * r)), h = Math.max(2, Math.round(H * r)); if (toile.width !== l || toile.height !== h) { toile.width = l; toile.height = h; }
      { const v = viseeVerticale(); decalage = calme ? v : decalage + (v - decalage) * .07; } lens = objectif(L, H); oeilY = YEUX + (musee.roulis && trajet && !calme ? musee.roulis * Math.sin(trajet.t * 2.6) * Math.min(1, trajet.t, Math.max(0, trajet.d - trajet.t)) : 0); bat = calme ? .3 : battement(maintenant); const t = calme ? 9 : (maintenant - debut) / 1000; fondu = calme ? 1 : Math.min(1, fondu + .03); const voile = trajet && ici.passage ? 1 - Math.max(0, trajet.t / trajet.d * 2.6 - 1.6) : 1; if (musee.ensemble) chercher();
      // Pendant un déplacement l'œuvre vivante retient son souffle ; quand la tête tourne, elle se redessine une image sur deux.
      fin = finesse() === 1 ? FIN : GROS; const tourne = Math.abs(moi.cap - capAvant) > 1e-3; capAvant = moi.cap; if (trajet) depuis += maintenant - tAvant; tAvant = maintenant;
      if (vivante && !trajet && !(tourne && tours & 1) && vivante === devant) { moteur.rendre(Math.max(0, (maintenant - depuis) / 1000), { palette, graine: 0, souris: mire, angle: [0, 0], clic: [clic[0], clic[1], Math.min(99, (maintenant - clic[2]) / 1000)], vers: vif, detail: fin }); lier(0, vif.tex); gl.generateMipmap(gl.TEXTURE_2D); }
      tailler(l, h); gl.bindFramebuffer(gl.FRAMEBUFFER, ecran.fb); gl.viewport(0, 0, l, h); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const m = peindre(t, -1); textes(m, -1); gl.clear(gl.DEPTH_BUFFER_BIT);                                    // d'abord le reflet, puis le sol par-dessus
      gl.bindVertexArray(vide); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); if (survol) { marque[0] = survol.x; marque[1] = survol.z; } marque[2] += ((survol && !trajet ? 1 : 0) - marque[2]) * (calme ? 1 : .2);
      P.sol.utiliser({ ...m.vue, uMarque: marque, uMiroir: 1, ...portes }); if (!musee.ensemble) { P.sol.mettre({ uO: [-A, 0, -A], uU: [1, 0, 0], uV: [0, 0, 1], uTaille: [2 * A, 2 * A], uHall: 1, uMur: musee.entree }); carre(); }
      P.sol.mettre({ uHall: 0 }); for (const s of musee.ensemble ? m.salles : musee.lieux) { const [x, z] = s.monde(-s.demi, s.v0); if (!paraitre([x, 0, z], [s.r[0], 0, s.r[1]], [s.d[0], 0, s.d[1]], s.demi * 2, s.v1 - s.v0, 1)) continue; P.sol.mettre({ ...decor(s), ...s.rayon, uFilet: s.filet, uTaille: [s.demi * 2, s.v1 - s.v0], uO: [x, 0, z], uU: [s.r[0], 0, s.r[1]], uV: [s.d[0], 0, s.d[1]], uMur: s.couleur, uNb: s.oeuvres.length, ...s.sol }); carre(); }
      textes(peindre(t, 1), 1);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ecran.fb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, ecran.fin); gl.blitFramebuffer(0, 0, l, h, 0, 0, l, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, l, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthFunc(gl.LESS); gl.clearColor(0, 0, 0, 0); lier(0, ecran.tex); P.fin.utiliser({ uImg: 0, uFondu: fondu * Math.max(0, voile) }); plein();
    };
    let dernier = 0;
    const image1 = maintenant => { const dt = Math.min(.05, Math.max(.001, (maintenant - dernier) / 1000)); dernier = maintenant; marcher(dt); observer(maintenant); poserFleches(); rendre(maintenant); };
    // Passe du musée entier (rien) au grand bâtiment : dans son hall, ou au départ d'un parcours ; les images déjà chargées servent aux deux.
    let ensemble = null; const charger = p => {
      if (p && !ensemble) { ensemble = batirEnsemble(parcours, trouver); ensemble.haltes = jalonner(ensemble); preparer(ensemble); ecrire(ensemble); }
      musee = p ? ensemble : libre; haltes = musee.haltes; if (p) musee.installer(p.hall ? null : p); const s = p ? musee.salles[0] : null;
      if (copies) demander(); if (devant) change({ devant: null }); devant = quittee = vivante = trajet = virage = survol = cible = lieu = null; guidee = 0; zoom = zoomVise = 1; elan = 0; fondu = 0; pourQui = null; ici = s ? s.haltes[0] : haltes.entree; piece = s; Object.assign(moi, { x: ici.x, z: ici.z, cap: ici.cap, haut: .02 });
      if (!p) { moi.z = 7.2; moi.x = 0; moi.cap = 0; } else { sculpter(s); affiner(s); if (s !== musee.hall) s.enfants.forEach(affiner); } lieu = p ? s : reperer(musee, moi.x, moi.z).s; change({ musee, lieu });
    };
    return {
      get musee() { return musee; }, get haltes() { return haltes; }, charger, moi, image: image1, voir, entrer, poste, tenir(oui) { tenu = oui; if (oui) guidee = 0; },
      ouvrir() { actif = true; vivante = null; chauffee = null; calmeDepuis = performance.now(); fondu = 0; toile.style.cursor = 'grab'; lens = objectif(scene.clientWidth || 1, scene.clientHeight || 1); },
      fermer() { actif = tenu = false; vivante = null; trajet = null; guidee = 0; prise = null; virage = survol = null; zoom = zoomVise = 1; elan = 0; toile.style.cursor = ''; },
      // Ce que propose la barre du bas : l'œuvre d'avant, un pas en arrière, l'œuvre d'après. Dans un hall, on choisit d'abord une porte.
      get pas() { const a = !!ici.e, s = ici.e ? ici.e.salle : ici.s, hall = !s || s === musee.hall; return { oeuvre: ici.e || null, avant: a ? voisine(-1) : null, apres: a || !hall ? voisine(1) : null, fin: !hall && !voisine(1) }; },
      reculer() { guidee = 0; if (ici.e) passages().at(-1).f(); }, contourner() { guidee = 0; if (ici.e && ici.e.statue) passages()[0].f(); },
      suivante() { guidee = 0; avancer(1); }, precedente() { guidee = 0; avancer(-1); },
      guider(oui, enMarchant) { guidee = oui ? 1 : 0; if (oui && enMarchant) return; if (oui && !devant) avancer(1); else calmeDepuis = performance.now() - musee.pause * .75; }, get guidee() { return !!guidee; },
      peindre() { if (devant) animer(devant, 0); }, get devant() { return devant; }, get lieu() { return lieu; }, get actif() { return actif; }, placer(x, z, cap, haut = 0, chez) { Object.assign(moi, { x, z, cap, haut }); trajet = null; const s = piece = chez || reperer(musee, x, z).s; ici = haltes.toutes.filter(h => (h.s || null) === s).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0]; pourQui = null; }, get ici() { return ici; }, get enRoute() { return !!trajet; },
    };
  };
  return { creer, batirParcours, batirEnsemble, reperer, HALL: HALL_ENTREE, COTE, A, V0, V1, DEMI };
})();
