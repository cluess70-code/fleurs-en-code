// Les tableaux : des œuvres célèbres repeintes coup de pinceau par coup de pinceau, puis séparées en plans dans l'espace.
// Chaque coup de pinceau (js/tableaux/<id>.js) tient en 14 octets : x, y, longueur, largeur, angle, couleur, plan, passe, naissance, hasard.
{
const attente = {}, donnees = {};
window.TABLEAUX = {
  poser(id, texte) { const s = atob(texte), d = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) d[i] = s.charCodeAt(i); donnees[id] = d; for (const f of attente[id] || []) f(d); delete attente[id]; dispatchEvent(new Event('peinture')); },
  demander(id, suite) { if (donnees[id]) { suite(donnees[id]); return; } if (attente[id]) { attente[id].push(suite); return; } attente[id] = [suite]; const s = document.createElement('script'); s.src = `js/tableaux/${id}.js${VERSION}`; document.head.append(s); },
};
const VERSION = (document.currentScript.src.match(/\?.*$/) || [''])[0];

// Le tableau tourne autour de son centre ; les plans avancent vers nous quand il s'ouvre.
const ESPACE = `
uniform float uT, uOuvert; uniform vec2 uTourne, uTaille;
vec4 poser(vec3 p){
  p *= 1. - .17*uOuvert; p.z -= 60.*uOuvert; float c = cos(uTourne.x), s = sin(uTourne.x); p.xz = mat2(c, -s, s, c)*p.xz; c = cos(uTourne.y); s = sin(uTourne.y); p.yz = mat2(c, s, -s, c)*p.yz;
  float f = 1150./(1150. - p.z); return vec4(p.x*f/288., (6. - p.y*f)/316., 0., 1.);
}`;
const VS_COUP = `#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec2 i0; layout(location=1) in vec3 i1; layout(location=2) in vec3 i2; layout(location=3) in vec4 i3;   // place ; longueur, largeur, angle ; couleur ; plan, passe, naissance, hasard
out vec2 q, vB; out vec3 vC; out float vA, vN, vL; flat out float vS; uniform float uOmbre, uStyle, uGraine; uniform vec4 uPlans[8], uVie[8], uBouge[8], uTourb[6]; uniform vec3 uClic;
${ESPACE}
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
void main(){
  int k = int(i3.x + .5); vec4 pl = uPlans[k], vie = uVie[k]; float n = i3.w/255., m = h1(n*97. + i0.x*31. + i0.y*57.), an = i1.z/255.*3.14159, l = i1.x*.5, w = i1.y*.2;
  vec2 c = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1., d = vec2(cos(an), sin(an)), p = (i0/65535. - .5)*uTaille;
  vS = uStyle > 1.5 && i3.y < 1.5 ? 0. : uStyle;                                                                                        // the big strokes underneath stay brushstrokes
  float g = smoothstep(0., 1., (uT - .25 - i3.z/255.*6.6)/.45); vA = 1.;
  if (vS > .5 && vS < 1.5) { l *= 1.5; w *= 1.55; if (i3.y > 3.5) l = 0.; }                                       // big brush
  if (vS > 1.5 && vS < 2.5) { float r = clamp(sqrt(l*w)*.95, 2.4, 11.); l = r; w = r; p += (vec2(m, h1(m*9.)) - .5)*2.5; }   // small dots
  if (vS > 2.5) { l = w = clamp(w*1.5, 3.4, 15.); an = 0.; d = vec2(1., 0.); p = (floor(p/l) + .5)*l; }                 // mosaic
  // The fine strokes are alive: they slide along their own line, fade, then come back.
  float fin = smoothstep(.5, 2.5, i3.y)*smoothstep(7., 9., uT);
  if (vie.x > 0. && vS < 2.5) { float ph = fract(uT*vie.y*(.7 + .6*m) + n); vec2 v = vie.zw; for (int j = 0; j < 6; j++) { vec2 e = p - uTourb[j].xy; if (uTourb[j].z > 0.) v += vec2(-e.y, e.x)/uTourb[j].z*uTourb[j].w*4.*exp(-dot(e, e)/uTourb[j].z/uTourb[j].z); } vec2 sens = d*(dot(d, v) < 0. ? -1. : 1.); p += sens*(ph - .5)*vie.x*fin; vA *= mix(1., smoothstep(0., .22, ph)*smoothstep(1., .78, ph), fin); }
  vec4 bo = uBouge[k]; p += vec2(cos(uT*bo.z + bo.w), sin(uT*bo.z + bo.w + p.x*.012))*bo.xy*smoothstep(6., 10., uT);                          // the swell, the rocking boats
  float r = length(p - uClic.xy), on = uClic.z < 4. ? exp(-pow((r - uClic.z*260.)/46., 2.))*exp(-uClic.z*.8) : 0.; p += normalize(p - uClic.xy + .01)*on*9.;   // the ripple from a click
  p += d*c.x*l*.5*g + vec2(-d.y, d.x)*c.y*w*.5*g;
  vB = abs(p) - uTaille*.5;
  float z = pl.x*uOuvert*250. + pl.y*on*26. + on*10.; if (uOmbre > .5) { p = p*(1. + .02*uOuvert) + vec2(9., 14.)*uOuvert; z = max(0., z - pl.w*uOuvert*250.); vA *= step(i3.y, 1.5); }
  q = c; vN = m; vL = l/max(w, .5); vC = i2/255.*(1. + .10*(m - .5) + .9*on); vA *= step(.01, g); gl_Position = l > 0. ? poser(vec3(p.x, p.y, z)) : vec4(9.);
}`;
const FS_COUP = `#version 300 es
precision highp float; in vec2 q, vB; in vec3 vC; in float vA, vN, vL; flat in float vS; out vec4 o; uniform float uOmbre, uStyle, uForce, uClair, uVif; uniform vec3 uA, uB, uC;
void main(){
  if (max(vB.x, vB.y) > .5) discard;                                                                // the canvas stops at the frame
  float a, poil = 0.;
  if (vS > 2.5) a = step(max(abs(q.x), abs(q.y)), .90); else if (vS > 1.5) a = smoothstep(1., .75, length(q));
  else { float x = abs(q.x), bout = smoothstep(1., 1. - .55/max(vL, 1.), x + .10*sin(q.y*9. + vN*40.)/max(vL, 1.)); poil = sin(q.y*(11. + 7.*vN) + vN*60. + q.x*1.5)*.5 + .5; a = bout*smoothstep(1., .72, abs(q.y)); }
  if (uOmbre > .5) { o = vec4(0., 0., 0., a*vA*.075); return; }
  vec3 c = vC*(vS > .5 ? 1. : .93 + .14*poil + .07*q.y);                                       // the bristles, and the relief of the paint
  float l = dot(c, vec3(.3, .59, .11)); c = max(mix(vec3(l), c, uVif), 0.); c = mix(c*c*(3. - 2.*c), c, .45)*uClair; vec3 t = l < .5 ? mix(uA, uB, l*2.) : mix(uB, uC, l*2. - 1.); o = vec4(mix(c, t, uForce), a*vA);
}`;
// Le cadre doré : un profil de moulure qui fait le tour de la toile.
const VS_CADRE = `#version 300 es
precision highp float; precision highp int; out vec3 vN; out vec2 vP; out float vD;
${ESPACE}
const vec2 M[8] = vec2[8](vec2(-1., 1.), vec2(3., 6.), vec2(7., 6.), vec2(12., 13.), vec2(20., 17.), vec2(25., 13.), vec2(30., 14.), vec2(35., -2.));
void main(){
  int cote = gl_InstanceID/7, s = gl_InstanceID%7; vec2 c = vec2(gl_VertexID&1, gl_VertexID>>1), m = M[s + int(c.y)], t = normalize(M[s + 1] - M[s]); vec2 b = uTaille*.5 + m.x; float e = c.x*2. - 1.;
  vec2 p = cote == 0 ? vec2(e*b.x, -b.y) : cote == 1 ? vec2(b.x, e*b.y) : cote == 2 ? vec2(-e*b.x, b.y) : vec2(-b.x, -e*b.y), n = cote == 0 ? vec2(0., -1.) : cote == 1 ? vec2(1., 0.) : cote == 2 ? vec2(0., 1.) : vec2(-1., 0.);
  vN = vec3(-n*t.y, t.x); vP = p; vD = m.x; gl_Position = poser(vec3(p, m.y));
}`;
const FS_CADRE = `#version 300 es
precision highp float; in vec3 vN; in vec2 vP; in float vD; out vec4 o; uniform float uT; uniform vec2 uTourne, uTaille;
void main(){
  vec3 n = normalize(vN); vec2 b = abs(abs(vP) - uTaille*.5); float le = abs(vP.x) > uTaille.x*.5 - 1. + vD*.0 && abs(vP.y) < uTaille.y*.5 + vD ? vP.y : vP.x;
  float gr = step(12., vD)*step(vD, 20.5)*(.5 + .5*sin(le*.42))*.30 + step(25., vD)*(.5 + .5*sin(le*.9))*.12;               // perles et feuilles
  float jour = max(dot(n, normalize(vec3(-.30 + uTourne.x, -.62, .72))), 0.), ec = pow(max(dot(n, normalize(vec3(-.12 + uTourne.x*1.4, -.42, .9))), 0.), 14.);
  vec3 c = vec3(.86, .57, .20)*(.16 + .80*jour - gr*.5) + vec3(1., .86, .52)*ec*.55; o = vec4(c*smoothstep(0., .9, uT), 1.);
}`;
// La toile nue, avant le premier coup de pinceau.
const VS_TOILE = `#version 300 es
precision highp float; precision highp int; out vec2 vP;
${ESPACE}
void main(){ vP = (vec2(gl_VertexID&1, gl_VertexID>>1) - .5)*uTaille; gl_Position = poser(vec3(vP, 0.)); }`;
const FS_TOILE = `#version 300 es
precision highp float; in vec2 vP; out vec4 o; uniform float uT;
void main(){ o = vec4(vec3(.62, .55, .43)*(.62 + .10*sin(vP.x*1.9)*sin(vP.y*1.9))*smoothstep(0., .9, uT), 1.); }`;
const FS_MUR = `
uniform vec2 uTaille, uTourne; uniform float uOuvert; uniform vec3 uMur;
void main(){
  vec2 p = P - vec2(288., 310.), b = uTaille*.5 + 34.; float spot = exp(-pow(length((p - vec2(0., -40.))/vec2(330., 380.)), 2.)), cone = smoothstep(-330., -120., p.y);
  float g = .93 + .10*fbm(P*.035) + .05*bruit(P*.5); vec3 c = uMur*g*(.20 + 1.75*spot*mix(.8, 1., cone));
  // On a wide screen, the room around the painting: panels, picture rail, skirting board, floor and lamps.
  float ax = abs(p.x), hors = smoothstep(286., 330., ax), bas = 356., t = max(ax - 330., 0.);
  if (ax > 286. || p.y > 330. || p.y < -330.) {
    float x2 = mod(t, 400.) - 200., lampe = t > 0. ? exp(-pow(x2/105., 2.))*smoothstep(-330., -150., p.y)*exp(-max(p.y + 150., 0.)/300.) : 0.;
    vec3 m = uMur*g*(.20 + 1.75*spot*mix(.8, 1., cone) + 1.15*lampe);
    vec2 pan = abs(vec2(x2, p.y + 30.)) - vec2(150., 250.); float dp = max(pan.x, pan.y), mou = smoothstep(9., 7., abs(dp)); m *= 1. + mou*step(28., t)*.9*(sin(dp*.6)*.5 + (p.y < -30. && dp > 0. ? .5 : -.1));
    c = mix(c, m, max(hors, smoothstep(318., 330., abs(p.y))));
    float ci = abs(p.y + 318.); c = mix(c, uMur*(1.1 + .7*sin((p.y + 318.)*.5)) + vec3(.10,.07,.03), smoothstep(9., 7., ci)*hors);
    if (t > 0. && length(vec2(x2, p.y + 176.)*vec2(1., 1.4)) < 60.) { vec2 l = vec2(x2, p.y + 176.); float cor = step(abs(l.x), 13. + (l.y + 14.)*.35)*step(abs(l.y), 14.); c = mix(c, vec3(.86,.60,.26)*(.35 + .65*smoothstep(16., -10., l.x)), cor); c += vec3(1.,.80,.48)*.55*exp(-length(l - vec2(0., 16.))/11.)*(1. - cor); }
    if (p.y > 322.) { c = uMur*(1.5 - .4*step(328., p.y) + .5*step(bas - 5., p.y)*step(p.y, bas - 2.))*(.5 + .9*exp(-pow(p.x/420., 2.))) + .015; }
    if (p.y > bas) { float z = 60./(p.y - bas + 26.), fx = p.x*z/46., fy = z*9.; float ran = floor(fy); fx += ran*.5; float n = h2(vec2(floor(fx), ran)); c = vec3(.26,.15,.08)*(.55 + .5*n + .25*bruit(vec2(fx*3., fy*26.)))*(.22 + .9*exp(-pow(p.x/460., 2.))); c *= .55 + .45*smoothstep(0., .05, abs(fract(fx) - .5)*-1. + .5); c += uMur*.5*exp(-(p.y - bas)/40.); }
  }
  float tn = min(length(uTourne), 1.), fl = max(40.*uOuvert, 90.*tn); vec2 q = abs(p - vec2(10., 20.)) - (b - 14.)*vec2(cos(uTourne.x), 1.); float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.); c *= 1. - (.78 - .35*max(uOuvert, tn))*smoothstep(38. + fl, -6. - .8*fl, d);                       // l'ombre du cadre
  o = vec4(c*smoothstep(0., .9, uT), 1.);
}`;

const TONS = m => ({ originale: { nom: 'Original', a: [0, 0, 0], b: m.ton, c: [1, 1, 1], d: [0, 0, 0] }, nuit: { nom: 'Midnight blue', a: [.01, .02, .12], b: [.14, .34, .86], c: [.92, .97, 1], d: [.80, 0, 0] }, sepia: { nom: 'Sepia', a: [.09, .04, .02], b: [.70, .42, .20], c: [1, .94, .80], d: [.88, 0, 0] }, neon: { nom: 'Neon', a: [.10, .01, .28], b: [1, .16, .52], c: [1, .94, .36], d: [.72, 0, 0] } });
// plans : distance de chaque plan (0 au fond, 1 tout devant) ; vie : [longueur du glissement, vitesse, sens x, sens y]
const tableau = d => CREATIONS.push({
  ...d, envie: 'Watch it being painted', autre: 'Change brushes', palettes: TONS(d), source: VS_COUP.split('\n').slice(4).join('\n') + FS_COUP,
  astuce: 'Click to pull the layers apart, then drag to turn around them.', repos: 1,
  preparer(gl, { programme, plein, vide, alpha, VS_PLEIN, ENTETE, communs }) {
    const pMur = programme(VS_PLEIN, ENTETE + FS_MUR), pCadre = programme(VS_CADRE, FS_CADRE), pToile = programme(VS_TOILE, FS_TOILE), pCoup = programme(VS_COUP, FS_COUP); if (!pMur.utiliser) { TABLEAUX.demander(d.id, () => {}); return; }
    const vao = gl.createVertexArray(), tampon = gl.createBuffer(), debuts = []; let nb = 0;
    TABLEAUX.demander(d.id, o => {
      nb = o.length / 14; for (let i = 0; i < nb; i++) { const k = o[i * 14 + 10]; while (debuts.length <= k) debuts.push(i); }
      gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); gl.bufferData(gl.ARRAY_BUFFER, o, gl.STATIC_DRAW); for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribDivisor(i, 1); } gl.bindVertexArray(null);
    });
    // Les coups d'un plan se suivent dans les données : on dessine le plan i à partir de son premier coup.
    const tracer = (de, n) => { gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); const b = de * 14; gl.vertexAttribPointer(0, 2, gl.UNSIGNED_SHORT, false, 14, b); gl.vertexAttribPointer(1, 3, gl.UNSIGNED_BYTE, false, 14, b + 4); gl.vertexAttribPointer(2, 3, gl.UNSIGNED_BYTE, false, 14, b + 7); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, false, 14, b + 10); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); };
    const plans = d.plans.flatMap((z, i) => [z, i / d.plans.length, 0, z - (d.plans[i - 1] || 0)]), vies = d.plans.flatMap((_, i) => d.vie[i] || [0, 0, 0, 0]), uP = {}; for (let i = 0; i < d.plans.length; i++) { uP[`uPlans[${i}]`] = plans.slice(i * 4, i * 4 + 4); uP[`uVie[${i}]`] = vies.slice(i * 4, i * 4 + 4); uP[`uBouge[${i}]`] = (d.bouge || {})[i] || [0, 0, 0, 0]; } for (let i = 0; i < 6; i++) uP[`uTourb[${i}]`] = (d.tourbillons || [])[i] || [0, 0, 0, 0];
    let ouvert = 0, choisi = null, dernier = 99, avant = 0, garde = 0, tenu = 0;
    return (t, o) => {
      const pal = this.palettes[o.palette], u = communs(t, o, pal), cl = u.uClic, dt = Math.min(.05, Math.max(0, t - avant)); if (t < avant - .5 || t - avant > 1) { choisi = null; ouvert = 0; dernier = 99; } avant = t;
      if (cl[2] < dernier - .001 && cl[2] < .5) choisi = !(choisi ?? (ouvert > .5)); dernier = cl[2];
      // Sans clic, le tableau s'ouvre et se referme tout seul de temps en temps.
      const cycle = (t - 11) % 17, vise = o.tenu ? garde : choisi ?? (t > 11 && cycle < 8.5) ? 1 : 0; garde = vise; tenu += ((o.tenu ? 1 : 0) - tenu) * (1 - Math.exp(-dt * 6)); ouvert += (vise - ouvert) * (1 - Math.exp(-dt * 1.9)); if (o.eclate !== undefined) ouvert = o.eclate;
      const e = ouvert * ouvert * (3 - 2 * ouvert), T = d.taille, seul = 1 - tenu, tourne = [Math.max(-1.12, Math.min(1.12, 1.12 * Math.tanh(u.uAngle[0] * .55) + seul * (u.uSouris[0] * (.10 + .34 * e) + e * .42 * Math.sin(t * .42)))), Math.max(-.68, Math.min(.68, -.68 * Math.tanh(u.uAngle[1] * .9) + seul * (u.uSouris[1] * (.05 + .16 * e) + e * .10)))];
      const c = { uT: t, uOuvert: e, uTourne: tourne, uTaille: T };
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); pMur.utiliser({ ...u, ...c, uMur: d.mur }); plein();
      gl.bindVertexArray(vide); pToile.utiliser(c); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); pCadre.utiliser(c); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 28);
      if (!nb) return; alpha(); const style = o.graine ? 1 + o.graine % 3 : 0;
      pCoup.utiliser({ ...c, ...uP, uStyle: style, uA: pal.a, uB: pal.b, uC: pal.c, uForce: pal.d[0], uClair: d.clair || .95, uVif: d.vif || 1.28, uClic: [cl[0] - 288, cl[1] - 310, cl[2]] });
      debuts.forEach((de, i) => { const n = (debuts[i + 1] ?? nb) - de; if (i && e > .02) { pCoup.mettre({ uOmbre: 1 }); tracer(de, n); } pCoup.mettre({ uOmbre: 0 }); tracer(de, n); });
      gl.bindVertexArray(null);
    };
  },
});
tableau({ id: 'nuit-etoilee', nom: 'The Starry Night', artiste: 'Vincent van Gogh', date: '1889', teinte: '#7fa6ff', pastille: 'b', ton: [.16, .34, .72], mur: [.13, .10, .22], taille: [492, 387], plans: [0, .22, .48, .70, 1],
  vie: { 0: [15, .30, 1, -.1], 1: [8, .22, 0, 0], 2: [5, .10, 1, 0], 4: [6, .16, 0, -1] }, bouge: { 4: [1.6, 0, .7, 0] },
  tourbillons: [[2, -65, 70, 1], [106, 0, 34, 1], [203, -122, 52, -1], [-68, 14, 40, -1], [-190, -175, 30, 1], [60, -155, 30, -1]] });
tableau({ id: 'grande-vague', nom: 'The Great Wave off Kanagawa', artiste: 'Katsushika Hokusai', date: 'c. 1831', teinte: '#8fc3e8', pastille: 'b', ton: [.30, .48, .66], mur: [.09, .14, .22], clair: .84, taille: [492, 330], plans: [0, .14, .36, .62, .84, 1],
  vie: { 0: [5, .08, 1, 0], 2: [6, .22, -1, 0], 3: [7, .26, .6, -1], 4: [7, .24, 1, 0], 5: [8, .24, -1, 0] }, bouge: { 2: [2, 2.4, .8, 0], 3: [3.2, 1.8, .7, 1], 4: [2.6, 3.2, .8, 2.2], 5: [3.4, 3.6, .9, 3.6] } });
tableau({ id: 'perle', nom: 'Girl with a Pearl Earring', artiste: 'Johannes Vermeer', date: 'c. 1665', teinte: '#f0c878', pastille: 'b', ton: [.72, .50, .26], mur: [.10, .17, .17], taille: [463, 548], plans: [0, .24, .46, .60, .70, .82],
  vie: { 3: [4, .07, -1, .4], 4: [5, .09, 0, 1] }, bouge: { 1: [0, 1, .8, 0], 4: [2.2, .8, .7, .6], 5: [1.4, .5, 1.1, 0] } });
tableau({ id: 'cri', nom: 'The Scream', artiste: 'Edvard Munch', date: '1893', teinte: '#ff8a4a', pastille: 'b', ton: [.80, .38, .18], mur: [.16, .09, .09], taille: [441, 547], plans: [0, .26, .52, .70, 1],
  vie: { 0: [16, .28, 1, 0], 1: [10, .22, 1, .4], 2: [6, .12, -.4, -1], 4: [5, .30, 0, 1] }, bouge: { 0: [0, 1.6, .6, 0], 1: [0, 2, .6, 1], 4: [1.8, 1.2, 1.7, 0] } });
tableau({ id: 'joconde', nom: 'Mona Lisa', artiste: 'Leonardo da Vinci', date: 'c. 1503–1519', teinte: '#d8c07a', pastille: 'b', ton: [.62, .52, .26], mur: [.17, .11, .07], vif: 1.02, taille: [366, 548], plans: [0, .22, .54, .63, .86],
  vie: { 0: [7, .08, 1, 0], 1: [6, .07, 1, 0], 2: [3, .05, 0, 1] }, bouge: { 2: [0, .9, .9, 0], 3: [0, 1.1, .9, 0] } });
tableau({ id: 'baiser', nom: 'The Kiss', artiste: 'Gustav Klimt', date: '1907–1908', teinte: '#ffcf4a', pastille: 'b', ton: [.80, .56, .12], mur: [.10, .13, .10], vif: .92, clair: .90, taille: [492, 492], plans: [0, .26, .60, .70, .82],
  vie: { 0: [7, .16, 0, 1], 1: [5, .12, .3, -1], 2: [3, .10, 0, 1] }, bouge: { 1: [1.2, .8, .8, 0], 2: [0, .8, 1, 0], 4: [0, .9, 1, 0] } });
tableau({ id: 'stanczyk', nom: 'Stańczyk', artiste: 'Jan Matejko', date: '1862', teinte: '#ff5a4a', pastille: 'b', ton: [.74, .20, .14], mur: [.18, .08, .08], vif: 1.05, taille: [492, 364], plans: [0, .24, .46, .62, .96, .30],
  vie: { 0: [6, .14, 0, -1], 1: [4, .06, 0, 1], 4: [3, .06, 0, 1] }, bouge: { 4: [0, 1, 1, 0] } });
tableau({ id: 'voyageur', nom: 'Wanderer above the Sea of Fog', artiste: 'Caspar David Friedrich', date: 'c. 1818', teinte: '#bcd0ec', pastille: 'b', ton: [.46, .54, .68], mur: [.10, .12, .18], taille: [429, 548], clair: .88, plans: [0, .24, .42, .76, 1],
  vie: { 0: [10, .07, 1, 0], 1: [20, .15, 1, -.3], 2: [4, .06, 1, 0] }, bouge: { 1: [2, 2, .5, 0], 4: [.9, 0, 1.2, 0] } });
tableau({ id: 'soleil-levant', nom: 'Impression, Sunrise', artiste: 'Claude Monet', date: '1872', teinte: '#ff9a62', pastille: 'b', ton: [.44, .50, .54], mur: [.09, .14, .17], taille: [492, 381], plans: [0, .14, .30, .56, .78, 1],
  vie: { 0: [12, .09, 1, -.1], 2: [6, .08, 1, 0], 3: [12, .20, 1, 0], 4: [5, .5, 1, 0] }, bouge: { 3: [0, 1.6, .8, 0], 4: [1, 1.4, 1, 1], 5: [2.4, 1.8, .8, 2] } });
}
