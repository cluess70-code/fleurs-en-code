// Les changements de la vraie vie : saisons, météo, heure, âge d'une fleur. Les couleurs choisies restent, ceci s'y ajoute.
// VIVANT.pose(CREATIONS) donne à certaines créations un champ `vie` : { titre, choix: [{ nom, u, air, fond }] }. Le premier choix est l'image d'origine.
//   u    : valeurs envoyées aux dessins de la création (uSaison, uVie, uNu, uGel, couleurs...), ou une fonction (u, t) => valeurs
//   air  : ce qui passe devant : { teinte: [haut, bas], ciel et brume: [r, v, b, force, y0, y1, éclaircie au premier plan], grains: [{ genre, n, tons }] } ; ciel : y0 > y1, le voile est en haut
window.VIVANT = (() => {
  // ---------- Ce que tous les décors savent faire : changer leur sol de saison ----------
  const GLSL = `uniform float uSaison, uVie; uniform vec4 uTerre;   // season: 1 spring, 2 summer, 3 autumn, 4 winter, 0 as drawn; ground: starts, full, ends, strength
vec3 vivre(vec3 c, vec2 p){
  if (uSaison < .5) return c; float k = smoothstep(uTerre.x, uTerre.y, p.y + 10.*(bruit(p*.05) - .5))*step(p.y, uTerre.z)*uTerre.w, l = max(c.r, max(c.g, c.b)), vif = smoothstep(.22, .55, c.r - c.b)*step(.45, l), g = bruit(p*vec2(.10, .20)), z = h2(floor(p/4.));
  if (k < .004) return c; k *= 1. - vif;
  if (uSaison > 3.5) return mix(c, mix(uA*1.1 + vec3(.20,.26,.38), vec3(.84,.90,1.), clamp(l*1.5 + .30*g, 0., 1.))*(.62 + .30*g), k*.92);
  if (uSaison > 2.5) return mix(c, mix(vec3(.30,.13,.05), vec3(.92,.46,.10), clamp(l*1.1 + .5*g*z, 0., 1.))*(.42 + .9*l), k*.80);
  if (uSaison > 1.5) return mix(c, mix(vec3(.05,.17,.06), vec3(.46,.66,.18), clamp(l*1.2 + .3*g, 0., 1.))*(.45 + .9*l), k*.78);
  vec3 v = mix(vec3(.06,.20,.09), vec3(.58,.80,.34), clamp(l*1.2 + .3*g, 0., 1.))*(.45 + .9*l); if (z > .90) v = mix(vec3(1.,.66,.80), vec3(1.,.95,.70), h2(floor(p/4.) + 7.))*(.35 + .7*l); return mix(c, v, k*.80);
}
`;

  // ---------- L'air : neige, pluie, feuilles, pétales, sable ----------
  const VS_AIR = `#version 300 es
precision highp float; precision highp int; uniform float uT, uGenre, uVitesse; uniform vec2 uSouris, uLarge; uniform vec3 uTon1, uTon2; out vec2 q; out vec4 vC;
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
void main(){
  float i = float(gl_InstanceID), z = h1(i + 1.), a = h1(i + 2.), b = h1(i + 3.), W = 640.*uLarge.x, H = 700.*uLarge.y, an = 0., v; vec2 s, p; vec3 ton = mix(uTon1, uTon2, h1(i + 4.)); float al = 1., pente = 0.; q = vec2(gl_VertexID&1, gl_VertexID>>1)*2. - 1.;
  if (uGenre < .5) { v = 26. + 52.*z; s = vec2(1.3 + 3.2*z*z); al = .40 + .5*z; p.x = 18.*sin(uT*(.5 + .5*b) + i) + uT*8. + 50.*uSouris.x*z; }
  else if (uGenre < 1.5) { v = 560. + 420.*z; pente = .10 + .30*uSouris.x; s = vec2(.7 + .4*z, 9. + 15.*z); al = .14 + .26*z; an = atan(pente); }
  else if (uGenre < 3.5) { v = 30. + 34.*z; float k = 5. + 6.*z; an = uT*(.8 + b) + i; s = vec2(k, k*(.30 + .70*abs(sin(uT*1.7 + i)))); al = .95; p.x = 30.*sin(uT*.9 + i) + uT*18. + 80.*uSouris.x*z; }
  else { v = 10.*(a - .4); s = vec2(10. + 26.*z, 1. + 1.4*z); al = .16 + .30*z; p.x = uT*(260. + 320.*z); }
  v *= uVitesse; float y = b*H + uT*v, n = floor(y/H); y = mod(y, H); p = vec2(mod(p.x - pente*y + h1(i*3. + n*(uGenre < 1.5 ? 1. : 0.) + 9.)*W, W) - W*.5 + 288., y - H*.5 + 316.);
  if (uGenre > 1.5 && uGenre < 3.5) al *= smoothstep(0., 40., y)*smoothstep(H, H - 40., y);
  vec2 c = q*s; float C = cos(an), S = sin(an); c = vec2(C*c.x - S*c.y, S*c.x + C*c.y); vC = vec4(ton, al*smoothstep(0., 1.2, uT)); gl_Position = vec4((p.x + c.x)/288. - 1., 1. - (p.y + c.y)/316., 0., 1.);
}`;
  const FS_AIR = `#version 300 es
precision highp float; in vec2 q; in vec4 vC; uniform float uGenre; out vec4 o;
void main(){ float r = length(q), a = uGenre < .5 ? smoothstep(1., .3, r) : uGenre < 1.5 ? .5 + .5*q.y : uGenre < 3.5 ? smoothstep(1., .86, uGenre < 2.5 ? r + .25*abs(q.x)*(1. + q.y) : length(q*vec2(1.25, 1.))) : smoothstep(1., .2, abs(q.x))*smoothstep(1., .3, abs(q.y)); vec3 c = vC.rgb; if (uGenre > 1.5 && uGenre < 2.5) c *= 1. - .35*smoothstep(.16, .0, abs(q.x)); o = vec4(c, a*vC.a); }`;
  const FS_VOILE = b => `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform float uT, uMode; uniform vec3 uTon1, uTon2; uniform vec4 uBande;
${b}
void main(){ vec2 p = vec2(uv.x*576., (1. - uv.y)*632.); if (uMode < .5) { o = vec4(mix(uTon1, uTon2, smoothstep(uBande.x, uBande.y, p.y))*.5, 1.); return; }
  float n = .6*bruit(vec2(p.x*.006 - uT*.05, p.y*.014)) + .4*bruit(vec2(p.x*.015 - uT*.11, p.y*.03 + 4.)); o = vec4(uTon1*(.86 + .28*n), uBande.z*(uBande.x < uBande.y ? smoothstep(uBande.x, uBande.y, p.y)*(1. - uBande.w*smoothstep(uBande.y, uBande.y + 200., p.y)) : 1. - smoothstep(uBande.y, uBande.x, p.y))*(.55 + .75*n)*smoothstep(0., 1.5, uT)); }`;
  const GENRES = { neige: 0, pluie: 1, feuille: 2, petale: 3, sable: 4 }, TONS = { neige: [[.88, .93, 1], [1, 1, 1]], pluie: [[.62, .74, .92], [.86, .93, 1]], feuille: [[.72, .18, .05], [1, .62, .14]], petale: [[1, .62, .78], [1, .88, .92]], sable: [[.92, .66, .38], [1, .82, .56]] };
  const atmosphere = (gl, { programme, plein, vide, VS_PLEIN, BRUIT, alpha }) => {
    let grain = null, voile = null;
    return (air, t, souris, large) => {
      grain ||= programme(VS_AIR, FS_AIR); voile ||= programme(VS_PLEIN, FS_VOILE(BRUIT)); gl.disable(gl.DEPTH_TEST); gl.depthMask(true);
      if (air.teinte) { gl.enable(gl.BLEND); gl.blendFunc(gl.DST_COLOR, gl.SRC_COLOR); voile.utiliser({ uMode: 0, uT: t, uTon1: air.teinte[0], uTon2: air.teinte[1], uBande: [...(air.bord || [260, 460]), 0, 0] }); plein(); }
      alpha(); for (const [r, v, b, f, y0, y1, w = 0] of [air.ciel, air.brume].filter(Boolean)) { voile.utiliser({ uMode: 1, uT: t, uTon1: [r, v, b], uTon2: [r, v, b], uBande: [y0, y1, f, w] }); plein(); }
      for (const g of air.grains || []) { const tons = g.tons || TONS[g.genre]; grain.utiliser({ uT: t, uGenre: GENRES[g.genre], uVitesse: g.vitesse || 1, uSouris: souris || [0, 0], uLarge: large, uTon1: tons[0], uTon2: tons[1] }); gl.bindVertexArray(vide); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, Math.round(g.n * large[0] * large[1])); }
      gl.disable(gl.BLEND);
    };
  };

  // ---------- Le catalogue : qui change, et comment ----------
  const neige = (n = 150, v = 1) => ({ genre: 'neige', n, vitesse: v }), pluie = (n = 240) => ({ genre: 'pluie', n }), feuilles = (n = 26, tons) => ({ genre: 'feuille', n, tons }), petales = (n = 34, tons) => ({ genre: 'petale', n, tons });
  const NOMS = ['', 'Spring', 'Summer', 'Autumn', 'Winter'], AIRS = [null, { grains: [petales()] }, null, { grains: [feuilles()] }, { grains: [neige()], teinte: [[.92, .98, 1.12], [.96, 1, 1.08]] }];
  // Les quatre saisons d'un lieu : terre dit où commence le sol ; origine est la saison déjà dessinée ; plus complète une saison.
  const saisons = (origine, terre, plus = {}) => ({ titre: 'Season', choix: [origine, ...[1, 2, 3, 4].filter(s => s !== origine)].map(s => { const p = plus[s] || {}; return { nom: NOMS[s], ...(s === origine ? {} : { air: AIRS[s] }), ...p, u: { ...(s === origine ? {} : { uSaison: s, uTerre: terre }), ...p.u } }; }) });
  const VERT = { uB: [.16, .44, .10], uC: [.66, .90, .36] }, TENDRE = { uB: [.34, .60, .16], uC: [.86, 1, .56] }, ROUX = { uB: [.80, .22, .04], uC: [1, .70, .20] }, OR = { uB: [.92, .52, .06], uC: [1, .88, .38] }, NU = { uNu: .93, uGel: 1, uCalme: 1 };
  const COUVERT = [.40, .45, .52, .80, 430, 150], SOMBRE = [.24, .28, .36, .86, 430, 130];
  const meteo = (premier, choix) => ({ titre: 'Weather', choix: [{ nom: premier }, ...choix] });
  const PLUIE = { nom: 'Rain', air: { teinte: [[.62, .70, .82], [.72, .78, .86]], brume: [.40, .48, .58, .20, 120, 560], grains: [pluie(260)] } }, BRUME = { nom: 'Mist', air: { teinte: [[.86, .90, .96], [.80, .86, .92]], brume: [.58, .66, .76, .74, 60, 400, .75] } }, BRUMENUIT = { nom: 'Fog', air: { teinte: [[.74, .80, .92], [.72, .78, .90]], brume: [.27, .33, .46, .66, 60, 420, .7] } }, NEIGE = { nom: 'Snow', air: { teinte: [[.90, .98, 1.16], [1, 1.04, 1.12]], brume: [.70, .78, .92, .22, 200, 600], grains: [neige(230)] } };
  const TEMPETE = { nom: 'Storm', air: { teinte: [[.42, .48, .62], [.52, .58, .70]], grains: [pluie(420)] } };
  // Un éclair de temps en temps, sauf si le visiteur vient de cliquer.
  const foudre = (periode, y) => (u, t) => { if (u.uClic[2] < 5) return {}; const n = Math.floor(t / periode), h = x => { const s = Math.sin(x * 127.1) * 43758.5; return s - Math.floor(s); }; return { uClic: [40 + 500 * h(n + 1), y, t % periode + (n ? 0 : 9)] }; };
  // L'âge d'une fleur : uEclos multiplie l'ouverture des pétales.
  const age = (o = {}) => ({ titre: 'Stage of life', choix: [{ nom: 'Full bloom' }, { nom: 'Bud', u: { uEclos: o.bouton ?? .16 } }, { nom: 'Opening', u: { uEclos: o.ouvre ?? .5 } }, { nom: 'Fading', u: u => ({ uEclos: o.fane ?? 1.22, uB: u.uB.map((v, i) => v * .55 + [.16, .09, .03][i]), uC: u.uC.map((v, i) => v * .60 + [.20, .13, .06][i]), uD: u.uD.map((v, i) => v * .7 + [.14, .08, .02][i]) }), air: { teinte: [[.86, .82, .80], [.90, .84, .78]] } }] });
  const JOURNEE = o => ({ titre: 'Time of day', choix: [{ nom: 'Midday, open' }, { nom: 'Morning, waking', u: { uEclos: o.matin }, air: { teinte: [[1.10, .96, .94], [1.06, .94, .92]], brume: [.80, .62, .62, .16, 300, 600] } }, { nom: 'Night, closed', u: { uEclos: o.nuit }, air: { teinte: [[.50, .56, .82], [.56, .60, .82]] } }] });
  const PLUIEJOUR = { nom: 'Rain', air: { teinte: [[.60, .62, .68], [.70, .74, .80]], ciel: COUVERT, brume: [.42, .48, .56, .22, 120, 560], grains: [pluie(280)] } }, ORAGE = { nom: 'Storm', air: { teinte: [[.44, .48, .58], [.54, .60, .70]], ciel: SOMBRE, grains: [pluie(420)] } };
  const VIE = {
    // Garden
    rose: age(), dahlia: age({ bouton: .12, ouvre: .45 }), coquelicot: age({ bouton: .10 }), tulipe: { titre: 'Time of day', choix: [{ nom: 'Morning' }, { nom: 'Warm noon, wide open', u: { uEclos: 2.6 }, air: { teinte: [[1.10, 1.04, .96], [1.08, 1.04, .96]] } }, { nom: 'Night, closed', u: { uEclos: .30 }, air: { teinte: [[.50, .56, .82], [.56, .60, .82]] } }] }, lotus: JOURNEE({ matin: .52, nuit: .18 }),
    tournesol: { titre: 'Following the sun', choix: [{ nom: 'Noon' }, { nom: 'Morning, facing east', u: { uSuivre: -.62 }, air: { teinte: [[1.12, .92, .88], [1.06, .92, .88]] } }, { nom: 'Evening, facing west', u: { uSuivre: .62 }, air: { teinte: [[1.02, .74, .66], [.96, .74, .68]] } }] },
    pissenlit: { titre: 'Stage of life', choix: [{ nom: 'Full clock' }, { nom: 'Half blown', u: { uVie: 1 } }, { nom: 'Last seeds', u: { uVie: 2 } }] },
    // Trees
    cerisier: saisons(1, [580, 592, 700, 1], { 2: { u: { ...VERT, uCalme: 1 } }, 3: { u: ROUX, air: null }, 4: { u: NU } }),
    erable: saisons(3, [380, 510, 508, .8], { 1: { u: { ...TENDRE, uCalme: 1 }, air: null }, 2: { u: { ...VERT, uCalme: 1 } }, 4: { u: NU } }),
    saule: saisons(2, [390, 520, 520, .8], { 1: { u: TENDRE }, 3: { u: OR }, 4: { u: { ...NU, uNu: .97 } } }),
    glycine: saisons(1, [400, 520, 548, .7], { 2: { u: { ...VERT, uCalme: 1 } }, 3: { u: { ...OR, uCalme: 1 } }, 4: { u: { ...NU, uNu: .93 } } }),
    bouleau: saisons(3, [470, 500, 1200, 1], { 1: { u: { ...TENDRE, uCalme: 1 } }, 2: { u: { ...VERT, uCalme: 1 } }, 4: { u: { ...NU, uNu: .92, uB: [.46, .66, .94], uC: [.94, .99, 1], uD: [.74, .84, 1] } } }),
    bonsai: saisons(2, [900, 901, 902, 0], { 1: { u: { uB: [.92, .30, .52], uC: [1, .88, .92] } }, 3: { u: ROUX }, 4: { u: { ...NU, uNu: .55 } } }),
    baobab: { titre: 'Season', choix: [{ nom: 'Rainy season, in leaf' }, { nom: 'Dry season, bare', u: { uNu: .97, uCalme: 1 } }] },
    palmier: meteo('Fair', [{ ...PLUIE, nom: 'Tropical rain' }, { ...TEMPETE, u: { uVent: 3.4 } }]),
    sapin: { titre: 'Moment', choix: [{ nom: 'Christmas Eve' }, { nom: 'Before the lights', u: { uVie: 1 } }, { nom: 'Heavy snow', air: { teinte: [[.86, .92, 1.06], [.96, 1, 1.08]], brume: [.60, .68, .84, .30, 100, 600], grains: [neige(320, 1.5)] } }] },
    millenaire: meteo('Clear', [PLUIE, BRUME]),
    // Water
    koi: { titre: 'Season', choix: [{ nom: 'Summer' }, { nom: 'Spring', air: { grains: [petales(46)] } }, { nom: 'Autumn', air: { grains: [feuilles(26)], teinte: [[1.06, .94, .80], [1.06, .94, .80]] } }, { nom: 'Winter', air: { teinte: [[.76, .92, 1.10], [.76, .92, 1.10]], brume: [.62, .78, .90, .34, -600, -500], grains: [neige(120)] } }] },
    dauphin: meteo('Fair', [{ ...TEMPETE, nom: 'Squall' }]),
    // Landscapes
    montblanc: { titre: 'Season', choix: [{ nom: 'Summer' }, { nom: 'First snow', paysage: { uNeige: 2.4 } }, { nom: 'Deep winter', paysage: { uNeige: 7 }, air: { grains: [neige(170)] } }] },
    fuji: { titre: 'Season', choix: [{ nom: 'Spring' }, { nom: 'Summer, almost bare', paysage: { uNeige: -1.9 } }, { nom: 'Winter', paysage: { uNeige: 2.6 }, air: { grains: [neige(130)] } }] },
    kilimandjaro: meteo('Clear', [PLUIEJOUR, BRUME]),
    mer: meteo('Fair wind', [BRUME, ORAGE]), amazonie: meteo('Clear', [{ ...PLUIEJOUR, nom: 'Downpour' }, { ...BRUME, nom: 'Morning mist' }]),
    sahara: meteo('Clear', [{ nom: 'Sandstorm', paysage: { uTempete: .9, uVoile: .0010 }, air: { teinte: [[1.04, .86, .70], [1.04, .88, .74]], brume: [.80, .56, .34, .46, 0, 420], grains: [{ genre: 'sable', n: 240 }] } }]),
    canyon: meteo('Clear', [ORAGE]), fjord: { titre: 'Season', choix: [{ nom: 'Summer' }, { nom: 'Late spring', paysage: { uNeige: 2 } }, { nom: 'Winter', paysage: { uNeige: 5 }, air: { grains: [neige(170)] } }] },
    halong: meteo('Clear', [BRUME, PLUIEJOUR]), iguazu: meteo('Clear', [PLUIEJOUR]),
    // Animals
    renard: { titre: 'Season and coat', choix: [{ nom: 'Winter, thick coat' }, { nom: 'Spring', u: { uSaison: 1, uPoil: .74, uTapis: [.36, .58, .24] }, air: { grains: [petales(22)] } }, { nom: 'Summer, short coat', u: { uSaison: 2, uPoil: .55, uTapis: [.26, .46, .16] } }, { nom: 'Autumn', u: { uSaison: 3, uPoil: .82, uTapis: [.68, .34, .10] }, air: { grains: [feuilles(24)] } }] },
    savane: meteo('Dry season', [{ ...PLUIEJOUR, nom: 'First rains' }]), elephant: { titre: 'Season', choix: [{ nom: 'Dry season' }, { nom: 'Rainy season', u: { uSaison: 2, uTerre: [455, 480, 1200, 1] }, air: { teinte: [[.78, .82, .90], [.84, .90, .92]], grains: [pluie(180)] } }] }, lion: { titre: 'Season', choix: [{ nom: 'Dry season' }, { nom: 'Rainy season', u: { uSaison: 2, uTerre: [490, 510, 1200, 1] }, air: { teinte: [[.78, .82, .90], [.84, .90, .92]], grains: [pluie(180)] } }] },
    panda: meteo('Clear', [PLUIE, NEIGE]), chouette: saisons(2, [440, 600, 1200, 1]), chat: meteo('Clear night', [NEIGE, BRUMENUIT]),
    // Sky
    montgolfieres: saisons(2, [430, 520, 1200, .9]), aurore: meteo('Clear', [NEIGE]),
    saturne: { titre: 'Seen from Earth in', choix: [{ nom: '2028' }, { nom: '2025, edge-on', u: { uVie: 2 } }, { nom: '2032, wide open', u: { uVie: 1 } }] },
    eclipse: { titre: 'Moment', choix: [{ nom: 'Totality' }, { nom: 'First bite', u: { uVie: 1 } }, { nom: 'Thin crescent', u: { uVie: 2 } }] },
    orage: { titre: 'Moment', choix: [{ nom: 'The storm' }, { nom: 'After the rain', u: { uVie: 1 } }] },
    // Night
    lanternes: saisons(2, [330, 480, 486, .75]), campement: saisons(2, [350, 500, 1200, .95]), train: saisons(2, [440, 560, 548, .75]), chateau: saisons(3, [400, 440, 1200, .9]), granderoue: meteo('Clear night', [PLUIE, NEIGE]),
    phare: meteo('Clear night', [{ ...BRUME, nom: 'Fog', air: { teinte: [[.70, .76, .84], [.72, .78, .86]], brume: [.40, .48, .60, .72, 60, 460] } }, NEIGE, { ...TEMPETE, u: (u, t) => ({ uVie: 1, ...foudre(5, 300)(u, t) }) }]),
    ville: meteo('Rain', [{ nom: 'Clear night', u: { uVie: 1 } }, { ...NEIGE, u: { uVie: 1 } }, { ...BRUME, nom: 'Fog', u: { uVie: 1 }, air: { brume: [.34, .34, .52, .62, 40, 460] } }]),
    metropole: meteo('Clear night', [PLUIE, { nom: 'Snow', u: { uBlanc: 1 }, air: { teinte: [[.96, 1, 1.10], [1, 1, 1.06]] } }, BRUMENUIT]),
  };

  // ---------- Quelques dessins à recoudre, là où un changement demande plus que de l'air ----------
  const FIN = /o = vec4\((c)(?=[*,])(?![\s\S]*o = vec4\(c[*,])/;
  const COUTURES = {
    eclipse: s => s.replace('for (float k = 0.; k < 3.; k++) { float y = h - mont(q.x', `if (uVie > .5) { vec2 S = uVie < 1.5 ? vec2(-1.05, .52) : vec2(-.26, .12); float so = smoothstep(1., .97, length(d/R - S)), lu = smoothstep(1.02, .99, r); vec3 ci = mix(uA*(uVie < 1.5 ? 1.9 : 1.2), uD*(uVie < 1.5 ? 1.05 : .9), pow(smoothstep(-60., 505., q.y), 1.6)); ci += mix(uD, uC, .5)*(uVie < 1.5 ? .60 : .34)*exp(-max(length(d/R - S) - 1., 0.)*(uVie < 1.5 ? 1.5 : 2.6)); c = mix(ci, mix(uC, vec3(1.), .5)*1.25, so); c = mix(c, mix(ci, uA*.6, .35*so + .25), lu); }
    for (float k = 0.; k < 3.; k++) { float y = h - mont(q.x`),
    saturne: s => s.replaceAll('clamp(.27 + .16*uSouris.y + .02*sin(uT*.3), .06, .5)', 'clamp((uVie < .5 ? .27 : uVie < 1.5 ? .455 : .035) + .16*uSouris.y*step(uVie, .5) + .02*sin(uT*.3)*step(uVie, 1.5), .03, .5)'),
    orage: s => s.replace('l1 = lueur(mod(ti, 2.25))*step(1., uT)', 'l1 = lueur(mod(ti, 2.25))*step(1., uT)*step(uVie, .5)').replace('nu += uD*(l1*e1', 'if (uVie > .5) { ma *= .62; nu = mix(nu, mix(uB, uC, .55)*.95, .55*smoothstep(.35, .75, n2)); c = mix(c, mix(uB*1.5, uC*.95, smoothstep(120., h, p.y)), .75); } nu += uD*(l1*e1').replace('float d; float b = 0.;', 'if (uVie > .5) { float R = length((p - vec2(250., 560.))*vec2(1., 1.02)), z = (R - 330.)/54.; if (z > 0. && z < 1.) c += (.5 + .5*cos(6.2832*(vec3(.02,.36,.70) + (1. - z)*.80)))*sin(z*3.1416)*.42*smoothstep(1., 4., uT)*step(p.y, h); } float d; float b = 0.;').replace('float z = .4 + .6*h1(i), v = 520.', 'if (uVie > .5) return; float z = .4 + .6*h1(i), v = 520.'),
    phare: s => s.replace('float ag = 1. + .8*abs(uSouris.x)', 'float ag = 1. + .8*abs(uSouris.x) + 1.5*uVie'),
    ville: s => s.replace('float z = h1(i + 3.), v = 520. + 420.*z, inc', 'if (uVie > .5) return; float z = h1(i + 3.), v = 520. + 420.*z, inc'),
    pissenlit: s => s.replace('if (i.x < 1.5) return; float g = i.z,', 'if (i.x < 1.5) return; float g = i.z; if (uVie > .5 && fract(g*7.77) < (uVie < 1.5 ? .52 : .93)) { env = 1.; return; } float').replace('uniform vec3 uClic; void geste', 'uniform vec3 uClic; uniform float uVie; void geste'),
    sapin: s => s.replace('vec4 feuille(vec2 q, float t, float k){ float r = length(q);', 'uniform float uVie; vec4 feuille(vec2 q, float t, float k){ float r = length(q); if (uVie > .5 && k > 1.5) return vec4(0.);'),
    renard: s => s.replace('void main(){\n  vec2 p = P; float ne', '#define SOLN (uSaison > .5 ? uTapis : uC)\nvoid main(){\n  vec2 p = P; float ne').replace('uC*(.62 - .06*k), smoothstep(.40', 'SOLN*(.62 - .06*k)*(uSaison > .5 ? .55 : 1.), smoothstep(.40').replace('mix(uA*.9, uC, .62), smoothstep(0., .85, d))', 'mix(uA*.9, uC, .62), smoothstep(0., .85, d)); if (uSaison > .5) s = mix(mix(uA, uTapis, .55), uTapis*.95, smoothstep(0., .85, d))*(.70 + .55*h2(floor(p/vec2(3., 5.))))*(.9 + .2*step(.96, h2(floor(p/5.))))').replace('s += uC*.30*exp', 's += SOLN*.30*exp').replace('min(tr, 1.)*.62)', 'min(tr, 1.)*.62*step(uSaison, .5))').replace('s += vec3(1.)*step(.985', 's += vec3(1.)*step(uSaison, .5)*step(.985'),
  };
  const coudre = (creation, s) => { const v = creation.reel; if (!v) return s; if (COUTURES[creation.id]) s = COUTURES[creation.id](s); return v.terre && s.includes('vec3 vivre(') && s.includes('P') && !s.includes('P.y <') ? s.replace(FIN, 'o = vec4(vivre(c, P)') : s; };
  const BASE = { uSaison: 0, uVie: 0, uTerre: [9e3, 9e3, 0, 0], uNu: 0, uGel: 0, uEclos: 1, uSuivre: 0, uVent: 1, uCalme: 0, uPoil: 1, uBlanc: 0, uTapis: [0, 0, 0], uAppat: [0, 0, 0] };
  // tient : ce que le visiteur fait changer en jouant ; son poids va et vient en douceur.
  const valeurs = (u, t, v, tient) => {
    Object.assign(u, BASE, v && (typeof v.u === 'function' ? v.u(u, t) : v.u)); if (!tient) return u;
    const k = tient.poids, m = (a, b) => a + (b - a) * k; for (const n in tient.valeurs) { const b = tient.valeurs[n]; u[n] = n === 'uAppat' ? [b[0], b[1], b[2] * k] : m(u[n], b); } return u;
  };
  const pose = liste => { for (const c of liste) if (VIE[c.id]) { c.reel = VIE[c.id]; c.reel.terre = c.reel.choix.some(x => x.u && x.u.uTerre); } };
  return { GLSL, atmosphere, coudre, valeurs, pose, BASE };
})();
