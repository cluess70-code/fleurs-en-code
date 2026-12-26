// La platine : joue une musique écrite en code. Aucun enregistrement, chaque son est fabriqué ici, au moment où sa ligne le demande.
// Une ligne ressemble à   bass("a1 d2 f1 e1").rhythm("x..x ..o.").lowpass(380).duck(.6)
//   un motif de frappes  : x frappe, X frappe forte, o une octave au-dessus, _ tient la note, . se tait
//                          (avec arp, un chiffre choisit la note de l'accord)
//   une suite de notes   : avec rhythm, une note (ou un accord) par mesure ; sans rhythm, les notes de la mesure, et | sépare les mesures
window.Platine = (() => {
  'use strict';
  const hz = n => 440 * 2 ** ((n - 69) / 12), borne = (x, a, b) => Math.max(a, Math.min(b, x));

  // ---------- Lire les notes et les accords ----------
  const LETTRES = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, hauteur = s => LETTRES[s[0].toLowerCase()] + (s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0);
  const lireNote = s => { const m = /^([a-g][#b]?)(\d)$/.exec(s); return m ? hauteur(m[1]) + 12 * (+m[2] + 1) : null; };
  const QUALITES = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], maj9: [4, 7, 11, 14], m9: [3, 7, 10, 14], add9: [0, 4, 7, 14], 6: [0, 4, 7, 9], sus2: [0, 2, 7], sus4: [0, 5, 7], 5: [0, 7], 9: [4, 7, 10, 14], m6: [0, 3, 7, 9], '7b9': [4, 7, 10, 13], m7b5: [0, 3, 6, 10], dim: [0, 3, 6], aug: [0, 4, 8] };
  // Chaque note de l'accord se range près de la même hauteur : d'un accord à l'autre, les doigts bougent à peine.
  const lireAccord = (s, centre) => { const m = /^([A-G][#b]?)(maj7|maj9|m7b5|dim|aug|m7|m9|m6|add9|sus2|sus4|m|7b9|7|9|6|5)?$/.exec(s); if (!m) return null; const r = hauteur(m[1]); return QUALITES[m[2] || ''].map(i => { const c = (r + i) % 12; return c + 12 * Math.ceil((centre - 6 - c) / 12); }).sort((a, b) => a - b); };
  const FRAPPES = new Set(['kick', 'clap', 'snare', 'hat', 'open', 'shaker', 'rim', 'conga', 'ride', 'rumble', 'tom', 'thud', 'snap', 'crackle', 'brush', 'tabla', 'darbuka', 'djembe', 'frame', 'bells', 'taiko', 'wood', 'agogo', ...LUTHERIE.FRAPPES]);
  // Les instruments du monde viennent de js/orchestre.js. Une peau a deux sons : x frappe l'un, o frappe l'autre.
  const MONDE = { strat: 'strat', guitar: 'guitare', koto: 'koto', guzheng: 'guzheng', oud: 'oud', sitar: 'sitar', bouzouki: 'balalaika', harpsichord: 'clavecin', upright: 'basse', accordion: 'accordeon', flute: 'flute', ney: 'ney', erhu: 'erhu', clarinet: 'clarinette', violin: 'violon', cello: 'violoncelle', choir: 'choeur', whistle: 'scie', celesta: 'celesta', musicbox: 'boite', marimba: 'marimba', kalimba: 'kalimba',
    shamisen: 'shamisen', danbau: 'danbau', lute: 'luth', harp: 'harpe', ukulele: 'ukulele', banjo: 'banjo', steel: 'steel', glass: 'verre', churchbell: 'cloche', gong: 'gong', sax: 'saxo', trumpet: 'trompette', recorder: 'bec', shakuhachi: 'shakuhachi', dizi: 'dizi', horn: 'cor', harmonica: 'harmonica', pipeorgan: 'orgue', ...LUTHERIE.MONDE };
  const PEAUX = { brush: ['balai', 'balailong'], tabla: ['ton', 'ge'], darbuka: ['ta', 'petittaiko'], djembe: ['djembe', 'ton'], frame: ['cadre', 'claque'], bells: ['grelot', 'grelot'], taiko: ['taiko', 'petittaiko'], wood: ['bois', 'bambou'], agogo: ['sonnaille', 'sonnaille'] };
  const ACCENTS = new Set(['hat', 'shaker', 'ride', ...LUTHERIE.CYMBALES]), CREUSENT = new Set(['kick', ...LUTHERIE.MACHINES]);   // ce qui marque le temps, et les grosses caisses qui font respirer les autres lignes
  const GRATTE = new Set(['guitar', 'strat', 'harpsichord', 'guzheng', 'koto', 'lute', 'harp', 'ukulele', ...LUTHERIE.GRATTE]), CENTRES = { ...LUTHERIE.CENTRES, chord: 64, guitar: 60, strat: 66, harpsichord: 70, guzheng: 70, lute: 62, harp: 67, ukulele: 67, banjo: 64, stab: 60, pad: 62, arp: 64, piano: 66, organ: 60, strings: 67, mallet: 67 };

  // Découpe un motif en cases : { mesures: [[{ texte, de, a }]] }, avec la place de chaque case dans le texte.
  const couper = (texte, frappes) => { const mesures = [[]]; for (const m of texte.matchAll(frappes ? /[xXo_.\d]|\|/g : /[^\s|]+|\|/g)) if (m[0] === '|') mesures.push([]); else mesures[mesures.length - 1].push({ x: m[0], de: m.index }); return mesures.filter(m => m.length); };
  // Ce qu'une ligne doit jouer pendant une mesure : [{ pas (en seizièmes), long, notes, fort, i (case du motif), j (case du rythme) }]
  const lire = (ligne, mesure) => {
    const { instrument: k, motif, rhythm } = ligne, out = [], frappes = FRAPPES.has(k), notesDe = x => { const n = lireNote(x); return n !== null ? [n] : lireAccord(x, CENTRES[k] || 60); };
    if (frappes || rhythm) {
      const M = couper(frappes ? motif : rhythm, true), cases = M[mesure % M.length] || [], u = 16 / cases.length; let i = 0, notes = null;
      if (!frappes) { const S = couper(motif, false).flat(); i = mesure % S.length; const x = S[i]; notes = x && notesDe(x.x); if (!notes) return out; }
      cases.forEach((c, j) => { if (c.x === '_') { const d = out[out.length - 1]; if (d && d.fin === j) { d.long += u; d.fin = j + 1; } return; } if (c.x === '.') return; out.push({ pas: j * u, long: u, fin: j + 1, notes: notes && (/\d/.test(c.x) ? [notes[c.x % notes.length] + 12 * Math.floor(c.x / notes.length)] : notes.map(n => n + (c.x === 'o' ? 12 : 0))), fort: c.x === 'X', autre: c.x === 'o', i: frappes ? c.de : S0(ligne, i), j: frappes ? -1 : c.de }); });
      return out;
    }
    const M = couper(motif, false), cases = M[mesure % M.length] || [], u = 16 / cases.length;
    cases.forEach((c, j) => { if (c.x === '_') { const d = out[out.length - 1]; if (d && d.fin === j) { d.long += u; d.fin = j + 1; } return; } const notes = c.x === '.' ? null : notesDe(c.x); if (notes) { const d = out[out.length - 1]; out.push({ pas: j * u, long: u, fin: j + 1, notes, fort: false, i: c.de, j: -1, glisse: !!d && d.fin === j && d.long > u }); } });
    return out;
  };
  const S0 = (ligne, i) => couper(ligne.motif, false).flat()[i].de;

  // ---------- Fabriquer les sons ----------
  const ORCHESTRES = new WeakMap();                 // une note déjà calculée resservira au morceau suivant
  // adouci (le champ voile du morceau) : au-dessus de cette fréquence, tout s'adoucit, comme sur une vieille bande.
  const creer = (ctx, arrivee, adouci = 0) => {
    const sr = ctx.sampleRate, memoire = {}, tampon = (nom, duree, f) => memoire[nom] || (memoire[nom] = (() => { const b = ctx.createBuffer(1, Math.ceil(sr * duree), sr), d = b.getChannelData(0); let m = 1e-6; for (let i = 0; i < d.length; i++) { d[i] = f(i / sr, i); m = Math.max(m, Math.abs(d[i])); } for (let i = 0; i < d.length; i++) d[i] *= Math.min(1, (d.length - i) / (sr * .01)) / m; return b; })());
    const hasard = () => Math.random() * 2 - 1, passeHaut = k => { let b = 0; return x => { b += (x - b) * k; return x - b; }; }, passeBas = k => { let b = 0; return x => (b += (x - b) * k); };
    const carres = [2050, 3074, 3673, 4218, 5412, 8000], metal = t => { let s = 0; for (const f of carres) s += Math.sign(Math.sin(2 * Math.PI * f * t)); return s / 6; };
    const FAIRE = {
      kick: () => { let ph = 0; const h = passeHaut(.3); return tampon('kick', .55, t => { ph += 2 * Math.PI * (47 + 175 * Math.exp(-t * 38) + 60 * Math.exp(-t * 11)) / sr; return Math.tanh(1.9 * Math.sin(ph) * Math.exp(-t * 6.2)) + .30 * h(hasard()) * Math.exp(-t * 320); }); },
      clap: () => { const h = passeHaut(.16), b = passeBas(.42); return tampon('clap', .34, t => { const s = b(h(hasard())); let e = .9 * Math.exp(-Math.max(0, t - .030) * 19) * (t > .030 ? 1 : 0); for (const d of [0, .011, .021]) if (t >= d) e = Math.max(e, .8 * Math.exp(-(t - d) * 210)); return s * e; }); },
      snare: () => { const h = passeHaut(.22); return tampon('snare', .26, t => .6 * h(hasard()) * Math.exp(-t * 20) + .55 * Math.sin(2 * Math.PI * (185 * t + 1.6 * (1 - Math.exp(-t * 60)))) * Math.exp(-t * 26)); },
      hat: () => { const h = passeHaut(.72); return tampon('hat', .07, t => h(.55 * metal(t) + .7 * hasard()) * Math.exp(-t * 78)); },
      open: () => { const h = passeHaut(.68); return tampon('open', .34, t => h(.6 * metal(t) + .6 * hasard()) * Math.exp(-t * 11.5)); },
      shaker: () => { const h = passeHaut(.6), b = passeBas(.7); return tampon('shaker', .10, t => b(h(hasard())) * Math.min(1, t / .018) * Math.exp(-Math.max(0, t - .018) * 52)); },
      rim: () => tampon('rim', .07, t => (Math.sin(2 * Math.PI * 1720 * t) + .7 * Math.sin(2 * Math.PI * 820 * t)) * Math.exp(-t * 85)),
      conga: () => { let ph = 0; return tampon('conga', .30, t => { ph += 2 * Math.PI * (212 + 60 * Math.exp(-t * 50)) / sr; return (Math.sin(ph) + .22 * Math.sin(ph * 1.52)) * Math.exp(-t * 15) + .12 * hasard() * Math.exp(-t * 160); }); },
      tom: () => { let ph = 0; const b = passeBas(.25); return tampon('tom', .42, t => { ph += 2 * Math.PI * (88 + 70 * Math.exp(-t * 30)) / sr; return Math.sin(ph) * Math.exp(-t * 10) + .5 * b(hasard()) * Math.exp(-t * 70); }); },
      // Une batterie jouée par quelqu'un : la grosse caisse étouffée, la caisse claire et ses ressorts, la poussière du disque.
      thud: () => { let ph = 0; const b = passeBas(.10), h = passeHaut(.02); return tampon('thud', .42, t => { ph += 2 * Math.PI * (58 + 80 * Math.exp(-t * 42)) / sr; return Math.tanh(1.5 * Math.sin(ph) * Math.exp(-t * 9.5)) + .42 * h(b(hasard())) * Math.exp(-t * 95); }); },
      snap: () => { const h = passeHaut(.10), b = passeBas(.55); return tampon('snap', .30, t => .75 * b(h(hasard())) * (.7 * Math.exp(-t * 24) + .3 * Math.exp(-t * 9)) + (.50 * Math.sin(2 * Math.PI * (178 * t + .9 * (1 - Math.exp(-t * 70)))) + .24 * Math.sin(2 * Math.PI * 331 * t)) * Math.exp(-t * 30)); },
      crackle: () => { const b = passeBas(.30), h = passeHaut(.05); let c = 0; return tampon('crackle', 4, () => { if (Math.random() < 14 / sr) c = hasard() * (.3 + .7 * Math.random() ** 3); c *= .90; return h(b(c * 1.6 + .035 * hasard())); }); },
      ride: () => { const h = passeHaut(.55); return tampon('ride', .60, t => h(metal(t * 1.31) + .22 * hasard()) * (.65 * Math.exp(-t * 26) + .35 * Math.exp(-t * 6))); },
      rumble: () => { const b = passeBas(.012), c = passeBas(.02); let ph = 0; return tampon('rumble', .22, t => { ph += 2 * Math.PI * 43.65 / sr; return (.9 * Math.sin(ph) + 5 * c(b(hasard()))) * Math.min(1, t / .012) * Math.exp(-t * 11); }); },
    };
    Object.assign(FAIRE, LUTHERIE.percussions({ sr, tampon, hasard, passeHaut, passeBas, metal }));
    // La table : tout s'y mélange, la salle et l'écho compris.
    const somme = ctx.createGain(), chaud = ctx.createWaveShaper(), serre = ctx.createDynamicsCompressor(), volume = ctx.createGain(), oeil = ctx.createAnalyser(); chaud.curve = Float32Array.from({ length: 2048 }, (_, i) => { const x = i / 1023.5 - 1; return Math.tanh(1.25 * x) / Math.tanh(1.25); });
    somme.gain.value = .68; serre.threshold.value = -9; serre.ratio.value = 4; serre.attack.value = .004; serre.release.value = .13; oeil.fftSize = 2048; oeil.smoothingTimeConstant = .5; somme.connect(chaud).connect(serre); if (adouci) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .5; f.frequency.value = adouci; volume.gain.value = .84; serre.connect(f).connect(volume); } else serre.connect(volume); volume.connect(oeil); volume.connect(arrivee);
    const salle = ctx.createConvolver(), retour = ctx.createGain(), creux = ctx.createBiquadFilter(); { const n = Math.ceil(sr * 2.4), b = ctx.createBuffer(2, n, sr); for (const c of [0, 1]) { const d = b.getChannelData(c), doux = passeBas(.45); for (let i = 0; i < n; i++) d[i] = doux(hasard()) * Math.exp(-i / sr * 2.9) * Math.min(1, i / (sr * .012)); } salle.buffer = b; } creux.type = 'highpass'; creux.frequency.value = 260; retour.gain.value = .9; salle.connect(creux).connect(retour).connect(somme);
    const echoG = ctx.createDelay(2), echoD = ctx.createDelay(2), rappel = ctx.createGain(), voile = ctx.createBiquadFilter(), entree = ctx.createGain(), pg = ctx.createStereoPanner(), pd = ctx.createStereoPanner(); voile.type = 'bandpass'; voile.frequency.value = 1500; voile.Q.value = .35; rappel.gain.value = .52; pg.pan.value = -.7; pd.pan.value = .7; entree.connect(echoG); echoG.connect(voile).connect(echoD); echoD.connect(rappel).connect(echoG); echoG.connect(pg).connect(somme); echoD.connect(pd).connect(somme);
    // Le dosage de base de chaque instrument, mesuré pour que rien n'écrase le reste.
    const NIVEAUX = { ...LUTHERIE.NIVEAUX, kick: .60, rumble: .60, bass: .80, acid: 1.05, chord: 1.9, stab: 2.3, pad: 3.2, pluck: 2.1, arp: 2.1, bell: 1.5, lead: 2.2, voice: 2.2, hat: 1.9, open: 1.7, shaker: 2, ride: 1.8, clap: 1.5, snare: 1.4, rim: 1.5, conga: 1.3, tom: 1.2, piano: 2.1, organ: 1.5, strings: 3.9, mallet: 1.75,
      sub: .8, thud: 1, snap: 1.5, crackle: 2.5, brush: 3.2, tabla: 3.4, darbuka: 3.2, djembe: 3.4, frame: 4, bells: 5, strat: 2, guitar: 2.1, koto: 4, guzheng: 3.4, oud: 3.4, sitar: 2.4, bouzouki: 4.4, harpsichord: 2.8, upright: 3.6, accordion: 2, flute: 1.4, ney: 1.6, erhu: 1.8, clarinet: 1.5, violin: 1.8, cello: 1.6, choir: 1.5, whistle: 1.5, celesta: 2.8, musicbox: 1.4, marimba: 2.4, kalimba: 2.4,
      steel: 3.3, churchbell: 2, gong: 2.4, sax: 2, trumpet: 2, recorder: 1.3, shakuhachi: 1.5, horn: .8, harmonica: 1.3, pipeorgan: 1, harp: 1.9, lute: 3, ukulele: 1.8, banjo: 3.5, shamisen: 6, danbau: 6, wood: 3.1, taiko: 1.7, agogo: 1.3, reese: 1.2, boom: 1.8, logdrum: 1.8, cowbell: 1.5, chip: 2, slide: 1.4, wind: .6, glass: 1, dizi: 1 };
    let orchestre = ORCHESTRES.get(ctx); if (!orchestre) ORCHESTRES.set(ctx, orchestre = Orchestre({ contexte: () => ctx, bruit: () => tampon('blanc', 2, hasard), au: (a, b) => a + Math.random() * (b - a), parmi: x => x[Math.floor(Math.random() * x.length)], cote: p => { const s = ctx.createStereoPanner(); s.pan.value = p; return s; }, hz })); const nulle = ctx.createGain(), vers = p => ({ g: p.bus, echo: nulle, jouer(s, t, fin) { s.start(t); if (fin) s.stop(fin); return s; } });
    const pistes = new Map(), courbes = {}; let seizieme = .125;
    const piste = l => {
      let p = pistes.get(l.id); if (p) return p; const n = (t, q) => { const f = ctx.createBiquadFilter(); f.type = t; f.Q.value = q; return f; };
      p = { bus: ctx.createGain(), haut: n('highpass', .6), bas: n('lowpass', .8), g: ctx.createGain(), pan: ctx.createStereoPanner(), creuse: ctx.createGain(), versSalle: ctx.createGain(), versEcho: ctx.createGain() }; p.haut.frequency.value = 20; p.bas.frequency.value = 15000; p.versSalle.gain.value = p.versEcho.gain.value = 0;
      let avant = LUTHERIE.brancher(l.instrument, p, { ctx, courbes }).connect(p.haut);
      // drive : l'ampli qui sature. wobble : la bande ou l'effet chorus, une copie du son dont la hauteur ondule.
      if (l.reglages.drive !== undefined) { p.pousse = ctx.createGain(); const s = ctx.createWaveShaper(); s.curve = courbes.ampli ||= Float32Array.from({ length: 2048 }, (_, i) => Math.tanh(3 * (i / 1023.5 - 1))); s.oversample = '2x'; p.retient = ctx.createGain(); avant = avant.connect(p.pousse).connect(s).connect(p.retient); }
      avant.connect(p.bas).connect(p.g).connect(p.creuse); if (l.reglages.wobble !== undefined) { const d = ctx.createDelay(.1), o = ctx.createOscillator(), v = ctx.createOscillator(); d.delayTime.value = .014; p.onde = ctx.createGain(); p.copie = ctx.createGain(); o.frequency.value = .72; v.frequency.value = .19; o.connect(p.onde); v.connect(p.onde); p.onde.connect(d.delayTime); o.start(); v.start(); (p.tourne ||= []).push(o, v); p.g.connect(d).connect(p.copie).connect(p.creuse); }
      p.creuse.connect(p.pan).connect(somme); p.pan.connect(p.versSalle).connect(salle); p.pan.connect(p.versEcho).connect(entree); pistes.set(l.id, p); return p;
    };
    const regler = (l, t, net) => { const p = piste(l), r = l.reglages, va = (a, v) => { if (!net && a.vise === v) return; a.vise = v; net ? a.setValueAtTime(v, t) : a.setTargetAtTime(v, t, .03); }; va(p.g.gain, (r.gain ?? .6) * (NIVEAUX[l.instrument] || 1)); va(p.pan.pan, r.pan || 0); va(p.versSalle.gain, r.room || 0); va(p.versEcho.gain, r.echo || 0); va(p.haut.frequency, r.highpass || 20); if (p.pousse) { va(p.pousse.gain, .4 + 9 * r.drive ** 2); va(p.retient.gain, 1 / (1 + 1.6 * r.drive)); } if (p.onde) { va(p.onde.gain, .0014 * r.wobble); va(p.copie.gain, .75 * Math.min(1, r.wobble * 1.5)); } if (!PAR_NOTE.has(l.instrument)) va(p.bas.frequency, r.lowpass || 15000); };
    const PAR_NOTE = new Set(['bass', 'acid', 'pluck', 'arp', 'stab', 'organ', 'reese']);
    const corde = (type, f, det, t, fin, vers, v = 1) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = det; g.gain.value = v; o.connect(g).connect(vers); o.start(t); o.stop(fin); return o; };
    const forme = (t, { a = .004, tient = 0, d = .3, v = 1, s = 0, long = 0, r = .08 }) => { const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); if (s) { g.gain.setTargetAtTime(v * s, t + a, d / 3); g.gain.setTargetAtTime(0, t + long, r / 3); } else g.gain.setTargetAtTime(0, t + a + tient, d / 4); return g; };
    const grave = (t, f0, f1, d, q) => { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = q; f.frequency.setValueAtTime(borne(f0, 30, 15000), t); f.frequency.setTargetAtTime(borne(f1, 30, 15000), t + .003, d / 3); return f; };
    const JEUX = {
      bass(p, r, n, t, d, v) { const f = hz(n), c = r.lowpass || 500, long = Math.max(.08, d * .92), e = forme(t, { d: .25, s: .72, long, r: .07, v }), k = grave(t, c * 3.2, c, .16, 2.2), fin = t + long + .2; corde('sawtooth', f, -4, t, fin, k, .42); corde('square', f, 5, t, fin, k, .22); k.connect(e); corde('sine', f, 0, t, fin, e, .62); e.connect(p.bus); },
      sub(p, r, n, t, d, v) { const f = hz(n), long = Math.max(.12, d * .95), e = forme(t, { a: .008, d: .5, s: .7, long, r: .10, v }), fin = t + long + .3; corde('sine', f, 0, t, fin, e, .85); corde('triangle', f, 0, t, fin, e, .30); corde('sine', f * 2, 0, t, fin, e, .34); corde('sine', f * 3, 0, t, fin, e, .10); e.connect(p.bus); },
      // La basse des nuits anglaises : deux scies à peine désaccordées, qui se battent lentement sous un filtre presque fermé.
      reese(p, r, n, t, d, v) { const f = hz(n), c = r.lowpass || 420, long = Math.max(.08, d * .96), e = forme(t, { a: .008, d: .3, s: .85, long, r: .09, v }), k = grave(t, c * 1.5, c, .3, 1.4), fin = t + long + .3; corde('sawtooth', f, -16, t, fin, k, .42); corde('sawtooth', f, 15, t, fin, k, .42); k.connect(e); corde('sine', f, 0, t, fin, e, .5); e.connect(p.bus); },
      // La grosse caisse accordée des boîtes à rythmes : elle tombe d'une octave, puis tient sa note.
      boom(p, r, n, t, d, v) { const f = hz(n), long = Math.max(.18, d), e = forme(t, { a: .002, d: long * 1.1, v: v * 1.1 }), s = ctx.createWaveShaper(), fin = t + long * 1.5 + .2; s.curve = courbes.ampli ||= Float32Array.from({ length: 2048 }, (_, i) => Math.tanh(3 * (i / 1023.5 - 1))); const o = corde('sine', f, 0, t, fin, s, .5); o.frequency.setValueAtTime(f * 3.2, t); o.frequency.exponentialRampToValueAtTime(f, t + .07); s.connect(e).connect(p.bus); },
      // Le tambour-bûche des townships : un coup de bois creux, avec une vraie note de basse dedans.
      logdrum(p, r, n, t, d, v) { const f = hz(n), e = forme(t, { a: .002, d: .55, v }), fin = t + 1.1, o = corde('sine', f, 0, t, fin, e, .9), m = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f, t + .045); m.frequency.value = f * 2; g.gain.setValueAtTime(f * 2.6, t); g.gain.setTargetAtTime(f * .3, t, .06); m.connect(g).connect(o.frequency); m.start(t); m.stop(fin); corde('triangle', f * 2, 0, t, fin, e, .22); e.connect(p.bus); },
      // Une puce de console : une onde carrée, sans aucun apprêt.
      chip(p, r, n, t, d, v) { const f = hz(n), long = Math.max(.06, d * .86), e = forme(t, { a: .002, d: .25, s: .6, long, r: .03, v: v * .3 }), fin = t + long + .15; corde('square', f, 0, t, fin, e, .6); corde('square', f * 2, 4, t, fin, e, .14); e.connect(p.bus); },
      // La cloche de vache électrique : deux carrés mal accordés dans un filtre étroit.
      cowbell(p, r, n, t, d, v) { const f = hz(n), e = forme(t, { a: .001, d: r.decay || .28, v }), k = ctx.createBiquadFilter(), fin = t + .7; k.type = 'bandpass'; k.Q.value = 1.6; k.frequency.value = f * 1.6; corde('square', f, 0, t, fin, k, .4); corde('square', f * 1.48, 0, t, fin, k, .4); k.connect(e).connect(p.bus); },
      // La guitare qu'on joue avec une barre d'acier : chaque note glisse depuis la précédente, puis tremble.
      slide(p, r, n, t, d, v) { const f = hz(n), long = Math.max(.15, d), e = forme(t, { a: .02, d: .9, s: .5, long, r: .28, v: v * .4 }), fin = t + long + .8, l = ctx.createOscillator(), a = ctx.createGain(); l.frequency.value = 5.4; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(12, t + Math.min(.7, long)); l.connect(a); l.start(t); l.stop(fin); for (const [type, m, g] of [['triangle', 1, .9], ['sawtooth', 1, .12], ['sine', 2, .22]]) { const o = corde(type, f * m, 0, t, fin, e, g); o.frequency.setValueAtTime((p.avant || f * .94) * m, t); o.frequency.exponentialRampToValueAtTime(f * m, t + .11); a.connect(o.detune); } p.avant = f; e.connect(p.bus); },
      // De l'air : un souffle que l'on accorde sur une note.
      wind(p, r, n, t, d, v) { const s = ctx.createBufferSource(), k = ctx.createBiquadFilter(), e = forme(t, { a: d * .45, d: d * .5, s: .6, long: d, r: .9, v }), fin = t + d + 1.6; s.buffer = tampon('blanc', 2, hasard); s.loop = true; k.type = 'bandpass'; k.Q.value = 5; k.frequency.setValueAtTime(hz(n) * .8, t); k.frequency.linearRampToValueAtTime(hz(n) * 1.15, t + d * .6); s.connect(k).connect(e).connect(p.bus); s.start(t); s.stop(fin); },
      // La ligne acide : une seule voix, un filtre qui siffle, et la note qui glisse vers la suivante quand elle est tenue.
      acid(p, r, n, t, d, v, e0) { const f = hz(n), c = r.lowpass || 500, q = r.squelch ?? 14, fort = e0.fort || n >= (r.accent || 1e3), long = d * (e0.long > 1 ? 1.02 : .62), g = forme(t, { a: .003, d: .2, s: .8, long, r: .04, v: v * (fort ? 1.2 : .92) }), fin = t + long + .12, k = grave(t, c * (fort ? 6 : 4.2), c, r.decay || .22, q), k2 = grave(t, c * (fort ? 7 : 5), c * 1.6, r.decay || .22, .6), s = ctx.createWaveShaper(); s.curve = courbes.acide ||= Float32Array.from({ length: 1024 }, (_, i) => Math.tanh(2.6 * (i / 511.5 - 1))); const o = corde('sawtooth', f, 0, t, fin, k, .5); if (p.avant && e0.glisse) { o.frequency.setValueAtTime(p.avant, t); o.frequency.exponentialRampToValueAtTime(f, t + .055); } p.avant = f; k.connect(k2).connect(s).connect(g).connect(p.bus); },
      // L'accord de maison : un piano électrique, une cloche douce posée sur un son rond.
      chord(p, r, n, t, d, v) { const f = hz(n), long = Math.max(.12, d), e = forme(t, { a: .004, d: .5, s: .45, long, r: .22, v: v * .34 }), fin = t + long + .5; const o = corde('sine', f, 0, t, fin, e, 1), m = ctx.createOscillator(), mg = ctx.createGain(); m.frequency.value = f; mg.gain.setValueAtTime(f * 1.5, t); mg.gain.setTargetAtTime(f * .25, t, .10); m.connect(mg).connect(o.frequency); m.start(t); m.stop(fin); corde('sawtooth', f, 7, t, fin, e, .16); corde('sawtooth', f, -7, t, fin, e, .16); e.connect(p.bus); },
      stab(p, r, n, t, d, v) { const f = hz(n), c = r.lowpass || 1400, e = forme(t, { a: .003, d: r.decay || .34, v: v * .34 }), k = grave(t, c * 2.4, c * .45, r.decay || .30, 3), fin = t + (r.decay || .34) * 1.8 + .1; corde('sawtooth', f, -9, t, fin, k, .5); corde('sawtooth', f, 9, t, fin, k, .5); corde('square', f / 2, 0, t, fin, k, .18); k.connect(e).connect(p.bus); },
      pad(p, r, n, t, d, v) { const f = hz(n), e = forme(t, { a: Math.min(.5, d * .3), d: .6, s: .85, long: d * .97, r: .7, v: v * .17 }), fin = t + d + 1.2; for (const x of [-13, -4, 5, 12]) corde('sawtooth', f, x, t, fin, e, .5); corde('triangle', f / 2, 0, t, fin, e, .5); e.connect(p.bus); },
      pluck(p, r, n, t, d, v) { const f = hz(n), c = r.lowpass || 1800, e = forme(t, { a: .002, d: r.decay || .30, v: v * .55 }), k = grave(t, c * 2.6, c * .4, (r.decay || .30) * .7, 4), fin = t + (r.decay || .3) * 1.8 + .1; corde('sawtooth', f, 6, t, fin, k, .45); corde('square', f, -6, t, fin, k, .30); k.connect(e).connect(p.bus); },
      // Le piano des clubs de Chicago : des marteaux durs, deux cordes un peu désaccordées, et l'aigu qui s'éteint avant le grave.
      piano(p, r, n, t, d, v) { const f = hz(n), long = Math.max(.14, d), e = forme(t, { a: .002, d: 1.1, s: .30, long, r: .20, v: v * .30 }), k = grave(t, 5200 + f * 5, 900 + f * 1.4, .55, .5), fin = t + long + .45; corde('sawtooth', f, -5, t, fin, k, .40); corde('triangle', f, 5, t, fin, k, .75); const c = forme(t, { a: .001, d: .10, v: .5 }); corde('sine', f * 4.02, 0, t, t + .25, c, .5); c.connect(k); k.connect(e).connect(p.bus); },
      // L'orgue électrique : des sinus empilés comme les tirettes de l'instrument, et un petit choc au départ.
      organ(p, r, n, t, d, v) { const f = hz(n), c = r.lowpass || 2400, long = Math.max(.07, d * .8), e = forme(t, { a: .003, d: .16, s: .62, long, r: .05, v: v * .34 }), k = grave(t, c * 2, c, .1, .8), fin = t + long + .15; for (const [m, g] of [[1, 1], [2, .62], [3, .40], [4, .18], [6, .10]]) corde('sine', f * m, 0, t, fin, k, g); k.connect(e).connect(p.bus); },
      // Un pupitre de violons disco : trois ondes voisines, un archet rapide.
      strings(p, r, n, t, d, v) { const f = hz(n), long = Math.max(.1, d * .92), e = forme(t, { a: Math.min(.06, d * .2), d: .5, s: .8, long, r: .16, v: v * .20 }), fin = t + long + .4; for (const x of [-9, 9]) corde('sawtooth', f, x, t, fin, e, .62); corde('sawtooth', f * 2, 6, t, fin, e, .14); e.connect(p.bus); },
      // Une lame de bois frappée : la note, et deux octaves plus haut le toc du maillet.
      mallet(p, r, n, t, d, v) { const f = hz(n), l = r.decay || .42, e = forme(t, { a: .002, d: l, v: v * .55 }), fin = t + l * 1.8; corde('sine', f, 0, t, fin, e, 1); const c = forme(t, { a: .001, d: .07, v: .34 }); corde('sine', f * 3.93, 0, t, t + .2, c, 1); c.connect(p.bus); e.connect(p.bus); },
      bell(p, r, n, t, d, v) { const f = hz(n), tient = r.decay || 1.1, e = forme(t, { a: .003, d: tient, v: v * .42 }), fin = t + tient * 1.8, o = corde('sine', f, 0, t, fin, e, 1), m = ctx.createOscillator(), g = ctx.createGain(); m.frequency.value = f * 3.01; g.gain.setValueAtTime(f * 2.2, t); g.gain.setTargetAtTime(0, t, tient * .16); m.connect(g).connect(o.frequency); m.start(t); m.stop(fin); corde('sine', f * 2, 3, t, fin, e, .16); e.connect(p.bus); },
      lead(p, r, n, t, d, v) { const f = hz(n), long = Math.max(.1, d * .95), e = forme(t, { a: .012, d: .3, s: .7, long, r: .16, v: v * .28 }), fin = t + long + .4; for (const x of [-11, 0, 11]) { const o = corde('sawtooth', f, x, t, fin, e, .42); if (d > .3) { const l = ctx.createOscillator(), a = ctx.createGain(); l.frequency.value = 5.2; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(11, t + .5); l.connect(a).connect(o.detune); l.start(t); l.stop(fin); } } e.connect(p.bus); },
      // Une voix sans personne : une onde qui passe par trois filtres, comme la gorge façonne un « ah ».
      voice(p, r, n, t, d, v) { const f = hz(n), long = Math.max(.12, d * .95), e = forme(t, { a: .03, d: .3, s: .75, long, r: .18, v: v * 1.1 }), s = ctx.createGain(), fin = t + long + .5; for (const x of [-8, 7]) { const o = corde('sawtooth', f, x, t, fin, s, .4); o.frequency.setValueAtTime(f * .94, t); o.frequency.exponentialRampToValueAtTime(f, t + .07); } for (const [a, q, g] of [[760, 7, 1], [1180, 9, .6], [2750, 11, .26]]) { const b = ctx.createBiquadFilter(), w = ctx.createGain(); b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(a * .72, t); b.frequency.linearRampToValueAtTime(a, t + .11); w.gain.value = g; s.connect(b).connect(w).connect(e); } e.connect(p.bus); },
    };
    Object.assign(JEUX, LUTHERIE.notes({ ctx, hz, corde, forme, tampon, hasard })); JEUX.arp = JEUX.pluck; for (const k in MONDE) JEUX[k] = (p, r, n, t, d, v) => orchestre.jouer(vers(p), MONDE[k], { n, t, long: d, v: v * .3, p: 0, echo: 0 });
    return {
      ctx, oeil, volume, regler,
      temps(s, bpm) { seizieme = s; echoG.delayTime.value = echoD.delayTime.value = Math.min(1.9, 60 / bpm * .75); },
      // Joue un événement d'une ligne ; la grosse caisse creuse aussi les lignes qui demandent .duck()
      jouer(l, e, t, lignes) {
        const p = piste(l), v = e.fort ? 1.25 : 1; t += l.reglages.late || 0; if (FRAPPES.has(l.instrument)) {
          if (PEAUX[l.instrument]) { orchestre.jouer(vers(p), PEAUX[l.instrument][e.autre ? 1 : 0], { t, v: v * .3 * (e.pas % 4 ? .8 : 1), p: 0, echo: 0 }); return; }
          const b = FAIRE[l.instrument](), s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = l.reglages.tune || 1; g.gain.value = v * (ACCENTS.has(l.instrument) ? .78 + .3 * (e.pas % 4 === 2 ? 1 : e.pas % 4 === 0 ? .55 : .2) : 1); s.connect(g).connect(p.bus); s.start(t); if (l.instrument === 'crackle') s.stop(t + e.long * seizieme);
          if (CREUSENT.has(l.instrument)) for (const x of lignes) if (x.reglages.duck) { const c = piste(x).creuse.gain, bas = 1 - borne(x.reglages.duck, 0, 1); c.cancelScheduledValues(t); c.setTargetAtTime(bas, t, .006); c.setTargetAtTime(1, t + .05, seizieme * 1.05); }
          return;
        }
        for (const [i, n] of e.notes.entries()) JEUX[l.instrument](p, l.reglages, n, t + (e.notes.length > 1 ? i * (GRATTE.has(l.instrument) ? .014 : .004) : 0), e.long * seizieme, v, e);
      },
      fermer(doucement = .05) { volume.gain.cancelScheduledValues(ctx.currentTime); volume.gain.setTargetAtTime(0, ctx.currentTime, doucement); setTimeout(() => { volume.disconnect(); for (const p of pistes.values()) for (const o of p.tourne || []) o.stop(); }, 700 + doucement * 5000); },
    };
  };

  // ---------- Suivre la partition : quelles lignes sont écrites, et ce que le code change au fil des mesures ----------
  // geste : [mesure, 'ecrire', id] · [mesure, 'couper' | 'rendre', ...ids] · [mesure, 'glisser', id, réglage, valeur, durée] · [mesure, 'recopier', id, 'motif' | 'rhythm', texte]
  const TAPE = 1;                                   // mesures pour taper une ligne avant qu'elle sonne
  const depart = m => m.lignes.map(l => ({ ...l, reglages: { ...l.reglages }, ecrite: false, sonne: Infinity, coupee: false, tenu: {} }));
  const appliquer = (lignes, g, vite) => {
    const [m, quoi, ...r] = g, de = id => lignes.find(l => l.id === id);
    if (quoi === 'ecrire') { const l = de(r[0]); if (!l.tenu.coupee) l.coupee = false; if (!l.ecrite) l.sonne = m + (vite ? 0 : TAPE); l.ecrite = true; } else if (quoi === 'couper' || quoi === 'rendre') { for (const id of r) { const l = de(id); if (!l.tenu.coupee) l.coupee = quoi === 'couper'; } }
    else if (quoi === 'glisser') { const [id, k, v, d] = r, l = de(id); if (!l.tenu[k]) { if (vite) l.reglages[k] = v; else (l.pentes ||= {})[k] = { de: l.reglages[k], a: v, m, d }; } } else if (quoi === 'recopier') { const [id, k, v] = r, l = de(id); if (!l.tenu[k]) l[k] = v; }
  };
  const pentes = (l, m) => { for (const k in l.pentes || {}) { const p = l.pentes[k], x = borne((m - p.m) / p.d, 0, 1); if (l.tenu[k]) { delete l.pentes[k]; continue; } l.reglages[k] = p.de > 50 ? Math.round(p.de * (p.a / p.de) ** x) : Math.round((p.de + (p.a - p.de) * x) * 100) / 100; if (x >= 1) delete l.pentes[k]; } };
  // L'état exact à une mesure donnée, comme si on avait tout écouté depuis le début.
  const etatA = (m, mesure) => { const L = depart(m); for (const g of m.gestes) if (g[0] < mesure) { appliquer(L, g); for (const l of L) pentes(l, mesure); } for (const l of L) if (l.ecrite) l.sonne = Math.min(l.sonne, mesure); return L; };

  // Joue un morceau entier sans montrer son code : la musique d'un parcours du musée. « coup » donne l'instant du dernier coup de grosse caisse.
  const GROSSES = new Set(['kick', 'thud', 'taiko', ...LUTHERIE.GROSSES]);
  const bandes = (table, raies, age) => { table.oeil.getByteFrequencyData(raies); const moy = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += raies[i]; return s / (b - a) / 255; }; return [Math.exp(-age / .15), Math.max(0, moy(14, 100) - .25) * 1.5, Math.max(0, moy(160, 480) - .12) * 2.2]; };
  const jouer = (ctx, m, mesure = 0, arrivee = ctx.destination) => {
    const lignes = etatA(m, mesure), s16 = 15 / m.tempo, table = creer(ctx, arrivee, m.voile); const raies = new Uint8Array(1024); let pas = mesure * 16, quand = ctx.currentTime + .15, coup = -9, coups = [], fort = false; table.temps(s16, m.tempo);
    const lireTout = n => { for (const l of lignes) if (l.ecrite) l.partition = lire(l, n); }; lireTout(mesure); for (const l of lignes) table.regler(l, ctx.currentTime, true);
    const avancer = () => {
      if (quand < ctx.currentTime - .3) quand = ctx.currentTime + .05;
      while (quand < ctx.currentTime + .25) {
        const n = Math.floor(pas / 16), q = pas % 16, t = quand + (q % 2 ? m.swing * s16 : 0);
        if (!q) { if (n >= m.fin) { const L = etatA(m, m.reprise); lignes.forEach((l, i) => Object.assign(l, L[i])); pas = m.reprise * 16; lireTout(m.reprise); continue; } for (const g of m.gestes) if (g[0] === n) appliquer(lignes, g); lireTout(n); }
        for (const l of lignes) { if (l.pentes) pentes(l, pas / 16); if (!(q % 2)) table.regler(l, quand); }
        for (const l of lignes) if (l.ecrite && !l.coupee && l.sonne <= n) for (const e of l.partition || []) if (Math.floor(e.pas + .01) === q) { table.jouer(l, e, t + (e.pas - q) * s16, lignes); if (GROSSES.has(l.instrument)) coups.push([t, !q && !(n % 4)]); }
        quand += s16; pas++;
      }
    };
    const minuteur = setInterval(avancer, 30), veiller = () => { document.hidden ? ctx.suspend() : ctx.resume(); }; document.addEventListener('visibilitychange', veiller); avancer();
    return { table, arreter(doucement) { clearInterval(minuteur); document.removeEventListener('visibilitychange', veiller); table.fermer(doucement); }, get coup() { while (coups.length && coups[0][0] <= ctx.currentTime) { const [t, grand] = coups.shift(); coup = t; fort ||= grand; } return ctx.currentTime - coup; },
      // Ce que l'image doit danser : graves, médiums, aigus, et vrai au premier temps de chaque phrase.
      lire() { const age = this.coup, f = fort; fort = false; return { bande: bandes(table, raies, age), fort: f }; } };
  };
  return { creer, jouer, bandes, lire, couper, depart, appliquer, pentes, etatA, FRAPPES, GROSSES, TAPE, lireNote, lireAccord };
})();
