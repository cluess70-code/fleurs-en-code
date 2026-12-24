// Le micro et la caméra, seulement si le visiteur les allume. Tout est calculé ici, dans son navigateur : rien n'est enregistré ni envoyé.
window.Sens = (() => {
  const refus = (e, quoi) => e && e.name === 'NotAllowedError' ? `Ton navigateur n’a pas donné accès ${quoi}. Tu peux l’autoriser dans la barre d’adresse, ou continuer à la souris.`
    : e && e.name === 'NotFoundError' ? `Aucun appareil trouvé pour donner accès ${quoi}. Tu peux continuer à la souris.` : `Impossible d’accéder ${quoi} pour l’instant. Tu peux continuer à la souris.`;
  const ouvrir = options => navigator.mediaDevices ? navigator.mediaDevices.getUserMedia(options) : Promise.reject(new Error('indisponible'));
  const couper = flux => flux && flux.getTracks().forEach(p => p.stop());

  // Souffle : un bruit fort et sans note. Une voix a des harmoniques bien séparées, un souffle non.
  const micro = async ({ souffle, niveau, fin }) => {
    let flux; try { flux = await ouvrir({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); } catch (e) { throw new Error(refus(e, 'au micro')); }
    const audio = new (window.AudioContext || window.webkitAudioContext)(), a = audio.createAnalyser(); a.fftSize = 2048; a.smoothingTimeConstant = .35;
    audio.createMediaStreamSource(flux).connect(a); audio.resume();
    const onde = new Float32Array(a.fftSize), raies = new Float32Array(a.frequencyBinCount); let fond = .008, bruit = .4, depuis = 0, actif = true;
    const ecouter = () => {
      if (!actif) return; a.getFloatTimeDomainData(onde); a.getFloatFrequencyData(raies);
      let s = 0; for (const v of onde) s += v * v; const force = Math.sqrt(s / onde.length); fond += (force - fond) * (force < fond ? .2 : .0015);
      let plat = 0, n = 0; for (let b = 8; b < 68; b += 12) { let somme = 0, log = 0; for (let i = b; i < b + 12; i++) { const p = 10 ** (Math.max(-140, raies[i]) / 10); somme += p; log += Math.log(p); } plat += Math.exp(log / 12) / (somme / 12); n++; }
      bruit += (plat / n - bruit) * .25; const seuil = Math.max(.022, fond * 3), oui = force > seuil && bruit > .66, maintenant = performance.now();
      if (!oui) depuis = 0; else depuis ||= maintenant; const v = oui ? Math.min(1, (force - seuil) / .12 + .25) : 0; niveau(v); if (depuis && maintenant - depuis > 110) souffle(v);
    }, tic = setInterval(ecouter, 33);
    const arreter = () => { if (!actif) return; actif = false; clearInterval(tic); couper(flux); audio.close(); niveau(0); fin(); }; flux.getAudioTracks()[0].addEventListener('ended', arreter); return arreter;
  };

  // Main : on compare deux images de la caméra, en tout petit, et on suit le centre de ce qui a bougé.
  const camera = async ({ bouge, geste, fin, apercu }) => {
    let flux; try { flux = await ouvrir({ video: { width: { ideal: 320 }, height: { ideal: 240 }, facingMode: 'user' } }); } catch (e) { throw new Error(refus(e, 'à la caméra')); }
    const film = document.createElement('video'); film.muted = film.playsInline = true; film.srcObject = flux; await film.play().catch(() => {});
    const L = 48, H = 36, petit = document.createElement('canvas'), c = petit.getContext('2d', { willReadFrequently: true }), vue = apercu.getContext('2d'), image = vue.createImageData(L, H); petit.width = L; petit.height = H; apercu.width = L; apercu.height = H; vue.clearRect(0, 0, L, H);
    let hier = null, x = .5, y = .5, la = 0, repos = 0, actif = true; const chaud = new Float32Array(L * H);
    const regarder = () => {
      if (!actif || film.readyState < 2) return; c.setTransform(-1, 0, 0, 1, L, 0); c.drawImage(film, 0, 0, L, H); const d = c.getImageData(0, 0, L, H).data, gris = new Float32Array(L * H); let moyen = 0;
      for (let i = 0; i < gris.length; i++) { gris[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11; if (hier) moyen += gris[i] - hier[i]; } moyen /= gris.length;
      let m = 0, sx = 0, sy = 0; if (hier) for (let i = 0; i < gris.length; i++) { const v = Math.max(0, Math.abs(gris[i] - hier[i] - moyen) - 16), px = i % L, py = Math.floor(i / L); chaud[i] = Math.max(chaud[i] * .82, Math.min(1, v / 40)); m += v; sx += v * px; sy += v * py; } hier = gris;
      const part = m / (gris.length * 40), t = performance.now(); if (m > 260) { const k = Math.min(.55, .12 + part * 6); x += (sx / m / L - x) * k; y += (sy / m / H - y) * k; la += (1 - la) * .25; } else la *= .985;
      const X = Math.max(0, Math.min(1, (x - .5) * 1.35 + .5)), Y = Math.max(0, Math.min(1, (y - .5) * 1.35 + .5)); bouge(X, Y, la); if (part > .07 && t - repos > 1300) { repos = t; geste(X, Y); }
      const o = image.data; for (let i = 0; i < gris.length; i++) { const v = gris[i] * .55, h = chaud[i] * 200, w = Math.hypot(i % L - x * L, Math.floor(i / L) - y * H) < 2.2 ? 255 * la : 0; o[i * 4] = v + h + w; o[i * 4 + 1] = v * .95 + h * .75 + w; o[i * 4 + 2] = v * .9 + h * .45 + w; o[i * 4 + 3] = 255; } vue.putImageData(image, 0, 0);
    }, tic = setInterval(regarder, 40);
    const arreter = () => { if (!actif) return; actif = false; clearInterval(tic); couper(flux); film.srcObject = null; bouge(.5, .5, 0); fin(); }; flux.getVideoTracks()[0].addEventListener('ended', arreter); return arreter;
  };
  return { micro, camera };
})();
