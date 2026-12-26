// Les musiques des bouquets : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('bouquets', ({ l, air }) => [
  air('bouquet-automne', 'Black Calla', 'Dark jazz', 62, 0.16, 6000, 'Jazz played at the speed of falling leaves, for a detective film with no detective. The silence is the most important member of the band.', [
    l('upright', 'a bass, alone in the bar', 'upright', 'f1 _ _ _ . . c2 . | db2 _ _ _ . . ab1 . | bb1 _ _ _ . . f1 . | c2 _ _ _ . . g1 .', '', { gain: 1.55, room: 0.2 }),
    l('brush', 'brushes, turning in circles', 'brush', 'x.o. x.o. x.o. x.o.', '', { gain: 0.39, room: 0.3 }),
    l('thud', 'a door closes downstairs', 'thud', 'x... .... .... ..x.', '', { gain: 0.82, room: 0.3 }),
    l('chord', 'three notes and a cigarette', 'chord', 'Fm9 Dbmaj7 Bbm9 C7b9', 'x___ ____ ...x ____', { gain: 0.2, lowpass: 900, room: 0.45, wobble: 0.8, pan: -0.2 }),
    l('trumpet', 'a trumpet with its hat on', 'trumpet', '. . c5 _ _ _ ab4 _ | f4 _ _ _ _ _ . . | . . db5 _ _ c5 bb4 _ | db5 _ c5 _ _ _ . .', '', { gain: 0.73, room: 0.65, echo: 0.2, lowpass: 1700 }),
    l('ride', 'rain on the awning', 'ride', 'x... x..x x... x..x', '', { gain: 0.15, pan: 0.3, room: 0.3 }),
    l('piano', 'the pianist, in the next room', 'piano', '. . . . . . . . | . . . . f5 . ab5 . | . . . . . . . . | . . . . e5 . bb5 .', '', { gain: 0.54, room: 0.7, echo: 0.3, pan: 0.3 }),
    l('crackle', 'the needle finds the groove', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.25 }),
  ], { creux: ['brush', 'thud', 'ride'], chant: 'trumpet', reponse: { trumpet: 'f5 _ _ _ eb5 _ c5 _ | db5 _ _ _ ab4 _ _ _ | f4 _ ab4 _ bb4 _ c5 _ | e4 _ _ _ _ _ . .' } }),

  air('bouquet-corail', 'White Paper, Good Shoes', 'Sophisti-pop', 106, 0.04, 10000, 'British pop from the mid-1980s that had discovered jazz chords and expensive reverb. Everything here has been ironed.', [
    l('chord', 'chords in a linen suit', 'chord', 'Emaj9 C#m9 F#m9 B9', 'x..x ..x. .x_. x...', { gain: 0.2, lowpass: 3200, room: 0.25, wobble: 0.3 }),
    l('bass', 'a fretless bass, sliding a little', 'bass', 'e1 . . e1 . g#1 b1 . | c#2 . . c#2 . b1 g#1 . | f#1 . . f#1 . a1 c#2 . | b1 . . b1 . a1 f#1 .', '', { gain: 0.57, lowpass: 700, wobble: 0.6 }),
    l('kick', 'clean and dry', 'kick', 'x... ..x. x.x. ....', '', { gain: 0.8 }),
    l('snap', 'one gated snare', 'snap', '.... x... .... x...', '', { gain: 0.66, room: 0.4 }),
    l('hat', 'starched cuffs', 'hat', 'x.xx x.x. x.xx x.xx', '', { gain: 0.15, pan: 0.25 }),
    l('sax', 'a saxophone on a balcony', 'sax', 'g#4 _ b4 _ d#5 _ _ _ | e5 _ d#5 _ b4 _ g#4 _ | a4 _ c#5 _ e5 _ _ _ | d#5 _ c#5 _ a4 _ _ .', '', { gain: 0.52, room: 0.4, echo: 0.2, pan: 0.1 }),
    l('strat', 'a guitar with very white teeth', 'strat', 'Emaj9 C#m9 F#m9 B9', '.x.. x.x. ..xx .x..', { gain: 0.14, decay: 0.1, highpass: 500, room: 0.2, wobble: 0.6, pan: -0.35 }),
    l('strings', 'curtains', 'strings', 'Emaj9 C#m9 F#m9 B9', 'x___ ____ ____ ____', { gain: 0.08, lowpass: 2400, highpass: 300, room: 0.4 }),
  ], { creux: ['bass', 'kick', 'snap', 'hat'], chant: 'sax', reponse: { sax: 'b4 _ _ g#5 _ f#5 _ e5 | d#5 _ _ _ _ _ b4 _ | c#5 _ _ a5 _ g#5 _ e5 | f#5 _ _ _ _ _ . .' } }),

  air('bouquet-lilas', 'Pressed Between Two Pages', 'Hauntology', 80, 0.06, 5200, 'Music that sounds like somebody else’s childhood: an old educational film, a warped tape, a melody you almost know. The memory isn’t yours, but it fits.', [
    l('musicbox', 'a tune from a television that no longer exists', 'musicbox', 'a5 . f5 a5 . c6 . a5 | bb5 . g5 d5 . . . . | g5 . e5 g5 . bb5 . g5 | a5 . f5 c5 . . . .', '', { gain: 0.49, wobble: 1, room: 0.35, echo: 0.3, pan: -0.15 }),
    l('crackle', 'dust, first of all', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.25 }),
    l('pad', 'the tape is a little warped', 'pad', 'F Gm C7 F', 'x___ ____ ____ ____', { gain: 0.14, lowpass: 800, highpass: 120, wobble: 1, room: 0.4 }),
    l('thud', 'a drum heard through a wall', 'thud', 'x... .... x.x. ....', '', { gain: 0.64, lowpass: 900 }),
    l('snap', 'and its neighbor', 'snap', '.... x... .... x...', '', { gain: 0.6, lowpass: 2400, room: 0.5 }),
    l('sub', 'a hum from the projector', 'sub', 'f1 _ _ _ . . f1 . | g1 _ _ _ . . d2 . | c2 _ _ _ . . g1 . | f1 _ _ _ . . c2 .', '', { gain: 0.58 }),
    l('clarinet', 'the teacher’s clarinet', 'clarinet', 'c5 _ _ a4 _ _ f4 _ | d5 _ _ bb4 _ _ g4 _ | e5 _ _ c5 _ _ bb4 _ | a4 _ _ _ _ _ . .', '', { gain: 0.35, room: 0.5, echo: 0.3, wobble: 1, lowpass: 2200 }),
    l('choir', 'children, in 1974', 'choir', 'a4 _ _ _ _ _ _ _ | bb4 _ _ _ _ _ _ _ | g4 _ _ _ _ _ _ _ | f4 _ _ _ _ _ _ _', '', { gain: 0.17, room: 0.7, lowpass: 1400, wobble: 0.8, pan: 0.3 }),
  ], { creux: ['thud', 'snap', 'sub'], chant: 'clarinet', reponse: { clarinet: 'f5 _ e5 _ d5 _ c5 _ | bb4 _ _ _ d5 _ _ _ | c5 _ bb4 _ g4 _ e4 _ | f4 _ _ _ _ _ . .' } }),

  air('bouquet-pivoines', 'Peony, 1937', 'Shidaiqu', 116, 0.16, 5000, 'Shanghai pop from the 1930s, where Chinese melodies met a hotel jazz band. A five-note tune, a swinging rhythm section and a lot of powder.', [
    l('upright', 'the hotel bass player', 'upright', 'c2 . g2 . a2 . g2 . | a1 . e2 . a2 . e2 . | d2 . a2 . f2 . a2 . | g1 . d2 . g2 . b1 .', '', { gain: 1.2 }),
    l('brush', 'brushes on a small drum', 'brush', 'x.x. x.xo x.x. x.xo', '', { gain: 0.4, room: 0.2 }),
    l('banjo', 'a banjo keeps the count', 'banjo', 'C6 Am7 Dm7 G7', '.... x... .... x...', { gain: 0.44, room: 0.15, pan: -0.3 }),
    l('erhu', 'two strings, one broken heart', 'erhu', 'e5 _ g5 _ a5 _ g5 _ | e5 _ d5 _ c5 _ _ _ | d5 _ e5 _ a5 _ g5 e5 | d5 _ _ _ _ _ . .', '', { gain: 0.74, room: 0.35, echo: 0.12 }),
    l('clarinet', 'the clarinet flirts in the corner', 'clarinet', '. . . . . . . . | . . . . e5 g5 a5 c6 | . . . . . . . . | . . b4 d5 g5 _ _ .', '', { gain: 0.38, room: 0.3, pan: 0.3 }),
    l('piano', 'the pianist, bow tie included', 'piano', 'C6 Am7 Dm7 G7', 'x..x ..x. ..x. x...', { gain: 0.27, room: 0.2, pan: 0.2 }),
    l('wood', 'temple blocks', 'wood', 'x..x ..x. x..x x.x.', '', { gain: 0.52, pan: -0.35, room: 0.2 }),
    l('crackle', 'a very old record', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.44 }),
  ], { creux: ['upright', 'brush', 'wood'], chant: 'erhu', reponse: { erhu: 'c6 _ a5 _ g5 _ a5 _ | c6 _ _ _ a5 _ g5 _ | a5 _ g5 _ e5 _ d5 _ | g4 _ a4 _ d5 _ _ _' } }),

  air('bouquet-soleil', 'Flame Lily', 'Chimurenga', 132, 0.08, 9500, 'Electric guitars playing what the mbira, the thumb piano of the Shona people, has played for centuries. It comes from Zimbabwe, and so does the flame lily.', [
    l('strat', 'a guitar that learned from a thumb piano', 'strat', 'g4 d5 b4 g4 e5 b4 | g4 e5 c5 g4 e5 c5 | f#4 d5 b4 f#4 d5 a4 | g4 e5 b4 g4 d5 b4', '', { gain: 0.61, room: 0.15, pan: -0.3, decay: 0.3 }),
    l('kalimba', 'and here’s the thumb piano', 'kalimba', 'G C Bm Em', '0.2 1.3 0.2 1.3', { gain: 0.23, room: 0.2, pan: 0.3 }),
    l('bass', 'the bass answers in threes', 'bass', 'g1 . . b1 . d2 | c2 . . e2 . g1 | b1 . . d2 . f#1 | e2 . . b1 . e1', '', { gain: 0.73, lowpass: 600 }),
    l('hat', 'the pulse, split in three', 'hat', 'x.x x.x x.x x.x', '', { gain: 0.22, pan: 0.2 }),
    l('thud', 'feet', 'thud', 'x.. x.. x.. x..', '', { gain: 0.57 }),
    l('shaker', 'gourds full of seeds', 'shaker', 'xxx xxx xxx xxx', '', { gain: 0.08, pan: -0.3 }),
    l('trumpet', 'two horns, straight ahead', 'trumpet', 'd5 _ b4 _ g4 _ | e5 _ _ c5 _ _ | d5 _ b4 _ f#4 _ | g4 _ _ _ . .', '', { gain: 0.51, room: 0.25, pan: 0.1 }),
    l('voice', 'a call from the back', 'voice', '. . . . . . | . . . g4 _ e4 | . . . . . . | . . . b4 _ g4', '', { gain: 0.55, room: 0.35, echo: 0.2 }),
  ], { creux: ['bass', 'hat', 'thud', 'shaker'], chant: 'trumpet', reponse: { trumpet: 'g5 _ _ d5 _ b4 | g5 _ e5 _ c5 _ | f#5 _ _ d5 _ b4 | e5 _ d5 _ b4 _' } }),

  air('bouquet-tulipes', 'An Armful', 'Twee pop', 138, 0.02, 10000, 'Shy, jangly pop from 1980s Britain, sold on flexible plastic discs folded into fanzines. It wears a cardigan and blushes when you clap.', [
    l('strat', 'a jangling guitar in a cardigan', 'strat', 'A E F#m D', '0121 3121 0121 3121', { gain: 0.36, room: 0.15, pan: -0.3 }),
    l('bass', 'the bass knows three notes, all good', 'bass', 'a1 . a1 . a1 . c#2 . | e1 . e1 . e1 . g#1 . | f#1 . f#1 . f#1 . a1 . | d2 . d2 . d2 . c#2 .', '', { gain: 0.74, lowpass: 800 }),
    l('thud', 'a drum kit in a kitchen', 'thud', 'x... ..x. x... ....', '', { gain: 0.65 }),
    l('snap', 'a biscuit tin', 'snap', '.... x... .... x...', '', { gain: 0.62, lowpass: 6000 }),
    l('bells', 'a tambourine that skipped rehearsal', 'bells', 'x.x. x.x. x.x. x.x.', '', { gain: 0.1, pan: 0.3 }),
    l('celesta', 'a toy piano, taken seriously', 'celesta', 'c#5 _ e5 _ a5 _ e5 _ | g#5 _ _ _ e5 _ b4 _ | c#5 _ f#5 _ a5 _ f#5 _ | f#5 _ e5 _ d5 _ _ .', '', { gain: 0.36, room: 0.25, echo: 0.1, pan: 0.2 }),
    l('voice', 'la, la, la', 'voice', 'e4 _ _ _ c#4 _ e4 _ | b4 _ _ _ g#4 _ _ . | a4 _ _ _ f#4 _ a4 _ | a4 _ _ _ _ _ . .', '', { gain: 0.7, room: 0.25 }),
    l('trumpet', 'a trumpet, borrowed from school', 'trumpet', '. . . . . . . . | . . . . . . . . | . . . . . . . . | d5 _ f#5 _ a5 _ _ _', '', { gain: 0.27, room: 0.3, pan: 0.35 }),
  ], { creux: ['bass', 'thud', 'snap', 'bells'], chant: 'celesta', reponse: { celesta: 'a5 _ a5 g#5 a5 _ e5 _ | b5 _ g#5 _ e5 _ _ _ | a5 _ a5 g#5 f#5 _ c#5 _ | d5 _ e5 _ f#5 _ a5 _' } }),

  air('bouquet-prune', 'Plum, Slightly Bruised', 'Broken beat', 118, 0.1, 9000, 'West London, around the year 2000: jazz musicians with samplers, and drums that never fall where you expect. Try to clap along. It’s harder than it sounds.', [
    l('chord', 'chords with a thumb on the wheel', 'chord', 'Abmaj9 Gm7 Cm9 Fm9', 'x..x ..x. ...x .x..', { gain: 0.18, lowpass: 2000, room: 0.2, wobble: 0.6 }),
    l('kick', 'the kick takes the back door', 'kick', 'x..x ...x ..x. ..x.', '', { gain: 0.89 }),
    l('snap', 'the snare arrives early, or late', 'snap', '...x ..x. .... x..x', '', { gain: 0.52, room: 0.15 }),
    l('hat', 'hats, wearing odd socks', 'hat', 'x.xx xx.x .xx. xx.x', '', { gain: 0.19, pan: 0.25 }),
    l('bass', 'a synthesizer bass that can dance', 'bass', 'ab1 . . ab2 . eb2 . g1 | g1 . . g2 . d2 f2 . | c2 . . c3 . g2 . bb1 | f1 . . f2 . c2 eb2 .', '', { gain: 0.76, lowpass: 800 }),
    l('lead', 'a solo, straight from the wrist', 'lead', 'c5 _ eb5 _ . g5 _ f5 | d5 _ _ bb4 _ . . . | eb5 _ g5 _ . bb5 _ g5 | ab5 _ g5 f5 eb5 _ c5 _', '', { gain: 0.6, lowpass: 2600, room: 0.25, echo: 0.25 }),
    l('voice', 'one word, chopped', 'voice', '. . . . . . eb4 . | . . f4 . . . . . | . . . . . . g4 . | . . ab4 . . . . .', '', { gain: 0.77, echo: 0.5, room: 0.3, pan: -0.3 }),
    l('conga', 'warm skin between the machines', 'conga', '..x. .x.. x..x ..x.', '', { gain: 0.22, pan: 0.35 }),
  ], { creux: ['kick', 'snap', 'hat', 'bass'], chant: 'lead', reponse: { lead: 'g5 _ . g5 _ eb5 c5 _ | bb4 _ d5 _ f5 _ _ _ | g5 _ . g5 _ eb5 d5 _ | c5 _ eb5 _ ab5 _ _ _' } }),

  air('bouquet-roses', 'Forty-Eight Petals', 'Lovers rock', 74, 0.1, 8000, 'Reggae for slow dancing, born in London in the 1970s. The bass stays deep, the guitar stays off the beat, and the singer stays in love.', [
    l('organ', 'the organ bubbles underneath', 'organ', 'D Bm7 Em7 A7', '..xx ..xx ..xx ..xx', { gain: 0.15, lowpass: 1300, room: 0.15, pan: 0.25 }),
    l('strat', 'the guitar, always between the beats', 'strat', 'D Bm7 Em7 A7', '..x. ..x. ..x. ..x.', { gain: 0.38, decay: 0.1, highpass: 400, room: 0.2, pan: -0.3 }),
    l('sub', 'a bass as warm as a coat', 'sub', 'd2 . . a1 . f#1 a1 . | b1 . . f#1 . d2 b1 . | e1 . . b1 . g1 b1 . | a1 . . e1 . g1 a1 .', '', { gain: 0.72 }),
    l('thud', 'one drop, on the three', 'thud', '.... .... x... ....', '', { gain: 0.71 }),
    l('rim', 'a stick on the rim, in the same place', 'rim', '.... .... x... ..x.', '', { gain: 0.49, room: 0.3, echo: 0.3 }),
    l('hat', 'soft steps', 'hat', 'x.x. x.x. x.x. x.xx', '', { gain: 0.21, pan: 0.2 }),
    l('voice', 'somebody in love', 'voice', 'f#4 _ a4 _ d5 _ c#5 _ | b4 _ _ _ _ _ . . | g4 _ b4 _ e5 _ d5 _ | c#5 _ _ _ a4 _ . .', '', { gain: 0.81, room: 0.35, echo: 0.25 }),
    l('flute', 'a melodica, more or less', 'flute', '. . . . . . . . | . . . . f#5 _ d5 _ | . . . . . . . . | . . . . e5 _ g5 _', '', { gain: 0.31, room: 0.4, echo: 0.5, pan: 0.3 }),
  ], { creux: ['sub', 'thud', 'rim', 'hat'], chant: 'voice', reponse: { voice: 'd5 _ _ c#5 d5 _ f#5 _ | d5 _ b4 _ _ _ . . | e5 _ _ d5 b4 _ g4 _ | a4 _ _ _ _ _ . .' } }),

  air('bouquet-baies', 'Berry Machine', 'Skweee', 92, 0.1, 7500, 'Funk from Finland and Sweden, made on the simplest synthesizers available. The idea was to squeeze every last drop out of them, and that’s how it got its name.', [
    l('chip', 'a synthesizer, squeezed', 'chip', 'e4 . . g4 . a4 bb4 . | b4 . . a4 . g4 e4 . | e4 . . g4 . a4 bb4 . | d5 . b4 . a4 . g4 .', '', { gain: 0.53, lowpass: 2200, wobble: 0.6, pan: -0.15 }),
    l('kick', 'fat and simple', 'kick', 'x..x .... x.x. ....', '', { gain: 1 }),
    l('clap', 'cold hands', 'clap', '.... x... .... x..x', '', { gain: 0.38, room: 0.1 }),
    l('bass', 'the bass wears rubber boots', 'bass', 'e1 . e2 . . e1 . g1 | a1 . a2 . . a1 . b1 | e1 . e2 . . e1 . g1 | d2 . d2 . . b1 . a1', '', { gain: 0.76, lowpass: 1100 }),
    l('hat', 'frost, sixteen times', 'hat', 'x.xx x.x. x.xx .xxx', '', { gain: 0.18, pan: 0.25 }),
    l('lead', 'a berry rolls off the table', 'lead', 'b4 _ . e5 . . d5 b4 | c#5 _ _ . e5 _ . . | b4 _ . e5 . . g5 e5 | f#5 _ d5 _ a4 _ . .', '', { gain: 0.61, lowpass: 1800, wobble: 0.8, echo: 0.2 }),
    l('stab', 'three berries at once', 'stab', 'Em7 A7 Em7 D', '.... ..x. .... ..x.', { gain: 0.46, lowpass: 1500, echo: 0.3, pan: 0.3 }),
    l('cowbell', 'an elk, probably', 'cowbell', '. . . . e5 . . . | . . . . . . . . | . . . . e5 . g5 . | . . . . . . . .', '', { gain: 0.51, echo: 0.4, room: 0.2, pan: -0.4 }),
  ], { creux: ['kick', 'clap', 'bass', 'hat'], chant: 'lead', reponse: { lead: 'e5 . e5 . g5 _ e5 _ | c#5 . e5 . a5 _ _ _ | e5 . e5 . bb5 _ a5 g5 | f#5 _ a5 _ d5 _ . .' } }),

  air('bouquet-tournesols', 'Picked on the Way Home', 'Cosmic country', 96, 0.1, 9500, 'Country music that looked up one night in 1968 and noticed the stars. A pedal steel, an easy beat and a lot of sky.', [
    l('guitar', 'a guitar on the porch', 'guitar', 'G Cadd9 G D', '0.21 3.21 0.21 3.21', { gain: 0.64, room: 0.15, pan: -0.25 }),
    l('upright', 'one, five, one, five', 'upright', 'g1 . . . d2 . . . | c2 . . . g1 . . . | g1 . . . d2 . . . | d2 . . . a1 . f#1 .', '', { gain: 1.45 }),
    l('brush', 'brushes like a slow train', 'brush', 'x.xx X.xx x.xx X.xx', '', { gain: 0.26, room: 0.15 }),
    l('thud', 'a boot on wood', 'thud', 'x... .... x... ....', '', { gain: 0.73 }),
    l('slide', 'a steel guitar draws the horizon', 'slide', 'b4 _ _ d5 _ _ g5 _ | e5 _ _ _ c5 _ _ _ | d5 _ _ b4 _ _ g4 _ | a4 _ _ _ f#4 _ _ .', '', { gain: 0.7, room: 0.5, echo: 0.25, pan: 0.15 }),
    l('harmonica', 'a harmonica, two fields away', 'harmonica', '. . . . . . . . | . . . . g4 _ e4 _ | . . . . . . . . | . . . . f#4 _ a4 _', '', { gain: 0.66, room: 0.5, echo: 0.3, pan: 0.35 }),
    l('piano', 'a saloon piano, on its best behavior', 'piano', '. . d5 . . b4 . . | . . e5 . . c5 . . | . . d5 . . g5 . . | . . a4 . f#4 . . .', '', { gain: 0.53, room: 0.25, pan: 0.3 }),
  ], { creux: ['upright', 'brush', 'thud'], chant: 'slide', reponse: { slide: 'g5 _ _ _ f#5 _ d5 _ | e5 _ _ g5 _ _ _ _ | b4 _ _ _ d5 _ g5 _ | f#5 _ _ _ d5 _ _ .' } }),
]);
