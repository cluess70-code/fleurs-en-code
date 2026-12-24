// Relie la page au moteur : le menu en mosaïque, la page de chaque création et les interactions.
{
const $ = id => document.getElementById(id);
const toile = $('toile'), code = $('code');
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FIN = 9;                                   // instant où toutes les images sont entièrement dessinées
const trouver = id => CREATIONS.find(c => c.id === id);
const image = c => `img/${c.id}.jpg`;

let creation = null, palette = '', graine = 0, debut = performance.now(), force = null, enPage = false, finesse = 1;
const souris = [0, 0], but = [0, 0], angle = [0, 0], elan = [0, 0]; let clic = [0, 0, -1e9], prise = null;

let moteur = null;
try { moteur = Moteur.creer(toile); } catch (e) { console.error(e); }
if (!moteur) $('erreur').hidden = false;

const charger = (c, depart) => {
  creation = c; palette = Object.keys(c.palettes)[0]; graine = 0; debut = performance.now() - depart * 1000;
  angle.fill(0); elan.fill(0); but.fill(0); clic = [0, 0, -1e9];
  if (!moteur) return false;
  try { moteur.charger(c); return true; } catch (e) { console.error(c.id, e); return false; }
};

// ---------- Accueil ----------
const cases = new Map();
for (let r = 0; r < CREATIONS.length; r += 5) {
  const rang = document.createElement('div'); rang.className = 'rang';
  for (const c of CREATIONS.slice(r, r + 5)) {
    const a = document.createElement('a'), i = new Image(), s = document.createElement('span');
    a.className = 'case'; a.href = '#' + c.id; a.style.setProperty('--teinte', c.teinte);
    i.src = image(c); i.alt = ''; i.width = 576; i.height = 632; s.textContent = c.envie;
    a.append(i, s); rang.append(a); cases.set(c.id, a);
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { touche = performance.now(); animer(c); } });
    a.addEventListener('focus', () => { touche = performance.now(); animer(c); });
  }
  $('mosaique').append(rang);
}
let touche = -1e9, vive = null;
// La case survolée s'anime : la même toile passe d'une case à l'autre.
const animer = c => {
  if (enPage || vive === c) return;
  if (vive) cases.get(vive.id).classList.remove('vive');
  vive = c; const a = cases.get(c.id); a.classList.add('vive');
  toile.style.display = 'none';
  if (calme || !charger(c, FIN)) return;
  a.insertBefore(toile, a.lastChild); rendre(); toile.style.display = 'block';
};
// Sans souris, les cases s'animent à tour de rôle, parmi celles qui sont à l'écran.
const tourDeRole = () => {
  if (enPage || calme || document.hidden || performance.now() - touche < 6000) return;
  const vues = CREATIONS.filter(c => { const b = cases.get(c.id).getBoundingClientRect(), m = (b.top + b.bottom) / 2; return m > 0 && m < innerHeight; });
  if (vues.length) animer(vues[(vues.indexOf(vive) + 1) % vues.length]);
};
setInterval(tourDeRole, 4500);
$('hasard').addEventListener('click', () => { const l = CREATIONS.filter(c => c !== vive); location.hash = l[Math.floor(Math.random() * l.length)].id; });

// ---------- Page d'une création ----------
const couleurs = () => {
  $('couleurs').replaceChildren();
  for (const [id, p] of Object.entries(creation.palettes)) {
    const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span'), b = document.createElement('b');
    l.className = 'choix'; i.type = 'radio'; i.name = 'couleur'; i.id = 'couleur-' + id; i.checked = id === palette;
    b.style.background = `rgb(${(p.rose || p[creation.pastille || 'b']).map(x => Math.min(255, Math.round(x * 290))).join()})`;
    s.append(b, p.nom); l.append(i, s); $('couleurs').append(l);
    i.addEventListener('change', () => { palette = id; if (calme) rendre(); });
  }
};
const rejouer = () => { debut = performance.now(); if (calme) rendre(); };
const ouvrir = c => {
  enPage = true; if (vive) cases.get(vive.id).classList.remove('vive'); vive = null;
  $('accueil').hidden = true; $('piece').hidden = false;
  document.documentElement.style.setProperty('--teinte', c.teinte);
  $('nom').textContent = c.nom; $('astuce').textContent = c.astuce || ''; $('generer').textContent = c.autre; $('origine').hidden = true;
  const i = CREATIONS.indexOf(c), n = CREATIONS.length;
  for (const [id, v] of [['avant', CREATIONS[(i + n - 1) % n]], ['apres', CREATIONS[(i + 1) % n]]]) { $(id).textContent = v.nom; $(id).href = '#' + v.id; }
  const ok = charger(c, 0);
  toile.setAttribute('aria-label', c.nom + ', illustration animée'); $('cadre').append(toile);
  toile.style.display = ok ? 'block' : 'none'; $('cadre').style.backgroundImage = ok ? '' : `url("${image(c)}")`;
  couleurs(); ecrire.depart(); rendre(); scrollTo(0, 0); document.title = c.nom + ' en code';
};
const fermer = () => {
  const c = creation; enPage = false; $('piece').hidden = true; $('accueil').hidden = false;
  document.title = 'Fleurs en code'; touche = performance.now();
  vive = null; if (c) { animer(c); cases.get(c.id).scrollIntoView({ block: 'nearest' }); }
};
const router = premier => {
  const c = trouver(location.hash.slice(1)); if (!c && !enPage && !premier) return;
  const agir = () => c ? ouvrir(c) : premier ? animer(CREATIONS[0]) : fermer();
  const cible = () => c ? $('cadre') : cases.get((vive || CREATIONS[0]).id);
  if (premier || calme || !document.startViewTransition) { agir(); return; }
  // L'image choisie grandit jusqu'à sa place dans la page.
  const de = enPage ? $('cadre') : c && cases.get(c.id); if (de) de.style.viewTransitionName = 'image';
  let vers; const tr = document.startViewTransition(() => { if (de) de.style.viewTransitionName = ''; agir(); vers = cible(); vers.style.viewTransitionName = 'image'; });
  tr.finished.finally(() => { if (vers) vers.style.viewTransitionName = ''; });
  tr.ready.catch(() => {});
};
addEventListener('hashchange', () => { router(false); if (enPage) $('nom').focus({ preventScroll: true }); });

$('generer').addEventListener('click', () => { graine = 1 + Math.floor(Math.random() * 990); $('origine').hidden = false; rejouer(); });
$('origine').addEventListener('click', () => { graine = 0; $('origine').hidden = true; $('generer').focus(); rejouer(); });
$('rejouer').addEventListener('click', rejouer);
$('voirCode').addEventListener('change', e => $('scene').classList.toggle('seul', !e.target.checked));

// ---------- Souris et doigt ----------
addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') { but[0] = e.clientX / innerWidth * 2 - 1; but[1] = e.clientY / innerHeight * 2 - 1; }
  if (!prise) return;
  const l = toile.clientWidth || 1, dx = (e.clientX - prise[0]) / l * 3.2, dy = (e.clientY - prise[1]) / l * 2.4;
  prise = [e.clientX, e.clientY]; angle[0] += dx; angle[1] = Math.max(-1.3, Math.min(1.3, angle[1] + dy)); elan[0] = Math.max(-.06, Math.min(.06, dx * .4)); elan[1] = 0;
  if (calme) rendre();
});
toile.addEventListener('pointerdown', e => {
  if (!enPage) return;
  prise = [e.clientX, e.clientY]; elan.fill(0); toile.setPointerCapture(e.pointerId);
  const b = toile.getBoundingClientRect(); clic = [(e.clientX - b.left) / b.width * 576, (e.clientY - b.top) / b.height * 632, performance.now()];
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { prise = null; });

// ---------- Le vrai code de la création, qui s'écrit ligne après ligne ----------
const ecrire = (() => {
  let lignes = [], n = 0, k = 0;
  const MOTS = /(\/\/.*)|\b(\d*\.?\d+)\b|\b(vec[234]|float|int|mat2|void|uniform|in|out|let)\b|\b(return|for|if|const|smoothstep|mix|normalize|cross|cos|sin|exp|pow|max|min|abs|floor|fract|dot|length|fbm|bruit|rot)\b/g;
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
if (!calme) setInterval(() => { if (enPage && !document.hidden && $('voirCode').checked) ecrire.avancer(); }, 45);

// ---------- Boucle ----------
// L'heure de l'image affichée, plus régulière que l'heure du calcul.
let horloge = 0;
function enBoucle() { return Math.max(horloge, performance.now() - 40); }
function rendre() {
  if (!moteur || !creation) return;
  const d = Math.min(devicePixelRatio || 1, 1.5) * finesse, l = enPage ? Math.max(1, Math.round($('cadre').clientWidth * d)) : 768, h = Math.round(l * 632 / 576);
  if (toile.width !== l || toile.height !== h) { toile.width = l; toile.height = h; }
  for (const i of [0, 1]) souris[i] += (but[i] - souris[i]) * .07;
  if (!prise) { angle[0] += elan[0]; elan[0] *= .95; }
  const t = force ?? (calme ? FIN : Math.max(0, (enBoucle() - debut) / 1000));
  moteur.rendre(t, { palette, graine, souris, angle, clic: [clic[0], clic[1], Math.min(99, (performance.now() - clic[2]) / 1000)] });
}
new ResizeObserver(() => { if (enPage && (calme || force !== null)) rendre(); }).observe($('cadre'));
// Si l'ordinateur peine, on réduit la finesse de l'image plutôt que la fluidité.
let avant = 0, lent = 0;
const boucle = maintenant => {
  const dt = maintenant - avant; avant = horloge = maintenant;
  if (dt > 42 && dt < 250 && !document.hidden) lent++; else if (lent) lent -= .5;
  if (lent > 60 && finesse > .6) { finesse -= .2; lent = 0; }
  if (force === null && toile.style.display === 'block') rendre();
  requestAnimationFrame(boucle);
};
router(true);
if (!calme) requestAnimationFrame(boucle);
// Prépare les autres créations en douceur, pour que le survol réponde tout de suite.
if (moteur && !calme) CREATIONS.forEach((c, i) => setTimeout(() => { try { moteur.preparer(c); } catch (e) { console.error(c.id, e); } }, 1500 + i * 700));

// Pour vérifier une image précise depuis la console : figer(4.5), puis figer(null).
window.figer = (t, options = {}) => { force = t; if (options.palette) palette = options.palette; if (options.graine !== undefined) graine = options.graine; rendre(); };
}
