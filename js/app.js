// Relie la page au moteur : choix de la création, couleur, variations et code affiché.
{
const $ = id => document.getElementById(id);
const toile = $('toile'), code = $('code');
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FIN = 6;                                   // instant où la fleur est entièrement ouverte
let creation = CREATIONS[0], palette = 'rose', graine = 0, debut = performance.now(), force = null;

let moteur = null;
try { moteur = Moteur.creer(toile); if (moteur) moteur.charger(creation); } catch (e) { console.error(e); moteur = null; }
if (!moteur) { toile.hidden = true; toile.style.display = 'none'; $('erreur').hidden = false; }

const choix = (hote, nom, liste, actif, quand) => {
  for (const [id, texte, teinte] of liste) {
    const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span');
    l.className = 'choix'; i.type = 'radio'; i.name = nom; i.id = nom + '-' + id; i.checked = id === actif;
    if (teinte) { const b = document.createElement('b'); b.style.background = `rgb(${teinte.map(x => Math.min(255, x * 330)).join()})`; s.append(b); }
    s.append(texte); l.append(i, s); hote.append(l);
    i.addEventListener('change', () => quand(id));
  }
};
const rejouer = () => { debut = performance.now(); if (calme) image(); };
const couleurs = () => {
  $('couleurs').replaceChildren();
  choix($('couleurs'), 'couleur', Object.entries(creation.palettes).map(([id, p]) => [id, p.nom, p.rose]), palette, id => { palette = id; if (calme) image(); });
};
choix($('creations'), 'creation', CREATIONS.map(c => [c.id, c.nom]), creation.id, id => {
  creation = CREATIONS.find(c => c.id === id); palette = Object.keys(creation.palettes)[0]; graine = 0;
  moteur?.charger(creation); couleurs(); ecrire.depart(); rejouer();
});
couleurs();

$('generer').addEventListener('click', () => { graine = 1 + Math.floor(Math.random() * 1e6); $('origine').hidden = false; rejouer(); });
$('origine').addEventListener('click', () => { graine = 0; $('origine').hidden = true; $('generer').focus(); rejouer(); });
$('rejouer').addEventListener('click', rejouer);
$('voirCode').addEventListener('change', e => { $('scene').classList.toggle('seul', !e.target.checked); });

// Le vrai code de la création, qui s'écrit ligne après ligne.
const ecrire = (() => {
  let lignes, n, k;
  const MOTS = /(\/\/.*)|\b(\d*\.?\d+)\b|\b(vec[234]|float|int|mat2|void|uniform|in|out)\b|\b(return|for|if|const|smoothstep|mix|normalize|cross|cos|sin|exp|pow|max|abs|fbm)\b/g;
  const remplir = (div, num, txt) => {
    const i = document.createElement('i'); i.textContent = num; div.replaceChildren(i);
    let p = 0;
    for (const m of txt.matchAll(MOTS)) {
      const s = document.createElement('span'); s.className = m[1] ? 'c' : m[2] ? 'n' : m[3] ? 't' : 'm'; s.textContent = m[0];
      div.append(txt.slice(p, m.index), s); p = m.index + m[0].length;
    }
    div.append(txt.slice(p));
  };
  const ligne = () => { const d = document.createElement('div'); code.append(d); while (code.children.length > 22) code.firstChild.remove(); return d; };
  return {
    depart() {
      lignes = creation.source.split('\n').filter(l => l.trim() && !/^#version|^precision/.test(l)); code.replaceChildren();
      for (n = 0; n < 14; n++) remplir(ligne(), n + 1, lignes[n]);
      k = 0;
    },
    avancer() {
      const txt = lignes[n % lignes.length];
      if (!k) ligne();
      k = Math.min(txt.length, k + 2);
      remplir(code.lastChild, n % lignes.length + 1, txt.slice(0, k));
      if (k >= txt.length) { n++; k = 0; }
    },
  };
})();
ecrire.depart();
if (!calme) setInterval(() => { if (!document.hidden && $('voirCode').checked) ecrire.avancer(); }, 45);

const taille = () => {
  const d = Math.min(devicePixelRatio || 1, 2), l = Math.max(1, Math.round(toile.clientWidth * d)), h = Math.round(l * creation.hauteur / creation.largeur);
  if (toile.width !== l || toile.height !== h) { toile.width = l; toile.height = h; }
};
const image = () => {
  if (!moteur) return;
  taille();
  moteur.rendre(force ?? (calme ? FIN : (performance.now() - debut) / 1000), { palette, graine });
};
new ResizeObserver(() => { if (calme || force !== null) image(); }).observe(toile);
const boucle = () => { if (force === null) image(); if (!calme) requestAnimationFrame(boucle); };
boucle();

// Pour vérifier une image précise depuis la console : figer(4.5), puis figer(null).
window.figer = (t, options = {}) => { force = t; if (options.palette) palette = options.palette; if (options.graine !== undefined) graine = options.graine; image(); };
}
