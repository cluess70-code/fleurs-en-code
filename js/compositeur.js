// Le bouquet du visiteur : toutes les fleurs du site, réunies comme chez un fleuriste. Il choisit les tiges, l'atelier les range, et chaque fleur peut ensuite être déplacée à la main.
// Les fleurs elles-mêmes sont sculptées dans js/bouquetier.js et js/creations/bouquet.js. Tout tient dans le lien, rien n'est envoyé.
window.COMPOSITEUR = (() => {
const { TONS, creer } = BOUQUETIER, OR = 2.39996, TAU = Math.PI * 2, MAX = 36;

// ---------- L'étal ----------
// nom, famille, sculpture, taille, rayon vu de face, couleurs qui existent vraiment, saison en Europe (premier et dernier mois ; rien = toute l'année), conseil, mise en garde.
// Familles : grande, petite, legere (épis, grappes et brume), branche (feuillages, baies et rameaux).
const TOXIQUE = 'toxic if eaten, keep it away from children and pets';
const FLEURS = {
  rose: ['Rose', 'grande', 'rose', .47, 35, 'pourpre rubis rose poudre magenta corail peche the jaune creme blanc lilas', , 'Recut the stems on a slant every two days.'],
  anglaise: ['Garden rose', 'grande', 'anglaise', .60, 42, 'poudre peche the creme fard rose jaune lilas pourpre', [5, 10], 'Opens fast: buy it still closed.'],
  pivoine: ['Double peony', 'grande', 'pivoine', .54, 46, 'rose poudre creme blanc magenta pourpre corail', [4, 6], 'Buy it when the bud feels like a soft marshmallow.'],
  coupe: ['Open peony', 'grande', 'coupe', .60, 45, 'corail rose poudre blanc creme pourpre fuchsia', [4, 6], 'It fades from coral to cream as the days go by.'],
  tournesol: ['Sunflower', 'grande', 'tournesol', .54, 54, 'jaune or orange rouille bourgogne citronne', [6, 10], 'Very thirsty: top up the vase every day.'],
  dahlia: ['Dahlia', 'grande', 'dahlia', .56, 42, 'corail rouille pourpre bourgogne peche the jaune blanc violet lilas', [7, 10], 'Buy it open: a closed bud will stay closed.'],
  chrysantheme: ['Large chrysanthemum', 'grande', 'chrysantheme', .74, 62, 'poudre lilas bronze blanc jaune rouille prune mousse', [9, 12], 'One of the longest lasting: two weeks or more.'],
  hortensia: ['Hydrangea', 'grande', 'hortensia', .64, 58, 'hort ciel antiqueB rose blanc antiqueV antique fuchsia', [6, 10], 'If it wilts, soak the whole head in cool water for an hour.', TOXIQUE],
  lis: ['Lily', 'grande', 'lis', .48, 46, 'blanc rose poudre peche orange jaune magenta', , 'Pinch off the orange pollen before it stains.', 'deadly for cats, even the pollen'],
  arum: ['Calla lily', 'grande', 'arum', .60, 32, 'neige ivoire rose jaune orange prune noir violet', , 'Keep the water shallow, just a few centimeters.', TOXIQUE],
  anthurium: ['Anthurium', 'grande', 'anthurium', .56, 44, 'rubis corail poudre neige antiqueV fuchsia bourgogne', , 'Lasts three weeks and more, away from the cold.', TOXIQUE],
  orchidee: ['Cymbidium orchid', 'grande', 'orchidee', .54, 42, 'poudre neige anis fard bronze jaune prune', [11, 4], 'Sold as single blooms or whole stems: it lasts for weeks.'],
  lotus: ['Lotus', 'grande', 'lotus', .50, 46, 'rose blanc poudre', [6, 9], 'Rare at the florist. Fold the petals by hand to open it.'],
  couronne: ['Crown imperial', 'grande', 'couronne', .56, 46, 'orange jaune vermillon', [4, 5], 'Striking, with a musky scent: keep it for a large room.', TOXIQUE],
  tulipe: ['Tulip', 'petite', 'tulipe', .50, 32, 'rose jaune sang orange blanc prune violet flamme flammeV corail peche', [12, 5], 'It keeps growing in the vase and leans to the light.'],
  renoncule: ['Ranunculus', 'petite', 'renoncule', .42, 30, 'corail peche jaune blanc rose magenta orange bourgogne', [1, 5], 'Fragile stems: change the water often, keep it low.'],
  anemone: ['Anemone', 'petite', 'anemone', .44, 34, 'blanc violet sang magenta bleu prune', [11, 4], 'It opens by day and closes at night.'],
  pavot: ['Poppy', 'petite', 'pavot', .46, 40, 'sang orange jaune blanc peche corail', [3, 6], 'Sear the cut end over a flame for a few seconds.', TOXIQUE],
  iris: ['Iris', 'petite', 'iris', .52, 38, 'iris violet jaune blanc bleu', [3, 6], 'Buy it in bud, with the color just showing.', TOXIQUE],
  narcisse: ['Daffodil', 'petite', 'narcisse', .42, 32, 'jaune blanc creme citronne', [1, 4], 'Its sap harms the others: soak it alone for a night first.', TOXIQUE],
  marguerite: ['Daisy', 'petite', 'marguerite', .40, 30, 'blanc', [5, 9], 'Strip every leaf that would touch the water.'],
  gerbera: ['Spider gerbera', 'petite', 'gerbera', .52, 46, 'orange rose fuchsia jaune corail blanc peche rubis', , 'Little water, very clean: its stem rots easily.'],
  pompon: ['Pompon chrysanthemum', 'petite', 'pompon', .60, 36, 'bourgogne mousse blanc jaune bronze vermillon poudre prune', [9, 12], 'Holds its perfect ball for two weeks.'],
  cosmos: ['Chocolate cosmos', 'petite', 'cosmos', .34, 27, 'choco bourgogne', [7, 10], 'Smell it: it really has a scent of cocoa.'],
  gloriosa: ['Flame lily', 'petite', 'gloriosa', .48, 44, 'sang fuchsia orange jaune', , 'It climbs in nature, so let it spill over the edge.', 'very ' + TOXIQUE],
  pissenlit: ['Dandelion clock', 'petite', 'pissenlit', .62, 40, 'blanc', [4, 6], 'Not at the florist: pick it in a meadow, and don’t breathe on it.'],
  delphinium: ['Delphinium', 'legere', 'delphinium', .66, 24, 'bleu ciel violet lilas blanc nuitB', [5, 9], 'Turn the vase now and then to keep the spikes straight.', TOXIQUE],
  digitale: ['Foxglove', 'legere', 'digitale', .62, 24, 'magenta rose blanc peche lilas', [5, 7], 'It curves toward the light within a day.', 'very ' + TOXIQUE],
  amarante: ['Hanging amaranth', 'legere', 'amarante', .72, 22, 'bourgogne mousse rubis bronze', [7, 10], 'Place it last, on the edge, so that it falls freely.'],
  glycine: ['Wisteria', 'legere', 'glycine', .74, 26, 'lilas parme violet blanc rose', [4, 5], 'Lasts two or three days once cut: a bouquet for one evening.', TOXIQUE],
  gypsophile: ['Baby’s breath', 'legere', 'gypsophile', .76, 30, 'blanc poudre', , 'Also dries very well, head down.'],
  lavande: ['Lavender', 'legere', 'lavande', .66, 14, 'violet', [6, 8], 'Dries on its own and keeps its scent for months.'],
  muguet: ['Lily of the valley', 'legere', 'muguet', .60, 20, 'blanc', [4, 5], 'Best on its own, in a small glass.', 'very ' + TOXIQUE],
  myosotis: ['Forget-me-not', 'legere', 'myosotis', .52, 28, 'bleu ciel rose', [4, 6], 'Cut it early in the morning.'],
  phalaenopsis: ['Moth orchid', 'legere', 'phalaenopsis', .74, 34, 'neige magenta lilas jaune poudre', , 'Cut stems last two weeks; put the base in a water tube.'],
  cerisier: ['Cherry blossom', 'branche', 'cerisier', .86, 30, 'poudre blanc rose', [3, 4], 'Split the end of the branch so that it can drink.'],
  baies: ['Berry branch', 'branche', 'baies', .74, 28, 'sang orange prune noir', [9, 12], 'Split the end of the branch so that it can drink.', TOXIQUE],
  houx: ['Winterberry', 'branche', 'houx', .72, 26, 'sang orange or', [11, 1], 'The berries hold for a month, even out of water.', TOXIQUE],
  lanternes: ['Chinese lantern', 'branche', 'lanternes', .72, 32, 'orange vermillon', [9, 11], 'Dries as it is and keeps its color all winter.', TOXIQUE],
  ble: ['Wheat', 'branche', 'ble', .66, 14, 'or', [6, 8], 'Dry it is even better: it lasts for years.'],
  eucalyptus: ['Eucalyptus', 'branche', 'eucalyptus', .74, 24, 'gris sauge', , 'Fresh scent, and it dries well.', TOXIQUE],
  fougere: ['Fern', 'branche', 'fougere', .74, 28, 'feuille mousse', , 'Mist it from time to time.'],
  cotinus: ['Smoke bush', 'branche', 'cotinus', .72, 26, 'sombre feuille roux', [5, 10], 'Its dark leaves make light colors glow.'],
  lierre: ['Ivy', 'branche', 'lierre', .78, 26, 'feuille', , 'It lasts longer than all the rest.', TOXIQUE],
  lame: ['Long grass blade', 'branche', 'lame', .74, 16, 'feuille mousse', , 'One or two are enough to give a line.'],
};
const NOMS = { rose: 'Pink', pourpre: 'Deep red', the: 'Apricot', creme: 'Cream', blanc: 'White', jaune: 'Yellow', flamme: 'Red and white', flammeV: 'Purple and white', iris: 'Violet blue', violet: 'Purple', bleu: 'Blue', corail: 'Coral', orange: 'Orange', sang: 'Scarlet', magenta: 'Magenta', hort: 'Blue and lilac', gris: 'Blue green', peche: 'Peach', poudre: 'Blush', fard: 'Raspberry pink', fuchsia: 'Fuchsia', prune: 'Plum', bourgogne: 'Burgundy', noir: 'Almost black', choco: 'Chocolate', lilas: 'Lilac', parme: 'Lavender blue', ivoire: 'Ivory', neige: 'Pure white', or: 'Gold', bronze: 'Bronze', rouille: 'Rust', vermillon: 'Vermilion', rubis: 'Ruby', ciel: 'Sky blue', nuitB: 'Midnight blue', citronne: 'Lemon', antique: 'Antique pink', antiqueV: 'Antique green', antiqueB: 'Antique blue', mousse: 'Moss green', anis: 'Lime green', feuille: 'Green', sauge: 'Sage', sombre: 'Dark purple', roux: 'Copper' };
const FICHES = Object.fromEntries(Object.entries(FLEURS).map(([id, [nom, famille, esp, s, R, tons, mois, conseil, garde]]) => [id, { id, nom, famille, esp, s, R, tons: tons.split(' '), mois, conseil, garde }]));
const FAMILLES = { toutes: 'All', grande: 'Big blooms', petite: 'Small blooms', legere: 'Light and airy', branche: 'Branches and leaves', saison: 'In season now' };
const STYLES = { rond: 'Round', jardin: 'Garden', masse: 'By color', main: 'By hand' };
const PAPIERS = { rien: 'None', blanc: 'White', kraft: 'Kraft', poudre: 'Blush', sauge: 'Sage', noir: 'Black' }, FEUILLES = { rien: 'None', feuille: 'Fresh green', sauge: 'Sage', sombre: 'Dark purple' };
const RUBANS = ['ivoire', 'poudre', 'rubis', 'or', 'ciel', 'lilas', 'mousse', 'noir'], FONDS = { nuit: 'Midnight', prune: 'Plum', foret: 'Forest', terre: 'Terracotta', ardoise: 'Slate', miel: 'Honey' };
const TEINTES_PAPIER = { rien: [.96, .92, .86], blanc: [1, .97, .93], kraft: [.74, .50, .29], poudre: [1, .76, .72], sauge: [.62, .74, .60], noir: [.12, .11, .14] }, MURS = { nuit: [.07, .10, .27], prune: [.26, .08, .19], foret: [.05, .18, .13], terre: [.34, .13, .08], ardoise: [.16, .19, .22], miel: [.32, .21, .06] }, LUMIERES = { nuit: [.90, .92, 1], prune: [1, .86, .88], foret: [.96, 1, .84], terre: [1, .84, .68], ardoise: [1, .95, .90], miel: [1, .90, .66] };

// ---------- Des idées pour commencer : des bouquets qu'un fleuriste peut vraiment préparer, chacun dans sa saison ----------
const IDEES = {
  marche: ['Spring market', 'jardin', 'kraft', 'ivoire', 'feuille', 'foret', 'tulipe_corail_5 renoncule_peche_5 anemone_blanc_3 narcisse_creme_3 cerisier_poudre_2'],
  pivoines: ['Peonies in May', 'rond', 'blanc', 'poudre', 'feuille', 'prune', 'coupe_corail_3 pivoine_rose_4 anglaise_poudre_3 delphinium_ciel_2 gypsophile_blanc_2'],
  ete: ['Summer field', 'jardin', 'rien', 'or', 'feuille', 'nuit', 'tournesol_jaune_4 marguerite_blanc_5 dahlia_the_3 lavande_violet_4 ble_or_4'],
  automne: ['October walk', 'masse', 'rien', 'rubis', 'sombre', 'ardoise', 'dahlia_bourgogne_4 chrysantheme_bronze_2 pompon_mousse_3 cosmos_choco_4 baies_sang_2 amarante_bourgogne_2'],
  hiver: ['Winter white', 'rond', 'sauge', 'ivoire', 'sauge', 'foret', 'anemone_blanc_5 rose_blanc_5 orchidee_neige_2 eucalyptus_gris_4 houx_sang_2'],
  amour: ['A love letter', 'rond', 'noir', 'rubis', 'rien', 'prune', 'rose_pourpre_9 renoncule_bourgogne_4 gypsophile_poudre_3'],
};

const etat = { style: 'rond', papier: 'blanc', ruban: 'poudre', vert: 'feuille', fond: 'prune', graine: 0, tiges: [], choisie: null, version: 1 };
let suivant = 1;
const bruit = (n, k) => { const x = Math.sin(n * 127.1 + k * 311.7 + etat.graine * 74.7) * 43758.5453; return x - Math.floor(x); }, un = l => l[Math.floor(Math.random() * l.length)];

// ---------- Ranger les tiges : les grandes fleurs forment un dôme et se repoussent jusqu'à tenir côte à côte, les épis et les branches passent derrière ----------
const devant = (t, e) => ({ r: -Math.PI / 2 + (bruit(t.id, 5) - .5) * e }), POSES = { phalaenopsis: t => devant(t, .9), fougere: t => devant(t, 1.6), cerisier: t => devant(t, 3), anthurium: t => ({ r: Math.PI * (1 + (bruit(t.id, 5) - .5) * .5) }), orchidee: t => ({ r: (bruit(t.id, 5) - .5) * .7 }), lis: t => ({ r: (bruit(t.id, 5) - .5) }) };
const longue = f => f.famille === 'legere' || f.famille === 'branche', tombante = f => ['amarante', 'lierre', 'glycine'].includes(f.esp);
const ranger = () => {
  const jardin = etat.style === 'jardin', masse = etat.style === 'masse', emballe = etat.papier !== 'rien', T = etat.tiges.map(t => ({ t, f: FICHES[t.f] })), tetes = T.filter(x => !longue(x.f)), autres = T.filter(x => longue(x.f)); let k = .5, y0 = emballe ? 102 : 54; const LX = emballe ? 182 : 158, LY = emballe ? 100 : 126;
  if (tetes.length) {
    for (const x of tetes) { x.s = x.f.s * (jardin ? .86 + .28 * bruit(x.t.id, 1) : 1); x.R = x.f.R * x.s / x.f.s; }
    const aire = tetes.reduce((n, x) => n + x.R * x.R, 0) * (jardin ? 1.42 : 1.22); k = Math.sqrt(aire / (150 * 122)); const serre = Math.min(1, 1.12 / k), large = k < .62 ? 1.14 : 1; k = Math.max(emballe ? .62 : .30, Math.min(1.12, k)); for (const x of tetes) { x.s *= serre * large; x.R *= serre * large; }
    // Une place de départ : les grandes près du cœur, chaque sorte répartie tout autour, ou au contraire réunie.
    const sortes = [...new Set(tetes.map(x => masse ? x.t.c : x.t.f + x.t.c))], rang = new Map(); tetes.sort((a, b) => b.R - a.R || a.t.id - b.t.id);
    if (masse) { sortes.forEach((s, i) => { const a = i / sortes.length * TAU + 2.4 + etat.graine, g = tetes.filter(x => x.t.c === s); g.forEach((x, n) => { const r = sortes.length > 1 ? .52 : 0, e = .34 * Math.sqrt(n / g.length); x.x = (Math.cos(a) * r + Math.cos(n * OR) * e) * 150 * k; x.y = (Math.sin(a) * r + Math.sin(n * OR) * e) * 122 * k; }); }); }
    else tetes.forEach((x, i) => { const n = rang.get(x.t.f) || 0; rang.set(x.t.f, n + 1); const e = Math.sqrt((i + .35) / tetes.length) * .92, a = i * OR + 1.9 + etat.graine * 1.7; x.x = Math.cos(a) * e * 150 * k; x.y = Math.sin(a) * e * 122 * k; });
    if (tetes.length === 1) { tetes[0].x = 0; tetes[0].y = 0; }
    for (let tour = 0; tour < 160; tour++) {
      const doux = 1 - tour / 200;
      for (let i = 0; i < tetes.length; i++) for (let j = i + 1; j < tetes.length; j++) { const a = tetes[i], b = tetes[j], dx = b.x - a.x || .1, dy = b.y - a.y || .1, d = Math.hypot(dx, dy), pareil = masse ? a.t.c === b.t.c : a.t.f === b.t.f, veut = (a.R + b.R) * (pareil && !masse && sortes.length > 1 ? 1.18 : .94); if (d < veut) { const p = (veut - d) / d * .30 * doux; a.x -= dx * p; a.y -= dy * p; b.x += dx * p; b.y += dy * p; } }
      for (const x of tetes) { x.x *= .994; x.y *= .994; const e = Math.hypot(x.x / (LX * k), x.y / (LY * k)); if (e > 1) { x.x += (x.x / e - x.x) * .25; x.y += (x.y / e - x.y) * .25; } }
    }
    const my = tetes.reduce((n, x) => n + x.y, 0) / tetes.length, mx = tetes.reduce((n, x) => n + x.x, 0) / tetes.length;
    for (const x of tetes) { const bord = Math.hypot((x.x - mx) / 158, (x.y - my) / 126); Object.assign(x.t, { x: x.x - mx + (jardin ? (bruit(x.t.id, 2) - .5) * 14 : 0), y: x.y - my + y0 + (jardin ? (bruit(x.t.id, 3) - .3) * 34 : 0), s: x.s, p: (longue(x.f) ? .5 : 1.02) + (x.R < 34 ? .10 : 0) + (jardin ? (bruit(x.t.id, 4) - .4) * .26 : 0) - .12 * bord }); }
  }
  // Derrière et tout autour : du milieu vers les côtés, une sorte après l'autre. Ce qui retombe va au bord, devant.
  const file = [], tas = new Map(); for (const x of autres) { if (!tas.has(x.t.f)) tas.set(x.t.f, []); tas.get(x.t.f).push(x); } while (file.length < autres.length) for (const l of tas.values()) if (l.length) file.push(l.shift());
  const seules = !tetes.length, hautes = file.filter(x => !tombante(x.f)), basses = file.filter(x => tombante(x.f)), ouvre = Math.min(1.25, .30 + hautes.length * .13);
  hautes.forEach((x, i) => {
    const n = hautes.length, c = n === 1 ? .28 : ((i + .5) / n * 2 - 1), a = c * ouvre * (seules ? .8 : 1) + (bruit(x.t.id, 1) - .5) * .16, court = x.f.R < 21 ? 0 : 6, deux = i % 2, brume = x.f.id === 'gypsophile' || x.f.id === 'myosotis', devant = brume && !seules && deux;
    if (devant) { const b = i * OR + etat.graine; Object.assign(x.t, { x: Math.cos(b) * 104 * k, y: y0 + Math.sin(b) * 84 * k, s: x.f.s * .8, p: 1.16 }); return; }
    const r = seules ? 34 + 26 * deux : 0; Object.assign(x.t, { x: Math.sin(a) * (seules ? 90 : 150 * k + 40 + court - deux * 16), y: y0 + Math.cos(a) * (seules ? 60 + r : 122 * k + (x.f.id === 'gypsophile' ? 40 : emballe ? 80 : 66) + court - deux * 30) + (jardin ? bruit(x.t.id, 3) * 22 : 0), s: x.f.s * (jardin ? .9 + .2 * bruit(x.t.id, 4) : 1), p: seules ? .7 : .36 });
  });
  basses.forEach((x, i) => { const c = i % 2 ? -1 : 1, n = i >> 1; Object.assign(x.t, { x: c * Math.max(46, 122 * k - n * 34), y: y0 - 18 + n * 26, s: x.f.s, p: 1.12 }); });
  for (const t of etat.tiges) { t.x = Math.max(-196, Math.min(196, t.x)); t.y = Math.max(-84, Math.min(longue(FICHES[t.f]) ? 232 : 212, t.y)); }
  etat.ampleur = Math.max(.34, Math.min(.9, k * .84));
};
const place = t => {                                                                                              // une tige de plus dans un bouquet arrangé à la main : là où il reste le plus de place
  const f = FICHES[t.f]; let mieux = null; for (let i = 0; i < 60; i++) { const e = Math.sqrt(i / 60), a = i * OR, x = Math.cos(a) * 160 * e, y = 58 + Math.sin(a) * 125 * e + (longue(f) ? 70 : 0), d = Math.min(200, ...etat.tiges.filter(o => o !== t).map(o => Math.hypot(o.x - x, o.y - y) - FICHES[o.f].R)) - e * 26; if (!mieux || d > mieux[0]) mieux = [d, x, y]; }
  Object.assign(t, { x: mieux[1], y: Math.min(212, mieux[2]), s: f.s, p: longue(f) ? .5 : 1.05 });
};
const bouger = () => { etat.version++; }, refaire = () => { if (etat.style !== 'main') ranger(); bouger(); };

// ---------- Le bouquet, vu par l'atelier 3D ----------
let face = 0, vaFace = false, tFace = 0; const vif = {
  touchee: 9, regard: null, seule: false, champ: 0, vise: 0,
  get version() { return etat.version; }, get choisie() { return etat.choisie; }, get ampleur() { return etat.ampleur ?? 1; },
  // Pendant qu'on déplace les fleurs, le bouquet se présente de face et ne tourne plus.
  libre(t) { const d = Math.max(0, Math.min(.1, t - tFace)); tFace = t; face += ((vaFace ? 1 : 0) - face) * (d ? 1 - Math.exp(-d * 7) : 1); return 1 - face; },
  lire: () => ({ papier: etat.papier === 'rien' ? '' : etat.papier === 'kraft' ? 'kraft' : 'lisse', feuillage: etat.vert === 'rien' || !etat.tiges.length ? null : etat.vert, tons: { perso: { ruban: etat.ruban } }, fleurs: etat.tiges.map(t => { const f = FICHES[t.f]; return [f.esp, t.x, t.y, t.s, t.c, { id: t.id, p: t.p, ...(POSES[f.esp]?.(t) || {}), ...(f.esp === 'tulipe' ? { d: [t.x / 150, .8 + t.y / 300, .85] } : f.esp === 'arum' ? { d: [t.x / 130, .45 + t.y / 220, .9], r: -t.x / 260 } : f.esp === 'anthurium' ? { d: [t.x / 260, .3, 1] } : {}) }]; }) }),
  source: sculpture => [...new Set(etat.tiges.map(t => FICHES[t.f].esp))].map(e => sculpture(e).toString()).join('\n\n'),
};
const palettes = { perso: { nom: 'Yours', get a() { return MURS[etat.fond]; }, get b() { return TEINTES_PAPIER[etat.papier]; }, c: [1, .7, .6], get d() { return LUMIERES[etat.fond]; } } };
const c = creer({ id: 'compositeur', nom: 'Your bouquet', envie: '', autre: '', teinte: '#ff9fb4', horsGalerie: true, palettes, fleurs: [], tons: { perso: { ruban: 'ivoire' } }, papier: 'lisse', vif });

// ---------- Ce que le visiteur peut faire ----------
const compte = () => { const m = new Map(); for (const t of etat.tiges) { const k = t.f + '_' + t.c; if (!m.has(k)) m.set(k, { f: t.f, c: t.c, n: 0 }); m.get(k).n++; } return [...m.values()]; };
const ajouter = (f, ton, n = 1) => { const F = FICHES[f]; if (!F) return false; ton = F.tons.includes(ton) ? ton : F.tons[0]; let mis = 0; while (n-- > 0 && etat.tiges.length < MAX) { const t = { id: suivant++, f, c: ton, x: 0, y: 60, s: F.s, p: 1 }; etat.tiges.push(t); if (etat.style === 'main') place(t); mis++; } if (mis) refaire(); return !!mis; };
const oter = (f, ton, tout) => { for (let i = etat.tiges.length - 1; i >= 0; i--) if (etat.tiges[i].f === f && etat.tiges[i].c === ton) { if (etat.tiges[i].id === etat.choisie) etat.choisie = null; etat.tiges.splice(i, 1); if (!tout) break; } refaire(); };
const teindre = (f, avant, apres) => { for (const t of etat.tiges) if (t.f === f && t.c === avant) t.c = apres; if (etat.style === 'masse') ranger(); bouger(); };
const vider = () => { etat.tiges = []; etat.choisie = null; etat.style = etat.style === 'main' ? 'rond' : etat.style; bouger(); };
const tige = () => etat.tiges.find(t => t.id === etat.choisie), choisir = id => { etat.choisie = id; vif.touchee = 1e9; };
const poser = (liste, reste = {}) => { etat.tiges = []; etat.choisie = null; Object.assign(etat, reste); for (const l of liste.split(' ')) { const [f, ton, n] = l.split('_'); for (let i = 0; i < +n; i++) etat.tiges.push({ id: suivant++, f, c: ton, x: 0, y: 60, s: FICHES[f].s, p: 1 }); } refaire(); };
const idee = id => { const [, style, papier, ruban, vert, fond, liste] = IDEES[id]; poser(liste, { style, papier, ruban, vert, fond, graine: 0 }); };

// ---------- Les saisons ----------
const MOIS = 'January February March April May June July August September October November December'.split(' '), dans = (f, m) => !f.mois || (f.mois[0] <= f.mois[1] ? m >= f.mois[0] && m <= f.mois[1] : m >= f.mois[0] || m <= f.mois[1]), ceMois = () => new Date().getMonth() + 1;
const saison = f => !f.mois ? 'all year' : `${MOIS[f.mois[0] - 1]} to ${MOIS[f.mois[1] - 1]}`, enumerer = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];
const conseils = () => {
  const F = [...new Set(etat.tiges.map(t => t.f))].map(f => FICHES[f]), ok = MOIS.map((_, i) => i + 1).filter(m => F.every(f => dans(f, m))), out = []; if (!F.length) return out;
  if (ok.length === 12) out.push(['saison', 'You can ask for these flowers all year round.']); else if (ok.length) { const d = ok.find(m => !ok.includes(m === 1 ? 12 : m - 1)), f = ok.find(m => !ok.includes(m === 12 ? 1 : m + 1)); out.push(['saison', d === f ? `Everything is in season in ${MOIS[d - 1]}.` : `Everything is in season ${ok.length === 2 ? 'in' : 'from'} ${MOIS[d - 1]} ${ok.length === 2 ? 'and' : 'to'} ${MOIS[f - 1]}.`]); }
  else { let pire = null; for (const g of F) if (g.mois) { const n = MOIS.filter((_, i) => F.every(f => f === g || dans(f, i + 1))).length; if (!pire || n > pire[0]) pire = [n, g]; } out.push(['saison', `These flowers don’t share a season. ${pire[0] ? `Replace the ${pire[1].nom.toLowerCase()} (${saison(pire[1])}) and the rest can be bought together.` : 'Ask your florist what can replace the ones that are missing.'}`]); }
  const g = new Map(); for (const f of F) if (f.garde) g.set(f.garde, [...(g.get(f.garde) || []), f.nom]); for (const [t, l] of g) out.push(['garde', `${enumerer(l)}: ${t}.`]); return out;
};
const liste = () => compte().map(l => ({ ...l, nom: FICHES[l.f].nom, couleur: NOMS[l.c], saison: saison(FICHES[l.f]), conseil: FICHES[l.f].conseil }));
const texte = () => ['My bouquet', '', ...liste().map(l => `${l.n} × ${l.nom}, ${l.couleur.toLowerCase()} (${l.saison})`), '', ...[etat.papier !== 'rien' && `Paper: ${PAPIERS[etat.papier].toLowerCase()}`, `Ribbon: ${NOMS[etat.ruban].toLowerCase()}`, etat.vert !== 'rien' && `Greenery: ${FEUILLES[etat.vert].toLowerCase()}`].filter(Boolean), '', ...conseils().map(c => c[1])].join('\n');

// Des couleurs qui s'accordent, avec des fleurs qu'on trouve ce mois-ci.
const ACCORDS = [['poudre', 'rose', 'blanc', 'creme', 'neige', 'magenta'], ['corail', 'peche', 'the', 'creme', 'orange', 'blanc'], ['jaune', 'blanc', 'orange', 'or', 'citronne', 'creme'], ['violet', 'lilas', 'parme', 'bleu', 'ciel', 'blanc', 'hort', 'iris'], ['bourgogne', 'prune', 'pourpre', 'rubis', 'poudre', 'choco', 'noir', 'sang'], ['blanc', 'neige', 'creme', 'ivoire', 'mousse', 'antiqueV', 'anis'], ['rouille', 'bronze', 'the', 'vermillon', 'orange', 'jaune', 'bourgogne', 'or']];
const hasard = () => {
  const A = un(ACCORDS), m = ceMois(), libres = Object.values(FICHES).filter(f => dans(f, m) && f.id !== 'pissenlit' && f.id !== 'lotus').map(f => [f, f.tons.filter(t => A.includes(t))]), pris = [], n = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const tirer = (famille, q, vert) => { const l = libres.filter(([f, t]) => f.famille === famille && !pris.some(p => p.startsWith(f.id + '_')) && (vert ? f.tons.some(x => ['feuille', 'gris', 'sauge', 'sombre', 'mousse'].includes(x)) : t.length)); if (l.length) { const [f, t] = un(l); pris.push(`${f.id}_${vert ? f.tons[0] : un(t)}_${q}`); } };
  tirer('grande', n(3, 5)); tirer('grande', n(2, 4)); tirer('petite', n(3, 6)); if (Math.random() < .6) tirer('petite', n(3, 5)); tirer('legere', n(2, 3)); tirer('branche', n(2, 4), true);
  poser(pris.join(' '), { style: un(['rond', 'jardin', 'masse']), papier: un(Object.keys(PAPIERS)), ruban: un(RUBANS), vert: un(['feuille', 'feuille', 'sauge', 'sombre']), fond: un(Object.keys(FONDS)), graine: n(0, 9) });
};

// ---------- La main du visiteur ----------
// Où se trouve une fleur dans l'image (repère 576 × 632), d'après la caméra du dernier dessin.
const projeter = p => { const v = vif.regard.vue, [x, y, z] = p, w = v[3] * x + v[7] * y + v[11] * z + v[15]; return [288 + 288 * (v[0] * x + v[4] * y + v[8] * z + v[12]) / w, 316 - 316 * (v[1] * x + v[5] * y + v[9] * z + v[13]) / w, w]; };
const viser = (X, Y) => { if (!vif.regard) return null; let m = null; for (const p of vif.regard.poses) { const t = etat.tiges.find(t => t.id === p.id); if (!t) continue; const f = FICHES[t.f], [x, y, w] = projeter(p.o), bout = longue(f) ? projeter([p.o[0] + (t.x * .15), p.o[1] + (tombante(f) ? -60 : 90) * t.s, p.o[2]]) : [x, y], d = Math.min(Math.hypot(x - X, y - Y), Math.hypot(bout[0] - X, bout[1] - Y)), R = f.R * 316 * vif.regard.champ / w * (longue(f) ? 1.2 : t.s / f.s); if (d < R * 1.05) { const n = d / R + w * .004; if (!m || n < m[0]) m = [n, t.id]; } } return m && m[1]; };
const deplacer = (dx, dy) => { const t = tige(); if (!t || !vif.regard) return; etat.style = 'main'; const p = vif.regard.poses.find(p => p.id === t.id), k = projeter(p.o)[2] / (316 * vif.regard.champ); t.x = Math.max(-196, Math.min(196, t.x + dx * k)); t.y = Math.max(-84, Math.min(212, t.y - dy * k)); if (!longue(FICHES[t.f])) t.p = 1.10; bouger(); };
const retoucher = o => { const t = tige(); if (!t) return; if (o.taille) { t.s = Math.max(FICHES[t.f].s * .55, Math.min(FICHES[t.f].s * 1.6, t.s * o.taille)); etat.style = 'main'; } if (o.couleur) t.c = o.couleur; if (o.oter) { etat.tiges = etat.tiges.filter(x => x !== t); etat.choisie = null; if (etat.style !== 'main') ranger(); } bouger(); };

// ---------- Le lien ----------
const lien = () => [etat.style, etat.graine, etat.papier, etat.ruban, etat.vert, etat.fond, ...(etat.style === 'main' ? etat.tiges.map(t => [t.f, t.c, Math.round(t.x), Math.round(t.y), Math.round(t.s * 100), Math.round(t.p * 100)].join('_')) : compte().map(l => `${l.f}_${l.c}_${l.n}`))].join('.');
const lire = s => {
  const [style, graine, papier, ruban, vert, fond, ...l] = String(s).split('.'); if (!Object.hasOwn(STYLES, style) || !Object.hasOwn(PAPIERS, papier) || !RUBANS.includes(ruban) || !Object.hasOwn(FEUILLES, vert) || !Object.hasOwn(FONDS, fond)) return false;
  const T = [], n = (v, a, b) => Math.max(a, Math.min(b, +v || 0)); for (const x of l) { const [f, ton, a, b, t, p] = x.split('_'), F = Object.hasOwn(FICHES, f) && FICHES[f]; if (!F || !F.tons.includes(ton)) continue; for (let i = 0; i < (style === 'main' ? 1 : n(a, 0, MAX)) && T.length < MAX; i++) T.push({ id: suivant++, f, c: ton, x: n(a, -196, 196), y: n(b, -84, 232), s: style === 'main' ? n(t / 100, F.s * .5, F.s * 1.65) : F.s, p: n(p / 100, .2, 1.3) || 1 }); }
  Object.assign(etat, { style, graine: n(graine, 0, 99), papier, ruban, vert, fond, tiges: T, choisie: null }); if (style === 'main') etat.ampleur = Math.max(.34, Math.min(.86, T.length / 16)); refaire(); return true;
};
idee('pivoines');
return Object.assign(c, {
  etat, FICHES, NOMS, FAMILLES, STYLES, PAPIERS, FEUILLES, RUBANS, FONDS, IDEES, TONS, TEINTES_PAPIER, MURS, MAX, vif, compte, ajouter, oter, teindre, vider, idee, hasard, liste, conseils, texte, viser, deplacer, choisir, tige, retoucher, lien, lire, enSaison: f => dans(f, ceMois()), saison,
  regler(k, v) { if (k === 'style' && v === 'main') { etat.style = v; bouger(); return; } etat[k] = v; k === 'style' ? refaire() : bouger(); }, autrement() { if (etat.style === 'main') etat.style = 'rond'; etat.graine = (etat.graine + 1) % 100; refaire(); }, deFace(oui) { vaFace = oui; },
});
})();
