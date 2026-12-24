// Les fonds d'écran : la création du moment, redessinée au format exact d'un téléphone, d'une tablette ou d'un ordinateur.
window.Fonds = (() => {
  const LARGEUR = 576, HAUTEUR = 632, CASES = 230, grand = matchMedia('(pointer:coarse)').matches;
  const ecran = () => { const k = Math.min(devicePixelRatio || 1, 3840 / Math.max(screen.width, screen.height)); return [screen.width * k, screen.height * k].map(Math.round); };
  const FORMATS = { ici: ['This screen', ...ecran()], telephone: ['Phone', 1290, 2796], tablette: ['Tablet', 2048, 2732], ordinateur: ['Computer', 2560, 1440], grand: ['4K', 3840, 2160] };
  // Combien la scène dépasse de son cadre, et la taille des caractères, pour remplir l × h.
  const cadrer = (l, h) => { const e = Math.min(l / LARGEUR, h / HAUTEUR), n = Math.max(1, Math.min(2, Math.round(e * LARGEUR / CASES / 3.6 * 2) / 2)); return { cadre: [0, 0, l, h], ecran: [l / (LARGEUR * e), h / (HAUTEUR * e)], detail: [n, n, 0] }; };
  const creer = ({ saisir, dessiner, nom }) => {
    const $ = id => document.getElementById(id), boite = $('fond'), vue = $('apercuFond'), dire = $('noteFond'); let format = 'ici', instant = null, occupe = false;
    const montrer = () => {
      const [, l, h] = FORMATS[format], k = 900 / Math.max(l, h), w = Math.round(l * k), v = Math.round(h * k); vue.style.aspectRatio = `${l}/${h}`; vue.classList.toggle('haut', h > l);
      dessiner(w, v, instant, cadrer(w, v), toile => { vue.width = w; vue.height = v; vue.getContext('2d').drawImage(toile, 0, 0); }); dire.textContent = `${l} × ${h} pixels. Free, for your own screens.`;
    };
    for (const [id, [titre, l, h]] of Object.entries(FORMATS)) {
      const b = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span'), f = document.createElement('i'), k = 26 / Math.max(l, h); b.className = 'choix'; i.type = 'radio'; i.name = 'format'; i.value = id; i.checked = id === format;
      f.style.width = l * k + 'px'; f.style.height = h * k + 'px'; const place = document.createElement('u'); place.append(f); s.append(place, titre); b.append(i, s); $('formats').append(b); i.addEventListener('change', () => { format = id; montrer(); });
    }
    $('autreInstant').addEventListener('click', () => { instant = saisir(); montrer(); });
    $('prendreFond').addEventListener('click', () => {
      if (occupe) return; occupe = true; const [, l, h] = FORMATS[format]; dire.textContent = 'Drawing your wallpaper…';
      // Un court répit laisse le message s'afficher avant le calcul de la grande image.
      setTimeout(() => dessiner(l, h, instant, cadrer(l, h), toile => toile.toBlob(async blob => {
        occupe = false; if (!blob) { dire.textContent = 'This size is too large for your device. Try a smaller one.'; return; }
        const fichier = new File([blob], `${nom()}-${l}x${h}.jpg`, { type: 'image/jpeg' });
        // Au téléphone, le menu de partage permet d'enregistrer l'image dans les photos.
        if (grand && navigator.canShare?.({ files: [fichier] })) { try { await navigator.share({ files: [fichier] }); dire.textContent = 'Saved images can be set as wallpaper from your photos.'; return; } catch (e) { if (e.name === 'AbortError') { dire.textContent = 'Nothing was saved.'; return; } } }
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fichier.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); dire.textContent = 'Saved to your downloads.';
      }, 'image/jpeg', .94)), 60);
    });
    boite.addEventListener('click', e => { if (e.target === boite) boite.close(); });
    return { ouvrir() { instant = saisir(); boite.showModal(); montrer(); }, fermer() { if (boite.open) boite.close(); } };
  };
  return { creer };
})();
