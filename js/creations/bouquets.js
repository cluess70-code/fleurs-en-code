// La salle des bouquets : quatre d'une seule fleur, six vrais assemblages de fleuriste. L'atelier est dans js/bouquetier.js.
{
const { pal } = FLORE, { creer } = BOUQUETIER, r = Math.PI / 180;
const A = 'Drag to turn the bouquet, move the mouse to shift the light, click to wake the flowers.';

CREATIONS.push(creer({
  id: 'bouquet-automne', nom: 'Autumn in hand', envie: 'I want the autumn bouquet', autre: 'Tie another one', teinte: '#f08a8f', astuce: A,
  palettes: { automne: pal('Autumn', [.15,.17,.16], [.96,.90,.80], [1,.62,.60], [1,.86,.70]), braise: pal('Embers', [.24,.09,.05], [.93,.80,.62], [1,.56,.30], [1,.78,.52]), nuit: pal('Midnight', [.07,.09,.22], [.80,.84,.96], [.70,.66,1], [.78,.82,1]), blanc: pal('White', [.17,.21,.18], [.97,.95,.90], [.96,1,.92], [1,.97,.90]) },
  tons: { automne: { an: 'fard', or: 'magenta', ch: 'bourgogne', ar: 'noir', ho: 'antique', co: 'choco', gl: 'rubis', ruban: 'poudre' }, braise: { an: 'terre', or: 'or', ch: 'rouille', ar: 'orange', ho: 'mousse', co: 'choco', gl: 'vermillon', ruban: 'bronze' }, nuit: { an: 'parme', or: 'violet', ch: 'nuitB', ar: 'noir', ho: 'antiqueB', co: 'prune', gl: 'fuchsia', ruban: 'glace' }, blanc: { an: 'ivoire', or: 'neige', ch: 'ivoire', ar: 'neige', ho: 'antiqueV', co: 'neige', gl: 'neige', ruban: 'neige' } },
  fleurs: [
    ['anthurium', -50, 158, .64, 'an', { r: 208 * r, d: [-.12, .30, 1] }], ['anthurium', 66, 156, .62, 'an', { r: 156 * r, d: [.22, .34, 1] }],
    ['orchidee', -138, 104, .60, 'or', { r: .2 }], ['orchidee', -104, 48, .58, 'or', { r: -.2, p: 1.08 }], ['orchidee', -150, 22, .54, 'or', { r: .5 }], ['orchidee', -132, -46, .52, 'or', { r: .1 }],
    ['pompon', 34, 48, .74, 'ch', { p: 1.02 }], ['pompon', 88, 74, .62, 'ch'], ['pompon', 26, -34, .70, 'ch', { p: 1.12 }],
    ['hortensia', 134, 34, .60, 'ho'], ['hortensia', 104, -62, .66, 'ho', { p: 1 }],
    ['arum', -38, 60, .60, 'ar', { d: [-.5, .55, .8], r: .4 }], ['arum', -58, 2, .62, 'ar', { d: [-.42, .3, 1], r: .2, p: 1.1 }], ['arum', -52, -62, .66, 'ar', { d: [-.25, -.12, 1], r: 0, p: 1.12 }], ['arum', -96, -30, .60, 'ar', { d: [-.7, .05, .8], r: .3, p: 1.05 }],
    ['cosmos', -66, 98, .32, 'co', { p: 1.2 }], ['cosmos', 34, 112, .32, 'co', { p: 1.22 }], ['cosmos', -20, 96, .30, 'co', { p: 1.25 }], ['cosmos', -92, 78, .28, 'co', { p: 1.2 }],
    ['gloriosa', 130, 142, .46, 'gl'], ['gloriosa', 84, 196, .40, 'gl', { d: [.4, .8, .6] }],
  ],
}));

CREATIONS.push(creer({
  id: 'bouquet-lilas', nom: 'Lilac & amaranth', envie: 'I want the lilac bouquet', autre: 'Tie another one', teinte: '#d9a5d6', astuce: A,
  palettes: { lilas: pal('Lilac', [.20,.13,.27], [.97,.93,.96], [.96,.72,.94], [1,.88,.95]), poudre: pal('Powder', [.27,.12,.14], [.99,.93,.90], [1,.74,.70], [1,.88,.80]), ciel: pal('Morning sky', [.07,.16,.27], [.92,.96,1], [.66,.82,1], [.86,.93,1]), miel: pal('Honey', [.25,.15,.05], [.98,.92,.80], [1,.80,.42], [1,.86,.62]) },
  tons: { lilas: { ch: 'lilas', or: 'fard', ar: 'poudre', am: 'mousse', li: 'poudre', ruban: 'neige' }, poudre: { ch: 'poudre', or: 'corail', ar: 'blanc', am: 'antique', li: 'ivoire', ruban: 'poudre' }, ciel: { ch: 'ciel', or: 'parme', ar: 'neige', am: 'antiqueV', li: 'neige', ruban: 'ciel' }, miel: { ch: 'bronze', or: 'or', ar: 'ivoire', am: 'bourgogne', li: 'peche', ruban: 'or' } },
  fleurs: [
    ['chrysantheme', -4, -30, 1.0, 'ch', { p: 1.0, r: 0 }], ['chrysantheme', 34, 82, .84, 'ch', { p: .95, r: 1 }],
    ['orchidee', -78, 150, .58, 'or', { r: .1 }], ['orchidee', -132, 118, .56, 'or', { r: .4 }], ['orchidee', -84, 92, .56, 'or', { r: -.2, p: 1.05 }], ['orchidee', -30, 170, .50, 'or', { r: -.3 }],
    ['lis', -118, 34, .50, 'li', { r: .3, p: 1 }],
    ['arum', 34, 196, .60, 'ar', { d: [-.05, 1, .35], r: .2, dos: false }], ['arum', 140, 128, .60, 'ar', { d: [.8, .8, .45], r: -.6 }], ['arum', 152, 62, .60, 'ar', { d: [.95, .45, .5], r: -.8 }], ['arum', 108, 168, .54, 'ar', { d: [.55, 1, .4], r: -.3 }],
    ['amarante', 128, 56, .92, 'am', { r: -.5, p: 1.1 }], ['amarante', 160, 98, .84, 'am', { r: -.1 }], ['amarante', -120, -14, .66, 'am', { r: 3.5, p: 1.05 }], ['amarante', 96, 18, .62, 'am', { r: -.7, p: 1.2 }],
    ['rose', 92, -64, .40, 'ar'], ['rose', -100, -56, .40, 'ar'],
  ],
}));

CREATIONS.push(creer({
  id: 'bouquet-corail', nom: 'Coral in white paper', envie: 'I want the coral bouquet', autre: 'Wrap another one', teinte: '#ff8f7a', astuce: A, papier: 'lisse',
  palettes: { corail: pal('Coral', [.08,.13,.38], [1,.95,.91], [1,.58,.50], [1,.88,.78]), rubis: pal('Ruby', [.24,.05,.10], [1,.92,.92], [1,.40,.46], [1,.82,.78]), prairie: pal('Orchard', [.08,.20,.15], [.98,.97,.90], [.80,.98,.60], [.95,1,.84]), lavande: pal('Lavender', [.16,.12,.30], [.96,.94,1], [.80,.72,1], [.90,.88,1]) },
  tons: { corail: { an: 'fard', or: 'ivoire', da: 'corail', ro: 'peche', am: 'mousse', ar: 'orange', ruban: 'poudre' }, rubis: { an: 'rubis', or: 'poudre', da: 'pourpre', ro: 'poudre', am: 'bourgogne', ar: 'noir', ruban: 'rubis' }, prairie: { an: 'antiqueV', or: 'neige', da: 'ivoire', ro: 'creme', am: 'anis', ar: 'ivoire', ruban: 'mousse' }, lavande: { an: 'parme', or: 'neige', da: 'violet', ro: 'lilas', am: 'antiqueV', ar: 'violet', ruban: 'lilas' } },
  fleurs: [
    ['anthurium', -84, 150, .64, 'an', { r: 208 * r, d: [-.15, .2, 1], p: .8 }], ['anthurium', 22, 158, .64, 'an', { r: 170 * r, d: [.1, .2, 1], p: .9 }],
    ['dahlia', -112, 60, .56, 'da'], ['dahlia', -62, 84, .52, 'da', { p: 1.02 }], ['dahlia', -50, 14, .60, 'da', { p: 1.05 }], ['dahlia', -112, -4, .50, 'da'],
    ['orchidee', 112, 156, .66, 'or', { r: .1, p: .8 }], ['orchidee', 74, 70, .64, 'or', { r: -.2, p: 1.05 }], ['orchidee', 134, 80, .58, 'or', { r: .3 }], ['orchidee', 78, -4, .56, 'or', { r: .2, p: 1.05 }],
    ['coupe', 22, 6, .46, 'ro', { p: 1.12 }], ['coupe', 14, 70, .40, 'ro', { p: 1.05 }], ['coupe', 30, -58, .42, 'ro', { p: 1.12 }], ['coupe', -28, -52, .38, 'ro', { p: 1.08 }],
    ['arum', 6, 100, .52, 'ar', { d: [.5, .3, 1], r: -.4, p: 1.1 }], ['amarante', 112, 24, .86, 'am', { r: -.5, p: 1.35 }], ['amarante', 86, 34, .74, 'am', { r: -.9, p: 1.35 }],
  ],
}));

CREATIONS.push(creer({
  id: 'bouquet-soleil', nom: 'Fire in kraft paper', envie: 'I want the fire bouquet', autre: 'Wrap another one', teinte: '#ffa03c', astuce: A, papier: 'kraft',
  palettes: { feu: pal('Fire', [.10,.20,.15], [.74,.50,.29], [1,.62,.16], [1,.86,.60]), aurore: pal('Sunrise', [.32,.12,.12], [.80,.58,.40], [1,.70,.50], [1,.82,.66]), olive: pal('Olive grove', [.16,.18,.08], [.70,.54,.34], [.86,.92,.42], [1,.95,.70]), epices: pal('Spices', [.22,.08,.03], [.68,.44,.24], [1,.46,.16], [1,.76,.48]) },
  tons: { feu: { or: 'or', to: 'jaune', ge: 'orange', ar: 'flamme2', gl: 'fuchsia', ro: 'peche', po: 'vermillon', la: 'orange', ruban: 'ivoire' }, aurore: { or: 'peche', to: 'the', ge: 'poudre', ar: 'corail', gl: 'magenta', ro: 'poudre', po: 'corail', la: 'corail', ruban: 'poudre' }, olive: { or: 'antiqueV', to: 'jaune', ge: 'ivoire', ar: 'jaune', gl: 'or', ro: 'ivoire', po: 'mousse', la: 'or', ruban: 'mousse' }, epices: { or: 'bronze', to: 'rouille', ge: 'rouille', ar: 'bourgogne', gl: 'vermillon', ro: 'the', po: 'bourgogne', la: 'vermillon', ruban: 'bronze' } },
  fleurs: [
    ['orchidee', -36, 214, .54, 'or', { r: .1, p: .7 }], ['orchidee', -70, 158, .58, 'or', { r: .3, p: .8 }], ['orchidee', -14, 146, .56, 'or', { r: -.2, p: .95 }], ['orchidee', -88, 94, .58, 'or', { r: .2 }], ['orchidee', -118, 34, .54, 'or', { r: .4 }], ['orchidee', -42, 70, .56, 'or', { r: 0, p: 1.08 }],
    ['tournesol', 48, 104, .56, 'to', { p: 1 }], ['tournesol', 104, 28, .48, 'to'], ['gerbera', 26, 18, .62, 'ge', { p: 1.1 }], ['gerbera', -42, -10, .58, 'ge', { p: 1.1 }],
    ['arum', 122, 134, .66, 'ar', { d: [.6, .7, .7], r: -.4 }], ['gloriosa', 104, 86, .56, 'gl', { p: 1.1 }], ['gloriosa', 136, 36, .54, 'gl', { p: 1 }], ['coupe', 72, -28, .40, 'ro', { p: 1.1 }], ['coupe', 10, -52, .38, 'ro', { p: 1.1 }], ['pompon', 14, 74, .46, 'po', { p: 1.05 }], ['pompon', -82, -34, .44, 'po'],
    ['lanternes', 164, 176, .80, 'la', { p: .6 }],
  ],
}));

CREATIONS.push(creer({
  id: 'bouquet-prune', nom: 'Plum & apricot', envie: 'I want the plum bouquet', autre: 'Wrap another one', teinte: '#c4567e', astuce: A, papier: 'lisse',
  palettes: { prune: pal('Plum', [.30,.28,.20], [1,.93,.89], [.92,.44,.62], [1,.90,.76]), foret: pal('Forest', [.05,.16,.12], [.94,.93,.86], [.56,.80,.56], [.92,1,.86]), framboise: pal('Raspberry', [.32,.06,.17], [1,.90,.93], [1,.42,.62], [1,.84,.86]), encre: pal('Ink', [.05,.07,.18], [.88,.91,.98], [.50,.60,1], [.80,.86,1]) },
  tons: { prune: { or: 'prune', ro: 'peche', po: 'poudre', ho: 'fuchsia', ba: 'or', ar: 'fard', ruban: 'poudre' }, foret: { or: 'bourgogne', ro: 'ivoire', po: 'creme', ho: 'antiqueV', ba: 'vermillon', ar: 'neige', ruban: 'mousse' }, framboise: { or: 'fuchsia', ro: 'poudre', po: 'blanc', ho: 'magenta', ba: 'rubis', ar: 'blanc', ruban: 'fard' }, encre: { or: 'violet', ro: 'glace', po: 'neige', ho: 'nuitB', ba: 'ciel', ar: 'parme', ruban: 'nuitB' } },
  fleurs: [
    ['orchidee', -112, 128, .64, 'or', { r: .2, p: .85 }], ['orchidee', -58, 104, .60, 'or', { r: -.1, p: 1 }], ['orchidee', -132, 56, .60, 'or', { r: .4 }], ['orchidee', -76, 34, .64, 'or', { r: .1, p: 1.08 }], ['orchidee', -36, -26, .62, 'or', { r: -.2, p: 1.12 }], ['orchidee', -96, -28, .56, 'or', { r: .3, p: 1.05 }], ['orchidee', 28, 152, .56, 'or', { r: -.3, p: .85 }],
    ['hortensia', 24, 62, .66, 'ho', { p: 1.02 }], ['anglaise', -10, 116, .60, 'ro', { p: 1 }], ['anglaise', 122, 28, .66, 'ro'], ['anglaise', 108, 90, .54, 'ro'], ['coupe', 56, -26, .46, 'po', { p: 1.12 }], ['coupe', 82, 130, .42, 'po', { p: .9 }], ['anglaise', 106, -36, .48, 'ro'],
    ['arum', 146, 122, .58, 'ar', { d: [.7, .8, .6], r: -.5 }], ['arum', -10, 176, .54, 'ar', { d: [-.4, .8, .7], r: .4, p: .7 }],
    ['houx', 46, 240, .78, 'ba', { p: .5, d: [-.02, 1, .05] }], ['houx', 112, 226, .68, 'ba', { p: .4, d: [.32, 1, .08] }],
  ],
}));

CREATIONS.push(creer({
  id: 'bouquet-baies', nom: 'Berries & hydrangeas', envie: 'I want the berry bouquet', autre: 'Tie another one', teinte: '#e05a55', astuce: A,
  palettes: { sousbois: pal('Undergrowth', [.09,.12,.28], [1,.96,.92], [1,.44,.42], [1,.88,.78]), givre: pal('First frost', [.10,.17,.24], [.93,.96,1], [.74,.88,1], [.86,.94,1]), vendange: pal('Harvest', [.20,.06,.13], [.96,.88,.82], [.90,.36,.52], [1,.82,.72]), noel: pal('Christmas', [.04,.17,.11], [.98,.95,.86], [1,.32,.26], [1,.92,.70]) },
  tons: { sousbois: { ho: 'antiqueV', an: 'rubis', or: 'prune', ba: 'sang', fe: 'sombre', co: 'choco', ruban: 'neige' }, givre: { ho: 'glace', an: 'neige', or: 'ciel', ba: 'ciel', fe: 'sauge', co: 'nuitB', ruban: 'glace' }, vendange: { ho: 'antique', an: 'fuchsia', or: 'bourgogne', ba: 'fuchsia', fe: 'sombre', co: 'choco', ruban: 'fard' }, noel: { ho: 'blanc', an: 'rubis', or: 'neige', ba: 'sang', fe: 'feuille', co: 'pourpre', ruban: 'rubis' } },
  fleurs: [
    ['hortensia', 40, 58, .82, 'ho', { p: .95 }], ['hortensia', -56, -10, .78, 'ho', { p: 1 }], ['anthurium', -84, 104, .64, 'an', { r: 82 * r * -1, d: [-.35, .45, 1], p: 1 }], ['anthurium', 62, -34, .66, 'an', { r: .5, d: [.2, .15, 1], p: 1.18 }], ['anthurium', 138, 24, .54, 'an', { r: 1.1, d: [.6, .2, 1], p: 1.05 }],
    ['orchidee', 128, 100, .54, 'or', { r: .1 }], ['orchidee', 156, 60, .48, 'or', { r: .4 }], ['orchidee', 96, 134, .48, 'or', { r: -.2 }], ['cosmos', -10, 124, .34, 'co', { p: 1.1 }], ['cosmos', -128, 40, .32, 'co', { p: 1.1 }], ['cosmos', 6, -62, .32, 'co', { p: 1.2 }],
    ['baies', -84, 240, .84, 'ba', { p: .4, d: [-.30, 1, .05] }], ['baies', 34, 256, .84, 'ba', { p: .4, d: [.06, 1, .1] }], ['baies', -168, 126, .80, 'ba', { p: .7, d: [-.9, .75, .3] }], ['baies', 172, 178, .84, 'ba', { p: .5, d: [.7, 1, .1] }], ['baies', -150, -10, .62, 'ba', { p: 1, d: [-1, .1, .6] }],
    ['cotinus', -150, 196, .84, 'fe', { p: .5, d: [-.62, 1, .05] }], ['cotinus', 120, 232, .74, 'fe', { p: .3, d: [.42, 1, -.1] }],
  ],
}));

// ---------- Une seule fleur ----------
const dome = (esp, L, s, o = {}) => L.map(([x, y, k = 1, role = 'a', p = 1]) => [esp, x, y, s * k, role, { p, ...o }]);
CREATIONS.push(creer({
  id: 'bouquet-pivoines', nom: 'All peonies', envie: 'I want the peonies', autre: 'Wrap another one', teinte: '#ff9fb4', astuce: A, papier: 'lisse',
  palettes: { rose: pal('Blush', [.30,.09,.17], [1,.94,.93], [1,.62,.72], [1,.88,.86]), blanc: pal('Bridal', [.13,.19,.17], [.99,.97,.93], [1,.97,.88], [1,.98,.90]), corail: pal('Coral Charm', [.08,.20,.24], [1,.94,.88], [1,.56,.42], [1,.88,.76]), rubis: pal('Ruby', [.20,.05,.08], [.98,.90,.88], [1,.36,.46], [1,.82,.76]) },
  tons: { rose: { a: 'rose', b: 'poudre', c: 'blanc', ruban: 'poudre' }, blanc: { a: 'blanc', b: 'creme', c: 'ivoire', ruban: 'neige' }, corail: { a: 'corail', b: 'peche', c: 'creme', ruban: 'peche' }, rubis: { a: 'pourpre', b: 'fuchsia', c: 'fard', ruban: 'rubis' } },
  fleurs: dome('coupe', [[-8, 28, 1.05, 'a', 1.05], [-96, 58, .92, 'b'], [82, 62, .98, 'c'], [-10, 128, .92, 'b', .95], [-92, -22, .86, 'c'], [72, -28, .90, 'a', 1.08], [-88, 142, .80, 'a', .8], [78, 146, .82, 'b', .8], [134, 14, .74, 'b'], [-6, -52, .70, 'b', 1.12], [-146, 26, .62, 'a'], [-4, 188, .74, 'c', .6], [140, 92, .62, 'a', .8]], .66),
}));
CREATIONS.push(creer({
  id: 'bouquet-tulipes', nom: 'An armful of tulips', envie: 'I want the tulips', autre: 'Tie another one', teinte: '#ff8a5c', astuce: A, feuillage: 'sauge',
  palettes: { flamme: pal('Parrot', [.08,.18,.22], [1,.95,.88], [1,.52,.32], [1,.90,.78]), rose: pal('Sugar', [.29,.10,.19], [1,.94,.96], [1,.62,.76], [1,.88,.90]), soleil: pal('Sunny', [.28,.17,.04], [1,.95,.82], [1,.84,.30], [1,.92,.68]), nuit: pal('Queen of Night', [.12,.09,.20], [.94,.90,.98], [.72,.48,.92], [.92,.86,1]) },
  tons: { flamme: { a: 'flamme', b: 'corail', c: 'peche', ruban: 'peche' }, rose: { a: 'rose', b: 'poudre', c: 'blanc', ruban: 'poudre' }, soleil: { a: 'jaune', b: 'or', c: 'blanc', ruban: 'or' }, nuit: { a: 'prune', b: 'violet', c: 'lilas', ruban: 'lilas' } },
  fleurs: dome('tulipe', [[-6, 40, 1, 'a', .9], [-58, 72, .96, 'b', .9], [50, 80, 1, 'c', .9], [-104, 34, .92, 'c'], [102, 42, .94, 'a'], [-20, 122, .98, 'c', .8], [-82, 134, .92, 'a', .7], [78, 142, .94, 'b', .7], [26, 166, .94, 'a', .6], [-34, 188, .86, 'b', .4], [136, 92, .82, 'c', .8], [-138, 92, .82, 'b', .8], [44, 12, .90, 'b', 1.05], [-56, 2, .88, 'a', 1.05], [-126, -14, .78, 'a'], [122, -10, .80, 'b'], [2, -24, .8, 'c', 1.1]], .56).map(f => (f[5].d = [f[1] / 150, .95 + f[2] / 300, .75], f)).concat([['lame', -120, 180, .8, 'feuille', { p: .3, d: [-.5, 1, .1] }], ['lame', 128, 170, .8, 'feuille', { p: .3, d: [.5, 1, .1] }], ['lame', -170, 60, .8, 'feuille', { p: .5, d: [-1, .7, .3] }], ['lame', 172, 50, .8, 'feuille', { p: .5, d: [1, .6, .3] }]]),
}));
CREATIONS.push(creer({
  id: 'bouquet-roses', nom: 'The rose bouquet', envie: 'I want the roses', autre: 'Wrap another one', teinte: '#ff5a6e', astuce: A, papier: 'kraft',
  palettes: { rouge: pal('Red', [.14,.05,.07], [.70,.48,.30], [1,.30,.34], [1,.84,.70]), the: pal('Tea rose', [.10,.18,.20], [.78,.58,.40], [1,.70,.50], [1,.88,.74]), creme: pal('Cream', [.20,.16,.12], [.76,.58,.40], [1,.92,.78], [1,.94,.82]), rose: pal('Pink', [.28,.08,.16], [.78,.56,.42], [1,.56,.70], [1,.86,.84]) },
  tons: { rouge: { a: 'pourpre', b: 'rubis', c: 'pourpre', gy: 'blanc', ruban: 'rubis' }, the: { a: 'the', b: 'peche', c: 'corail', gy: 'blanc', ruban: 'peche' }, creme: { a: 'creme', b: 'ivoire', c: 'peche', gy: 'blanc', ruban: 'ivoire' }, rose: { a: 'rose', b: 'poudre', c: 'magenta', gy: 'blanc', ruban: 'poudre' } },
  fleurs: dome('rose', [[0, 22, 1, 'a', 1.1], [-62, 44, 1, 'b', 1.05], [60, 46, .98, 'c', 1.05], [-30, 84, .98, 'c', 1], [32, 96, 1, 'a', 1], [-114, 24, .92, 'a'], [112, 22, .92, 'b'], [-90, 98, .94, 'a', .92], [92, 104, .94, 'a', .92], [-34, 150, .92, 'b', .8], [28, 160, .92, 'c', .8], [-54, -20, .9, 'a', 1.1], [54, -18, .9, 'b', 1.1], [0, -40, .84, 'c', 1.14], [-138, 74, .80, 'c', .9], [140, 78, .80, 'c', .9], [-88, 156, .80, 'c', .7], [82, 164, .82, 'b', .7], [-104, -32, .74, 'b'], [104, -34, .74, 'a']], .47).concat([['gypsophile', -150, 176, .72, 'gy', { p: .5 }], ['gypsophile', -40, 222, .8, 'gy', { p: .4 }], ['gypsophile', 62, 224, .8, 'gy', { p: .3 }], ['gypsophile', -104, 206, .8, 'gy', { p: .3 }], ['gypsophile', 116, 208, .8, 'gy', { p: .3 }], ['gypsophile', 8, 122, .7, 'gy', { p: 1.1 }], ['gypsophile', -62, 0, .6, 'gy', { p: 1.2 }], ['gypsophile', 84, 60, .6, 'gy', { p: 1.2 }], ['gypsophile', 146, 184, .72, 'gy', { p: .5 }], ['gypsophile', -166, 18, .56, 'gy'], ['gypsophile', 166, 20, .56, 'gy']]),
}));
CREATIONS.push(creer({
  id: 'bouquet-tournesols', nom: 'Straight from the field', envie: 'I want the sunflowers', autre: 'Tie another one', teinte: '#ffc23c', astuce: A,
  palettes: { ete: pal('Summer', [.07,.17,.34], [1,.95,.84], [1,.80,.24], [1,.92,.72]), soir: pal('Evening', [.26,.09,.08], [1,.90,.76], [1,.58,.24], [1,.82,.58]), citron: pal('Lemon', [.10,.22,.14], [1,.98,.86], [1,.95,.46], [1,1,.80]), velours: pal('Velvet Queen', [.17,.07,.05], [.96,.86,.74], [.90,.34,.14], [1,.82,.62]) },
  tons: { ete: { a: 'jaune', b: 'or', ma: 'blanc', bl: 'feuille', ruban: 'or' }, soir: { a: 'or', b: 'orange', ma: 'peche', bl: 'feuille', ruban: 'orange' }, citron: { a: 'citronne', b: 'jaune', ma: 'blanc', bl: 'feuille', ruban: 'jaune' }, velours: { a: 'rouille', b: 'bourgogne', ma: 'ivoire', bl: 'feuille', ruban: 'rouille' } },
  fleurs: dome('tournesol', [[-14, 38, 1.12, 'a', 1.02], [-108, 72, .92, 'b'], [86, 82, 1, 'a'], [-32, 146, .92, 'a', .85], [74, -18, .86, 'b', 1.08], [-86, -20, .84, 'a'], [66, 176, .72, 'b', .7], [146, 30, .66, 'a']], .62).concat([['marguerite', 34, 4, .36, 'ma', { p: 1.2 }], ['marguerite', -58, 100, .36, 'ma', { p: 1.12 }], ['marguerite', 28, 120, .34, 'ma', { p: 1.1 }], ['marguerite', -8, -52, .38, 'ma', { p: 1.15 }], ['marguerite', -138, 14, .34, 'ma', { p: 1.05 }], ['marguerite', 130, 108, .34, 'ma'], ['ble', -120, 190, .72, 'bl', { p: .4 }], ['ble', -92, 206, .68, 'bl', { p: .4 }], ['ble', 128, 184, .70, 'bl', { p: .4 }], ['ble', 10, 226, .66, 'bl', { p: .3 }], ['ble', 164, 160, .7, 'bl', { p: .5 }], ['eucalyptus', -176, 120, .74, 'bl', { p: .6 }], ['eucalyptus', 176, 84, .72, 'bl', { p: .6 }]]),
}));
}
