// Les ambiances : aucun enregistrement, chaque son est fabriqué ici avec des ondes et du bruit. Rien ne joue sans un clic.
window.Son = (() => {
  let ctx = null, sortie, salle, blanc, groupe = null; const hz = n => 440 * 2 ** ((n - 69) / 12), au = (a, b) => a + Math.random() * (b - a), parmi = l => l[Math.floor(Math.random() * l.length)];
  const allumer = () => {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)(); sortie = ctx.createGain(); sortie.gain.value = 1.8; const limite = ctx.createDynamicsCompressor(); limite.threshold.value = -14; limite.ratio.value = 5; sortie.connect(limite).connect(ctx.destination);
      const n = ctx.sampleRate; blanc = ctx.createBuffer(1, n * 4, n); const d = blanc.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      // L'écho d'une grande salle : un bruit qui s'éteint en trois secondes.
      const e = ctx.createBuffer(2, n * 3, n); for (const c of [0, 1]) { const v = e.getChannelData(c); for (let i = 0; i < v.length; i++) v[i] = (Math.random() * 2 - 1) * (1 - i / v.length) ** 3.2; } salle = ctx.createConvolver(); salle.buffer = e; const retour = ctx.createGain(); retour.gain.value = .55; salle.connect(retour).connect(sortie);
    }
    ctx.resume(); return ctx;
  };
  // Un groupe rassemble les sons d'une création, pour les éteindre ensemble en fondu.
  const FORCES = { ara: 2.6, campement: 2.3, artifice: 2, granderoue: 2.6, koi: 1.3, dauphin: 1.4, panda: 1.4 };
  const nouveau = (force = 1) => {
    const g = ctx.createGain(), e = ctx.createGain(), sources = new Set(), minuteurs = new Set(); let vivant = true; g.gain.value = 0; g.connect(sortie); e.connect(g); e.gain.value = 1; const echo = ctx.createGain(); echo.connect(salle);
    g.gain.linearRampToValueAtTime(force, ctx.currentTime + 1.6); echo.gain.value = force;
    return {
      g, echo, jouer(s, debut, fin) { s.start(debut ?? ctx.currentTime); if (fin) s.stop(fin); sources.add(s); s.onended = () => sources.delete(s); return s; },
      souvent(f, min, max, premier) { const tour = () => { if (!vivant) return; if (ctx.state === 'running') f(ctx.currentTime + .03); planifier(au(min, max)); }, planifier = s => { const m = setTimeout(() => { minuteurs.delete(m); tour(); }, s * 1000); minuteurs.add(m); }; planifier(premier ?? au(.3, min + .4)); },
      eteindre() { vivant = false; minuteurs.forEach(clearTimeout); for (const x of [g, echo]) { x.gain.cancelScheduledValues(ctx.currentTime); x.gain.setValueAtTime(x.gain.value, ctx.currentTime); x.gain.linearRampToValueAtTime(0, ctx.currentTime + .9); } setTimeout(() => { sources.forEach(s => { try { s.stop(); } catch {} }); g.disconnect(); echo.disconnect(); }, 1100); },
    };
  };
  const enveloppe = (v, t, monte, tient, tombe, niveau) => { v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(niveau, t + monte); v.gain.setValueAtTime(niveau, t + monte + tient); v.gain.exponentialRampToValueAtTime(.0001, t + monte + tient + tombe); };
  const cote = p => { const s = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (s.pan) s.pan.value = p; return s; };

  // ---------- Les instruments ----------
  const I = {
    // Un bruit filtré qui enfle et retombe : vent, vagues, pluie, ruisseau, fourrure.
    souffle(G, { f = 500, q = .7, type = 'lowpass', v = .1, lent = .1, creux = .5, balaie = .3 }) {
      const s = ctx.createBufferSource(), fi = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = blanc; s.loop = true; fi.type = type; fi.frequency.value = f; fi.Q.value = q; g.gain.value = v * (1 - creux / 2);
      for (const [cible, taille, vit] of [[g.gain, v * creux / 2, lent], [fi.frequency, f * balaie, lent * .7]]) { const o = ctx.createOscillator(), k = ctx.createGain(); o.frequency.value = vit; k.gain.value = taille; o.connect(k).connect(cible); G.jouer(o); }
      s.connect(fi).connect(g).connect(G.g); G.jouer(s, ctx.currentTime);
    },
    nappe(G, { notes, v = .05, type = 'triangle', f = 900 }) {
      const fi = ctx.createBiquadFilter(); fi.type = 'lowpass'; fi.frequency.value = f; fi.connect(G.g); fi.connect(G.echo);
      notes.forEach((n, i) => { for (const d of [-5, 5]) { const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), k = ctx.createGain(); o.type = type; o.frequency.value = hz(n); o.detune.value = d + i; g.gain.value = v / notes.length * .7; l.frequency.value = .05 + .031 * i; k.gain.value = v / notes.length * .3; l.connect(k).connect(g.gain); o.connect(g).connect(fi); G.jouer(o); G.jouer(l); } });
    },
    note(G, { n, v = .1, long = 1.8, t = ctx.currentTime, dur = 'verre', p = au(-.5, .5) }) {
      const pan = cote(p); pan.connect(G.g); pan.connect(G.echo); for (const [m, w] of { verre: [[1, 1], [2.76, .22], [5.4, .08]], bois: [[1, 1], [4, .16]], corde: [[1, 1], [2, .42], [3, .20], [4, .08]], orgue: [[1, .7], [2, .5], [4, .3]] }[dur]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = hz(n) * m; enveloppe(g, t, .008, dur === 'orgue' ? long * .5 : 0, long / Math.sqrt(m), v * w); o.connect(g).connect(pan); G.jouer(o, t, t + long + .2); }
    },
    notes(G, { gamme, min = 1.2, max = 4, ...r }) { G.souvent(t => { const n = parmi(gamme); I.note(G, { n, t, ...r }); if (Math.random() < .35) I.note(G, { n: parmi(gamme), t: t + au(.12, .35), ...r, v: (r.v || .1) * .7 }); }, min, max); },
    // Un son qui glisse : oiseau, baleine, dauphin, hibou, sifflet.
    glisse(G, { de, a, t, long, v, type = 'sine', monte = .02, vibre = 0, p = au(-.8, .8) }) {
      const o = ctx.createOscillator(), g = ctx.createGain(), pan = cote(p); o.type = type; o.frequency.setValueAtTime(de, t); o.frequency.exponentialRampToValueAtTime(a, t + long * .8); if (vibre) { const l = ctx.createOscillator(), k = ctx.createGain(); l.frequency.value = 5.5; k.gain.value = de * vibre; l.connect(k).connect(o.frequency); G.jouer(l, t, t + long + .1); }
      enveloppe(g, t, Math.min(monte, long * .3), long * .4, long * .45, v); o.connect(g).connect(pan); pan.connect(G.g); pan.connect(G.echo); G.jouer(o, t, t + long + .1);
    },
    oiseaux(G, { v = .035, min = 1.5, max = 5, f = 2600 }) { G.souvent(t => { const n = 2 + Math.floor(Math.random() * 5), b = f * au(.8, 1.4), p = au(-.9, .9), m = au(.75, 1.35); for (let i = 0; i < n; i++) I.glisse(G, { de: b * au(.95, 1.05), a: b * m, t: t + i * .13, long: au(.06, .11), v: v * au(.5, 1), p }); }, min, max); },
    grillons(G, { v = .012 }) { for (const [f, p, r] of [[4300, -.7, .62], [4720, .6, .81], [3980, .1, 1.1]]) G.souvent(t => { for (let i = 0; i < 3; i++) I.glisse(G, { de: f, a: f * .99, t: t + i * .055, long: .042, v, p, monte: .008 }); }, r * .8, r * 1.3); },
    crepite(G, { v = .12, min = .03, max = .35 }) { G.souvent(t => { const s = ctx.createBufferSource(), fi = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = blanc; fi.type = 'bandpass'; fi.frequency.value = au(900, 5200); fi.Q.value = 2; enveloppe(g, t, .001, 0, au(.012, .05), v * au(.2, 1)); s.connect(fi).connect(g).connect(G.g); G.jouer(s, t, t + .1); s.loop = true; }, min, max); },
    gouttes(G, { v = .05, min = .15, max = .9 }) { G.souvent(t => { const f = au(700, 1900); I.glisse(G, { de: f, a: f * 1.7, t, long: .05, v: v * au(.3, 1), monte: .004 }); }, min, max); },
    grondement(G, { v = .6, t = ctx.currentTime + .02, f = 140, long = 3.2 }) { const s = ctx.createBufferSource(), fi = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = blanc; s.loop = true; fi.type = 'lowpass'; fi.frequency.setValueAtTime(f * 9, t); fi.frequency.exponentialRampToValueAtTime(f, t + .35); enveloppe(g, t, .012, .1, long, v); s.connect(fi).connect(g); g.connect(G.g); g.connect(G.echo); G.jouer(s, t, t + long + .4); },
    pas(G, { v = .1, rythme = .5, f = 900 }) { G.souvent(t => { for (const [d, w] of [[0, 1], [rythme / 4, .5]]) { const s = ctx.createBufferSource(), fi = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = blanc; fi.type = 'bandpass'; fi.frequency.value = f; fi.Q.value = .8; enveloppe(g, t + d, .01, .02, .11, v * w); s.connect(fi).connect(g).connect(G.g); G.jouer(s, t + d, t + d + .25); } }, rythme, rythme, .2); },
    ronron(G, { v = .16 }) { const s = ctx.createBufferSource(), fi = ctx.createBiquadFilter(), g = ctx.createGain(), o = ctx.createOscillator(), k = ctx.createGain(), l = ctx.createOscillator(), m = ctx.createGain(); s.buffer = blanc; s.loop = true; fi.type = 'lowpass'; fi.frequency.value = 210; g.gain.value = v; o.type = 'sawtooth'; o.frequency.value = 24; k.gain.value = v; l.frequency.value = .42; m.gain.value = v * .55; o.connect(k).connect(g.gain); l.connect(m).connect(g.gain); s.connect(fi).connect(g).connect(G.g); for (const x of [s, o, l]) G.jouer(x); },
    // Une petite valse de manège, composée au hasard sur trois accords.
    valse(G, { v = .035 }) { const A = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]]; let m = 0; G.souvent(t => { const a = A[m++ % 4], b = .36; I.note(G, { n: a[0] - 12, t, v, long: .3, dur: 'orgue', p: -.2 }); for (const d of [1, 2]) for (const n of a.slice(1)) I.note(G, { n, t: t + d * b, v: v * .5, long: .16, dur: 'orgue', p: .2 }); for (let i = 0; i < 6; i++) if (Math.random() < .62) I.note(G, { n: parmi(a) + 12 + parmi([0, 0, 2]), t: t + i * b / 2, v: v * .8, long: .2, dur: 'orgue', p: 0 }); }, 1.08, 1.08, .2); },
  };
  const D = [62, 65, 67, 69, 72, 74, 77], M = [60, 62, 64, 67, 69, 72, 74, 76], J = [62, 63, 67, 69, 70, 74, 75], L = [60, 64, 66, 67, 71, 72, 76];
  const vent = (v = .1, f = 520) => ['souffle', { f, v, lent: .09, creux: .8, balaie: .45 }], pluie = (v = .05) => ['souffle', { type: 'highpass', f: 2600, v, lent: .13, creux: .25, balaie: .1 }], mer = (v = .16) => ['souffle', { f: 620, v, lent: .105, creux: .92, balaie: .55 }], fond = (v = .16) => ['souffle', { f: 190, v, lent: .07, creux: .5, balaie: .3 }];
  const nappe = (notes, v = .10, f = 900, type) => ['nappe', { notes, v, f, type }], notes = (gamme, v = .06, dur = 'verre', min = 1.2, max = 4, long = 2.2) => ['notes', { gamme, v, dur, min, max, long }];
  const appel = (de, a, long, v, min, max, plus = {}) => ['souvent', { min, max, f: (G, t) => I.glisse(G, { de: de * au(.92, 1.08), a: a * au(.92, 1.08), t, long: long * au(.85, 1.2), v, ...plus }) }];
  const hibou = v => ['souvent', { min: 5, max: 11, f: (G, t) => { const p = au(-.8, .8); for (const [d, l] of [[0, .22], [.42, .18], [.66, .5]]) I.glisse(G, { de: 360, a: 330, t: t + d, long: l, v, monte: .05, p }); } }];
  const JARDIN = [vent(.05, 700), ['oiseaux', {}], nappe([50, 57, 62, 66], .07), notes([62, 64, 66, 69, 71, 74, 78], .045)], ARBRES = [vent(.12, 640), ['oiseaux', { v: .028, min: 2, max: 6 }], nappe([48, 55, 60], .06), notes(M, .04, 'bois', 1.6, 5, .8)];
  const EAU = [fond(.2), ['gouttes', { v: .03, min: .3, max: 1.4 }], nappe([45, 52, 57, 60], .12, 600), notes(D, .045, 'verre', 2, 5, 3)], SAVANE = [vent(.06, 480), ['grillons', { v: .007 }], nappe([45, 52, 57], .07, 700), notes([57, 60, 62, 64, 67, 69], .06, 'bois', .8, 2.6, .7)], ESPACE = [nappe([33, 45, 52, 59], .20, 520, 'sawtooth'), ['souffle', { f: 260, v: .07, lent: .04, creux: .7 }], notes(L.map(n => n + 12), .03, 'verre', 2, 6, 4)], NUIT = [['grillons', {}], vent(.05, 420), nappe([45, 52, 57, 60], .08, 700), notes(D, .045, 'verre', 1.8, 5, 3)];
  const SALLES = { jardin: JARDIN, arbres: ARBRES, eau: EAU, animaux: SAVANE, ciel: ESPACE, nuit: NUIT, tableaux: [fond(.08), nappe([48, 55, 60, 64], .08), notes(M, .05, 'corde', 1.2, 3.8, 2.6)] };
  const PROPRES = {
    'nuit-etoilee': [vent(.16, 420), ['grillons', { v: .006 }], nappe([45, 52, 57, 60, 64], .09), notes(D.map(n => n + 12), .035, 'verre', .8, 3, 3.4)], 'grande-vague': [mer(.30), vent(.10, 480), notes(J, .07, 'corde', 1, 3.4, 2.2)], cri: [fond(.22), vent(.12, 300), nappe([38, 44, 50, 53], .12, 520, 'sawtooth')], 'soleil-levant': [mer(.10), ['gouttes', { v: .02 }], nappe([50, 57, 62, 66], .08), notes(D, .04, 'verre', 1.6, 4.5, 3)], voyageur: [vent(.24, 360), nappe([41, 48, 53, 57], .11, 700)],
    lotus: [['gouttes', { v: .03 }], nappe([50, 57, 62], .08), notes([62, 63, 67, 69, 74, 75], .07, 'corde', .7, 2.6, 2.4)], cerisier: [vent(.05, 700), nappe([50, 57], .05), notes(J, .08, 'corde', .5, 2.2, 2.2), ['oiseaux', { v: .015, min: 4, max: 9 }]], koi: [['souffle', { type: 'bandpass', f: 900, v: .07, lent: .3, creux: .5, balaie: .4 }], ['gouttes', { v: .045 }], notes(J, .07, 'corde', .8, 2.8, 2.2)], bonsai: [vent(.05), notes(J, .08, 'corde', .7, 2.8, 2.4), notes([74, 79], .05, 'bois', 5, 9, .5)],
    pissenlit: [vent(.12, 760), notes([74, 76, 78, 81, 83, 86], .035, 'verre', .5, 2, 2.6), nappe([50, 57, 62, 66], .06)], palmier: [mer(.16), vent(.05), notes(M, .06, 'corde', 1, 3, 1.4)], sapin: [vent(.14, 420), notes(M.map(n => n + 12), .04, 'verre', .6, 2.4, 2.6), nappe([48, 55, 60, 64], .06)], baobab: SAVANE,
    baleine: [fond(.2), nappe([38, 45, 50], .12, 420), ['souvent', { min: 3.5, max: 7, f: (G, t) => { const b = au(110, 260); I.glisse(G, { de: b, a: b * parmi([.6, 1.5, 1.9]), t, long: au(1.6, 3), v: .16, monte: .5, vibre: .015 }); } }]], dauphin: [mer(.14), ['souvent', { min: 1.4, max: 4, f: (G, t) => { const b = au(2400, 4200); I.glisse(G, { de: b, a: b * parmi([1.7, .6]), t, long: au(.18, .4), v: .022, vibre: .03 }); for (let i = 0; i < 9; i++) I.glisse(G, { de: 5200, a: 4800, t: t + .5 + i * .035, long: .012, v: .012, monte: .002 }); } }], notes(M, .04, 'verre', 1.4, 4, 2.4)], vague: [mer(.30), ['souffle', { type: 'highpass', f: 1900, v: .05, lent: .105, creux: .95 }], notes(J.map(n => n - 12), .07, 'corde', 1, 3.4, 2.6)],
    dragon: [fond(.24), nappe([38, 45, 50, 51], .12, 600, 'sawtooth'), notes(J.map(n => n - 12), .08, 'corde', .8, 2.6, 2.4), ['crepite', { v: .06 }]], renard: [vent(.15, 400), notes(M.map(n => n + 12), .035, 'verre', 1, 3.4, 3), nappe([45, 52, 60], .06)], lion: [...SAVANE, ['souvent', { min: 8, max: 15, f: (G, t) => I.grondement(G, { t, v: .22, f: 120, long: 1.8 }) }]], chat: [['ronron', {}], ['grillons', { v: .005 }], nappe([48, 55, 59, 64], .06), notes([60, 64, 67, 71, 74], .045, 'corde', 1.4, 4, 2)], chouette: [...NUIT, hibou(.09)], ara: [['oiseaux', { v: .05, min: .7, max: 2.4, f: 1900 }], ['gouttes', { v: .02 }], ['grillons', { v: .008 }], notes(M, .05, 'bois', .7, 2, .6)], panda: [vent(.07, 620), ['oiseaux', { v: .018, min: 3, max: 7 }], notes(M, .08, 'corde', .7, 2.6, 2)], paon: [['oiseaux', { v: .02, min: 3, max: 7 }], nappe([50, 57, 62], .07), notes(J, .08, 'corde', .5, 1.8, 1.8)],
    montgolfieres: [vent(.10, 600), ['oiseaux', { v: .012, min: 4, max: 9 }], nappe([48, 55, 60, 64, 67], .09), notes(M, .045, 'verre', 1, 3, 2.6), ['souvent', { min: 6, max: 11, f: (G, t) => I.grondement(G, { t, v: .12, f: 420, long: 1.2 }) }]], fusee: [['souffle', { f: 240, v: .42, lent: 3.1, creux: .25, balaie: .2 }], nappe([33, 40, 45], .12, 500, 'sawtooth')], orage: [pluie(.075), ['souffle', { f: 420, v: .07, lent: .1, creux: .7 }], ['souvent', { min: 5, max: 11, f: (G, t) => I.grondement(G, { t, v: .34, f: 90, long: 3.6 }) }]], aurore: [vent(.08, 380), nappe([45, 52, 59, 64, 66], .15, 800), notes(L.map(n => n + 12), .035, 'verre', 1.2, 4, 3.6)],
    ville: [pluie(.055), fond(.14), nappe([45, 52, 55, 59, 62], .10, 700), notes([57, 60, 62, 64, 67, 69, 71], .05, 'corde', 1, 3.2, 2.4)], phare: [mer(.24), vent(.10, 400), ['souvent', { min: 9, max: 14, f: (G, t) => I.glisse(G, { de: 98, a: 96, t, long: 2.4, v: .10, type: 'triangle', monte: .3 }) }]], campement: [['crepite', { v: .20 }], ['souffle', { f: 330, v: .07, lent: .5, creux: .5 }], ['grillons', {}], hibou(.05), notes([57, 60, 62, 64, 67], .05, 'corde', 1.4, 4, 2)],
    artifice: [vent(.03), ['souvent', { min: 1.2, max: 3.4, f: (G, t) => { I.glisse(G, { de: 500, a: 1500, t, long: .7, v: .012 }); I.grondement(G, { t: t + .75, v: .28, f: 110, long: 1.5 }); } }], ['crepite', { v: .05 }]], granderoue: [['valse', {}], ['souffle', { type: 'bandpass', f: 700, v: .035, lent: .2 }]], chateau: [vent(.16, 360), nappe([38, 44, 50, 53], .12, 480, 'sawtooth'), hibou(.07), notes([62, 63, 68, 69, 74], .05, 'verre', 1.6, 5, 3.4)], train: [['pas', { v: .24, rythme: .52, f: 780 }], ['souffle', { f: 260, v: .16, lent: .2 }], ['grillons', { v: .006 }], nappe([45, 52, 57, 60], .06)],
  };
  // Le son d'un clic, selon la création.
  const boum = o => G => I.grondement(G, o), CLICS = { orage: boum({ v: .8, f: 100, long: 3.8 }), phare: boum({ v: .6, f: 100, long: 3.4 }), artifice: boum({ v: .55, f: 120, long: 1.8 }), granderoue: boum({ v: .4, f: 130, long: 1.6 }), fusee: boum({ v: .55, f: 300, long: 2.2 }), dragon: boum({ v: .5, f: 520, long: 1.6 }), campement: boum({ v: .25, f: 700, long: 1 }), montgolfieres: boum({ v: .3, f: 520, long: 1.6 }), pissenlit: boum({ v: .22, f: 900, long: 1.8 }), lion: boum({ v: .4, f: 150, long: 1.7 }),
    train: G => { for (const [d, l] of [[0, .35], [.5, .9]]) for (const n of [70, 74, 77]) I.glisse(G, { de: hz(n), a: hz(n) * .985, t: ctx.currentTime + d, long: l, v: .05, type: 'triangle', monte: .05, p: 0 }); }, elephant: G => { for (const k of [1, 1.5, 2.02]) I.glisse(G, { de: 310 * k, a: 460 * k, t: ctx.currentTime, long: 1, v: .05 / k, type: 'sawtooth', monte: .08, vibre: .03, p: 0 }); } };

  // ---------- La musique du visiteur : graves, médiums, aigus et temps forts ----------
  const lecteur = new Audio(); lecteur.loop = true; let prise = null, analyse, raies, haut = [.2, .2, .2], bande = [0, 0, 0], moyenne = 0, dernier = 0, adresse = '';
  const musique = {
    async jouer(fichier) { allumer(); if (!prise) { prise = ctx.createMediaElementSource(lecteur); analyse = ctx.createAnalyser(); analyse.fftSize = 2048; analyse.smoothingTimeConstant = .55; prise.connect(analyse).connect(ctx.destination); raies = new Uint8Array(analyse.frequencyBinCount); } URL.revokeObjectURL(adresse); lecteur.src = adresse = URL.createObjectURL(fichier); haut = [.2, .2, .2]; await lecteur.play(); },
    arreter() { lecteur.pause(); bande = [0, 0, 0]; },
    // Renvoie trois niveaux de 0 à 1, et vrai sur un temps fort.
    lire() {
      if (!analyse || lecteur.paused) return null; analyse.getByteFrequencyData(raies); const r = ctx.sampleRate / analyse.fftSize; let fort = false;
      [[30, 150], [300, 2200], [3500, 11000]].forEach(([a, b], i) => { let s = 0, n = 0; for (let k = Math.max(1, Math.round(a / r)); k <= b / r; k++) { s += raies[k]; n++; } const v = s / n / 255; haut[i] = Math.max(.12, haut[i] * .9985, v); const x = Math.min(1, Math.max(0, v / haut[i] - .35) / .65) ** 1.6; bande[i] += (x - bande[i]) * (x > bande[i] ? .55 : .14); if (!i) { const t = performance.now(); if (v > moyenne * 1.12 + .02 && x > .55 && t - dernier > 260) { dernier = t; fort = true; } moyenne += (v - moyenne) * .06; } });
      return { bande, fort };
    },
  };
  document.addEventListener('visibilitychange', () => { if (ctx && groupe) document.hidden ? ctx.suspend() : ctx.resume(); });
  return {
    musique, allumer,
    scene(id, salleId) { allumer(); if (groupe) groupe.eteindre(); const G = groupe = nouveau(FORCES[id]); G.id = id; for (const [nom, o] of PROPRES[id] || SALLES[salleId] || JARDIN) nom === 'souvent' ? G.souvent(t => o.f(G, t), o.min, o.max, au(.8, 2)) : I[nom](G, o); return G; },
    clic(id) { if (!groupe) return; if (CLICS[id]) CLICS[id](groupe); else for (const i of [0, 1, 2]) I.note(groupe, { n: 74 + [0, 5, 10][i] + parmi([0, 2]), t: ctx.currentTime + i * .07, v: .07, long: 2 }); },
    taire() { if (groupe) groupe.eteindre(); groupe = null; }, get actif() { return !!groupe; }, get contexte() { return ctx; }, get sortie() { return sortie; }, PROPRES, SALLES,
  };
})();
