// Relie la page au moteur : la galerie, la page de chaque création et les interactions.
{
const $ = id => document.getElementById(id);
const toile = $('toile'), code = $('code');
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FIN = 9;                                   // instant où toutes les images sont entièrement dessinées
const trouver = id => CREATIONS.find(c => c.id === id);
const image = c => `img/${c.id}.jpg`;

// Une création est froide tant que son code n'est pas arrivé, ou que la carte graphique ne l'a pas préparée : on montre son image en attendant.
const froide = c => !c.preparer || !calme && !moteur.prete(c);
let creation = null, palette = '', vie = 0, graine = 0, debut = performance.now(), force = null, fige = false, enPage = false, finesse = 1, enVisite = false;
const souris = [0, 0], but = [0, 0], angle = [0, 0], tire = [0, 0]; let clic = [0, 0, -1e9], prise = null;

let guide = null;                                // la main vue par la caméra : [x, y, présence]
let moteur = null;
try { moteur = Moteur.creer(toile); } catch (e) { console.error(e); }
Acceleration.prevenir(!moteur);

// Les images peintes à plat n'ont pas de dos : c'est le cadre entier qu'on incline, comme une toile tenue à la main.
const PLATES = new Set(['cerisier', 'saule', 'erable', 'glycine', 'baobab', 'bonsai', 'palmier', 'bouleau', 'sapin', 'vague', 'recif', 'koi', 'aurore', 'trounoir', 'saturne', 'montgolfieres', 'eclipse', 'orage', 'fusee', 'chateau', 'granderoue', 'lanternes', 'phare', 'train', 'ville', 'lucioles', 'campement', 'artifice', 'atelier']);
let penche = null;
const incliner = () => {
  const plat = enPage && creation && PLATES.has(creation.id) && Math.hypot(...angle) > .002, c = plat ? loupe.plein || !toile.closest('.scene') ? toile : toile.parentNode : null; if (penche && penche !== c) penche.style.transform = ''; penche = c;
  const f = plat && loupe.plein ? .4 : 1, g = Math.min(1, Math.hypot(...angle));                    // en plein écran l'image penche moins et grandit un peu : ses bords restent hors de l'écran
  if (c) c.style.transform = `perspective(${Math.round(toile.clientWidth * 2.1)}px) rotateY(${(f * .72 * Math.tanh(angle[0] * .6)).toFixed(4)}rad) rotateX(${(f * -.55 * Math.tanh(angle[1] * .9)).toFixed(4)}rad) scale(${(f < 1 ? 1 + .34 * g : 1 - .07 * g).toFixed(4)})`;
};
// On tient l'œuvre : elle suit le doigt, reste là tant qu'on ne lâche pas, puis revient d'elle-même.
const TOURNE = { terre: .16 };                    // celles qui tournent seules s'arrêtent dans la main
let suivi = 0;
const suivre = () => {
  const n = performance.now(), dt = Math.min(.05, (n - suivi) / 1000), vers = prise ? tire : jeux.angle, k = calme && !vers ? 1 : 1 - Math.exp(-dt * (vers ? 16 : 4.2)); suivi = n; if (prise && prise.bouge) tire[0] -= (TOURNE[creation.id] || 0) * dt;
  for (const i of [0, 1]) { angle[i] += ((vers ? vers[i] : 0) - angle[i]) * k; if (!prise && Math.abs(angle[i]) < 1e-4) angle[i] = 0; } incliner();
};

const loupe = Loupe.creer({ toile, calme, rendre: () => rendre() });
const charger = (c, depart, plusTard) => {
  loupe.remettre(); creation = c; palette = Object.keys(c.palettes)[0]; vie = 0; graine = 0; debut = performance.now() - depart * 1000;
  angle.fill(0); tire.fill(0); incliner(); but.fill(0); clic = [0, 0, -1e9]; prise = null;
  if (!moteur) return false; if (plusTard) return true;
  try { moteur.charger(c); return true; } catch (e) { console.error(c.id, e); return false; }
};

// ---------- La galerie : des salles, chacune avec la couleur de ses murs et une rangée qui défile ----------
VIVANT.pose(CREATIONS);
const SALLES = [
  { id: 'jardin', nom: 'Garden', mur: '#5a1240', phrase: 'Things that grow, bloom and fly away.', ids: ['bouquet', 'lys', 'rose', 'tournesol', 'lotus', 'orchidee', 'coquelicot', 'dahlia', 'pissenlit', 'tulipe', 'papillon'] },
  { id: 'bouquets', nom: 'Bouquets', mur: '#7a2338', phrase: 'Tied by hand like at the florist’s: four with a single flower, six with real pairings. Drag to turn them.', ids: ['bouquet-automne', 'bouquet-corail', 'bouquet-lilas', 'bouquet-pivoines', 'bouquet-soleil', 'bouquet-tulipes', 'bouquet-prune', 'bouquet-roses', 'bouquet-baies', 'bouquet-tournesols'] },
  { id: 'arbres', nom: 'Trees', mur: '#124226', phrase: 'From bonsai to baobab, through the seasons.', ids: ['millenaire', 'cerisier', 'saule', 'erable', 'glycine', 'baobab', 'bonsai', 'palmier', 'bouleau', 'sapin'] },
  { id: 'eau', nom: 'Water', mur: '#00474f', phrase: 'From the pond to the deep sea.', ids: ['barriere', 'baleine', 'tortue', 'vague', 'recif', 'dauphin', 'pieuvre', 'koi', 'hippocampe', 'meduse'] },
  { id: 'paysages', nom: 'Landscapes', mur: '#1d4a63', phrase: 'Ten great places on Earth. Drag to travel all the way around each one.', ids: ['montblanc', 'fuji', 'kilimandjaro', 'mer', 'amazonie', 'sahara', 'canyon', 'fjord', 'halong', 'iguazu'] },
  { id: 'animaux', nom: 'Animals', mur: '#6b1019', phrase: 'Fur, feathers and scales, placed one by one.', ids: ['savane', 'dragon', 'lion', 'renard', 'paon', 'chouette', 'panda', 'elephant', 'ara', 'chat'] },
  { id: 'ciel', nom: 'Sky', mur: '#24288a', phrase: 'Looking up, farther and farther out.', ids: ['systeme', 'montgolfieres', 'saturne', 'aurore', 'eclipse', 'trounoir', 'terre', 'orage', 'fusee', 'galaxie'] },
  { id: 'nuit', nom: 'Night', mur: '#1b1038', phrase: 'Things that only come out after sunset.', ids: ['metropole', 'lanternes', 'chateau', 'granderoue', 'ville', 'train', 'phare', 'campement', 'lucioles', 'artifice'] },
  { id: 'tableaux', nom: 'Paintings', mur: '#3d2412', phrase: 'Nine masterpieces repainted stroke by stroke after the originals, then opened up in 3D.', ids: ['nuit-etoilee', 'grande-vague', 'joconde', 'cri', 'perle', 'baiser', 'stanczyk', 'voyageur', 'soleil-levant'] },
];
// La visite a huit portes : la salle des bouquets n'y est pas encore.
// Les villes n'ont pas de salle dans le musée : elles ne se rencontrent que sur le globe.
const VILLES = { id: 'monde', nom: 'World', mur: '#0d2350', ids: CREATIONS.filter(c => c.ville).map(c => c.id) };
const ENTREE = '#4f0d1a', salleDe = c => [...SALLES, VILLES].find(s => s.ids.includes(c.id)) || SALLES[0];
{ const rang = [...SALLES, VILLES].flatMap(s => s.ids); CREATIONS.sort((a, b) => rang.indexOf(a.id) - rang.indexOf(b.id)); }
const voisines = c => CREATIONS.filter(x => VILLES.ids.includes(x.id) === VILLES.ids.includes(c.id));
let murVoulu = ENTREE; const peindre = voulu => { murVoulu = voulu; const mur = Heure.teinter(voulu); document.documentElement.style.setProperty('--mur', mur); document.querySelector('meta[name=theme-color]').content = mur; };
const el = (nom, classe, texte) => { const e = document.createElement(nom); if (classe) e.className = classe; if (texte) e.textContent = texte; return e; };
const pastille = (c, p) => `rgb(${(p.rose || p[c.pastille || 'b']).map(x => Math.min(255, Math.round(x * 290))).join()})`;
const photo = c => { const i = new Image(576, 632); i.loading = 'lazy'; i.src = image(c); i.alt = ''; return i; };

// Un cadre peut accueillir la toile animée : la grande image de l'entrée, puis toutes celles de la galerie.
const cadres = []; const voulue = {};
const accrocher = (c, boite) => {
  const k = { c, boite }; cadres.push(k); boite.append(photo(c)); boite.style.setProperty('--teinte', c.teinte);
  boite.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { touche = performance.now(); animer(k); } });
  boite.addEventListener('focus', () => { touche = performance.now(); animer(k); });
  return k;
};
// L'entrée montre une création légère à la fois (les pièces maîtresses sont trop lourdes ici : elles figeaient la page), dans un ordre tiré au sort à chaque visite : comment la nommer dans la phrase, et l'endroit du gros plan.
const VEDETTES = { cerisier: ['cherry tree', [185, 210]], meduse: ['jellyfish', [265, 165]], baleine: ['whale', [125, 262]], dragon: ['dragon', [140, 252]], galaxie: ['galaxy', [285, 305]], lanternes: ['sky full of lanterns', [255, 240]], joconde: ['Mona Lisa', [258, 180]], lotus: ['lotus', [300, 330]] };
const tirage = Object.keys(VEDETTES).map(id => [Math.random(), id]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const affiche = accrocher(trouver(tirage[0]), $('vedette'));
const annoncer = c => {
  const [nom] = VEDETTES[c.id]; $('vedette').href = '#' + c.id; $('vedette').setAttribute('aria-label', `Open: ${c.nom}`); $('vedette').style.setProperty('--teinte', c.teinte); $('nomVedette').textContent = c.nom;
  $('phrase').textContent = c.artiste ? `Look closely: this ${nom} is repainted stroke by stroke, then drawn with nothing but characters. Everything is computed before your eyes.` : `Look closely: this ${nom} is made of nothing but characters. No video, no photo. Everything is computed before your eyes.`;
};
annoncer(affiche.c);
// Une carte du mur : l'image, son cœur et son cartel.
const faireCarte = c => {
    const carte = el('article'), a = el('a', 'image'), cartel = el('div', 'cartel'), h3 = el('h3', '', c.nom), tons = el('div', 'tons');
    a.href = '#' + c.id; a.append(el('span', 'envie', c.envie)); const coeur = el('button'); Favoris.bouton(coeur, () => c); if (c.maitresse) a.append(el('span', 'maitresse', 'Masterpiece')); const k = accrocher(c, a);
    // Les pastilles essaient une couleur directement sur le mur.
    for (const [id, p] of Object.entries(c.palettes)) {
      const b = el('button'); b.style.setProperty('--ton', pastille(c, p)); b.title = p.nom; b.setAttribute('aria-label', `${c.nom}: ${p.nom}`); b.setAttribute('aria-pressed', id === Object.keys(c.palettes)[0]);
      b.addEventListener('click', () => { voulue[c.id] = id; for (const x of tons.children) x.setAttribute('aria-pressed', x === b); touche = performance.now(); if (vive !== k) animer(k); palette = id; if (calme) rendre(); });
      tons.append(b);
    }
    cartel.append(h3, tons, el('p', '', c.artiste ? `${c.artiste}, ${c.date}` : c.astuce)); carte.append(a, coeur, cartel); return [carte, k];
};
for (const s of SALLES) {
  const sec = el('section', 'salle'), tete = el('header'), h = el('h2', '', s.nom), rang = el('div', 'rang'), defile = el('div', 'defile');
  sec.id = s.id; sec.dataset.mur = s.mur; h.tabIndex = -1; tete.append(h, el('p', '', s.phrase)); sec.append(tete, defile); defile.append(rang); if (s.ids.length < 3) sec.classList.add('duo');
  for (const c of s.ids.map(trouver)) rang.append(faireCarte(c)[0]);
  // Une flèche de chaque côté fait glisser la rangée, trois images à la fois.
  if (s.ids.length > 3) {
    rang.tabIndex = -1; const fleches = [['gauche', -1, 'Previous images'], ['droite', 1, 'Next images']].map(([cote, sens, nom]) => {
      const b = el('button', 'fleche ' + cote); b.type = 'button'; b.setAttribute('aria-label', `${nom}: ${s.nom}`); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4.5 16.5 12 9 19.5"/></svg>';
      b.addEventListener('click', () => { const pas = rang.children[1].offsetLeft - rang.children[0].offsetLeft, n = Math.max(1, Math.round((rang.clientWidth - 60) / pas)), i = Math.round(rang.scrollLeft / pas); rang.scrollTo({ left: (i + sens * n) * pas, behavior: calme ? 'instant' : 'smooth' }); });
      defile.append(b); return b;
    });
    const bouts = () => { const fin = rang.scrollWidth - rang.clientWidth; fleches[0].classList.toggle('bout', rang.scrollLeft < 8); fleches[1].classList.toggle('bout', rang.scrollLeft > fin - 8); fleches[0].disabled = rang.scrollLeft < 8; fleches[1].disabled = rang.scrollLeft > fin - 8; };
    let repos = 0; rang.addEventListener('scroll', () => { bouts(); clearTimeout(repos); repos = setTimeout(() => tourDeRole(true), 180); }, { passive: true }); new ResizeObserver(bouts).observe(rang);
  }
  // Les images coupées par le bord de l'écran s'estompent, pour que les trois du moment ressortent.
  const bord = new IntersectionObserver(l => { for (const e of l) e.target.classList.toggle('loin', e.intersectionRatio < .9); }, { root: rang, threshold: [0, .5, .9, 1], rootMargin: '900px 0px' });
  for (const carte of rang.children) bord.observe(carte);
  $('galerie').append(sec);
}
const cadreDe = c => cadres.findLast(k => k.c === c);
// Fait glisser la rangée jusqu'au groupe de trois où se trouve une image.
const glisser = k => { const carte = k.boite.parentNode, rang = carte.parentNode; if (!rang.classList.contains('rang')) return; const l = [...rang.children], n = innerWidth > 580 ? 3 : 1, i = l.indexOf(carte); rang.scrollTo({ left: l[i - i % n].offsetLeft - l[0].offsetLeft, behavior: 'instant' }); };

for (const [id, essai, titre, texte] of [['pissenlit', 'souffler', 'Blow on it', 'With your mic, the dandelion seeds really do fly away.'], ['lucioles', 'main', 'Draw them in by hand', 'In front of your camera, the fireflies come and gather near your fingers.'], ['lys', 'offrir', 'Send it as a card', 'Write a note, send the link, and the image grows before their eyes.']]) {
  const c = trouver(id), carte = el('article'), a = el('a', 'image'), cartel = el('div', 'cartel'); a.href = `#${id}?essai=${essai}`; a.setAttribute('aria-label', titre); cartel.append(el('h3', '', titre), el('p', '', texte)); carte.append(a, cartel); $('essais').append(carte); accrocher(c, a); cadres.splice(1, 0, cadres.pop());
}
const barre = Barre.creer({ SALLES, photo, trouver });
ATELIER.astuce = ''; accrocher(ATELIER, $('apercu')).boite.querySelector('img').src = 'img/atelier.jpg';
$('essaiMot').addEventListener('input', e => { ATELIER.mot(e.target.value || 'Hello'); touche = performance.now(); animer(cadreDe(ATELIER)); if (calme) rendre(); });
$('essai').addEventListener('submit', e => { e.preventDefault(); location.hash = '#atelier?mot=' + encodeURIComponent($('essaiMot').value.trim() || 'Hello'); });
let touche = -1e9, vive = null, film = { actif: false, situer: () => false };
// À l'arrivée, la première création commence en gros plan (le cœur de la méduse, l'œil du dragon), puis la caméra recule jusqu'à la montrer entière.
let recul = calme ? 9 : 0, vu = 0;
const GROS = 5.6, plan = () => { const k = 1 - Envers.doux(1.5, 4.9, recul), [x, y] = VEDETTES[affiche.c.id][1], q = Math.min(1, k * 1.6); return [Math.pow(GROS, k), 288 + (x - 288) * q, 316 + (y - 316) * q]; };
const ouverture = (l, h) => {
  if (recul > 5 || enPage || !vive || vive !== cadres[0]) return null;
  const n = performance.now(); recul += Math.min(.1, (n - vu) / 1000); vu = n;   // une page lente à charger ne mange pas le gros plan
  return Envers.cadrer(l, h, ...plan());
};
// Pendant que l'animation se prépare, la photo tient le même gros plan ; si la préparation traîne, c'est elle qui recule.
const cadrerPhoto = im => { const b = affiche.boite, l = b.clientWidth, h = b.clientHeight, [z, x, y] = plan(), [X, Y, L] = Envers.cadrer(l, h, z, x, y), [X0, Y0, L0] = Envers.cadrer(l, h, 1, 288, 316), e = L / L0; im.style.transformOrigin = '0 0'; im.style.transform = recul > 4.9 ? '' : `translate(${X - X0 * e}px,${Y - Y0 * e}px) scale(${e})`; };
const reculerPhoto = im => {
  const depuis = performance.now(); let avant = depuis; const pas = () => {
    if (!im.isConnected || recul > 5) { im.style.transform = ''; return; } const n = performance.now();
    if (!enPage && !(vive === affiche && toile.style.display === 'block') && (!moteur || n - depuis > 5000)) recul += Math.min(.1, (n - avant) / 1000);
    avant = n; cadrerPhoto(im); requestAnimationFrame(pas);
  }; pas();
};
if (!calme) reculerPhoto(affiche.boite.querySelector('img'));
let voulu = null;                                            // le cadre dont on attend la création
// Le cadre survolé s'anime : la même toile passe d'un cadre à l'autre.
const animer = k => {
  if (enPage || vive === k || film.actif) return;
  if (moteur && !(calme && !voulue[k.c.id]) && froide(k.c)) { if (voulu !== k) { voulu = k; const c = k.c; moteur.attendre(c).then(() => { if (voulu !== k) return; voulu = null; if (!document.hidden && visible(k)) animer(k); }, () => { if (voulu === k) voulu = null; }); } return; }
  voulu = null;
  if (vive) vive.boite.classList.remove('vive');
  vive = k; k.boite.classList.add('vive');
  toile.style.display = 'none';
  if ((calme && !voulue[k.c.id]) || !charger(k.c, FIN)) return;
  if (voulue[k.c.id]) palette = voulue[k.c.id]; if (k.c === ATELIER) palette = atelier.ton();
  k.boite.querySelector('img').after(toile); rendre(); toile.style.display = 'block';
};
const visible = k => { const b = k.boite.getBoundingClientRect(), x = (b.left + b.right) / 2, h = Math.min(b.bottom, innerHeight) - Math.max(b.top, 0); return h > b.height * .4 && x > 0 && x < innerWidth; };
// Sans survol, les images à l'écran s'animent à tour de rôle. Les pièces maîtresses, plus lourdes, attendent qu'on les survole.
const tourDeRole = force => {
  if (enPage || calme || film.actif || document.hidden || (vive && visible(vive) && (force === true || performance.now() - touche < 6000))) return;
  const vues = cadres.filter(k => !k.c.maitresse && visible(k)); if (vues.length) animer(vues[(vues.indexOf(vive) + 1) % vues.length]);
};
setInterval(tourDeRole, 5000);

// L'entrée passe d'une création à l'autre : la suivante arrive en fondu sur une image, puis la toile animée prend sa place. Seule celle qu'on voit est calculée.
const SEJOUR = 11000, PAUSE = 45000; let numero = 0, passage = 0, prochain = performance.now() + SEJOUR + 3000, fondu = null;
const voisine = sens => trouver(tirage[(numero + sens + tirage.length) % tirage.length]);
const peinte = c => (c.artiste ? Promise.race([Paquets.creation(c).then(() => new Promise(ok => TABLEAUX.demander(c.id, ok))), new Promise(ok => setTimeout(ok, 4000))]) : null);
const passer = async sens => {
  const c = voisine(sens), moi = ++passage; voulu = null; numero = (numero + sens + tirage.length) % tirage.length; prochain = Math.max(prochain, performance.now() + SEJOUR); annoncer(c); if (fondu) fondu.finish();
  const im = photo(c), boite = affiche.boite; im.loading = 'eager'; try { await Promise.all([im.decode(), peinte(c)]); } catch { /* L'image arrivera pendant le fondu. */ }
  if (moi !== passage) return;
  boite.append(im); fondu = im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calme ? 1 : 800, easing: 'ease' }); try { await fondu.finished; } catch { /* Le fondu a été coupé. */ }
  const vivante = vive === affiche; for (const x of boite.querySelectorAll('img')) if (x !== im) x.remove(); boite.prepend(im); affiche.c = c; recul = 9;   // le gros plan n'est que pour la première image
  if (vivante) { vive = null; toile.style.display = 'none'; if (moi === passage) animer(affiche); }
  avancer();
};
// La suivante se prépare pendant qu'on regarde celle-ci.
const avancer = () => { if (moteur && !calme) setTimeout(() => { if (!enPage && visible(affiche)) moteur.attendre(voisine(1)).catch(() => {}); }, 2500); };
avancer();
for (const [id, sens] of [['avantVedette', -1], ['apresVedette', 1]]) $(id).addEventListener('click', () => { $('nomVedette').setAttribute('aria-live', 'polite'); prochain = performance.now() + PAUSE; passer(sens); });
const survolee = () => affiche.boite.matches(':hover, :focus-visible') || $('tour').matches(':focus-within');
if (!calme) setInterval(() => {
  if (enPage || film.actif || document.hidden || !visible(affiche) || recul < 5 || survolee()) { prochain = Math.max(prochain, performance.now() + 5000); return; }
  if (performance.now() > prochain) { $('nomVedette').removeAttribute('aria-live'); passer(1); }
}, 500);

// Les murs changent de couleur quand on passe d'une salle à l'autre.
let ici = null;
const situer = () => {
  document.body.classList.toggle('descendu', scrollY > 40); if (enPage || $('accueil').hidden) return; let s = null; for (const x of document.querySelectorAll('.salle')) if (x.getBoundingClientRect().top < innerHeight * .55) s = x;
  if (s === ici) return; ici = s; peindre(s ? s.dataset.mur : ENTREE);
  barre.situer(s ? '#' + (s.dataset.lien || s.id) : '');
};
let pause = 0, defile = 0;                       // defile : le dernier défilement, pour ne rien préparer de lourd pendant qu'on se déplace
const projeter = () => { if (film.situer(!enPage && !$('accueil').hidden)) { if (vive) vive.boite.classList.remove('vive'); vive = null; if (!film.actif) { film.rendreToile(); toile.style.display = 'none'; if (!enPage) animer(cadres.find(visible) || cadres[0]); } } };
addEventListener('resize', () => projeter());
addEventListener('scroll', () => { defile = performance.now(); situer(); projeter(); clearTimeout(pause); pause = setTimeout(() => tourDeRole(true), 180); }, { passive: true });
addEventListener('resize', () => { ici = undefined; situer(); });
$('hasard').addEventListener('click', () => { const de = $('hasard').querySelector('.dessin'); if (!calme) de.animate([{ transform: 'none' }, { transform: 'rotate(200deg) scale(1.2)' }, { transform: 'rotate(360deg)' }], { duration: 620, easing: 'cubic-bezier(.3,.8,.3,1)' }); const l = CREATIONS.filter(c => c !== creation && !VILLES.ids.includes(c.id)); location.hash = l[Math.floor(Math.random() * l.length)].id; });
Titre.dessiner($('titre'), ['Fleurs', 'en code'], calme);

// Le bas de page : la dernière galerie du musée, la nuit. Une porte éclairée par salle, qui se reflète sur le sol ; en toucher une ouvre sa liste en dessous.
{
  const coulisse = $('plan').firstElementChild, rampe = coulisse.firstElementChild, volets = [], bouton = $('voirGaleries');
  const lien = (nom, adresse) => { const a = el('a', '', nom); a.href = adresse; if (adresse.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; } return a; };
  for (const s of SALLES) {
    const b = el('button'), arche = el('span', 'arche'), reflet = el('span', 'reflet'), plaque = el('span', 'plaque'), volet = el('div', 'volet'), ul = el('ul', 'salleDuPlan');
    b.type = 'button'; b.style.setProperty('--salle', s.mur); arche.append(photo(trouver(s.ids[0]))); reflet.append(photo(trouver(s.ids[0]))); plaque.textContent = s.nom; b.append(plaque, arche, reflet);
    volet.id = 'plan-' + s.id; volet.inert = true; volet.style.setProperty('--salle', s.mur); b.setAttribute('aria-expanded', false); b.setAttribute('aria-controls', volet.id);
    for (const a of [lien('Visit this room', '#' + s.id), ...s.ids.map(i => lien(trouver(i).nom, '#' + i))]) { const li = el('li'); li.append(a); ul.append(li); }
    volet.append(ul); rampe.append(b); coulisse.append(volet); b.style.setProperty('--n', volets.length); volets.push([b, volet]);
    b.addEventListener('click', () => {
      const oui = b.getAttribute('aria-expanded') !== 'true'; for (const [x, v] of volets) { const la = oui && x === b; x.setAttribute('aria-expanded', la); v.inert = !la; v.classList.toggle('ouvert', la); }
      if (oui) setTimeout(() => volet.scrollIntoView({ block: 'nearest', behavior: calme ? 'auto' : 'smooth' }), calme ? 0 : 420);
    });
  }
  // Les portes attendent dans le noir : le bouton les allume l'une après l'autre.
  bouton.addEventListener('click', () => {
    const oui = bouton.getAttribute('aria-expanded') !== 'true'; bouton.setAttribute('aria-expanded', oui); bouton.firstElementChild.textContent = oui ? 'Hide the galleries' : 'Show the galleries'; $('plan').inert = !oui; $('plan').classList.toggle('ouvert', oui);
    if (oui) { for (const i of rampe.querySelectorAll('img')) i.loading = 'eager'; setTimeout(() => rampe.scrollIntoView({ block: innerWidth > 820 ? 'nearest' : 'start', behavior: calme ? 'auto' : 'smooth' }), calme ? 0 : 520); }
  });
  $('ailleurs').append(...[['Museum tour', '#visite'], ['World', '#monde'], ['Studio', '#atelier'], ['Music', '#musique'], ['Your garden', '#semis'], ['Code', '#codes'], ['Behind the scenes', '#envers'], ['My room', '#favoris'], ['About', '#apropos'], ['TikTok', 'https://www.tiktok.com/@fleursencode'], ['GitHub', 'https://github.com/cluess70-code/fleurs-en-code']].map(x => lien(...x)));
}
$('haut').addEventListener('click', () => scrollTo({ top: 0 }));
Titre.dessiner($('signature'), ['Fleurs en code'], calme);

// ---------- Page d'une création ----------
const couleurs = () => {
  $('couleurs').replaceChildren();
  for (const [id, p] of Object.entries(creation.palettes)) {
    const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span'), b = document.createElement('b');
    l.className = 'choix nuance'; i.type = 'radio'; i.name = 'couleur'; i.id = 'couleur-' + id; i.checked = id === palette;
    const ton = c => `rgb(${c.map(x => Math.min(255, Math.round(Math.sqrt(Math.max(0, x)) * 235 + 12))).join()})`; b.style.background = `linear-gradient(100deg, ${ton(p.a || p.sombre)} 4%, ${pastille(creation, p)} 46%, ${ton(p.c || p.coeur)} 78%, ${ton(p.d || p.lisere)})`;
    s.append(b, el('span', '', p.nom)); l.append(i, s); $('couleurs').append(l);
    i.addEventListener('change', () => { palette = voulue[creation.id] = id; if (calme) rendre(); });
  }
};
// Les changements de la vraie vie, pour celles qui en ont : saison, météo, moment.
const vies = {}, varier = () => (creation && creation.reel ? creation.reel.choix[vie] : null);
const vivre = () => {
  $('vie').hidden = !creation.reel; $('choixVie').replaceChildren(); if (!creation.reel) return; $('titreVie').textContent = creation.reel.titre;
  creation.reel.choix.forEach((x, n) => { const l = el('label', 'choix'), i = el('input'); i.type = 'radio'; i.name = 'vie'; i.checked = n === vie; i.addEventListener('change', () => { vie = vies[creation.id] = n; if (calme) rendre(); }); l.append(i, el('span', '', x.nom)); $('choixVie').append(l); });
};
// Une image fixe à n'importe quelle taille : la toile la dessine, puis reprend aussitôt sa place.
const fonds = Fonds.creer({
  saisir: () => ({ t: Math.max(calme ? FIN : 0, (performance.now() - debut) / 1000), palette, vie: varier(), graine, souris: [...souris], angle: [...angle], clic: [clic[0], clic[1], Math.min(99, (performance.now() - clic[2]) / 1000)] }),
  dessiner(l, h, instant, vue, prendre) {
    const [l0, h0] = [toile.width, toile.height]; toile.width = l; toile.height = h; moteur.rendre(instant.t, { ...instant, ...(enAtelier() && { lettrage }), ...vue }); prendre(toile); toile.width = l0; toile.height = h0; rendre();
  },
  nom: () => 'fleurs-en-code-' + (enAtelier() ? 'studio' : creation.nom.replace(/^The /, '').normalize('NFD').replace(/[^\w ]/g, '').trim().replace(/ +/g, '-').toLowerCase()),
});
for (const id of ['ouvrirFond', 'ouvrirFond2']) $(id).addEventListener('click', () => { if (moteur && moteur.prete(creation)) fonds.ouvrir(); });
const aimer = Favoris.bouton($('aimer'), () => (creation && !OUVRAGES.includes(creation) ? creation : null));
const montrer = id => { for (const n of ['accueil', 'piece', 'atelier', 'carte', 'codes', 'visite', 'favoris', 'apropos', 'musique', 'monde', 'semis']) $(n).hidden = n !== id; if (id !== 'musique') musique.quitter(); if (id !== 'monde') monde.quitter(); if (id !== 'semis') potager.quitter(); if (id !== 'codes') { codage.quitter(); essaiCode = null; } fonds.fermer(); document.body.classList.toggle('enVisite', id === 'visite'); if (id !== 'visite') visite.quitter(); if (film.actif) projeter(); loupe.quitter(); };
const rejouer = () => { debut = performance.now(); if (calme) rendre(); };
const ouvrir = c => {
  const deVisite = !$('visite').hidden;
  enPage = true; if (!$('carte').hidden) { Son.taire(); cartes.arreter(); } montrer('piece'); if (vive) vive.boite.classList.remove('vive'); vive = null; peindre(salleDe(c).mur); $('retour').textContent = salleDe(c).nom; $('retour').href = '#' + salleDe(c).id; if (deVisite) { $('retour').textContent = 'Resume the tour'; $('retour').href = '#visite'; }
  barre.situer($('retour').hash);
  document.documentElement.style.setProperty('--teinte', c.teinte);
  $('nom').textContent = c.nom; $('nom').classList.toggle('long', /\S{12,}/.test(c.nom)); $('artiste').textContent = c.artiste ? `${c.artiste}, ${c.date}` : ''; $('texte').textContent = TEXTES[c.id] || ''; $('astuce').textContent = c.astuce || ''; $('generer').textContent = c.autre; $('origine').hidden = true;
  const suite = voisines(c), i = suite.indexOf(c), n = suite.length; if (c.ville) monde.depuis(c.id);
  for (const [id, v] of [['avant', suite[(i + n - 1) % n]], ['apres', suite[(i + 1) % n]]]) { $(id).textContent = v.nom; $(id).href = '#' + v.id; }
  // Une création lourde montre d'abord son image : elle s'anime dès que la carte graphique est prête.
  const attend = moteur && froide(c), ok = charger(c, 0, attend) && !attend; if (voulue[c.id]) palette = voulue[c.id]; vie = vies[c.id] || 0;
  if (attend) moteur.attendre(c).then(() => { if (creation !== c || !enPage || $('piece').hidden) return; try { moteur.charger(c); } catch (e) { console.error(c.id, e); return; } debut = performance.now(); toile.style.display = 'block'; $('cadre').style.backgroundImage = ''; rendre(); }, e => console.error(c.id, e));
  toile.setAttribute('aria-label', c.nom + ', animated illustration'); $('cadre').append(toile); loupe.installer();
  toile.style.display = ok ? 'block' : 'none'; $('cadre').style.backgroundImage = ok ? '' : `url("${image(c)}")`;
  aimer(); const essai = new URLSearchParams(location.hash.split('?')[1] || '').get('essai'); jeux.suivre(essai); couleurs(); vivre(); ecrire.depart(); rendre(); scrollTo({ top: 0, behavior: 'instant' }); document.title = c.nom + ' in code';
  if (essai === 'offrir') cartes.composer();
};
const fermer = salle => {
  const c = creation, etait = enPage; enPage = false; jeux.arreter(); montrer('accueil'); Son.taire();
  document.title = 'Fleurs en code'; touche = performance.now(); vive = null; toile.style.display = 'none';
  if (c && etait && cadreDe(c)) for (const [i, x] of [...cadreDe(c).boite.parentNode.querySelectorAll('.tons button')].entries()) x.setAttribute('aria-pressed', Object.keys(c.palettes)[i] === palette);
  const k = c && etait && (!salle || salle.ids.includes(c.id)) && location.hash !== '#' && cadreDe(c) || null; if (k) glisser(k);
  if (salle) $(salle.id).scrollIntoView({ behavior: 'instant' }); else if (k && location.hash) k.boite.scrollIntoView({ block: 'center', behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
  ici = undefined; situer(); projeter(); animer(k && visible(k) ? k : cadres.find(visible) || cadres[0]);
};
// La visite : le musée en 3D partage la toile et le moteur des autres pages.
const visite = (() => {
  let V = null, son = false, joueur = null, joueurSon = '', etape = null, voulu = null, bouge = false, boucler = 0; const tactile = matchMedia('(pointer: coarse)').matches, scene = $('musee'), points = {};
  const marges = (l, h) => l > 820 ? [96, l < 1300 ? 318 : 262] : [128, Math.min(424, h * .52)];
  // Dans un parcours, une seule musique du début à la fin ; dans la visite libre, l'ambiance de l'œuvre qu'on regarde.
  const taire = () => { if (joueur) joueur.arreter(); joueur = null; joueurSon = ''; Son.taire(); };
  const ambiance = () => {
    if (!son) return; const p = V.musee.parcours; if (!p) { if (joueurSon) taire(); Son.scene(V.devant ? V.devant.c.id : V.lieu ? V.lieu.ids[0] : 'aurore', V.lieu ? V.lieu.id : 'ciel'); return; }
    const voix = p.id === 'couleurs' ? 'house' : (V.lieu || V.musee.salles[0]).son; if (voix === joueurSon) return; if (joueur || voix === 'house') taire(); joueurSon = voix;
    if (voix === 'house') joueur = Platine.jouer(Son.allumer(), Musique.MORCEAUX.find(m => m.id === 'boule'), 4); else Son.scene(voix, 'ciel');
  };
  const sonner = oui => { son = oui; if (son) ambiance(); else taire(); $('ambianceVisite').setAttribute('aria-pressed', son); nommer(); };
  const nommer = () => { const p = V.musee.parcours; $('ambianceVisite').textContent = p ? son ? 'Music is on' : 'Play the music' : 'Play ambient sound'; };
  // Le sol et les néons battent sur la grosse caisse, ou tout seuls, plus doucement, quand la musique est coupée.
  const battement = t => joueur ? Math.exp(-Math.max(0, joueur.coup) * 5) : .45 * Math.exp(-(t / 1000 * 1.6 % 1) * 3);
  const changer = e => {
    if (e.fini) { choisir(e.fini); return; }
    if (e.passage) { aller('#visite?salle=hall'); return; }
    if (e.musee) { plan(); nommer(); document.title = (e.musee.titre || 'Museum tour') + ', Fleurs en code'; $('visite').classList.toggle('enParcours', !!e.musee.parcours);
      const p = e.musee.parcours; $('autresParcours').textContent = p && p.hall ? 'List of tours' : 'Entrance hall';
      // On est entré dans un parcours en marchant : l'adresse suit, sans recharger la page.
      if (p && V.enRoute) history.replaceState(null, '', p.hall ? '#visite' : '#visite?parcours=' + p.id); guide(); }
    if ('lieu' in e) {
      const s = e.lieu; $('lieu').textContent = s ? s.nom : 'The hall'; peindre(s ? s.mur : ENTREE); for (const k in points) points[k].toggleAttribute('aria-current', k === (s ? s.id || cle(s) : 'hall')); progres(); ambiance();
    }
    if ('devant' in e) {
      const x = e.devant; progres(); $('fiche').hidden = !x; $('visite').classList.toggle('devant', !!x);
      if (x) { $('ficheNom').textContent = x.c.nom; $('ficheArtiste').textContent = x.c.artiste ? `${x.c.artiste}, ${x.c.date}` : ''; $('ficheTexte').textContent = x.c.texte || TEXTES[x.c.id] || ''; $('versPage').hidden = $('redessiner').hidden = !!x.statue; $('contourner').hidden = !x.statue; $('fiche').classList.toggle('aCartel', !x.statue); $('versPage').href = '#' + x.c.id; $('fiche').firstElementChild.scrollTop = 0; ambiance(); }
    }
    if (e.pas || 'lieu' in e || 'devant' in e) enchainer();
    if (e.toucher) Son.clic(e.toucher.c.id);
  };
  // Les deux boutons du bas portent le nom de l'œuvre où ils mènent.
  const enchainer = () => {
    const { oeuvre, avant, apres, fin } = V.pas, dire = (id, e, mot, sinon) => { const b = $(id), s = b.querySelector('span'); b.hidden = !e && !sinon; s.replaceChildren(el('small', '', mot), el('b', '', e ? e.c.nom : sinon || '')); };
    dire('oeuvreAvant', avant, 'Previous'); dire('oeuvreApres', apres, oeuvre ? 'Next' : 'Walk up to', fin ? 'Other tours' : ''); $('reculer').hidden = !oeuvre; $('pas').classList.toggle('devantOeuvre', !!oeuvre); $('pas').hidden = !oeuvre && !apres && !fin;
  };
  const cle = s => s.tour.id + s.rang;
  const progres = () => { const m = V.musee; if (!m.parcours || m.parcours.hall) { $('etape').textContent = m.parcours ? 'Four doors, four tours. Walk into the one you like.' : ''; return; } if (V.devant) etape = m.oeuvres.indexOf(V.devant) + 1; $('etape').textContent = m.titre + (V.devant ? `, piece ${etape} of ${m.oeuvres.length}` : ''); };
  // Le plan : le hall au centre, une salle derrière chaque côté, et un point pour dire où l'on est.
  const plan = () => {
    $('planVisite').replaceChildren(); for (const k in points) delete points[k];
    const N = 'http://www.w3.org/2000/svg', svg = document.createElementNS(N, 'svg'), noeud = (nom, attr, parent) => { const n = document.createElementNS(N, nom); for (const k in attr) n.setAttribute(k, attr[k]); parent.append(n); return n; }, p = V.musee.parcours, b = p && bornes(V.musee), R = p ? b.r : Visite.V1 + 1, [X, Z] = p ? [b.x, b.z] : [0, 0], f = (x, z) => `${x.toFixed(1)} ${z.toFixed(1)}`; svg.setAttribute('viewBox', `${X - R} ${Z - R} ${2 * R} ${2 * R}`);
    const lieu = (id, nom, d, ton, href) => { const a = noeud('a', { href, 'aria-label': nom }, svg); noeud('title', {}, a).textContent = nom; noeud('path', { d, style: `--ton:${ton}` }, a); points[id] = a; };
    if (p) for (const s of surPlan(V.musee)) lieu(cle(s), s.parent && p.hall ? s.tour.nom : s.nom, contour(s), p.hall && s.parent ? s.tour.ton : `rgb(${s.filet.map(x => Math.round(x * 255))})`, s.parent ? `#visite?parcours=${s.tour.id}&salle=${s.rang + 1}` : '#visite');
    else lieu('hall', 'The hall', 'M' + Array.from({ length: 8 }, (_, i) => { const a = (i + .5) * Math.PI / 4, r = Visite.A * 1.04; return f(Math.sin(a) * r, -Math.cos(a) * r); }).join('L') + 'Z', '#ffd9a8', '#visite?salle=hall');
    if (!p) for (const s of V.musee.lieux) lieu(s.id, s.nom, 'M' + [[-1, Visite.V0 + 1], [-1, Visite.V1], [1, Visite.V1], [1, Visite.V0 + 1]].map(([u, v]) => f(...s.monde(u * Visite.DEMI, v))).join('L') + 'Z', `rgb(${s.filet.map(x => Math.round(x * 255))})`, '#visite?salle=' + s.id);
    points.moi = noeud('path', { d: 'M0 -4.2 3 3.2 0 1.6 -3 3.2Z', class: 'moi' }, svg); const { moi } = points; delete points.moi; plan.moi = moi; plan.taille = R / (Visite.V1 + 1); $('planVisite').append(svg);
    // Un lieu déjà dans l'adresse doit quand même répondre.
    svg.addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.getAttribute('href') === location.hash) router(false); });
  };
  // Dans le hall, le plan montre aussi la première salle de chaque parcours.
  const surPlan = m => m.parcours && m.parcours.hall ? [m.hall, ...m.hall.enfants] : m.salles;
  const contour = s => 'M' + [[-1, 0], [-1, 1], [1, 1], [1, 0]].map(([u, v]) => s.monde(u * s.demi, v * s.long).map(x => x.toFixed(1)).join(' ')).join('L') + 'Z';
  const bornes = m => { const q = surPlan(m).flatMap(s => [[-1, 0], [-1, 1], [1, 1], [1, 0]].map(([u, v]) => s.monde(u * s.demi, v * s.long))), [x0, x1, z0, z1] = [0, 1].flatMap(i => [Math.min(...q.map(c => c[i])), Math.max(...q.map(c => c[i]))]); return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: Math.max(x1 - x0, z1 - z0) / 2 + 1, x0, x1, z0, z1 }; };
  // L'écran de choix : quatre parcours, chacun avec le vrai plan de ses couloirs, ou la visite libre. Il revient à la fin d'un parcours.
  const choisir = fini => {
    if (!$('parcours').children.length) for (const p of PARCOURS) {
      const m = Visite.batirParcours(p, trouver), b = bornes(m), li = el('li'), h = el('h3', '', p.nom), dessin = el('div', 'couloirs'), vues = el('div', 'vues'), deux = el('div', 'deux'), bouton = (t, c, musique) => { const x = el('button', c, t); x.type = 'button'; x.addEventListener('click', () => partir(p, musique)); return x; };
      li.id = 'parcours-' + p.id; li.style.setProperty('--ton', p.ton); for (const id of p.vues) vues.append(photo(trouver(id)));
      const large = b.x1 - b.x0 > (b.z1 - b.z0) * 1.15, haut = b.z1 - b.z0 > (b.x1 - b.x0) * 1.6;
      dessin.innerHTML = `<svg viewBox="${haut ? `${-b.z1 - 1} ${b.x0 - 1} ${b.z1 - b.z0 + 2} ${b.x1 - b.x0 + 2}` : `${b.x0 - 1} ${b.z0 - 1} ${b.x1 - b.x0 + 2} ${b.z1 - b.z0 + 2}`}" aria-hidden="true"><g${haut ? ' transform="rotate(90)"' : ''}>${m.salles.map((s, i) => `<path d="${contour(s)}" style="--f:${p.salles[i].filet};--m:${p.salles[i].mur}"/>`).join('')}<path class="route" d="M${m.salles.flatMap(s => { const t = s.sortie; return [s.monde(0, 1.2), ...(t ? t[0] === 'f' ? [s.monde(t[1], s.long * .8)] : [s.monde(0, t[1])] : [s.monde(0, s.long * .6)])]; }).map(q => q.map(x => x.toFixed(1)).join(' ')).join('L')}"/></g></svg>`;
      const faits = el('p', 'faits', `${p.rythme}. ${p.plan}. ${m.oeuvres.length} pieces, about ${p.duree} minutes.`), titre = el('div', 'tete'); titre.append(vues, dessin); deux.append(bouton('Start with music', 'fort', true), bouton('Start in silence', '', false)); li.append(titre, h, el('p', 'phrase', p.phrase), faits, el('p', 'faits', `Music: ${p.musique}.`), deux); $('parcours').append(li);
    }
    for (const li of $('parcours').children) li.classList.toggle('fait', !!fini && li.id === 'parcours-' + fini.id);
    if (fini && fini.hall) fini = null;
    $('titreChoix').textContent = fini ? `That was ${fini.nom}.` : 'Choose your tour'; $('texteChoix').textContent = fini ? 'Pick another one, or wander around the whole museum.' : 'Four ways through the museum. Each has its own corridors, its own pace and its own music.';
    V.tenir(true); $('choix').hidden = false; $('choix').scrollTop = 0; $('visite').classList.add('auChoix'); $('titreChoix').focus({ preventScroll: true }); guide();
  };
  const refermer = () => { $('choix').hidden = true; $('visite').classList.remove('auChoix'); V.tenir(false); };
  const aller = adresse => { if (location.hash === adresse) router(false); else location.hash = adresse; };
  const partir = (p, musique) => { voulu = { musique }; aller('#visite?parcours=' + p.id); };
  const creer = () => {
    if (V || !moteur) return !!V;
    try { V = Visite.creer({ toile, moteur, salles: SALLES.filter(s => s.id !== 'bouquets'), parcours: PARCOURS, trouver, image, entree: ENTREE, calme, scene, fleches: $('fleches'), finesse: () => finesse, change: changer, marges, battement }); } catch (e) { console.error(e); return false; }
    plan(); $('aideVisite').textContent = tactile ? 'Tap a floor arrow to change rooms, tap an image to walk up to it, drag to look around.' : 'Click a floor arrow to change rooms, click an image to walk up to it, drag to look around.';
    for (const n of ['pointerdown', 'keydown', 'wheel']) $('visite').addEventListener(n, () => { if (!bouge) { bouge = true; setTimeout(() => $('visite').classList.add('compris'), 2500); } }, { passive: true });
    for (const n of ['pointerdown', 'keydown']) scene.addEventListener(n, () => setTimeout(guide, 0));
    $('reculer').addEventListener('click', () => { V.reculer(); guide(); scene.focus({ preventScroll: true, focusVisible: false }); }); $('contourner').addEventListener('click', () => { V.contourner(); guide(); });
    $('oeuvreAvant').addEventListener('click', () => { V.precedente(); guide(); }); $('oeuvreApres').addEventListener('click', () => { V.suivante(); guide(); });
    $('guider').addEventListener('click', () => { V.guider(!V.guidee); guide(); }); $('redessiner').addEventListener('click', () => V.peindre());
    $('ambianceVisite').addEventListener('click', () => sonner(!son)); $('autresParcours').addEventListener('click', () => { if (V.musee.parcours && V.musee.parcours.hall) choisir(); else aller('#visite'); }); $('libre').addEventListener('click', () => { voulu = { musique: false }; aller('#visite?salle=hall'); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && V.actif && !$('choix').hidden) { refermer(); scene.focus({ preventScroll: true }); } });
    return true;
  };
  const guide = () => { $('guider').setAttribute('aria-pressed', V.guidee); $('guider').textContent = V.musee.parcours && !V.musee.parcours.hall ? V.guidee ? 'Pause the tour' : 'Resume the tour' : V.guidee ? 'Stop the guided tour' : 'Guided tour'; };
  const image1 = t => { V.image(t); const m = V.moi; plan.moi.setAttribute('transform', `translate(${m.x.toFixed(2)} ${m.z.toFixed(2)}) rotate(${(m.cap * 57.2958).toFixed(1)}) scale(${plan.taille.toFixed(2)})`); };
  // Avec les animations réduites, la page n'a pas de boucle : la visite tient la sienne le temps d'être ouverte.
  const tourner = t => { if (!V || !V.actif) { boucler = 0; return; } image1(t); boucler = requestAnimationFrame(tourner); };
  return {
    get active() { return !!V && V.actif; }, image: image1, get musee() { return V; },
    ouvrir() {
      const deja = this.active, q = new URLSearchParams(location.hash.split('?')[1] || '');
      if (!deja) {
        enPage = true; jeux.arreter(); Son.taire(); cartes.arreter(); if (vive) vive.boite.classList.remove('vive'); vive = null; montrer('visite'); document.title = 'Museum tour, Fleurs en code'; scrollTo({ top: 0, behavior: 'instant' });
        barre.situer('#visite');
        const ok = creer(); $('sansVisite').hidden = ok; $('visite').classList.toggle('sans', !ok); toile.style.display = ok ? 'block' : 'none'; if (!ok) { peindre(ENTREE); return; }
        toile.setAttribute('aria-label', 'The museum in 3D'); scene.append(toile); V.ouvrir(); enVisite = true; peindre(V.lieu ? V.lieu.mur : ENTREE); if (calme && !boucler) boucler = requestAnimationFrame(tourner);
      }
      const p = PARCOURS.find(p => p.id === q.get('parcours')) || (q.get('oeuvre') || q.get('salle') ? null : Visite.HALL);
      if (!$('choix').hidden) refermer(); const avant = V.musee.id, depart = voulu, salle = p && !p.hall && V.musee.ensemble && V.musee.lieux.find(s => s.tour === p && s.rang === q.get('salle') - 1); voulu = null;
      if (p) {
        if (depart) sonner(depart.musique);
        // Depuis le hall, un parcours choisi dans la liste commence en franchissant sa porte.
        if (depart && avant === 'hall' && !p.hall) { V.entrer(V.musee.hall.enfants.find(s => s.tour === p)); V.guider(true, true); guide(); return; }
        if (depart || avant !== p.id) { V.charger(p); if (son) ambiance(); if (depart && !p.hall) { V.guider(true); guide(); return; } if (p.hall) { guide(); return; } }
        else if (p.hall) V.entrer(V.musee.hall);
        const s = salle || V.musee.salles[q.get('salle') - 1]; if (s) V.entrer(s); guide(); return;
      }
      if (avant) { V.charger(null); sonner(false); }
      const x = V.musee.oeuvres.find(o => o.c.id === q.get('oeuvre')), s = V.musee.lieux.find(l => l.id === q.get('salle')); if (x) V.voir(x); else if (s || q.get('salle') === 'hall') V.entrer(s); guide();
    },
    quitter() { if (!this.active) return; refermer(); V.fermer(); enVisite = false; sonner(false); creation = null; toile.width = toile.width; },
  };
})();
// La page « Code » : une création, ses nombres à changer, et l'image qui réagit. Elle est dans js/codage.js.
let codage = { quitter() {} }, essaiCode = null;
const essayer = c => {
  peindre(salleDe(c).mur); document.documentElement.style.setProperty('--teinte', c.teinte);
  const attend = moteur && froide(c), ok = charger(c, 0, attend) && !attend; if (attend) moteur.attendre(c).then(() => { if (creation !== c || $('codes').hidden) return; try { moteur.charger(c); } catch (e) { console.error(c.id, e); return; } debut = performance.now(); toile.style.display = 'block'; $('cadreCode').style.backgroundImage = ''; rendre(); }, e => console.error(c.id, e));
  toile.style.display = ok ? 'block' : 'none'; toile.setAttribute('aria-label', c.nom + ', animated illustration'); $('cadreCode').append(toile); $('cadreCode').style.backgroundImage = ok ? '' : `url("${image(c)}")`;
};
const coder = () => {
  const deja = !$('codes').hidden && !!essaiCode; enPage = true; jeux.arreter(); Son.taire(); cartes.arreter(); if (vive) vive.boite.classList.remove('vive'); vive = null; if (!deja) montrer('codes'); barre.situer('#codes');
  codage.ouvrir(new URLSearchParams(location.hash.split('?')[1] || '').get('id')); const haut = $('cadreCode').getBoundingClientRect().top; if (!deja) scrollTo({ top: 0, behavior: 'instant' }); else if (haut < 0 || haut > innerHeight * .5) scrollBy({ top: haut - 96, behavior: calme ? 'instant' : 'smooth' }); document.title = 'Code, Fleurs en code';
};
// La page « Your garden » : le jardin du visiteur, qui pousse en vrais jours (js/semis.js et js/potager.js).
let potager = { quitter() {}, cadrer: () => [1, 1] };
const montrerJardin = () => {
  const c = SEMIS, attend = moteur && froide(c), ok = charger(c, 0, attend) && !attend; $('sansSemis').hidden = !!moteur;
  if (attend) moteur.attendre(c).then(() => { if (creation !== c || $('semis').hidden) return; moteur.charger(c); debut = performance.now(); toile.style.display = 'block'; rendre(); }).catch(e => console.error(c.id, e));
  toile.style.display = ok ? 'block' : 'none'; toile.setAttribute('aria-label', 'Your garden, animated illustration'); $('cadreSemis').prepend(toile);
};
const jardiner = () => {
  enPage = true; jeux.arreter(); Son.taire(); cartes.arreter(); if (vive) vive.boite.classList.remove('vive'); vive = null; montrer('semis'); peindre('#17402c'); barre.situer('#semis'); potager.ouvrir();
  scrollTo({ top: 0, behavior: 'instant' }); document.title = 'Your garden, Fleurs en code';
};
// La page « About » : l'histoire du projet.
const apropos = () => {
  enPage = true; jeux.arreter(); Son.taire(); cartes.arreter(); if (vive) vive.boite.classList.remove('vive'); vive = null; toile.style.display = 'none'; montrer('apropos'); peindre(ENTREE); barre.situer('#apropos');
  scrollTo({ top: 0, behavior: 'instant' }); document.title = 'About, Fleurs en code';
};
// La page « Music » : la création choisie pour chaque morceau danse à côté du code.
// Elle n'est construite qu'à la première visite, comme le globe et le Studio.
let musique = { quitter() {}, lire: () => null, joue: false };
const danser = m => {
  if ($('musique').hidden) return;                    // sur la page d'une ville, l'image est déjà là
  const c = trouver(m.creation); peindre(salleDe(c).mur); document.documentElement.style.setProperty('--teinte', c.teinte);
  const attend = moteur && !c.preparer, ok = charger(c, 0, attend) && !attend; if (attend) moteur.attendre(c).then(() => { if (creation === c && !$('musique').hidden) danser(m); }, () => {});
  toile.style.display = ok ? 'block' : 'none'; toile.setAttribute('aria-label', c.nom + ', animated illustration'); $('cadreMusique').append(toile); if (!$('cadreMusique').clientWidth) { toile.style.display = 'none'; return; } $('cadreMusique').style.backgroundImage = ok ? '' : `url("${image(c)}")`; if (ok) rendre();
};
const ecouter = () => {
  enPage = true; jeux.arreter(); Son.taire(); cartes.arreter(); if (vive) vive.boite.classList.remove('vive'); vive = null; montrer('musique'); barre.situer('#musique'); musique.ouvrir(new URLSearchParams(location.hash.split('?')[1] || '').get('id'));
  scrollTo({ top: 0, behavior: 'instant' }); document.title = 'Music, Fleurs en code';
};
// La musique des créations et des villes : allumée sur une page ou sur le globe, elle suit le visiteur d'une image à l'autre, comme une radio qu'on emporte.
// Chaque création a son morceau (js/airs/), chaque ville aussi (js/escales.js). Sur leur page, le code du morceau s'écrit en direct à côté de l'image, avec la même machine que la page « Music ».
// Elle ne démarre que sur un clic, et se tait dès qu'on quitte le voyage.
const aSonAir = c => !!c && trouver(c.id) === c, boiteDe = c => c.ville ? 'escales' : 'airs-' + salleDe(c).id, airDe = c => (c.ville ? window.ESCALES : window.AIRS?.tous)?.find(m => m.creation === c.id);
const radio = (() => {
  let ctx = null, ville = '', pret = false, joueur = null, attente = 0; const suiveurs = [], prevenir = () => { for (const f of suiveurs) f(); };
  const taire = doux => { if (joueur) { joueur.arreter(doux); joueur = null; } };
  const lancer = id => {
    ville = id; pret = true; clearTimeout(attente); taire(.35); prevenir(); if (!$('piece').hidden) { ecrireVille(id); return; }
    const m = window.ESCALES?.find(m => m.id === id); if (m) joueur = Platine.jouer(ctx, m, m.depart);
  };
  const ecrireVille = id => Paquets.page('pupitre').then(() => { if (ville !== id || $('piece').hidden || creation.id !== id) return; if (!construites.has('musique')) { construites.add('musique'); CONSTRUIRE.musique(); } musique.ouvrir(airDe(creation), $('voixVille')); musique.demarrer(0); }, () => radio.arreter());
  return {
    get ville() { return ville; }, lire: () => joueur && !calme ? joueur.lire() : null, prevenir: f => { suiveurs.push(f); },
    // Le son se débloque pendant le clic, avant d'attendre les fichiers.
    async allumer(id) { ctx = Son.allumer(); const moi = ville = id; pret = false; try { await Paquets.page(boiteDe(trouver(id))); } catch { ville = ''; prevenir(); throw new Error('The music didn’t load. Check your connection, then try again.'); } if (ville === moi) lancer(moi); },
    // Une ville frôlée ne change pas la musique : il faut s'y arrêter un instant. D'une page à l'autre, elle attend le fichier du morceau suivant.
    suivre(id, tout) { if (!ville) return; clearTimeout(attente); if (tout) { if (pret) { ville = id; Paquets.page(boiteDe(trouver(id))).then(() => { if (ville === id) lancer(id); }, () => { if (ville === id) this.arreter(); }); } return; } if (id === ville) return; attente = setTimeout(lancer, 550, id); },
    // De retour sur le globe, la musique continue ; mise en pause dans une ville, elle reste éteinte.
    reprendre() { if (ville && pret && !joueur) lancer(ville); },
    verifier() { if (ville && pret && !joueur && !musique.joue) this.arreter(); },
    arreter() { clearTimeout(attente); if (!ville) return; ville = ''; taire(.12); if (!$('piece').hidden) musique.quitter(); prevenir(); },
  };
})();
// La page « World » : le globe et ses villes.
let monde = { quitter() {}, depuis() {} };
const voyager = () => {
  enPage = true; jeux.arreter(); Son.taire(); cartes.arreter(); if (vive) vive.boite.classList.remove('vive'); vive = null; toile.style.display = 'none'; montrer('monde'); peindre(VILLES.mur); barre.situer('#monde');
  scrollTo({ top: 0, behavior: 'instant' }); document.title = 'World, Fleurs en code'; monde.ouvrir(); radio.reprendre();
};
// La salle du visiteur : les créations qu'il a aimées, vivantes comme sur les autres murs.
const salon = (() => {
  let mes = [];
  const dire = () => { const n = Favoris.liste.filter(trouver).length; $('motFavoris').textContent = n ? 'The creations you love, together on one wall. This room lives in your browser: only you can see it.' : 'This room is waiting for you. Tap the heart on any creation to hang it here.'; $('vide').hidden = !!n; };
  const ranger = () => {
    if (vive && mes.includes(vive)) { vive.boite.classList.remove('vive'); vive = null; toile.style.display = 'none'; document.body.append(toile); }
    for (const k of mes) cadres.splice(cadres.indexOf(k), 1); mes = Favoris.liste.map(trouver).filter(Boolean).map(c => { const [carte, k] = faireCarte(c); cadres.splice(cadres.indexOf(k), 1); cadres.unshift(k); k.carte = carte; return k; }); $('mesFavoris').replaceChildren(...mes.map(k => k.carte)); dire();
  };
  const vide = el('a', 'bouton', 'Browse the galleries'); vide.id = 'vide'; vide.href = '#jardin'; $('favoris').append(vide);
  const compter = () => { const n = Favoris.liste.filter(trouver).length; $('maSalle').innerHTML = Favoris.COEUR + (n ? `<b>${n}</b>` : ''); $('maSalle').classList.toggle('plein', !!n); $('maSalle').setAttribute('aria-label', n ? `My room, ${n} ${n > 1 ? 'creations' : 'creation'}` : 'My room'); };
  Favoris.suivre(id => {
    compter(); if ($('favoris').hidden) return; const k = mes.find(k => k.c.id === id); if (!k || Favoris.a(id)) { ranger(); return; }
    (calme ? Promise.resolve() : k.carte.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: .9 }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).finished).then(() => { if (!Favoris.a(id)) ranger(); });
  }); compter();
  return { ouvrir() { enPage = false; jeux.arreter(); Son.taire(); cartes.arreter(); if (vive) vive.boite.classList.remove('vive'); vive = null; toile.style.display = 'none'; montrer('favoris'); peindre('#4a1230'); barre.situer('#favoris'); ranger(); scrollTo({ top: 0, behavior: 'instant' }); document.title = 'My room, Fleurs en code'; setTimeout(tourDeRole, 300, true); } };
})();
// Ces pages reçoivent leur code quand on y entre, ou dès qu'on approche de leur lien.
const CONSTRUIRE = {
  visite() {},
  musique() { musique = Musique.creer({ $, calme, salles: SALLES, contexte: () => Son.allumer(), choisir: danser }); },
  monde() { monde = Monde.creer({ $, calme, trouver, photo, radio }); },
  semis() { potager = Potager.creer({ $, el, calme, entrer: montrerJardin, redessiner: () => rendre() }); },
  codes() { codage = Codage.creer({ $, el, calme, trouver, photo, salles: [...SALLES, VILLES], colorer: (e, texte, n) => { ecrire.remplir(e, n || '', texte); if (!n) e.firstChild.remove(); }, montrer: essayer, relancer: rejouer, changer(o) { essaiCode = { hier: enBoucle(), ...o }; palette = o.palette; graine = o.graine; if (calme) rendre(); } }); },
  atelier() { OUVRAGES.push(FLEURISTE, COMPOSITEUR, TRACE); atelier = creerAtelier(); },
}, construites = new Set();
let annonce = 0;
const patienter = (id, premier) => {
  const moi = ++annonce; clearTimeout(patienter.t); $('patience').hidden = true; if (!id) return; if (premier) $('accueil').hidden = true;
  const dire = (texte, rate) => { $('patience').classList.toggle('rate', !!rate); $('patience').firstElementChild.textContent = texte; $('patience').hidden = false; };
  patienter.t = setTimeout(dire, 200, 'Opening…');
  Paquets.page(id).then(() => { if (moi !== annonce) return; router(premier); if (!premier) viser(); }, () => {
    if (moi !== annonce) return; clearTimeout(patienter.t); dire('This page didn’t load. Check your connection, then try again.', true); $('patience').lastElementChild.onclick = () => patienter(id, premier);
  });
};
for (const n of ['pointerover', 'pointerdown', 'focusin']) document.addEventListener(n, e => { const id = e.target.closest?.('a[href^="#"]')?.hash.slice(1).split('?')[0]; if (id && Paquets.a(id)) Paquets.page(id).catch(() => {}); }, { passive: true });
const router = premier => {
  const id = location.hash.slice(1).split('?')[0]; patienter(); if (id === 'monde' ? trouver(radio.ville)?.ville : trouver(id)) radio.verifier(); else radio.arreter();
  if (Paquets.a(id)) { if (!Paquets.pret(id)) { patienter(id, premier); return 'attend'; } if (!construites.has(id)) { construites.add(id); CONSTRUIRE[id](); } }
  if ($('ecrireCarte').open) $('ecrireCarte').close(); if (id === 'carte' && cartes.recevoir()) return; if (id === 'codes') { coder(); return; } if (id === 'semis') { jardiner(); return; } if (id === 'visite') { visite.ouvrir(); return; } if (id === 'favoris') { salon.ouvrir(); return; } if (id === 'apropos') { apropos(); return; } if (id === 'musique') { ecouter(); return; } if (id === 'monde') { voyager(); return; }
  const c = id === 'atelier' ? ATELIER : trouver(id), salle = SALLES.find(s => s.id === id) || (id === 'envers' ? { id, ids: [] } : undefined);
  if (!c && !enPage && !premier && !$('accueil').hidden) return;                               // simple défilement dans la galerie
  const deCarte = !$('carte').hidden || !$('favoris').hidden && !c || !$('apropos').hidden || !$('codes').hidden || !$('semis').hidden || !$('visite').hidden || !$('musique').hidden || !$('monde').hidden || !!c && !enPage && !cadreDe(c), agir = () => c === ATELIER ? atelier.ouvrir() : c ? ouvrir(c) : fermer(salle);
  if (premier || calme || deCarte || !document.startViewTransition) { agir(); return; }
  // L'image choisie quitte le mur et grandit jusqu'à sa place dans la page.
  const page = x => OUVRAGES.includes(x) ? $('cadreAtelier') : $('cadre'), de = enPage ? page(creation) : (vive && vive.c === c && visible(vive) ? vive : cadreDe(c)).boite; de.style.viewTransitionName = 'image';
  let vers; const tr = document.startViewTransition(() => { de.style.viewTransitionName = ''; agir(); viser(); vers = c ? page(c) : vive && vive.boite; if (vers) vers.style.viewTransitionName = 'image'; });
  tr.finished.finally(() => { if (vers) vers.style.viewTransitionName = ''; });
  tr.ready.catch(() => {});
};
// ---------- Le musée suit l'heure et la saison du visiteur, qui peut aussi les choisir ----------
for (const [quoi, titre, noms] of [['heure', 'Time of day', Heure.PHASES], ['saison', 'Season', Heure.SAISONS]]) {
  const f = el('fieldset'), puces = el('div', 'puces'); f.append(el('legend', '', titre), puces);
  for (const [id, nom] of [['', 'Real one'], ...Object.entries(noms)]) { const l = el('label', 'choix'), i = el('input'); i.type = 'radio'; i.name = quoi; i.checked = !id; i.addEventListener('change', () => Heure.choisir(quoi, id)); l.append(i, el('span', '', nom)); puces.append(l); }
  $('reglerHeure').append(f);
}
$('reglerHeure').addEventListener('beforetoggle', e => { const b = $('heure').getBoundingClientRect(), s = e.target.style; s.left = Math.max(12, Math.min(b.left, innerWidth - Math.min(460, innerWidth - 24) - 12)) + 'px'; s.bottom = innerHeight - b.top + 12 + 'px'; });
Heure.lancer(() => { $('nomHeure').textContent = Heure.nom(); peindre(murVoulu); });

const viser = () => { if (visite.active) $($('choix').hidden ? 'musee' : 'titreChoix').focus({ preventScroll: true, focusVisible: false }); else if (!$('favoris').hidden) $('titreFavoris').focus({ preventScroll: true }); else if (enPage) $(!$('visite').hidden ? 'titreVisite' : !$('codes').hidden ? 'titreCodes' : !$('semis').hidden ? 'titreSemis' : !$('apropos').hidden ? 'titreApropos' : !$('musique').hidden ? 'titreMusique' : !$('monde').hidden ? 'titreMonde' : !$('carte').hidden ? 'pour' : creation === ATELIER ? 'titreAtelier' : 'nom').focus({ preventScroll: true }); };
addEventListener('hashchange', () => { if (router(false) !== 'attend') viser(); });

// ---------- Les cartes à offrir : tout tient dans l'adresse, rien n'est enregistré ----------
const cartes = (() => {
  const adresse = () => (location.protocol === 'file:' ? 'https://cluess70-code.github.io/fleurs-en-code/' : location.origin + location.pathname) + '#carte?' + suite();
  const suite = () => { const q = new URLSearchParams({ i: creation.id, c: palette }); if (vie) q.set('v', vie); if (graine) q.set('g', graine); for (const [k, id] of [['p', 'cartePour'], ['m', 'carteMot'], ['d', 'carteDe']]) { const v = $(id).value.trim(); if (v) q.set(k, v); } return q; };
  const note = $('noteCarte').textContent; let minuteurs = [], plan = null;
  const noter = t => { $('noteCarte').textContent = t; };
  $('offrir').addEventListener('click', () => cartes.composer());
  $('copierCarte').addEventListener('click', async () => { try { await navigator.clipboard.writeText(adresse()); noter('Link copied. Paste it into a message to send your card.'); } catch { noter('Your browser is blocking copying. Open the card, then copy the page address.'); } });
  $('voirCarte').addEventListener('click', () => { location.hash = '#carte?' + suite(); });
  $('envoyerCarte').hidden = !navigator.share; $('envoyerCarte').addEventListener('click', () => navigator.share({ title: 'A card for you', url: adresse() }).catch(() => {}));
  $('ecrireCarte').addEventListener('click', e => { if (e.target === $('ecrireCarte')) $('ecrireCarte').close(); });
  $('ecrireCarte').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); $('copierCarte').click(); } });
  const attendre = (f, ms) => minuteurs.push(setTimeout(f, calme ? 0 : ms)), arreter = () => { minuteurs.forEach(clearTimeout); minuteurs = []; };
  // La carte s'ouvre : l'enveloppe, puis la création qui pousse, puis le message, mot après mot.
  const jouer = () => {
    arreter(); $('fermee').hidden = true; $('ouverte').hidden = false; $('cadreCarte').classList.add('decachetee'); const ok = moteur && !froide(creation); toile.style.display = ok ? 'block' : 'none'; $('cadreCarte').style.backgroundImage = ok ? '' : `url("${image(creation)}")`; debut = performance.now() + (calme ? 0 : 700); rendre();
    const m = $('message'), d = plan.d ? 'From ' + plan.d : ''; m.replaceChildren(...(plan.m || 'This image is for you.').split(/(\s+)/).map(x => { if (!x.trim()) return x; const w = el('span', '', x); return w; })); $('signe').textContent = d; $('signe').classList.remove('la');
    const mots = [...m.children]; mots.forEach((w, i) => attendre(() => w.classList.add('la'), 3400 + i * 130)); attendre(() => { $('signe').classList.add('la'); $('ouverte').classList.add('finie'); }, 3900 + mots.length * 130);
  };
  for (const b of ['ouvrirCarte', 'ouvrirSon']) $(b).addEventListener('click', () => { if (b === 'ouvrirSon') Son.scene(creation.id, salleDe(creation).id); jouer(); $('message').tabIndex = -1; $('message').focus({ preventScroll: true }); }); $('encore').addEventListener('click', () => { $('ouverte').classList.remove('finie'); jouer(); });
  return {
    composer() { $('choisie').textContent = `${creation.nom}, in the color and version you picked.`; noter(note); $('ecrireCarte').showModal(); },
    recevoir() {
      const q = new URLSearchParams(location.hash.split('?')[1] || ''), c = trouver(q.get('i') || ''); if (!c) return false; const lire = (k, n) => (q.get(k) || '').trim().slice(0, n);
      plan = { p: lire('p', 30), m: lire('m', 240), d: lire('d', 30) }; jeux.arreter(); Son.taire(); arreter(); enPage = true; if (vive) vive.boite.classList.remove('vive'); vive = null; montrer('carte'); peindre(salleDe(c).mur); document.documentElement.style.setProperty('--teinte', c.teinte);
      barre.situer('');
      const attend = moteur && froide(c); charger(c, 0, attend); if (attend) moteur.attendre(c).then(() => { if (creation !== c || $('carte').hidden) return; try { moteur.charger(c); } catch (e) { console.error(c.id, e); return; } if (!$('ouverte').hidden) { debut = performance.now(); toile.style.display = 'block'; $('cadreCarte').style.backgroundImage = ''; rendre(); } }, () => {}); if (Object.hasOwn(c.palettes, q.get('c') || '')) palette = q.get('c'); vie = c.reel ? Math.max(0, Math.min(c.reel.choix.length - 1, parseInt(q.get('v')) || 0)) : 0; graine = Math.max(0, Math.min(990, parseInt(q.get('g')) || 0));
      toile.style.display = 'none'; toile.setAttribute('aria-label', c.nom + ', animated illustration'); $('cadreCarte').prepend(toile); $('cadreCarte').classList.remove('decachetee'); $('cadreCarte').style.backgroundImage = moteur ? '' : `url("${image(c)}")`;
      $('fermee').hidden = false; $('ouverte').hidden = true; $('ouverte').classList.remove('finie'); $('pour').textContent = plan.p ? 'A card for ' + plan.p : 'A card for you'; $('parQui').textContent = plan.d ? `${plan.d} picked a living image for you.` : 'Someone picked a living image for you.';
      $('repondre').href = `#${c.id}?essai=offrir`; scrollTo({ top: 0, behavior: 'instant' }); document.title = $('pour').textContent; return true;
    },
    arreter,
  };
})();

$('generer').addEventListener('click', () => { graine = 1 + Math.floor(Math.random() * 990); $('origine').hidden = false; rejouer(); });
$('origine').addEventListener('click', () => { graine = 0; $('origine').hidden = true; $('generer').focus(); rejouer(); });
$('rejouer').addEventListener('click', rejouer);
$('voirCode').addEventListener('click', () => { const oui = $('scene').classList.toggle('seul'); $('voirCode').setAttribute('aria-pressed', !oui); if (calme) rendre(); });

// ---------- L'atelier ----------
const OUVRAGES = [ATELIER], enAtelier = () => enPage && OUVRAGES.includes(creation), lettrage = { texte: '', gros: 1 };
let atelier = { ton: () => 'or', saisir: () => false, glisser() {}, lacher() {}, toucher() {} };
const creerAtelier = () => {
  const E = ATELIER.etat, F = FLEURISTE.etat, D = TRACE.etat, B = COMPOSITEUR, G = B.etat, tons = { ...Object.fromEntries(Object.entries(ATELIER.palettes).map(([k, p]) => [k, p.nom])) };
  let ton = 'or', photoPrete = false, enregistre = false, mode = 'bouquet';
  const MODES = { bouquet: 'Bouquet', fleur: 'Flower', dessin: 'Drawing', mot: 'Word', photo: 'Photo' }, ouvrage = () => mode === 'bouquet' ? B : mode === 'fleur' ? FLEURISTE : mode === 'dessin' ? TRACE : ATELIER;
  // Chaque ouvrage se fait en quelques étapes : on ne montre que les réglages de celle où l'on est. La dernière sert à garder et à partager.
  const ETAPES = { bouquet: ['Flowers', 'Arrange', 'Wrap', 'Finish'], fleur: ['Shape', 'Colors', 'Finish'], dessin: ['Brush', 'Page', 'Finish'], mot: ['Text', 'Look', 'Finish'], photo: ['Photo', 'Look', 'Finish'] }, etapes = {};
  const etaper = n => {
    const l = ETAPES[mode]; if (n !== undefined) etapes[mode] = n; const k = Math.min(etapes[mode] || 0, l.length - 1), fin = k === l.length - 1;
    $('etapes').replaceChildren(...l.map((nom, i) => { const b = el('button', '', nom); b.type = 'button'; if (i === k) b.setAttribute('aria-current', 'step'); b.addEventListener('click', () => { etaper(i); $('etapes').children[i].focus({ preventScroll: true }); }); return b; }));
    for (const x of $('atelier').querySelectorAll('[data-e]')) x.classList.toggle('ailleurs', x.dataset.e === 'fin' ? !fin : +x.dataset.e !== k);
    $('suivant').hidden = fin; if (!fin) $('suivant').textContent = 'Next: ' + l[k + 1].toLowerCase();
  };
  $('suivant').addEventListener('click', () => { etaper((etapes[mode] || 0) + 1); $('etapes').querySelector('[aria-current]').focus({ preventScroll: true }); const y = $('etapes').getBoundingClientRect().top, haut = innerWidth > 820 ? 100 : $('cadreAtelier').closest('.scene').getBoundingClientRect().bottom + 10; if (y < haut) scrollBy({ top: y - haut, behavior: calme ? 'instant' : 'smooth' }); });
  const CONSIGNES = { bouquet: 'Drag to turn it, tap a flower to choose it. The hand lets you move the flowers one by one.', fleur: 'Drag to turn around it. Click to make it close, then bloom again.', dessin: 'Draw right on the image: every line comes alive.', mot: 'Click to send a ripple through your words.', photo: 'Move the mouse to give it depth. Click to send a ripple through it.' };
  // Les petits dessins des boutons, au trait comme dans la barre du haut.
  const trait = d => `<svg class="dessin" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, chemin = d => trait(`<path d="${d}"/>`);
  const IMAGES = {
    bouquet: '<img src="img/bouquet-vignette.jpg" alt="">', fleur: '<img src="img/fleur-studio.jpg" alt="">', dessin: chemin('M4 20c1-4 2-5 3.5-6.5L17 4l3 3-9.5 9.5C9 18 8 19 4 20zM14.5 6.5l3 3'), mot: chemin('M5 7V5h14v2M12 5v14M9 19h6'), photo: Barre.dessin('tableaux'),
    ronde: chemin('M12 21C6 17 4.5 12.5 5.5 8.5a6.7 6.7 0 0 1 13 0C19.5 12.5 18 17 12 21z'), pointue: chemin('M12 21C6 15.5 6.5 9 12 3c5.5 6 6 12.5 0 18z'), coeur: chemin('M12 21C5 16 3.5 11 5 7.5 6.5 4 10.5 4 12 7.5 13.5 4 17.5 4 19 7.5 20.5 11 19 16 12 21z'), ondulee: chemin('M12 21c-3-2-4-4-4.5-6-2-1-2.5-3-1.5-4.5C5 8.5 6 6.5 8 6.5 8.5 4.5 10.5 3.5 12 4.5c1.5-1 3.5 0 4 2 2 0 3 2 2 4 1 1.5.5 3.5-1.5 4.5-.5 2-1.5 4-4.5 6z'), fine: chemin('M12 21c-2.3-5-2.3-13 0-18 2.3 5 2.3 13 0 18z'), frangee: chemin('M12 21C8 17.5 6 13 5.5 7l2 1.5L9 5l1.7 2.7L12 4l1.3 3.7L15 5l1.5 3.5 2-1.5C18 13 16 17.5 12 21z'),
    lierre: chemin('M4 20c7-1 3-9 9-10 4-.7 4-4 7-6M9.5 14c-3 .5-5-1-5-3.5 3-.5 5 1 5 3.5zM13 10c-.5-3 1-5 3-5.5 1 3-.5 5-3 5.5zM12 15.5c2.5-1.5 5-.5 6 1.5-2 1.7-4.7 1-6-1.5z'), lumiere: chemin('M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4'), feu: chemin('M12 3c1 4 5.5 5.5 5.5 11a5.5 5.5 0 0 1-11 0c0-2 1-3.5 2-4.5.3 1.5 1 2.3 2 2.5C10 9 10.5 6 12 3z'), eau: Barre.dessin('eau'),
    etoiles: chemin('M10 4l1.7 4.8L16.5 10.5l-4.8 1.7L10 17l-1.7-4.8L3.5 10.5l4.8-1.7zM18 14.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z'), papillons: chemin('M12 8v10M12 10C10 5 4.5 4 3.5 6.5S6 13 12 12.5M12 10c2-5 7.5-6 8.5-3.5S18 13 12 12.5M12 13c-3.5 0-6 2-5 4.5S11 19 12 15.5M12 13c3.5 0 6 2 5 4.5S13 19 12 15.5'), poissons: chemin('M3 12c3-5 9-6 13-1.5L21 7v10l-5-3.5C12 18 6 17 3 12zM7.5 11h.01'),
  };
  const appliquer = () => {
    const c = ouvrage(), p = c === ATELIER ? ATELIER.palettes[ton === 'origine' ? 'or' : ton] : null; if (creation === c) palette = p ? (ton === 'origine' ? 'or' : ton) : 'perso'; E.teinter = ton !== 'origine';
    $('cadreAtelier').style.setProperty('--teinte', p ? pastille(ATELIER, p) : mode === 'fleur' ? F.petale : mode === 'bouquet' ? couleurDe(G.tiges[0]?.c || G.ruban) : D.couleur);
    if (enAtelier()) history.replaceState(null, '', mode === 'photo' ? '#atelier?photo' : mode === 'dessin' ? '#atelier?dessin' : '#atelier?' + new URLSearchParams({ ...(mode === 'bouquet' ? { bouquet: B.lien() } : mode === 'fleur' ? { fleur: FLEURISTE.lien() } : { mot: E.mot, couleur: ton, decor: E.ambiance, mouvement: E.mouvement, force: E.force }), ...signesDuLien() }));
    $('partage').hidden = mode === 'photo'; $('reglage').hidden = E.mouvement === 'aucun'; if (calme) rendre();
  };
  const signesDuLien = () => ({ ...(lettrage.texte ? { signes: lettrage.texte } : {}), ...(lettrage.gros > 1 ? { gros: lettrage.gros } : {}) });
  const puces = (boite, choix, lire, ecrire) => {
    $(boite).replaceChildren(...Object.entries(choix).map(([id, nom]) => {
      const l = el('label', 'choix'), i = el('input'), s = el('span'); i.type = 'radio'; i.name = boite; i.value = id; i.checked = lire() === id;
      if (ATELIER.palettes[id]) { const b = el('b'); b.style.background = pastille(ATELIER, ATELIER.palettes[id]); s.append(b); }
      if ($(boite).classList.contains('tuiles')) s.innerHTML = IMAGES[id];
      s.append(nom); l.append(i, s); i.addEventListener('change', () => { ecrire(id); appliquer(); }); return l;
    }));
  };
  const chiffres = () => { for (const o of $('atelier').querySelectorAll('.curseur output')) { const i = o.closest('.curseur').querySelector('input'); o.textContent = i.id === 'gros' ? '×' + i.value : i.value + (i.dataset.fleur === 'ouverture' ? '%' : ''); } };
  const encres = () => {
    $('encres').replaceChildren(...TRACE.COULEURS.map(c => { const l = el('label'), i = el('input'), b = el('b'); i.type = 'radio'; i.name = 'encre'; i.checked = D.couleur === c; i.setAttribute('aria-label', 'Color ' + c); b.style.background = c; l.append(i, b); i.addEventListener('change', () => { D.couleur = c; appliquer(); }); return l; }));
    const l = el('label', 'libre'), i = el('input'); i.type = 'color'; i.value = D.couleur; i.setAttribute('aria-label', 'Any other color'); i.title = 'Any other color'; i.addEventListener('input', () => { D.couleur = i.value; for (const r of document.getElementsByName('encre')) r.checked = false; appliquer(); }); l.append(i); $('encres').append(l);
  };
  const reglages = () => {
    puces('modes', MODES, () => mode, changer); etaper();
    if (mode === 'fleur') {
      for (const [boite, liste, k] of [['formes', 'FORMES', 'forme'], ['motifs', 'MOTIFS', 'motif'], ['coeurs', 'COEURS', 'coeur'], ['decorsFleur', 'DECORS', 'decor']]) puces(boite, FLEURISTE[liste], () => F[k], v => FLEURISTE.changer(k, v));
      for (const i of document.querySelectorAll('[data-fleur]')) i.value = F[i.dataset.fleur];
    } else if (mode === 'bouquet') comptoir(); else if (mode === 'dessin') { puces('pinceaux', TRACE.PINCEAUX, () => D.pinceau, v => { D.pinceau = v; }); puces('symetries', TRACE.SYMETRIES, () => D.symetrie, v => { D.symetrie = v; }); puces('decorsDessin', TRACE.DECORS, () => D.decor, v => { D.decor = v; }); $('epaisseur').value = D.taille; encres(); } else {
      puces('tonsAtelier', mode === 'photo' ? { origine: 'Original', ...tons } : tons, () => ton, v => { ton = v; });
      puces('ambiances', ATELIER.AMBIANCES, () => E.ambiance, v => { E.ambiance = v; }); puces('mouvements', ATELIER.MOUVEMENTS, () => E.mouvement, v => { E.mouvement = v; }); $('force').value = E.force; $('mot').value = E.mot;
    }
    for (const [id, oui] of [['partFleur', mode === 'fleur'], ['partBouquet', mode === 'bouquet'], ['deplacer', mode === 'bouquet'], ['partDessin', mode === 'dessin'], ['partMot', mode === 'mot'], ['partPhoto', mode === 'photo'], ['partEffets', ouvrage() === ATELIER], ['partSignes', !!lettrage.texte]]) $(id).hidden = !oui;
    for (const i of document.getElementsByName('signes')) i.checked = !!i.value === !!lettrage.texte; $('gros').value = lettrage.gros; if (lettrage.texte) $('signes').value = lettrage.texte;
    if (mode !== 'bouquet') tenir(false); suivreTige(); $('consigne').textContent = CONSIGNES[mode]; $('ouvrirFond2').hidden = mode === 'photo'; $('invite').hidden = mode !== 'dessin' || !D.exemple; $('cadreAtelier').classList.toggle('feuille', mode === 'dessin'); chiffres(); appliquer();
  };
  // ----- Le comptoir du fleuriste : l'étal, les tiges choisies, l'emballage, puis la liste à emporter -----
  let famille = 'toutes', tenu = false; const rgb = v => `rgb(${v.map(x => Math.min(255, Math.round(Math.pow(x, .85) * 255))).join()})`, couleurDe = t => rgb(B.TONS[t][1]);
  const rond = f => { const i = el('img'); i.src = `img/tiges/${f.id}.webp`; i.alt = ''; i.width = i.height = 88; i.loading = 'lazy'; return i; };
  const parler = t => { $('direBouquet').textContent = t; };
  const tenir = oui => { tenu = oui; B.deFace(oui); $('deplacer').setAttribute('aria-pressed', oui); $('cadreAtelier').classList.toggle('mains', oui); };
  const suivreTige = () => { const t = mode === 'bouquet' && B.tige(); $('tigeChoisie').hidden = !t; if (t) $('tigeChoisie').firstElementChild.textContent = B.FICHES[t.f].nom + ', ' + B.NOMS[t.c].toLowerCase(); };
  const pastilles = (noms, lire, ecrire, titre, groupe) => noms.map(k => { const l = el('label'), i = el('input'), b = el('b'); i.type = 'radio'; i.name = groupe; i.checked = lire() === k; i.setAttribute('aria-label', `${titre}, ${B.NOMS[k].toLowerCase()}`); l.title = B.NOMS[k]; b.style.background = `linear-gradient(135deg, ${rgb(B.TONS[k][1])} 55%, ${rgb(B.TONS[k][2])})`; l.append(i, b); i.addEventListener('change', () => { ecrire(k); const n = i.getAttribute('aria-label'); suite(); [...document.querySelectorAll('#partBouquet input[type=radio]')].find(x => x.getAttribute('aria-label') === n)?.focus({ preventScroll: true }); }); return l; });
  const etal = () => $('etal').replaceChildren(...Object.values(B.FICHES).filter(f => famille === 'toutes' || (famille === 'saison' ? B.enSaison(f) : f.famille === famille)).map(f => {
    const b = el('button'), n = el('i'); b.type = 'button'; b.dataset.f = f.id; b.title = `${f.nom}, ${B.saison(f)}`; b.append(rond(f), el('span', '', f.nom), n);
    b.addEventListener('click', () => { const deja = B.compte().find(l => l.f === f.id); if (!B.ajouter(f.id, deja?.c)) parler(`A bouquet holds ${B.MAX} stems at most. Take one out to make room.`); else parler(`${f.nom} added.`); suite(); }); return b;
  }));
  // Tout ce qui dépend du contenu du bouquet.
  const suite = () => {
    const l = B.liste(), n = G.tiges.length; for (const b of $('etal').children) { const q = G.tiges.filter(t => t.f === b.dataset.f).length; b.lastElementChild.textContent = q || ''; b.setAttribute('aria-label', `Add one: ${b.title}` + (q ? `, ${q} in the bouquet` : '')); }
    $('nombreTiges').textContent = n ? `${n} stem${n > 1 ? 's' : ''}, ${B.MAX} at most.` : 'Your bouquet is empty. Tap a flower above to put in the first stem.';
    $('tigesBouquet').replaceChildren(...l.map((x, i) => {
      const f = B.FICHES[x.f], li = el('li'), t = el('div'), c = el('div', 'encres'), q = el('div', 'compteur'), moins = el('button', '', '−'), plus = el('button', '', '+'); t.append(el('b', '', x.nom), el('span', '', `${x.couleur}, ${x.saison}`)); c.append(...pastilles(f.tons, () => x.c, k => B.teindre(x.f, x.c, k), x.nom, 'ton' + i)); if (f.tons.length > 1) t.append(c);
      moins.type = plus.type = 'button'; moins.dataset.cle = x.f + x.c + '-'; plus.dataset.cle = x.f + x.c + '+'; moins.setAttribute('aria-label', `Remove one ${x.nom}, ${x.couleur}`); plus.setAttribute('aria-label', `Add one ${x.nom}, ${x.couleur}`); plus.disabled = n >= B.MAX; moins.addEventListener('click', () => { B.oter(x.f, x.c); suite(); }); plus.addEventListener('click', () => { B.ajouter(x.f, x.c); suite(); }); q.append(moins, el('output', '', String(x.n)), plus); li.append(rond(f), t, q); return li;
    }));
    $('conseilsBouquet').replaceChildren(...B.conseils().map(([genre, t]) => el('li', genre, t))); $('astucesBouquet').replaceChildren(...[...new Set(l.map(x => x.f))].map(f => { const li = el('li'); li.append(el('b', '', B.FICHES[f].nom + ': '), B.FICHES[f].conseil); return li; })); $('pourFleuriste').hidden = !n; $('autrement').disabled = $('viderBouquet').disabled = !n;
    for (const i of document.getElementsByName('stylesBouquet')) i.checked = i.value === G.style; suivreTige(); if (enPage) appliquer();
  };
  $('tigesBouquet').addEventListener('click', e => { const k = e.target.dataset?.cle; if (k) setTimeout(() => $('tigesBouquet').querySelector(`[data-cle="${k}"]`)?.focus({ preventScroll: true }), 0); });
  const boutons = (boite, choix, faire) => $(boite).replaceChildren(...Object.entries(choix).map(([id, nom]) => { const b = el('button', '', nom); b.type = 'button'; b.addEventListener('click', () => faire(id)); return b; }));
  const comptoir = () => {
    boutons('ideesBouquet', { ...Object.fromEntries(Object.entries(B.IDEES).map(([k, i]) => [k, i[0]])), hasard: 'Surprise me' }, id => { tenir(false); id === 'hasard' ? B.hasard() : B.idee(id); parler(''); reglages(); rejouer(); }); $('ideesBouquet').lastElementChild.insertAdjacentHTML('afterbegin', Barre.dessin('de'));
    puces('famillesBouquet', B.FAMILLES, () => famille, v => { famille = v; etal(); suite(); });
    puces('stylesBouquet', B.STYLES, () => G.style, v => { B.regler('style', v); tenir(v === 'main'); }); puces('papiersBouquet', B.PAPIERS, () => G.papier, v => { B.regler('papier', v); B.regler('style', G.style); }); puces('feuillesBouquet', B.FEUILLES, () => G.vert, v => B.regler('vert', v)); puces('fondsBouquet', B.FONDS, () => G.fond, v => B.regler('fond', v));
    $('rubansBouquet').replaceChildren(...pastilles(B.RUBANS, () => G.ruban, k => B.regler('ruban', k), 'Ribbon', 'ruban')); etal(); suite();
  };
  $('autrement').addEventListener('click', () => { B.autrement(); tenir(false); suite(); }); $('viderBouquet').addEventListener('click', () => { B.vider(); tenir(false); parler(''); suite(); });
  $('deplacer').addEventListener('click', () => { tenir(!tenu); suivreTige(); });
  $('tigeChoisie').addEventListener('click', e => { const q = e.target.closest('button')?.dataset.tige; if (!q) return; B.retoucher(q === 'oter' ? { oter: true } : { taille: q === 'grande' ? 1.09 : 1 / 1.09 }); suite(); });
  $('copierListe').addEventListener('click', async () => { try { await navigator.clipboard.writeText(B.texte()); dire($('copierListe'), 'List copied'); } catch { dire($('copierListe'), 'Your browser won’t copy it'); } });
  // La fiche : l'image du bouquet, et dessous ce qu'il faut demander.
  $('ficheFleuriste').addEventListener('click', () => {
    const [l, h] = [toile.width, toile.height]; toile.width = 1152; toile.height = 1264; fige = true; B.choisir(null); suivreTige(); rendre(); const c = el('canvas'), x = c.getContext('2d'), L = 1200, m = 72, W = L - 2 * m; c.width = L; c.height = 3000;
    const ligne = (t, y, police, encre, pas) => { x.font = police; x.fillStyle = encre; let l = ''; for (const mot of t.split(' ')) { if (l && x.measureText(l + ' ' + mot).width > W) { x.fillText(l, m, y); y += pas; l = mot; } else l = l ? l + ' ' + mot : mot; } x.fillText(l, m, y); return y + pas; };
    x.fillStyle = '#14101c'; x.fillRect(0, 0, L, 3000); x.save(); x.beginPath(); x.roundRect(m, m, W, 1010, 56); x.clip(); x.drawImage(toile, 0, 60, 1152, 1102, m, m, W, 1010); x.restore(); fige = false; toile.width = l; toile.height = h; rendre();
    let y = ligne('My bouquet', 1190, '600 58px Unbounded, sans-serif', '#fff3ea', 80); y += 6; for (const f of B.liste()) { x.fillStyle = couleurDe(f.c); x.beginPath(); x.arc(m + 14, y - 12, 14, 0, 7); x.fill(); x.font = '600 36px Figtree, sans-serif'; x.fillStyle = '#fff3ea'; x.fillText(`${f.n} × ${f.nom}, ${f.couleur.toLowerCase()}`, m + 48, y); x.font = '400 29px Figtree, sans-serif'; x.fillStyle = '#c9bccb'; x.textAlign = 'right'; x.fillText(f.saison, L - m, y); x.textAlign = 'left'; y += 56; }
    y = ligne([G.papier !== 'rien' && B.PAPIERS[G.papier] + ' paper', B.NOMS[G.ruban].toLowerCase() + ' ribbon', G.vert !== 'rien' && B.FEUILLES[G.vert].toLowerCase() + ' leaves'].filter(Boolean).join(', ').replace(/^./, a => a.toUpperCase()) + '.', y + 14, '400 32px Figtree, sans-serif', '#fff3ea', 44); for (const [, t] of B.conseils()) y = ligne(t, y + 8, '400 29px Figtree, sans-serif', '#c9bccb', 40); y = ligne('Fleurs en code', y + 34, '500 26px Figtree, sans-serif', '#8f8296', 40);
    const f = el('canvas'); f.width = L; f.height = Math.round(y + 24); f.getContext('2d').drawImage(c, 0, 0); f.toBlob(b => telecharger(b, 'my-bouquet-florist-card.png'), 'image/png');
  });
  // Passe d'un ouvrage à l'autre sans quitter la page.
  const installer = () => { const c = ouvrage(); if (creation !== c || !toile.parentNode.isSameNode($('cadreAtelier'))) { const ok = charger(c, 0); $('cadreAtelier').prepend(toile); loupe.installer(); toile.style.display = ok ? 'block' : 'none'; } };
  const changer = m => {
    if (m === 'photo' && !photoPrete) { versPhoto('img/exemple-chat.jpg'); return; }
    mode = m; if (m === 'mot') versMot($('mot').value || E.mot); if (m === 'photo') { E.type = 'photo'; E.version++; ton = 'origine'; } if (enPage) installer(); reglages(); $('modes').querySelector(':checked')?.focus({ preventScroll: true }); rejouer();
  };
  for (const i of document.querySelectorAll('[data-fleur]')) i.addEventListener('input', () => { FLEURISTE.changer(i.dataset.fleur, i.value); chiffres(); appliquer(); });
  $('fleurHasard').insertAdjacentHTML('afterbegin', Barre.dessin('de')); $('fleurHasard').addEventListener('click', () => { FLEURISTE.hasard(); reglages(); rejouer(); });
  $('epaisseur').addEventListener('input', e => { D.taille = +e.target.value; chiffres(); });
  $('defaire').addEventListener('click', () => { TRACE.annuler(); $('invite').hidden = true; if (calme) rendre(); }); $('vider').addEventListener('click', () => { TRACE.vider(); $('invite').hidden = false; if (calme) rendre(); });
  $('revoir').addEventListener('click', () => rejouer());
  for (const i of document.getElementsByName('signes')) if (i.type === 'radio') i.addEventListener('change', () => { lettrage.texte = i.value ? $('signes').value || 'I love you ' : ''; if (i.value && lettrage.gros < 2) lettrage.gros = 2.5; if (!i.value) lettrage.gros = 1; reglages(); });
  $('signes').addEventListener('input', e => { lettrage.texte = e.target.value.trim() ? e.target.value : ' '; appliquer(); }); $('gros').addEventListener('input', e => { lettrage.gros = +e.target.value; chiffres(); appliquer(); });
  const versPhoto = async src => {
    $('souci').hidden = true; const i = new Image(); i.src = src;
    try { await i.decode(); } catch { $('souci').textContent = 'This image won’t open. Try a JPG or PNG file.'; $('souci').hidden = false; return; }
    ATELIER.photo(i); $('cadre0').value = .5; photoPrete = true; mode = 'photo'; ton = 'origine'; if (enPage) installer(); reglages(); rejouer();
  };
  const versMot = m => { ATELIER.mot(m || 'Hello'); if (ton === 'origine') ton = 'or'; };
  const fichier = f => { if (f) { const u = URL.createObjectURL(f); versPhoto(u).finally(() => URL.revokeObjectURL(u)); } };
  $('mot').addEventListener('input', e => { ATELIER.mot(e.target.value || ' '); appliquer(); });
  $('fichier').addEventListener('change', e => { fichier(e.target.files[0]); e.target.value = ''; }); $('exemple').addEventListener('click', () => versPhoto('img/exemple-chat.jpg'));
  $('cadre0').addEventListener('input', e => { ATELIER.placer(+e.target.value); if (calme) rendre(); });
  $('force').addEventListener('input', e => { E.force = +e.target.value; appliquer(); });
  for (const n of ['dragover', 'drop']) $('atelier').addEventListener(n, e => { e.preventDefault(); if (n === 'drop') fichier([...e.dataTransfer.files].find(f => f.type.startsWith('image/'))); });

  const nomFichier = ext => (mode === 'bouquet' ? 'my-bouquet' : mode === 'fleur' ? 'my-flower' : mode === 'dessin' ? 'my-drawing' : mode === 'photo' ? 'my-photo' : E.mot.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'studio') + '-in-code.' + ext;
  const telecharger = (blob, nom) => { const a = el('a'); a.href = URL.createObjectURL(blob); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); };
  const dire = (b, texte) => { const avant = b.dataset.nom ||= b.textContent; b.textContent = texte; clearTimeout(b.minuteur); b.minuteur = setTimeout(() => { b.textContent = avant; }, 2600); };
  $('cliche').addEventListener('click', () => {
    const [l, h] = [toile.width, toile.height]; toile.width = 1152; toile.height = 1264; fige = true; rendre(); toile.toBlob(b => { fige = false; toile.width = l; toile.height = h; rendre(); telecharger(b, nomFichier('png')); }, 'image/png');
  });
  const format = typeof MediaRecorder === 'undefined' || !toile.captureStream ? null : ['video/mp4;codecs=avc1.42E01F', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(f => MediaRecorder.isTypeSupported(f));
  if (!format || calme) $('film').hidden = true;
  $('film').addEventListener('click', () => {
    if (enregistre) return; enregistre = true; const b = $('film'), nom = b.textContent, [l, h] = [toile.width, toile.height]; toile.width = 720; toile.height = 790; fige = true;
    const flux = toile.captureStream(30), m = new MediaRecorder(flux, { mimeType: format, videoBitsPerSecond: 9e6 }), bouts = []; let reste = 8;
    const fin = () => { clearInterval(tic); if (m.state !== 'inactive') m.stop(); }, tic = setInterval(() => { if (--reste <= 0 || !enAtelier()) fin(); else b.textContent = `Recording, ${reste} s left`; }, 1000);
    m.ondataavailable = e => { if (e.data.size) bouts.push(e.data); };
    m.onstop = () => { flux.getTracks().forEach(t => t.stop()); fige = false; toile.width = l; toile.height = h; enregistre = false; b.textContent = nom; if (reste <= 0) telecharger(new Blob(bouts, { type: format.split(';')[0] }), nomFichier(format.includes('mp4') ? 'mp4' : 'webm')); };
    rejouer(); rendre(); b.textContent = `Recording, ${reste} s left`; m.start(500);
  });
  $('partage').addEventListener('click', async e => { if (mode === 'dessin') history.replaceState(null, '', '#atelier?' + new URLSearchParams({ dessin: TRACE.lien(), ...signesDuLien() })); try { await navigator.clipboard.writeText(location.href); dire(e.currentTarget || $('partage'), 'Link copied'); } catch { dire($('partage'), 'Copy the link from the address bar'); } });
  return {
    ouvrir() {
      const q = new URLSearchParams(location.hash.split('?')[1] || ''), choix = (n, l, d) => Object.hasOwn(l, q.get(n) || '') ? q.get(n) : d;
      enPage = true; jeux.arreter(); if (vive) vive.boite.classList.remove('vive'); vive = null; Son.taire(); montrer('atelier'); peindre($('etabli').dataset.mur);
      barre.situer('#atelier');
      ton = choix('couleur', tons, ton); E.ambiance = choix('decor', ATELIER.AMBIANCES, E.ambiance); E.mouvement = choix('mouvement', ATELIER.MOUVEMENTS, E.mouvement); if (q.has('force')) E.force = Math.max(0, Math.min(1, +q.get('force') || 0));
      if (q.has('signes')) lettrage.texte = [...q.get('signes')].slice(0, 24).join(''); if (q.has('gros')) lettrage.gros = Math.max(1, Math.min(4, +q.get('gros') || 1));
      if (q.has('mot')) { mode = 'mot'; versMot(q.get('mot')); } else if (q.has('bouquet')) { mode = 'bouquet'; B.lire(q.get('bouquet')); } else if (q.has('fleur')) { mode = 'fleur'; FLEURISTE.lire(q.get('fleur')); } else if (q.has('dessin')) { mode = 'dessin'; if (q.get('dessin')) TRACE.lire(q.get('dessin')); } else if (q.has('photo') && photoPrete) { mode = 'photo'; E.type = 'photo'; E.version++; ton = 'origine'; }
      toile.setAttribute('aria-label', 'Your animated image'); creation = null; installer(); reglages(); if (q.has('photo') && !photoPrete) versPhoto('img/exemple-chat.jpg');
      rendre(); scrollTo({ top: 0, behavior: 'instant' }); document.title = 'The studio, Fleurs en code';
    },
    // La main dans le bouquet : saisir une fleur, la déplacer, la lâcher ; ou la choisir d'un simple clic.
    saisir(x, y) { if (!tenu) return false; const id = B.viser(x, y); if (!id) return false; B.choisir(id); suivreTige(); return true; }, glisser: (dx, dy) => { B.deplacer(dx, dy); if (calme) rendre(); }, lacher: () => suite(),
    toucher(x, y) { const id = B.viser(x, y); B.choisir(id === G.choisie ? null : id); suivreTige(); },
    ton: () => ton === 'origine' ? 'or' : ton,
  };
};

// ---------- Souris et doigt ----------
let bouture = null;                                         // la fleur qu'on déplace dans le bouquet : [doigt, x, y]
let plume = null;                                            // le doigt ou la souris qui dessine dans l'atelier
addEventListener('pointermove', e => { if (e.pointerId !== plume) return; for (const x of e.getCoalescedEvents?.() || [e]) TRACE.suite(loupe.point(x.clientX, x.clientY)); if (calme) rendre(); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId === plume) { TRACE.fin(n === 'pointerup'); plume = null; if (calme) rendre(); } });
addEventListener('pointermove', e => { if (bouture?.[0] !== e.pointerId) return; const p = loupe.point(e.clientX, e.clientY); atelier.glisser(p[0] - bouture[1], p[1] - bouture[2]); bouture[1] = p[0]; bouture[2] = p[1]; });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (bouture?.[0] === e.pointerId) { bouture = null; atelier.lacher(); } });
addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' && !guide && !prise) { but[0] = e.clientX / innerWidth * 2 - 1; but[1] = e.clientY / innerHeight * 2 - 1; }
  if (!prise || prise.id !== e.pointerId) return; if (Math.hypot(e.clientX - prise.x, e.clientY - prise.y) > 7) prise.bouge = true; if (loupe.occupe || !prise.bouge) return;
  const l = Math.min(toile.clientWidth, toile.clientHeight) || 1; tire[0] = (e.clientX - prise.x) / l * 5.2; tire[1] = Math.max(-1.3, Math.min(1.3, (e.clientY - prise.y) / l * 3));
  if (calme) rendre();
});
toile.addEventListener('pointerdown', e => {
  if (enVisite) return; if (film.actif) { film.toucher(e); return; } if (!enPage) return;
  if (creation === window.TRACE && !loupe.occupe) { if (plume !== null) { TRACE.fin(false); plume = null; return; } if (e.button) return; $('invite').hidden = true; plume = e.pointerId; toile.setPointerCapture(plume); TRACE.debut(loupe.point(e.clientX, e.clientY)); if (calme) rendre(); return; }
  if (creation === window.COMPOSITEUR && !loupe.occupe && !e.button) { if (bouture) return; const p = loupe.point(e.clientX, e.clientY); if (atelier.saisir(...p)) { bouture = [e.pointerId, ...p]; toile.setPointerCapture(e.pointerId); return; } }
  if (jeux.saisir(e)) return;
  if (prise) { prise.bouge = true; return; } prise = { id: e.pointerId, x: e.clientX, y: e.clientY, ou: loupe.point(e.clientX, e.clientY) }; tire.fill(0); toile.setPointerCapture(e.pointerId);
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => {
  if (!prise || prise.id !== e.pointerId) return; const p = prise; prise = null; tire.fill(0);
  if (!p.bouge && n === 'pointerup') { clic = [...p.ou, performance.now()]; Son.clic(creation.id); if (creation === window.COMPOSITEUR) atelier.toucher(...p.ou); } if (calme) rendre();      // sans glisser, c'est un clic
});

// ---------- Les façons de jouer, propres à chaque création, et le son ----------
const toucher = (x, y) => { const age = (performance.now() - clic[2]) / 1000; if (age < (creation.repos || 1.4)) return false; clic = [x, y, performance.now()]; Son.clic(creation.id); if (calme) rendre(); return true; };
const sons = (() => {
  const dire = t => { $('direSon').textContent = t; }, allumes = {};
  // L'ambiance ou la musique du visiteur : une seule à la fois.
  const bouton = (id, autre, consigne, demarrer) => {
    const b = $(id), eteindre = () => { b.setAttribute('aria-pressed', 'false'); delete allumes[id]; if (!Object.keys(allumes).length) dire(''); };
    b.addEventListener('click', async () => {
      if (allumes[id]) { allumes[id](); return; } if (b.dataset.attend) return; b.dataset.attend = 1; if (allumes[autre]) allumes[autre](); radio.arreter(); jeux.taireMicro();
      try { const stop = await demarrer(eteindre); allumes[id] = stop; b.setAttribute('aria-pressed', 'true'); dire(consigne); if (!enPage || enAtelier()) stop(); } catch (e) { dire(e.message); }
      delete b.dataset.attend;
    });
  };
  bouton('ambiance', 'danser', 'Every sound is made in code. Tap the image to trigger another one.', async fin => { Son.scene(creation.id, salleDe(creation).id); return () => { Son.taire(); fin(); }; });
  // Le visiteur choisit un morceau sur son appareil ; un second clic l'arrête.
  let choisi = null; bouton('danser', 'ambiance', 'The image dances to your music. The file stays on your device.', async fin => { try { await Son.musique.jouer(choisi); } catch { throw new Error('This file won’t play. Try an MP3, M4A or WAV.'); } return () => { Son.musique.arreter(); fin(); }; });
  $('danser').addEventListener('click', e => { if (!allumes.danser && !choisi) { e.stopImmediatePropagation(); $('morceau').click(); } }, true);
  $('morceau').addEventListener('change', e => { choisi = e.target.files[0]; e.target.value = ''; if (choisi) { $('danser').click(); choisi = null; } }); $('danser').hidden = calme;
  // Chaque création a aussi son morceau, écrit en code : la première pastille le lance, et dit d'où il vient.
  const air = $('airVille'), lien = (t, h) => { const a = el('a', '', t); a.href = h; return a; };
  const titrer = () => {
    const v = aSonAir(creation); $('sonVille').hidden = !v; const ecrit = !!v && radio.ville === creation.id, avant = $('piece').classList.contains('enMusique'); $('piece').classList.toggle('enMusique', ecrit); $('voixVille').hidden = !ecrit; if (ecrit !== avant) { if (calme) rendre(); if (ecrit) scrollTo({ top: 0, behavior: calme ? 'instant' : 'smooth' }); } if (!v) return; const m = airDe(creation), joue = radio.ville === creation.id, p = $('direAir'); air.setAttribute('aria-pressed', joue);
    const style = m && (m.ville ? `${m.style} from ${creation.nom}` : m.style); $('nomAir').textContent = m ? m.nom : 'Its music, in code'; $('styleAir').textContent = m ? style : creation.nom; p.replaceChildren(); $('styleVoix').textContent = m ? `${style}, ${m.tempo} bpm` : ''; $('nomVoix').textContent = m ? m.nom : ''; p.hidden = !m || !joue || !(m.esprit || m.air); if (!p.hidden && m.air) p.textContent = m.texte; else if (!p.hidden) { const a = lien(`“${m.esprit.titre}” by ${m.esprit.artiste}`, 'https://www.tiktok.com/@zigzagfm.music/video/' + m.esprit.video); a.target = '_blank'; a.rel = 'noopener'; p.append('An original track, in the spirit of ', a, '.'); }
  };
  $('fermerVoix').addEventListener('click', () => { radio.arreter(); air.focus({ preventScroll: true, focusVisible: false }); });
  radio.prevenir(titrer); air.addEventListener('click', () => { if (radio.ville === creation.id) { radio.arreter(); return; } for (const k in allumes) allumes[k](); jeux.taireMicro(); radio.allumer(creation.id).catch(e => dire(e.message)); titrer(); });
  return { suivre() { if (aSonAir(creation)) { radio.suivre(creation.id, true); Paquets.page(boiteDe(creation)).then(titrer, () => {}); } titrer(); if (allumes.ambiance) Son.scene(creation.id, salleDe(creation).id); }, arreter() { for (const k in allumes) allumes[k](); dire(''); } };
})();
const jeux = (() => {
  // Sur téléphone et en plein écran, les boutons sont loin de l'image : la consigne s'affiche dessus, puis se replie.
  let replier = 0; const dire = t => { $('dire').textContent = t; const c = $('consigneJeu'); c.firstChild.textContent = t; c.hidden = !partie || !t; c.classList.remove('court'); clearTimeout(replier); replier = setTimeout(() => c.classList.add('court'), 6500); };
  const liste = $('listeJeux'), ENTEND = ['souffle', 'voix', 'claque'];
  let partie = null, essai = null, tour = 0, doigt = null, hier = 0;
  const poids = { poids: 0, valeurs: {} }, joue = () => !!partie && !partie.fini;
  const relancer = t => { debut = enBoucle() - t * 1000; };
  const quitter = () => {
    tour++; if (!partie) return; const p = partie; partie = null; doigt = null; p.stop?.(); p.bouton.setAttribute('aria-pressed', 'false'); p.bouton.style.removeProperty('--force'); $('cadre').classList.remove('enJeu'); $('apercuCamera').hidden = true;
    if (p.m.temps !== null) relancer(p.m.temps); guide = null; but.fill(0); dire(''); if (calme) { poids.poids = 0; rendre(); }
  };
  // Le micro entendrait les bruits du jeu : ils se taisent quand il écoute.
  const capter = (genre, m, b, fin) => {
    const g = m.geste, force = v => { b.style.setProperty('--force', v); g.niveau?.(v); }, declic = v => g.declic?.(v);
    if (genre === 'main') { const v = $('apercuCamera'); return Sens.camera({ apercu: v, fin, bouge: (x, y, la) => { if (partie?.m !== m) return; v.hidden = false; guide = [x * 576, y * 632, la]; but[0] = (x * 2 - 1) * la; but[1] = (y * 2 - 1) * la; }, geste: (x, y) => toucher(x * 576, y * 632) }); }
    if (genre === 'secousse') return Sens.secousse(declic); if (genre === 'pente') return Sens.pente((x, y) => g.pente(x, y));
    return Sens.micro({ genre, fin, niveau: force, souffle: declic, claque: declic });
  };
  const jouer = async (d, b) => {
    if (partie?.bouton === b) { quitter(); return; } quitter(); const moi = tour, c = creation; if (!moteur) return; if (froide(c)) { dire('One moment, the image is getting ready.'); try { await moteur.attendre(c); } catch { return; } if (tour !== moi) return; }
    const m = Jouer.lancer(d, { creation: c, palette: () => palette, clic: toucher, dire: t => { if (partie?.m === m) dire(t); }, son: (n, x) => { if (!ENTEND.includes(m.geste.capteur)) Son.geste(n, x); }, jouer: (i, n, x) => Son.note(i, n, x), recommencer: () => relancer(0), fixer: relancer });
    const p = partie = { m, bouton: b, stop: null, d }, genre = m.geste.capteur; hier = performance.now(); if (calme) debut = hier - FIN * 1000;
    poids.valeurs = m.tient; poids.poids = 0; b.setAttribute('aria-pressed', 'true'); $('cadre').classList.toggle('enJeu', !!m.geste.poser); dire(d.dit);
    const v = $('cadre').getBoundingClientRect(); if (Math.min(v.bottom, innerHeight) - Math.max(v.top, 60) < v.height * .6) $('cadre').scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' });
    if (genre) {
      if (ENTEND.includes(genre)) { sons.arreter(); radio.arreter(); dire('Your browser is asking for access to the microphone.'); } if (genre === 'main') dire('Your browser is asking for access to the camera.');
      try { const stop = await capter(genre, m, b, () => { if (partie === p) { p.stop = null; quitter(); } }); if (partie !== p) { stop(); return; } p.stop = stop; dire(d.dit); }
      catch (e) { if (tour === moi || partie === p) { if (m.geste.poser && partie === p) { dire(e.message + ' Clicking the image works too.'); } else { quitter(); dire(e.message); } } }
    }
    if (calme) { const pas = () => { if (partie !== p) return; rendre(); requestAnimationFrame(pas); }; pas(); }
  };
  const montrer = () => {
    const c = creation, L = window.Jouer && moteur ? Jouer.pour(c) : []; $('jeux').hidden = !L.length;
    liste.replaceChildren(...L.map(d => { const b = document.createElement('button'); b.type = 'button'; b.dataset.jeu = d.cle; b.setAttribute('aria-pressed', 'false'); b.innerHTML = Jouer.dessin(d.ic); b.append(d.nom); b.classList.toggle('appel', d.cle === essai); b.addEventListener('click', () => jouer(d, b)); return b; }));
  };
  $('consigneJeu').lastChild.addEventListener('click', quitter);
  // Pendant un jeu, le doigt posé sur l'image joue au lieu de la faire tourner.
  const geste = () => partie && enPage && !enAtelier() && !loupe.occupe ? partie.m.geste : null, ici = e => loupe.point(e.clientX, e.clientY);
  addEventListener('pointermove', e => { const g = geste(); if (!g) return; if (e.pointerId === doigt) g.glisser?.(...ici(e)); else if (doigt === null && g.survol && e.pointerType === 'mouse' && e.target === toile) g.survol(...ici(e)); });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId !== doigt) return; doigt = null; partie?.m.geste.lever?.(...ici(e)); });
  return {
    suivre(voulu) { quitter(); sons.suivre(); essai = voulu; $('jeux').hidden = true; liste.replaceChildren(); const c = creation; Paquets.page('jeux').then(() => { if (creation === c && enPage && !enAtelier()) montrer(); }, () => {}); },
    arreter() { quitter(); sons.arreter(); }, taireMicro() { if (partie && ENTEND.includes(partie.m.geste.capteur)) quitter(); },
    saisir(e) { const g = geste(); if (!g?.poser || e.button) return false; if (doigt !== null) return true; doigt = e.pointerId; toile.setPointerCapture(doigt); g.poser(...ici(e)); return true; },
    get angle() { return partie?.m.angle; },
    // Avant chaque image : le jeu avance, et dit ce qu'il change au temps, au vent, au regard.
    avancer() {
      const n = performance.now(), dt = Math.min(.4, Math.max(0, (n - hier) / 1000)); hier = n; poids.poids = Math.max(0, Math.min(1, poids.poids + dt * (partie ? 1.8 : -1.4))); if (!partie) return poids.poids ? { tient: poids } : null;
      const m = partie.m; for (let r = dt; r > 1e-4 && partie; r -= .05) m.avancer(Math.min(.05, r)); if (!partie) return { tient: poids }; debut -= ((m.vitesse - 1) * dt + m.avance) * 1000; m.avance = 0; if (m.vitesse < 1) clic[2] += (1 - m.vitesse) * dt * 1000; debut = Math.min(debut, enBoucle());
      if (m.temps !== null) relancer(m.temps); if (m.souris) for (const i of [0, 1]) { souris[i] += (m.souris[i] - souris[i]) * .22; but[i] = m.souris[i]; }
      return { tient: poids, jeu: m.dessiner, main: m.main || guide };
    },
  };
})();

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
    remplir,
    depart() {
      const c = creation; code.replaceChildren(); lignes = []; if (!c.source) { Paquets.creation(c).then(() => { if (creation === c && !$('piece').hidden) this.depart(); }, () => {}); return; }
      lignes = c.source.split('\n').filter(l => l.trim() && !/^#version|^precision/.test(l));
      for (n = 0; n < 14; n++) { const i = n % lignes.length; remplir(ligne(), i + 1, lignes[i]); }
      k = 0;
    },
    avancer() {
      if (!lignes.length) return;
      const txt = lignes[n % lignes.length];
      if (!k) ligne();
      k = Math.min(txt.length, k + 2);
      remplir(code.lastChild, n % lignes.length + 1, txt.slice(0, k));
      if (k >= txt.length) { n++; k = 0; }
    },
  };
})();
if (!calme) setInterval(() => { if (!$('piece').hidden && !document.hidden && !$('scene').classList.contains('seul')) ecrire.avancer(); }, 45);

// ---------- Boucle ----------
// L'heure de l'image affichée, plus régulière que l'heure du calcul.
let horloge = 0;
function enBoucle() { return Math.max(horloge, performance.now() - 40); }
function rendre() {
  if (enVisite) { if (!calme) visite.image(enBoucle()); return; }
  if (!moteur || !creation || (!film.actif && froide(creation))) return; if (film.actif) { for (const i of [0, 1]) souris[i] += (but[i] - souris[i]) * .07; film.rendre(finesse, souris); return; }
  const d = Math.min(devicePixelRatio || 1, enPage ? 2 : 1.5) * finesse, large = toile.parentNode.clientWidth || 512, haut = toile.parentNode.clientHeight, r = loupe.large ? Math.min(d, Math.sqrt(2.8e6 * finesse / (large * haut))) : d, l = Math.max(1, Math.round(enPage ? large * r : Math.min(960, large * Math.max(d, 1.25)))), h = Math.round(loupe.large ? haut * r : l * 632 / 576);
  if (!fige && (toile.width !== l || toile.height !== h)) { toile.width = l; toile.height = h; }
  for (const i of [0, 1]) souris[i] += (but[i] - souris[i]) * .07;
  suivre(); if (creation === window.SEMIS) { cultiver(d); return; }
  const son = Son.musique.lire() || musique.lire() || radio.lire(); if (son) { debut -= son.bande[0] * 22; if (son.fort && !prise) { const age = (performance.now() - clic[2]) / 1000; if (age > (creation.repos || 2.6)) clic = [130 + Math.random() * 316, 130 + Math.random() * 250, performance.now()]; } }
  if (essaiCode) { const n = enBoucle(); debut += Math.min(100, n - essaiCode.hier) * (1 - essaiCode.vitesse); essaiCode.hier = n; }
  const jeu = enPage && !fige ? jeux.avancer() : null, t = force ?? (calme && !jeu?.jeu ? FIN : Math.max(0, (enBoucle() - debut) / 1000));
  moteur.rendre(t, { palette, vie: varier(), graine, souris, angle, tenu: !!prise && !!prise.bouge && !loupe.occupe, clic: [clic[0], clic[1], Math.min(99, (performance.now() - clic[2]) / 1000)], main: guide, ...jeu, musique: son && son.bande, ...(enAtelier() && { lettrage }), ...(essaiCode && { lettrage: essaiCode.lettrage }), ...(enPage && !fige ? loupe.viser(l, h, finesse) : { cadre: ouverture(l, h) }) });
}
// Le jardin remplit tout son cadre, large ou haut : la scène s'étend au lieu de s'étirer.
let culture = 0;
function cultiver(d) {
  const l0 = $('cadreSemis').clientWidth, h0 = $('cadreSemis').clientHeight; if (!l0 || !h0) return; const r = Math.min(d, Math.sqrt(2.2e6 * finesse / (l0 * h0))), l = Math.round(l0 * r), h = Math.round(h0 * r); if (toile.width !== l || toile.height !== h) { toile.width = l; toile.height = h; }
  const n = performance.now(), ecran = potager.cadrer(l0, h0); SEMIS.avancer(Math.min(.05, (n - culture) / 1000), calme); culture = n;
  moteur.rendre(calme ? FIN : Math.max(0, (enBoucle() - debut) / 1000), { palette: 'soi', graine: 0, souris, angle, clic: [0, 0, Math.min(99, (n - clic[2]) / 1000)], cadre: [0, 0, l, h], points: r, net: 1, ecran });
}
addEventListener('peinture', () => { if (calme) rendre(); });          // sans boucle, un tableau dont les coups de pinceau arrivent tard doit être redessiné
new ResizeObserver(() => { if (enPage && (calme || force !== null)) rendre(); }).observe($('cadre'));
// Si l'ordinateur peine, on réduit la finesse de l'image plutôt que la fluidité.
const proche = k => { const b = k.boite.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth; };
let avant = 0, lent = 0;
const boucle = maintenant => {
  const dt = maintenant - avant; avant = horloge = maintenant;
  if (dt > 42 && dt < 250 && !document.hidden) lent++; else if (lent) lent -= .5;
  if (lent > 60 && finesse > .6) { finesse -= .2; lent = 0; }
  if (force === null && toile.style.display === 'block' && (enPage || !vive || film.actif || proche(vive))) rendre();
  requestAnimationFrame(boucle);
};
film = Envers.creer({ moteur, toile, calme, trouver, colorer: ecrire.remplir, peindre: mur => { if (ici && ici.id === 'envers') peindre(mur); } });
router(true);
if (moteur && !calme) for (const [i, id] of ['dragon', 'cerisier', 'trounoir'].entries()) setTimeout(() => moteur.attendre(trouver(id)).then(() => { try { moteur.preparer(trouver(id)); } catch (e) { console.error(id, e); } }, () => {}), 4500 + i * 1200);
if (!calme) requestAnimationFrame(boucle);
document.fonts.load('900 expanded 100px "Mona Sans"').then(() => { ATELIER.etat.version++; }, () => {});
// Prépare en douceur les créations qui approchent de l'écran, pour que le survol réponde tout de suite.
if (moteur && !calme) {
  const file = new Set(), oeil = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting) { file.add(cadres.find(k => k.boite === e.target).c); oeil.unobserve(e.target); } }, { rootMargin: '30%' });
  for (const k of cadres) oeil.observe(k.boite);
  let enCours = false; setInterval(() => {
    const [c] = file; if (!c || enCours || document.hidden || enPage || performance.now() - defile < 500) return; file.delete(c); if (moteur.prete(c)) return; enCours = true;
    const calmer = f => { if (performance.now() - defile < 500) setTimeout(() => calmer(f), 600); else f(); }, essayer = f => { try { f(); } catch (e) { console.error(c.id, e); } };
    moteur.attendre(c).then(() => calmer(() => { enCours = false; essayer(() => moteur.preparer(c)); }), () => { enCours = false; });
  }, 450);
}

// Pour vérifier une image précise depuis la console : figer(4.5), puis figer(null).
window.figer = (t, options = {}) => { force = t; if (options.palette) palette = options.palette; if (options.graine !== undefined) graine = options.graine; rendre(); };
}
