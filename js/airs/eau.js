// Les musiques de l'eau : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('eau', ({ l, air }) => [
  air('barriere', 'Clownfish Phase', 'Pulse minimalism', 120, 0, 10000, 'Short patterns, repeated until they start to shimmer. New York composers built whole evenings this way in the 1970s: listen to how the marimbas slowly change places.', [
    l('marimba', 'a pattern of eight, a small fish', 'marimba', 'e5 g5 b4 e5 d5 g4 b4 d5', '', { gain: 0.33, room: 0.25, pan: -0.4 }),
    l('marimba2', 'the same school, swimming in twelve', 'marimba', 'b4 e5 g4 b4 d5 e5 g4 b4 d5 b4 e5 d5', '', { gain: 0.26, room: 0.25, pan: 0.4 }),
    l('mallet', 'longer waves underneath', 'mallet', 'Em9 Cmaj7 G D', '0.2. 1.2. 3.1. 2.1.', { gain: 0.2, decay: 0.6, room: 0.3 }),
    l('upright', 'the reef', 'upright', 'e2 . . . b1 . e2 . | c2 . . . g1 . c2 . | g1 . . . d2 . g1 . | d2 . . . a1 . d2 .', '', { gain: 0.92 }),
    l('shaker', 'small shrimps, crackling', 'shaker', 'xxxx xxxx xxxx xxxx', '', { gain: 0.05, pan: 0.2 }),
    l('clarinet', 'a clarinet swells and leaves', 'clarinet', 'b4 _ _ _ _ _ _ _ | g4 _ _ _ _ _ _ _ | d5 _ _ _ _ _ _ _ | a4 _ _ _ _ _ _ _', '', { gain: 0.51, room: 0.4 }),
    l('choir', 'a turtle passes above', 'choir', 'g4 _ _ _ _ _ _ _ | e5 _ _ _ _ _ _ _ | b4 _ _ _ _ _ _ _ | f#4 _ _ _ _ _ _ _', '', { gain: 0.33, room: 0.55, pan: -0.15 }),
    l('thud', 'a slow tide', 'thud', 'x... .... x... ....', '', { gain: 0.6 }),
  ], { creux: ['upright', 'shaker', 'thud'], chant: 'clarinet', reponse: { clarinet: 'e5 _ _ _ _ _ _ _ | e5 _ _ _ _ _ _ _ | b4 _ _ _ d5 _ _ _ | d5 _ _ _ f#5 _ _ _' } }),

  air('baleine', 'Heard from Very Far Away', 'Drone', 60, 0, 5500, 'Music made of one long note and whatever grows on it. Nothing hurries and nothing ends, which suits an animal whose song crosses hundreds of kilometers.', [
    l('cello', 'one note, as wide as the sea', 'cello', 'd2 _ _ _ _ _ _ _', '', { gain: 0.34, room: 0.6, wobble: 0.5 }),
    l('pad', 'the light, far above', 'pad', 'Dsus2 Dsus2 Gm6 Dsus2', 'x___ ____ ____ ____', { gain: 0.14, lowpass: 600, highpass: 90, room: 0.7, wobble: 0.4 }),
    l('sub', 'pressure', 'sub', 'd1 _ _ _ _ _ _ _', '', { gain: 0.5 }),
    l('whistle', 'the whale', 'whistle', 'a3 _ _ d4 _ _ _ _ | . . . . . . . . | bb3 _ _ g3 _ _ _ _ | . . a3 _ d3 _ _ _', '', { gain: 0.28, room: 0.8, echo: 0.55, wobble: 0.5 }),
    l('whistle2', 'her calf, a little higher', 'whistle', '. . . . . . . . | . . a4 _ d5 _ _ . | . . . . . . . . | . . . . . . e5 _', '', { gain: 0.16, room: 0.8, echo: 0.6, pan: 0.3 }),
    l('wind', 'currents', 'wind', 'a4 _ _ _ _ _ _ _ | d5 _ _ _ _ _ _ _', '', { gain: 0.5, room: 0.4, pan: -0.2 }),
    l('glass', 'plankton', 'glass', '. . . . a5 . . . | . . . . . . . . | . d6 . . . . . . | . . . . . . e6 .', '', { gain: 0.39, room: 0.8, echo: 0.6, pan: 0.3 }),
  ], { creux: ['sub'], chant: 'whistle', reponse: { whistle: 'd4 _ _ _ _ _ a4 _ | _ _ f4 _ _ _ . . | g4 _ _ _ d4 _ _ _ | . . e4 _ a3 _ _ _' } }),

  air('tortue', 'A Beach She Remembers', 'Ambient dub', 76, 0.06, 6500, 'Reggae’s echo chamber with the reggae washed out. Bass, space and delays that keep coming back, as she does, to the same beach.', [
    l('pad', 'warm, shallow water', 'pad', 'Am9 Am9 Dm9 Dm9', 'x___ ____ ____ ____', { gain: 0.15, lowpass: 750, highpass: 130, room: 0.55, wobble: 0.4 }),
    l('sub', 'a bass with a shell', 'sub', 'a1 . . e1 . a1 . . | . . a1 . c2 . e2 . | d2 . . a1 . d2 . . | . . d2 . c2 . a1 .', '', { gain: 0.78 }),
    l('thud', 'the third beat only', 'thud', '.... .... x... ....', '', { gain: 0.72 }),
    l('rim', 'one tap, forty echoes', 'rim', '.... x... .... ....', '', { gain: 0.47, room: 0.4, echo: 0.75, pan: 0.2 }),
    l('stab', 'a chord thrown overboard', 'stab', 'Am7 Am7 Dm7 Dm7', '..x. .... .... .... | .... .... ..x. ....', { gain: 0.46, lowpass: 1000, echo: 0.75, room: 0.4, pan: -0.25 }),
    l('kalimba', 'her tracks in the sand', 'kalimba', 'e5 . . c5 . . a4 . | . . . . . . . . | f5 . . d5 . . a4 . | . . . . c5 . b4 .', '', { gain: 0.66, room: 0.5, echo: 0.5, pan: 0.2 }),
    l('shaker', 'surf', 'shaker', 'x... x.x. x... x.x.', '', { gain: 0.11, room: 0.3 }),
    l('flute', 'a gull with a melodica', 'flute', '. . . . . . . . | . . . . e5 _ _ g5 | . . . . . . . . | . . . . f5 _ e5 _', '', { gain: 0.28, room: 0.5, echo: 0.6, pan: 0.3 }),
  ], { creux: ['sub', 'thud', 'rim', 'shaker'], chant: 'kalimba', reponse: { kalimba: 'a5 . . e5 . . c5 . | . . e5 . . . . . | a5 . . f5 . . d5 . | . . c5 . d5 . e5 .' } }),

  air('vague', 'Tsunami Twist', 'Eleki', 162, 0, 9500, 'When electric guitars reached Japan in the mid-1960s, a whole generation answered with surf rock in local scales. Plenty of reverb, no fear.', [
    l('strat', 'a guitar standing on a board', 'strat', 'a4 a4 c5 c5 b4 b4 a4 a4 f4 f4 a4 a4 e4 e4 e4 e4 | f4 f4 a4 a4 b4 b4 c5 c5 e5 e5 c5 c5 b4 b4 a4 a4 | d5 d5 c5 c5 a4 a4 f4 f4 a4 a4 c5 c5 a4 a4 a4 a4 | b4 b4 g#4 g#4 e4 e4 g#4 g#4 b4 b4 d5 d5 b4 b4 b4 b4', '', { gain: 0.32, room: 0.55, pan: -0.15 }),
    l('bass', 'the bass runs down the beach', 'bass', 'a1 . a1 . c2 . e2 . | f1 . f1 . a1 . c2 . | d2 . d2 . f2 . a1 . | e1 . e1 . g#1 . b1 .', '', { gain: 0.74, lowpass: 900 }),
    l('thud', 'the drummer paddles', 'thud', 'x..x ..x. x..x ..x.', '', { gain: 0.47 }),
    l('snap', 'and stands up', 'snap', '.... x..x .... x...', '', { gain: 0.54, room: 0.25 }),
    l('ride', 'spray', 'ride', 'x.x. x.x. x.x. x.x.', '', { gain: 0.06, pan: 0.3 }),
    l('strat2', 'a second guitar, chopping', 'strat', 'Am F Dm E', '..x. ..x. ..x. ..x.', { gain: 0.2, room: 0.45, decay: 0.1, pan: 0.35 }),
    l('trumpet', 'the wave itself', 'trumpet', 'e5 _ _ _ _ _ c5 _ | a4 _ _ _ _ _ _ . | f5 _ _ _ _ _ d5 _ | e5 _ _ _ g#5 _ _ _', '', { gain: 0.49, room: 0.4, pan: 0.1 }),
    l('taiko', 'the volcano, in the back', 'taiko', 'x... .... .... .... | x... .... ..o. o.o.', '', { gain: 0.44, room: 0.3 }),
  ], { creux: ['bass', 'thud', 'snap', 'ride', 'taiko'], chant: 'trumpet', reponse: { trumpet: 'a5 _ _ _ e5 _ _ _ | f5 _ _ _ c5 _ _ _ | d5 _ _ _ f5 _ a5 _ | g#5 _ _ _ e5 _ _ _' } }),

  air('recif', 'Coral Avenue', 'Steelpan jazz', 118, 0.12, 10000, 'Trinidad’s steel drums were first hammered out of old oil barrels. Here they play jazz chords, with a bass player who has clearly been swimming.', [
    l('steel', 'a pan, shining', 'steel', 'C6 Am7 Dm7 G7', '0.2. 13.2 .1.3 2.4.', { gain: 0.29, room: 0.2, pan: -0.25 }),
    l('upright', 'the bass walks on the seabed', 'upright', 'c2 . e2 . g2 . a2 . | a1 . c2 . e2 . g2 . | d2 . f2 . a2 . c3 . | g1 . b1 . d2 . f2 .', '', { gain: 0.86 }),
    l('thud', 'a flip of the tail', 'thud', 'x... x..x x... x..x', '', { gain: 0.52 }),
    l('rim', 'coral, clicking', 'rim', '..x. .x.. ..x. x...', '', { gain: 0.31, pan: 0.3 }),
    l('conga', 'a crab on congas', 'conga', '..x. x.xx ..x. x.x.', '', { gain: 0.21, pan: -0.35, room: 0.15 }),
    l('shaker', 'bubbles', 'shaker', 'x.xx x.xx x.xx x.xx', '', { gain: 0.05, pan: 0.3 }),
    l('steel2', 'the tenor pan takes a solo', 'steel', 'g5 . e5 g5 . a5 g5 . | e5 . c5 . . e5 . . | f5 . d5 f5 . a5 c6 . | b5 . g5 . f5 . d5 .', '', { gain: 0.5, room: 0.3, echo: 0.15, pan: 0.2 }),
    l('piano', 'a hotel piano, half submerged', 'piano', 'C6 Am7 Dm7 G7', '.x.. x.x. ..x. .x..', { gain: 0.18, room: 0.2, pan: 0.15 }),
  ], { creux: ['upright', 'thud', 'rim', 'conga', 'shaker'], chant: 'steel2', reponse: { steel2: 'c6 . g5 . e5 g5 c6 . | c6 . a5 . g5 . e5 . | a5 . f5 . d5 f5 a5 . | g5 . f5 . d5 . b4 .' } }),

  air('dauphin', 'Half a Brain Awake', 'Liquid funk', 172, 0, 10000, 'The warm side of drum and bass: very fast drums, very slow chords. Your feet hear one tempo and your head hears the other, exactly like sleeping dolphins.', [
    l('pad', 'chords with the sun behind them', 'pad', 'Fmaj9 Fmaj9 Em9 Em9 Dm9 Dm9 Am9 Am9', 'x___ ____ ____ ____', { gain: 0.16, lowpass: 1600, highpass: 180, room: 0.45 }),
    l('thud', 'a broken beat, sprinting', 'thud', 'x... .... ..x. ....', '', { gain: 0.83 }),
    l('snap', 'two and four, twice as fast', 'snap', '.... x... .... x..x | .... x..x .x.. x...', '', { gain: 0.49, room: 0.12 }),
    l('hat', 'foam', 'hat', 'x.x. x.x. x.x. x.xx', '', { gain: 0.14, pan: 0.25 }),
    l('reese', 'a bass that swims underneath', 'reese', 'f1 _ _ _ _ _ c2 _ | f1 _ _ _ . . . . | e1 _ _ _ _ _ b1 _ | e1 _ _ _ . . . . | d2 _ _ _ _ _ a1 _ | d2 _ _ _ . . . . | a1 _ _ _ _ _ e2 _ | a1 _ _ _ . . g1 _', '', { gain: 0.51, lowpass: 420 }),
    l('chord', 'an electric piano, jumping', 'chord', 'Fmaj9 Fmaj9 Em9 Em9 Dm9 Dm9 Am9 Am9', 'x... ..x. ..x. .... | ..x. .... x... ....', { gain: 0.18, lowpass: 2600, room: 0.3, echo: 0.25, pan: -0.2 }),
    l('voice', 'a voice over the bow', 'voice', 'c5 _ _ _ _ _ a4 _ | c5 _ _ _ e5 _ _ _ | d5 _ _ _ _ _ b4 _ | g4 _ _ _ _ _ . . | f4 _ _ _ a4 _ c5 _ | e5 _ _ _ d5 _ _ _ | c5 _ _ _ _ _ _ _ | . . . . . . . .', '', { gain: 0.62, room: 0.45, echo: 0.35 }),
    l('flute', 'clicks and whistles', 'flute', '. . . . . . . . | . . . . g5 . a5 . | . . . . . . . . | . . . . b5 . g5 .', '', { gain: 0.36, room: 0.5, echo: 0.5, pan: 0.35 }),
  ], { creux: ['thud', 'snap', 'hat', 'reese'], chant: 'voice', reponse: { voice: 'e5 _ _ _ g5 _ _ _ | e5 _ _ _ c5 _ _ _ | b4 _ _ _ d5 _ _ _ | g5 _ _ _ f#5 _ _ _ | f5 _ _ _ _ _ e5 _ | d5 _ _ _ a4 _ _ _ | c5 _ _ _ e5 _ _ _ | e5 _ _ _ _ _ . .' } }),

  air('pieuvre', 'Three Hearts, Eight Arms', 'Detroit electro', 130, 0, 9000, 'Machine funk from Detroit in the 1980s and 90s, obsessed with the deep sea. The drums are square, the bass is blue-blooded, and the melody changes color.', [
    l('kick', 'the first heart', 'kick', 'x..x .... ..x. ....', '', { gain: 1.02 }),
    l('snare', 'the second heart', 'snare', '.... x... .... x...', '', { gain: 0.66, room: 0.12 }),
    l('hat', 'suckers on glass', 'hat', 'xxxx x.xx xxxx x.xx', '', { gain: 0.11, pan: 0.25 }),
    l('acid', 'eight arms, one bass line', 'acid', 'c2 . c2 eb2 . c2 . c3 . c2 g1 . bb1 . c2 . | c2 . c2 eb2 . c2 . gb2 . f2 eb2 . bb1 . c2 .', '', { gain: 1.03, lowpass: 420, squelch: 8, decay: 0.18 }),
    l('chip', 'ink', 'chip', 'g5 . . eb5 . . c5 . | g5 . . eb5 . . db5 . | g5 . . eb5 . . c5 . | gb5 . . eb5 . . c5 .', '', { gain: 0.37, lowpass: 2600, echo: 0.4, pan: -0.3 }),
    l('strings', 'the cave lights up', 'strings', 'Cm Dbmaj7 Cm Gdim', 'x___ ____ ____ ____', { gain: 0.12, lowpass: 2000, highpass: 250, room: 0.4 }),
    l('lead', 'it reaches for something shiny', 'lead', 'c5 _ _ _ eb5 _ g5 _ | f5 _ _ _ db5 _ _ _ | eb5 _ _ _ c5 _ g4 _ | bb4 _ _ _ db5 _ _ _', '', { gain: 0.51, lowpass: 1800, echo: 0.35, room: 0.3, wobble: 0.4 }),
    l('clap', 'the third heart', 'clap', '.... .... ..x. ...x', '', { gain: 0.23, room: 0.3, pan: 0.3 }),
  ], { creux: ['kick', 'snare', 'hat', 'acid', 'clap'], chant: 'lead', reponse: { lead: 'g5 _ _ _ _ _ eb5 _ | ab5 _ _ _ f5 _ db5 _ | g5 _ _ _ _ _ c5 _ | bb4 _ db5 _ e5 _ g5 _' } }),

  air('koi', 'Gold Scales', 'Wa-jazz', 108, 0.16, 8500, 'Jazz as Tokyo played it around 1970, on its own terms. A koto takes the place of the guitar and nobody asks permission.', [
    l('upright', 'a bass circling the pond', 'upright', 'd2 . . a1 . c2 d2 . | d2 . . f2 . a2 g2 . | g1 . . d2 . f2 g2 . | a1 . . e2 . g2 a2 .', '', { gain: 1.08 }),
    l('ride', 'light on scales', 'ride', 'x..x x.x. x..x x.x.', '', { gain: 0.1, pan: 0.3, room: 0.15 }),
    l('brush', 'a tail turns', 'brush', '.... x..x .... x.x.', '', { gain: 0.37, room: 0.15 }),
    l('koto', 'a koto that has heard some records', 'koto', 'd5 . f5 g5 . a5 . f5 | . . a5 . c6 . a5 . | g5 . bb5 a5 . g5 . f5 | . . e5 . g5 . e5 .', '', { gain: 0.58, room: 0.3, echo: 0.15, pan: -0.25 }),
    l('piano', 'the pianist feeds the fish', 'piano', 'Dm9 Dm9 Gm9 Am7', '..x. .x.. ...x ..x.', { gain: 0.27, room: 0.2, pan: 0.2 }),
    l('thud', 'a soft landing', 'thud', 'x... ...x ..x. ....', '', { gain: 0.56 }),
    l('sax', 'a saxophone, just below the surface', 'sax', 'a4 _ c5 d5 _ _ f5 _ | e5 d5 _ c5 a4 _ _ . | bb4 _ d5 f5 _ _ a5 _ | g5 e5 _ c5 _ a4 _ .', '', { gain: 0.66, room: 0.3, echo: 0.12 }),
    l('shakuhachi', 'a breath, for the oldest carp', 'shakuhachi', '. . . . . . . . | . . . . . . d5 _ | _ _ _ _ . . . . | . . . . . . . .', '', { gain: 0.55, room: 0.6, echo: 0.4, pan: -0.3 }),
  ], { creux: ['upright', 'ride', 'brush', 'thud'], chant: 'sax', reponse: { sax: 'f5 _ _ _ e5 d5 c5 _ | a4 _ _ c5 d5 _ _ _ | d5 _ f5 _ a5 _ bb5 _ | a5 _ g5 e5 _ _ . .' } }),

  air('hippocampe', 'Hold On to Something', 'Wonky', 84, 0.18, 7500, 'Hip hop that lost its balance in the mid-2000s and decided it felt good. Synthesizers lean, drums stumble, and somehow nobody falls over.', [
    l('chip', 'a melody, seasick', 'chip', 'g5 . . eb5 f5 . d5 . | bb4 . . d5 eb5 . . . | c5 . . eb5 g5 . f5 . | d5 . . . a4 . f#4 .', '', { gain: 0.49, lowpass: 2200, wobble: 1, echo: 0.25, pan: -0.2 }),
    l('thud', 'a kick that swayed', 'thud', 'x..x .... .xx. ....', '', { gain: 0.7 }),
    l('snap', 'a snare holding on to seaweed', 'snap', '.... x... .... x...', '', { gain: 0.61, late: 0.03, room: 0.15 }),
    l('hat', 'bubbles, late', 'hat', 'x.xx .xx. xx.x x.xx', '', { gain: 0.21, late: 0.012, pan: 0.3 }),
    l('boom', 'a bass from the trench', 'boom', 'g1 _ _ . . g1 . . | eb1 _ _ . . bb1 . . | c2 _ _ . . c2 . . | d2 _ _ . . a1 . .', '', { gain: 0.57 }),
    l('chord', 'chords, leaning on the current', 'chord', 'Gm9 Ebmaj9 Cm9 D7', 'x_.x __.. .x_. ....', { gain: 0.16, lowpass: 1600, wobble: 1, room: 0.2 }),
    l('lead', 'a tail, curling', 'lead', 'd5 _ _ _ c5 bb4 _ _ | g4 _ bb4 _ _ _ . . | eb5 _ _ _ d5 c5 _ _ | a4 _ _ _ c5 _ d5 _', '', { gain: 0.54, lowpass: 1500, wobble: 1, echo: 0.3 }),
    l('harp', 'the little one, following', 'harp', '. . . . d5 g5 bb5 . | . . . . . . . . | . . . . c5 eb5 g5 . | . . . . . . . .', '', { gain: 0.8, room: 0.4, echo: 0.35, pan: 0.35 }),
  ], { creux: ['thud', 'snap', 'hat', 'boom'], chant: 'lead', reponse: { lead: 'g5 _ _ f5 _ d5 _ _ | bb4 _ _ d5 _ f5 _ _ | g5 _ _ eb5 _ c5 _ _ | f#5 _ _ _ d5 _ _ _' } }),

  air('meduse', 'No Brain, No Heart, No Bones', 'Dub techno', 118, 0, 5500, 'Berlin in the 1990s: one chord dropped into a very long echo, over a kick you feel more than you hear. It moves like something made almost entirely of water.', [
    l('stab', 'one chord, dissolving', 'stab', 'Fm9 Fm9 Fm9 Fm9', '..x. .... ..x. .... | ...x .... .... ..x.', { gain: 0.41, lowpass: 900, echo: 0.8, room: 0.5, decay: 0.3, pan: -0.15 }),
    l('kick', 'a pulse behind the glass', 'kick', 'x... x... x... x...', '', { gain: 0.93, lowpass: 700 }),
    l('hat', 'plankton, off the beat', 'hat', '..x. ..x. ..x. ..x.', '', { gain: 0.27, room: 0.25, pan: 0.2 }),
    l('crackle', 'salt', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.18 }),
    l('sub', 'the weight of the water', 'sub', 'f1 . . . . f1 . . | . . f1 . . . ab1 . | f1 . . . . f1 . . | . . f1 . eb1 . . .', '', { gain: 0.71 }),
    l('pad', 'the umbrella opens, slowly', 'pad', 'Fm9 Fm9 Dbmaj7 Dbmaj7', 'x___ ____ ____ ____', { gain: 0.17, lowpass: 700, highpass: 150, room: 0.7, wobble: 0.6, duck: 0.4 }),
    l('rim', 'a tentacle brushes something', 'rim', '.... ..x. .... .... | .x.. .... .... x...', '', { gain: 0.25, echo: 0.75, room: 0.4, pan: 0.35 }),
    l('wind', 'the deep', 'wind', 'c5 _ _ _ _ _ _ _ | ab4 _ _ _ _ _ _ _', '', { gain: 0.49, room: 0.5, wobble: 0.4 }),
  ], { creux: ['kick', 'hat', 'sub'], chant: 'pad', reponse: { pad: 'Fm9 Abmaj7 Dbmaj7 Ebsus4' } }),
]);
