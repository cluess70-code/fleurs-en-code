// L'orchestre : des instruments calculés note par note (aucun enregistrement) et un petit compositeur qui invente des airs originaux dans le style voulu.
// js/son.js s'en sert pour donner à chaque création sa propre ambiance.
window.Orchestre = ({ contexte, bruit, au, parmi, cote, hz }) => {
  const cache = new Map(), borne = (x, a, b) => Math.max(a, Math.min(b, x));

  // ---------- Les cordes pincées : un petit bruit qui tourne en rond dans une boucle, et s'adoucit à chaque tour ----------
  // perte : 0 clair, .5 feutré. tient : secondes avant le silence. pos : où l'on pince. clair : mordant de l'attaque.
  const CORDES = {
    koto: { perte: .22, tient: 3.4, pos: .11, clair: .75, plie: .22 }, guzheng: { perte: .16, tient: 4.2, pos: .1, clair: .8, plie: .3 }, shamisen: { perte: .30, tient: .9, pos: .07, clair: 1, peau: .5 }, danbau: { perte: .3, tient: 3.6, pos: .2, clair: .5, plie: .6 },
    oud: { perte: .46, tient: 1.7, pos: .16, clair: .5 }, luth: { perte: .40, tient: 2.4, pos: .17, clair: .55 }, guitare: { perte: .42, tient: 3, pos: .21, clair: .5 }, harpe: { perte: .42, tient: 4, pos: .38, clair: .35 }, kora: { perte: .30, tient: 2.4, pos: .14, clair: .62 },
    clavecin: { perte: .10, tient: 2.8, pos: .08, clair: 1 }, sitar: { perte: .10, tient: 4, pos: .06, clair: 1, plie: .35, frise: 1 }, ukulele: { perte: .42, tient: 1.1, pos: .2, clair: .55 }, balalaika: { perte: .3, tient: .8, pos: .12, clair: .8 }, banjo: { perte: .24, tient: .75, pos: .09, clair: 1, peau: .3 }, strat: { perte: .30, tient: 3.6, pos: .16, clair: .42 }, pizz: { perte: .5, tient: .6, pos: .28, clair: .3, peau: .25 }, basse: { perte: .5, tient: 2.2, pos: .3, clair: .22 }, ...window.LUTHERIE?.CORDES,
  };
  const pincer = (k, f, sr) => {
    const P = sr / f, N = Math.floor(P - k.perte), long = Math.min(k.tient * 1.15, 4.4), out = new Float32Array(Math.floor(sr * long)), g = 10 ** (-3 / (f * k.tient)), c = Math.max(1, Math.round(N * k.pos)); let y = 0;
    const e = new Float32Array(N); for (let i = 0; i < N; i++) { y += (Math.random() * 2 - 1 - y) * (.06 + .94 * k.clair); e[i] = y; } for (let i = 0; i < N; i++) out[i] = e[i] - e[(i + N - c) % N];
    let m = 0; for (let i = 0; i < N; i++) m += out[i]; m /= N; for (let i = 0; i < N; i++) out[i] -= m;
    for (let i = N; i < out.length; i++) { const v = g * ((1 - k.perte) * out[i - N] + k.perte * (i > N ? out[i - N - 1] : 0)); out[i] = v; }
    if (k.frise) for (let i = 0; i < out.length; i++) out[i] = Math.tanh(out[i] * 3) * .5 + out[i] * .5;                               // le chevalet du sitar fait friser la corde
    if (k.peau) for (let i = 0, b = 0; i < sr * .05; i++) { b += (Math.random() * 2 - 1 - b) * .25; out[i] += b * k.peau * 2.2 * Math.exp(-i / sr * 90); }  // la caisse tendue de peau claque
    return { out, juste: P / (N + k.perte) };
  };

  // ---------- Les lames, les cloches et les marteaux : des sons purs qui s'éteignent chacun à leur vitesse ----------
  const LAMES = {
    piano: { p: [[1, 1], [2.001, .46], [3.004, .24], [4.01, .13], [5.02, .07], [6.03, .04]], tient: 3.4, choc: .10, vite: .55 }, celesta: { p: [[1, 1], [4, .12], [6.9, .05]], tient: 2.4, choc: .03 }, boite: { p: [[1, 1], [2, .1], [5.93, .14], [9.1, .04]], tient: 2.2, choc: .05 }, marimba: { p: [[1, 1], [3.93, .18], [9.2, .04]], tient: .9, choc: .06 },
    balafon: { p: [[1, 1], [2.72, .30], [5.2, .14]], tient: .6, choc: .16 }, kalimba: { p: [[1, 1], [2, .06], [5.4, .12], [8.9, .04]], tient: 1.5, choc: .08 }, steel: { p: [[1, 1], [2, .55], [3, .26], [4.1, .12]], tient: 1.3, choc: .03 }, cloche: { p: [[.5, .35], [1, .9], [1.19, .45], [1.5, .25], [2, .55], [2.52, .2], [3.01, .16]], tient: 5, choc: .04, vite: .3 }, verre: { p: [[1, 1], [2.76, .14], [5.4, .04]], tient: 4.2, choc: 0, monte: .09 }, gong: { p: [[1, 1], [1.41, .7], [1.93, .65], [2.63, .5], [3.31, .34], [4.2, .2]], tient: 7, choc: 0, monte: .05, vite: .4 }, ...window.LUTHERIE?.LAMES,
  };
  const frapper = (k, f, sr) => {
    const out = new Float32Array(Math.floor(sr * Math.min(k.tient, 6))), T = k.tient / 6.9;
    for (const [m, a] of k.p) { const w = 2 * Math.PI * f * m / sr, d = Math.exp(-1 / (sr * T / (1 + (m - 1) * (k.vite ?? .8)))), ph = Math.random() * 6; if (f * m > sr * .45) continue; let g = a; for (let i = 0; i < out.length; i++) { out[i] += g * Math.sin(w * i + ph); g *= d; } }
    const mo = (k.monte || .003) * sr; for (let i = 0; i < mo; i++) out[i] *= i / mo; let b = 0; if (k.choc) for (let i = 0; i < sr * .03; i++) { b += (Math.random() * 2 - 1 - b) * .4; out[i] += b * k.choc * 4 * Math.exp(-i / sr * 160); } return { out, juste: 1 };
  };

  // ---------- Les peaux et les petites percussions ----------
  const peau = (f0, f1, chute, tient, choc, grain = .3) => sr => { const out = new Float32Array(Math.floor(sr * tient * 1.6)); let ph = 0, b = 0; for (let i = 0; i < out.length; i++) { const t = i / sr; ph += 2 * Math.PI * (f1 + (f0 - f1) * Math.exp(-t * chute)) / sr; b += (Math.random() * 2 - 1 - b) * grain; out[i] = (Math.sin(ph) + .22 * Math.sin(ph * 1.59) * Math.exp(-t * 14)) * Math.exp(-t * 5 / tient) * Math.min(1, t * 700) + b * choc * Math.exp(-t * 55); } return out; };
  const souffle = (tient, monte, clair) => sr => { const out = new Float32Array(Math.floor(sr * tient * 1.5)); let b = 0; for (let i = 0; i < out.length; i++) { const t = i / sr, x = Math.random() * 2 - 1; b += (x - b) * clair; out[i] = (x - b) * Math.min(1, t / monte) * Math.exp(-Math.max(0, t - monte) * 5 / tient); } return out; };
  const metal = (fs, tient, bat = 0) => sr => { const out = new Float32Array(Math.floor(sr * tient * 1.3)); for (const [f, a] of fs) for (let i = 0; i < out.length; i++) { const t = i / sr; out[i] += a * Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 5 / tient * (1 + f / 6000)) * (bat ? .6 + .4 * Math.sin(2 * Math.PI * bat * t) : 1); } return out; };
  const TAPE = {
    taiko: peau(118, 58, 16, 1.5, .9, .12), petittaiko: peau(260, 170, 26, .5, .7, .25), djembe: peau(120, 72, 30, .6, .5, .2), ton: peau(270, 215, 40, .22, .7, .5), claque: peau(430, 380, 40, .09, 1.6, .9), cadre: peau(135, 92, 24, .7, .9, .3), ge: peau(80, 104, 9, .5, .4, .2), ta: peau(420, 405, 30, .28, .9, .6), balai: souffle(.16, .02, .4), balailong: souffle(.5, .22, .4), shaker: souffle(.06, .018, .3), pied: peau(90, 48, 34, .32, .3, .1),
    bois: metal([[880, 1], [1420, .5]], .07), clave: metal([[2350, 1], [3900, .2]], .06), bambou: metal([[610, 1], [1240, .5], [2010, .3]], .10), grelot: metal([[4100, .5], [5230, .5], [6410, .4], [7680, .35], [8890, .2]], .22, 31), triangle: metal([[2620, .5], [4410, .5], [6930, .4]], 1.6), sonnaille: metal([[562, .8], [845, 1], [1370, .5], [2210, .35], [3120, .2]], .5), zill: metal([[3300, .5], [4720, .5], [7100, .4]], .5),
  };

  // Le premier appel calcule le son, les suivants le reprennent : une note ne coûte presque rien.
  const echantillon = (nom, n) => {
    const ctx = contexte(), sr = ctx.sampleRate, base = n === undefined ? 0 : Math.round(n / 3) * 3, cle = nom + base; let e = cache.get(cle);
    if (!e) { const r = n === undefined ? { out: TAPE[nom](sr), juste: 1 } : CORDES[nom] ? pincer(CORDES[nom], hz(base), sr) : frapper(LAMES[nom], hz(base), sr); let m = 1e-6; for (const x of r.out) m = Math.max(m, Math.abs(x)); const L = r.out.length; for (let i = 0; i < L; i++) r.out[i] *= Math.min(1, (L - i) / (sr * .05)) / m; const b = ctx.createBuffer(1, L, sr); b.copyToChannel(r.out, 0); cache.set(cle, e = { b, juste: r.juste }); }
    return [e.b, n === undefined ? 1 : 2 ** ((n - base) / 12) / e.juste];
  };
  const sortir = (G, p, mouille = 1) => { const ctx = contexte(), pan = cote(p); pan.connect(G.g); if (mouille) { const e = ctx.createGain(); e.gain.value = mouille; pan.connect(e).connect(G.echo); } return pan; };

  // ---------- Les instruments à souffle et à archet : un son tenu, qui vibre et qui respire ----------
  const scie = n => Array.from({ length: n }, (_, i) => 1 / (i + 1));
  const TENUS = {
    shakuhachi: { h: [1, .16, .12, .04], air: .55, vibre: .018, vite: 4.6, monte: .09, glisse: -1.3 }, flute: { h: [1, .32, .10, .05], air: .16, vibre: .008, vite: 5.2, monte: .05 }, bec: { h: [1, .10, .14, .03], air: .07, vibre: .003, vite: 5, monte: .025 }, pan: { h: [1, .06, .20, .03], air: .7, vibre: .006, vite: 5, monte: .03 }, ney: { h: [1, .55, .38, .12, .05], air: .5, vibre: .014, vite: 5, monte: .08, glisse: -.6 }, dizi: { h: [1, .7, .52, .36, .2, .1], air: .16, vibre: .012, vite: 6, monte: .035, glisse: -.5 }, natif: { h: [1, .22, .22, .06], air: .4, vibre: .016, vite: 4.8, monte: .06, glisse: -.8 },
    cor: { h: [1, .85, .6, .38, .2, .1, .05], air: .02, vibre: .002, vite: 4, monte: .10, coupe: 1400 }, clarinette: { h: [1, .04, .62, .04, .34, .03, .16, .02, .08], air: .04, vibre: .003, vite: 5, monte: .04 }, harmonica: { h: [1, .7, .62, .5, .4, .28, .2], air: .08, vibre: .012, vite: 5.4, monte: .05, voix: 2, large: 6 }, accordeon: { h: [1, .6, .5, .42, .3, .22, .14, .1], air: .01, vibre: 0, vite: 5, monte: .05, voix: 3, large: 13 }, orgue: { h: [1, .6, .1, .4, .04, .1, .02, .16], air: .03, vibre: 0, vite: 5, monte: .05, voix: 2, large: 3 },
    saxo: { h: [1, .72, .58, .5, .36, .28, .2, .12, .08], air: .16, vibre: .010, vite: 5, monte: .05, glisse: -.6, coupe: 2300 }, trompette: { h: [.6, .85, 1, .8, .6, .44, .3, .2, .12, .07], air: .05, vibre: .006, vite: 5.4, monte: .035, coupe: 3000 },
    violon: { h: scie(16), air: .03, vibre: .008, vite: 5.8, monte: .08, coupe: 3600 }, erhu: { h: [1, .8, .5, .6, .35, .2, .12, .08], air: .05, vibre: .014, vite: 6, monte: .07, glisse: -.9, coupe: 3000 }, violoncelle: { h: scie(14), air: .03, vibre: .006, vite: 5.2, monte: .11, coupe: 1900 }, cordes: { h: scie(12), air: 0, vibre: .004, vite: 5, monte: .35, coupe: 2100, voix: 3, large: 9 }, choeur: { h: [1, .5, .26, .12, .05], air: .03, vibre: .006, vite: 4.6, monte: .5, coupe: 1500, voix: 3, large: 12 }, scie: { h: [1, .02], air: 0, vibre: .013, vite: 5.6, monte: .12, glisse: -.7 },
  }, ondes = new Map();
  const tenir = (G, nom, { n, t, long, v, p, de }) => {
    const ctx = contexte(), k = TENUS[nom], f = hz(n), pan = sortir(G, p, .9), g = ctx.createGain(), fin = t + long; let onde = ondes.get(nom); if (!onde) ondes.set(nom, onde = ctx.createPeriodicWave(new Float32Array(k.h.length + 1), Float32Array.from([0, ...k.h]), { disableNormalization: false }));
    const monte = Math.min(k.monte, long * .4), lache = Math.min(.5, Math.max(.06, k.monte)); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + monte); g.gain.linearRampToValueAtTime(v * .82, Math.max(t + monte + .01, fin - lache * .4)); g.gain.linearRampToValueAtTime(0, fin + lache);
    let bout = g; if (k.coupe) { const fi = ctx.createBiquadFilter(); fi.type = 'lowpass'; fi.frequency.value = Math.max(k.coupe, f * 1.5); fi.Q.value = .4; g.connect(fi); bout = fi; } bout.connect(pan);
    const lfo = k.vibre ? ctx.createOscillator() : null, prof = ctx.createGain(); if (lfo) { lfo.frequency.value = k.vite * au(.94, 1.06); prof.gain.setValueAtTime(0, t); prof.gain.linearRampToValueAtTime(0, t + Math.min(.22, long * .4)); prof.gain.linearRampToValueAtTime(f * k.vibre, t + Math.min(.8, long * .9)); lfo.connect(prof); G.jouer(lfo, t, fin + lache + .05); }
    const voix = k.voix || 1; for (let i = 0; i < voix; i++) { const o = ctx.createOscillator(), a = ctx.createGain(); o.setPeriodicWave(onde); a.gain.value = 1 / Math.sqrt(voix); const depart = de ? hz(de) : k.glisse ? f * 2 ** (k.glisse / 12) : f; o.frequency.setValueAtTime(depart, t); o.frequency.exponentialRampToValueAtTime(f, t + (de ? .09 : .07)); if (voix > 1) o.detune.value = (i - (voix - 1) / 2) * (k.large || 8); if (lfo) prof.connect(o.frequency); o.connect(a).connect(g); G.jouer(o, t, fin + lache + .05); }
    if (k.air) { const s = ctx.createBufferSource(), fi = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = bruit(); s.loop = true; fi.type = 'bandpass'; fi.frequency.value = Math.min(6000, f * 2.2); fi.Q.value = 1.1; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(k.air * v * 1.5, t + .03); a.gain.linearRampToValueAtTime(k.air * v * .5, t + Math.min(.25, long * .5)); a.gain.linearRampToValueAtTime(0, fin + .05); s.connect(fi).connect(a).connect(pan); G.jouer(s, t, fin + .1); }
  };

  // Une note de n'importe quel instrument, ou un coup de percussion (sans n).
  const jouer = (G, nom, { n, t, long = 1, v = .1, p = 0, de, echo = .8 }) => {
    if (TENUS[nom]) return tenir(G, nom, { n, t, long, v: v * .8, p, de });
    const ctx = contexte(), [b, r] = echantillon(nom, n), s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = r; g.gain.setValueAtTime(v, t);
    const k = CORDES[nom]; if (k?.plie && long > .5 && Math.random() < k.plie) { const d = parmi([1, 2]), a = t + Math.min(.32, long * .35); s.playbackRate.setValueAtTime(r, a); s.playbackRate.linearRampToValueAtTime(r * 2 ** (d / 12), a + .09); s.playbackRate.setValueAtTime(r * 2 ** (d / 12), a + .2); s.playbackRate.linearRampToValueAtTime(r, a + .34); }  // la main gauche appuie sur la corde
    let fin = t + b.duration / r; if (n !== undefined && (nom === 'piano' || nom === 'clavecin' || nom === 'basse' || nom === 'feltpiano' || nom === 'tackpiano' || k?.etouffe)) { fin = Math.min(fin, t + long + .35); g.gain.setValueAtTime(v, Math.max(t, fin - .35)); g.gain.linearRampToValueAtTime(0, fin); }
    s.connect(g).connect(sortir(G, p, echo)); G.jouer(s, t, fin + .02);
  };

  // ---------- Le compositeur ----------
  // ton : la note de repos. gamme : les écarts permis. temps : battements par mesure. accords : un degré par mesure.
  // parties : { jeu, role, v, oct, p, … } avec les rôles melodie, arpege, accords, basse, bourdon, tenue et rythme.
  const air = (G, { ton = 60, gamme, tempo = 70, temps = 4, accords = [0], triade = gamme.length > 5 ? [0, 2, 4] : [0, 2, 3], parties, phrase = 8, silence = 2, swing = 0, entree = .6, libre = .012 }) => {
    const L = gamme.length, note = d => ton + 12 * Math.floor(d / L) + gamme[((d % L) + L) % L], b = 60 / tempo, etats = parties.map(() => ({})); let quand = 0, m = 0;
    const tirer = (reste, choix) => { const r = []; while (reste > .01) { const c = choix.filter(x => x <= reste + .01); const x = c.length ? parmi(c) : reste; r.push(x); reste -= x; } return r; };
    // Une phrase : un motif, sa réponse, un écart, et le retour à la note de repos.
    const composer = P => {
      const choix = P.valeurs || [.5, 1, 1, 1.5, 2], amb = P.amb || 9, cellule = () => tirer(temps, choix).map(d => [d, parmi([-1, -1, 1, 1, 0, 2, -2, P.saut ? 3 : 1])]), A = cellule(), B = cellule(), C = cellule(), plan = [A, B, A, C, A, B, C].slice(0, phrase - 1), ph = []; let d = parmi([0, 2, triade[2]]);
      plan.forEach((cel, i) => { let q = 0; const acc = accords[i % accords.length], mes = []; for (const [l, pas] of cel) { d += pas; if (d > amb) d -= 3; if (d < (P.bas ?? -2)) d += 3; if (q % 2 < .01) { let mieux = d, e = 9; for (let k = d - 2; k <= d + 2; k++) { const w = (((k - acc) % L) + L) % L; if (triade.some(z => z % L === w) && Math.abs(k - d) + (k === d ? 0 : .1) < e) { e = Math.abs(k - d); mieux = k; } } d = mieux; } const tu = Math.random() < (P.repos ?? .12) && q > 0; mes.push([q, l, tu ? null : d]); q += l; } ph.push(mes); });
      ph.push([[0, temps * .9, d > L * .7 ? L : 0]]); return ph;
    };
    const mesure = t0 => {
      const acc = accords[m % accords.length], quandEst = q => t0 + (swing && Math.abs(q % 1 - .5) < .01 ? q + swing : q) * b + au(-libre, libre) + libre;
      parties.forEach((P, i) => {
        const E = etats[i], v = (P.v ?? .08), p = P.p ?? 0, o = (P.oct || 0) * 12, dire = (n, q, l, f = 1, plus) => jouer(G, P.jeu, { n: n + o, t: quandEst(q), long: l * b * (P.lie ?? .95), v: v * f * au(.82, 1.08), p, echo: P.echo, ...plus });
        if (m < (P.apres || 0)) return;
        if (P.role === 'melodie') {
          const cycle = phrase + (P.silence ?? silence), k = (m - (P.apres || 0) + (P.decale || 0)) % cycle; if (!k || !E.ph) E.ph = E.ph && Math.random() < .5 ? E.ph : composer(P); const mes = E.ph[k]; if (!mes) return;
          for (const [q, l, d] of mes) { if (d === null) continue; const n = note(d); if (P.tremble) { const c = Math.max(1, Math.round(l * b * P.tremble)); for (let x = 0; x < c; x++) jouer(G, P.jeu, { n: n + o, t: quandEst(q) + x / P.tremble, long: 1 / P.tremble, v: v * au(.6, .95) * (x ? .8 : 1), p, echo: P.echo }); continue; }
            if (P.orne && Math.random() < P.orne) { const g = note(d + parmi([1, 1, -1])); if (TENUS[P.jeu]) { dire(n, q, l, q % 2 ? .88 : 1, { de: g + o }); continue; } dire(g, q, .12, .6); jouer(G, P.jeu, { n: n + o, t: quandEst(q) + .075, long: l * b, v: v * au(.85, 1.05), p, echo: P.echo }); continue; } dire(n, q, l, q % 2 ? .88 : 1); if (P.double && q % 2 < .01 && Math.random() < P.double) dire(note(d - L), q, l, .6); }
        } else if (P.role === 'arpege') { const ac = [...triade.map(x => acc + x), acc + L, acc + L + triade[1], acc + L + triade[2]], pas = P.pas || .5, mo = P.motif || [0, 1, 2, 3, 2, 1]; for (let q = 0, x = 0; q < temps - .01; q += pas, x++) if (Math.random() > (P.trous || 0)) dire(note(ac[mo[(x + (P.suite ? m * Math.round(temps / pas) : 0)) % mo.length]]), q, P.tenu || pas * 2, x ? .85 : 1); }
        else if (P.role === 'accords') { if (Math.random() < (P.trous || 0)) return; for (const q of P.sur || [0]) triade.forEach((x, k) => jouer(G, P.jeu, { n: note(acc + x + (P.renverse && k < P.renverse ? L : 0)) + o, t: quandEst(q) + k * (P.etale ?? .02), long: (P.long || 1) * b, v: v * au(.8, 1.05), p, echo: P.echo })); }
        else if (P.role === 'basse') { (P.sur || [0]).forEach((q, k) => { if (k && Math.random() < (P.trous || 0)) return; dire(note(acc + (P.marche ? [0, 2, 4, 5][k % 4] : k % 2 ? triade[2] - (P.haut ? 0 : L) : 0)), q, P.long || 1.5, k ? .85 : 1); }); }
        else if (P.role === 'bourdon') { (P.sur || [0]).forEach((q, k) => dire(ton + (P.notes || [0, 7])[k % (P.notes || [0, 7]).length], q, P.long || temps, k ? .8 : 1)); }
        else if (P.role === 'tenue') { if (m % (P.tous || 1)) return; triade.slice(0, P.voix || 3).forEach((x, k) => jouer(G, P.jeu, { n: note(acc + x) + o, t: quandEst(0) + k * .04, long: temps * b * (P.tous || 1), v: v * (k ? .8 : 1), p: p + (k - 1) * .3 })); }
        else if (P.role === 'rythme') { if (P.tous && m % P.tous) return; for (const [q, coup, f = 1, chance = 1] of P.coups) if (Math.random() < chance) jouer(G, coup, { t: quandEst(q), v: v * f * au(.8, 1.1), p: p + (P.large ? au(-P.large, P.large) : 0), echo: P.echo ?? .5 }); }
      }); m++;
    };
    G.souvent(() => { const t = contexte().currentTime; if (quand < t) quand = t + (m ? .05 : entree); while (quand < t + 1.3) { mesure(quand); quand += temps * b; } }, .4, .4, .05);
  };
  return { air, jouer, echantillon, CORDES, LAMES, TENUS, TAPE };
};
