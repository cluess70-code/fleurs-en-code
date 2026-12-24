// Relie la page au moteur : la galerie, la page de chaque création et les interactions.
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

// ---------- La galerie : quatre salles de trois créations, chacune avec la couleur de ses murs ----------
const SALLES = [
  { id: 'jardin', nom: 'Le jardin', mur: '#5a1240', phrase: 'Ce qui pousse, éclôt et s’envole.', ids: ['lys', 'papillon', 'cerisier'] },
  { id: 'eau', nom: 'L’eau', mur: '#00474f', phrase: 'De l’étang jusqu’aux grands fonds.', ids: ['koi', 'baleine', 'meduse'] },
  { id: 'ciel', nom: 'Le ciel', mur: '#24288a', phrase: 'En levant les yeux, de plus en plus loin.', ids: ['aurore', 'terre', 'galaxie'] },
  { id: 'nuit', nom: 'La nuit', mur: '#6b1019', phrase: 'Ce qui ne se montre qu’après le coucher du soleil.', ids: ['dragon', 'renard', 'artifice'] },
];
const ENTREE = '#4f0d1a', salleDe = c => SALLES.find(s => s.ids.includes(c.id)) || SALLES[0];
CREATIONS.sort((a, b) => SALLES.flatMap(s => s.ids).indexOf(a.id) - SALLES.flatMap(s => s.ids).indexOf(b.id));
const peindre = mur => { document.documentElement.style.setProperty('--mur', mur); document.querySelector('meta[name=theme-color]').content = mur; };
const el = (nom, classe, texte) => { const e = document.createElement(nom); if (classe) e.className = classe; if (texte) e.textContent = texte; return e; };
const pastille = (c, p) => `rgb(${(p.rose || p[c.pastille || 'b']).map(x => Math.min(255, Math.round(x * 290))).join()})`;
const photo = c => { const i = new Image(576, 632); i.src = image(c); i.alt = ''; return i; };

// Un cadre peut accueillir la toile animée : la grande image de l'entrée, puis les douze de la galerie.
const cadres = []; const voulue = {};
const accrocher = (c, boite) => {
  const k = { c, boite }; cadres.push(k); boite.append(photo(c)); boite.style.setProperty('--teinte', c.teinte);
  boite.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { touche = performance.now(); animer(k); } });
  boite.addEventListener('focus', () => { touche = performance.now(); animer(k); });
  return k;
};
accrocher(trouver('dragon'), $('vedette'));
for (const s of SALLES) {
  const lien = el('a', '', s.nom), sec = el('section', 'salle'), tete = el('header'), h = el('h2', '', s.nom), rang = el('div', 'rang');
  lien.href = '#' + s.id; $('salles').append(lien); sec.id = s.id; sec.dataset.mur = s.mur; h.tabIndex = -1; tete.append(h, el('p', '', s.phrase)); sec.append(tete, rang);
  for (const c of s.ids.map(trouver)) {
    const carte = el('article'), a = el('a', 'image'), cartel = el('div', 'cartel'), h3 = el('h3', '', c.nom), tons = el('div', 'tons');
    a.href = '#' + c.id; a.append(el('span', 'envie', c.envie)); const k = accrocher(c, a);
    // Les pastilles essaient une couleur directement sur le mur.
    for (const [id, p] of Object.entries(c.palettes)) {
      const b = el('button'); b.style.setProperty('--ton', pastille(c, p)); b.title = p.nom; b.setAttribute('aria-label', `${c.nom} : ${p.nom}`); b.setAttribute('aria-pressed', id === Object.keys(c.palettes)[0]);
      b.addEventListener('click', () => { voulue[c.id] = id; for (const x of tons.children) x.setAttribute('aria-pressed', x === b); touche = performance.now(); if (vive !== k) animer(k); palette = id; if (calme) rendre(); });
      tons.append(b);
    }
    cartel.append(h3, tons, el('p', '', c.astuce)); carte.append(a, cartel); rang.append(carte);
  }
  $('galerie').append(sec);
}
const cadreDe = c => cadres.findLast(k => k.c === c);

let touche = -1e9, vive = null;
// Le cadre survolé s'anime : la même toile passe d'un cadre à l'autre.
const animer = k => {
  if (enPage || vive === k) return;
  if (vive) vive.boite.classList.remove('vive');
  vive = k; k.boite.classList.add('vive');
  toile.style.display = 'none';
  if ((calme && !voulue[k.c.id]) || !charger(k.c, FIN)) return;
  if (voulue[k.c.id]) palette = voulue[k.c.id];
  k.boite.querySelector('img').after(toile); rendre(); toile.style.display = 'block';
};
const visible = k => { const b = k.boite.getBoundingClientRect(), m = (b.top + b.bottom) / 2; return m > 0 && m < innerHeight; };
// Sans survol, les images à l'écran s'animent à tour de rôle.
const tourDeRole = force => {
  if (enPage || calme || document.hidden || (vive && visible(vive) && (force === true || performance.now() - touche < 6000))) return;
  const vues = cadres.filter(visible); if (vues.length) animer(vues[(vues.indexOf(vive) + 1) % vues.length]);
};
setInterval(tourDeRole, 5000);

// Les murs changent de couleur quand on passe d'une salle à l'autre.
let ici = null;
const situer = () => {
  if (enPage) return; let s = null; for (const x of document.querySelectorAll('.salle')) if (x.getBoundingClientRect().top < innerHeight * .55) s = x;
  if (s === ici) return; ici = s; peindre(s ? s.dataset.mur : ENTREE);
  for (const a of $('salles').children) a.toggleAttribute('aria-current', !!s && a.hash === '#' + s.id);
};
let pause = 0;
addEventListener('scroll', () => { situer(); clearTimeout(pause); pause = setTimeout(() => tourDeRole(true), 180); }, { passive: true });
addEventListener('resize', () => { ici = undefined; situer(); });
$('hasard').addEventListener('click', () => { const l = CREATIONS.filter(c => c !== creation); location.hash = l[Math.floor(Math.random() * l.length)].id; });
Titre.dessiner($('titre'), ['Fleurs', 'en code'], calme);

// ---------- Page d'une création ----------
const couleurs = () => {
  $('couleurs').replaceChildren();
  for (const [id, p] of Object.entries(creation.palettes)) {
    const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span'), b = document.createElement('b');
    l.className = 'choix'; i.type = 'radio'; i.name = 'couleur'; i.id = 'couleur-' + id; i.checked = id === palette;
    b.style.background = pastille(creation, p);
    s.append(b, p.nom); l.append(i, s); $('couleurs').append(l);
    i.addEventListener('change', () => { palette = voulue[creation.id] = id; if (calme) rendre(); });
  }
};
const rejouer = () => { debut = performance.now(); if (calme) rendre(); };
const ouvrir = c => {
  enPage = true; if (vive) vive.boite.classList.remove('vive'); vive = null; peindre(salleDe(c).mur); $('retour').textContent = salleDe(c).nom; $('retour').href = '#' + salleDe(c).id;
  for (const a of $('salles').children) a.toggleAttribute('aria-current', a.hash === $('retour').hash);
  $('accueil').hidden = true; $('piece').hidden = false;
  document.documentElement.style.setProperty('--teinte', c.teinte);
  $('nom').textContent = c.nom; $('astuce').textContent = c.astuce || ''; $('generer').textContent = c.autre; $('origine').hidden = true;
  const i = CREATIONS.indexOf(c), n = CREATIONS.length;
  for (const [id, v] of [['avant', CREATIONS[(i + n - 1) % n]], ['apres', CREATIONS[(i + 1) % n]]]) { $(id).textContent = v.nom; $(id).href = '#' + v.id; }
  const ok = charger(c, 0); if (voulue[c.id]) palette = voulue[c.id];
  toile.setAttribute('aria-label', c.nom + ', illustration animée'); $('cadre').append(toile);
  toile.style.display = ok ? 'block' : 'none'; $('cadre').style.backgroundImage = ok ? '' : `url("${image(c)}")`;
  couleurs(); ecrire.depart(); rendre(); scrollTo(0, 0); document.title = c.nom + ' en code';
};
const fermer = salle => {
  const c = creation, etait = enPage; enPage = false; $('piece').hidden = true; $('accueil').hidden = false;
  document.title = 'Fleurs en code'; touche = performance.now(); vive = null; toile.style.display = 'none';
  if (c && etait) for (const [i, x] of [...cadreDe(c).boite.parentNode.querySelectorAll('.tons button')].entries()) x.setAttribute('aria-pressed', Object.keys(c.palettes)[i] === palette);
  const k = c && etait && (!salle || salle.ids.includes(c.id)) && location.hash !== '#' ? cadreDe(c) : null;
  if (salle) $(salle.id).scrollIntoView({ behavior: 'instant' }); else if (k && location.hash) k.boite.scrollIntoView({ block: 'center', behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
  ici = undefined; situer(); animer(k && visible(k) ? k : cadres.find(visible) || cadres[0]);
};
const router = premier => {
  const id = location.hash.slice(1), c = trouver(id), salle = SALLES.find(s => s.id === id);
  if (!c && !enPage && !premier) return;                               // simple défilement dans la galerie
  const agir = () => c ? ouvrir(c) : fermer(salle);
  if (premier || calme || !document.startViewTransition) { agir(); return; }
  // L'image choisie quitte le mur et grandit jusqu'à sa place dans la page.
  const de = enPage ? $('cadre') : (vive && vive.c === c && visible(vive) ? vive : cadreDe(c)).boite; de.style.viewTransitionName = 'image';
  let vers; const tr = document.startViewTransition(() => { de.style.viewTransitionName = ''; agir(); vers = c ? $('cadre') : vive && vive.boite; if (vers) vers.style.viewTransitionName = 'image'; });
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
  const d = Math.min(devicePixelRatio || 1, 1.5) * finesse, l = Math.max(1, Math.round((toile.parentNode.clientWidth || 512) * (enPage ? d : Math.max(d, 1.25)))), h = Math.round(l * 632 / 576);
  if (toile.width !== l || toile.height !== h) { toile.width = l; toile.height = h; }
  for (const i of [0, 1]) souris[i] += (but[i] - souris[i]) * .07;
  if (!prise) { angle[0] += elan[0]; elan[0] *= .95; }
  const t = force ?? (calme ? FIN : Math.max(0, (enBoucle() - debut) / 1000));
  moteur.rendre(t, { palette, graine, souris, angle, clic: [clic[0], clic[1], Math.min(99, (performance.now() - clic[2]) / 1000)] });
}
new ResizeObserver(() => { if (enPage && (calme || force !== null)) rendre(); }).observe($('cadre'));
// Si l'ordinateur peine, on réduit la finesse de l'image plutôt que la fluidité.
const proche = k => { const b = k.boite.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight; };
let avant = 0, lent = 0;
const boucle = maintenant => {
  const dt = maintenant - avant; avant = horloge = maintenant;
  if (dt > 42 && dt < 250 && !document.hidden) lent++; else if (lent) lent -= .5;
  if (lent > 60 && finesse > .6) { finesse -= .2; lent = 0; }
  if (force === null && toile.style.display === 'block' && (enPage || !vive || proche(vive))) rendre();
  requestAnimationFrame(boucle);
};
router(true);
if (!calme) requestAnimationFrame(boucle);
// Prépare les autres créations en douceur, pour que le survol réponde tout de suite.
if (moteur && !calme) CREATIONS.forEach((c, i) => setTimeout(() => { try { moteur.preparer(c); } catch (e) { console.error(c.id, e); } }, 1500 + i * 700));

// Pour vérifier une image précise depuis la console : figer(4.5), puis figer(null).
window.figer = (t, options = {}) => { force = t; if (options.palette) palette = options.palette; if (options.graine !== undefined) graine = options.graine; rendre(); };
}
