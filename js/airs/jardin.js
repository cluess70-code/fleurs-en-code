// Les musiques du jardin : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('jardin', ({ l, air }) => [
  air('bouquet', 'Still Life with Drum Machine', 'Baroque beat', 108, 0.04, 9500, 'Harpsichord pop from the 1960s, when bands borrowed their chords from the 17th century. Eight bars of perfect manners, and a drummer who has none.', [
    l('harpsichord', 'the harpsichord sits up straight', 'harpsichord', 'Dm Gm C F Bb Em7b5 A7 Dm', '0121 2321 0121 2321', { gain: 0.34, room: 0.22, pan: -0.25 }),
    l('upright', 'a bass with a pick climbs every chord like a staircase', 'pickbass', 'd2 . f2 . a2 . f2 . | g2 . bb2 . d3 . bb2 . | c2 . e2 . g2 . e2 . | f2 . a2 . c3 . a2 . | bb1 . d2 . f2 . d2 . | e2 . g2 . bb2 . g2 . | a1 . c#2 . e2 . c#2 . | d2 . a1 . d2 . . .', '', { gain: 0.52 }),
    l('thud', 'a drummer with muddy boots', 'boxkick', 'x... ..x. x.x. ....', '', { gain: 0.39 }),
    l('snap', 'and no manners at all', 'piccolo', '.... x..x .... x...', '', { gain: 0.52, room: 0.15 }),
    l('recorder', 'a wooden recorder, very proud', 'recorder', 'a5 _ f5 a5 d6 _ a5 _ | bb5 _ g5 bb5 d6 _ . . | g5 _ e5 g5 c6 _ g5 _ | a5 _ _ _ . . . . | d6 _ bb5 d6 f6 _ d6 _ | e6 _ d6 bb5 g5 _ . . | c#6 _ a5 c#6 e6 _ c#6 _ | d6 _ _ _ _ _ . .', '', { gain: 0.49, room: 0.4, echo: 0.12, pan: 0.2 }),
    l('cello', 'the cello agrees with everyone', 'cello', 'd3 _ _ _ a3 _ _ _ | bb3 _ _ _ g3 _ _ _ | g3 _ _ _ e3 _ _ _ | a3 _ _ _ f3 _ _ _ | f3 _ _ _ bb3 _ _ _ | g3 _ _ _ bb3 _ _ _ | a3 _ _ _ g3 _ _ _ | f3 _ _ _ _ _ _ _', '', { gain: 0.42, room: 0.4 }),
    l('bells', 'a tambourine with a ribbon on it', 'tambourine', 'x.x. x.x. x.x. x.xx', '', { gain: 0.24, pan: 0.35, room: 0.2 }),
  ], { creux: ['upright', 'thud', 'snap', 'bells'], chant: 'recorder', reponse: { recorder: 'd6 _ _ a5 f5 _ a5 _ | d6 _ _ bb5 g5 _ bb5 _ | c6 _ _ g5 e5 _ g5 _ | c6 _ a5 _ f5 _ _ _ | f6 _ d6 _ bb5 _ d6 _ | d6 _ bb5 _ g5 _ e5 _ | e5 g5 a5 c#6 e6 _ c#6 _ | d6 _ _ _ _ _ . .' } }),

  air('lys', 'White Smoke', 'Ethereal wave', 88, 0, 8500, 'A guitar drowned in echo and a voice that uses no words on purpose. This branch of post-punk took off its boots in the 1980s and started to float.', [
    l('strat', 'a guitar that never touches the floor', 'chorusguitar', 'F#m Dmaj7 A E', '0.12 .2.1 3.2. 1.2.', { gain: 0.23, room: 0.55, echo: 0.5, wobble: 0.9, pan: -0.25 }),
    l('thud', 'a drum machine under a veil', 'kick606', 'x... ..x. .... ..x.', '', { gain: 0.39, room: 0.2 }),
    l('snap', 'one snare, one cathedral', 'gatedsnare', '.... x... .... x...', '', { gain: 0.40, room: 0.75 }),
    l('bass', 'a bass playing up where the light is', 'pickbass', 'f#2 . f#2 a2 . f#2 c#3 . | d2 . d2 f#2 . d2 a2 . | a1 . a1 c#2 . e2 a2 . | e2 . e2 g#2 . b2 g#2 .', '', { gain: 0.45, wobble: 0.7, room: 0.1 }),
    l('choir', 'syllables, no words', 'falsetto', 'c#5 _ _ _ a4 _ f#4 _ | f#4 _ _ a4 _ _ _ _ | e5 _ _ _ c#5 _ a4 _ | b4 _ _ _ _ _ g#4 _', '', { gain: 0.41, room: 0.7, echo: 0.35, wobble: 0.4 }),
    l('pad', 'the smoke around the petals', 'haze', 'F#m Dmaj7 A E', 'x___ ____ ____ ____', { gain: 0.36, highpass: 180, room: 0.6 }),
    l('strat2', 'a second guitar, seen through glass', 'ebow', '. . c#6 . . a5 . . | . . a5 . . f#5 . . | . . e6 . . c#6 . . | . . b5 . . g#5 . .', '', { gain: 0.33, room: 0.7, echo: 0.6, wobble: 0.8, pan: 0.35 }),
  ], { creux: ['thud', 'snap', 'bass'], chant: 'choir', reponse: { choir: 'f#5 _ _ e5 c#5 _ _ _ | d5 _ _ _ f#5 _ e5 _ | c#5 _ _ _ e5 _ a5 _ | g#5 _ _ _ e5 _ _ _' } }),

  air('rose', 'Forty-Six Petals', 'Quiet storm', 68, 0.12, 8000, 'Slow soul for late radio. In the 1970s, some stations played nothing else after dark: electric piano, a saxophone, and the lights down low.', [
    l('chord', 'an electric piano with the lights off', 'rhodes', 'Dbmaj9 C7 Fm9 Ebm9', 'x_.. ..x_ .x.. ....', { gain: 0.40, room: 0.25, wobble: 0.7 }),
    l('sub', 'a fretless bass that takes its time', 'fretless', 'db2 _ _ . . db2 _ . | c2 _ _ . . g1 c2 . | f1 _ _ . . c2 f1 . | eb1 _ _ . bb1 _ ab1 .', '', { gain: 0.39 }),
    l('thud', 'a heartbeat, a little shy', 'softkick', 'x... ...x .x.. ....', '', { gain: 0.40 }),
    l('snap', 'two fingers, barely snapping', 'fingersnap', '.... x... .... x...', '', { gain: 0.49, room: 0.45, late: 0.02, lowpass: 6500 }),
    l('hat', 'silk', 'cabasa', 'x.xx x.x. x.xx x.xx', '', { gain: 0.50, pan: 0.25 }),
    l('sax', 'the saxophone says it for you', 'sax', 'ab4 _ _ c5 _ _ eb5 _ | e5 _ _ _ _ _ c5 bb4 | c5 _ _ ab4 _ _ g4 _ | f4 _ _ gb4 _ bb4 _ .', '', { gain: 0.47, room: 0.5, echo: 0.25, pan: 0.1 }),
    l('celesta', 'the last lit window', 'fmbell', '. . . . . . ab5 c6 | . . . . . . . . | . . . . . . c6 g5 | . . . . . . . .', '', { gain: 0.39, room: 0.6, echo: 0.5, pan: 0.35 }),
  ], { creux: ['sub', 'thud', 'snap', 'hat'], chant: 'sax', reponse: { sax: 'f5 _ _ eb5 _ c5 _ ab4 | bb4 _ _ g4 _ _ _ . | ab4 _ c5 _ eb5 _ _ _ | db5 _ _ _ bb4 _ _ .' } }),

  air('tournesol', 'Four Hundred Twenty Seeds', 'Sunshine pop', 126, 0.06, 10000, 'California, 1967: stacked harmonies, a fuzzy organ and not one cloud. The chords change key halfway through, simply because it’s a nice day.', [
    l('guitar', 'a twelve-string guitar that woke up happy', 'jangle', 'G Bm7 C D7', 'x.xx .xx. x.xx .xxx', { gain: 0.24, room: 0.15, pan: -0.3 }),
    l('bass', 'the bass bounces on its toes', 'pickbass', 'g1 . g1 b1 . d2 . b1 | b1 . b1 d2 . f#2 . d2 | c2 . c2 e2 . g2 . e2 | d2 . d2 f#2 . a1 . c2', '', { gain: 0.42,  }),
    l('thud', 'flat shoes on a wooden stage', 'stomp', 'x... x.x. x... x...', '', { gain: 0.38 }),
    l('snap', 'the drummer smiles too', 'rocksnare', '.... x... .... x..x', '', { gain: 0.40, room: 0.15 }),
    l('bells', 'a tambourine, obviously', 'tambourine', 'x.x. X.x. x.x. X.x.', '', { gain: 0.27, pan: 0.3 }),
    l('choir', 'three friends around one microphone', 'ooh', 'b4 _ d5 _ g5 _ _ d5 | f#5 _ _ _ d5 _ _ _ | e5 _ g5 _ c5 _ _ e5 | d5 _ _ _ a4 _ _ _', '', { gain: 0.47, room: 0.3 }),
    l('organ', 'a little electric organ', 'farfisa', 'G Bm7 C D7', '..x. ..x. ..x. .xx.', { gain: 0.39, wobble: 0.5, pan: 0.25 }),
    l('trumpet', 'a trumpet leans out of the window', 'trumpet', '. . . . d5 _ g5 _ | . . . . . . . . | . . . . e5 g5 c6 _ | . . a5 _ f#5 _ _ .', '', { gain: 0.35, room: 0.35, pan: 0.15 }),
  ], { creux: ['bass', 'thud', 'snap', 'bells'], chant: 'choir', reponse: { choir: 'g5 _ _ f#5 g5 _ d5 _ | d5 _ _ _ f#5 _ _ _ | g5 _ _ e5 c5 _ e5 _ | f#5 _ a5 _ f#5 _ d5 _' } }),

  air('lotus', 'Water Garden, Floor 3', 'Kankyō ongaku', 60, 0, 8000, 'Japanese environmental music. In the 1980s it was written for shops, lobbies and apartments, to change the air in a room rather than to be listened to.', [
    l('glass', 'drops, in no particular hurry', 'glass', '. . e5 . . . b5 . | . d5 . . . a5 . . | . . g5 . . . . e5 | . . . b5 . f#5 . .', '', { gain: 0.88, room: 0.7, echo: 0.5, pan: -0.25 }),
    l('pad', 'the water, before anything happens', 'glasspad', 'Gmaj7 Gmaj7 Em9 Dadd9', 'x___ ____ ____ ____', { gain: 0.52, highpass: 140, room: 0.6 }),
    l('marimba', 'a few wooden bars under the bridge', 'marimba', 'g3 . d4 . . b3 . . | . . d4 . f#4 . . . | e3 . b3 . . g3 . . | d3 . a3 . . f#3 . .', '', { gain: 1.03, room: 0.5, echo: 0.3 }),
    l('sub', 'the bottom of the pond', 'fmbass', 'g1 _ _ _ _ _ . . | . . . . . . . . | e1 _ _ _ _ _ . . | d2 _ _ _ _ _ . .', '', { gain: 0.40 }),
    l('shakuhachi', 'a breath crosses the surface', 'shakuhachi', 'd5 _ _ _ _ _ b4 _ | a4 _ _ _ _ _ . . | b4 _ _ _ d5 _ e5 _ | d5 _ _ _ _ _ . .', '', { gain: 0.58, room: 0.7, echo: 0.3 }),
    l('wood', 'bamboo, tipping over when it’s full', 'wood', '.... .... ...x .... | .... .... .... ....', '', { gain: 1.39, room: 0.6, echo: 0.3, pan: 0.35 }),
    l('wind', 'air between the leaves', 'wind', 'd6 _ _ _ _ _ _ _ | b5 _ _ _ _ _ _ _', '', { gain: 0.35, room: 0.4 }),
  ], { creux: ['sub'], chant: 'shakuhachi', reponse: { shakuhachi: 'g5 _ _ _ f#5 _ d5 _ | e5 _ _ _ _ _ . . | b4 _ _ _ _ _ a4 _ | a4 _ _ _ _ _ . .' } }),

  air('orchidee', 'The Moth Orchid', 'Exotica', 104, 0.08, 8500, 'Imaginary jungles for 1950s living rooms: vibraphone, hand drums and birds played by the band. None of it is authentic, and that was the whole charm.', [
    l('mallet', 'a vibraphone on vacation', 'mallet', 'Cm6 Cm6 Abmaj7 G7', '0.2. 3..1 .2.. 4.3.', { gain: 0.35, room: 0.4, echo: 0.2, pan: -0.25, decay: 0.8 }),
    l('upright', 'the bass walks through the ferns', 'upright', 'c2 . . g1 . . c2 . | c2 . . g1 . . a1 . | ab1 . . eb2 . . ab1 . | g1 . . d2 . . g1 .', '', { gain: 1.36 }),
    l('conga', 'two hands on a drum skin', 'conga', 'x..x ..x. x..x .xX.', '', { gain: 0.33, pan: 0.3, room: 0.2 }),
    l('wood', 'a hollow log', 'wood', 'x... x..x ..x. x...', '', { gain: 0.7, pan: -0.4, room: 0.2 }),
    l('shaker', 'dry seeds', 'seeds', 'x.xx x.xx x.xx x.xx', '', { gain: 0.43 }),
    l('flute', 'a flute behind a waterfall', 'flute', 'g5 _ _ _ eb5 _ f5 _ | g5 _ a5 _ g5 _ _ _ | c6 _ _ _ g5 _ eb5 _ | d5 _ _ _ b4 _ _ .', '', { gain: 0.68, room: 0.55, echo: 0.25, pan: 0.15 }),
    l('whistle', 'a bird that is clearly a trombonist', 'whistle', '. . . . . . . . | . . . . . g6 c6 . | . . . . . . . . | . . . . g6 d6 . .', '', { gain: 0.27, room: 0.7, echo: 0.5, pan: 0.4 }),
    l('gong', 'a small gong, for the postcard', 'gong', 'c3 _ _ _ _ _ _ _ | . . . . . . . . | . . . . . . . . | . . . . . . . .', '', { gain: 0.71, room: 0.5 }),
  ], { creux: ['upright', 'conga', 'wood', 'shaker'], chant: 'flute', reponse: { flute: 'c5 _ eb5 _ g5 _ a5 _ | c6 _ _ _ a5 _ g5 _ | ab5 _ g5 _ eb5 _ c5 _ | b4 _ d5 _ f5 _ _ .' } }),

  air('coquelicot', 'Red Blur', 'Shoegaze', 98, 0, 8500, 'Guitars so loud and so blurred that they turn into a color. The musicians stared at their pedals all night, which is where the name comes from.', [
    l('strat', 'a wall of guitars, bending', 'fuzz', 'Eadd9 C#m7 Aadd9 B', 'x_x_ x_x_ x_x_ xxx_', { gain: 0.31, room: 0.5, wobble: 1, pan: -0.3 }),
    l('strat2', 'the same wall, from the other side', 'powerguitar', 'E5 C#5 A5 B5', 'x_xx x_xx x_xx x_xx', { gain: 0.21, room: 0.4, wobble: 0.8, pan: 0.3 }),
    l('thud', 'the drums push from behind', 'rockkick', 'x..x ..x. x.x. ..x.', '', { gain: 0.40 }),
    l('snap', 'a snare lost in the field', 'rocksnare', '.... x... .... x.xx', '', { gain: 0.59, room: 0.4 }),
    l('bass', 'the only thing standing still', 'fingerbass', 'e1 c#2 a1 b1', 'xxxx xxxx xxxx xxxx', { gain: 0.20,  }),
    l('voice', 'someone sings, under all of it', 'breath', 'g#4 _ _ _ b4 _ _ _ | g#4 _ _ e4 _ _ _ . | c#5 _ _ _ b4 _ a4 _ | b4 _ _ f#4 _ _ _ .', '', { gain: 0.36, room: 0.6, echo: 0.35, wobble: 0.7 }),
    l('ride', 'sun on the wheat', 'ride', 'x.x. x.x. x.x. x.x.', '', { gain: 0.077, pan: 0.25, room: 0.2 }),
    l('bell', 'one petal falls', 'bell', '. . . . b5 . . . | . . . . . . . . | . . . . e6 . . . | . . . . d#6 . . .', '', { gain: 0.27, room: 0.7, echo: 0.5 }),
  ], { creux: ['thud', 'snap', 'bass', 'ride'], chant: 'voice', reponse: { voice: 'b4 _ _ _ e5 _ _ _ | e5 _ _ c#5 _ _ g#4 _ | a4 _ _ _ c#5 _ e5 _ | d#5 _ _ b4 _ _ _ .' } }),

  air('dahlia', 'Melted Record', 'Cumbia rebajada', 72, 0.06, 6500, 'In Monterrey, Mexico, people fell in love with cumbia records played too slowly. The story goes that a sound system overheated one night, and nobody wanted it fixed.', [
    l('accordion', 'an accordion, melting', 'accordion', 'Am Am E7 Am', '..x_ ..x_ ..x_ ..x_', { gain: 0.23, lowpass: 1800, wobble: 0.9, room: 0.25, pan: -0.25 }),
    l('sub', 'the bass, heavy as a truck', 'tapebass', 'a1 _ _ . e1 . a1 . | a1 _ _ . c2 . e2 . | e1 _ _ . b1 . e1 . | a1 _ _ . e1 . a1 .', '', { gain: 0.38 }),
    l('shaker', 'the scraper that never stops', 'guiro', 'x.xx x.xx x.xx x.xx', '', { gain: 0.45, pan: 0.3,  }),
    l('thud', 'dust on the dance floor', 'tapekick', 'x... x... x... x...', '', { gain: 0.42 }),
    l('agogo', 'a cowbell, dizzy', 'agogo', 'x... x.x. x... x.x.', '', { gain: 0.52, pan: -0.35, tune: 0.8 }),
    l('accordion2', 'the tune, at half speed', 'accordion', 'e5 _ d5 c5 _ b4 a4 _ | c5 _ e5 _ a5 _ _ . | g#5 _ _ f5 _ e5 d5 _ | c5 b4 a4 _ _ _ . .', '', { gain: 0.4, room: 0.35, echo: 0.3, wobble: 0.8, pan: 0.1 }),
    l('conga', 'hands moving through honey', 'conga', '..x. .xx. ..x. .xX.', '', { gain: 0.23, room: 0.2 }),
    l('crackle', 'the dust on the record', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.28 }),
  ], { creux: ['sub', 'shaker', 'thud', 'agogo', 'conga'], chant: 'accordion2', reponse: { accordion2: 'a5 _ g5 e5 _ g5 a5 _ | e5 _ _ c5 _ d5 e5 _ | d5 _ b4 _ g#4 _ b4 _ | a4 _ _ _ e4 _ a4 _' } }),

  air('pissenlit', 'One Breath', 'Folktronica', 104, 0.04, 9500, 'An acoustic guitar cut into small pieces by a computer, then put back together with a few left over. Half garden, half laptop.', [
    l('guitar', 'a guitar, picked and then sliced', 'steelstring', 'Cadd9 Am7 Fmaj7 G', '0.21 .320 1.2. 3..1', { gain: 0.21, room: 0.2, pan: -0.2 }),
    l('musicbox', 'loose seeds', 'musicbox', '. e6 . . g5 . . c6 | . . c6 . . e6 . . | . a5 . . c6 . . e6 | . . d6 . . b5 . g5', '', { gain: 0.44, room: 0.5, echo: 0.45, pan: 0.3 }),
    l('thud', 'a very small drum', 'boxkick', 'x... ..x. ...x ..x.', '', { gain: 0.42 }),
    l('rim', 'scissors, twigs, a zipper', 'tick', '..x. x..x .xx. x.xX', '', { gain: 0.38, pan: 0.3, echo: 0.2 }),
    l('bass', 'a soft, round note', 'organbass', 'c2 a1 f1 g1', 'x__. ..x_ .x_. ..x_', { gain: 0.34,  }),
    l('voice', 'a breath, sampled', 'chops', '. . g4 _ e4 _ . . | . . c5 _ a4 _ . . | . . a4 _ c5 _ e5 _ | d5 _ _ _ b4 _ . .', '', { gain: 0.42, room: 0.4, echo: 0.4, wobble: 0.4 }),
    l('cello', 'the ground, saying goodbye', 'bowedbass', 'c3 _ _ _ g3 _ _ _ | a3 _ _ _ e3 _ _ _ | f3 _ _ _ a3 _ _ _ | g3 _ _ _ d3 _ _ _', '', { gain: 0.16, room: 0.4 }),
    l('hat', 'static, in tune', 'chiphat', 'x.xx .x.x x.x. xxxx', '', { gain: 0.50, pan: -0.3 }),
  ], { creux: ['thud', 'rim', 'bass', 'hat'], chant: 'voice', reponse: { voice: 'e5 _ _ _ d5 _ c5 _ | . . e5 _ _ _ c5 _ | a4 _ _ c5 _ _ _ . | b4 _ d5 _ g5 _ _ _' } }),

  air('tulipe', 'Windmill Circuit', 'Minimal wave', 124, 0, 8000, 'Home recordings from the Low Countries around 1981: one cheap synthesizer, one drum box, a bedroom. It ticks like a small, polite machine.', [
    l('bass', 'a sequence, round like a mill', 'squarebass', 'd2 d3 d2 a2 d2 d3 f2 a2 | bb1 bb2 bb1 f2 bb1 bb2 d2 f2 | g1 g2 g1 d2 g1 g2 bb1 d2 | a1 a2 a1 e2 a1 a2 c#2 e2', '', { gain: 0.41,  }),
    l('kick', 'a drum box from a catalog', 'kick606', 'x... x... x... x...', '', { gain: 0.43,  }),
    l('snare', 'tsk', 'snare606', '.... x... .... x...', '', { gain: 0.35, lowpass: 5200 }),
    l('hat', 'a clock that likes to dance', 'hat606', 'x.x. x.xx x.x. x.x.', '', { gain: 0.38, pan: 0.25 }),
    l('chip', 'one finger, one melody', 'chip', 'a4 _ d5 _ _ _ f5 e5 | d5 _ _ _ bb4 _ _ _ | bb4 _ d5 _ _ _ g5 f5 | e5 _ _ _ c#5 _ _ _', '', { gain: 0.57, lowpass: 3000, echo: 0.25, room: 0.2 }),
    l('strings', 'a string machine with a cold', 'stringmachine', 'Dm Bbmaj7 Gm7 A7', 'x___ ____ ____ ____', { gain: 0.31, highpass: 250, wobble: 0.8, room: 0.3 }),
    l('pluck', 'the gears', 'pluck', 'd5 . . a4 . . f4 . | d5 . . bb4 . . f4 . | d5 . . bb4 . . g4 . | c#5 . . a4 . . e4 .', '', { gain: 0.64, lowpass: 1600, decay: 0.14, echo: 0.35, pan: -0.35 }),
    l('rim', 'a wooden shoe', 'wood', '...x .... ...x ..x.', '', { gain: 0.57, pan: 0.4 }),
  ], { creux: ['kick', 'snare', 'hat'], chant: 'chip', reponse: { chip: 'f5 _ e5 d5 _ a4 _ _ | f5 _ _ _ d5 _ bb4 _ | g5 _ f5 d5 _ bb4 _ _ | a4 _ c#5 _ e5 _ g5 _' } }),

  air('papillon', 'Scales Like Roof Tiles', 'Glitch pop', 96, 0, 10000, 'Errors on purpose: clicks, skips and stutters lined up until they form a song. The mistakes are the percussion.', [
    l('musicbox', 'a toy piano, opening and closing its wings', 'toypiano', 'e5 b5 . g5 . e6 b5 . | d5 a5 . f#5 . d6 a5 . | c5 g5 . e5 . c6 g5 . | b4 f#5 . d5 . b5 f#5 .', '', { gain: 0.25, room: 0.4, echo: 0.35, pan: -0.2 }),
    l('hat', 'a skipping disc', 'chiphat', 'xx.xxx.x x..x..xx x.xxxx.x ..xx.xxx', '', { gain: 0.45, pan: 0.35 }),
    l('thud', 'two soft knocks', 'heartbeat', 'x... .... ..x. ....', '', { gain: 0.46 }),
    l('rim', 'a click where a snare should be', 'noisesnare', '.... x.x. .... x..x', '', { gain: 0.35, room: 0.15, pan: -0.25 }),
    l('sub', 'warm air under the wings', 'rubberbass', 'e1 _ _ . . e2 . . | d2 _ _ . . a1 . . | c2 _ _ . . g1 . . | b1 _ _ . . f#1 . .', '', { gain: 0.42 }),
    l('voice', 'a voice, folded in two', 'vocoder', 'b4 . b4 b4 _ _ g4 _ | a4 . a4 _ f#4 _ _ . | g4 . g4 g4 _ _ e5 _ | d5 _ b4 _ _ _ . .', '', { gain: 0.50, room: 0.3, echo: 0.4, wobble: 0.5 }),
    l('pad', 'moonlight, slightly out of focus', 'warmpad', 'Em9 D Cmaj7 Bm7', 'x___ ____ ____ ____', { gain: 0.30, highpass: 200, room: 0.5, wobble: 0.5 }),
    l('glass', 'dust from a wing', 'glass', '. . . . e6 . . . | . . . . . . f#6 . | . . g6 . . . . . | . . . . . d6 . .', '', { gain: 0.36, room: 0.6, echo: 0.5, pan: 0.3 }),
  ], { creux: ['hat', 'thud', 'rim', 'sub'], chant: 'voice', reponse: { voice: 'e5 _ . e5 . e5 d5 _ | d5 _ . a4 _ _ _ . | c5 _ . c5 . c5 b4 _ | b4 _ f#5 _ d5 _ _ _' } }),
]);
