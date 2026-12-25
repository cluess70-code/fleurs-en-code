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
  // Les murs : chaque œuvre reçoit son projecteur, porte une ombre et colore la peinture autour d'elle.
  const FS_MUR = `${TETE}
in vec2 p; uniform vec2 uTaille; uniform vec3 uMur, uFilet, uPorte; uniform vec4 uO5[5]; uniform vec3 uT5[5]; uniform float uNb, uAmb, uMilieu, uPuls;
void main(){
  vec3 c = uMur*uAmb*(.72 + .28*smoothstep(uTaille.y, 1., p.y)), lu = vec3(0.), halo = vec3(0.); float ombre = 1.;
  for (int i = 0; i < 5; i++) { if (float(i) >= uNb) break;
    vec4 e = uO5[i]; vec2 d = p - e.xy; float haut = max(uTaille.y + .1 - p.y, .05), large = e.z*(.42 + .30*haut); lu += vec3(1.30, 1.16, .98)*exp(-d.x*d.x/(large*large))*smoothstep(0., .8, haut)*exp(-haut*.16);
    vec2 q = abs(d) - e.zw + .16; float s = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .16; halo += uT5[i]*(exp(-max(s, 0.)*2.1)*.42 + exp(-max(s, 0.)*9.)*.35);
    q = abs(d + vec2(0., .10)) - e.zw + .16; s = length(max(q, 0.)) - .16; ombre *= 1. - .55*smoothstep(.20, -.04, s); }
  c += uMur*lu*2.1*ombre + (uMur*.9 + .05)*halo;
  float grain = .95 + .07*bruit(p*42.) + .05*bruit(p*2.3); c *= grain;
  c *= (1. - .45*exp(-p.y*2.6))*(1. - .38*exp(-(uTaille.y - p.y)*2.2))*(1. - .42*exp(-min(p.x, uTaille.x - p.x)*1.7));                     // le creux des angles
  c = mix(c, uMur*.30, step(p.y, .14)); c += uFilet*.10*smoothstep(.02, .0, abs(p.y - .15));
  if (uStyle == 1.) c += uFilet*.11*exp(-p.y*1.3);
  else if (uStyle == 2.) c += uFilet*onde(p*.8)*(.035 + .11*exp(-p.y*.55));
  else if (uStyle == 3.) { float z = fract(p.x*.22 + p.y*.16); c *= .90 + .24*smoothstep(.0, .012, z - .5)*smoothstep(1., .988, z); c += uFilet*smoothstep(.045, .02, abs(p.y - .26))*(.45 + .8*uBat); }
  else if (uStyle == 4.) { float h = uTaille.y - p.y, g = .22 + .62*bruit(vec2(p.x*.8, 3.)) + .30*bruit(vec2(p.x*3.1, 7.)); vec2 k = p*7. + bruit(p*2.)*2.; float f = bruit(k), al2 = smoothstep(.10, -.02, h - g*(.55 + .75*f)); c = mix(c, mix(uCiel, uCiel2, bruit(k*.6 + 9.))*(.30 + .75*f)*(.55 + .45*smoothstep(0., .5, h)), al2); }   // la guirlande de feuillage
  float al = 1.; if (uPorte.x > 0.) { float a = arche(vec2(p.x - uMilieu, p.y), uPorte); al = clamp(a/max(fwidth(a), 1e-4) + .5, 0., 1.); c = mix(c, uFilet*(1.25 + .25*uPuls), smoothstep(.075, .045, abs(a - .06))); c += uFilet*(exp(-max(a, 0.)*3.4)*.36 + exp(-max(a, 0.)*14.)*.5); }
  if (al < .02) discard; o = vec4(c, al);
}`;
  // L'épaisseur du mur dans le passage.
  const VS_ARCHE = `${VUE}
uniform vec3 uO, uU, uV, uPorte; out vec2 p;
void main(){ int i = gl_VertexID>>1; float t = float(i)/30., k = float(gl_VertexID&1); vec2 q; if (i == 0) q = vec2(-uPorte.x, 0.); else if (i == 31) q = vec2(uPorte.x, 0.); else { float a = 3.14159*(1. - (t*31. - 1.)/29.*30./31.*31./30.); a = 3.14159*(1. - float(i - 1)/29.); q = vec2(cos(a)*uPorte.x, uPorte.y + sin(a)*(uPorte.z - uPorte.y)); }
  p = vec2(k, q.y); gl_Position = voir(uO + uU*q.x + vec3(0., q.y, 0.) + uV*k); }`;
  const FS_ARCHE = `${TETE}
in vec2 p; uniform vec3 uMur, uFilet;
void main(){ o = vec4(mix(uMur, uFilet, .35)*(.34 + .16*p.y/4.) + uFilet*.22*(exp(-p.x*6.) + exp(-(1. - p.x)*6.)), 1.); }`;
  // Le sol : une pierre polie qui laisse voir le reflet de la salle.
  const FS_SOL = `${TETE}
in vec2 p; in vec3 w; uniform vec3 uOeil, uMur, uFilet; uniform vec2 uTaille; uniform float uHall, uNb; uniform vec4 uS[10]; uniform vec3 uTs[10], uPortes[8], uMarque;
void main(){
  vec3 v = w - uOeil; float d = length(v), rase = pow(1. - clamp(-v.y/d, 0., 1.), 4.); vec3 c = uMur*.16 + .012, l = vec3(0.);
  if (uHall > .5) {
    float r = length(w.xz), a = atan(w.x, -w.z), m = -1e3; for (int i = 0; i < 8; i++) { float t = float(i)*.785398; vec2 n = vec2(sin(t), -cos(t)); m = max(m, dot(w.xz, n)); float s = dot(w.xz, vec2(cos(t), sin(t))); l += uPortes[i]*exp(-s*s*.16)*exp(-(${A.toFixed(3)} - dot(w.xz, n))*.62)*.55; }
    if (m > ${A.toFixed(3)} + .02) discard;
    float e = fwidth(r), et = abs(mod(a + .3927, .785398) - .3927), f = smoothstep(e*1.5 + .02, 0., abs(r - 3.6)) + smoothstep(e*1.5 + .02, 0., abs(m - 9.3)) + smoothstep(e*1.5 + .025, 0., et*r)*step(3.6, r)*step(m, 9.3); c += vec3(.62, .40, .20)*.30*min(f, 1.);
    float pet = smoothstep(.06, -.04, r - 3.3*(.52 + .48*abs(cos(a*4.)))); c = mix(c, c*1.7 + vec3(.05, .012, .02), pet); l += vec3(1., .42, .50)*exp(-r*r*.07)*.34;
  } else {
    for (int i = 0; i < 10; i++) { if (float(i) >= uNb) break; vec2 q = (p - uS[i].xy)*uS[i].zw; l += (uTs[i]*.75 + .30)*exp(-dot(q, q)); }
    vec2 g = abs(fract(p/vec2(1.72, 1.7)) - .5); float e = fwidth(p.y); c *= .92 + .14*bruit(floor(p/vec2(1.72, 1.7))*7.3); c *= 1. - .35*smoothstep(.012 + e*.5, 0., .5 - max(g.x, g.y)); 
  }
  if (uStyle == 2.) c += uFilet*onde(w.xz*.7)*.16;
  else if (uStyle == 3.) { vec2 k = p/1.36, g = abs(fract(k) - .5); float n = h2(floor(k) + 3.), a = pow(.5 + .5*sin(n*40. + uT*1.1), 3.); c = mix(c, teintes(n*.35 + uT*.02 + uMur.r)*.5 + uFilet*.3, .10 + (.16 + .5*uBat)*a); c *= 1. - .75*smoothstep(.455, .475, max(g.x, g.y)); }
  else if (uStyle == 4.) { float q = length(p - vec2(uTaille.x*.5, uTaille.y*.5 + .2)), e = fwidth(q); vec3 h = uCiel*(.13 + .26*bruit(p*21.)*bruit(p*4. + 2.) + .05*bruit(p*70.)); c = mix(c, h*(.7 + .5*bruit(p*.9)), smoothstep(e, -e, q - 2.9)); c += uFilet*.30*smoothstep(.06 + e, .03, abs(q - 3.02)); }
  c += (uMur*.55 + .05)*l; c *= .94 + .10*bruit(w.xz*3.1);
  float mq = length(w.xz - uMarque.xy), em = fwidth(mq) + .01; c += vec3(1., .93, .86)*uMarque.z*(smoothstep(.07 + em, .07, abs(mq - .62))*.75 + smoothstep(.62, .2, mq)*.16);      // où mène le clic
  o = vec4(c, mix(.86, .42, rase));
}`;
  const FS_PLAFOND = `${TETE}
in vec2 p; in vec3 w; uniform vec3 uMur, uFilet; uniform vec2 uTaille; uniform float uHall, uNb; uniform vec4 uS[10];
void main(){
  vec3 c = uMur*.20;
  if (uHall > .5) {
    float r = length(w.xz), a = atan(w.x, -w.z), m = -1e3; for (int i = 0; i < 8; i++) { float t = float(i)*.785398; m = max(m, dot(w.xz, vec2(sin(t), -cos(t)))); } if (m > ${A.toFixed(3)} + .02) discard;
    c *= 1.5 - .06*r; vec2 q = w.xz*.9; vec3 nuit = mix(vec3(.030, .035, .12), vec3(.10, .05, .19), bruit(q*.45 + 3.)) + vec3(.30, .16, .34)*pow(bruit(q*.8 + 9.), 3.);
    vec2 s = floor(w.xz*7.), f = fract(w.xz*7.) - .5; float n = h2(s); nuit += vec3(1., .95, .85)*step(.90, n)*smoothstep(.28*fract(n*57.), 0., length(f))*(.6 + .4*sin(uT*1.5 + n*90.));
    float bord = m - 6.6, e = fwidth(m); c = mix(nuit*1.5, c, smoothstep(-e, e, bord)); c += vec3(1., .80, .52)*(exp(-abs(bord)*2.2)*.26 + smoothstep(.07, .03, abs(bord))*.9); float et = abs(mod(a + .3927, .785398) - .3927)*r; c = mix(c, uMur*.10, smoothstep(.07, .04, et)*step(bord, 0.));   // la verrière
  } else {
    float rail = smoothstep(.05, .03, abs(abs(p.x - uTaille.x*.5) - uTaille.x*.5 + 1.95));
    if (uStyle == 1.) { vec2 k = floor(w.xz*6.), f = fract(w.xz*6.) - .5; float n = h2(k); c = mix(uCiel, uCiel2, bruit(w.xz*.4 + 3.))*.5 + uCiel2*pow(bruit(w.xz*.7 + 9.), 3.) + vec3(1., .95, .86)*step(.86, n)*smoothstep(.30*fract(n*57.), 0., length(f))*(.55 + .45*sin(uT*1.4 + n*90.)); }
    else if (uStyle == 2.) c += uFilet*onde(w.xz*.55)*.20;
    else if (uStyle == 3.) { float z = abs(fract(p.y/2.4) - .5)*2.4; c += teintes(floor(p.y/2.4)*.13 + uT*.03)*(smoothstep(.06, .03, z)*(.7 + .8*uBat) + exp(-z*4.)*(.05 + .16*uBat)); }
    else if (uStyle == 4.) { vec2 b = min(p, uTaille - p); float m = min(b.x, b.y) - 1.25, e = fwidth(m); vec2 g = abs(fract((p - uTaille*.5)/2.1 + .5) - .5)*2.1; vec3 ciel = mix(uFilet*.55, vec3(.30, .55, 1.), .45)*(.70 + .95*pow(bruit(w.xz*.35 + uT*.05), 1.5)); c = mix(ciel, c, max(smoothstep(-e, e, m*-1.), smoothstep(.06, .035, min(g.x, g.y)))); }
    c = mix(c, vec3(.015), rail);
    for (int i = 0; i < 10; i++) { if (float(i) >= uNb) break; float d = length(p - uS[i].xy); c += vec3(1.4, 1.18, .90)*(smoothstep(.13, .09, d)*1.6 + exp(-d*2.4)*.16); }
  }
  o = vec4(c, 1.);
}`;
  const FS_IMAGE = `${TETE}
in vec2 p; uniform vec2 uTaille; uniform sampler2D uImg; uniform vec4 uBout; uniform vec3 uFilet; uniform float uClair, uRond, uTexte, uPlein, uFlou;
void main(){
  vec2 uv = p/uTaille; uv.y = 1. - uv.y; vec4 t = texture(uImg, uBout.xy + uv*uBout.zw, uFlou);
  if (uTexte > .5) { o = vec4(uFilet, t.a*uClair); return; }
  vec2 q = abs(p - uTaille*.5) - uTaille*.5 + uRond; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRond, al = clamp(.5 - d/max(fwidth(d), 1e-4), 0., 1.); if (al < .02) discard;
  o = vec4(uPlein > .5 ? uFilet : t.rgb*uClair, al);
}`;
  // Les poufs et le socle : des cylindres faits sans maillage.
  const VS_ROND = `${VUE}
uniform vec3 uLieu; uniform vec2 uGalbe; uniform float uDessus; out vec3 n; out vec2 p;
void main(){ int i = gl_VertexID>>1; float a = float(i)/40.*6.28319, k = float(gl_VertexID&1); vec2 d = vec2(cos(a), sin(a)); vec3 q; if (uDessus > .5) { q = vec3(d.x*k, 1., d.y*k); n = vec3(0., 1., 0.); } else { float b = .94 + .06*sin(3.14159*k); q = vec3(d.x, k, d.y); n = vec3(d.x, 0., d.y); } p = vec2(k, a); gl_Position = voir(uLieu + q*vec3(uGalbe.x, uGalbe.y, uGalbe.x)); }`;
  const FS_ROND = `${TETE}
in vec3 n; in vec2 p; uniform vec3 uMur, uFilet; uniform float uDessus;
void main(){ vec3 c = uMur*(uDessus > .5 ? 1.55 - .5*pow(p.x, 6.) : (.35 + .75*p.x)*(.75 + .25*n.x)); c += uFilet*(uDessus > .5 ? smoothstep(.90, .97, p.x)*.35 : smoothstep(.86, 1., p.x)*.30); o = vec4(c, 1.); }`;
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
  const FS_FIN = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D uImg; uniform float uFondu;
void main(){ vec3 c = texture(uImg, uv).rgb; vec2 q = uv - .5; c *= 1. - .55*dot(q, q); c = c*(1.06 + .10*c)/(1. + .16*c); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)))*43758.5453) - .5)/160.; o = vec4(c*uFondu, 1.); }`;

  // ---------- Le plan du musée ----------
  const batir = (salles, trouver, entree) => {
    const lieux = salles.map((s, i) => {
      const a = (i - 3) * Math.PI / 4, d = [Math.sin(a), -Math.cos(a)], r = [Math.cos(a), Math.sin(a)], monde = (u, v) => [r[0] * u + d[0] * v, r[1] * u + d[1] * v], v = s.ids.filter(x => x !== VEDETTES[s.id]), g = v.slice(0, v.length >> 1), dr = v.slice(v.length >> 1), oeuvres = [];
      const poser = (id, u, vv, n, l) => { const [x, z] = monde(u, vv), c = trouver(id), h = l * 632 / 576, y = l > 3 ? 2.62 : 1.95; oeuvres.push({ c, x, z, y, l, h, u, v: vv, n: [r[0] * n[0] + d[0] * n[1], r[1] * n[0] + d[1] * n[1]], nl: n, teinte: rgb(c.teinte), geant: l > 3, large: n[0] ? DEMI * 2 - .75 : LONG - 2.4 }); };
      const place = (k, n) => V0 + (n > 4 ? 1.9 + k * 3.3 : 2.35 + k * 4.1);
      g.forEach((id, k) => poser(id, -DEMI, place(k, g.length), [1, 0], 2.2)); poser(VEDETTES[s.id], 0, V1, [0, -1], 3.95); [...dr].reverse().forEach((id, k) => poser(id, DEMI, place(dr.length - 1 - k, dr.length), [-1, 0], 2.2));
      const o = { ...s, i, a, d, r, monde, oeuvres, demi: DEMI, haut: HAUT, v0: A, v1: V1, porte: PORTE, dehors: A - 1.3, dedans: V0 + 1, seuil: A, poufs: POUFS, amb: .62, couleur: rgb(s.mur).map(x => x * .92 + .02), filet: rgb({ jardin: '#ff8fc0', arbres: '#8be08f', eau: '#5fe0e6', animaux: '#ff9a5c', paysages: '#a8e6ff', ciel: '#9aa4ff', nuit: '#c79bff', tableaux: '#ffcf6e' }[s.id] || '#ffd9a8') };
      for (const e of oeuvres) e.salle = o; return o;
    });
    const plat = ([x, z], y = 0) => [x, y, z], pans = [];
    for (const s of lieux) {
      const { monde, d, r } = s, pd = plat(d), pr = plat(r), neg = v => v.map(x => -x), sur = (n, f) => s.oeuvres.filter(e => e.nl[0] === n[0] && e.nl[1] === n[1]).map(e => ({ x: f(e), e }));
      pans.push({ s, o: plat(monde(-DEMI, V1)), u: neg(pd), n: r, t: [LONG, HAUT], sur: sur([1, 0], e => V1 - e.v) }, { s, o: plat(monde(DEMI, V0)), u: pd, n: neg(r), t: [LONG, HAUT], sur: sur([-1, 0], e => e.v - V0) }, { s, o: plat(monde(-DEMI, V1)), u: pr, n: neg(d), t: [DEMI * 2, HAUT], sur: sur([0, -1], e => e.u + DEMI) }, { s, o: plat(monde(DEMI, V0)), u: neg(pr), n: d, t: [DEMI * 2, HAUT], sur: [], porte: DEMI, trou: PORTE }, { s, hall: true, o: plat(monde(-COTE / 2, A)), u: pr, n: neg(d), t: [COTE, HALL], sur: [], porte: COTE / 2, trou: PORTE, nom: s.i, grand: 5.6, dessus: 5.25 });
    }
    // Le mur de gauche se lit de l'entrée vers le fond, puis l'œuvre géante, puis le mur de droite en revenant.
    return { lieux, pans, oeuvres: lieux.flatMap(s => s.oeuvres), entree: rgb(entree), style: 0, allure: 1, pause: 12000, roulis: 0 };
  };
  // ---------- Le plan d'un parcours : des salles à la suite, chacune posée devant la porte de sortie de la précédente ----------
  // salle : { demi, long, haut, mur, filet, porte (celle par où l'on entre), oeuvres: [[création, mur 'g' 'd' ou 'f', place, largeur]], sortie: ['g' | 'd' | 'f', place] }
  const batirParcours = (p, trouver) => {
    let ou = [0, 0], a = 0; const plat = ([x, z]) => [x, 0, z];
    const lieux = p.salles.map((s, i) => {
      const [x0, z0] = ou, cap = a, d = [Math.sin(a), -Math.cos(a)], r = [Math.cos(a), Math.sin(a)], monde = (u, v) => [x0 + r[0] * u + d[0] * v, z0 + r[1] * u + d[1] * v], { demi, long } = s;
      const oeuvres = s.oeuvres.map(([id, mur, place, l = p.taille || 2.2]) => { const [u, v, n] = mur === 'g' ? [-demi, place, [1, 0]] : mur === 'd' ? [demi, place, [-1, 0]] : [place, long, [0, -1]], [x, z] = monde(u, v), c = trouver(id), h = l * 632 / 576; return { c, x, z, y: l > 3 ? 2.62 : .745 + h / 2, l, h, u, v, n: [r[0] * n[0] + d[0] * n[1], r[1] * n[0] + d[1] * n[1]], nl: n, teinte: rgb(c.teinte), geant: l > 3, large: mur === 'f' ? long - 1.6 : demi * 2 - .75 }; });
      if (s.sortie) { const [m, e] = s.sortie; ou = m === 'f' ? monde(e, long + MUR) : monde((demi + MUR) * (m === 'd' ? 1 : -1), e); a += m === 'f' ? 0 : m === 'd' ? Math.PI / 2 : -Math.PI / 2; }
      const o = { poufs: [], ...s, i, a: cap, d, r, monde, oeuvres, couleur: rgb(s.mur).map(x => x * .92 + .02), filet: rgb(s.filet), ciel: (s.ciel || ['#0b1030', '#2a1748']).map(rgb), v0: -MUR, v1: long, dehors: -MUR - 1.2, dedans: 1, seuil: -MUR, amb: s.amb || p.amb || .62 }; for (const e of oeuvres) e.salle = o; return o;
    });
    const pans = [], neg = v => v.map(x => -x);
    lieux.forEach((s, i) => {
      const { monde, demi, long, haut } = s, d = plat(s.d), r = plat(s.r), apres = lieux[i + 1], sur = (m, f) => s.oeuvres.filter(e => m === 'g' ? e.nl[0] > 0 : m === 'd' ? e.nl[0] < 0 : e.nl[1]).map(e => ({ x: f(e.u, e.v), e }));
      for (const [m, coin, u, n, l, f] of [['g', [-demi, long], neg(d), s.r, long, (u, v) => long - v], ['d', [demi, 0], d, neg(s.r), long, (u, v) => v], ['f', [-demi, long], r, neg(s.d), demi * 2, u => u + demi]]) {
        const q = { s, o: plat(monde(...coin)), u, n, t: [l, haut], sur: sur(m, f) }; if (apres && s.sortie[0] === m) { const k = f(s.sortie[1], s.sortie[1]), t = apres.porte; Object.assign(q, { porte: k, trou: t, lueur: apres.filet, nom: apres.i, grand: Math.min(4.6, 2 * Math.min(k, l - k) - .2), dessus: t[2] + .16 }); } pans.push(q);
      }
      pans.push({ s, o: plat(monde(demi, 0)), u: neg(r), n: s.d, t: [demi * 2, haut], sur: [], ...(i ? { porte: demi, trou: s.porte } : { nom: lieux.length, grand: Math.min(4.6, demi * 2 - .3), dessus: haut * .42, titre: true }) });
    });
    return { id: p.id, parcours: p, titre: p.nom, lieux, pans, oeuvres: lieux.flatMap(s => s.oeuvres), entree: [0, 0, 0], style: p.style, allure: p.allure, pause: p.pause, roulis: p.roulis || 0 };
  };
  const reperer = (musee, x, z) => {
    if (musee.parcours) { let m = null, loin = 1e9; for (const s of musee.lieux) { const [x0, z0] = s.monde(0, 0), v = (x - x0) * s.d[0] + (z - z0) * s.d[1], u = (x - x0) * s.r[0] + (z - z0) * s.r[1], e = Math.max(Math.abs(u) - s.demi, s.v0 - v, v - s.v1); if (e < loin - 1e-6) { loin = e; m = { s, u, v }; } } return m; }
    for (const s of musee.lieux) { const v = x * s.d[0] + z * s.d[1], u = x * s.r[0] + z * s.r[1]; if (v > A - .02 && Math.abs(u) < DEMI + .1) return { s, u, v }; } return { s: null }; };
  // Les haltes : huit autour de la fleur du hall, une devant chaque porte, et trois au milieu de chaque salle.
  const jalonner = musee => {
    if (musee.parcours) {
      const toutes = []; for (const s of musee.lieux) {
        const l = [[0, 1.6, s.i ? `Enter: ${s.nom}` : 'The start of the tour', s.a]], t = s.sortie; if (s.long > 11.5) l.push([0, s.long / 2, 'The middle of the room', s.a]); if (t) l.push(t[0] === 'f' ? [t[1], s.long - 1.6, 'The way out', s.a] : [(s.demi - 1.5) * (t[0] === 'd' ? 1 : -1), t[1], 'The way out', s.a + (t[0] === 'd' ? 1 : -1) * Math.PI / 2]); else l.push([0, s.long * .55, 'The middle of the room', s.a]);
        s.haltes = l.map(([u, v, nom, cap]) => { const [x, z] = s.monde(u, v); return { x, z, cap, s, nom, liens: [] }; }); toutes.push(...s.haltes);
      }
      for (let i = 1; i < toutes.length; i++) { toutes[i].liens.push(toutes[i - 1]); toutes[i - 1].liens.push(toutes[i]); } return { entree: toutes[0], toutes };
    }
    const hall = Array.from({ length: 8 }, (_, i) => { const a = (i - 3) * Math.PI / 4, s = musee.lieux[i], R = 7.2; return { x: Math.sin(a) * R, z: -Math.cos(a) * R, cap: a, hall: true, nom: `Go to the door: ${s.nom}`, liens: [] }; });
    hall.forEach((h, i) => h.liens.push(hall[(i + 7) % 8], hall[(i + 1) % 8]));
    for (const s of musee.lieux) {
      s.haltes = [[1.6, `Enter: ${s.nom}`], [7.9, 'The middle of the room'], [12.6, 'The far end of the room']].map(([v, nom]) => { const [x, z] = s.monde(0, V0 + v); return { x, z, cap: s.a, s, nom, liens: [] }; });
      const l = [hall[s.i], ...s.haltes]; for (let i = 1; i < l.length; i++) { l[i].liens.push(l[i - 1]); l[i - 1].liens.push(l[i]); }
    }
    return { hall, entree: hall[7], toutes: [...hall, ...musee.lieux.flatMap(s => s.haltes)] };
  };

  const creer = ({ toile, moteur, salles, trouver, image, entree, calme, scene, finesse, change, fleches, marges = () => [0, 0], battement = () => 0 }) => {
    const { gl, outils, glyphes, nbGlyphes } = moteur, { programme, plein, vide, lier, VS_PLEIN } = outils, libre = batir(salles, trouver, entree); let musee = libre, haltes = jalonner(musee); musee.haltes = haltes;
    const P = { mur: programme(VS_PAN, FS_MUR), arche: programme(VS_ARCHE, FS_ARCHE), sol: programme(VS_PAN, FS_SOL), plafond: programme(VS_PAN, FS_PLAFOND), image: programme(VS_PAN, FS_IMAGE), rond: programme(VS_ROND, FS_ROND), fleur: programme(VS_FLEUR, FS_FLEUR), grain: programme(VS_GRAIN, FS_FLEUR), lotus: programme(VS_LOTUS, FS_LOTUS), fin: programme(VS_PLEIN, FS_FIN) };
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic'), reglerTex = () => { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); };
    const texture = src => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); reglerTex(); return t; };

    // ---------- Les images : petites partout, entières dans la salle où l'on est ----------
    const petite = document.createElement('canvas'); petite.width = 288; petite.height = 316; const pc = petite.getContext('2d'), file = [];
    const noir = (() => { const c = document.createElement('canvas'); c.width = c.height = 4; return texture(c); })();
    const images = new Map(), imageDe = c => { if (!images.has(c.id)) images.set(c.id, { c }); return images.get(c.id); };
    const lire = e => new Promise((ok, non) => { const i = new Image(); i.onload = () => i.decode().then(() => ok(i), () => ok(i)); i.onerror = non; i.src = window.VIGNETTES ? VIGNETTES[e.c.id] : image(e.c); });
    const demander = () => { for (const e of musee.oeuvres.slice().sort((a, b) => musee.parcours ? 0 : b.geant - a.geant).map(e => imageDe(e.c)).filter(e => !e.demandee)) { e.demandee = true; lire(e).then(i => file.push(() => { if (e.tex) return; pc.drawImage(i, 0, 0, 288, 316); e.tex = texture(petite); }), () => {}); } };
    const affiner = s => { if (!s || s.fine || location.protocol === 'file:') return; s.fine = true; for (const e of s.oeuvres.map(e => imageDe(e.c)).filter(e => !e.fine)) { e.fine = true; lire(e).then(i => file.push(() => { const t = e.tex; e.tex = texture(i); if (t) gl.deleteTexture(t); }), () => {}); } };
    // Ouvert depuis un fichier, le navigateur interdit de lire les images : de petites copies les remplacent.
    let copies = location.protocol !== 'file:'; if (!copies) { const s = document.createElement('script'); s.src = 'js/vignettes.js'; s.onload = () => { copies = true; demander(); }; document.head.append(s); } else demander();

    // ---------- Les textes : cartels et noms des salles, dessinés dans deux planches ----------
    const ecrire = async musee => {
      try { await Promise.all([document.fonts.load('700 60px Unbounded'), document.fonts.load('500 40px Figtree')]); } catch { /* la police de secours suffit */ }
      const c = document.createElement('canvas'); rangs = musee.parcours ? 4 : 16; c.width = 2048; c.height = rangs * 128; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.textAlign = 'center';
      const couper = (t, l) => { const lignes = ['']; for (const m of t.split(' ')) { const k = lignes.length - 1, e = (lignes[k] + ' ' + m).trim(); if (x.measureText(e).width > l && lignes[k]) lignes.push(m); else lignes[k] = e; } return lignes; };
      musee.oeuvres.forEach((e, i) => { e.cartel = [(i % 4) / 4, Math.floor(i / 4) / rangs, .25, 1 / rangs]; const cx = (i % 4) * 512 + 256, cy = Math.floor(i / 4) * 128; x.font = '700 31px Unbounded, sans-serif'; const l = couper(e.c.nom, 480); let y = cy + 34; for (const t of l) { x.fillText(t, cx, y, 490); y += 36; } if (e.c.artiste) { x.font = '500 27px Figtree, sans-serif'; x.globalAlpha = .8; x.fillText(`${e.c.artiste}, ${e.c.date}`, cx, y + 2, 490); x.globalAlpha = 1; } });
      musee.cartels = texture(c); const d = document.createElement('canvas'); d.width = 1024; d.height = 1024; const z = d.getContext('2d'); z.fillStyle = '#fff'; z.textAlign = 'center'; z.textBaseline = 'middle'; z.font = '700 92px Unbounded, sans-serif'; z.letterSpacing = '-3px';
      [...musee.lieux.map(s => s.nom), ...(musee.titre ? [musee.titre] : [])].forEach((t, i) => z.fillText(t, 512, i * 128 + 64, 1000)); musee.enseignes = texture(d);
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
    const moi = { x: 0, z: 7.2, cap: 0, haut: .03 }; let elan = 0, trajet = null, ici = haltes.entree, zoom = 1, zoomVise = 1, virage = null, lens = [1, 1, 0, 0], decalage = 0, cible = null, margeH = 0, margeB = 0, hauteur = 1;
    const avant = c => [Math.sin(c), -Math.cos(c)];
    const objectif = (l, h) => { [margeH, margeB] = marges(l, h); let fy = Math.tan(31 * Math.PI / 180); if (fy * l / h < .53) fy = Math.min(1.02, .53 * h / l); hauteur = h; return [h / l / fy * zoom, zoom / fy, 0, decalage]; };
    // L'endroit d'où l'on voit bien une œuvre, au-dessus du bandeau du bas.
    const recul = e => { const d = Math.max(e.h / 2 / (Math.max(.25, .95 * (1 - (margeH + margeB) / hauteur)) / lens[1]), e.l / 2 / (.86 / lens[0])); return Math.min(d, e.large); };
    const poste = e => { const d = recul(e); return { x: e.x + e.n[0] * d, z: e.z + e.n[1] * d, cap: Math.atan2(-e.n[0], e.n[1]), haut: 0 }; };
    const viseeVerticale = () => { if (!cible) return 0; const d = (moi.x - cible.x) * cible.n[0] + (moi.z - cible.z) * cible.n[1], loin = Math.hypot(moi.x - cible.x - cible.n[0] * d, moi.z - cible.z - cible.n[1] * d), pres = borne(2.2 - Math.max(loin, (d - recul(cible)) * .55) / 1.3, 0, 1); if (!trajet && pres <= 0) cible = null; return cible ? ((margeB - margeH) / hauteur - (cible.y - YEUX) / Math.max(d, 1) * lens[1]) * pres : 0; };
    // Les portes à franchir pour aller d'une salle à une autre, et dans quel sens.
    const portesEntre = (de, a) => { if (de === a) return []; if (!musee.parcours) return [de && [de, false], a && [a, true]].filter(Boolean); const l = []; if (de.i < a.i) for (let i = de.i + 1; i <= a.i; i++) l.push([musee.lieux[i], true]); else for (let i = de.i; i > a.i; i--) l.push([musee.lieux[i], false]); return l; };
    const aller = (but, droit) => {
      virage = null; zoomVise = 1; elan = 0;
      const de = reperer(musee, moi.x, moi.z).s, a = reperer(musee, but.x, but.z).s, pts = [[moi.x, moi.z]];
      for (const [q, entre] of portesEntre(de, a)) pts.push(...(entre ? [q.monde(0, q.dehors), q.monde(0, q.dedans)] : [q.monde(0, q.dedans), q.monde(0, q.dehors)]));
      pts.push([but.x, but.z]);
      // On contourne la fleur au centre du hall.
      if (!musee.parcours) for (let i = 0; i < pts.length - 1; i++) { const [p, q] = [pts[i], pts[i + 1]], dx = q[0] - p[0], dz = q[1] - p[1], n = Math.hypot(dx, dz); if (n < .5) continue; const k = borne(-(p[0] * dx + p[1] * dz) / n / n, 0, 1), m = [p[0] + dx * k, p[1] + dz * k], r = Math.hypot(...m); if (r < 3.2 && k > .02 && k < .98) { const s = r > .05 ? [m[0] / r, m[1] / r] : [-dz / n, dx / n]; pts.splice(i + 1, 0, [s[0] * 4.3, s[1] * 4.3]); i++; } }
      const long = [0]; for (let i = 1; i < pts.length; i++) long.push(long[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const total = long.at(-1); if (calme || total < .05) { Object.assign(moi, but); trajet = null; return; }
      const sur = s => { s = borne(s, 0, total); let i = 1; while (i < pts.length - 1 && long[i] < s) i++; const k = (s - long[i - 1]) / Math.max(.001, long[i] - long[i - 1]); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; };
      // Un chemin adouci : la moyenne de quelques points voisins arrondit les virages.
      const doux = s => { const r = Math.min(1.5, s, total - s); let x = 0, z = 0; for (let i = -3; i <= 3; i++) { const p = sur(s + r * i / 3); x += p[0]; z += p[1]; } return [x / 7, z / 7]; };
      trajet = { but, total, doux, cap: moi.cap, haut: moi.haut, droit: droit || (de === a && total < 12), t: 0, d: borne(.8 + total / 8, 1.1, 6) / musee.allure };
    };
    const voir = e => { chauffer(e); affiner(e.salle); cible = null; aller(poste(e)); cible = e; ici = { e, x: poste(e).x, z: poste(e).z, s: e.salle }; };
    let attendue = null; const chauffer = e => { if (chauffee === e || calme) return; chauffee = e; try { moteur.chauffer(e.c); } catch { /* la création se préparera à l'arrivée */ } };
    // Vers une halte : on regarde où l'on va, sauf si l'on recule.
    const cheminer = (h, face) => {
      const a = Math.atan2(h.x - moi.x, moi.z - h.z), recule = Math.abs(tour(a - moi.cap)) > 1.75, voisine = ici.liens && ici.liens.includes(h); if (h.s) affiner(h.s);
      cible = null; const cap = face !== undefined ? face : !voisine || (h.hall && ici.hall) ? h.cap : recule ? moi.cap : h.s && !ici.hall ? h.cap + (Math.abs(tour(a - h.cap)) > 1.6 ? Math.PI : 0) : a; ici = h; aller({ x: h.x, z: h.z, cap, haut: .02 }, voisine);
    };
    const entrer = s => s ? cheminer(s.haltes[0]) : cheminer(haltes.entree, 0);       // dans le hall, on arrive face à la fleur
    // Les passages possibles depuis l'endroit où l'on est.
    const passages = () => {
      const l = [], vers = (x, z, nom, f, a = Math.atan2(x - moi.x, moi.z - z)) => { if (l.every(q => Math.abs(tour(q.a - a)) > (musee.parcours ? .85 : .5))) l.push({ a, nom, f }); }, halte = h => vers(h.x, h.z, h.nom, () => cheminer(h)), oeuvre = e => vers(e.x, e.z, `See: ${e.c.nom}`, () => voir(e));
      if (ici.e) {
        // Devant une œuvre : ses deux voisines de chaque côté, et un pas en arrière vers le milieu de la salle.
        const o = ici.e.salle.oeuvres, i = o.indexOf(ici.e), face = Math.atan2(-ici.e.n[0], ici.e.n[1]), h = [...ici.e.salle.haltes].sort((a, b) => Math.hypot(a.x - ici.e.x, a.z - ici.e.z) - Math.hypot(b.x - ici.e.x, b.z - ici.e.z))[0];
        for (const k of [-1, 1]) if (o[i + k]) vers(0, 0, `See: ${o[i + k].c.nom}`, () => voir(o[i + k]), face + k * Math.PI / 2); vers(0, 0, 'Step back into the room', () => cheminer(h), face + Math.PI); return l;
      }
      for (const h of ici.liens) halte(h); if (!ici.s) return l; const g = ici.s.oeuvres.find(e => !e.nl[0]); if (g && ici === ici.s.haltes.at(-1)) oeuvre(g);
      for (const c of [-1, 1]) { const e = ici.s.oeuvres.filter(e => e.nl[0] === -c).sort((a, b) => Math.hypot(a.x - moi.x, a.z - moi.z) - Math.hypot(b.x - moi.x, b.z - moi.z))[0]; if (e) oeuvre(e); } return l;
    };
    // Les flèches au sol : de vrais boutons, couchés en perspective, qui tournent avec le regard.
    const disque = fleches.querySelector('.disque'), legende = fleches.querySelector('p'); let posees = [], pourQui = null, capPose = 9;
    const poserFleches = () => {
      const libre = !trajet; fleches.classList.toggle('partie', !libre); if (libre && pourQui !== ici) {
        pourQui = ici; posees = passages(); const avait = disque.contains(document.activeElement); legende.textContent = '';
        disque.replaceChildren(...posees.map(p => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', p.nom); b.style.setProperty('--a', p.a + 'rad'); b.innerHTML = '<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M8 34 32 12 56 34"/></svg>'; b.addEventListener('click', () => { guidee = 0; p.f(); }); for (const [n, t] of [['pointerenter', p.nom], ['focus', p.nom], ['pointerleave', ''], ['blur', '']]) b.addEventListener(n, () => { legende.textContent = t; }); return b; })); if (avait) scene.focus({ preventScroll: true });
      }
      if (Math.abs(moi.cap - capPose) > 1e-4) { capPose = moi.cap; disque.style.setProperty('--cap', -moi.cap + 'rad'); }
    };
    const vers = a => { let m = null, e = 1.15; for (const p of posees) { const d = Math.abs(tour(p.a - a)); if (d < e) { e = d; m = p; } } return m; };

    // ---------- Clavier, souris, doigt ----------
    const TOUCHES = { ArrowUp: 'av', KeyW: 'av', ArrowDown: 'ar', KeyS: 'ar', ArrowLeft: 'g', ArrowRight: 'd', KeyA: 'g', KeyD: 'd' }, marque = [0, 0, 0]; let prise = null, actif = false, survol = null;
    const rayon = (px, py) => { const b = toile.getBoundingClientRect(), x = ((px - b.left) / b.width * 2 - 1) / lens[0], y = (1 - (py - b.top) / b.height * 2 - lens[3]) / lens[1], c = Math.cos(moi.haut), s = Math.sin(moi.haut), y2 = y * c + s, d2 = c - y * s, f = avant(moi.cap); return [x * Math.cos(moi.cap) + f[0] * d2, y2, x * Math.sin(moi.cap) + f[1] * d2]; };
    const viser = (px, py) => {
      const r = rayon(px, py), chez = reperer(musee, moi.x, moi.z).s; let mieux = null, dist = 1e9;
      for (const e of musee.oeuvres) { const nd = r[0] * e.n[0] + r[2] * e.n[1]; if (nd > -1e-3) continue; const t = ((e.x - moi.x) * e.n[0] + (e.z - moi.z) * e.n[1]) / nd; if (t < 0 || t > dist) continue; const x = moi.x + r[0] * t, y = YEUX + r[1] * t, z = moi.z + r[2] * t, u = -(x - e.x) * e.n[1] + (z - e.z) * e.n[0]; if (Math.abs(u) > e.l / 2 || Math.abs(y - e.y) > e.h / 2) continue; if (e.salle !== chez && !passe(e.salle, chez, x, z)) continue; mieux = { e, x: .5 - u / e.l, y: (e.y + e.h / 2 - y) / e.h }; dist = t; }
      if (mieux) return mieux; if (r[1] > -.03) return null;
      // Sur le sol : la halte la plus proche du point visé, ou à défaut le passage dans cette direction.
      const t = -YEUX / r[1], x = moi.x + r[0] * t, z = moi.z + r[2] * t, la = reperer(musee, x, z).s; if (la !== chez && !passe(la || chez, la ? chez : null, x, z)) return null;
      let h = null, loin = 3.4; for (const k of haltes.toutes) { const d = Math.hypot(k.x - x, k.z - z); if (k !== ici && (k.s || null) === la && d < loin) { loin = d; h = k; } } if (h) return { h }; const p = Math.hypot(x - moi.x, z - moi.z) > 1.2 && vers(Math.atan2(x - moi.x, moi.z - z)); return p ? { p } : null;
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
      if (!prise || prise.id !== e.pointerId) return; const p = prise; prise = null; toile.style.cursor = 'grab'; if (p.tire || e.type === 'pointercancel') return; guidee = 0; survol = null; if (trajet) return;
      const v = viser(e.clientX, e.clientY); if (!v || tenu) return;
      if (v.e) { const q = poste(v.e); if (v.e === devant && Math.hypot(q.x - moi.x, q.z - moi.z) < 1.2) { if (vivante === v.e) { clic = [v.x * 576, v.y * 632, performance.now()]; change({ toucher: v.e }); } return; } voir(v.e); }
      else if (v.h) cheminer(v.h); else v.p.f();
    };
    for (const n of ['pointerup', 'pointercancel']) scene.addEventListener(n, finir);
    // La molette rapproche la vue ; les flèches du clavier avancent, reculent et tournent.
    scene.addEventListener('wheel', e => { if (e.target !== toile) return; e.preventDefault(); if (!trajet) zoomVise = borne(zoomVise * Math.exp(-borne(e.deltaY, -60, 60) * .004), 1, 2.6); }, { passive: false });
    addEventListener('keydown', e => {
      const k = TOUCHES[e.code]; if (!actif || tenu || !k || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return; e.preventDefault(); if (trajet) return; guidee = 0;
      if (k === 'g' || k === 'd') { virage = (virage ?? moi.cap) + (k === 'g' ? -1 : 1) * Math.PI / (e.repeat ? 24 : 6); if (calme) { moi.cap = virage; virage = null; } return; }
      if (e.repeat) return; const p = vers(moi.cap + (k === 'ar' ? Math.PI : 0)); if (p) p.f();
    });

    // La visite guidée passe d'une œuvre à l'autre, douze secondes devant chacune.
    let guidee = 0, tenu = false; const voisine = n => { const l = musee.oeuvres, i = ici.e ? l.indexOf(ici.e) : -1; if (i >= 0) return musee.parcours ? l[i + n] : l[(i + n + l.length) % l.length]; const s = reperer(musee, moi.x, moi.z).s || musee.lieux[0]; return n > 0 ? s.oeuvres[0] : musee.parcours ? l[l.indexOf(s.oeuvres[0]) - 1] || s.oeuvres[0] : s.oeuvres.at(-1); };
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
    let lieu = null;
    const observer = maintenant => {
      const s = reperer(musee, moi.x, moi.z).s; if (s !== lieu) { lieu = s; affiner(s); if (musee.parcours) affiner(musee.lieux[s.i + 1]); change({ lieu }); }
      const mieux = !trajet && ici.e && Math.abs(tour(poste(ici.e).cap - moi.cap)) < .8 ? ici.e : null;
      if (mieux !== devant) { devant = mieux; calmeDepuis = maintenant; change({ devant }); }
      const repos = !trajet; if (!repos) calmeDepuis = maintenant; if (devant && !calme) chauffer(devant);
      if (devant && !calme && vivante !== devant && maintenant - calmeDepuis > 500) animer(devant, 9);
      if (guidee && !trajet && devant && maintenant - calmeDepuis > musee.pause) avancer(1);
      if (guidee && !trajet && !devant && maintenant - calmeDepuis > 1500) { calmeDepuis = maintenant; avancer(1); }
    };
    const animer = (e, t) => { if (!calme && !moteur.prete(e.c)) { if (attendue !== e) { attendue = e; moteur.attendre(e.c).then(() => { if (attendue === e) attendue = null; }); } return; } try { moteur.charger(e.c); } catch (x) { console.error(e.c.id, x); calmeDepuis = Infinity; return; } vivante = e; palette = Object.keys(e.c.palettes)[0]; depuis = performance.now() - t * 1000; clic = [0, 0, -1e9]; };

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
    let bat = 0; const decor = s => musee.parcours ? { uCiel: s.ciel[0], uCiel2: s.ciel[1] } : {};
    const peindre = (t, my) => {
      const vue = { uOeil: [moi.x, oeilY, moi.z], uLens: lens, uRegard: [moi.cap, moi.haut], uMiroir: my, uT: t, uStyle: musee.style, uBat: bat }, haut = [0, 1, 0]; gl.bindVertexArray(vide); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.disable(gl.BLEND);
      P.mur.utiliser({ ...vue, uPuls: Math.sin(t * 1.3) }); const vus = [];
      const chez = musee.parcours && reperer(musee, moi.x, moi.z).s.i; for (const p of musee.pans) { if (musee.parcours && Math.abs(p.s.i - chez) > 2) continue; if ((moi.x - p.o[0]) * p.n[0] + (moi.z - p.o[2]) * p.n[1] < 0 || !paraitre(p.o, p.u, haut, p.t[0], p.t[1], my)) continue; vus.push(p); const c = p.hall ? musee.entree : p.s.couleur; P.mur.mettre({ uO: p.o, uU: p.u, uV: haut, uTaille: p.t, uMur: c, uFilet: p.lueur || p.s.filet, uPorte: p.trou || [0, 0, 0], uMilieu: p.porte || 0, uNb: p.sur.length, uAmb: p.hall ? 1.05 : p.s.amb, ...decor(p.s), ...p.o5, ...p.t5 }); carre(); }
      P.arche.utiliser({ ...vue }); for (const s of musee.lieux) { if (musee.parcours && (!s.i || Math.abs(s.i - chez) > 2)) continue; const p = s.porte, [x, z] = s.monde(0, s.seuil), g = s.monde(-p[0], s.seuil); if (!paraitre([g[0], 0, g[1]], [s.r[0], 0, s.r[1]], haut, p[0] * 2, p[2], my) && lieu !== s) continue; P.arche.mettre({ uPorte: p, uO: [x, 0, z], uU: [s.r[0], 0, s.r[1]], uV: [s.d[0] * MUR, 0, s.d[1] * MUR], uMur: s.couleur, uFilet: s.filet }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 64); }
      P.plafond.utiliser({ ...vue }); if (!musee.parcours) { P.plafond.mettre({ uO: [-A, HALL, -A], uU: [1, 0, 0], uV: [0, 0, 1], uTaille: [2 * A, 2 * A], uHall: 1, uMur: musee.entree }); carre(); }
      const salles = musee.lieux.filter(s => vus.some(p => p.s === s && !p.hall)); P.plafond.mettre({ uHall: 0 }); for (const s of salles) { const [x, z] = s.monde(-s.demi, s.v0); P.plafond.mettre({ ...decor(s), uFilet: s.filet, uTaille: [s.demi * 2, s.v1 - s.v0], uO: [x, s.haut, z], uU: [s.r[0], 0, s.r[1]], uV: [s.d[0], 0, s.d[1]], uMur: s.couleur, uNb: s.oeuvres.length, ...s.lampes }); carre(); }
      P.image.utiliser({ ...vue, uImg: 0, uV: haut, uRond: .13, uTexte: 0, uBout: [0, 0, 1, 1] });
      for (const s of salles) for (const e of s.oeuvres) {
        if ((moi.x - e.x) * e.n[0] + (moi.z - e.z) * e.n[1] < 0) continue; const u = [e.n[1] * -1, 0, e.n[0]].map(x => -x), pose = k => [e.x + e.n[0] * k - u[0] * e.l / 2, e.y - e.h / 2, e.z + e.n[1] * k - u[2] * e.l / 2]; if (!paraitre(pose(.1), u, haut, e.l, e.h, my)) continue;
        const pres = Math.hypot(e.x - moi.x, e.z - moi.z) < 14; P.image.mettre({ uU: u, uTaille: [e.l, e.h], uPlein: 1, uFilet: [.025, .018, .022], uRond: e.geant ? .22 : .13 }); if (pres) for (const k of [.02, .04, .06, .08]) { P.image.mettre({ uO: pose(k) }); carre(); }
        lier(0, e === vivante ? vif.tex : imageDe(e.c).tex || noir); P.image.mettre({ uO: pose(.095), uPlein: 0, uClair: e === devant ? 1.08 : .96, uFlou: e === vivante ? borne(.95 - (e.h / Math.max(.5, Math.hypot(moi.x - e.x, moi.z - e.z)) * lens[1] * ecran.h / 2 / 198 / fin[0] - 1.8) * .45, 0, .95) : 0, uBout: e === vivante ? [0, 1, 1, -1] : [0, 0, 1, 1] }); carre();
      }
      P.rond.utiliser({ ...vue }); const cyl = (lieuP, g, c, f) => { P.rond.mettre({ uLieu: lieuP, uGalbe: g, uMur: c, uFilet: f, uDessus: 0 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 82); P.rond.mettre({ uDessus: 1 }); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 82); };
      if (!musee.parcours) { cyl([0, 0, 0], [1.35, .5], musee.entree.map(x => x * .9 + .02), [1, .72, .45]); cyl([0, .5, 0], [.95, .22], musee.entree.map(x => x * 1.1 + .03), [1, .72, .45]); } for (const s of salles) for (const [u, v] of s.poufs) { const [x, z] = s.monde(u, v); cyl([x, 0, z], [.62, .44], s.couleur.map(x => x * 1.15 + .03), s.filet); }
      if (!musee.parcours) lier(0, glyphes), P.lotus.utiliser({ ...vue, uGlyphes: 0, uNbG: nbGlyphes }), gl.drawArraysInstanced(gl.TRIANGLES, 0, 504, 40);
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); return { salles, vue, vus, haut };
    };
    const textes = ({ salles, vue, vus, haut }, my) => {
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); P.image.utiliser({ ...vue, uImg: 0, uV: haut, uTexte: 1, uPlein: 0, uFlou: 0 });
      if (musee.cartels) { lier(0, musee.cartels); for (const s of salles) for (const e of s.oeuvres) { const d = Math.hypot(e.x - moi.x, e.z - moi.z); if (d > 13 || (moi.x - e.x) * e.n[0] + (moi.z - e.z) * e.n[1] < 0) continue; const u = [e.n[1], 0, -e.n[0]], l = 1.72, k = e.geant ? 3.12 : 0, y = e.geant ? 1.25 : .19; P.image.mettre({ uO: [e.x + e.n[0] * .02 + u[0] * (k - l / 2), y, e.z + e.n[1] * .02 + u[2] * (k - l / 2)], uU: u, uTaille: [l, .43], uBout: e.cartel, uFilet: [1, .95, .91], uClair: borne((13 - d) / 3, 0, 1) * .95 }); carre(); } }
      if (musee.enseignes) { lier(0, musee.enseignes); for (const p of vus) if (p.nom !== undefined) { const i = p.nom, l = p.grand, h = l / 8, k = p.porte || p.t[0] / 2, v = [p.n[1], 0, -p.n[0]], f = p.lueur || p.s.filet; P.image.mettre({ uO: [p.o[0] + p.u[0] * k - v[0] * l / 2 + p.n[0] * .03, p.dessus, p.o[2] + p.u[2] * k - v[2] * l / 2 + p.n[1] * .03], uU: v, uTaille: [l, h], uBout: [0, i / 8, 1, 1 / 8], uFilet: f.map(x => x * .55 + .45), uClair: .96 }); carre(); } }
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE); lier(0, glyphes);
      if (!musee.parcours) { P.fleur.utiliser({ ...vue, uGlyphes: 0, uNbG: nbGlyphes, uTailleP: ecran.h * .05 * lens[1] }); gl.drawArrays(gl.POINTS, 0, 160); }
      else { P.grain.utiliser({ ...vue, uGlyphes: 0, uNbG: nbGlyphes, uTailleP: ecran.h * .042 * lens[1] }); for (const s of salles) { const g = s.grain || musee.parcours.grain, [x, z] = s.monde(0, 0); P.grain.mettre({ uGenre: g[0], uC1: rgb(g[1]), uC2: rgb(g[2]), uO: [x, 0, z], uU: [s.r[0], 0, s.r[1]], uV: [s.d[0], 0, s.d[1]], uVol: [s.demi, s.haut, s.long] }); gl.drawArrays(gl.POINTS, 0, g[3]); } }
      gl.depthMask(true); gl.disable(gl.BLEND);
    };
    const debut = performance.now(); const FIN = [1.5, 1.5, 0], GROS = [1, 1, 0]; let fin = FIN, fondu = 0, tours = 0, capAvant = 0, tAvant = 0;
    const rendre = maintenant => {
      if (file.length && (!trajet || file.length > 20)) file.shift()(); tours++;                      // une image à la fois, jamais pendant un déplacement
      const d = Math.min(devicePixelRatio || 1, 1.5), L = scene.clientWidth || 1, H = scene.clientHeight || 1, r = Math.min(d, Math.sqrt(2.6e6 / (L * H))) * finesse(), l = Math.max(2, Math.round(L * r)), h = Math.max(2, Math.round(H * r)); if (toile.width !== l || toile.height !== h) { toile.width = l; toile.height = h; }
      { const v = viseeVerticale(); decalage = calme ? v : decalage + (v - decalage) * .07; } lens = objectif(L, H); oeilY = YEUX + (musee.roulis && trajet && !calme ? musee.roulis * Math.sin(trajet.t * 2.6) * Math.min(1, trajet.t, Math.max(0, trajet.d - trajet.t)) : 0); bat = calme ? .3 : battement(maintenant); const t = calme ? 9 : (maintenant - debut) / 1000; fondu = calme ? 1 : Math.min(1, fondu + .03);
      // Pendant un déplacement l'œuvre vivante retient son souffle ; quand la tête tourne, elle se redessine une image sur deux.
      fin = finesse() === 1 ? FIN : GROS; const tourne = Math.abs(moi.cap - capAvant) > 1e-3; capAvant = moi.cap; if (trajet) depuis += maintenant - tAvant; tAvant = maintenant;
      if (vivante && !trajet && !(tourne && tours & 1) && vivante === devant) { moteur.rendre(Math.max(0, (maintenant - depuis) / 1000), { palette, graine: 0, souris: mire, angle: [0, 0], clic: [clic[0], clic[1], Math.min(99, (maintenant - clic[2]) / 1000)], vers: vif, detail: fin }); lier(0, vif.tex); gl.generateMipmap(gl.TEXTURE_2D); }
      tailler(l, h); gl.bindFramebuffer(gl.FRAMEBUFFER, ecran.fb); gl.viewport(0, 0, l, h); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const m = peindre(t, -1); textes(m, -1); gl.clear(gl.DEPTH_BUFFER_BIT);                                    // d'abord le reflet, puis le sol par-dessus
      gl.bindVertexArray(vide); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); if (survol) { marque[0] = survol.x; marque[1] = survol.z; } marque[2] += ((survol && !trajet ? 1 : 0) - marque[2]) * (calme ? 1 : .2);
      P.sol.utiliser({ ...m.vue, uMarque: marque, uMiroir: 1, ...portes }); if (!musee.parcours) { P.sol.mettre({ uO: [-A, 0, -A], uU: [1, 0, 0], uV: [0, 0, 1], uTaille: [2 * A, 2 * A], uHall: 1, uMur: musee.entree }); carre(); }
      P.sol.mettre({ uHall: 0 }); for (const s of musee.parcours ? m.salles : musee.lieux) { const [x, z] = s.monde(-s.demi, s.v0); if (!paraitre([x, 0, z], [s.r[0], 0, s.r[1]], [s.d[0], 0, s.d[1]], s.demi * 2, s.v1 - s.v0, 1)) continue; P.sol.mettre({ ...decor(s), uFilet: s.filet, uTaille: [s.demi * 2, s.v1 - s.v0], uO: [x, 0, z], uU: [s.r[0], 0, s.r[1]], uV: [s.d[0], 0, s.d[1]], uMur: s.couleur, uNb: s.oeuvres.length, ...s.sol }); carre(); }
      textes(peindre(t, 1), 1);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ecran.fb); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, ecran.fin); gl.blitFramebuffer(0, 0, l, h, 0, 0, l, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, l, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthFunc(gl.LESS); gl.clearColor(0, 0, 0, 0); lier(0, ecran.tex); P.fin.utiliser({ uImg: 0, uFondu: fondu }); plein();
    };
    let dernier = 0;
    const image1 = maintenant => { const dt = Math.min(.05, Math.max(.001, (maintenant - dernier) / 1000)); dernier = maintenant; marcher(dt); observer(maintenant); poserFleches(); rendre(maintenant); };
    // Passe du musée entier à un parcours, et retour ; les images déjà chargées servent aux deux.
    const plans = new Map([['', libre]]), charger = p => {
      const id = p ? p.id : ''; if (musee.id === (id || undefined)) return; if (!plans.has(id)) { const m = batirParcours(p, trouver); m.haltes = jalonner(m); preparer(m); ecrire(m); plans.set(id, m); }
      musee = plans.get(id); haltes = musee.haltes; if (copies) demander(); if (devant) change({ devant: null }); devant = vivante = trajet = virage = survol = cible = lieu = null; guidee = 0; zoom = zoomVise = 1; elan = 0; fondu = 0; pourQui = null; ici = haltes.entree; Object.assign(moi, { x: ici.x, z: ici.z, cap: ici.cap, haut: .02 }); affiner(musee.parcours && musee.lieux[0]);
      if (!p) { moi.z = 7.2; moi.x = 0; moi.cap = 0; } change({ musee, lieu: reperer(musee, moi.x, moi.z).s }); lieu = reperer(musee, moi.x, moi.z).s;
    };
    return {
      get musee() { return musee; }, get haltes() { return haltes; }, charger, moi, image: image1, voir, entrer, poste, tenir(oui) { tenu = oui; if (oui) guidee = 0; },
      ouvrir() { actif = true; vivante = null; chauffee = null; calmeDepuis = performance.now(); fondu = 0; toile.style.cursor = 'grab'; lens = objectif(scene.clientWidth || 1, scene.clientHeight || 1); },
      fermer() { actif = tenu = false; vivante = null; trajet = null; guidee = 0; prise = null; virage = survol = null; zoom = zoomVise = 1; elan = 0; toile.style.cursor = ''; },
      suivante() { guidee = 0; avancer(1); }, precedente() { guidee = 0; avancer(-1); },
      guider(oui) { guidee = oui ? 1 : 0; if (oui && !devant) avancer(1); else calmeDepuis = performance.now() - musee.pause * .75; }, get guidee() { return !!guidee; },
      peindre() { if (devant) animer(devant, 0); }, get devant() { return devant; }, get lieu() { return lieu; }, get actif() { return actif; }, placer(x, z, cap, haut = 0) { Object.assign(moi, { x, z, cap, haut }); trajet = null; const s = reperer(musee, x, z).s; ici = haltes.toutes.filter(h => (h.s || null) === s).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0]; pourQui = null; }, get ici() { return ici; }, get enRoute() { return !!trajet; },
    };
  };
  return { creer, batirParcours, reperer, COTE, A, V0, V1, DEMI };
})();
