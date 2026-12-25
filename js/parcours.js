// Les parcours à thème du musée. Chacun a son bâtiment, son allure et sa musique ; js/visite.js les construit.
// Une œuvre : [création, mur (g : à gauche, d : à droite, f : au fond), place sur ce mur en mètres, largeur]. Une statue : [statue, u, v, cap en degrés, rang dans la visite]. Une sortie : [mur, place]. Une porte : [demi-largeur, début de l'arche, sommet].
// miroir : le parcours tourne de l'autre côté. style : le décor (1 nuit, 2 eau, 3 couleurs, 4 jardin). grain : ce qui flotte (1 lucioles, 2 bulles, 3 confettis, 4 pétales, feuilles ou neige), deux couleurs et combien.
window.PARCOURS = [
  { // De petits couloirs bas en zigzag, qu'on suit lentement, puis deux grandes salles : le ciel et l'aube.
    id: 'nuit', ton: '#ffbe94', nom: 'Dusk to dawn', allure: .72, pause: 16000, style: 1, taille: 2.2, amb: .55, rythme: 'Slow and quiet', plan: 'A dark zigzag of low corridors', duree: 5,
    phrase: 'Walk through one whole night, from the last light of evening to sunrise.', musique: 'soft piano among the crickets', vues: ['campement', 'nuit-etoilee', 'lucioles'],
    salles: [
      { nom: 'Last light', mur: '#54243f', filet: '#ffa27a', son: 'parcours-nuit', demi: 2.4, long: 8, haut: 3.9, ciel: ['#8a3a4a', '#3a1c58'], grain: [1, '#ffb27a', '#ff7aa0', 30], oeuvres: [['bouquet-prune', 'g', 3.6], ['campement', 'f', 0], ['phare', 'd', 2.6]], sortie: ['d', 6.2] },
      { nom: 'City lights', mur: '#231a4c', filet: '#ffc46b', son: 'parcours-nuit', demi: 2.4, long: 9.6, haut: 3.9, porte: [1.2, 1.9, 2.9], ciel: ['#181a52', '#43205e'], grain: [1, '#ffd08a', '#ff9ac0', 30], oeuvres: [['lanternes', 'd', 3.4], ['train', 'g', 4.6], ['ville', 'f', 0]], sortie: ['g', 7.8] },
      { nom: 'The sleeping wood', mur: '#0c2a26', filet: '#b8f08a', son: 'parcours-nuit', demi: 2.3, long: 8, haut: 3.6, porte: [1.1, 1.8, 2.75], ciel: ['#062420', '#123a30'], grain: [1, '#e8ff8a', '#8affb0', 90], oeuvres: [['chouette', 'g', 3.4], ['lucioles', 'f', 0]], sortie: ['d', 6.2] },
      { nom: 'Midnight', mur: '#12194f', filet: '#8fb4ff', son: 'parcours-nuit', demi: 4.3, long: 11.4, haut: 5.6, porte: [1.2, 1.9, 2.9], ciel: ['#070b30', '#2c2480'], grain: [1, '#bcd2ff', '#ffffff', 60], oeuvres: [['galaxie', 'd', 3.4], ['nuit-etoilee', 'g', 4.6], ['aurore', 'f', 0, 3.95]], statues: [['shepherd', 3, 7.6, -70, 2]], sortie: ['g', 9.4] },
      { nom: 'First light', mur: '#8c3f43', filet: '#ffd0a0', son: 'parcours-aube', demi: 4.6, long: 10.6, haut: 5.6, porte: [1.4, 2.2, 3.4], amb: .85, ciel: ['#ff9d7a', '#f7c58c'], grain: [1, '#fff0c8', '#ffc4a0', 50], oeuvres: [['montgolfieres', 'g', 4], ['bouquet-pivoines', 'd', 4], ['soleil-levant', 'f', 0, 3.95]] },
    ] },
  { // Une spirale qui tourne toujours à droite : de la montagne au fond de la mer, chaque salle plus haute et plus bleue.
    id: 'eau', ton: '#6fdcff', nom: 'Following the water', allure: .95, pause: 12000, style: 2, roulis: .05, taille: 2.2, amb: .6, rythme: 'Flowing', plan: 'A spiral that keeps turning right', duree: 4,
    phrase: 'Start at a waterfall, follow the river to the sea, then go all the way down.', musique: 'a harp that never stops running', vues: ['iguazu', 'grande-vague', 'barriere'],
    salles: [
      { nom: 'The spring', mur: '#3c4a34', filet: '#b9f0d2', son: 'parcours-eau', demi: 2.5, long: 8.2, haut: 5.2, grain: [2, '#d8fff0', '#9fe8d8', 50], oeuvres: [['canyon', 'g', 3.4], ['iguazu', 'f', 0, 2.8]], sortie: ['d', 6.2] },
      { nom: 'The pond', mur: '#14564f', filet: '#8ff5cf', son: 'parcours-eau', demi: 3.5, long: 9, haut: 4.6, porte: [1.4, 2.1, 3.3], poufs: [[2.7, 1]], grain: [2, '#b8ffe0', '#ffd0ea', 50], oeuvres: [['saule', 'g', 2.6], ['lotus', 'd', 3.2], ['koi', 'f', 0, 2.8]], statues: [['salmacis', -2.4, 6.2, 55, 1]], sortie: ['d', 6.9] },
      { nom: 'The coast', mur: '#0f5a7a', filet: '#a8ecff', son: 'parcours-eau', demi: 3.9, long: 11.4, haut: 5, porte: [1.6, 2.3, 3.6], grain: [2, '#e0fbff', '#a0e4ff', 60], oeuvres: [['halong', 'd', 3], ['mer', 'g', 4.6], ['grande-vague', 'f', 0, 3]], sortie: ['d', 9.2] },
      { nom: 'Open water', mur: '#0d3f8a', filet: '#6fc2ff', son: 'parcours-abysse', demi: 4.3, long: 16.6, haut: 5.6, porte: [1.7, 2.4, 3.8], poufs: [[-3.4, 1.2]], grain: [2, '#c0e8ff', '#7fb8ff', 80], oeuvres: [['dauphin', 'g', 3.4], ['tortue', 'd', 5.4], ['hippocampe', 'g', 9.4], ['baleine', 'f', 0, 3.95]], statues: [['oceanus', 3.1, 8.5, -75, 2]], sortie: ['d', 13.6] },
      { nom: 'The deep', mur: '#0a1c56', filet: '#58e6ff', son: 'parcours-abysse', demi: 5, long: 12, haut: 6.4, porte: [1.9, 2.6, 4.2], amb: .5, poufs: [[-3.9, 1.2], [3.9, 1.2]], grain: [2, '#7ff0ff', '#a48cff', 130], oeuvres: [['meduse', 'g', 4.4, 2.6], ['pieuvre', 'd', 4.4, 2.6], ['barriere', 'f', 0, 3.95]] },
    ] },
  { // Cinq grandes halles en enfilade, les portes décalées tantôt à gauche tantôt à droite, qu'on traverse vite.
    id: 'couleurs', miroir: true, ton: '#ff7fbe', nom: 'Full color', allure: 1.55, pause: 6500, style: 3, taille: 2.8, amb: .9, rythme: 'Fast and loud', plan: 'Big bright halls, one after another', duree: 2,
    phrase: 'Feathers, flames, a fairground. Everything bright, one after the other, at a good pace.', musique: 'French house, and the floor dances with it', vues: ['ara', 'dragon', 'granderoue'],
    salles: [
      { nom: 'Feathers', mur: '#b3124f', filet: '#ffd23f', demi: 5, long: 8.4, haut: 6, grain: [3, '#ffd23f', '#3fe0ff', 70], oeuvres: [['ara', 'g', 4.4], ['paon', 'd', 4.4], ['papillon', 'f', -2.6]], sortie: ['f', 2.4] },
      { nom: 'Flames', mur: '#c43c0a', filet: '#ffe45c', demi: 5, long: 8.4, haut: 6, porte: [1.8, 2.5, 4.3], grain: [3, '#ffe45c', '#ff5a3c', 70], oeuvres: [['dragon', 'g', 4.4], ['bouquet-soleil', 'd', 4.4], ['cri', 'f', 2.6]], sortie: ['f', -2.4] },
      { nom: 'The reef', mur: '#0a7f8c', filet: '#ff8ad0', demi: 5, long: 8.4, haut: 6, porte: [1.8, 2.5, 4.3], grain: [3, '#ff8ad0', '#8affd8', 70], oeuvres: [['recif', 'g', 4.4], ['bouquet-corail', 'd', 4.4], ['orchidee', 'f', -2.6]], sortie: ['f', 2.4] },
      { nom: 'The fairground', mur: '#5a1fb8', filet: '#ff6fb5', demi: 5, long: 8.4, haut: 6, porte: [1.8, 2.5, 4.3], grain: [3, '#ff6fb5', '#ffd23f', 70], oeuvres: [['granderoue', 'g', 4.4], ['fusee', 'd', 4.4], ['dahlia', 'f', 2.6]], statues: [['puck', 4.3, 6.9, -40, 2]], sortie: ['f', -2.4] },
      { nom: 'The last bang', mur: '#1f2bb0', filet: '#7cf0ff', demi: 5.4, long: 10, haut: 6.6, porte: [1.8, 2.5, 4.3], poufs: [[-4.4, 1.1], [4.4, 1.1]], grain: [3, '#7cf0ff', '#ffd23f', 150], oeuvres: [['artifice', 'f', 0, 3.95]] },
    ] },
  { // Quatre cours carrées autour d'un même centre, une par saison : la dernière touche la première.
    id: 'jardin', miroir: true, ton: '#b9ee94', nom: 'A year in the garden', allure: .9, pause: 11000, style: 4, taille: 2.2, amb: .92, rythme: 'A gentle stroll', plan: 'Four square courtyards in a loop', duree: 4,
    phrase: 'Four courtyards, four seasons, and you end up right next to where you started.', musique: 'one waltz, played differently in every season', vues: ['cerisier', 'bouquet-tournesols', 'renard'],
    salles: [
      { nom: 'Spring', mur: '#8a4a66', filet: '#ffc2dc', son: 'parcours-printemps', demi: 5, long: 10, haut: 5.4, ciel: ['#5fae52', '#f3a3c4'], grain: [4, '#ffc9df', '#ffffff', 90], oeuvres: [['bouquet-tulipes', 'g', 2.9], ['pissenlit', 'g', 7.1], ['cerisier', 'f', 0, 3], ['glycine', 'd', 8.2]], statues: [['thorn', 0, 5.2, 8, 0]], sortie: ['d', 5] },
      { nom: 'Summer', mur: '#b0761a', filet: '#ffe98a', son: 'parcours-ete', demi: 5, long: 10, haut: 5.4, porte: [1.5, 2.2, 3.7], ciel: ['#3f9a3a', '#c8d84a'], grain: [4, '#fff2a0', '#d8ff9a', 50], oeuvres: [['coquelicot', 'g', 2.9], ['rose', 'g', 7.1], ['bouquet-tournesols', 'f', 0, 3], ['baiser', 'd', 8.2]], sortie: ['d', 5] },
      { nom: 'Autumn', mur: '#7a2f18', filet: '#ffb35c', son: 'parcours-automne', demi: 5, long: 10, haut: 5.4, porte: [1.5, 2.2, 3.7], ciel: ['#a8541c', '#d9902a'], grain: [4, '#ff9a3c', '#e8552a', 90], oeuvres: [['bouquet-automne', 'g', 2.9], ['voyageur', 'g', 7.1], ['erable', 'f', 0, 3], ['bouleau', 'd', 8.2]], statues: [['pan', 0, 5.2, 0, 0]], sortie: ['d', 5] },
      { nom: 'Winter', mur: '#35568c', filet: '#dcf0ff', son: 'parcours-hiver', demi: 5, long: 10, haut: 5.4, porte: [1.5, 2.2, 3.7], ciel: ['#7f9fb4', '#e6f2fa'], grain: [4, '#ffffff', '#cfe6ff', 170], oeuvres: [['renard', 'g', 2.9], ['bouquet-baies', 'g', 7.1], ['fuji', 'f', 0, 3], ['sapin', 'd', 5]] },
    ] },
];
