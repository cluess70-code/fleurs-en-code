// Le titre de l'entrée, écrit avec les mêmes caractères lumineux que les images. Il s'écarte sous la souris.
window.Titre = (() => {
  const RAMPE = [...'·-~:=+≡*#■'], N = RAMPE.length;
  function dessiner(toile, lignes, calme) {
    const c = toile.getContext('2d'), planche = document.createElement('canvas'), souris = [-1e4, -1e4], lisse = [-1e4, -1e4];
    let cases = [], cw = 6, ch = 7.6, force = 0, but = 0, debut = 0, vu = false, ouvert = false, dernier = 0;
    const preparer = () => {
      const W = toile.clientWidth, d = Math.min(devicePixelRatio || 1, 2); if (!W) return; toile.style.aspectRatio = ''; let H = toile.clientHeight; cw = lignes.length > 1 ? Math.max(3.4, W / 178) : Math.max(2, W / 330); ch = cw * 1.28;
      const t = document.createElement('canvas'); t.width = W; t.height = H; let x = t.getContext('2d', { willReadFrequently: true });
      x.textBaseline = 'alphabetic'; x.font = '800 100px "Mona Titre", sans-serif';
      const large = Math.max(...lignes.map(l => x.measureText(l).width)), taille = 100 * W * .985 / large; x.font = `800 ${taille}px "Mona Titre", sans-serif`;
      // Sur téléphone, la toile s'allonge si la dernière ligne la dépasse : le bas des lettres reste toujours entier.
      const bas = Math.ceil(taille * (.80 + (lignes.length - 1) * .86) + taille * .03 + 2 * ch);
      if (matchMedia('(max-width: 820px)').matches && bas > H) { H = bas; toile.style.aspectRatio = `${W} / ${H}`; const f = x.font; t.height = H; x = t.getContext('2d'); x.textBaseline = 'alphabetic'; x.font = f; }
      toile.width = W * d; toile.height = H * d;
      lignes.forEach((l, i) => x.fillText(l, 0, taille * (.80 + i * .86)));
      const px = x.getImageData(0, 0, W, H).data; cases = [];
      for (let y = 0; y < H - ch; y += ch) for (let u = 0; u < W - cw; u += cw) {
        let s = 0; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) s += px[((Math.min(H - 1, Math.round(y + (j + .5) * ch / 3))) * W + Math.min(W - 1, Math.round(u + (i + .5) * cw / 3))) * 4 + 3];
        if (s > 230) cases.push({ x: u, y, e: s / 2295, h: Math.random() });
      }
      const gw = Math.ceil(cw * d), gh = Math.ceil(ch * d); planche.width = gw * N; planche.height = gh; const p = planche.getContext('2d');
      p.fillStyle = getComputedStyle(toile).color; p.textAlign = 'center'; p.textBaseline = 'middle'; p.font = `bold ${gh}px Consolas, Menlo, "DejaVu Sans Mono", monospace`;
      RAMPE.forEach((r, i) => r === '■' ? p.fillRect(i * gw, 0, gw - .12 * gw, gh * .88) : p.fillText(r, (i + .5) * gw, gh * .54, gw * 1.3));
      toile.d = d; toile.gw = gw; toile.gh = gh;
    };
    const image = maintenant => {
      if (!cases.length) return; const { d, gw, gh } = toile, t = (maintenant - debut) / 1000;
      c.clearRect(0, 0, toile.width, toile.height); force += (but - force) * .08; for (const i of [0, 1]) lisse[i] += (souris[i] - lisse[i]) * .16;
      const R = toile.clientWidth * .15;
      for (const q of cases) {
        const ne = calme ? 1 : Math.min(1, Math.max(0, (t - q.x / toile.clientWidth * 1.1 - q.h * .5) * 2.2)); if (!ne) continue;
        let v = q.e * ne * (.91 + .09 * Math.sin(t * (.6 + q.h) + q.h * 40)), x = q.x, y = q.y;
        if (force > .01) { const a = x - lisse[0], b = y - lisse[1], r = Math.hypot(a, b), f = Math.max(0, 1 - r / R) ** 2 * force; v *= 1 - f * .85; x += a / (r + 1) * f * 34; y += b / (r + 1) * f * 34; }
        c.drawImage(planche, Math.max(0, Math.min(N - 1, Math.round(v * (N - 1)))) * gw, 0, gw, gh, x * d, y * d, gw, gh);
      }
    };
    const boucle = m => { requestAnimationFrame(boucle); if (!vu || document.hidden || !toile.clientWidth || m - dernier < 24) return; dernier = m; image(m); };
    const lancer = () => { preparer(); debut = performance.now(); if (calme) image(debut + 9000); else requestAnimationFrame(boucle); };
    document.fonts.load('800 100px "Mona Titre"').then(lancer, lancer);
    let l0 = 0; new ResizeObserver(() => { if (toile.clientWidth && toile.clientWidth !== l0) { l0 = toile.clientWidth; preparer(); if (calme) image(debut + 9000); } }).observe(toile);
    new IntersectionObserver(e => { vu = e[0].isIntersecting; if (vu && !ouvert) { ouvert = true; debut = performance.now(); } }).observe(toile);
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || !vu) return; const b = toile.getBoundingClientRect(), p = [e.clientX - b.left, e.clientY - b.top], dans = p[0] > -40 && p[1] > -40 && p[0] < b.width + 40 && p[1] < b.height + 40;
      if (dans && !but && force < .05) lisse.splice(0, 2, ...p); if (dans) souris.splice(0, 2, ...p); but = dans ? 1 : 0;
    }, { passive: true });
  }
  return { dessiner };
})();
