// La musique de chaque ville de l'onglet World : un morceau original par ville, écrit dans le langage de js/platine.js.
// Pas de style imposé : lounge, trip hop, dream pop, post-rock… chacun prend un genre et y pose un instrument ou une gamme de l'endroit.
// esprit : la chanson qui a donné l'envie du morceau, avec la vidéo où on l'a entendue. Rien n'en est copié, on y renvoie.
window.ESCALES = (() => {
  'use strict';
  const l = (id, mot, instrument, motif, rhythm, reglages) => ({ id, mot, instrument, motif, ...(rhythm && { rhythm }), reglages });
  // Le déroulé commun : les lignes entrent deux mesures par deux mesures, la rythmique se tait un moment, puis tout revient avec une variation.
  const plan = (lignes, { creux, chant, plus = [] }) => ({
    gestes: [...lignes.map((x, i) => [i ? i * 2 - 1 : 0, 'ecrire', x.id]), [24, 'couper', ...creux], [28, 'rendre', ...creux], [36, 'couper', chant], [40, 'rendre', chant], ...plus].sort((a, b) => a[0] - b[0]),
    depart: 7, plein: 28, reprise: 16, fin: 44,
  });
  const ville = (id, nom, style, tempo, swing, voile, texte, esprit, lignes, suite) => ({ id, nom, style, tempo, swing, voile, creation: id, ville: true, texte, esprit, lignes, ...plan(lignes, suite) });
  const de = (titre, artiste, annee, video) => ({ titre, artiste, annee, video });

  return [
    ville('paris', 'Left Bank, Late', 'Lounge pop', 104, .10, 9000, 'A harpsichord, a lazy organ and an accordion that only comes in when it has something to say. Music for a café that forgot to close.', de('Trashy Like TV', 'Laila France', 1997, '7723008226052033831'), [
      l('clavecin', 'a harpsichord, picking the chord apart', 'harpsichord', 'Am9 Dm9 G7 Cmaj7', '0.2. 3.1. 2.3. 1.2.', { gain: .47, room: .22, echo: .12, pan: -.25 }),
      l('basse', 'a round bass, walking home', 'upright', 'a1 . . e2 . a2 . g2 | d2 . . a1 . d2 . f2 | g1 . . d2 . g2 . b1 | c2 . . g1 . e2 . g#1', '', { gain: .88 }),
      l('caisse', 'wire brushes on a snare', 'brush', '.... x... .... x.x.', '', { gain: .70, room: .15 }),
      l('grosse', 'a soft kick drum', 'thud', 'x... ..x. x... ....', '', { gain: .69 }),
      l('hat', 'tiny cymbals', 'hat', 'x.x. x.xx x.x. x.x.', '', { gain: .22, pan: .3 }),
      l('orgue', 'an organ with its feet up', 'organ', 'Am9 Dm9 G7 Cmaj7', '..x. .... ..x. x...', { lowpass: 1100, gain: .20, room: .2, wobble: .3 }),
      l('accordeon', 'the accordion from the next street', 'accordion', 'e5 _ _ d5 c5 _ b4 _ | a4 _ _ . f4 _ a4 _ | b4 _ _ d5 _ _ f5 _ | e5 _ _ _ _ . . .', '', { gain: .58, room: .42, echo: .18, pan: .2 }),
      l('voix', 'somebody humming, unbothered', 'voice', 'c5 _ _ _ . . . . | d5 _ _ _ . . . . | b4 _ _ _ . . . . | g4 _ _ _ . . . .', '', { gain: .44, room: .5, echo: .3 }),
    ], { creux: ['caisse', 'grosse', 'hat'], chant: 'accordeon', plus: [[28, 'recopier', 'clavecin', 'rhythm', '0123 2131 0123 4321']] }),

    ville('londres', 'Slow Rain on Waterloo', 'Dream pop', 92, 0, 8500, 'Guitars that melt into their own echo and a voice you can’t quite make out. It’s raining, and nobody minds.', de('Pandora (For Cindy)', 'Cocteau Twins', 1984, '7722814336749636897'), [
      l('guitare', 'a guitar dissolving in its echo', 'strat', 'Dadd9 Bm7 Gmaj7 A', '0.2. 4.3. 1.2. 3.2.', { gain: .47, room: .5, echo: .5, wobble: .8, pan: -.2 }),
      l('basse', 'a bass that sings high', 'bass', 'd2 b1 g1 a1', 'x_.x _.x_ x_.x _.o_', { lowpass: 620, gain: .50, wobble: .5 }),
      l('grosse', 'one slow drum machine', 'thud', 'x... .... x.x. ....', '', { gain: .71 }),
      l('caisse', 'a snare in a cathedral', 'snap', '.... x... .... x...', '', { gain: .71, room: .75 }),
      l('nappe', 'fog', 'pad', 'Dadd9 Bm7 Gmaj7 A', 'x___ ____ ____ ____', { lowpass: 1300, highpass: 200, gain: .20, room: .5 }),
      l('hat', 'sixteen drops of rain', 'hat', 'x.xx x.x. x.xx x.x.', '', { gain: .29, room: .3, pan: .3 }),
      l('voix', 'words you can almost understand', 'choir', 'f#5 _ _ e5 d5 _ _ _ | d5 _ _ _ b4 _ c#5 _ | d5 _ _ e5 f#5 _ a5 _ | e5 _ _ _ _ _ . .', '', { gain: .59, room: .6, echo: .3, wobble: .4 }),
      l('seconde', 'a second guitar, very far away', 'strat', 'a5 . . f#5 . . e5 . | . . d5 . . f#5 . . | b5 . . a5 . . f#5 . | . . e5 . . c#5 . .', '', { gain: .52, room: .7, echo: .6, wobble: .8, pan: .4 }),
    ], { creux: ['grosse', 'caisse', 'hat'], chant: 'voix' }),

    ville('rome', 'Siesta Titles', 'Soundtrack lounge', 98, .06, 9000, 'The opening credits of a film that never existed: a whistled tune, a harpsichord, and strings that arrive like a sports car.', null, [
      l('guitare', 'a nylon guitar sets the scene', 'guitar', 'Em9 A7 Dmaj7 B7', '0.2. .3.1 .2.. 3.1.', { gain: .84, room: .22, pan: -.25 }),
      l('basse', 'the bass takes two steps', 'upright', 'e1 . . b1 . . e2 . | a1 . . e2 . . a1 . | d2 . . a1 . . d2 . | b1 . . f#1 . . b1 .', '', { gain: .91 }),
      l('rim', 'a stick on the edge of the drum', 'rim', 'x..x ..x. ..x. x...', '', { gain: .32, pan: .3, room: .2 }),
      l('grosse', 'barely a kick', 'thud', 'x..x ...x x..x ....', '', { gain: .63 }),
      l('shaker', 'sand', 'shaker', 'x.xx x.xx x.xx x.xx', '', { gain: .17, pan: -.35 }),
      l('siffle', 'somebody whistles the theme', 'whistle', 'b5 _ _ g5 f#5 _ e5 _ | c#5 _ _ _ e5 _ g5 _ | f#5 _ _ d5 _ c#5 d5 _ | d#5 _ _ _ _ _ . .', '', { gain: .56, room: .55, echo: .25 }),
      l('clavecin', 'the harpsichord winks', 'harpsichord', 'Em9 A7 Dmaj7 B7', '.... ..3. 2.1. ....', { gain: .42, room: .3, pan: .35 }),
      l('cordes', 'strings with the roof down', 'strings', 'Em9 A7 Dmaj7 B7', 'x___ ____ ____ ____', { lowpass: 2200, highpass: 260, gain: .13, room: .45 }),
    ], { creux: ['rim', 'grosse', 'shaker'], chant: 'siffle' }),

    ville('istanbul', 'Last Ferry to Asia', 'Anatolian dub', 94, .08, 8000, 'A long-necked lute, a bass from Kingston and echoes that cross the Bosphorus and come back changed.', null, [
      l('saz', 'a lute with a long neck', 'bouzouki', 'e4 . f4 g#4 . a4 g#4 f4 | e4 . . . b3 . e4 . | a4 . b4 c5 . b4 a4 g#4 | f4 . g#4 f4 e4 . . .', '', { gain: .81, room: .28, echo: .34, pan: -.15 }),
      l('basse', 'the bass owns the room', 'sub', 'e1 . . e1 . b1 e2 . | e1 . . . . d2 b1 . | a1 . . a1 . e2 a1 . | f1 . . f1 e1 . . .', '', { gain: .80 }),
      l('grosse', 'one drop, on the three', 'thud', '.... .... x... ....', '', { gain: .77 }),
      l('rim', 'a rimshot, thrown in the water', 'rim', '.... x... .... x...', '', { gain: .37, echo: .55, room: .3 }),
      l('darbuka', 'fingers on a goblet drum', 'darbuka', 'x..o ..x. x.o. ..oo', '', { gain: .39, room: .2, pan: .3 }),
      l('orgue', 'the offbeat, always the offbeat', 'organ', 'E E Am F', '..x. ..x. ..x. ..x.', { lowpass: 1300, gain: .32, echo: .3, room: .15 }),
      l('ney', 'a reed flute above the gulls', 'ney', 'b4 _ _ _ c5 _ b4 _ | g#4 _ _ _ _ _ . . | a4 _ _ c5 _ _ b4 _ | a4 _ g#4 _ e4 _ _ _', '', { gain: .44, room: .6, echo: .4 }),
      l('hat', 'steam', 'hat', '..x. ..xx ..x. ..x.', '', { gain: .32, pan: .2 }),
    ], { creux: ['grosse', 'basse', 'rim', 'hat'], chant: 'ney' }),

    ville('lecaire', 'Rooftop, 3 a.m.', 'Desert downtempo', 86, .12, 8000, 'An oud asks a question, the strings take their time to answer. Below, the city never sleeps, it only slows down.', null, [
      l('oud', 'the oud asks', 'oud', 'd4 . eb4 f#4 . g4 a4 . | g4 f#4 eb4 . d4 . . . | a4 . bb4 a4 . g4 f#4 . | g4 . eb4 . d4 . . .', '', { gain: .93, room: .3, echo: .18, pan: -.2 }),
      l('basse', 'a very deep floor', 'sub', 'd1 . . . . a1 d2 . | c2 . . . . g1 c2 . | d1 . . . . a1 d2 . | g1 . . g1 d1 . . .', '', { gain: .80 }),
      l('grosse', 'a heavy, dusty beat', 'thud', 'x... ..x. .... ..x.', '', { gain: .70 }),
      l('caisse', 'a snare that drags its feet', 'snap', '.... x... .... x...', '', { gain: .72, room: .3, late: .018, lowpass: 5200 }),
      l('darbuka', 'fingers, faster than the eye', 'darbuka', 'x.oo x.o. x..o x.oo', '', { gain: .35, room: .2, pan: .32 }),
      l('cordes', 'the strings answer', 'strings', 'd5 _ _ _ _ _ eb5 _ | d5 _ c5 _ bb4 _ _ _ | a4 _ _ _ bb4 _ c5 _ | bb4 _ g4 _ a4 _ _ _', '', { lowpass: 2600, highpass: 240, gain: .34, room: .5, echo: .15 }),
      l('nappe', 'warm air rising from the stone', 'pad', 'D Cm D Gm', 'x___ ____ ____ ____', { lowpass: 700, highpass: 140, gain: .16, room: .4 }),
      l('disque', 'the dust on the record', 'crackle', 'x___ ____ ____ ____', '', { gain: .22 }),
    ], { creux: ['grosse', 'caisse', 'basse'], chant: 'cordes' }),

    ville('newyork', 'Fire Escape', 'Leftfield R&B', 76, .20, 7500, 'Electric piano a little out of tune, drums that arrive late on purpose, and a voice cut into pieces. The window is open.', null, [
      l('piano', 'an electric piano, slightly drunk', 'chord', 'Ebmaj9 Dm7 Cm9 Bbmaj7', 'x..x .... ..x. .x..', { lowpass: 1500, gain: .26, room: .2, wobble: .9 }),
      l('disque', 'the dust on the record', 'crackle', 'x___ ____ ____ ____', '', { gain: .21 }),
      l('grosse', 'a kick that trips on the curb', 'thud', 'x..x .... .xx. ...x | x..x .... ..x. .x..', '', { gain: .67 }),
      l('caisse', 'the snare is always late', 'snap', '.... x... .... x...', '', { gain: .59, late: .026, room: .12, lowpass: 6500 }),
      l('basse', 'a bass you feel in the stairs', 'sub', 'eb1 _ . eb1 . . bb1 . | d1 _ . d1 . a1 . . | c2 _ . g1 . . c2 . | bb1 _ . f1 . . d1 .', '', { gain: .93 }),
      l('hat', 'crooked little hats', 'hat', 'x.xx .xx. x.xx xx.x', '', { gain: .29, pan: .25, late: .010 }),
      l('voix', 'half a word, repeated', 'voice', '. . g4 bb4 _ . . . | . . . a4 f4 _ . . | . . g4 . eb4 g4 _ . | . . . . d4 f4 _ _', '', { gain: .62, room: .3, echo: .4, wobble: .6, pan: -.2 }),
      l('vibes', 'metal bars on the last floor', 'celesta', 'd6 . . bb5 . g5 . . | . . c6 . . a5 . . | . . bb5 . g5 . . . | . . a5 . . f5 . .', '', { gain: .18, room: .45, echo: .4, pan: .35 }),
    ], { creux: ['grosse', 'caisse', 'hat', 'basse'], chant: 'voix' }),

    ville('rio', 'Salt on the Window', 'Bossa downtempo', 126, .04, 9000, 'A nylon guitar that never lands where you expect, and a melody that stays on one note because it’s happy there.', null, [
      l('guitare', 'the guitar leans on the offbeat', 'guitar', 'Dmaj9 B7b9 Em9 A7', 'x..x ..x. ..x. x...', { gain: .48, room: .2, pan: -.2 }),
      l('basse', 'two notes are enough', 'upright', 'd2 . . a1 . . a1 . | b1 . . f#1 . . f#1 . | e1 . . b1 . . b1 . | a1 . . e2 . . a1 .', '', { gain: .95 }),
      l('rim', 'the clave, on the edge of the drum', 'rim', 'x..x ..x. ..x. .x..', '', { gain: .31, pan: .3 }),
      l('shaker', 'the sea, more or less', 'shaker', 'xxxx xxxx xxxx xxxx', '', { gain: .13, pan: -.35 }),
      l('grosse', 'a heartbeat after a swim', 'thud', 'x..x x..x x..x x..x', '', { gain: .47 }),
      l('flute', 'a flute, close to the microphone', 'flute', 'f#5 _ _ f#5 _ _ e5 _ | d#5 _ _ _ f#5 _ a5 _ | g5 _ _ g5 _ _ f#5 _ | e5 _ _ c#5 _ _ _ _', '', { gain: .66, room: .4, echo: .15 }),
      l('piano', 'four fingers, no more', 'chord', 'Dmaj9 B7b9 Em9 A7', '.... ..x. .... ..x.', { lowpass: 1600, gain: .19, room: .25, wobble: .4, pan: .3 }),
      l('voix', 'the answer, hummed', 'voice', '. . . . . . . . | . . . . a4 _ c5 _ | b4 _ _ _ _ _ . . | . . . . g4 _ e4 _', '', { gain: .52, room: .4, echo: .2 }),
    ], { creux: ['rim', 'shaker', 'grosse'], chant: 'flute' }),

    ville('tokyo', 'Vending Machine Blue', 'Trip hop', 96, .14, 8000, 'Tokyo, early 1990s, last train gone. A broken beat, a koto that drops one note at a time, and a voice that would rather whisper.', de('Fact 2', 'Poison Girl Friend', 1992, '7722813910432091431'), [
      l('nappe', 'neon, seen through a wet window', 'pad', 'Am9 Fmaj7 Dm9 E7', 'x___ ____ ____ ____', { lowpass: 900, highpass: 150, gain: .16, room: .45, wobble: .5 }),
      l('grosse', 'a broken beat', 'thud', 'x.x. .... ..xx .... | x.x. ...x ..x. ....', '', { gain: .62 }),
      l('caisse', 'the snare, with ghosts around it', 'snap', '.... X..x .x.. X..x', '', { gain: .52, room: .2, lowpass: 7000 }),
      l('basse', 'a bass with its hood up', 'sub', 'a1 _ . a1 . . g1 . | f1 _ . f1 . c2 . . | d2 _ . d2 . . a1 . | e1 _ . e1 . g#1 . b1', '', { gain: .87 }),
      l('koto', 'a koto, one drop at a time', 'koto', 'e5 . . f5 e5 . . . | c5 . . a4 . . . . | a4 . b4 . c5 . e5 . | f5 . e5 . b4 . . .', '', { gain: .78, room: .45, echo: .4, pan: -.25 }),
      l('hat', 'tape hiss with a rhythm', 'hat', 'x.x. x.xx x.x. xxx.', '', { gain: .24, pan: .25 }),
      l('voix', 'someone whispers into the phone', 'voice', '. . e4 _ _ g4 _ _ | a4 _ _ _ . . . . | . . f4 _ _ a4 _ _ | g#4 _ _ _ . . . .', '', { gain: .64, room: .5, echo: .45 }),
      l('disque', 'the dust on the record', 'crackle', 'x___ ____ ____ ____', '', { gain: .21 }),
    ], { creux: ['grosse', 'caisse', 'hat', 'basse'], chant: 'voix', plus: [[28, 'glisser', 'nappe', 'lowpass', 1800, 6]] }),

    ville('pekin', 'Paper Lantern Static', 'Dream pop', 84, 0, 8500, 'A guzheng plays through the kind of haze that 1990s guitars used to make. Slow, wide, and a little unreal.', de('Serpentskirt', 'Cocteau Twins and Faye Wong', 1996, '7723186766051659047'), [
      l('guzheng', 'twenty-one strings, unhurried', 'guzheng', 'Gadd9 Em7 Cmaj7 D', '0.1. 2.4. 3.2. 1.2.', { gain: .52, room: .45, echo: .32, pan: -.2 }),
      l('guitare', 'a wall of soft guitars', 'strat', 'Gadd9 Em7 Cmaj7 D', 'x... .... x... ..x.', { gain: .12, room: .6, echo: .3, wobble: .9, drive: .35, lowpass: 2600, pan: .25 }),
      l('basse', 'the bass, holding the kite string', 'bass', 'g1 e1 c2 d2', 'x__x __.x x__. x_x_', { lowpass: 460, gain: .66 }),
      l('grosse', 'a big slow drum', 'thud', 'x... .... ..x. ....', '', { gain: .75, room: .1 }),
      l('caisse', 'and its shadow', 'snap', '.... x... .... x...', '', { gain: .69, room: .65 }),
      l('erhu', 'two strings and a bow', 'erhu', 'd5 _ _ e5 g5 _ _ _ | e5 _ d5 _ b4 _ _ _ | g4 _ a4 _ b4 _ d5 _ | a4 _ _ _ _ _ . .', '', { gain: .54, room: .6, echo: .28 }),
      l('choeur', 'a voice made of smoke', 'choir', 'b4 _ _ _ _ _ _ _ | g4 _ _ _ _ _ _ _ | e5 _ _ _ _ _ _ _ | d5 _ _ _ _ _ _ _', '', { gain: .41, room: .6 }),
      l('hat', 'dust in the light', 'hat', 'x.x. x.x. x.x. x.xx', '', { gain: .30, room: .3, pan: .3 }),
    ], { creux: ['grosse', 'caisse', 'hat'], chant: 'erhu' }),

    ville('sydney', 'Southerly Change', 'Post-rock', 116, 0, 10000, 'Two guitars start alone on the beach. Then the wind turns, and everything they were holding back comes out at once.', null, [
      l('guitare', 'one guitar, looking at the sea', 'strat', 'Cadd9 Em7 Am7 Fmaj7', '0.2. 1.3. 0.2. 4.3.', { gain: .43, room: .4, echo: .5, wobble: .4, pan: -.3 }),
      l('seconde', 'another one joins', 'strat', 'g5 . e5 . d5 . e5 . | b4 . d5 . e5 . d5 . | c5 . e5 . g5 . e5 . | a4 . c5 . e5 . c5 .', '', { gain: .70, room: .5, echo: .5, pan: .35 }),
      l('basse', 'the ground starts to move', 'bass', 'c2 e1 a1 f1', 'x.x. x.x. x.x. x.x.', { lowpass: 480, gain: .83 }),
      l('grosse', 'toms and kick, far off', 'thud', 'x..x ..x. x... ..x.', '', { gain: .62, room: .12 }),
      l('caisse', 'the drummer stands up', 'snap', '.... x... .... x...', '', { gain: .62, room: .4 }),
      l('ride', 'spray', 'ride', 'x.x. x.x. x.x. x.x.', '', { gain: .15, pan: .25 }),
      l('mur', 'then the wind turns', 'strat', 'C5 E5 A5 F5', 'xxxx xxxx xxxx xxxx', { gain: .15, drive: .9, lowpass: 2400, room: .5, wobble: .4 }),
      l('nappe', 'the whole horizon', 'choir', 'g4 _ _ _ _ _ _ _ | b4 _ _ _ _ _ _ _ | c5 _ _ _ _ _ _ _ | a4 _ _ _ c5 _ _ _', '', { gain: .42, room: .6 }),
    ], { creux: ['grosse', 'caisse', 'ride', 'mur'], chant: 'mur', plus: [[28, 'glisser', 'mur', 'lowpass', 4200, 6]] }),

    ville('moscou', 'Metro Marble', 'Cold wave', 136, 0, 8500, 'A drum machine, a bass that carries the tune, and a synthesizer in a big coat. Minus twelve degrees, and people are dancing.', de('Wild Smile', 'Самцы Дронта', 2019, '7723186766051659047'), [
      l('basse', 'the bass carries the tune', 'bass', 'a2 . a2 a2 . a2 c3 . | g2 . g2 g2 . g2 b2 . | f2 . f2 f2 . f2 a2 . | e2 . e2 e2 . g2 e2 .', '', { lowpass: 900, gain: .53, wobble: .8 }),
      l('grosse', 'a drum machine with no feelings', 'kick', 'x... ..x. x... ....', '', { gain: .77, lowpass: 3000 }),
      l('caisse', 'a cold snare', 'snare', '.... x... .... x...', '', { gain: .70, room: .5 }),
      l('hat', 'ticking', 'hat', 'x.x. x.x. x.x. x.x.', '', { gain: .32, pan: .2 }),
      l('guitare', 'a guitar in an empty hall', 'strat', 'Am G F Em', '..0. ..1. ..2. ..1.', { gain: .52, room: .5, echo: .5, wobble: 1, pan: -.3 }),
      l('synthe', 'one finger on an old synthesizer', 'lead', 'e5 _ _ _ d5 _ c5 _ | b4 _ _ _ _ _ d5 _ | c5 _ _ _ a4 _ c5 _ | b4 _ _ _ _ _ . .', '', { lowpass: 1500, gain: .59, room: .4, echo: .25, wobble: .5 }),
      l('nappe', 'breath in the cold air', 'choir', 'a4 _ _ _ _ _ _ _ | g4 _ _ _ _ _ _ _ | a4 _ _ _ _ _ _ _ | g4 _ _ _ _ _ _ _', '', { gain: .44, room: .55 }),
      l('balalaika', 'something older, underneath', 'bouzouki', '. . e4 a4 . . c5 b4 | . . . . . . . . | . . a4 c5 . . e5 d5 | b4 . . . . . . .', '', { gain: .41, room: .4, echo: .3, pan: .35 }),
    ], { creux: ['grosse', 'caisse', 'hat'], chant: 'synthe' }),

    ville('barcelone', 'Terrace at Six', 'Balearic', 102, .06, 9500, 'Nylon strings, slow handclaps and a sun that refuses to go down. Nobody has said a word for an hour.', null, [
      l('guitare', 'nylon strings, warm from the sun', 'guitar', 'Am9 Fmaj7 G E7', '0.23 .1.2 0.3. 2.1.', { gain: .61, room: .26, echo: .18, pan: -.2 }),
      l('nappe', 'the light on the wall', 'pad', 'Am9 Fmaj7 G E7', 'x___ ____ ____ ____', { lowpass: 1100, highpass: 160, gain: .19, room: .45 }),
      l('grosse', 'a pulse, no hurry', 'thud', 'x... x... x... x...', '', { gain: .73 }),
      l('palmas', 'dry hands, slightly apart', 'clap', '.... x..x .... x.x.', '', { gain: .28, room: .25, pan: .3 }),
      l('basse', 'the bass smiles', 'bass', 'a1 f1 g1 e1', 'x..x ..x. ..x. .xo.', { lowpass: 420, gain: .91 }),
      l('conga', 'someone found a drum', 'conga', '..x. .x.x ..x. x..x', '', { gain: .29, pan: -.35, room: .15 }),
      l('melodie', 'the other guitar tells the story', 'guitar', 'e5 . d5 c5 . b4 a4 . | c5 . . a4 . . . . | d5 . c5 b4 . a4 b4 . | g#4 . b4 . e5 . . .', '', { gain: 1.10, room: .4, echo: .3, pan: .2 }),
      l('flute', 'a swallow', 'flute', 'a5 _ _ _ _ _ g5 _ | e5 _ _ _ _ _ . . | b5 _ _ _ a5 _ g5 _ | g#5 _ _ _ _ _ . .', '', { gain: .34, room: .6, echo: .3 }),
    ], { creux: ['grosse', 'palmas', 'conga'], chant: 'melodie' }),

    ville('dubai', 'Glass and Sand', 'Ambient house', 112, .04, 9000, 'A very soft kick under a very wide sky. The oud belongs to the desert, the chords belong to the 80th floor.', null, [
      l('nappe', 'the view from the 80th floor', 'pad', 'Cm9 Abmaj7 Fm9 Gm7', 'x___ ____ ____ ____', { lowpass: 1200, highpass: 150, gain: .21, room: .55, wobble: .3 }),
      l('arpege', 'elevator lights going up', 'arp', 'Cm9 Abmaj7 Fm9 Gm7', '0.2. 1.3. 2.4. 3.1.', { lowpass: 900, decay: .26, gain: .30, echo: .5, room: .35, pan: .25 }),
      l('grosse', 'a pulse behind the glass', 'kick', 'x... x... x... x...', '', { gain: .85, lowpass: 1400 }),
      l('basse', 'one long warm note', 'sub', 'c2 _ _ . . . g1 . | ab1 _ _ . . . eb2 . | f1 _ _ . . . c2 . | g1 _ _ . . . d2 .', '', { gain: .81 }),
      l('shaker', 'sand against the window', 'shaker', 'x.xx x.xx x.xx x.xx', '', { gain: .16, pan: -.3 }),
      l('oud', 'the desert calls back', 'oud', 'g4 . ab4 g4 . f4 eb4 . | c4 . . . . . . . | f4 . g4 ab4 . g4 f4 . | d4 . eb4 . d4 . . .', '', { gain: .92, room: .45, echo: .35, pan: -.2 }),
      l('cloche', 'stars, or drones', 'bell', '. . g5 . . . d6 . | . . . . c6 . . . | . . ab5 . . . c6 . | . . . . bb5 . . .', '', { gain: .20, room: .6, echo: .5, pan: .3 }),
      l('tambour', 'a frame drum, held close', 'frame', 'x..o ..x. ..o. x...', '', { gain: .43, room: .25 }),
    ], { creux: ['grosse', 'shaker', 'tambour'], chant: 'oud' }),

    ville('singapour', 'Rooftop Pool, 1984', 'City pop', 108, .06, 10000, 'Glossy chords, a bass that can’t stay still, and neon in the water. Everyone here is dressed better than you.', null, [
      l('piano', 'glossy chords, straight from a magazine', 'chord', 'Fmaj9 Em7 Dm9 G9', 'x..x ..x. .x.. x...', { lowpass: 3400, gain: .28, room: .2, wobble: .4 }),
      l('basse', 'a bass that can’t stay still', 'bass', 'f1 e1 d2 g1', 'x.x. .xo. x..x .oxo', { lowpass: 760, gain: .64 }),
      l('grosse', 'white shoes on a dance floor', 'kick', 'x... x... x... x...', '', { gain: .90 }),
      l('caisse', 'a snare with shoulder pads', 'snap', '.... x... .... x...', '', { gain: .68, room: .35 }),
      l('hat', 'a clean right hand', 'hat', 'x.xx x.xx x.xx x.xx', '', { gain: .21, pan: .25 }),
      l('guitare', 'a clean guitar, two strings at a time', 'strat', 'Fmaj9 Em7 Dm9 G9', '..xx .x.. ..x. .x.x', { gain: .17, decay: .1, highpass: 500, room: .15, wobble: .5, pan: -.35 }),
      l('melodie', 'a synthesizer in sunglasses', 'lead', 'a4 _ c5 _ e5 _ _ d5 | _ _ b4 _ g4 _ _ . | f4 _ a4 _ c5 _ _ e5 | _ _ d5 _ b4 _ _ .', '', { lowpass: 2600, gain: .71, room: .3, echo: .25 }),
      l('cordes', 'strings, because why not', 'strings', 'Fmaj9 Em7 Dm9 G9', 'x___ ____ ____ ____', { lowpass: 2600, highpass: 300, gain: .11, room: .4 }),
    ], { creux: ['grosse', 'caisse', 'hat'], chant: 'melodie' }),

    ville('sanfrancisco', 'Fog Machine', 'Psychedelic soul', 88, .12, 8000, 'An organ from 1968, a drummer who learned from jazz records, and a guitar that got lost on the way up the hill.', null, [
      l('orgue', 'an organ that remembers 1968', 'organ', 'Dm9 G9 Dm9 Bbmaj7', 'x___ __x_ ...x __..', { lowpass: 1500, gain: .18, room: .25, wobble: 1 }),
      l('basse', 'the bass finds the path', 'bass', 'd2 . . d2 f2 . a1 . | g1 . . g1 b1 . d2 . | d2 . . d2 c2 . a1 . | bb1 . . bb1 a1 . c2 .', '', { lowpass: 560, gain: .71 }),
      l('grosse', 'loose and warm', 'thud', 'x..x .... ..x. .x..', '', { gain: .71 }),
      l('caisse', 'the snare chats between the beats', 'snap', '.x.. X..x .x.x X...', '', { gain: .52, room: .2 }),
      l('ride', 'the cymbal does the talking', 'ride', 'x... x.x. x... x.x.', '', { gain: .24, pan: .3 }),
      l('guitare', 'a guitar, lost in the fog', 'strat', 'a4 . . c5 d5 . . . | f5 . e5 . d5 . b4 . | a4 . . . . . c5 . | d5 . . f5 . . . .', '', { gain: .49, room: .45, echo: .45, wobble: .9, drive: .3, pan: -.2 }),
      l('flute', 'a flute on the other side of the bay', 'flute', '. . . . . . . . | . . . . b5 _ a5 _ | f5 _ _ _ _ _ . . | . . . . d5 _ f5 _', '', { gain: .25, room: .55, echo: .4, pan: .25 }),
      l('tambourin', 'a tambourine, of course', 'bells', '.... x... .... x...', '', { gain: .20, pan: .3, room: .2 }),
    ], { creux: ['grosse', 'caisse', 'ride', 'tambourin'], chant: 'guitare' }),

    ville('athenes', 'Olive Grove Loop', 'Trip hop', 82, .14, 7500, 'A bouzouki phrase caught on tape, looped, and left in the sun with a slow, heavy beat.', null, [
      l('bouzouki', 'a phrase caught on tape', 'bouzouki', 'd4 f4 a4 . bb4 a4 g#4 a4 | f4 . e4 . d4 . . . | g4 bb4 d5 . c5 bb4 a4 g4 | a4 . g#4 . a4 . . .', '', { gain: .80, room: .25, echo: .22, wobble: .5, pan: -.15 }),
      l('disque', 'the dust on the record', 'crackle', 'x___ ____ ____ ____', '', { gain: .25 }),
      l('grosse', 'slow and heavy', 'thud', 'x... ...x ..x. ....', '', { gain: .74 }),
      l('caisse', 'cracked like dry earth', 'snap', '.... x... .... x..x', '', { gain: .61, room: .2, late: .015, lowpass: 5600 }),
      l('basse', 'an upright bass in the shade', 'upright', 'd2 . . d2 . a1 . . | d2 . . a1 . . c2 . | g1 . . g1 . d2 . . | a1 . . a1 . e2 . .', '', { gain: 1.02 }),
      l('nappe', 'heat above the road', 'strings', 'Dm Dm Gm A', 'x___ ____ ____ ____', { lowpass: 1300, highpass: 180, gain: .13, room: .4 }),
      l('clarinette', 'a clarinet at the end of the wedding', 'clarinet', 'a4 _ _ _ _ _ bb4 _ | a4 _ f4 _ d4 _ _ _ | d5 _ _ _ bb4 _ g4 _ | a4 _ _ _ c#5 _ _ _', '', { gain: .52, room: .5, echo: .35 }),
      l('hat', 'cicadas, on the grid', 'hat', 'x.x. xxx. x.x. x.xx', '', { gain: .30, pan: .3 }),
    ], { creux: ['grosse', 'caisse', 'hat', 'basse'], chant: 'clarinette' }),

    ville('venise', 'High Water Waltz', 'Ambient waltz', 70, 0, 8000, 'Three slow beats, like a boat against a wooden post. A music box, a cello, and a lot of water between the notes.', null, [
      l('boite', 'a music box in a flooded shop', 'musicbox', 'e5 b5 g5 e5 b5 g5 f#5 c6 a5 f#5 c6 a5 | d5 a5 f#5 d5 a5 f#5 g5 b5 d6 b5 g5 d5 | c5 g5 e5 c5 g5 e5 a4 e5 c5 a5 e5 c5 | b4 f#5 d#5 b4 a5 f#5 b5 a5 f#5 d#5 b4 .', '', { gain: .47, room: .6, echo: .3, pan: -.15 }),
      l('nappe', 'the lagoon, before anyone wakes up', 'pad', 'Em9 G Am9 B7', 'x___ ____ ____ ____', { lowpass: 800, highpass: 130, gain: .19, room: .6 }),
      l('basse', 'the boat touches the post', 'upright', 'e1 _ _ a1 _ _ | d2 _ _ g1 _ _ | c2 _ _ a1 _ _ | b1 _ _ b1 _ _', '', { gain: 1.05, room: .15 }),
      l('violoncelle', 'a cello, two bridges away', 'cello', 'b3 _ _ _ c4 _ | a3 _ _ b3 _ d4 | e4 _ _ _ c4 _ | d#4 _ _ _ f#4 _', '', { gain: .53, room: .55 }),
      l('clavecin', 'a harpsichord behind the shutters', 'harpsichord', 'Em9 G Am9 B7', '..12 ..32 ..12 ..31', { gain: .28, room: .5, pan: .35 }),
      l('choeur', 'a choir under a gold ceiling', 'choir', 'g4 _ _ a4 _ _ | f#4 _ _ g4 _ _ | e4 _ _ a4 _ _ | f#4 _ _ d#4 _ _', '', { gain: .38, room: .75 }),
      l('violon', 'the melody floats off', 'violin', 'b4 _ _ g5 _ f#5 | d5 _ _ _ b4 d5 | c5 _ _ e5 _ a5 | f#5 _ _ _ _ .', '', { gain: .43, room: .65, echo: .2, pan: .2 }),
      l('gouttes', 'drops', 'celesta', '. . . . . b6 | . . . a6 . . | . e6 . . . . | . . . . f#6 .', '', { gain: .14, room: .8, echo: .5 }),
    ], { creux: ['basse', 'nappe'], chant: 'violon' }),

    ville('agra', 'Marble Hours', 'Indian downtempo', 84, .08, 8500, 'One drone, one sitar, and tablas that talk to a slow modern beat. It’s built to change color with the light.', null, [
      l('bourdon', 'the note everything rests on', 'sitar', 'd3 . a3 . d4 . d4 . | d3 . a3 . d4 . d4 .', '', { gain: .28, room: .4, echo: .15, pan: -.3 }),
      l('sitar', 'the sitar wakes up', 'sitar', 'a4 . b4 c#5 . a4 g#4 . | f#4 . . e4 f#4 . . . | d4 . e4 f#4 . g#4 a4 . | b4 . a4 . f#4 . e4 .', '', { gain: .74, room: .35, echo: .28, pan: .1 }),
      l('tabla', 'two small drums, one conversation', 'tabla', 'o.xx .x.x o..x .xx.', '', { gain: .60, room: .15, pan: .2 }),
      l('basse', 'a floor of warm marble', 'sub', 'd2 _ _ . . . d2 . | d2 _ _ . . a1 . . | d2 _ _ . . . d2 . | b1 _ _ . a1 _ . .', '', { gain: .68 }),
      l('grosse', 'a beat from another century', 'thud', 'x... ..x. ..x. ....', '', { gain: .73 }),
      l('caisse', 'and its slow answer', 'snap', '.... x... .... x...', '', { gain: .71, room: .4, late: .012, lowpass: 5800 }),
      l('flute', 'a bamboo flute, at dawn', 'flute', 'f#5 _ _ _ _ _ e5 _ | c#5 _ _ _ _ _ . . | a5 _ _ _ g#5 _ f#5 _ | e5 _ _ _ _ _ . .', '', { gain: .44, room: .6, echo: .35 }),
      l('nappe', 'the light changes', 'pad', 'Dmaj7 D6 Dmaj7 E', 'x___ ____ ____ ____', { lowpass: 900, highpass: 160, gain: .14, room: .5 }),
    ], { creux: ['grosse', 'caisse', 'basse'], chant: 'flute' }),

    ville('bangkok', 'River Express', 'Thai funk', 94, .12, 8500, 'A dry little groove, a guitar that bends like a northeastern lute, and a long boat going much too fast.', null, [
      l('basse', 'the bass leaves plenty of room', 'bass', 'a1 . . a1 c2 . d2 . | e2 . . d2 c2 . a1 . | a1 . . a1 c2 . d2 . | g1 . . g1 a1 . . .', '', { lowpass: 520, gain: .73 }),
      l('grosse', 'dry and close', 'thud', 'x... ..x. .x.. ....', '', { gain: .72 }),
      l('caisse', 'a towel on the snare', 'snap', '.... x..x .... x...', '', { gain: .65, lowpass: 4800 }),
      l('guitare', 'the guitar bends every other note', 'strat', 'a4 . c5 d5 . e5 d5 c5 | a4 . . g4 a4 . . . | e5 . g5 e5 . d5 c5 d5 | c5 . a4 . g4 a4 . .', '', { gain: 1.10, room: .28, echo: .28, wobble: .6, pan: -.15 }),
      l('hat', 'tight', 'hat', 'x.xx x.xx x.xx x.x.', '', { gain: .32, pan: .25 }),
      l('conga', 'hands, from the back of the boat', 'conga', '..x. .xx. ..x. x.xx', '', { gain: .27, pan: .35 }),
      l('orgue', 'a small electric organ', 'organ', 'Am7 Am7 Am7 G', '...x ..x. .... .x..', { lowpass: 1800, gain: .18, room: .18, wobble: .6 }),
      l('lames', 'wooden bars from the temple', 'marimba', 'a5 e5 a5 c6 a5 e5 d5 e5 | . . . . . . . . | a5 e5 a5 c6 d6 c6 a5 g5 | . . . . . . . .', '', { gain: .41, room: .35, echo: .2, pan: .2 }),
    ], { creux: ['grosse', 'caisse', 'hat', 'conga'], chant: 'guitare' }),

    ville('lecap', 'Cloth on the Mountain', 'Cape jazz', 106, .14, 9500, 'Three warm chords going around like a street parade, marimbas, and a saxophone-shaped hole that a clarinet is happy to fill.', null, [
      l('piano', 'three chords, round and round', 'piano', 'F Bb F C7', 'x..x ..x. .x.. x.x.', { gain: .35, room: .22 }),
      l('basse', 'the bass dances at the front', 'upright', 'f1 . a1 c2 . f2 . c2 | bb1 . d2 f2 . d2 . bb1 | c2 . f2 c2 . a1 . f1 | c2 . e2 g1 . c2 . e1', '', { gain: .77 }),
      l('grosse', 'the parade is coming', 'thud', 'x..x x... x..x x...', '', { gain: .59 }),
      l('caisse', 'brushes, quick and light', 'brush', '..x. x.x. ..x. x.xx', '', { gain: .57, pan: .15 }),
      l('marimba', 'wooden bars answer', 'marimba', 'c5 . a4 c5 . f5 . c5 | d5 . bb4 d5 . f5 . d5 | c5 . a4 c5 . f5 . a5 | g5 . e5 g5 . bb4 . c5', '', { gain: .43, room: .25, echo: .15, pan: -.3 }),
      l('clarinette', 'the tune you’ll hum tomorrow', 'clarinet', 'a4 _ _ c5 _ _ d5 _ | f5 _ _ d5 _ _ bb4 _ | c5 _ _ a4 _ _ g4 _ | e4 _ g4 _ c5 _ _ _', '', { gain: .63, room: .35, echo: .15 }),
      l('djembe', 'more hands', 'djembe', 'x..o .x.o x..o .xxo', '', { gain: .37, room: .15, pan: .3 }),
      l('orgue', 'Sunday, in the second row', 'organ', 'F Bb F C7', 'x___ ____ ____ ____', { lowpass: 1200, gain: .09, room: .3, wobble: .8 }),
    ], { creux: ['grosse', 'caisse', 'djembe'], chant: 'clarinette' }),

    ville('taipei', 'Night Market Lounge', 'Lounge', 90, .18, 8500, 'A soft beat, velvet chords and a zither that knows everybody here. The song that opened this map was a 2002 lounge track released in Taiwan.', de('我愛你', 'Kit Chan', 2002, '7723187165416525095'), [
      l('piano', 'velvet chords', 'chord', 'Gm9 C9 Fmaj9 Dm9', 'x... ..x. .... x...', { lowpass: 1700, gain: .29, room: .25, wobble: .5 }),
      l('guzheng', 'a zither that knows everybody', 'guzheng', 'd5 . c5 a4 . g4 a4 . | c5 . . g4 . . . . | a4 . c5 d5 . f5 d5 . | c5 . a4 . . . . .', '', { gain: .77, room: .35, echo: .26, pan: -.2 }),
      l('basse', 'a bass in slippers', 'upright', 'g1 . . g1 . d2 . . | c2 . . c2 . g1 . . | f1 . . f1 . c2 . . | d2 . . d2 . a1 . .', '', { gain: 1.03 }),
      l('grosse', 'a soft beat', 'thud', 'x... ..x. ..x. ....', '', { gain: .77 }),
      l('caisse', 'brushes, not sticks', 'brush', '.... x... .... x..x', '', { gain: .55, room: .15 }),
      l('hat', 'steam from the dumplings', 'hat', 'x.xx x.x. x.xx x.x.', '', { gain: .19, pan: .3 }),
      l('voix', 'a love song without the words', 'voice', 'a4 _ _ g4 _ f4 _ _ | e4 _ _ _ _ _ . . | . . c5 _ _ a4 _ _ | f4 _ e4 _ d4 _ _ _', '', { gain: .81, room: .4, echo: .22 }),
      l('vibes', 'scooter lights', 'celesta', '. . f5 . . a5 . . | . . e5 . . bb5 . . | . . g5 . . e5 . . | . . a5 . . f5 . .', '', { gain: .16, room: .5, echo: .35, pan: .35 }),
    ], { creux: ['grosse', 'caisse', 'hat'], chant: 'voix' }),

    ville('hongkong', 'Last Tram, Upper Deck', 'Downtempo', 75, .12, 7500, 'Seen from the upper deck, the signs go by one at a time. A slow beat, a piano with the lid closed, and a lot of night.', de('鎖不住的青春', '壞碑唇', 2003, '7723531421830171943'), [
      l('piano', 'a piano with the lid closed', 'piano', 'b4 . f#4 . d5 . c#5 . | a4 . f#4 . d4 . . . | b4 . g4 . d5 . e5 . | c#5 . a4 . e4 . . .', '', { lowpass: 1500, gain: .58, room: .45, echo: .35, wobble: .3 }),
      l('nappe', 'the harbor, breathing', 'pad', 'Bm9 F#m7 Gmaj7 A', 'x___ ____ ____ ____', { lowpass: 900, highpass: 140, gain: .19, room: .5 }),
      l('grosse', 'the tram on its rails', 'thud', 'x... ...x .x.. ....', '', { gain: .73 }),
      l('caisse', 'a bell, a brake, a snare', 'snap', '.... x... .... x...', '', { gain: .58, room: .35, late: .02, lowpass: 5400 }),
      l('basse', 'the hum under the floor', 'sub', 'b1 _ _ . . b1 . . | f#1 _ _ . . f#1 . . | g1 _ _ . . d2 . . | a1 _ _ . . e1 . .', '', { gain: .81 }),
      l('hat', 'raindrops on the wire', 'hat', 'x.xx x.x. xxx. x.x.', '', { gain: .27, pan: .3 }),
      l('erhu', 'one bow, from a doorway', 'erhu', 'f#5 _ _ _ e5 _ d5 _ | c#5 _ _ _ _ _ . . | d5 _ _ _ b4 _ d5 _ | e5 _ _ _ _ _ . .', '', { gain: .37, room: .6, echo: .4, pan: -.2 }),
      l('neons', 'the signs, one at a time', 'bell', '. . . . f#6 . . . | . . d6 . . . . . | . . . . . b5 . . | . . . e6 . . . .', '', { gain: .26, room: .6, echo: .5, pan: .35 }),
    ], { creux: ['grosse', 'caisse', 'hat', 'basse'], chant: 'erhu' }),

    ville('mexico', 'Water Under the City', 'Trip hop', 84, .14, 7500, 'Mexico City stands on a lake that disappeared. You can still hear it here, under the beat, under the guitar, under everything.', de('Water Crystal', 'Stervhïa', 2007, '7722567464835452193'), [
      l('guitare', 'a guitar in a tiled courtyard', 'guitar', 'Em Cmaj7 Am6 B7', '0.1. 2.1. 3.2. 1.0.', { gain: 1.07, room: .35, echo: .2, pan: -.2 }),
      l('disque', 'the dust on the record', 'crackle', 'x___ ____ ____ ____', '', { gain: .24 }),
      l('grosse', 'a beat with wet shoes', 'thud', 'x..x .... ..x. ....', '', { gain: .74 }),
      l('caisse', 'the snare echoes under the arches', 'snap', '.... x... .... x..x', '', { gain: .69, room: .4, lowpass: 5600 }),
      l('basse', 'the lake', 'sub', 'e1 _ . e1 . . g1 . | c2 _ . c2 . . b1 . | a1 _ . a1 . . f#1 . | b1 _ . b1 . . d#1 .', '', { gain: .86 }),
      l('trompette', 'an old brass band, slowed down', 'accordion', 'b4 _ _ _ g4 _ b4 _ | c5 _ _ _ _ _ b4 _ | a4 _ _ _ f#4 _ a4 _ | b4 _ _ _ _ _ . .', '', { gain: .31, room: .6, echo: .4, lowpass: 1500, wobble: .7, pan: .2 }),
      l('kalimba', 'drops from the ceiling', 'kalimba', '. e5 . b5 . . g5 . | . . e5 . . c6 . . | . a5 . e5 . . f#5 . | . . d#5 . a5 . . .', '', { gain: .29, room: .6, echo: .5, pan: .35 }),
      l('voix', 'a voice from the bottom', 'voice', 'e4 _ _ _ _ _ . . | g4 _ _ _ e4 _ . . | f#4 _ _ _ _ _ . . | d#4 _ _ _ f#4 _ _ _', '', { gain: .44, room: .6, echo: .4 }),
    ], { creux: ['grosse', 'caisse', 'basse'], chant: 'voix' }),

    ville('lisbonne', 'Tram Bell, Open Window', 'Indie', 100, .04, 9500, 'A guitar full of light and a melody with a little sadness in its pocket. There’s a word for that here, and it doesn’t translate.', de('O Problema de Expressão', 'Clã', 1997, '7723353654882782497'), [
      l('guitare', 'a guitar full of light', 'guitar', 'A F#m7 Bm7 E7', '0.12 .3.1 0.21 .3.2', { gain: .68, room: .24, pan: -.25 }),
      l('fado', 'a pear-shaped guitar, crying a little', 'bouzouki', 'e5 . c#5 e5 . a5 g#5 . | f#5 . . e5 c#5 . . . | d5 . b4 d5 . f#5 e5 . | d5 . b4 . g#4 . . .', '', { gain: .91, room: .4, echo: .22, pan: .25 }),
      l('basse', 'the bass goes downhill', 'bass', 'a1 . . a1 . e2 . . | f#1 . . f#1 . c#2 . . | b1 . . b1 . f#1 . . | e1 . . e1 . g#1 . .', '', { lowpass: 600, gain: .91 }),
      l('grosse', 'soft shoes on stone', 'thud', 'x... ..x. x.x. ....', '', { gain: .61 }),
      l('caisse', 'a snare played in the kitchen', 'snap', '.... x... .... x...', '', { gain: .59, room: .2, lowpass: 7500 }),
      l('hat', 'keys in a pocket', 'hat', 'x.x. x.x. x.x. x.xx', '', { gain: .19, pan: .2 }),
      l('voix', 'someone sings at the window', 'voice', 'c#5 _ _ _ b4 _ a4 _ | a4 _ _ _ _ _ . . | b4 _ _ _ d5 _ c#5 _ | b4 _ _ _ _ _ . .', '', { gain: .85, room: .35, echo: .2 }),
      l('cordes', 'the river, wide as a sea', 'strings', 'A F#m7 Bm7 E7', 'x___ ____ ____ ____', { lowpass: 1900, highpass: 260, gain: .10, room: .45 }),
    ], { creux: ['grosse', 'caisse', 'hat'], chant: 'voix' }),
  ];
})();
