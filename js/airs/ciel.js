// Les musiques du ciel : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('ciel', ({ l, air }) => [
  air('systeme', 'Launched in 1977', 'Kosmische Musik', 116, 0, 9000, 'Berlin in the 1970s: a sequencer runs like clockwork while synthesizers drift over it. The probe in the picture left the same decade, and it’s still going.', [
    l('pluck', 'eight notes in orbit', 'pluck', 'a2 e3 a3 c4 e3 a3 g3 e3 | a2 e3 a3 c4 e3 a3 g3 e3 | f2 c3 f3 a3 c3 f3 e3 c3 | g2 d3 g3 b3 d3 g3 f3 d3', '', { gain: 0.47, lowpass: 700, decay: 0.22, echo: 0.35, pan: -0.2 }),
    l('pluck2', 'a second orbit, faster', 'pluck', 'a4 . e4 . c5 . . e4 a4 . . g4 . e4 . .', '', { gain: 0.43, lowpass: 1500, decay: 0.16, echo: 0.45, pan: 0.35 }),
    l('pad', 'the Sun', 'pad', 'Am9 Am9 Fmaj7 G', 'x___ ____ ____ ____', { gain: 0.13, lowpass: 800, highpass: 110, room: 0.5, wobble: 0.5 }),
    l('sub', 'gravity', 'sub', 'a1 _ _ _ _ _ _ _ | a1 _ _ _ _ _ _ _ | f1 _ _ _ _ _ _ _ | g1 _ _ _ _ _ _ _', '', { gain: 0.52 }),
    l('lead', 'the little probe, still talking', 'lead', 'e5 _ _ _ _ _ c5 _ | d5 _ _ _ e5 _ _ _ | a5 _ _ _ _ _ g5 _ | d5 _ _ _ _ _ . .', '', { gain: 0.48, lowpass: 1500, room: 0.5, echo: 0.4, wobble: 0.5 }),
    l('choir', 'the large planets', 'choir', 'c5 _ _ _ _ _ _ _ | a4 _ _ _ _ _ _ _ | a4 _ _ _ _ _ _ _ | b4 _ _ _ _ _ _ _', '', { gain: 0.28, room: 0.6, pan: 0.15 }),
    l('hat', 'asteroids', 'hat', 'x.x. x.x. x.x. x.x.', '', { gain: 0.14, pan: 0.3, echo: 0.2 }),
    l('wind', 'solar wind', 'wind', 'a5 _ _ _ _ _ _ _ | g5 _ _ _ _ _ _ _', '', { gain: 0.33, room: 0.3, pan: -0.3 }),
  ], { creux: ['sub', 'hat'], chant: 'lead', reponse: { lead: 'c6 _ _ _ b5 _ a5 _ | g5 _ _ _ e5 _ _ _ | f5 _ _ _ a5 _ c6 _ | b5 _ _ _ g5 _ _ _' } }),

  air('montgolfieres', 'Aerial View, Take 2', 'Library music', 114, 0.08, 9500, 'Music written for no film in particular, then stored on shelves until a documentary needed it. This one is filed under: progress, countryside, optimism.', [
    l('celesta', 'a cheerful measuring instrument', 'celesta', 'c5 . e5 . g5 . e5 . | d5 . f5 . a5 . f5 . | b4 . d5 . g5 . d5 . | c5 . e5 . a5 . g5 .', '', { gain: 0.26, room: 0.25, pan: -0.25 }),
    l('bass', 'a bass with a plan', 'bass', 'c2 . c2 e2 . g2 . e2 | d2 . d2 f2 . a2 . f2 | g1 . g1 b1 . d2 . b1 | c2 . c2 g1 . e1 . g1', '', { gain: 0.72, lowpass: 800 }),
    l('thud', 'ropes let go', 'thud', 'x... ..x. x... ..x.', '', { gain: 0.62 }),
    l('snap', 'sandbags too', 'snap', '.... x... .... x..x', '', { gain: 0.51, room: 0.15 }),
    l('shaker', 'wicker', 'shaker', 'x.xx x.xx x.xx x.xx', '', { gain: 0.07, pan: 0.3 }),
    l('flute', 'going up', 'flute', 'g5 _ _ e5 g5 _ c6 _ | a5 _ _ f5 _ _ _ . | b5 _ _ g5 b5 _ d6 _ | c6 _ _ _ g5 _ _ .', '', { gain: 0.56, room: 0.35, echo: 0.1 }),
    l('harpsichord', 'the engineer’s notes', 'harpsichord', 'C Dm7 G7 C', '..x. .x.. ..x. x...', { gain: 0.21, room: 0.2, pan: 0.35 }),
    l('strings', 'and suddenly, the mountains', 'strings', 'C Dm7 G7 C', 'x___ ____ ____ ____', { gain: 0.1, lowpass: 2400, highpass: 260, room: 0.4 }),
  ], { creux: ['bass', 'thud', 'snap', 'shaker'], chant: 'flute', reponse: { flute: 'e6 _ d6 _ c6 _ g5 _ | f5 _ a5 _ d6 _ _ _ | d6 _ c6 _ b5 _ g5 _ | e5 _ g5 _ c6 _ _ _' } }),

  air('saturne', 'Rings Ten Meters Thick', 'Spiritual jazz', 88, 0.12, 9000, 'Harp, bells, saxophone and one chord that wants to go somewhere. Several musicians of the 1960s played jazz to leave the planet, and one of them said he came from Saturn.', [
    l('harp', 'ice, in circles', 'harp', 'Dm9 Dm9 Em7 Em7', '0123 4543 2345 6543', { gain: 0.57, room: 0.5, pan: -0.3 }),
    l('upright', 'a bass repeating a prayer', 'upright', 'd2 . . a1 . c2 d2 . | d2 . . a1 . c2 d2 . | e2 . . b1 . d2 e2 . | e2 . . b1 . d2 c2 .', '', { gain: 1.23 }),
    l('ride', 'stardust', 'ride', 'x.xx x.x. x.xx x.x.', '', { gain: 0.1, pan: 0.3, room: 0.25 }),
    l('frame', 'a slow planet', 'frame', 'x... ..o. ..x. o...', '', { gain: 0.45, room: 0.3 }),
    l('bells', 'small bells tied to nothing', 'bells', 'x..x ..x. x.x. ..x.', '', { gain: 0.11, room: 0.4, pan: 0.35 }),
    l('sax', 'the saxophone asks the big question', 'sax', 'a4 _ d5 _ f5 _ e5 _ | d5 _ c5 a4 _ _ _ . | b4 _ e5 _ g5 _ f#5 _ | e5 _ d5 b4 _ _ _ .', '', { gain: 0.76, room: 0.4, echo: 0.15 }),
    l('piano', 'the piano says amen', 'piano', 'Dm9 Dm9 Em7 Em7', 'x... .... ..x. ....', { gain: 0.34, room: 0.35, pan: 0.15 }),
    l('gong', 'the largest ring', 'gong', 'd3 _ _ _ _ _ _ _ | . . . . . . . . | . . . . . . . . | . . . . . . . .', '', { gain: 0.55, room: 0.5 }),
  ], { creux: ['upright', 'ride', 'frame'], chant: 'sax', reponse: { sax: 'd5 f5 a5 _ _ _ g5 _ | a5 _ _ f5 e5 d5 _ _ | e5 g5 b5 _ _ _ a5 _ | b5 _ _ g5 f#5 e5 _ _' } }),

  air('aurore', 'Magnetic Weather', 'Psybient', 90, 0, 8000, 'Slow electronic music for lying on your back after a festival. Every sound bends, bubbles and leaves a colored trail, and nobody asks where the melody went.', [
    l('pad', 'green, mostly', 'pad', 'Em9 Em9 Cmaj7 D', 'x___ ____ ____ ____', { gain: 0.13, lowpass: 1000, highpass: 140, room: 0.6, wobble: 0.6 }),
    l('acid', 'a line of light, twisting', 'acid', 'e2 e3 . b2 e2 . g2 d3 . e2 b2 . e3 . d3 b2', '', { gain: 0.61, lowpass: 380, squelch: 12, decay: 0.16, echo: 0.35, pan: 0.2 }),
    l('kick', 'the ground, still warm', 'kick', 'x... .... x... ....', '', { gain: 1.05, lowpass: 1200 }),
    l('snap', 'a crack in the ice', 'snap', '.... x... .... x...', '', { gain: 0.47, room: 0.6, lowpass: 5000, echo: 0.25 }),
    l('sub', 'the magnetic field', 'sub', 'e1 _ _ _ . . e1 . | e1 _ _ _ . . g1 . | c2 _ _ _ . . c2 . | d2 _ _ _ . . b1 .', '', { gain: 0.65 }),
    l('shaker', 'snow, charged with electricity', 'shaker', 'x.xx xxx. x.xx xx.x', '', { gain: 0.08, pan: -0.3, echo: 0.15 }),
    l('whistle', 'a curtain folds over', 'whistle', 'b4 _ _ _ e5 _ _ _ | d5 _ _ _ _ _ b4 _ | c5 _ _ _ g5 _ _ _ | f#5 _ _ _ d5 _ _ _', '', { gain: 0.31, room: 0.65, echo: 0.45, wobble: 0.6 }),
    l('glass', 'the lake answers', 'glass', '. . . e6 . . . . | . . . . . b5 . . | . . . g5 . . . . | . . . . . a5 . .', '', { gain: 0.48, room: 0.6, echo: 0.6, pan: 0.35 }),
  ], { creux: ['kick', 'snap', 'sub', 'shaker'], chant: 'whistle', reponse: { whistle: 'e5 _ _ g5 _ _ b5 _ | a5 _ _ _ g5 _ _ _ | e5 _ _ _ c5 _ e5 _ | d5 _ _ _ a5 _ _ _' } }),

  air('eclipse', '400 Times', 'Zeuhl', 104, 0, 7500, 'A French invention from the 1970s: jazz, opera and rock marching together in odd numbers, with choirs in a language that doesn’t exist. It has seven steps where you expect eight.', [
    l('bass', 'a bass with armor on', 'bass', 'c2 . c2 c2 . eb2 db2 | c2 . c2 c2 . gb1 g1 | c2 . c2 c2 . eb2 db2 | ab1 . ab1 ab1 . bb1 b1', '', { gain: 0.8, lowpass: 1000, drive: 0.35 }),
    l('thud', 'seven steps', 'thud', 'x...x.. x...x.x', '', { gain: 0.65 }),
    l('snap', 'and a shove', 'snap', '..x...x ..x..x.', '', { gain: 0.55, room: 0.2 }),
    l('piano', 'two fists on a piano', 'piano', 'Cm Db Cm Ab', 'x.x.xx. x.x.xx.', { gain: 0.24, room: 0.2, pan: -0.2 }),
    l('ride', 'the edge of the Sun', 'ride', 'x.x.x.x x.x.x.x', '', { gain: 0.1, pan: 0.3 }),
    l('choir', 'a choir, in no known language', 'choir', 'g4 _ g4 g4 _ ab4 _ | f4 _ f4 f4 _ ab4 _ | g4 _ g4 g4 _ c5 _ | c5 _ eb5 _ c5 b4 _', '', { gain: 0.87, room: 0.4 }),
    l('trumpet', 'the last ray', 'trumpet', '. . . . . . . | ab5 _ _ f5 _ _ _ | . . . . . . . | . . eb5 _ d5 _ _', '', { gain: 0.3, room: 0.45, pan: 0.2 }),
    l('taiko', 'the Moon slides in', 'taiko', 'x...... .......', '', { gain: 0.53, room: 0.4 }),
  ], { creux: ['bass', 'thud', 'snap', 'ride', 'taiko'], chant: 'choir', reponse: { choir: 'c5 _ _ eb5 _ _ g5 | f5 _ _ db5 _ _ ab4 | eb5 _ _ c5 _ _ g4 | ab4 _ c5 _ d5 eb5 _' } }),

  air('trounoir', 'Event Horizon, Room Two', 'Deep dubstep', 140, 0.04, 5500, 'South London, 2005, a small dark room with enormous speakers. Half the drums are missing because the bass took their place. Use headphones, or you’ll miss most of it.', [
    l('reese', 'gravity', 'reese', 'f1 _ _ _ _ _ _ _ | . . . . f1 _ eb1 _ | f1 _ _ _ _ _ _ _ | . . ab1 _ gb1 _ _ _', '', { gain: 0.69, lowpass: 260, wobble: 0.4 }),
    l('kick', 'something heavy, once', 'kick', 'x... .... .... ..x.', '', { gain: 1.04, lowpass: 2000 }),
    l('snap', 'and its only answer', 'snap', '.... .... x... ....', '', { gain: 0.6, room: 0.55 }),
    l('hat', 'matter, falling in', 'hat', '..x. ..x. x..x ..xx', '', { gain: 0.24, pan: 0.25 }),
    l('stab', 'light, bending', 'stab', 'Fm Fm Fm Gbmaj7', '.... ..x. .... .... | .x.. .... .... ....', { gain: 0.36, lowpass: 1100, echo: 0.75, room: 0.4, pan: -0.25 }),
    l('lead', 'a signal, very delayed', 'lead', 'c5 _ _ _ ab4 _ _ _ | f4 _ _ _ _ _ . . | c5 _ _ _ db5 _ c5 _ | bb4 _ _ _ gb4 _ _ _', '', { gain: 0.33, lowpass: 900, room: 0.6, echo: 0.5, wobble: 0.7 }),
    l('rim', 'a clock near the edge, slowing down', 'rim', '...x .... ..x. .... | .... .x.. .... ...x', '', { gain: 0.24, echo: 0.6, room: 0.3, pan: 0.35 }),
    l('wind', 'the disk', 'wind', 'f5 _ _ _ _ _ _ _ | gb5 _ _ _ _ _ _ _', '', { gain: 0.41, room: 0.4 }),
  ], { creux: ['reese', 'kick', 'snap', 'hat'], chant: 'lead', reponse: { lead: 'f5 _ _ _ _ _ eb5 _ | c5 _ _ _ ab4 _ _ _ | f5 _ _ _ _ _ ab5 _ | gb5 _ _ _ db5 _ _ _' } }),

  air('terre', 'True Outlines', 'Fourth world', 82, 0.06, 7000, 'Imaginary folk music from a country that isn’t on any map: hand drums, a trumpet that breathes like a voice, and electronics as humid as a forest.', [
    l('djembe', 'drums from nowhere in particular', 'djembe', 'x..o ..x. .o.x ..o.', '', { gain: 0.39, room: 0.3, pan: -0.25 }),
    l('wood', 'rain in a third country', 'wood', '..x. x... .x.. ..x.', '', { gain: 0.56, room: 0.35, pan: 0.35 }),
    l('pad', 'clouds, seen from above', 'pad', 'Dm9 Dm9 Cadd9 Dm9', 'x___ ____ ____ ____', { gain: 0.12, lowpass: 800, highpass: 140, room: 0.55, wobble: 0.6 }),
    l('sub', 'an ocean, 70% of everything', 'sub', 'd2 _ _ . . . a1 . | d2 _ _ . . . c2 . | c2 _ _ . . . g1 . | d2 _ _ . a1 . . .', '', { gain: 0.68 }),
    l('trumpet', 'a trumpet that forgot it was brass', 'trumpet', 'a4 _ _ g4 a4 _ _ _ | c5 _ _ a4 _ _ g4 _ | e4 _ _ g4 _ _ _ _ | a4 _ f4 _ d4 _ _ _', '', { gain: 0.43, room: 0.6, echo: 0.4, lowpass: 1300, wobble: 0.9 }),
    l('kalimba', 'islands', 'kalimba', 'd5 . a4 . . f5 . . | . e5 . . a4 . . c5 | c5 . g4 . . e5 . . | . d5 . . a4 . . f4', '', { gain: 0.34, room: 0.4, echo: 0.4, pan: 0.3 }),
    l('marimba', 'the other half is asleep', 'marimba', '. d4 . . a3 . . . | . d4 . . f4 . . . | . c4 . . g3 . . . | . d4 . . a3 . . .', '', { gain: 0.49, room: 0.35, echo: 0.25, pan: -0.3 }),
  ], { creux: ['djembe', 'wood', 'sub'], chant: 'trumpet', reponse: { trumpet: 'd5 _ _ _ e5 _ f5 _ | e5 _ d5 _ a4 _ _ _ | c5 _ _ d5 _ _ g4 _ | a4 _ _ _ _ _ . .' } }),

  air('orage', 'Hotter Than the Sun', 'Atmospheric jungle', 164, 0, 9000, 'Britain, 1994: drum breaks cut into splinters and thrown around at full speed, over clouds of soft chords. Close your eyes and it’s calm. Open them and it isn’t.', [
    l('pad', 'the sky, holding its breath', 'pad', 'Am9 Am9 Fmaj7 Fmaj7 Dm9 Dm9 Em7 Em7', 'x___ ____ ____ ____', { gain: 0.15, lowpass: 1200, highpass: 160, room: 0.6 }),
    l('thud', 'a break, cut into splinters', 'thud', 'x.x. .... ..xx .... | x.x. .... ..x. ..x. | x..x .... ..xx .... | ..x. x... x.x. ....', '', { gain: 0.61 }),
    l('snap', 'thunder, sorted by size', 'snap', '.... x..x .x.. x..x | .... x..x .x.. ..x. | .... x..x .x.. x..x | x..x .... x..x xxxx', '', { gain: 0.43, room: 0.12 }),
    l('hat', 'rain', 'hat', 'x.x. x.x. x.x. x.x.', '', { gain: 0.2, pan: 0.25 }),
    l('boom', 'pressure dropping', 'boom', 'a1 _ _ _ . . . . | a1 _ . . g1 _ . . | f1 _ _ _ . . . . | f1 _ . . c2 _ . . | d2 _ _ _ . . . . | d2 _ . . a1 _ . . | e1 _ _ _ . . . . | e1 _ . . g1 _ . .', '', { gain: 0.63 }),
    l('voice', 'someone calls from the house', 'voice', 'e5 _ _ _ c5 _ _ _ | . . . . . . . . | a4 _ _ _ c5 _ _ _ | . . . . . . . . | f5 _ _ _ d5 _ _ _ | . . . . . . . . | e5 _ _ _ b4 _ _ _ | . . . . . . . .', '', { gain: 0.58, room: 0.55, echo: 0.5 }),
    l('bell', 'a flash', 'bell', '. . . . . . . . | . . . . e6 . . . | . . . . . . . . | . . c6 . . . . . | . . . . . . . . | . . . . a5 . . . | . . . . . . . . | . . b5 . . . . .', '', { gain: 0.3, room: 0.7, echo: 0.5, pan: 0.3 }),
  ], { creux: ['thud', 'snap', 'hat', 'boom'], chant: 'voice', reponse: { voice: 'a5 _ _ g5 _ _ e5 _ | . . . . . . . . | a5 _ _ f5 _ _ c5 _ | . . . . . . . . | d5 _ _ f5 _ _ a5 _ | . . . . . . . . | g5 _ _ e5 _ _ b4 _ | . . . . . . . .' } }),

  air('fusee', 'T Minus Four Bars', 'Space disco', 118, 0.04, 10000, 'Europe, 1977: disco discovers synthesizers and science fiction in the same week. Silver boots, strings, and a countdown that keeps starting again.', [
    l('arp', 'the engines', 'arp', 'Dm7 Dm7 Bbmaj7 C', '0101 2121 0101 3131', { gain: 0.4, lowpass: 1300, decay: 0.16, echo: 0.25, pan: -0.2, duck: 0.3 }),
    l('kick', 'ignition', 'kick', 'x... x... x... x...', '', { gain: 0.93 }),
    l('open', 'steam', 'open', '..x. ..x. ..x. ..x.', '', { gain: 0.14 }),
    l('clap', 'mission control applauds', 'clap', '.... x... .... x...', '', { gain: 0.31, room: 0.2 }),
    l('bass', 'a bass in silver boots', 'bass', 'd2 . d3 . d2 . d3 . | d2 . d3 . a1 . c2 . | bb1 . bb2 . bb1 . bb2 . | c2 . c3 . c2 . e2 .', '', { gain: 0.82, lowpass: 900, duck: 0.4 }),
    l('strings', 'the crowd on the beach', 'strings', 'Dm7 Dm7 Bbmaj7 C', 'x_.x ____ ..x_ ____', { gain: 0.13, lowpass: 3000, highpass: 300, room: 0.35, duck: 0.3 }),
    l('lead', 'liftoff', 'lead', 'a4 _ d5 _ f5 _ _ e5 | d5 _ _ _ c5 _ a4 _ | bb4 _ d5 _ f5 _ _ a5 | g5 _ _ _ e5 _ _ _', '', { gain: 0.61, lowpass: 2600, room: 0.3, echo: 0.3 }),
    l('cowbell', 'somebody brought a cowbell to space', 'cowbell', '. . . . . . . . | . . a5 . . a5 . a5 | . . . . . . . . | . . g5 . . g5 . g5', '', { gain: 0.34, echo: 0.3, room: 0.15, pan: 0.35 }),
  ], { creux: ['kick', 'open', 'clap', 'bass'], chant: 'lead', reponse: { lead: 'd6 _ _ c6 a5 _ f5 _ | a5 _ _ g5 f5 _ d5 _ | f5 _ _ g5 a5 _ bb5 _ | c6 _ _ _ _ _ g5 _' } }),

  air('galaxie', 'Second Arm on the Left', 'Space rock', 96, 0, 8500, 'Two chords, a lot of echo, and a band that hasn’t looked at the clock since 1972. It turns slowly around a bright center and gets louder as you approach.', [
    l('strat', 'a guitar, leaving a trail', 'strat', 'Em Em G A', '0.2. 1.2. 3.2. 1.2.', { gain: 0.31, room: 0.45, echo: 0.55, wobble: 0.9, pan: -0.3 }),
    l('organ', 'starlight, slightly delayed', 'organ', 'Em Em G A', 'x___ ____ ____ ____', { gain: 0.11, lowpass: 1300, wobble: 1, room: 0.45, pan: 0.25 }),
    l('bass', 'the bass orbits', 'bass', 'e1 . . e1 . g1 a1 . | e1 . . e1 . d2 b1 . | g1 . . g1 . b1 d2 . | a1 . . a1 . c#2 e2 .', '', { gain: 0.73, lowpass: 700 }),
    l('thud', 'a patient drummer', 'thud', 'x... ..x. x.x. ....', '', { gain: 0.62 }),
    l('snap', 'with a big room', 'snap', '.... x... .... x...', '', { gain: 0.61, room: 0.4 }),
    l('ride', 'ten thousand stars', 'ride', 'x.x. x.x. x.x. x.x.', '', { gain: 0.09, pan: 0.2 }),
    l('slide', 'a guitar that bends light', 'slide', 'b4 _ _ _ e5 _ _ d5 | b4 _ _ _ g4 _ _ _ | d5 _ _ _ g5 _ _ f#5 | e5 _ _ _ c#5 _ _ _', '', { gain: 0.34, room: 0.6, echo: 0.5, wobble: 0.5 }),
    l('wind', 'the space between', 'wind', 'e5 _ _ _ _ _ _ _ | b5 _ _ _ _ _ _ _', '', { gain: 0.32, room: 0.4 }),
  ], { creux: ['bass', 'thud', 'snap', 'ride'], chant: 'slide', reponse: { slide: 'g5 _ _ _ _ _ f#5 e5 | g5 _ a5 _ b5 _ _ _ | b5 _ _ _ g5 _ d5 _ | e5 _ _ _ a5 _ _ _' } }),
]);
