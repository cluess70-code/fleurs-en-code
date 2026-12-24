// Pièce maîtresse du ciel : le système solaire, avec ses huit planètes, leurs lunes, la ceinture d'astéroïdes et une comète.
{
const { pal } = FLORE, { plus, moins, fois, mele, unite, croix, qx, tour, produit, regard, perspective } = RELIEF, TAU = 6.28319;
// nom, type de surface, distance, rayon, vitesse, départ, inclinaison, rotation propre. Tailles et distances sont resserrées pour tenir dans l'image.
const PLANETES = [
  ['mercure', 0, 108, 12, .20, 7.35, .03, .10], ['venus', 1, 150, 22, .13, 4.45, .05, -.08], ['terre', 2, 206, 27, .105, 2.85, .41, .34], ['mars', 3, 262, 19, .082, .80, .44, .32],
  ['jupiter', 4, 388, 62, .040, 2.36, .05, .26], ['saturne', 5, 492, 46, .028, 1.42, .47, .24], ['uranus', 6, 590, 34, .020, 4.36, 1.71, .20], ['neptune', 7, 676, 33, .016, 5.27, .49, .20],
];
// planète, type, distance, rayon, vitesse, départ
const LUNES = [['terre', 8, 46, 7.4, .42, .5], ['jupiter', 9, 84, 6, .95, 5.2], ['jupiter', 10, 100, 5.4, .66, 2.6], ['jupiter', 8, 118, 7.6, .44, 7.4], ['jupiter', 11, 138, 7, .30, 5.6], ['saturne', 12, 132, 7.4, .30, 3.6], ['neptune', 10, 54, 5.4, -.4, 2]];

const SURFACES = `
uniform sampler2D uTerre; uniform float uType; uniform vec3 uLieu, uOeil, uEtoile; uniform float uRayon; uniform vec4 uTourne;
vec3 tourne(vec4 q, vec3 v){ return v + 2.*cross(q.xyz, cross(q.xyz, v) + q.w*v); }
float crete(vec3 p){ return 1. - abs(bruit(p)*2. - 1.); }
// Des cratères de toutes tailles : un creux, un bord relevé, parfois des rayons clairs.
float crateres(vec3 n, float f){ float h = 0.; vec3 p = n*f, i = floor(p), e = fract(p); for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 c = vec3(float(x), float(y), float(z)); vec3 o = c + vec3(h3(i + c), h3(i + c + 17.), h3(i + c + 31.)) - e; float r = .18 + .34*h3(i + c + 5.), d = length(o)/r; if (d < 1.5) h += (d < 1. ? d*d - .55 : (1.5 - d)*.9)*smoothstep(0., .3, h3(i + c + 9.) - .25); } return h; }
float hauteur(vec3 n){                                                                                  // le relief, pour les planètes qui ont un sol
  if (uType < .5 || (uType > 7.5 && uType < 8.5) || (uType > 10.5 && uType < 11.5)) return .55*crateres(n, 2.6) + .40*crateres(n, 6.) + .22*crateres(n, 14.) + .5*fbm(n*3.);
  if (uType > 2.5 && uType < 3.5) return 1.1*fbm(n*4.) + .3*crateres(n, 7.) - 1.3*smoothstep(.055, .0, abs(n.y + .10 + .05*sin(n.x*5.) + .02*bruit(n*30.)))*smoothstep(-.1, .3, n.x)*smoothstep(.95, .6, n.x) + 1.5*smoothstep(.17, .02, length(n - normalize(vec3(-.55, .32, .77))));
  return 0.;
}
float anneau(float r){                                                                                   // l'épaisseur des anneaux de Saturne, du bord intérieur au bord extérieur
  float d = smoothstep(1.24, 1.30, r)*.22 + smoothstep(1.52, 1.56, r)*.70; d *= 1. - smoothstep(1.94, 1.955, r)*(1. - smoothstep(2.02, 2.035, r))*.94; d *= mix(1., .72, smoothstep(2.02, 2.04, r)); d *= 1. - .9*smoothstep(.008, .003, abs(r - 2.21)); d *= 1. - smoothstep(2.26, 2.275, r);
  return d*(.62 + .55*bruit(vec2(r*42., 1.)))*(.78 + .4*bruit(vec2(r*150., 4.)));
}
vec4 surface(vec3 n, vec3 L, inout vec3 feu, inout float lustre){
  float y = n.y, lo = atan(n.z, n.x), f = fbm(n*5.); vec3 c;
  if (uType < .5) { float g = fbm(n*7.); c = mix(vec3(.34,.29,.26), vec3(.74,.67,.58), g + .25*crateres(n, 6.)); c += .32*smoothstep(.55, .8, crete(n*vec3(9.) + 3.)*bruit(n*3.)); }                                // Mercure
  else if (uType < 1.5) { vec3 q = n; q.xz = rot(1.6*abs(y))*q.xz; float w = fbm(q*vec3(2.2, 6., 2.2) + 1.5*fbm(q*3.)); c = mix(vec3(.72,.46,.18), vec3(1.,.90,.66), smoothstep(.25, .75, w)); c = mix(c, vec3(.96,.72,.36), .4*bruit(q*vec3(4., 22., 4.))); }      // Vénus et ses nuages
  else if (uType < 2.5) {                                                                                // la Terre : les vrais continents
    vec2 m = vec2(atan(n.x, n.z)/6.28318 + .5, .5 - asin(clamp(y, -1., 1.))/3.14159); float t = smoothstep(.38, .60, textureLod(uTerre, m, 0.).r + .22*(fbm(n*22.) - .5)), a = abs(y), s = smoothstep(.10, .30, a)*smoothstep(.62, .40, a), r = fbm(n*9.);
    vec3 so = mix(vec3(.09,.27,.07), vec3(.70,.54,.28), s*smoothstep(.32, .60, r + .1)); so = mix(so, vec3(.20,.30,.12), smoothstep(.55, .75, a)*.7); so *= .7 + .6*fbm(n*26.); vec3 me = mix(vec3(.01,.07,.26), vec3(.03,.24,.46), fbm(n*6.)); c = mix(me, so, t); lustre = (1. - t)*.9;
    c = mix(c, vec3(.94,.97,1.), smoothstep(.86, .93, a + .06*r)); vec3 q = n; q.xz = rot(uT*.02)*q.xz; float nu = smoothstep(.48, .72, fbm(q*vec3(4., 7., 4.) + 1.4*fbm(q*3.5))); c = mix(c, vec3(1.), nu*.88); lustre *= 1. - nu;
    feu = vec3(1.,.66,.26)*step(.55, h3(floor(n*70.)))*smoothstep(.45, .65, fbm(n*8. + 9.))*t*smoothstep(.05, -.25, dot(tourne(uTourne, n), L))*(1. - nu)*1.6;
  }
  else if (uType < 3.5) { float a = fbm(n*2.6 + 3.), g = fbm(n*11.); c = mix(vec3(.80,.38,.16), vec3(.96,.62,.34), g); c = mix(c, vec3(.34,.16,.11), smoothstep(.50, .66, a)*.75); c = mix(c, vec3(1.,.97,.94), smoothstep(.90, .935, y + .03*g) + smoothstep(.93, .955, -y + .03*g)); }      // Mars
  else if (uType < 4.5) {                                                                                // Jupiter : bandes, remous, et la Grande Tache rouge
    vec3 q = n; vec2 ta = vec2(mod(lo + 3.9, 6.28318) - 3.14159, y + .36); float dt = length(ta*vec2(.95, 2.0))/.30, sp = smoothstep(1.7, .6, dt); float w = fbm(vec3(q.x, y*4.5, q.z)*3.4 + vec3(uT*.03, 0., 0.)) - .5, w2 = fbm(vec3(q.x, y*3., q.z)*11. + 2.2*w) - .5; float v = y + .050*w + .022*w2 + .05*sp*sin(atan(ta.y*2., ta.x)*2. + dt*7.);
    float b = .5 + .5*sin(v*26. + 1.2*sin(v*9.)); c = mix(vec3(.62,.34,.19), vec3(.98,.90,.76), smoothstep(.18, .78, b)); c = mix(c, vec3(.80,.52,.30), .55*smoothstep(.55, .95, bruit(vec2(v*32., 2.)))); c = mix(c, vec3(.50,.25,.15), .75*smoothstep(.055, .02, abs(v - .185))); c = mix(c, vec3(.58,.30,.18), .6*smoothstep(.06, .02, abs(v + .17)));
    c = mix(c, vec3(.52,.50,.52), smoothstep(.62, .92, abs(y))*.6); c *= .82 + .55*(w2 + .5)*.7; c = mix(c, vec3(1.,.95,.86), smoothstep(1.35, 1.05, dt)*.8); c = mix(c, mix(vec3(.84,.24,.10), vec3(.96,.50,.28), .5 + .5*sin(dt*16. + atan(ta.y*2., ta.x)*2. - uT*.4)), smoothstep(1.02, .84, dt));
    for (int i = 0; i < 6; i++) { float k = float(i); vec2 p = vec2(mod(lo + k*1.07 + 3.14159, 6.28318) - 3.14159, y + .56 + .012*sin(k*5.)); c = mix(c, vec3(1.,.97,.90), smoothstep(.055, .035, length(p*vec2(.8, 1.6)))*.85); }
  }
  else if (uType < 5.5) { float w = fbm(vec3(n.x, y*4., n.z)*4.) - .5, v = y + .018*w; float b = .5 + .5*sin(v*34. + 2.*sin(v*7.)); c = mix(vec3(.78,.60,.36), vec3(1.,.90,.66), b*.7 + .3*bruit(vec2(v*46., 1.))); c = mix(c, vec3(.62,.62,.52), smoothstep(.72, .95, y)*.6); c *= .92 + .2*w; }       // Saturne
  else if (uType < 6.5) { c = mix(vec3(.42,.80,.86), vec3(.74,.96,.96), .5 + .5*sin(y*7. + 1.)) + .06*bruit(vec2(y*30., 1.)); c = mix(c, vec3(.92,1.,1.), smoothstep(.5, .95, y)*.55); }     // Uranus
  else if (uType < 7.5) { float w = fbm(vec3(n.x, y*4., n.z)*4. + vec3(uT*.02, 0., 0.)) - .5; c = mix(vec3(.05,.17,.62), vec3(.20,.46,.98), .5 + .5*sin(y*15. + 3.*w)); vec2 ta = vec2(mod(lo + 1.2, 6.28318) - 3.14159, y + .34); float d = length(ta*vec2(.8, 2.)); c = mix(c, vec3(.02,.06,.30), smoothstep(.30, .20, d)); c = mix(c, vec3(.92,.97,1.), smoothstep(.62, .78, fbm(vec3(n.x*2., y*16., n.z*2.)*2.2))*.75 + .7*smoothstep(.03, .0, abs(d - .33))*step(ta.y, 0.)); }     // Neptune
  else if (uType < 8.5) { float me = smoothstep(.50, .62, fbm(n*2.1 + 5.)); c = mix(vec3(.78,.76,.72), vec3(.36,.36,.38), me*.8)*(.72 + .5*fbm(n*13.)); }                                    // la Lune, Ganymède
  else if (uType < 9.5) { c = mix(vec3(.96,.86,.30), vec3(.94,.60,.20), fbm(n*4.)); c = mix(c, vec3(.16,.09,.05), smoothstep(.62, .70, bruit(n*7.))); feu = vec3(1.,.32,.05)*smoothstep(.80, .88, bruit(n*7. + .5))*.6; }                  // Io et ses volcans
  else if (uType < 10.5) { c = mix(vec3(.94,.92,.86), vec3(.62,.36,.22), smoothstep(.90, .985, crete(n*4.) ) + .6*smoothstep(.93, .99, crete(n*8. + 3.))); lustre = .4; }                      // Europe et ses fissures
  else if (uType < 11.5) { c = mix(vec3(.24,.22,.20), vec3(.56,.50,.44), fbm(n*8.)); }
  else { c = mix(vec3(.90,.58,.18), vec3(1.,.74,.32), f); }                                               // Titan dans sa brume
  return vec4(c, 1.);
}`;
const VUE_VS = (corps, sorties = '') => `#version 300 es
precision highp float; precision highp int; uniform mat4 uVue; uniform vec3 uOeil; uniform float uT; ${sorties}
void main(){ vec2 a = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; ${corps} }`;

CREATIONS.push({
  id: 'systeme', nom: 'Le système solaire', envie: 'Je veux le système solaire', autre: 'Mélanger les planètes', teinte: '#ffb35c', pastille: 'd', maitresse: true, largeur: 744, hauteur: 816, repos: 5,
  astuce: 'Glisse pour voler autour des planètes, clique pour accélérer le temps.',
  palettes: { soleil: pal('Notre Soleil', [.03,.05,.14], [.34,.24,.46], [.48,.62,.92], [1,.72,.34]), rouge: pal('Naine rouge', [.10,.02,.05], [.46,.14,.22], [.92,.46,.40], [1,.30,.14]), bleue: pal('Étoile bleue', [.01,.05,.16], [.10,.34,.56], [.40,.84,1], [.46,.70,1]), rose: pal('Nébuleuse', [.09,.03,.18], [.72,.24,.56], [.86,.64,1], [1,.66,.56]) },
  source: SURFACES.trim(),
  preparer(gl, outils) {
    const { programme, plein, VS_PLEIN, ENTETE, communs, vide, BRUIT, lier } = outils, TETE = `#version 300 es
precision highp float; precision highp int; uniform float uT; uniform vec3 uA, uB, uC, uD; ${BRUIT}`;
    // Le ciel : la Voie lactée, ses nuages de poussière et des milliers d'étoiles.
    const ciel = programme(VS_PLEIN, ENTETE + `uniform vec3 uDroite, uHaut, uAvant; uniform float uBoost; vec3 etoiles(vec3 d, float f, float seuil){ vec3 p = d*f, i = floor(p), e = fract(p) - .5; float n = h3(i); if (n < seuil) return vec3(0.); vec3 o = (vec3(h3(i + 3.), h3(i + 7.), h3(i + 11.)) - .5)*.55; float l = length(e - o), k = (n - seuil)/(1. - seuil); vec3 t = mix(vec3(1.,.72,.50), vec3(.66,.80,1.), h3(i + 5.)); return t*smoothstep(.20 + .16*k, 0., l)*(.25 + 1.5*k*k*k)*(.75 + .25*sin(uT*(1. + 3.*k) + n*900.)); }
      void main(){ vec2 e = uv*2. - 1.; vec3 d = normalize(uAvant*3.06 + uDroite*e.x*.9114 + uHaut*e.y); vec3 pole = normalize(vec3(.47, -.74, .28)); float b = dot(d, pole), n = fbm(d*4. + 2.), n2 = fbm(d*11. + 1.), po = fbm(d*vec3(9., 13., 9.) + 4.*n), v = exp(-b*b*26.);
      vec3 c = uA*(.28 + .7*n*n); c += mix(uB, vec3(1.,.86,.72), .45*v)*v*(.05 + 1.5*pow(n2, 3.2))*(1. - .92*smoothstep(.42, .66, po)*exp(-b*b*90.)); c += uB*.55*pow(fbm(d*2.6 + 7.), 5.)*3.; c += uC*.35*pow(fbm(d*3.4 + 21.), 5.)*4.;
      c += etoiles(d, 90., .965)*.8 + etoiles(d, 46., .972)*1.2 + etoiles(d, 170., mix(.985, .86, v))*.75; o = vec4(c*smoothstep(0., 1.4, uT), 1.); }`);
    // Le Soleil : des grains de feu qui bouillonnent, des taches, puis la couronne.
    const soleil = programme(VUE_VS('vec3 z = normalize(uOeil), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x); q = a*6.; vec4 c = uVue*vec4((x*a.x + y*a.y)*uR*6., 1.); X = x; Y = y; Z = z; gl_Position = c;', 'uniform float uR; out vec2 q; out vec3 X, Y, Z;'), TETE + `in vec2 q; in vec3 X, Y, Z; out vec4 o; uniform float uEruption; void main(){ float r = length(q), a = atan(q.y, q.x); vec3 c = vec3(0.); float al = 0.;
      if (r < 1.) { vec3 n = X*q.x + Y*q.y + Z*sqrt(1. - r*r); n.xz = rot(uT*.05)*n.xz; float t = uT*.10, g = fbm(n*7. + vec3(0., t, fbm(n*5. - t)*2.)), h = 1. - abs(bruit(n*15. + vec3(t*2., 0., g*2.)) - .5)*2.; float ta = smoothstep(.74, .82, bruit(n*4.3 + 4.))*smoothstep(.75, .3, abs(n.y)); c = mix(uD*vec3(.95,.45,.22), uD*1.25 + vec3(.30,.22,.10), smoothstep(.25, .75, g) + .30*pow(h, 4.)); c = mix(c, uD*vec3(.72,.26,.10), .8*ta); c += vec3(1.,.9,.7)*.5*pow(h, 9.); c *= mix(1.45, .80, pow(r, 3.)); al = smoothstep(1., .97, r); c *= al; }
      float k = max(r - .96, 0.), ry = fbm(vec2(a*3.2 + 2., k*.5 - uT*.05))*.7 + .5*fbm(vec2(a*11., k*.8 - uT*.08)); vec3 co = uD*(1.15*exp(-k*4.4)*(.55 + ry) + .30*exp(-k*1.15)*(.35 + ry*ry*1.6) + .05*exp(-k*.55)); co += vec3(1.,.5,.3)*uD*smoothstep(.10, .0, abs(k - (.10 + .16*bruit(vec2(a*7., uT*.10)) + uEruption*.7*bruit(vec2(a*4., 3.)))))*smoothstep(.55, .75, bruit(vec2(a*5.5, uT*.05 + 3.)))*.7; co += uD*.30*exp(-abs(q.y)*13.)*exp(-abs(q.x)*.62); co *= smoothstep(6., 3.6, r); o = vec4((c + co*(1. - al))*smoothstep(.2, 2., uT), al); }`);
    const corpsVS = VUE_VS('vec3 z = normalize(uOeil - uLieu), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x); W = uLieu + (x*a.x + y*a.y)*uRayon*1.32 + z*uRayon; gl_Position = uVue*vec4(W, 1.);', 'uniform vec3 uLieu; uniform float uRayon; out vec3 W;');
    const planete = programme(corpsVS, TETE + SURFACES + `
uniform mat4 uVue; uniform vec3 uHalo; uniform float uEclaire; uniform vec4 uMasques[4]; in vec3 W; out vec4 o;
void main(){
  vec3 d = normalize(W - uOeil), m = uOeil - uLieu; float b = dot(m, d), h = b*b - dot(m, m) + uRayon*uRayon; vec3 V = -d, so = normalize(-uLieu), L = normalize(so + V*.95);
  if (h < 0.) { float r = sqrt(max(dot(m, m) - b*b, 0.))/uRayon - 1.; vec3 n = normalize(m - d*b); float a = exp(-r*15.)*(.25 + .9*smoothstep(-.3, .8, dot(n, L))); o = vec4(uHalo*a*uEclaire, 0.); gl_FragDepth = .99999; if (a < .01 || dot(uHalo, uHalo) < .001) discard; return; }
  vec3 S = uOeil + d*(-b - sqrt(h)), N = (S - uLieu)/uRayon; vec4 inv = vec4(-uTourne.xyz, uTourne.w); vec3 n = tourne(inv, N), feu = vec3(0.); float lu = 0.; vec4 c = surface(n, L, feu, lu);
  vec3 B = N; float e = .012, h0 = hauteur(n); if (h0 != 0.) { vec3 g = vec3(hauteur(n + vec3(e, 0., 0.)), hauteur(n + vec3(0., e, 0.)), hauteur(n + vec3(0., 0., e))) - h0; B = normalize(N - tourne(uTourne, g/e)*.085); c.rgb *= .84 + .30*clamp(h0, -.6, 1.2); }
  float l = dot(B, L), jour = smoothstep(-.10, .95, l)*1.15; 
  if (uType > 4.5 && uType < 5.5) { vec3 axe = tourne(uTourne, vec3(0., 1., 0.)); float t = -dot(S - uLieu, axe)/dot(so, axe); if (t > 0.) jour *= 1. - .82*anneau(length(S + so*t - uLieu)/uRayon); }     // l'ombre des anneaux
  for (int i = 0; i < 4; i++) { vec4 k = uMasques[i]; if (k.w <= 0.) continue; vec3 v = k.xyz - S; float t = dot(v, so); if (t > 0.) jour *= smoothstep(k.w*.75, k.w*1.15, length(v - so*t)); }     // l'ombre d'une lune qui passe
  vec3 lum = mix(vec3(1.), uEtoile, .42); vec3 col = c.rgb*(jour*lum*1.02 + uA*.35 + .018) + feu; col += lum*lu*pow(max(dot(N, normalize(L + V)), 0.), 40.)*.9; float bord = pow(1. - max(dot(N, V), 0.), 2.6); col += uHalo*bord*(.12 + .95*smoothstep(-.35, .7, dot(N, L)));
  col = mix(col, col*(.42 + .58*max(dot(N, V), 0.)), .5); vec4 p = uVue*vec4(S, 1.); gl_FragDepth = p.z/p.w*.5 + .5; o = vec4(col*uEclaire, 1.);
}`);
    const anneaux = programme(VUE_VS('p = a*uTour.x; W = uLieu + (uX*p.x + uZ*p.y)*uRayon; gl_Position = uVue*vec4(W, 1.);', 'uniform vec3 uLieu, uX, uZ; uniform vec2 uTour; uniform float uRayon; out vec2 p; out vec3 W;'), TETE + SURFACES + `in vec2 p; in vec3 W; out vec4 o; uniform float uEclaire; uniform vec2 uTour;
void main(){ float r = length(p), d; vec3 c; if (uTour.y > .5) { d = .55*smoothstep(.02, .008, abs(r - 1.95)) + .16*smoothstep(.016, .006, abs(r - 1.72)) + .12*smoothstep(.014, .006, abs(r - 1.60)); c = vec3(.72,.86,.90); } else { d = anneau(r); c = mix(vec3(.62,.48,.34), vec3(1.,.90,.72), smoothstep(1.45, 1.8, r)*(.6 + .5*bruit(vec2(r*30., 7.)))); c *= .9 + .25*bruit(vec2(atan(p.y, p.x)*60. + r*20., r*60.)); }
  if (d < .004) discard; vec3 so = normalize(-uLieu), v = uLieu - W; float t = dot(v, so), om = t > 0. ? smoothstep(uRayon*.93, uRayon*1.04, length(v - so*t)) : 1.; vec3 lum = mix(vec3(1.), uEtoile, .42); d = min(d, 1.); o = vec4(c*lum*(.06 + 1.15*om)*d*uEclaire, d*uEclaire); }`);
    // Les orbites : une traînée de lumière qui s'efface derrière chaque planète.
    const orbite = programme(`#version 300 es
precision highp float; precision highp int; uniform mat4 uVue; uniform vec3 uOeil; uniform float uR, uOu, uPas; out float vA, vL; void main(){ float k = float(gl_VertexID>>1)/220., c = float(gl_VertexID&1)*2. - 1., a = uOu + k*6.28319; vec3 u = vec3(cos(a), 0., sin(a)), p = u*uR, t = vec3(-u.z, 0., u.x), n = normalize(cross(t, uOeil - p)); p += n*c*length(uOeil - p)*.00125*uPas; vA = k; vL = c; gl_Position = uVue*vec4(p, 1.); }`, `#version 300 es
precision highp float; in float vA, vL; out vec4 o; uniform vec3 uC; uniform float uForce; void main(){ float a = (.10 + .95*pow(1. - vA, 3.5))*smoothstep(1., .3, abs(vL))*uForce; o = vec4(uC*a, 0.); }`);
    // La ceinture : chaque caillou a sa forme, sa taille et sa rotation.
    const cailloux = programme(`#version 300 es
precision highp float; precision highp int; uniform mat4 uVue; uniform vec3 uOeil; uniform float uT, uTemps; ${BRUIT} out vec2 q; out vec3 X, Y, Z, C; out float vI;
void main(){ float i = float(gl_InstanceID), g = step(1500., i), r = mix(318. + 34.*(h1(i) + h1(i + 3.) - 1.), 790. + 90.*h1(i + 5.), g), a = h1(i + 1.)*6.28319 - uTemps*mix(.062, .012, g)*(1. + .3*(h1(i + 8.) - .5)); C = vec3(cos(a)*r, (h1(i + 2.) - .5)*mix(20., 90., g)*h1(i + 11.), sin(a)*r); float s = mix(.7 + 3.6*pow(h1(i + 4.), 9.) + .5*h1(i + 6.), 1.5, g); Z = normalize(uOeil - C); X = normalize(cross(vec3(0., 1., 0.), Z)); Y = cross(Z, X); vec2 e = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.; q = e*1.4; vI = i; gl_Position = uVue*vec4(C + (X*e.x + Y*e.y)*s*1.4, 1.); }`, TETE + `in vec2 q; in vec3 X, Y, Z, C; in float vI; out vec4 o; uniform vec3 uEtoile; void main(){ float r = length(q), a = vI + uT*.3*(h1(vI + 20.) - .3); vec3 n = normalize(X*q.x + Y*q.y + Z*sqrt(max(1.2 - r*r, .02))); vec3 m = n; m.xz = rot(a)*m.xz; float f = bruit(m*1.9 + vI*3.), t = .62 + .62*f; if (r > t) discard; n = normalize(n + .9*(vec3(bruit(m*4. + vI), bruit(m*4. + vI + 5.), bruit(m*4. + vI + 9.)) - .5)); float l = max(dot(n, normalize(normalize(-C) + Z*.75)), 0.); vec3 c = mix(vec3(.40,.33,.28), vec3(.78,.68,.56), h1(vI + 13.))*(.7 + .6*f); if (vI > 1499.) c = vec3(.60,.74,.90)*.8; o = vec4(c*(l*1.05 + .05)*mix(vec3(1.), uEtoile, .42)*smoothstep(1.5, 3., uT), 1.); }`);
    // La comète : un noyau de glace, une queue de gaz bleue toute droite, une queue de poussière qui se courbe.
    const comete = programme(VUE_VS('vec3 dir = normalize(uLieu), n = normalize(cross(dir, uOeil - uLieu)); float l = (a.x*.5 + .5)*1.06 - .06; q = vec2(l, a.y); gl_Position = uVue*vec4(uLieu + dir*l*uLong + n*a.y*46. , 1.);', 'uniform vec3 uLieu; uniform float uLong; out vec2 q;'), TETE + `in vec2 q; out vec4 o; void main(){ float x = max(q.x, 0.), y = q.y; float g = exp(-pow(y/(.05 + .16*x), 2.))*exp(-x*2.8)*(.55 + .8*fbm(vec2(x*7. - uT*.7, y*9.))), yp = y - .62*x*x*1.1 - .10*x, p = exp(-pow(yp/(.06 + .40*x), 2.))*exp(-x*3.6)*(.7 + .5*bruit(vec2(x*14. - uT*.3, yp*22.))); float n = length(vec2(q.x*7., y)); vec3 c = vec3(.35,.66,1.)*g*1.2 + vec3(1.,.84,.60)*p*.9 + vec3(.80,.95,1.)*(1.4*exp(-n*n*160.) + .35*exp(-n*9.)); o = vec4(c*smoothstep(1., .75, x)*smoothstep(1., .8, abs(y))*smoothstep(2.5, 4., uT), 0.); }`);
    // Une petite sonde, partie en 1977, avec son antenne tournée vers la Terre.
    const sonde = programme(VUE_VS('vec3 z = normalize(uOeil - uLieu), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x); q = a*2.; gl_Position = uVue*vec4(uLieu + (x*a.x + y*a.y)*uTaille, 1.);', 'uniform vec3 uLieu; uniform float uTaille; out vec2 q;'), TETE + `in vec2 q; out vec4 o; float trait(vec2 p, vec2 a, vec2 b){ vec2 d = b - a; return length(p - a - d*clamp(dot(p - a, d)/dot(d, d), 0., 1.)); }
void main(){ vec2 p = rot(.32 + .05*sin(uT*.2))*q; vec4 c = vec4(0.); float m = trait(p, vec2(.1, 0.), vec2(1.85, .55)), n = trait(p, vec2(0., -.1), vec2(-.55, -1.15)), t = trait(p, vec2(0.), vec2(-1.2, .75)); if (min(m, t) < .030) c = vec4(vec3(.62,.62,.66)*(.6 + .6*step(.5, fract(p.x*7.))), 1.); if (n < .055) c = vec4(.42,.40,.40, 1.); if (length((p - vec2(-.62, -1.25))*vec2(1., .55)) < .13) c = vec4(.55,.50,.46, 1.); if (abs(p.x) < .30 && abs(p.y + .18) < .16) c = vec4(mix(vec3(.82,.60,.18), vec3(.40,.28,.10), step(.5, fract(p.x*5.))), 1.); if (length(p - vec2(.17, -.18)) < .11) c = vec4(1.,.80,.30, 1.); float d = length(p*vec2(1., 1.9) - vec2(0., .22)); if (d < .72) c = vec4(vec3(.96,.96,1.)*(1.05 - .55*d), 1.); if (d < .10) c = vec4(.35,.35,.4, 1.); if (c.a < .5) discard; o = vec4(c.rgb*smoothstep(2., 4., uT)*.95, 1.); }`);
    // La carte des continents, un point par degré.
    const octets = atob(CARTE_TERRE), px = new Uint8Array(360 * 180); for (let i = 0; i < px.length; i++) px[i] = octets.charCodeAt(i >> 3) >> (7 - (i & 7)) & 1 ? 255 : 0; const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 360, 180, 0, gl.RED, gl.UNSIGNED_BYTE, px); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const HALOS = { 1: [.95, .74, .40], 2: [.32, .62, 1], 3: [.80, .42, .26], 4: [.62, .48, .36], 5: [.66, .56, .36], 6: [.40, .82, .90], 7: [.22, .42, 1], 12: [.95, .62, .26] }, RIEN = [0, 0, 0];
    const doux = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }; let avance = 0, avant = 0, vol = [0, 0];
    const quad = () => { gl.bindVertexArray(vide); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    return (t, o) => {
      const u = communs(t, o, this.palettes[o.palette]), age = u.uClic[2], hate = age < 7 ? doux(age * 1.6) * (1 - doux((age - 4) / 3)) : 0, dt = t - avant; if (dt < 0) avance = 0; else if (dt < .2) avance += dt * hate * 11; avant = t; const T = t + avance, g = o.graine || 0;
      vol = mele(vol, u.uSouris, t < .1 ? 1 : .05); const lacet = -u.uAngle[0] * 1.1 + .10 * Math.sin(t * .11) - vol[0] * .10, tang = Math.max(-.25, Math.min(1.45, .46 + u.uAngle[1] * .8 - vol[1] * .06)), D = 1290 + 500 * (1 - doux(t / 5)) ** 2, vise = [6, -34, 0], oeil = plus(vise, [Math.sin(lacet) * Math.cos(tang) * D, Math.sin(tang) * D, Math.cos(lacet) * Math.cos(tang) * D]), vue = produit(perspective(3.06, 576 / 632, 20, 4000), regard(oeil, vise));
      const av = unite(moins(vise, oeil)), dr = unite(croix(av, [0, 1, 0])), ha = croix(dr, av); Object.assign(u, { uVue: vue, uOeil: oeil, uEtoile: u.uD, uTerre: 0, uTemps: T });
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); ciel.utiliser({ ...u, uDroite: dr, uHaut: ha, uAvant: av }); plein();
      // Où est chacun, à cet instant.
      const corps = [], ou = {}; PLANETES.forEach(([nom, type, R, r, v, a0, inc, tourn], i) => { const a = a0 + (g ? (g * 1.7 + i * i * 2.3) % TAU : 0) - v * T * .62, l = [Math.cos(a) * R, 0, Math.sin(a) * R], q = qx(tour([.35, 0, 1], -inc), tour([0, 1, 0], tourn * (t + avance * .3) + i)), e = doux((t - .6 - i * .22) * 1.1); ou[nom] = { l, a, r, q, type, R, e }; corps.push({ l, r, q, type, e, nom }); });
      LUNES.forEach(([p, type, d, r, v, a0]) => { const m = ou[p], a = a0 - v * T, l = plus(m.l, [Math.cos(a) * d, Math.sin(a) * d * .10, Math.sin(a) * d]); corps.push({ l, r, q: tour([0, 1, 0], a), type, e: m.e, de: p }); });
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); lier(0, tex);
      gl.depthMask(false); for (const p of Object.values(ou)) { orbite.utiliser({ ...u, uR: p.R, uOu: p.a, uPas: 1, uForce: .62 * p.e }); gl.bindVertexArray(vide); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 442); } gl.depthMask(true);
      const loin = l => Math.hypot(...moins(l, oeil)); corps.push({ soleil: 1, l: [0, 0, 0] }); corps.sort((a, b) => loin(b.l) - loin(a.l));
      for (const c of corps) {
        if (c.soleil) { gl.depthMask(false); soleil.utiliser({ ...u, uR: 60, uEruption: hate }); quad(); gl.depthMask(true); continue; } if (c.e <= .01) continue;
        const lunes = corps.filter(x => x.de && (x.de === c.nom)), masques = []; for (let i = 0; i < 4; i++) masques.push(...(lunes[i] ? [...lunes[i].l, lunes[i].r] : [0, 0, 0, 0]));
        const val = { ...u, uLieu: c.l, uRayon: c.r, uTourne: c.q, uType: c.type, uHalo: HALOS[c.type] || RIEN, uEclaire: c.e }; for (let i = 0; i < 4; i++) val[`uMasques[${i}]`] = masques.slice(i * 4, i * 4 + 4); planete.utiliser(val); quad();
        if (c.type === 5 || c.type === 6) { const axe = (v) => { const [x, y, z, w] = c.q, k = fois(croix([x, y, z], v), 2); return plus(plus(v, fois(k, w)), croix([x, y, z], k)); }; gl.depthMask(false); anneaux.utiliser({ ...val, uX: axe([1, 0, 0]), uZ: axe([0, 0, 1]), uTour: c.type === 5 ? [2.32, 0] : [2.1, 1] }); quad(); gl.depthMask(true); }
      }
      cailloux.utiliser(u); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 2000);
      sonde.utiliser({ ...u, uLieu: [300, 215, -260], uTaille: 27 }); quad();
      const ac = 2.35 + T * .035, lc = [Math.cos(ac) * 260 - 60, 250 + 50 * Math.sin(ac), Math.sin(ac) * 220 - 420]; gl.depthMask(false); comete.utiliser({ ...u, uLieu: lc, uLong: 300 }); quad(); gl.depthMask(true); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    };
  },
});
}
