// Les musiques des tableaux : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('tableaux', ({ l, air }) => [
  air('nuit-etoilee', 'Eleven Stars and a Moon', 'Neo-psychedelia', 100, 0.04, 8000, 'Guitars played backward and forward at once, an organ that breathes, drums that swim. Every sound here moves in spirals, because the sky was doing it first.', [
    l('organ', 'the sky begins to turn', 'gospelorgan', 'Dmaj7 Bm7 G A', 'x_x_ x_x_ x_x_ x_x_', { gain: 0.38, wobble: 1, room: 0.3, pan: -0.2 }),
    l('thud', 'drums, swimming', 'breakkick', 'x..x ..x. x... ..x.', '', { gain: 0.46 }),
    l('snap', 'the village, asleep', 'tapesnare', '.... x..x .... x.x.', '', { gain: 0.41, room: 0.3 }),
    l('bass', 'a bass that wanders off', 'fretless', 'd2 . f#2 . a2 . f#2 . | b1 . d2 . f#2 . a2 . | g1 . b1 . d2 . e2 . | a1 . c#2 . e2 . g2 .', '', { gain: 0.45,  }),
    l('strat', 'a guitar in curls', 'wah', 'a5 f#5 . d5 . f#5 a5 . | b5 a5 . f#5 . d5 f#5 . | d6 b5 . g5 . b5 d6 . | c#6 a5 . e5 . a5 c#6 .', '', { gain: 0.36, room: 0.45, echo: 0.45, wobble: 1, pan: 0.3 }),
    l('voice', 'a voice, brushed on thickly', 'falsetto', 'f#4 _ a4 _ d5 _ _ c#5 | b4 _ _ _ _ _ f#4 _ | g4 _ b4 _ d5 _ _ e5 | e5 _ c#5 _ a4 _ _ .', '', { gain: 0.38, room: 0.45, echo: 0.35, wobble: 0.8 }),
    l('bells', 'the smallest stars', 'tambourine', 'x.x. x.x. x.x. x.x.', '', { gain: 0.33, pan: 0.35 }),
    l('strat2', 'the cypress', 'fuzz', 'D Bm G A', 'x___ ____ ____ ____', { gain: 0.38, room: 0.5, wobble: 0.9, pan: -0.3 }),
  ], { creux: ['thud', 'snap', 'bass', 'bells'], chant: 'voice', reponse: { voice: 'f#5 _ _ e5 d5 _ a4 _ | d5 _ _ b4 _ _ _ _ | b4 _ d5 _ g5 _ f#5 _ | e5 _ _ _ _ _ c#5 _' } }),

  air('grande-vague', 'Three Boats', 'Doom metal', 60, 0, 6500, 'The slowest heavy music there is. Each chord rises, hangs above your head for longer than is reasonable, and then falls.', [
    l('strat', 'the wave rises', 'powerguitar', 'E5 E5 F5 D5', 'x___ ____ x___ x___', { gain: 0.40, room: 0.35, pan: -0.25 }),
    l('strat2', 'and it has two sides', 'fuzz', 'E5 E5 F5 D5', 'x___ ____ x___ x___', { gain: 0.57, room: 0.3, pan: 0.3 }),
    l('bass', 'the weight of the water', 'fuzzbass', 'e1 _ _ _ e1 _ e1 _ | e1 _ _ _ g1 _ e1 _ | f1 _ _ _ f1 _ f1 _ | d1 _ _ _ d1 _ d1 _', '', { gain: 0.40,  }),
    l('thud', 'the hulls', 'rockkick', 'x... .... x..x ....', '', { gain: 0.56, room: 0.2 }),
    l('snap', 'the crash', 'gatedsnare', '.... x... .... x...', '', { gain: 0.46, room: 0.45 }),
    l('ride', 'spray, claws of it', 'sizzlehat', 'x... x... x... x...', '', { gain: 0.42, room: 0.3, pan: 0.2 }),
    l('shamisen', 'the rowers', 'shamisen', 'b4 . e5 f5 . e5 b4 . | c5 . b4 . e4 . . . | c5 . e5 f5 . a5 f5 . | e5 . d5 . a4 . . .', '', { gain: 0.98, room: 0.35, echo: 0.2 }),
    l('taiko', 'the mountain, tiny and calm', 'taiko', 'x... .... .... .... | x... .... ..o. ..o.', '', { gain: 0.67, room: 0.45 }),
  ], { creux: ['bass', 'thud', 'snap', 'ride', 'taiko'], chant: 'shamisen', reponse: { shamisen: 'e5 e5 f5 . a5 . b5 . | a5 . f5 e5 . c5 b4 . | f5 f5 e5 . c5 . a4 . | a4 . d5 . f5 e5 d5 .' } }),

  air('joconde', 'Smile, in D Dorian', 'Bardcore', 102, 0, 8500, 'A joke that became a genre in 2020: modern songs dressed up as medieval ones. This tune is original, but it does have the drum pattern of something you’d hear on the radio.', [
    l('lute', 'a lute, sitting very still', 'lute', 'Dm C F G', '0.21 .210 0.21 .213', { gain: 0.47, room: 0.25, pan: -0.2 }),
    l('thud', 'the radio, five hundred years early', 'kick808', 'x... ..x. x... ....', '', { gain: 0.44 }),
    l('clap', 'the court claps on two and four', 'palmas', '.... x... .... x...', '', { gain: 0.49, room: 0.3 }),
    l('frame', 'a hand drum, for appearances', 'frame', 'x.o. x.oo x.o. x.oo', '', { gain: 0.29, room: 0.2, pan: 0.25 }),
    l('cello', 'a bass with a ruff', 'cello', 'd2 _ . d2 . a2 _ . | c2 _ . c2 . g2 _ . | f2 _ . f2 . c2 _ . | g2 _ . g2 . d2 _ .', '', { gain: 0.86, room: 0.2 }),
    l('recorder', 'the smile', 'recorder', 'a5 _ d5 e5 f5 _ e5 _ | g5 _ e5 _ c5 _ _ _ | a5 _ f5 g5 a5 _ c6 _ | b5 _ g5 _ d5 _ _ .', '', { gain: 0.59, room: 0.4, echo: 0.1, pan: 0.15 }),
    l('harp', 'the landscape behind her', 'harp', 'Dm C F G', '..0. 1.2. ..3. 2.1.', { gain: 0.47, room: 0.4, pan: 0.35 }),
    l('violin', 'the eyebrows, missing', 'violin', '. . . . . . . . | . . . . e5 _ g5 _ | . . . . . . . . | . . . . d5 _ b4 _', '', { gain: 0.31, room: 0.4, pan: -0.3 }),
  ], { creux: ['thud', 'clap', 'frame', 'cello'], chant: 'recorder', reponse: { recorder: 'd6 _ c6 a5 _ f5 a5 _ | c6 _ g5 _ e5 _ g5 _ | a5 g5 f5 _ c5 _ f5 _ | g5 _ a5 _ b5 _ _ _' } }),

  air('cri', 'Blood-Red Sky, Oslo', 'Industrial', 112, 0, 7000, 'Music made with the sounds of a factory, by people who had mixed feelings about factories. The painter wrote that he felt a scream pass through nature. Here it goes through a machine.', [
    l('kick', 'a press', 'hardkick', 'x..x x... x..x x...', '', { gain: 0.37 }),
    l('snare', 'sheet metal', 'trashsnare', '.... x... .... x..x', '', { gain: 0.42, room: 0.3 }),
    l('wood', 'a pipe, hit again and again', 'wood', 'x.x. .x.x x.x. .xxx', '', { gain: 0.44, room: 0.4, pan: 0.3, echo: 0.2 }),
    l('reese', 'the red sky', 'reese', 'e1 e1 f1 e1', 'x.xx x.xx x.xx xxxx', { gain: 0.58, drive: 0.7, lowpass: 800 }),
    l('strat', 'the railing', 'powerguitar', 'E5 E5 F5 Bb5', 'x... .... x... ....', { gain: 0.53, room: 0.4, pan: -0.25 }),
    l('strings', 'the fjord, warping', 'strings', 'e5 _ _ _ f5 _ _ _ | e5 _ _ _ _ _ _ _ | f5 _ _ _ gb5 _ _ _ | f5 _ _ _ e5 _ _ _', '', { gain: 0.19, lowpass: 1700, wobble: 1, room: 0.5 }),
    l('whistle', 'the scream', 'theremin', '. . . . . . . . | e5 _ _ _ b5 _ _ _ | . . . . . . . . | bb5 _ _ _ e5 _ _ _', '', { gain: 0.20, room: 0.6, echo: 0.45, drive: 0.35, wobble: 0.8 }),
    l('wind', 'two friends, walking on', 'wind', 'e5 _ _ _ _ _ _ _ | f5 _ _ _ _ _ _ _', '', { gain: 0.48, room: 0.4 }),
  ], { creux: ['kick', 'snare', 'wood', 'reese'], chant: 'whistle', reponse: { whistle: 'b5 _ _ _ _ _ _ _ | c6 _ _ _ b5 _ _ _ | c6 _ _ _ _ _ _ _ | bb5 _ _ _ f5 _ e5 _' } }),

  air('perle', 'Turned Toward You', 'Felt piano', 72, 0.03, 6000, 'Modern classical music for one piano, with a strip of felt laid between the hammers and the strings. You hear the wood, the pedal, and somebody in the room.', [
    l('piano', 'a piano with felt on the strings', 'feltpiano', 'Fmaj7 Am7 Dm9 Bbmaj7', '0.21 3.21 0.21 3.2.', { gain: 0.43, room: 0.35, pan: -0.1 }),
    l('crackle', 'the room', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.21 }),
    l('cello', 'a blue turban', 'cello', 'f3 _ _ _ _ _ c3 _ | e3 _ _ _ _ _ a2 _ | f3 _ _ _ _ _ d3 _ | d3 _ _ _ _ _ bb2 _', '', { gain: 0.60, room: 0.45 }),
    l('piano2', 'she turns her head', 'feltpiano', '. . c5 . . a5 . g5 | . . e5 . . . c5 . | . . a4 . . f5 . e5 | . . d5 . . . . .', '', { gain: 0.97, room: 0.5, echo: 0.2, pan: 0.15 }),
    l('sub', 'the dark behind her', 'bowedbass', 'f1 _ _ _ . . . . | a1 _ _ _ . . . . | d2 _ _ _ . . . . | bb1 _ _ _ . . . .', '', { gain: 0.55 }),
    l('violin', 'light on her cheek', 'violin', 'a4 _ _ _ _ _ _ _ | g4 _ _ _ _ _ _ _ | f4 _ _ _ a4 _ _ _ | f4 _ _ _ _ _ _ _', '', { gain: 0.35, room: 0.55, pan: 0.25, lowpass: 2400 }),
    l('glass', 'the pearl', 'glass', '. . . . . . . . | . . . . . . . e6 | . . . . . . . . | . . . . . f6 . .', '', { gain: 0.58, room: 0.7, echo: 0.4, pan: 0.3 }),
  ], { creux: ['sub'], chant: 'piano2', reponse: { piano2: 'a5 . g5 . e5 . c5 . | g5 . e5 . c5 . . . | f5 . e5 . a4 . c5 . | d5 . f5 . a5 . . .' } }),

  air('baiser', 'Gold Leaf', 'Viennese downtempo', 90, 0.14, 6500, 'In the 1990s, Vienna’s producers slowed everything down and let the smoke in. Jazz crumbs, a deep sofa of a bass, and drums that lean on your shoulder.', [
    l('chord', 'a sofa, gold thread', 'rhodes', 'Gm9 Ebmaj9 Cm9 D7', 'x_.. .x_. ..x_ ....', { gain: 0.44, wobble: 0.7, room: 0.3 }),
    l('sub', 'an even deeper sofa', 'dubbass', 'g1 _ . g1 . . d2 . | eb1 _ . eb1 . . bb1 . | c2 _ . c2 . . g1 . | d2 _ . d2 . a1 f#1 .', '', { gain: 0.42 }),
    l('thud', 'two heartbeats', 'breakkick', 'x..x .... ..x. .x..', '', { gain: 0.47 }),
    l('snap', 'a snare against your shoulder', 'jazzsnare', '.... x... .... x...', '', { gain: 0.40, late: 0.015, room: 0.25, lowpass: 6000 }),
    l('hat', 'flowers underfoot', 'seeds', 'x.xx x.x. x.xx .xx.', '', { gain: 0.42, pan: 0.25 }),
    l('mallet', 'gold leaf, one square at a time', 'mallet', 'd5 . . bb4 . a4 . . | g4 . . bb4 . d5 . . | eb5 . . d5 . c5 . . | a4 . . c5 . . f#4 .', '', { gain: 0.36, decay: 0.9, room: 0.45, echo: 0.4, wobble: 0.4, pan: -0.2 }),
    l('violin', 'a waltz, remembered', 'violin', '. . . . . . . . | . . . . bb4 _ d5 _ | g5 _ _ _ eb5 _ _ _ | d5 _ _ _ _ _ . .', '', { gain: 0.21, room: 0.5, echo: 0.3, pan: 0.2 }),
    l('crackle', 'the dust on the record', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.24 }),
  ], { creux: ['sub', 'thud', 'snap', 'hat'], chant: 'mallet', reponse: { mallet: 'g5 . f5 . d5 . . bb4 | . . d5 . f5 . . . | g5 . eb5 . c5 . . d5 | . . a4 . f#5 . . .' } }),

  air('stanczyk', 'The Only One Not Dancing', 'Polish jazz', 96, 0.14, 7500, 'Modern jazz grew up in Warsaw in the 1950s and 60s with a sadness of its own. The ball goes on in the next room, and the jester already knows how it ends.', [
    l('piano', 'the ball, through a closed door', 'piano', 'Bbm9 Ebm9 F7b9 Bbm6', '..x. .x.. ..x. ....', { gain: 0.38, room: 0.35, pan: 0.2 }),
    l('upright', 'a man sitting down', 'upright', 'bb1 . . f2 . db2 . . | eb2 . . bb1 . gb1 . . | f1 . . c2 . a1 . . | bb1 . . f1 . g1 a1 .', '', { gain: 1.44 }),
    l('brush', 'dresses, turning next door', 'brush', 'x.o. x.xo x.o. x.xo', '', { gain: 0.22, room: 0.25, pan: -0.2 }),
    l('ride', 'glasses', 'jazzhat', 'x... x.x. x... x.x.', '', { gain: 0.36, room: 0.25, pan: 0.3 }),
    l('trumpet', 'what he can’t say', 'trumpet', 'f5 _ _ _ db5 _ c5 _ | bb4 _ _ gb4 _ _ _ . | a4 _ _ c5 _ eb5 gb5 _ | f5 _ db5 _ bb4 _ _ .', '', { gain: 0.61, room: 0.45, echo: 0.15, lowpass: 2400 }),
    l('clarinet', 'the bells on his hat, silent', 'clarinet', '. . . . . . . . | . . . . . . bb4 _ | gb4 _ _ _ f4 _ _ _ | . . . . . . . .', '', { gain: 0.39, room: 0.4, pan: -0.25 }),
    l('thud', 'a comet, outside the window', 'jazzkick', 'x... .... ...x ....', '', { gain: 0.36, room: 0.2 }),
  ], { creux: ['upright', 'brush', 'ride', 'thud'], chant: 'trumpet', reponse: { trumpet: 'db5 _ _ f5 _ _ ab5 _ | gb5 _ _ _ f5 eb5 _ _ | gb5 _ eb5 _ c5 _ a4 _ | bb4 _ _ _ _ _ . .' } }),

  air('voyageur', 'Above the Sea of Fog', 'Gothic rock', 118, 0, 8000, 'Britain, the early 1980s: a flanged guitar, a tribal drummer and a coat worn in all weather. It owes its mood to painters like this one, who died 140 years before the first chord.', [
    l('bass', 'a bass with its back to you', 'pickbass', 'e2 . e2 g2 . e2 b1 . | c2 . c2 e2 . g2 e2 . | d2 . d2 f#2 . d2 a1 . | b1 . b1 d2 . f#2 d2 .', '', { gain: 0.36, wobble: 0.9 }),
    l('tom', 'drums on the rocks', 'tom', 'x.x. x..x x.x. x.xx', '', { gain: 0.20, room: 0.25 }),
    l('snap', 'a gust', 'gatedsnare', '.... x... .... x...', '', { gain: 0.34, room: 0.45 }),
    l('strat', 'a guitar made of fog', 'chorusguitar', 'Em C D Bm', '0.12 0.12 0.12 0.12', { gain: 0.20, room: 0.45, echo: 0.35, wobble: 1, pan: -0.3 }),
    l('thud', 'boots', 'rockkick', 'x... ..x. x... ....', '', { gain: 0.42 }),
    l('voice', 'a low voice, facing the void', 'hum', 'e4 _ _ _ g4 _ b4 _ | g4 _ _ _ e4 _ _ _ | f#4 _ _ _ a4 _ d5 _ | b4 _ _ _ _ _ . .', '', { gain: 0.58, room: 0.5, echo: 0.2 }),
    l('strings', 'the mountains, one behind the other', 'strings', 'Em C D Bm', 'x___ ____ ____ ____', { gain: 0.11, lowpass: 1700, highpass: 200, room: 0.5 }),
    l('strat2', 'a second guitar, on the far summit', 'jangle', '. . b5 . . g5 . . | . . e6 . . c6 . . | . . a5 . . f#5 . . | . . d6 . . b5 . .', '', { gain: 1.16, room: 0.6, echo: 0.55, wobble: 0.9, pan: 0.35 }),
  ], { creux: ['bass', 'tom', 'snap', 'thud'], chant: 'voice', reponse: { voice: 'b4 _ _ _ e5 _ _ _ | e5 _ _ d5 c5 _ g4 _ | a4 _ _ _ d5 _ f#5 _ | d5 _ _ _ b4 _ _ _' } }),

  air('soleil-levant', 'Orange, Reflected', 'Chillwave', 86, 0.06, 5500, 'Summer 2009: pop songs recorded at home, blurred until they felt like a faded photograph. The painter did the same with a harbor in 1872, and critics complained about that too.', [
    l('pad', 'the harbor, out of focus', 'haze', 'Amaj9 F#m9 Dmaj7 E', 'x_.x __x_ .x__ x___', { gain: 0.42, highpass: 150, wobble: 1, room: 0.4, duck: 0.6 }),
    l('kick', 'a slow engine', 'tapekick', 'x... x... x... x...', '', { gain: 0.56,  }),
    l('snap', 'a clap through gauze', 'clap', '.... x... .... x...', '', { gain: 0.35, room: 0.4, lowpass: 4500 }),
    l('sub', 'green water', 'junobass', 'a1 _ . a1 . . e2 . | f#1 _ . f#1 . . c#2 . | d2 _ . d2 . . a1 . | e1 _ . e1 . . b1 .', '', { gain: 0.42 }),
    l('arp', 'one orange disc, many reflections', 'polysynth', 'Amaj9 F#m9 Dmaj7 E', '0.2. 3.1. 2.4. 3.1.', { gain: 0.45, wobble: 0.8, echo: 0.4, pan: 0.3 }),
    l('voice', 'a singer behind the mist', 'breath', 'c#5 _ _ b4 _ _ a4 _ | a4 _ _ _ _ _ . . | f#4 _ _ a4 _ _ c#5 _ | b4 _ _ _ g#4 _ . .', '', { gain: 0.38, room: 0.55, echo: 0.4, wobble: 1,  }),
    l('hat', 'small waves', 'dusthat', '..x. ..x. ..x. ..xx', '', { gain: 0.53, pan: -0.2, wobble: 0.4 }),
    l('strat', 'two rowers', 'jazzguitar', '. . . . e5 . c#5 . | . . . . . . . . | . . . . f#5 . d5 . | . . . . . . . .', '', { gain: 0.43, room: 0.5, echo: 0.5, wobble: 0.8, pan: -0.35 }),
  ], { creux: ['kick', 'snap', 'sub', 'hat'], chant: 'voice', reponse: { voice: 'e5 _ _ c#5 _ _ b4 _ | c#5 _ _ a4 _ _ _ _ | d5 _ _ _ f#5 _ a5 _ | g#5 _ _ _ e5 _ _ .' } }),
]);
