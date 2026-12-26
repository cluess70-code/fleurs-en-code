// Les musiques des animaux : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('animaux', ({ l, air }) => [
  air('savane', 'Everyone at the Waterhole', 'Benga', 138, 0.04, 10000, 'Fast, bright guitar music from Kenya, where the bass runs as quickly as the melody. Halfway through, the guitars take over. That’s when you gallop.', [
    l('strat', 'a guitar with zebra stripes', 'strat', 'g5 d5 b4 d5 g5 . d5 . | e5 c5 g4 c5 e5 . c5 . | f#5 d5 a4 d5 f#5 . d5 . | g5 d5 b4 d5 b5 . g5 .', '', { gain: 0.53, room: 0.12, pan: -0.3 }),
    l('bass', 'a bass that outruns lions', 'bass', 'g1 . b1 d2 . g1 b1 d2 | c2 . e2 g2 . c2 e2 g2 | d2 . f#2 a2 . d2 f#2 a1 | g1 . b1 d2 . g2 d2 b1', '', { gain: 0.64, lowpass: 800 }),
    l('thud', 'hooves', 'thud', 'x... x... x... x...', '', { gain: 0.61 }),
    l('hat', 'tails and flies', 'hat', '..x. ..xx ..x. ..xx', '', { gain: 0.18, pan: 0.25 }),
    l('snap', 'birds take off', 'snap', '.... ..x. .... x..x', '', { gain: 0.41, room: 0.12 }),
    l('agogo', 'a bottle and a spoon', 'agogo', 'x.x. xx.x .x.x x.x.', '', { gain: 0.46, pan: 0.35 }),
    l('voice', 'a call across the plain', 'voice', 'd5 _ _ b4 _ _ g4 _ | e5 _ _ c5 _ _ _ . | f#5 _ _ d5 _ _ a4 _ | b4 _ _ _ _ _ . .', '', { gain: 0.66, room: 0.3, echo: 0.15 }),
    l('strat2', 'a second guitar, late for the water', 'strat', 'G C D G', '..xx .x.. ..xx .x..', { gain: 0.25, room: 0.12, pan: 0.35, decay: 0.12 }),
  ], { creux: ['bass', 'thud', 'hat', 'snap', 'agogo'], chant: 'voice', reponse: { voice: 'g5 _ g5 _ d5 _ b4 _ | g5 _ e5 _ c5 _ _ _ | a5 _ f#5 _ d5 _ a4 _ | g4 _ b4 _ d5 _ _ _' } }),

  air('dragon', 'Command the Rain', 'Darksynth', 108, 0, 8000, 'Horror films and arcade machines from the 1980s, rebuilt with more teeth. The bass growls in sixteenth notes and the moon does the lighting.', [
    l('reese', 'a growl in sixteenth notes', 'reese', 'e1 e1 c1 d1', 'xxxx xxxx xxxx xxxx', { gain: 0.51, lowpass: 700, drive: 0.5, duck: 0.4 }),
    l('kick', 'scales hitting stone', 'kick', 'x... x... x... x...', '', { gain: 1.09 }),
    l('snap', 'a snare the size of a gate', 'snap', '.... x... .... x...', '', { gain: 0.7, room: 0.6 }),
    l('hat', 'sparks', 'hat', 'x.x. xxx. x.x. x.xx', '', { gain: 0.16, pan: 0.25 }),
    l('arp', 'an arcade machine, possessed', 'arp', 'Em Em C D', '0121 3121 0121 3121', { gain: 0.36, lowpass: 2000, decay: 0.16, echo: 0.3, pan: -0.3 }),
    l('lead', 'the dragon crosses the moon', 'lead', 'e5 _ _ _ g5 _ f#5 _ | e5 _ _ _ b4 _ _ _ | c5 _ _ _ e5 _ g5 _ | f#5 _ _ _ d5 _ _ _', '', { gain: 0.28, lowpass: 2800, drive: 0.3, room: 0.4, echo: 0.25 }),
    l('choir', 'priests, or an old keyboard', 'choir', 'Em Em C D', 'x___ ____ ____ ____', { gain: 0.2, room: 0.6 }),
    l('taiko', 'thunder', 'taiko', 'x... .... .... .... | .... .... ..x. xoxo', '', { gain: 0.36, room: 0.4 }),
  ], { creux: ['kick', 'snap', 'hat', 'taiko'], chant: 'lead', reponse: { lead: 'b5 _ _ _ g5 _ e5 _ | b5 _ a5 _ g5 _ _ _ | c6 _ _ _ g5 _ e5 _ | a5 _ _ _ f#5 _ d5 _' } }),

  air('lion', 'Roar in Five Notes', 'Ethio-jazz', 94, 0.12, 7500, 'Addis Ababa around 1970: jazz horns and vibraphone on Ethiopian scales, five notes with a strange gravity. A lion wore the crown on the flag at the time.', [
    l('upright', 'a bass that prowls', 'upright', 'c2 . . g1 . ab1 g1 . | c2 . . db2 . c2 g1 . | c2 . . g1 . ab1 g1 . | f1 . . g1 . ab1 b1 .', '', { gain: 1.06 }),
    l('mallet', 'a vibraphone in the heat', 'mallet', 'c5 . db5 . f5 . g5 . | ab5 . g5 . f5 . db5 . | c5 . db5 . f5 . g5 . | f5 . db5 . c5 . . .', '', { gain: 0.3, decay: 0.9, room: 0.35, wobble: 0.3, pan: -0.25 }),
    l('thud', 'paws', 'thud', 'x..x ..x. x... ..x.', '', { gain: 0.63 }),
    l('snap', 'a snare with an accent', 'snap', '.... x..x .x.. x...', '', { gain: 0.45, room: 0.15 }),
    l('conga', 'dry grass', 'conga', 'x.x. .xx. x.x. .xX.', '', { gain: 0.22, pan: 0.3, room: 0.15 }),
    l('organ', 'a smoky organ', 'organ', 'Cm Dbmaj7 Cm Fm', '..x. ..x. .... x_..', { gain: 0.17, lowpass: 1500, wobble: 0.8, room: 0.2, pan: 0.25 }),
    l('sax', 'the mane', 'sax', 'g4 _ ab4 _ c5 _ _ _ | db5 _ c5 _ ab4 _ g4 _ | g4 _ ab4 _ c5 _ f5 _ | db5 _ _ c5 _ _ . .', '', { gain: 0.63, room: 0.25, echo: 0.1 }),
  ], { creux: ['upright', 'thud', 'snap', 'conga'], chant: 'sax', reponse: { sax: 'g5 _ _ f5 db5 _ c5 _ | f5 _ _ db5 c5 _ ab4 _ | c5 _ db5 _ f5 _ g5 _ | ab5 _ g5 f5 _ db5 c5 _' } }),

  air('renard', 'Mouse Under the Snow', 'Indietronica', 104, 0, 10000, 'A band that recorded in a bedroom and invited the computer to join. Soft voice, small beats, a melody that puts its ears up.', [
    l('celesta', 'paw prints', 'celesta', 'b4 . e5 . g5 . . f#5 | . e5 . . b4 . . . | a4 . e5 . c5 . . e5 | . f#5 . . d5 . . .', '', { gain: 0.3, room: 0.3, echo: 0.25, pan: -0.25 }),
    l('kick', 'a heartbeat under a coat', 'kick', 'x... ..x. x... ..x.', '', { gain: 0.79, lowpass: 1500 }),
    l('rim', 'a twig snaps', 'rim', '.... x..x .... x...', '', { gain: 0.45, room: 0.2, pan: 0.2 }),
    l('hat', 'dry snow', 'hat', 'x.xx x.xx x.xx x.xx', '', { gain: 0.16, pan: 0.3 }),
    l('bass', 'a warm burrow', 'bass', 'e2 e2 a1 d2', 'x.x_ ..x. x.x_ ..xx', { gain: 0.74, lowpass: 480 }),
    l('voice', 'a voice you could hold in one hand', 'voice', 'g4 _ _ b4 _ _ e5 _ | d5 _ b4 _ _ _ . . | c5 _ _ b4 _ _ a4 _ | a4 _ f#4 _ _ _ . .', '', { gain: 0.83, room: 0.25, echo: 0.2 }),
    l('strat', 'a clean guitar by the window', 'strat', 'Em Em Am D', '..0. 2..1 ..3. 1.2.', { gain: 0.46, room: 0.3, echo: 0.25, pan: 0.3 }),
    l('pad', 'the birches', 'pad', 'Em9 Em9 Am9 Dadd9', 'x___ ____ ____ ____', { gain: 0.11, lowpass: 1100, highpass: 180, room: 0.45 }),
  ], { creux: ['kick', 'rim', 'hat', 'bass'], chant: 'voice', reponse: { voice: 'e5 _ _ d5 e5 _ g5 _ | f#5 _ d5 _ b4 _ _ _ | e5 _ _ c5 a4 _ c5 _ | d5 _ _ _ f#5 _ _ _' } }),

  air('paon', 'No Blue in the Feathers', 'Raga rock', 112, 0.04, 8500, 'Rock bands met the sitar around 1965 and never quite recovered. One chord, one drone, and a tail that opens a little wider every four bars.', [
    l('sitar', 'the drone that holds the tail', 'sitar', 'd3 . a3 . d4 . a3 .', '', { gain: 0.24, room: 0.25, pan: -0.35 }),
    l('thud', 'the drummer nods', 'thud', 'x... x.x. ..x. x...', '', { gain: 0.61 }),
    l('snap', 'and tosses his hair', 'snap', '.... x... .... x.xx', '', { gain: 0.47, room: 0.15 }),
    l('tabla', 'small drums, quick fingers', 'tabla', 'o.xx x.x. o.x. xxx.', '', { gain: 0.26, pan: 0.3, room: 0.15 }),
    l('bass', 'the bass stays home', 'bass', 'd2 . d2 . . d2 c2 . | d2 . d2 . . a1 c2 . | d2 . d2 . . d2 c2 . | g1 . g1 . . a1 c2 .', '', { gain: 0.75, lowpass: 700 }),
    l('sitar2', 'the feathers open', 'sitar', 'd5 . e5 f#5 . a5 g5 f#5 | e5 . f#5 e5 d5 . c5 . | d5 . f#5 a5 . c6 b5 a5 | g5 . f#5 e5 d5 . . .', '', { gain: 0.59, room: 0.3, echo: 0.2, pan: 0.15 }),
    l('strat', 'a twelve-string, almost', 'strat', 'D D C G', 'x.xx .x.x x.xx .xx.', { gain: 0.1, room: 0.2, wobble: 0.6, pan: -0.25, drive: 0.2 }),
    l('organ', 'incense', 'organ', 'D D C G', 'x___ ____ ____ ____', { gain: 0.07, lowpass: 1400, wobble: 1, room: 0.3, pan: 0.3 }),
  ], { creux: ['thud', 'snap', 'tabla', 'bass'], chant: 'sitar2', reponse: { sitar2: 'a5 . b5 c6 . b5 a5 . | f#5 . g5 a5 . f#5 e5 . | d6 . c6 a5 . g5 f#5 . | e5 . g5 f#5 e5 . d5 .' } }),

  air('chouette', 'Who', 'Crime jazz', 122, 0.16, 7500, 'The sound of 1950s detective shows: a walking bass, a cool vibraphone, and brass that jumps out of the dark. The owl saw everything and is asking the questions.', [
    l('upright', 'someone is being followed', 'upright', 'c2 . eb2 . f2 . f#2 . | g2 . f2 . eb2 . d2 . | c2 . eb2 . f2 . f#2 . | g2 . g1 . ab1 . b1 .', '', { gain: 1.29 }),
    l('ride', 'a hat, a coat, a streetlight', 'ride', 'x..x x.xx x..x x.xx', '', { gain: 0.14, pan: 0.3 }),
    l('snap', 'fingers', 'snap', '.... x... .... x...', '', { gain: 0.46, room: 0.25, lowpass: 5000 }),
    l('mallet', 'a cool vibraphone, eyes half closed', 'mallet', '. . g5 . eb5 . c5 . | . . . bb4 . . . . | . . g5 . gb5 f5 eb5 . | . . . . d5 . . .', '', { gain: 0.34, decay: 0.9, room: 0.35, wobble: 0.4, pan: -0.25 }),
    l('brush', 'shoes on wet stone', 'brush', '..x. x.x. ..x. x.xx', '', { gain: 0.3, room: 0.15 }),
    l('trumpet', 'the brass jumps out', 'trumpet', 'c5 _ eb5 . gb5 _ f5 . | eb5 _ c5 . . . . . | c5 _ eb5 . gb5 _ g5 . | b4 _ _ _ d5 _ _ .', '', { gain: 0.82, room: 0.3 }),
    l('piano', 'an alibi, not very solid', 'piano', 'Cm6 Cm6 Cm6 G7b9', '.x.. ..x. .... .x..', { gain: 0.29, room: 0.2, pan: 0.25 }),
    l('clarinet', 'the owl', 'clarinet', '. . . . . . . . | . . . . . . c4 _ | . . . . . . . . | . . . . . c4 . c4', '', { gain: 0.82, room: 0.6, echo: 0.3 }),
  ], { creux: ['upright', 'ride', 'snap', 'brush'], chant: 'trumpet', reponse: { trumpet: 'g5 _ _ . gb5 _ _ . | f5 _ eb5 c5 _ . . . | a5 _ _ g5 _ eb5 _ . | ab5 g5 f5 d5 b4 _ _ .' } }),

  air('panda', 'Bamboo Break', 'Lo-fi hip hop', 78, 0.2, 5000, 'Dusty drums, sleepy chords, and nothing that asks for your attention. Made for homework, rain and meals that last fourteen hours.', [
    l('chord', 'sleepy chords', 'chord', 'Cmaj9 Am9 Dm9 G9', 'x_.. ..x_ ...x ..x.', { gain: 0.17, lowpass: 1200, wobble: 1, room: 0.2 }),
    l('thud', 'a drum with its mouth full', 'thud', 'x... ..x. .xx. ....', '', { gain: 0.69 }),
    l('snap', 'crunch', 'snap', '.... x... .... x...', '', { gain: 0.61, late: 0.025, lowpass: 5000, room: 0.12 }),
    l('hat', 'leaves', 'hat', 'x.xx x.x. xxx. x.xx', '', { gain: 0.4, pan: 0.2, late: 0.01 }),
    l('sub', 'a round belly', 'sub', 'c2 _ . . g1 . c2 . | a1 _ . . e2 . a1 . | d2 _ . . a1 . d2 . | g1 _ . . d2 . b1 .', '', { gain: 0.69 }),
    l('guzheng', 'a guzheng, sampled from a dream', 'guzheng', 'g5 . e5 . d5 . . e5 | c5 . . . a4 . . . | a5 . g5 . e5 . . d5 | d5 . . . b4 . . .', '', { gain: 0.79, room: 0.3, echo: 0.25, wobble: 0.5, pan: 0.15 }),
    l('crackle', 'crumbs', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.38 }),
    l('flute', 'a bamboo that whistles', 'flute', '. . . . . . . . | . . . . e5 _ g5 _ | . . . . . . . . | . . . . d5 _ _ _', '', { gain: 0.23, room: 0.4, echo: 0.3, pan: -0.3, wobble: 0.5 }),
  ], { creux: ['thud', 'snap', 'hat', 'sub'], chant: 'guzheng', reponse: { guzheng: 'e5 g5 . a5 . . g5 . | e5 . c5 . . . . . | d5 e5 . a5 . . c6 . | b5 . g5 . d5 . . .' } }),

  air('elephant', 'No Bones, Only Muscle', 'Amapiano', 112, 0.08, 9000, 'From the townships of South Africa: jazz chords, a shaker that never rests, and the log drum, a bass that swings like a trunk. It’s in no hurry at all.', [
    l('shaker', 'dry grass, everywhere', 'shaker', 'x.xX x.xX x.xX x.xX', '', { gain: 0.1, pan: 0.25 }),
    l('chord', 'chords, wide as the plain', 'chord', 'Fm9 Dbmaj9 Bbm9 C7', 'x..x ..x. .x.. x...', { gain: 0.22, lowpass: 2200, room: 0.3 }),
    l('kick', 'soft, heavy feet', 'kick', 'x... x... x... x...', '', { gain: 0.87, lowpass: 1400 }),
    l('logdrum', 'the log drum swings', 'logdrum', 'f1 . . f2 . . c2 f1 . . eb2 . . f1 . ab1 | db2 . . db3 . . ab2 db2 . . . . f2 . eb2 . | bb1 . . bb2 . . f2 bb1 . . ab2 . . bb1 . db2 | c2 . . c3 . . g2 c2 . . e2 . g2 . . .', '', { gain: 0.55 }),
    l('rim', 'a beak on a tusk', 'rim', '...x ..x. .... x.x.', '', { gain: 0.36, pan: -0.3, room: 0.2 }),
    l('snap', 'ears', 'snap', '.... ...x .... x...', '', { gain: 0.36, room: 0.3 }),
    l('piano', 'a piano in the evening light', 'piano', 'c5 . . ab4 . . g4 . | ab4 . . f4 . . . . | db5 . . bb4 . . ab4 . | g4 . bb4 . c5 . e5 .', '', { gain: 0.76, room: 0.35, echo: 0.25, pan: 0.15 }),
    l('pad', 'dust, lit from behind', 'pad', 'Fm9 Dbmaj9 Bbm9 C7', 'x___ ____ ____ ____', { gain: 0.09, lowpass: 900, highpass: 170, room: 0.5 }),
  ], { creux: ['shaker', 'kick', 'logdrum', 'rim', 'snap'], chant: 'piano', reponse: { piano: 'f5 . eb5 . c5 . . . | db5 . c5 . ab4 . f4 . | f5 . db5 . bb4 . . . | e5 . g5 . bb5 . . .' } }),

  air('ara', 'Side by Side', 'Tropicália', 116, 0.06, 9000, 'Brazil, 1968: samba, electric guitars and orchestras thrown together by young people in loud shirts. The parrot approves of the shirts.', [
    l('guitar', 'a samba guitar, winking', 'guitar', 'D6 B7 Em7 A7', 'x.x. .x.x .x.x x.x.', { gain: 0.28, room: 0.15, pan: -0.25 }),
    l('thud', 'a big drum in the street', 'thud', '..x. x... ..x. X...', '', { gain: 0.55 }),
    l('shaker', 'a hundred matchboxes', 'shaker', 'x.xx x.xx x.xx x.xx', '', { gain: 0.09, pan: 0.3 }),
    l('agogo', 'two bells arguing', 'agogo', 'x.x. .xx. x.x. .x.x', '', { gain: 0.56, pan: -0.35 }),
    l('bass', 'a bass in a loud shirt', 'bass', 'd2 . a1 d2 . f#2 a1 . | b1 . f#1 b1 . d#2 f#1 . | e1 . b1 e1 . g1 b1 . | a1 . e2 a1 . g1 e1 .', '', { gain: 0.69, lowpass: 700 }),
    l('strat', 'fuzz, because it’s 1968', 'strat', '. . f#5 . a5 . f#5 . | . . . . d#5 _ . . | . . g5 . b5 . g5 . | . . . . c#5 _ . .', '', { gain: 0.1, drive: 0.8, lowpass: 3000, room: 0.25, pan: 0.3 }),
    l('voice', 'a singer with feathers', 'voice', 'a4 _ f#4 a4 _ b4 _ a4 | f#4 _ _ _ a4 _ _ _ | g4 _ e4 g4 _ b4 _ d5 | c#5 _ _ _ _ _ . .', '', { gain: 0.87, room: 0.25, echo: 0.1 }),
    l('flute', 'its other half, on the next branch', 'flute', '. . . . . . . . | . . b5 a5 f#5 _ . . | . . . . . . . . | . . a5 g5 e5 _ . .', '', { gain: 0.36, room: 0.35, pan: 0.35 }),
  ], { creux: ['thud', 'shaker', 'agogo', 'bass'], chant: 'voice', reponse: { voice: 'd5 _ d5 c#5 d5 _ f#5 _ | d#5 _ _ b4 _ _ _ . | e5 _ e5 d5 e5 _ g5 _ | e5 _ c#5 _ a4 _ _ .' } }),

  air('chat', 'Six Times Less Light', 'Acid jazz', 104, 0.16, 9000, 'London around 1990: jazz records, funk drums and very narrow sunglasses worn after dark. This one walks along the wall as if it owned the building.', [
    l('upright', 'a bass on soft paws', 'upright', 'g1 . . g2 . f2 . d2 | c2 . . c3 . bb2 . g2 | g1 . . g2 . f2 . d2 | eb2 . d2 . a1 . d2 .', '', { gain: 0.99 }),
    l('thud', 'a jump from the wall', 'thud', 'x..x ..x. ..x. ....', '', { gain: 0.69 }),
    l('snap', 'the landing', 'snap', '.... x..x .x.. x..x', '', { gain: 0.53, room: 0.1 }),
    l('hat', 'whiskers', 'hat', 'x.xx x.xx x.xx x.x.', '', { gain: 0.16, pan: 0.25 }),
    l('organ', 'an organ that purrs', 'organ', 'Gm7 C9 Gm7 D7', '...x ..x. .x.. x...', { gain: 0.19, lowpass: 2200, wobble: 0.7, room: 0.15, pan: -0.25 }),
    l('flute', 'a tail, thinking', 'flute', 'd5 _ f5 g5 . f5 d5 _ | e5 _ _ c5 . . . . | d5 _ f5 g5 . bb5 a5 g5 | f#5 _ _ a5 _ _ . .', '', { gain: 0.59, room: 0.25, echo: 0.15, pan: 0.15 }),
    l('strat', 'a guitar, licking its paw', 'strat', 'Gm7 C9 Gm7 D7', '.x.x x.x. .x.x x...', { gain: 0.17, decay: 0.1, highpass: 500, pan: 0.35 }),
    l('conga', 'rooftops', 'conga', '..x. .x.x ..x. x.x.', '', { gain: 0.18, pan: -0.35, room: 0.12 }),
  ], { creux: ['upright', 'thud', 'snap', 'hat', 'conga'], chant: 'flute', reponse: { flute: 'g5 . g5 bb5 _ g5 f5 d5 | e5 g5 _ bb5 _ _ . . | d6 _ bb5 g5 _ f5 g5 _ | a5 _ f#5 _ c5 _ d5 _' } }),
]);
