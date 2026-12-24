// L'atelier : un mot ou une photo du visiteur, dessinés en caractères lumineux. Tout se passe dans son navigateur, rien n'est envoyé.
window.ATELIER = (() => {
const FS = `
uniform sampler2D uImg; uniform float uPhoto, uAmbiance, uMouv, uForce, uTeinter;
vec4 lire(vec2 p){ vec2 q = p/vec2(576., 632.); return texture(uImg, vec2(q.x, q.y))*step(0., q.x)*step(q.x, 1.)*step(0., q.y)*step(q.y, 1.); }
// The chosen motion warps the image; a click sends a ripple through it.
vec2 bouger(vec2 p){
  float f = uForce;
  if (uMouv < .5) p += f*vec2(5.*sin(p.y*.022 + uT*1.1), 15.*sin(p.x*.015 - uT*1.7) + 4.*sin(p.x*.034 + uT*1.2));
  else if (uMouv < 1.5) { vec2 c = p - vec2(288., 300.); p = c*(1. - f*.075*sin(uT*1.6 - length(c)*.006)) + vec2(288., 300.); }
  else if (uMouv < 2.5) { float a = smoothstep(.15, 1., sin(uT*.62 - p.x*.0055 + .8))*f; vec2 n = vec2(bruit(p*.035 + uT*.3), bruit(p*.035 + 40. - uT*.2)) - .5; p += a*vec2(-70. + 190.*n.x, 34. + 170.*n.y); }
  vec2 d = p - uClic.xy; float r = length(d), o = exp(-pow((r - uClic.z*330.)/38., 2.))*exp(-uClic.z*1.5); p -= d/(r + 1.)*o*30.;
  float e = 1. - smoothstep(0., 2.4, uT - h2(floor(p/7.))*.7); p += e*e*220.*(vec2(h2(floor(p/7.) + 3.), h2(floor(p/7.) + 9.)) - .5);   // the image assembles at the start
  return p;
}
vec3 mot(vec2 p, vec3 fond){
  vec2 sens = vec2(.55 - uSouris.x*1.3 - uAngle.x*.8, .95 - uSouris.y*.6); vec4 t = lire(bouger(p)); float ep = 0.;
  for (float k = 1.; k < 11.; k++) if (ep < .5 && lire(bouger(p - sens*k*1.7)).r > .5) ep = 1. - k/16.;            // the thickness of the letters
  vec3 c = fond*(1. - .45*t.b*(1. - uPhoto)) + mix(uB, uD, .5)*t.b*t.b*.34;
  c = mix(c, mix(uA*.7, uB*.62, ep), step(.01, ep));
  vec2 q = bouger(p), e = vec2(2.5, 0.); vec3 n = normalize(vec3((lire(q - e.xy).g - lire(q + e.xy).g)*2.4, (lire(q - e.yx).g - lire(q + e.yx).g)*2.4, .75));
  float jour = max(dot(n, normalize(vec3(-.4 + uSouris.x, -.75 + uSouris.y*.5, .7))), 0.), br = pow(max(dot(n, normalize(vec3(-.3 + uSouris.x, -.6, 1.2))), 0.), 22.);
  vec3 m = mix(uC, uB, smoothstep(.10, .92, (q.y - 130.)/360. + .16*sin(q.x*.012 + uT*.5)))*(.42 + .72*jour) + uC*br*.45;
  float ray = smoothstep(26., 0., abs(mod(q.x + q.y*.5 - uT*170., 1500.) - 200.)); m += vec3(1.)*ray*.55;                                    // a gleam passes now and then
  return mix(c, m, smoothstep(.35, .65, t.r));
}
vec3 photo(vec2 p){
  p = (p - vec2(288., 316.))*.93 + vec2(288., 316.);                                                          // margin for the motion
  vec2 q = p; for (int i = 0; i < 2; i++) { float h = dot(lire(q).rgb, vec3(.3, .6, .1)); q = p - (h - .4)*(uSouris + uAngle*.6)*30.; }       // relief: bright areas come forward
  q = bouger(q); vec3 c = lire(q).rgb; float l = dot(c, vec3(.3, .6, .1));
  vec3 t = mix(uA*.35, uB, smoothstep(.02, .55, l)); t = mix(t, uC, smoothstep(.45, .95, l)); c = mix(c*(.62 + .24*l), t*.86, uTeinter);
  vec2 e = vec2(2., 0.); float b = length(vec2(dot(lire(q - e.xy).rgb - lire(q + e.xy).rgb, vec3(.33)), dot(lire(q - e.yx).rgb - lire(q + e.yx).rgb, vec3(.33)))); return c + mix(uC, uD, .5)*b*.38;
}
vec3 decor(vec2 p){
  vec3 c = mix(uA*.62, uA*.22, p.y/632.);
  if (uAmbiance < .5) { float n = fbm(p*.006 + vec2(uT*.02, uGraine)); c += mix(uB, uD, n)*pow(n, 3.)*.8; }
  else if (uAmbiance < 1.5) c = mix(uA*.20, uB*.26, smoothstep(250., 640., p.y));
  else if (uAmbiance < 2.5) { float y = p.y/632.; c = mix(uA*.85, uA*.25, y); float x = (p.x - 288.)/(200. + p.y*.6); c += uD*pow(fbm(vec2(x*5. + uT*.05, uT*.09)), 2.)*smoothstep(1., 0., y)*.7; }
  else c = mix(uA*.75, mix(uA, uB, .28)*.6, p.y/632.);
  return c;
}
vec3 par_dessus(vec2 p, vec3 c){
  if (uAmbiance < .5) for (float k = 0.; k < 3.; k++) {                                                      // stars
    float t = 30. + 26.*k; vec2 g = floor((p + uSouris*(6. + 8.*k))/t), q = fract((p + uSouris*(6. + 8.*k))/t) - .5 - .6*(vec2(h2(g + k), h2(g + 9.)) - .5); float n = h2(g + k*7. + uGraine), v = pow(.5 + .5*sin(uT*(1. + n*1.6) + n*90.), 3.);
    float d = length(q)*t; c += mix(uC, uD, h2(g + 4.))*step(.70, n)*v*(exp(-d*d/(2.4 + 3.*k)) + .7*exp(-abs(q.x)*t/(3. + 4.*k))*exp(-abs(q.y)*t*1.3) + .7*exp(-abs(q.y)*t/(3. + 4.*k))*exp(-abs(q.x)*t*1.3));
  }
  else if (uAmbiance < 1.5) {                                                                                 // flames
    float f = 0.; for (float k = 1.; k < 10.; k++) { vec2 q = p + vec2(26.*(fbm(vec2(p.x*.022, p.y*.014 + uT*1.6) + k*.05) - .47)*k*.55, k*11.); vec4 s = lire(bouger(q)); f += (uPhoto > .5 ? smoothstep(.55, .9, dot(s.rgb, vec3(.33)))*.45 : s.r)*(1. - k/10.); }
    f += 2.4*smoothstep(470., 660., p.y + 60.*fbm(vec2(p.x*.02, p.y*.02 + uT*1.4))); f *= .35 + 1.3*fbm(vec2(p.x*.026, p.y*.020 + uT*2.)); f = clamp(f*.34, 0., 1.); float dedans = uPhoto > .5 ? .3 : 1. - .78*lire(bouger(p)).r;
    c += (mix(uB, uC, smoothstep(.25, .9, f))*f*1.35 + uB*f*.3)*dedans;
    for (float k = 0.; k < 2.; k++) { vec2 q = p + vec2(18.*sin(uT + p.y*.02 + k), uT*(60. + 40.*k)); vec2 g = floor(q/44.); float n = h2(g + k*5.); c += uC*step(.72, n)*smoothstep(2.6, .4, length((fract(q/44.) - .5 - .6*(vec2(h2(g + 2.), n) - .5))*44.)); }
  }
  else if (uAmbiance < 2.5) for (float k = 0.; k < 3.; k++) {                                                 // bubbles
    float t = 58. + 26.*k; vec2 q = p + vec2(9.*sin(uT*1.2 + p.y*.03 + k), uT*(26. + 18.*k)); vec2 g = floor(q/t); float n = h2(g + k*3. + uGraine); vec2 e = (fract(q/t) - .5 - .45*(vec2(h2(g + 2.), h2(g + 5.)) - .5))*t; float r = 3. + 9.*n, d = length(e);
    c += uC*step(.55, n)*(smoothstep(1.8, 0., abs(d - r))*.55 + smoothstep(2.4, .5, length(e + r*.38))*.9);
  }
  else for (float k = 0.; k < 4.; k++) {                                                                      // petals
    float t = 62. + 22.*k; vec2 q = p - vec2(24.*sin(uT*.7 + p.y*.008 + k) + uT*(12. + 7.*k) + uSouris.x*30., uT*(34. + 15.*k)); vec2 g = floor(q/t); float n = h2(g + k*11. + uGraine); vec2 e = (fract(q/t) - .5 - .4*(vec2(h2(g + 2.), h2(g + 5.)) - .5))*t;
    e = rot(uT*(.6 + n) + n*30.)*e; e.y /= .35 + .5*abs(sin(uT*1.4 + n*20.)); float r = 5. + 3.2*k, m = smoothstep(1., .8, length(vec2(e.x, e.y*1.25)/r)); c = mix(c, mix(uB, uC, .35 + .65*smoothstep(-r, r, e.x)), m*step(.52, n)*.92);
  }
  return c;
}
vec3 tableau(vec2 p){ return uPhoto > .5 ? photo(p) : mot(p, decor(p)); }
void main(){
  vec2 p = P; vec3 c; float rive = uPhoto > .5 ? 540. : 470.;
  if (uAmbiance > 1.5 && uAmbiance < 2.5 && p.y > rive) {                                                      // in the water, the image is reflected
    float d = p.y - rive; vec2 q = vec2(p.x + (2. + d*.10)*sin(d*.30 - uT*2.2 + 2.*bruit(vec2(p.x*.02, uT*.4))), rive - d*1.5 - 3.*sin(d*.5 + uT)); c = tableau(q)*mix(vec3(1.), uB, .4)*(.72 - .30*d/160.) + uD*.30*exp(-d*.4);
  } else c = tableau(p);
  o = vec4(par_dessus(p, c)*smoothstep(0., .8, uT), 1.);
}`;
const pal = (nom, a, b, c, d) => ({ nom, a, b, c, d });
const L = 576, H = 632;
// État de l'atelier : ce que le visiteur a choisi.
const etat = { type: 'mot', mot: 'Hello', image: null, ambiance: 'etoiles', mouvement: 'vague', force: .6, teinter: false, version: 1 };
const AMBIANCES = { etoiles: 'Stars', flammes: 'Flames', eau: 'Underwater', petales: 'Petals' };
const MOUVEMENTS = { vague: 'Wave', souffle: 'Breathing', vent: 'In the wind', aucun: 'Still' };

// Écrit le mot le plus gros possible, sur une à quatre lignes : R = lettres, V = relief, B = lueur.
function ecrireMot(texte) {
  const mots = texte.trim().split(/\s+/).filter(Boolean), t = document.createElement('canvas'); t.width = L; t.height = H; const x = t.getContext('2d');
  let mieux = null; const essai = (l, s) => {
    x.font = `900 ${s} 100px "Mona Sans", sans-serif`; const w = Math.max(...l.map(m => x.measureText(m).width)), taille = Math.min(100 * 490 / w, 400 / (l.length * .98), 250), aire = taille * taille * w * l.length;
    if (!mieux || taille > mieux.taille * 1.06) mieux = { l, s, taille, aire };
  };
  const decouper = (reste, l) => { if (!reste.length) { for (const s of ['expanded', 'normal', 'condensed']) essai(l, s); return; } if (l.length < 4) for (let k = reste.length; k > 0; k--) decouper(reste.slice(k), [...l, reste.slice(0, k).join(' ')]); };
  decouper(mots.slice(0, 7), []); if (!mieux) return t;
    const pas = mieux.taille * .98, haut = 290 - pas * (mieux.l.length - 1) / 2 + mieux.taille * .35;
  const net = document.createElement('canvas'); net.width = L; net.height = H; const n = net.getContext('2d'); Object.assign(n, { textAlign: 'center', textBaseline: 'alphabetic', font: `900 ${mieux.s} ${mieux.taille}px "Mona Sans", sans-serif`, fillStyle: '#fff' });
  mieux.l.forEach((m, i) => n.fillText(m, L / 2, haut + i * pas));
  x.fillStyle = '#000'; x.fillRect(0, 0, L, H); x.globalCompositeOperation = 'lighter';
  const couche = (flou, ton) => { const c = document.createElement('canvas'); c.width = L; c.height = H; const g = c.getContext('2d'); if (flou) g.filter = `blur(${flou}px)`; g.drawImage(net, 0, 0); g.filter = 'none'; g.globalCompositeOperation = 'source-in'; g.fillStyle = ton; g.fillRect(0, 0, L, H); x.drawImage(c, 0, 0); };
  couche(0, '#f00'); couche(Math.max(2.5, mieux.taille * .035), '#0f0'); couche(26, '#00f'); return t;
}
// Recadre la photo au format du cadre et rattrape son contraste.
function cadrer(img, place = .5) {
  const t = document.createElement('canvas'); t.width = L; t.height = H; const x = t.getContext('2d', { willReadFrequently: true }), w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, k = Math.max(L / w, H / h);
  x.imageSmoothingQuality = 'high'; x.drawImage(img, (L - w * k) * place, (H - h * k) * place, w * k, h * k);
  const d = x.getImageData(0, 0, L, H), p = d.data, hist = new Uint32Array(256); for (let i = 0; i < p.length; i += 16) hist[(p[i] * 77 + p[i + 1] * 151 + p[i + 2] * 28) >> 8]++;
  const n = p.length / 16; let a = 0, b = 255, s = 0; while (a < 100 && (s += hist[a]) < n * .015) a++; s = 0; while (b > 150 && (s += hist[b]) < n * .015) b--;
  for (let i = 0; i < p.length; i++) if (i % 4 < 3) p[i] = 255 * Math.pow(Math.max(0, Math.min(1, (p[i] - a) / (b - a))), 1.05); x.putImageData(d, 0, 0); return t;
}
return {
  id: 'atelier', nom: 'The studio', teinte: '#ffb84d', pastille: 'b', etat, AMBIANCES, MOUVEMENTS, source: FS,
  palettes: {
    or: pal('Gold', [.16,.09,.22], [1,.52,.10], [1,.90,.48], [1,.70,.30]),
    rose: pal('Pink', [.22,.05,.26], [1,.26,.54], [1,.82,.86], [1,.50,.80]),
    glace: pal('Ice', [.03,.12,.34], [.16,.58,1], [.86,.97,1], [.46,.80,1]),
    menthe: pal('Mint', [.01,.18,.20], [.06,.78,.50], [.84,1,.72], [.34,1,.78]),
    lave: pal('Lava', [.20,.02,.05], [.96,.13,.05], [1,.76,.24], [1,.36,.14]),
    violet: pal('Violet', [.09,.05,.28], [.52,.26,1], [.92,.80,1], [.80,.44,1]),
  },
  mot(texte) { etat.type = 'mot'; etat.mot = texte.replace(/\s+/g, ' ').slice(0, 28); etat.version++; },
  photo(img) { etat.type = 'photo'; etat.origine = img; this.placer(.5); },
  placer(place) { etat.image = cadrer(etat.origine, place); etat.version++; },
  preparer(gl, { programme, plein, VS_PLEIN, ENTETE, communs, lier }) {
    const prog = programme(VS_PLEIN, ENTETE + FS), tex = gl.createTexture(); let faite = 0;
    gl.bindTexture(gl.TEXTURE_2D, tex); for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]);
    return (t, o) => {
      lier(0, tex);
      if (faite !== etat.version) { faite = etat.version; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, etat.type === 'photo' ? etat.image : ecrireMot(etat.mot)); }
      gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
      prog.utiliser({ ...communs(t, o, this.palettes[o.palette]), uImg: 0, uPhoto: etat.type === 'photo' ? 1 : 0, uAmbiance: Object.keys(AMBIANCES).indexOf(etat.ambiance), uMouv: Object.keys(MOUVEMENTS).indexOf(etat.mouvement), uForce: etat.force * (etat.type === 'photo' ? .7 : 1.6), uTeinter: etat.teinter ? 1 : 0 }); plein();
    };
  },
};
})();
