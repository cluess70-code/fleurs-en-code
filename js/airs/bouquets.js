// Les musiques des bouquets : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('bouquets', ({ l, air }) => [
  air('bouquet-automne', 'Black Calla', 'Dark jazz', 62, 0.16, 6000, 'Jazz played at the speed of falling leaves, for a detective film with no detective. The silence is the most important member of the band.', [
    l('upright', 'a bass, alone in the bar', 'upright', 'f1 _ _ _ . . c2 . | db2 _ _ _ . . ab1 . | bb1 _ _ _ . . f1 . | c2 _ _ _ . . g1 .', '', { gain: 1.48, room: 0.2 }),
    l('brush', 'brushes, turning in circles', 'brush', 'x.o. x.o. x.o. x.o.', '', { gain: 0.39, room: 0.3 }),
    l('thud', 'a door closes downstairs', 'jazzkick', 'x... .... .... ..x.', '', { gain: 0.52, room: 0.3 }),
    l('chord', 'three notes and a cigarette', 'rhodes', 'Fm9 Dbmaj7 Bbm9 C7b9', 'x___ ____ ...x ____', { gain: 0.49, room: 0.45, wobble: 0.8, pan: -0.2 }),
    l('trumpet', 'a trumpet with its hat on', 'trumpet', '. . c5 _ _ _ ab4 _ | f4 _ _ _ _ _ . . | . . db5 _ _ c5 bb4 _ | db5 _ c5 _ _ _ . .', '', { gain: 0.78, room: 0.65, echo: 0.2, lowpass: 1700 }),
    l('ride', 'rain on the awning', 'sizzlehat', 'x... x..x x... x..x', '', { gain: 0.52, pan: 0.3, room: 0.3 }),
    l('piano', 'the pianist, in the next room', 'feltpiano', '. . . . . . . . | . . . . f5 . ab5 . | . . . . . . . . | . . . . e5 . bb5 .', '', { gain: 0.51, room: 0.7, echo: 0.3, pan: 0.3 }),
    l('crackle', 'the needle finds the groove', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.29 }),
  ], { creux: ['brush', 'thud', 'ride'], chant: 'trumpet', reponse: { trumpet: 'f5 _ _ _ eb5 _ c5 _ | db5 _ _ _ ab4 _ _ _ | f4 _ ab4 _ bb4 _ c5 _ | e4 _ _ _ _ _ . .' } }),

  air('bouquet-corail', 'White Paper, Good Shoes', 'Sophisti-pop', 106, 0.04, 10000, 'British pop from the mid-1980s that had discovered jazz chords and expensive reverb. Everything here has been ironed.', [
    l('chord', 'chords in a linen suit', 'dxpiano', 'Emaj9 C#m9 F#m9 B9', 'x..x ..x. .x_. x...', { gain: 0.41, room: 0.25, wobble: 0.3 }),
    l('bass', 'a fretless bass, sliding a little', 'fretless', 'e1 . . e1 . g#1 b1 . | c#2 . . c#2 . b1 g#1 . | f#1 . . f#1 . a1 c#2 . | b1 . . b1 . a1 f#1 .', '', { gain: 0.31, wobble: 0.6 }),
    l('kick', 'clean and dry', 'linnkick', 'x... ..x. x.x. ....', '', { gain: 0.33 }),
    l('snap', 'one gated snare', 'gatedsnare', '.... x... .... x...', '', { gain: 0.38, room: 0.4 }),
    l('hat', 'starched cuffs', 'linnhat', 'x.xx x.x. x.xx x.xx', '', { gain: 0.46, pan: 0.25 }),
    l('sax', 'a saxophone on a balcony', 'sax', 'g#4 _ b4 _ d#5 _ _ _ | e5 _ d#5 _ b4 _ g#4 _ | a4 _ c#5 _ e5 _ _ _ | d#5 _ c#5 _ a4 _ _ .', '', { gain: 0.52, room: 0.4, echo: 0.2, pan: 0.1 }),
    l('strat', 'a guitar with very white teeth', 'chorusguitar', 'Emaj9 C#m9 F#m9 B9', '.x.. x.x. ..xx .x..', { gain: 0.13, highpass: 500, room: 0.2, wobble: 0.6, pan: -0.35 }),
    l('strings', 'curtains', 'polysynth', 'Emaj9 C#m9 F#m9 B9', 'x___ ____ ____ ____', { gain: 0.26, highpass: 300, room: 0.4 }),
  ], { creux: ['bass', 'kick', 'snap', 'hat'], chant: 'sax', reponse: { sax: 'b4 _ _ g#5 _ f#5 _ e5 | d#5 _ _ _ _ _ b4 _ | c#5 _ _ a5 _ g#5 _ e5 | f#5 _ _ _ _ _ . .' } }),

  air('bouquet-lilas', 'Pressed Between Two Pages', 'Hauntology', 80, 0.06, 5200, 'Music that sounds like somebody else’s childhood: an old educational film, a warped tape, a melody you almost know. The memory isn’t yours, but it fits.', [
    l('musicbox', 'a tune from a television that no longer exists', 'ocarina', 'a5 . f5 a5 . c6 . a5 | bb5 . g5 d5 . . . . | g5 . e5 g5 . bb5 . g5 | a5 . f5 c5 . . . .', '', { gain: 0.51, wobble: 1, room: 0.35, echo: 0.3, pan: -0.15 }),
    l('crackle', 'dust, first of all', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.25 }),
    l('pad', 'the tape is a little warped', 'mellotron', 'F Gm C7 F', 'x___ ____ ____ ____', { gain: 0.41, highpass: 120, wobble: 1, room: 0.4 }),
    l('thud', 'a drum heard through a wall', 'tapekick', 'x... .... x.x. ....', '', { gain: 0.37,  }),
    l('snap', 'and its neighbor', 'tapesnare', '.... x... .... x...', '', { gain: 0.37, room: 0.5 }),
    l('sub', 'a hum from the projector', 'sub', 'f1 _ _ _ . . f1 . | g1 _ _ _ . . d2 . | c2 _ _ _ . . g1 . | f1 _ _ _ . . c2 .', '', { gain: 0.58 }),
    l('clarinet', 'the teacher’s clarinet', 'clarinet', 'c5 _ _ a4 _ _ f4 _ | d5 _ _ bb4 _ _ g4 _ | e5 _ _ c5 _ _ bb4 _ | a4 _ _ _ _ _ . .', '', { gain: 0.36, room: 0.5, echo: 0.3, wobble: 1, lowpass: 2200 }),
    l('choir', 'children, in 1974', 'child', 'a4 _ _ _ _ _ _ _ | bb4 _ _ _ _ _ _ _ | g4 _ _ _ _ _ _ _ | f4 _ _ _ _ _ _ _', '', { gain: 0.42, room: 0.7, wobble: 0.8, pan: 0.3 }),
  ], { creux: ['thud', 'snap', 'sub'], chant: 'clarinet', reponse: { clarinet: 'f5 _ e5 _ d5 _ c5 _ | bb4 _ _ _ d5 _ _ _ | c5 _ bb4 _ g4 _ e4 _ | f4 _ _ _ _ _ . .' } }),

  air('bouquet-pivoines', 'Peony, 1937', 'Shidaiqu', 116, 0.16, 5000, 'Shanghai pop from the 1930s, where Chinese melodies met a hotel jazz band. A five-note tune, a swinging rhythm section and a lot of powder.', [
    l('upright', 'the hotel tuba, holding the bottom', 'tuba', 'c2 . g2 . a2 . g2 . | a1 . e2 . a2 . e2 . | d2 . a2 . f2 . a2 . | g1 . d2 . g2 . b1 .', '', { gain: 0.33 }),
    l('brush', 'brushes on a small drum', 'brush', 'x.x. x.xo x.x. x.xo', '', { gain: 0.40, room: 0.2 }),
    l('banjo', 'a banjo keeps the count', 'banjo', 'C6 Am7 Dm7 G7', '.... x... .... x...', { gain: 0.40, room: 0.15, pan: -0.3 }),
    l('erhu', 'two strings, one broken heart', 'erhu', 'e5 _ g5 _ a5 _ g5 _ | e5 _ d5 _ c5 _ _ _ | d5 _ e5 _ a5 _ g5 e5 | d5 _ _ _ _ _ . .', '', { gain: 0.74, room: 0.35, echo: 0.12 }),
    l('clarinet', 'the clarinet flirts in the corner', 'clarinet', '. . . . . . . . | . . . . e5 g5 a5 c6 | . . . . . . . . | . . b4 d5 g5 _ _ .', '', { gain: 0.41, room: 0.3, pan: 0.3 }),
    l('piano', 'the pianist, bow tie included', 'tackpiano', 'C6 Am7 Dm7 G7', 'x..x ..x. ..x. x...', { gain: 0.34, room: 0.2, pan: 0.2 }),
    l('wood', 'temple blocks', 'wood', 'x..x ..x. x..x x.x.', '', { gain: 0.52, pan: -0.35, room: 0.2 }),
    l('crackle', 'a very old record', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.36 }),
  ], { creux: ['upright', 'brush', 'wood'], chant: 'erhu', reponse: { erhu: 'c6 _ a5 _ g5 _ a5 _ | c6 _ _ _ a5 _ g5 _ | a5 _ g5 _ e5 _ d5 _ | g4 _ a4 _ d5 _ _ _' } }),

  air('bouquet-soleil', 'Flame Lily', 'Chimurenga', 132, 0.08, 9500, 'Electric guitars playing what the mbira, the thumb piano of the Shona people, has played for centuries. It comes from Zimbabwe, and so does the flame lily.', [
    l('strat', 'a muted guitar that learned from a thumb piano', 'palmmute', 'g4 d5 b4 g4 e5 b4 | g4 e5 c5 g4 e5 c5 | f#4 d5 b4 f#4 d5 a4 | g4 e5 b4 g4 d5 b4', '', { gain: 1.02, room: 0.15, pan: -0.3,  }),
    l('kalimba', 'and here’s the thumb piano', 'kalimba', 'G C Bm Em', '0.2 1.3 0.2 1.3', { gain: 0.23, room: 0.2, pan: 0.3 }),
    l('bass', 'the bass answers in threes', 'fingerbass', 'g1 . . b1 . d2 | c2 . . e2 . g1 | b1 . . d2 . f#1 | e2 . . b1 . e1', '', { gain: 0.42,  }),
    l('hat', 'the pulse, split in three', 'jazzhat', 'x.x x.x x.x x.x', '', { gain: 0.47, pan: 0.2 }),
    l('thud', 'feet', 'stomp', 'x.. x.. x.. x..', '', { gain: 0.39 }),
    l('shaker', 'gourds full of seeds', 'seeds', 'xxx xxx xxx xxx', '', { gain: 0.28, pan: -0.3 }),
    l('trumpet', 'two horns, straight ahead', 'trumpet', 'd5 _ b4 _ g4 _ | e5 _ _ c5 _ _ | d5 _ b4 _ f#4 _ | g4 _ _ _ . .', '', { gain: 0.51, room: 0.25, pan: 0.1 }),
    l('voice', 'a call from the back', 'soulvoice', '. . . . . . | . . . g4 _ e4 | . . . . . . | . . . b4 _ g4', '', { gain: 0.47, room: 0.35, echo: 0.2 }),
  ], { creux: ['bass', 'hat', 'thud', 'shaker'], chant: 'trumpet', reponse: { trumpet: 'g5 _ _ d5 _ b4 | g5 _ e5 _ c5 _ | f#5 _ _ d5 _ b4 | e5 _ d5 _ b4 _' } }),

  air('bouquet-tulipes', 'An Armful', 'Twee pop', 138, 0.02, 10000, 'Shy, jangly pop from 1980s Britain, sold on flexible plastic discs folded into fanzines. It wears a cardigan and blushes when you clap.', [
    l('strat', 'a jangling guitar in a cardigan', 'jangle', 'A E F#m D', '0121 3121 0121 3121', { gain: 0.37, room: 0.15, pan: -0.3 }),
    l('bass', 'the bass knows three notes, all good', 'mutedbass', 'a1 . a1 . a1 . c#2 . | e1 . e1 . e1 . g#1 . | f#1 . f#1 . f#1 . a1 . | d2 . d2 . d2 . c#2 .', '', { gain: 0.35,  }),
    l('thud', 'a drum kit in a kitchen', 'boxkick', 'x... ..x. x... ....', '', { gain: 0.44 }),
    l('snap', 'a biscuit tin', 'piccolo', '.... x... .... x...', '', { gain: 0.39, lowpass: 6000 }),
    l('bells', 'castanets that skipped rehearsal', 'castanets', 'x.x. x.x. x.x. x.x.', '', { gain: 0.19, pan: 0.3 }),
    l('celesta', 'a toy piano, taken seriously', 'toypiano', 'c#5 _ e5 _ a5 _ e5 _ | g#5 _ _ _ e5 _ b4 _ | c#5 _ f#5 _ a5 _ f#5 _ | f#5 _ e5 _ d5 _ _ .', '', { gain: 0.42, room: 0.25, echo: 0.1, pan: 0.2 }),
    l('voice', 'la, la, la', 'falsetto', 'e4 _ _ _ c#4 _ e4 _ | b4 _ _ _ g#4 _ _ . | a4 _ _ _ f#4 _ a4 _ | a4 _ _ _ _ _ . .', '', { gain: 0.42, room: 0.25 }),
    l('trumpet', 'a recorder, borrowed from school', 'recorder', '. . . . . . . . | . . . . . . . . | . . . . . . . . | d5 _ f#5 _ a5 _ _ _', '', { gain: 0.26, room: 0.3, pan: 0.35 }),
  ], { creux: ['bass', 'thud', 'snap', 'bells'], chant: 'celesta', reponse: { celesta: 'a5 _ a5 g#5 a5 _ e5 _ | b5 _ g#5 _ e5 _ _ _ | a5 _ a5 g#5 f#5 _ c#5 _ | d5 _ e5 _ f#5 _ a5 _' } }),

  air('bouquet-prune', 'Plum, Slightly Bruised', 'Broken beat', 118, 0.1, 9000, 'West London, around the year 2000: jazz musicians with samplers, and drums that never fall where you expect. Try to clap along. It’s harder than it sounds.', [
    l('chord', 'chords with a thumb on the wheel', 'polysynth', 'Abmaj9 Gm7 Cm9 Fm9', 'x..x ..x. ...x .x..', { gain: 0.39, room: 0.2, wobble: 0.6 }),
    l('kick', 'the kick takes the back door', 'breakkick', 'x..x ...x ..x. ..x.', '', { gain: 0.46 }),
    l('snap', 'the snare arrives early, or late', 'snare808', '...x ..x. .... x..x', '', { gain: 0.36, room: 0.15 }),
    l('hat', 'hats, wearing odd socks', 'hat808', 'x.xx xx.x .xx. xx.x', '', { gain: 0.39, pan: 0.25 }),
    l('bass', 'a synthesizer bass that can dance', 'moogbass', 'ab1 . . ab2 . eb2 . g1 | g1 . . g2 . d2 f2 . | c2 . . c3 . g2 . bb1 | f1 . . f2 . c2 eb2 .', '', { gain: 0.37,  }),
    l('lead', 'a solo, straight from the wrist', 'moog', 'c5 _ eb5 _ . g5 _ f5 | d5 _ _ bb4 _ . . . | eb5 _ g5 _ . bb5 _ g5 | ab5 _ g5 f5 eb5 _ c5 _', '', { gain: 0.44, room: 0.25, echo: 0.25 }),
    l('voice', 'one word, chopped', 'chops', '. . . . . . eb4 . | . . f4 . . . . . | . . . . . . g4 . | . . ab4 . . . . .', '', { gain: 0.42, echo: 0.5, room: 0.3, pan: -0.3 }),
    l('conga', 'warm skin between the machines', 'conga', '..x. .x.. x..x ..x.', '', { gain: 0.22, pan: 0.35 }),
  ], { creux: ['kick', 'snap', 'hat', 'bass'], chant: 'lead', reponse: { lead: 'g5 _ . g5 _ eb5 c5 _ | bb4 _ d5 _ f5 _ _ _ | g5 _ . g5 _ eb5 d5 _ | c5 _ eb5 _ ab5 _ _ _' } }),

  air('bouquet-roses', 'Forty-Eight Petals', 'Lovers rock', 74, 0.1, 8000, 'Reggae for slow dancing, born in London in the 1970s. The bass stays deep, the guitar stays off the beat, and the singer stays in love.', [
    l('organ', 'the organ bubbles underneath', 'gospelorgan', 'D Bm7 Em7 A7', '..xx ..xx ..xx ..xx', { gain: 0.46, room: 0.15, pan: 0.25 }),
    l('strat', 'the guitar, always between the beats', 'highlife', 'D Bm7 Em7 A7', '..x. ..x. ..x. ..x.', { gain: 0.37, highpass: 400, room: 0.2, pan: -0.3 }),
    l('sub', 'a bass as warm as a coat', 'dubbass', 'd2 . . a1 . f#1 a1 . | b1 . . f#1 . d2 b1 . | e1 . . b1 . g1 b1 . | a1 . . e1 . g1 a1 .', '', { gain: 0.40 }),
    l('thud', 'one drop, on the three', 'softkick', '.... .... x... ....', '', { gain: 0.41 }),
    l('rim', 'a stick on the rim, in the same place', 'sidestick', '.... .... x... ..x.', '', { gain: 0.60, room: 0.3, echo: 0.3 }),
    l('hat', 'soft steps', 'jazzhat', 'x.x. x.x. x.x. x.xx', '', { gain: 0.40, pan: 0.2 }),
    l('voice', 'somebody in love', 'soulvoice', 'f#4 _ a4 _ d5 _ c#5 _ | b4 _ _ _ _ _ . . | g4 _ b4 _ e5 _ d5 _ | c#5 _ _ _ a4 _ . .', '', { gain: 0.41, room: 0.35, echo: 0.25 }),
    l('flute', 'a melodica, more or less', 'harmonica', '. . . . . . . . | . . . . f#5 _ d5 _ | . . . . . . . . | . . . . e5 _ g5 _', '', { gain: 0.46, room: 0.4, echo: 0.5, pan: 0.3 }),
  ], { creux: ['sub', 'thud', 'rim', 'hat'], chant: 'voice', reponse: { voice: 'd5 _ _ c#5 d5 _ f#5 _ | d5 _ b4 _ _ _ . . | e5 _ _ d5 b4 _ g4 _ | a4 _ _ _ _ _ . .' } }),

  air('bouquet-baies', 'Berry Machine', 'Skweee', 92, 0.1, 7500, 'Funk from Finland and Sweden, made on the simplest synthesizers available. The idea was to squeeze every last drop out of them, and that’s how it got its name.', [
    l('chip', 'a synthesizer, squeezed', 'squarelead', 'e4 . . g4 . a4 bb4 . | b4 . . a4 . g4 e4 . | e4 . . g4 . a4 bb4 . | d5 . b4 . a4 . g4 .', '', { gain: 0.46, wobble: 0.6, pan: -0.15 }),
    l('kick', 'fat and simple', 'kick606', 'x..x .... x.x. ....', '', { gain: 0.54 }),
    l('clap', 'cold hands', 'clap808', '.... x... .... x..x', '', { gain: 0.62, room: 0.1 }),
    l('bass', 'the bass wears rubber boots', 'rubberbass', 'e1 . e2 . . e1 . g1 | a1 . a2 . . a1 . b1 | e1 . e2 . . e1 . g1 | d2 . d2 . . b1 . a1', '', { gain: 0.42,  }),
    l('hat', 'frost, sixteen times', 'chiphat', 'x.xx x.x. x.xx .xxx', '', { gain: 0.53, pan: 0.25 }),
    l('lead', 'a berry rolls off the table', 'moog', 'b4 _ . e5 . . d5 b4 | c#5 _ _ . e5 _ . . | b4 _ . e5 . . g5 e5 | f#5 _ d5 _ a4 _ . .', '', { gain: 0.42, wobble: 0.8, echo: 0.2 }),
    l('stab', 'three berries at once', 'polysynth', 'Em7 A7 Em7 D', '.... ..x. .... ..x.', { gain: 0.52, echo: 0.3, pan: 0.3 }),
    l('cowbell', 'an elk, probably', 'cowbell', '. . . . e5 . . . | . . . . . . . . | . . . . e5 . g5 . | . . . . . . . .', '', { gain: 0.51, echo: 0.4, room: 0.2, pan: -0.4 }),
  ], { creux: ['kick', 'clap', 'bass', 'hat'], chant: 'lead', reponse: { lead: 'e5 . e5 . g5 _ e5 _ | c#5 . e5 . a5 _ _ _ | e5 . e5 . bb5 _ a5 g5 | f#5 _ a5 _ d5 _ . .' } }),

  air('bouquet-tournesols', 'Picked on the Way Home', 'Cosmic country', 96, 0.1, 9500, 'Country music that looked up one night in 1968 and noticed the stars. A pedal steel, an easy beat and a lot of sky.', [
    l('guitar', 'a guitar on the porch', 'resonator', 'G Cadd9 G D', '0.21 3.21 0.21 3.21', { gain: 0.42, room: 0.15, pan: -0.25 }),
    l('upright', 'one, five, one, five', 'mutedbass', 'g1 . . . d2 . . . | c2 . . . g1 . . . | g1 . . . d2 . . . | d2 . . . a1 . f#1 .', '', { gain: 0.64 }),
    l('brush', 'brushes like a slow train', 'brush', 'x.xx X.xx x.xx X.xx', '', { gain: 0.28, room: 0.15 }),
    l('thud', 'a boot on wood', 'stomp', 'x... .... x... ....', '', { gain: 0.40 }),
    l('slide', 'a steel guitar draws the horizon', 'slide', 'b4 _ _ d5 _ _ g5 _ | e5 _ _ _ c5 _ _ _ | d5 _ _ b4 _ _ g4 _ | a4 _ _ _ f#4 _ _ .', '', { gain: 0.7, room: 0.5, echo: 0.25, pan: 0.15 }),
    l('harmonica', 'a harmonica, two fields away', 'harmonica', '. . . . . . . . | . . . . g4 _ e4 _ | . . . . . . . . | . . . . f#4 _ a4 _', '', { gain: 0.66, room: 0.5, echo: 0.3, pan: 0.35 }),
    l('piano', 'a saloon piano, on its best behavior', 'tackpiano', '. . d5 . . b4 . . | . . e5 . . c5 . . | . . d5 . . g5 . . | . . a4 . f#4 . . .', '', { gain: 0.65, room: 0.25, pan: 0.3 }),
  ], { creux: ['upright', 'brush', 'thud'], chant: 'slide', reponse: { slide: 'g5 _ _ _ f#5 _ d5 _ | e5 _ _ g5 _ _ _ _ | b4 _ _ _ d5 _ g5 _ | f#5 _ _ _ d5 _ _ .' } }),
]);
