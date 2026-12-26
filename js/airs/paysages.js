// Les musiques des paysages : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('paysages', ({ l, air }) => [
  air('montblanc', '4,806 Meters', 'Holy minimalism', 60, 0, 8000, 'Very few notes, very well chosen. This quiet, sacred-sounding music came out of Eastern Europe in the 1970s, and it leaves room around every sound, like snow.', [
    l('piano', 'one note, then its shadow', 'piano', 'a4 . . . e5 . . . | c5 . . . a4 . . . | b4 . . . g4 . . . | a4 . . . . . . .', '', { gain: 0.79, room: 0.7, echo: 0.15 }),
    l('strings', 'a staircase of violins', 'strings', 'e5 _ _ _ d5 _ _ _ | c5 _ _ _ _ _ _ _ | b4 _ _ _ d5 _ _ _ | c5 _ _ _ a4 _ _ _', '', { gain: 0.37, lowpass: 2400, room: 0.6 }),
    l('cello', 'the glacier, underneath', 'cello', 'a2 _ _ _ _ _ _ _ | f2 _ _ _ _ _ _ _ | g2 _ _ _ _ _ _ _ | a2 _ _ _ _ _ _ _', '', { gain: 0.71, room: 0.5 }),
    l('choir', 'the summit', 'choir', 'a4 _ _ _ _ _ _ _ | f4 _ _ _ a4 _ _ _ | g4 _ _ _ b4 _ _ _ | a4 _ _ _ _ _ _ _', '', { gain: 0.79, room: 0.8 }),
    l('churchbell', 'a bell, down in the valley', 'churchbell', 'a3 _ _ _ _ _ _ _ | . . . . . . . . | . . . . . . . . | . . . . . . . .', '', { gain: 0.81, room: 0.7 }),
    l('horn', 'an alpine horn, answering itself', 'horn', '. . . . . . . . | . . . . . . . . | . . d4 _ g4 _ _ _ | e4 _ _ _ _ _ . .', '', { gain: 0.7, room: 0.8, echo: 0.5, pan: 0.3 }),
    l('wind', 'thin air', 'wind', 'e6 _ _ _ _ _ _ _ | d6 _ _ _ _ _ _ _', '', { gain: 0.33, room: 0.4 }),
  ], { creux: [], chant: 'choir', reponse: { choir: 'e5 _ _ _ _ _ _ _ | f5 _ _ _ e5 _ _ _ | d5 _ _ _ b4 _ _ _ | c5 _ _ _ _ _ _ _' } }),

  air('fuji', 'Harbor Lights, Snow Line', 'Enka', 74, 0, 7500, 'Japanese ballads about harbors, sake and people who left. The singer bends each long note until it aches, and the band waits politely.', [
    l('guitar', 'a guitar in a small bar', 'guitar', 'Am Dm E7 Am', '0.21 2.1. 0.21 2.1.', { gain: 0.91, room: 0.25, pan: -0.25 }),
    l('upright', 'slow footsteps', 'upright', 'a1 . . . e2 . . . | d2 . . . a1 . . . | e2 . . . b1 . . . | a1 . . . e1 . . .', '', { gain: 1.39 }),
    l('brush', 'a paper door slides', 'brush', 'x... o... x... o...', '', { gain: 0.3, room: 0.25 }),
    l('thud', 'and closes', 'thud', 'x... .... x... ....', '', { gain: 0.71 }),
    l('violin', 'a melody that aches on purpose', 'violin', 'e5 _ _ _ f5 e5 c5 _ | a4 _ _ b4 c5 _ _ _ | b4 _ _ _ c5 b4 g#4 _ | a4 _ _ _ _ _ . .', '', { gain: 0.78, room: 0.4, echo: 0.15 }),
    l('shamisen', 'three strings and a sigh', 'shamisen', '. . . . . . a4 e5 | . . . . . . d5 a4 | . . . . . . b4 e5 | . . . . c5 b4 a4 .', '', { gain: 0.52, room: 0.25, pan: 0.3 }),
    l('sax', 'last train, platform two', 'sax', '. . . . . . . . | f4 _ _ _ a4 _ _ _ | . . . . . . . . | . . . . e5 _ c5 _', '', { gain: 0.38, room: 0.5, echo: 0.3, pan: 0.2 }),
    l('strings', 'snow on the summit', 'strings', 'Am Dm E7 Am', 'x___ ____ ____ ____', { gain: 0.15, lowpass: 1900, highpass: 250, room: 0.45 }),
  ], { creux: ['upright', 'brush', 'thud'], chant: 'violin', reponse: { violin: 'a5 _ _ _ f5 _ e5 _ | f5 _ _ e5 c5 _ a4 _ | b4 _ e5 _ f5 _ e5 _ | c5 b4 a4 _ _ _ . .' } }),

  air('kilimandjaro', 'Snow on the Equator', 'Muziki wa dansi', 122, 0.06, 9500, 'Tanzanian dance bands from the 1960s onward: three guitars weaving around each other for ten minutes if necessary. Stand still if you can.', [
    l('strat', 'the first guitar draws a line', 'strat', 'c5 . e5 g5 . e5 c5 . | c5 . f5 a5 . f5 c5 . | b4 . d5 g5 . d5 b4 . | c5 . e5 g5 . e5 d5 .', '', { gain: 0.65, room: 0.15, pan: -0.35 }),
    l('strat2', 'the second one colors it in', 'strat', '. g4 . e4 . g4 . e4 | . a4 . f4 . a4 . f4 | . g4 . d4 . g4 . d4 | . g4 . e4 . g4 . e4', '', { gain: 0.69, room: 0.15, pan: 0.35 }),
    l('bass', 'a bass with a wide smile', 'bass', 'c2 . . g1 . c2 e2 . | f1 . . c2 . f2 c2 . | g1 . . d2 . g1 b1 . | c2 . . g1 . e1 g1 .', '', { gain: 0.74, lowpass: 600 }),
    l('thud', 'dancing shoes', 'thud', 'x... x... x... x...', '', { gain: 0.59 }),
    l('rim', 'a stick, in charge of everything', 'rim', 'x..x ..x. ..x. x...', '', { gain: 0.36, pan: 0.2 }),
    l('hat', 'dust in the headlights', 'hat', '..x. ..x. ..x. ..x.', '', { gain: 0.26, pan: -0.2 }),
    l('conga', 'the back row', 'conga', '..xx ..x. ..xx .xx.', '', { gain: 0.21, pan: 0.3, room: 0.12 }),
    l('trumpet', 'two trumpets, one breath', 'trumpet', 'g5 _ _ e5 _ _ c5 _ | a5 _ _ _ f5 _ _ _ | g5 _ _ d5 _ _ b4 _ | c5 _ _ _ _ _ . .', '', { gain: 0.48, room: 0.3, pan: 0.1 }),
  ], { creux: ['bass', 'thud', 'rim', 'hat', 'conga'], chant: 'trumpet', reponse: { trumpet: 'e5 _ g5 _ c6 _ _ g5 | a5 _ _ c6 _ _ a5 _ | b5 _ g5 _ d5 _ _ g5 | e5 _ _ _ _ _ . .' } }),

  air('mer', 'Seventy-One Percent', 'Morna', 84, 0.04, 8500, 'The slow song of Cape Verde, ten islands where almost everyone misses somebody across the ocean. A small guitar, a violin, and no hurry to feel better.', [
    l('guitar', 'a guitar on the harbor wall', 'guitar', 'Em Am B7 Em', 'x.21 2.13 x.21 2.13', { gain: 0.61, room: 0.2, pan: -0.2 }),
    l('ukulele', 'a cavaquinho, small and bright', 'ukulele', 'Em Am B7 Em', '..x. xx.x ..x. xx.x', { gain: 0.5, room: 0.15, pan: 0.35 }),
    l('upright', 'the hull', 'upright', 'e1 . . b1 . . e2 . | a1 . . e2 . . a1 . | b1 . . f#1 . . b1 . | e1 . . b1 . . g1 .', '', { gain: 1.36 }),
    l('shaker', 'foam along the hull', 'shaker', 'x..x x.x. x..x x.x.', '', { gain: 0.13, pan: -0.3 }),
    l('violin', 'a violin looks back at the coast', 'violin', 'b4 _ _ _ g4 _ e4 _ | c5 _ _ b4 a4 _ _ _ | f#4 _ a4 _ d#5 _ c5 _ | b4 _ _ _ _ _ . .', '', { gain: 0.75, room: 0.35, echo: 0.15 }),
    l('clarinet', 'a clarinet, already at sea', 'clarinet', '. . . . . . . . | . . . . e4 _ a4 _ | . . . . . . . . | g4 _ f#4 _ e4 _ _ _', '', { gain: 0.43, room: 0.35, pan: 0.25 }),
    l('thud', 'a wave, once in a while', 'thud', 'x... .... ..x. ....', '', { gain: 0.68, room: 0.2 }),
  ], { creux: ['upright', 'shaker', 'thud'], chant: 'violin', reponse: { violin: 'e5 _ _ d#5 e5 _ g5 _ | e5 _ _ c5 _ _ a4 _ | b4 _ d#5 _ f#5 _ a5 _ | g5 _ _ _ e5 _ _ .' } }),

  air('amazonie', 'Oil Town Saturday', 'Chicha', 100, 0.06, 9000, 'In the 1960s and 70s, Peruvian bands plugged cumbia into surf guitars and cheap organs, and the Amazon got its own psychedelic music. It smells of gasoline and mango.', [
    l('strat', 'a guitar with a jungle inside', 'strat', 'e5 . g5 a5 . g5 e5 . | d5 . e5 d5 . b4 a4 . | c5 . d5 e5 . d5 c5 . | b4 . d5 b4 . a4 g4 .', '', { gain: 0.59, room: 0.35, echo: 0.25, wobble: 0.5, pan: -0.2 }),
    l('bass', 'the bass, one two-three, one two-three', 'bass', 'a1 . . . e2 . a2 . | a1 . . . c2 . e2 . | f1 . . . c2 . f2 . | g1 . . . d2 . g2 .', '', { gain: 0.81, lowpass: 700 }),
    l('shaker', 'the scraper', 'shaker', 'x.xx x.xx x.xx x.xx', '', { gain: 0.1, pan: 0.3, tune: 0.8 }),
    l('thud', 'the riverboat’s engine', 'thud', 'x... x... x... x...', '', { gain: 0.67 }),
    l('conga', 'rain on a tin roof', 'conga', '..x. .xX. ..x. .xx.', '', { gain: 0.27, pan: -0.3, room: 0.15 }),
    l('agogo', 'a cowbell on the dock', 'agogo', 'x... x... x... x.x.', '', { gain: 0.47, pan: 0.35 }),
    l('organ', 'a small organ, sweating', 'organ', 'a4 _ c5 _ e5 _ _ d5 | c5 _ _ _ a4 _ _ _ | a4 _ c5 _ f5 _ _ e5 | d5 _ _ _ b4 _ _ _', '', { gain: 0.34, lowpass: 2800, wobble: 0.9, room: 0.2 }),
    l('flute', 'two macaws, on schedule', 'flute', '. . . . . . . . | . . . . . . e6 c6 | . . . . . . . . | . . . . . . d6 b5', '', { gain: 0.24, room: 0.5, echo: 0.5, pan: 0.4 }),
  ], { creux: ['bass', 'shaker', 'thud', 'conga', 'agogo'], chant: 'organ', reponse: { organ: 'e5 e5 _ d5 e5 _ g5 _ | a5 _ _ g5 e5 _ _ _ | f5 f5 _ e5 f5 _ a5 _ | g5 _ _ e5 d5 _ b4 _' } }),

  air('sahara', 'Three Quarters Rock', 'Desert blues', 94, 0.1, 8500, 'Tuareg guitar music, called tishoumaren. The songs were passed around on cassettes across the desert, and the rhythm is close to a camel’s walk.', [
    l('strat', 'a guitar with sand in the strings', 'strat', 'a3 . e4 g4 . a4 g4 e4 | a3 . d4 e4 . g4 e4 d4 | a3 . e4 g4 . a4 c5 a4 | g3 . d4 e4 . d4 c4 a3', '', { gain: 0.33, drive: 0.25, room: 0.15, pan: -0.2 }),
    l('thud', 'a camel, walking', 'thud', 'x..x ..x. x..x ..x.', '', { gain: 0.63 }),
    l('clap', 'everyone around the fire', 'clap', '...x ..x. ...x ..x.', '', { gain: 0.32, room: 0.12, pan: 0.3 }),
    l('frame', 'a drum made from a wooden bowl', 'frame', 'x.o. ..oo x.o. .oo.', '', { gain: 0.38, room: 0.15 }),
    l('strat2', 'the second guitar holds the ground', 'strat', 'A5 A5 A5 G5', 'x.xx .xx. x.xx .xx.', { gain: 0.13, drive: 0.35, lowpass: 2200, pan: 0.3 }),
    l('bass', 'one note is plenty', 'bass', 'a1 . . a1 . a1 . g1 | a1 . . a1 . e1 . g1 | a1 . . a1 . a1 . c2 | g1 . . g1 . e1 . g1', '', { gain: 0.66, lowpass: 450 }),
    l('voice', 'a voice, and the others answer', 'voice', 'e4 _ g4 _ a4 _ _ _ | g4 _ e4 _ d4 _ _ . | a4 _ c5 _ a4 _ g4 _ | e4 _ _ _ _ _ . .', '', { gain: 0.87, room: 0.25, echo: 0.15 }),
    l('wind', 'evening wind over the dunes', 'wind', 'e5 _ _ _ _ _ _ _ | d5 _ _ _ _ _ _ _', '', { gain: 0.4, room: 0.3 }),
  ], { creux: ['thud', 'clap', 'frame', 'bass'], chant: 'voice', reponse: { voice: 'c5 _ _ a4 c5 _ d5 _ | e5 _ _ d5 c5 _ a4 _ | c5 _ _ a4 g4 _ e4 _ | d4 _ e4 _ g4 _ _ _' } }),

  air('canyon', 'Layer by Layer', 'Desert noir', 92, 0.06, 8000, 'Border music at sundown: a twanging guitar, mariachi trumpets seen through dust, and brushes that keep walking. Somebody in this song is not coming back.', [
    l('strat', 'a guitar with long shadows', 'strat', 'e3 . b3 e4 . g4 b4 . | c3 . g3 c4 . e4 g4 . | a3 . e4 a4 . c5 e5 . | b3 . f#4 b4 . a4 f#4 .', '', { gain: 0.69, room: 0.55, wobble: 0.8, pan: -0.2 }),
    l('brush', 'brushes that keep walking', 'brush', 'x.xx X.xx x.xx X.xx', '', { gain: 0.3, room: 0.15 }),
    l('upright', 'the river at the bottom', 'upright', 'e1 . . . b1 . e2 . | c2 . . . g1 . c2 . | a1 . . . e1 . a1 . | b1 . . . f#1 . b1 .', '', { gain: 1.37 }),
    l('thud', 'a rock falls, far away', 'thud', 'x... .... ..x. ....', '', { gain: 0.76, room: 0.4 }),
    l('trumpet', 'trumpets, two miles off', 'trumpet', 'b4 _ _ e5 _ _ g5 _ | g5 _ f#5 _ e5 _ _ _ | e5 _ _ c5 _ _ a4 _ | b4 _ _ _ d#5 _ _ _', '', { gain: 0.61, room: 0.6, echo: 0.25 }),
    l('whistle', 'somebody whistles to feel braver', 'whistle', '. . . . . . . . | . . . . . . e5 _ | _ _ c5 _ a4 _ _ _ | . . . . . . . .', '', { gain: 0.35, room: 0.7, echo: 0.4, pan: 0.3 }),
    l('churchbell', 'a mission bell', 'churchbell', 'e4 _ _ _ _ _ _ _ | . . . . . . . . | . . . . . . . . | . . . . . . . .', '', { gain: 0.44, room: 0.6, pan: 0.35 }),
    l('strings', 'heat', 'strings', 'Em C Am B7', 'x___ ____ ____ ____', { gain: 0.11, lowpass: 1500, highpass: 250, room: 0.45 }),
  ], { creux: ['brush', 'upright', 'thud'], chant: 'trumpet', reponse: { trumpet: 'g5 _ _ f#5 g5 _ b5 _ | g5 _ _ _ e5 _ _ _ | a5 _ _ g5 e5 _ c5 _ | f#5 _ _ _ b4 _ _ _' } }),

  air('fjord', 'Seven Sisters', 'Nordic jazz', 70, 0, 9000, 'Jazz with the smoke removed. Musicians in Oslo swapped the nightclub for a mountain in the 1970s, and the echo became part of the band.', [
    l('piano', 'a piano, with a view', 'piano', 'Dm9 Bbmaj7 Fadd9 C', '0..2 ..3. .1.. 4...', { gain: 0.76, room: 0.55, echo: 0.15, pan: -0.15 }),
    l('upright', 'deep, cold water', 'upright', 'd2 _ _ _ . a1 . . | bb1 _ _ _ . f1 . . | f1 _ _ _ . c2 . . | c2 _ _ _ . g1 . .', '', { gain: 1.55, room: 0.25 }),
    l('ride', 'a waterfall, listened to politely', 'ride', 'x..x x... x.x. x...', '', { gain: 0.13, room: 0.4, pan: 0.3 }),
    l('brush', 'gravel', 'brush', '.... o... .... o...', '', { gain: 0.17, room: 0.35 }),
    l('sax', 'a saxophone facing the cliff', 'sax', 'a4 _ _ _ _ c5 d5 _ | f5 _ _ _ d5 _ _ _ | c5 _ _ _ _ a4 g4 _ | g4 _ _ _ _ _ . .', '', { gain: 0.61, room: 0.8, echo: 0.4 }),
    l('violin', 'a fiddle with extra strings', 'violin', '. . . . . . . . | d5 _ _ _ _ _ _ _ | . . . . . . . . | c5 _ _ _ e5 _ _ _', '', { gain: 0.3, room: 0.6, pan: 0.3 }),
    l('pad', 'fog, seven hundred meters of it', 'pad', 'Dm9 Bbmaj7 Fadd9 C', 'x___ ____ ____ ____', { gain: 0.15, lowpass: 900, highpass: 150, room: 0.6 }),
  ], { creux: ['upright', 'ride', 'brush'], chant: 'sax', reponse: { sax: 'd5 _ _ _ f5 _ a5 _ | g5 _ _ f5 _ _ d5 _ | a5 _ _ _ g5 _ c5 _ | e5 _ _ _ _ _ . .' } }),

  air('halong', 'Descending Dragon', 'Vietnamese bolero', 78, 0.04, 7000, 'Saigon’s slow songs from the 1950s and 60s, half Latin rhythm, half rainy evening. A one-stringed instrument slides between the notes like a boat between the islands.', [
    l('guitar', 'a guitar and a bolero', 'guitar', 'Am F Dm E7', 'x.xx x.x. x.xx x.x.', { gain: 0.41, room: 0.2, pan: -0.25 }),
    l('upright', 'an oar', 'upright', 'a1 . . . e2 . a1 . | f1 . . . c2 . f1 . | d2 . . . a1 . d2 . | e1 . . . b1 . e2 .', '', { gain: 1.45 }),
    l('conga', 'a slow hand on the drum', 'conga', 'x..x x.x. x..x x.xx', '', { gain: 0.26, room: 0.2, pan: 0.3 }),
    l('wood', 'drops in a cave', 'wood', '..x. .... ..x. ..x.', '', { gain: 0.73, room: 0.5, pan: -0.35 }),
    l('danbau', 'one string, a hundred notes', 'danbau', 'e5 _ _ c5 d5 _ e5 _ | c5 _ _ a4 _ _ _ . | f5 _ _ d5 e5 _ f5 _ | e5 _ _ _ _ _ . .', '', { gain: 0.73, room: 0.45, echo: 0.25, pan: 0.1 }),
    l('dizi', 'a bamboo flute on the next junk', 'dizi', '. . . . . . . . | . . . . f5 _ a5 _ | . . . . . . . . | . . b4 _ d5 _ e5 _', '', { gain: 0.63, room: 0.55, echo: 0.3, pan: 0.35 }),
    l('strings', 'mist, coming in', 'strings', 'Am F Dm E7', 'x___ ____ ____ ____', { gain: 0.14, lowpass: 1600, highpass: 220, room: 0.5 }),
    l('thud', 'the hull against the rock', 'thud', 'x... .... x... ....', '', { gain: 0.72 }),
  ], { creux: ['upright', 'conga', 'wood', 'thud'], chant: 'danbau', reponse: { danbau: 'a5 _ _ g5 e5 _ _ _ | f5 _ _ e5 c5 _ _ _ | d5 _ e5 _ f5 _ a5 _ | g#5 _ _ _ e5 _ _ .' } }),

  air('iguazu', 'The Devil’s Throat', 'Chamamé', 96, 0, 9500, 'An accordion dance from the northeast of Argentina, where the falls are. Two beats and three beats run side by side the whole time, like water around a rock.', [
    l('accordion', 'the accordion pours itself out', 'accordion', 'a4 c5 e5 a5 e5 c5 | b4 d5 g5 b5 g5 d5 | c5 e5 a5 c6 a5 e5 | g#4 b4 e5 g#5 e5 b4', '', { gain: 0.44, room: 0.15, pan: -0.15 }),
    l('guitar', 'a guitar in three', 'guitar', 'Am G F E7', '.xx .xx .xx .xx', { gain: 0.42, room: 0.15, pan: 0.3 }),
    l('upright', 'and a bass in two', 'upright', 'a1 . . e2 . . | g1 . . d2 . . | f1 . . c2 . . | e1 . . b1 . .', '', { gain: 1.41 }),
    l('harp', '275 waterfalls', 'harp', 'Am G F E7', '012 345 432 101', { gain: 0.62, room: 0.3, pan: -0.35 }),
    l('thud', 'the rock', 'thud', 'x.. ... x.. ...', '', { gain: 0.74 }),
    l('clap', 'boots and palms', 'clap', '... x.. ... x.x', '', { gain: 0.34, room: 0.2, pan: 0.25 }),
    l('violin', 'a cry, the kind that starts the dancing', 'violin', 'e5 _ _ a5 _ g5 | d5 _ _ g5 _ _ | c5 _ f5 a5 _ f5 | e5 _ _ _ _ .', '', { gain: 0.62, room: 0.35 }),
  ], { creux: ['upright', 'thud', 'clap'], chant: 'violin', reponse: { violin: 'c6 _ b5 a5 _ e5 | b5 _ a5 g5 _ d5 | a5 _ g5 f5 _ c5 | b4 _ d5 e5 _ _' } }),
]);
