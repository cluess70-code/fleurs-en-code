// Les musiques de la nuit : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('nuit', ({ l, air }) => [
  air('metropole', 'Fifteen Thousand Windows', 'Italo disco', 120, 0, 9500, 'Milan, 1983: drum machines, romantic synthesizers and accents nobody bothered to hide. Made for driving around a lit-up city without needing to arrive.', [
    l('bass', 'a bass on the ring road', 'bass', 'a1 a2 a1 a2 a1 a2 a1 a2 | f1 f2 f1 f2 f1 f2 f1 f2 | g1 g2 g1 g2 g1 g2 g1 g2 | e1 e2 e1 e2 e1 e2 g1 g2', '', { gain: 0.56, lowpass: 1000, duck: 0.3 }),
    l('kick', 'streetlights, evenly spaced', 'kick', 'x... x... x... x...', '', { gain: 0.93 }),
    l('clap', 'two and four, in white jackets', 'clap', '.... x... .... x...', '', { gain: 0.45, room: 0.2 }),
    l('hat', 'traffic', 'hat', '..x. ..x. ..x. ..xx', '', { gain: 0.24, pan: 0.2 }),
    l('arp', 'windows turning on', 'arp', 'Am F G Em', '0.12 .2.1 3.21 .2.1', { gain: 0.36, lowpass: 2200, decay: 0.18, echo: 0.35, pan: -0.3 }),
    l('strings', 'the skyline', 'strings', 'Am F G Em', 'x___ ____ ____ ____', { gain: 0.12, lowpass: 2600, highpass: 260, room: 0.35, duck: 0.3 }),
    l('lead', 'a love story with an accent', 'lead', 'e5 _ _ d5 c5 _ d5 _ | c5 _ _ a4 _ _ _ . | b4 _ _ c5 d5 _ g5 _ | e5 _ _ _ b4 _ _ _', '', { gain: 0.62, lowpass: 2800, room: 0.3, echo: 0.3 }),
    l('tom', 'a fill at the red light', 'tom', '.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... ..x. xx.x', '', { gain: 0.17, room: 0.3 }),
  ], { creux: ['bass', 'kick', 'clap', 'hat'], chant: 'lead', reponse: { lead: 'a5 _ g5 _ e5 _ c5 _ | a5 _ g5 _ f5 _ _ _ | g5 _ f5 _ d5 _ b4 _ | e5 _ _ g5 _ _ b5 _' } }),

  air('lanternes', 'Warm Air Rises', 'Chillstep', 140, 0, 8500, 'The gentle cousin of dubstep. The beat still falls only once per bar, but the big speakers are gone and somebody opened a window.', [
    l('guzheng', 'the first lantern', 'guzheng', 'Bbmaj7 Bbmaj7 F F Gm7 Gm7 Eb F', '0.2. 3... 1.2. ....', { gain: 0.28, room: 0.45, echo: 0.4, pan: -0.2 }),
    l('pad', 'the river, reflecting everything', 'pad', 'Bbmaj7 Bbmaj7 F F Gm7 Gm7 Eb F', 'x___ ____ ____ ____', { gain: 0.15, lowpass: 1100, highpass: 160, room: 0.55, wobble: 0.3 }),
    l('kick', 'one step', 'kick', 'x... .... .... ....', '', { gain: 1.11, lowpass: 1800 }),
    l('snap', 'and one answer', 'snap', '.... .... x... ....', '', { gain: 0.59, room: 0.65 }),
    l('hat', 'small flames', 'hat', 'x.x. x.xx x.x. xxx.', '', { gain: 0.12, pan: 0.25 }),
    l('sub', 'the whole city, breathing in', 'sub', 'bb1 _ _ _ _ _ _ _ | bb1 _ _ _ . . d2 _ | f1 _ _ _ _ _ _ _ | f1 _ _ _ . . a1 _ | g1 _ _ _ _ _ _ _ | g1 _ _ _ . . bb1 _ | eb2 _ _ _ _ _ _ _ | f1 _ _ _ _ _ _ _', '', { gain: 0.59 }),
    l('choir', 'hundreds of them, together', 'choir', 'f5 _ _ _ d5 _ _ _ | bb4 _ _ _ _ _ _ _ | c5 _ _ _ a4 _ _ _ | f4 _ _ _ _ _ _ _ | d5 _ _ _ bb4 _ _ _ | g4 _ _ _ bb4 _ _ _ | bb4 _ _ _ g4 _ _ _ | a4 _ _ _ c5 _ _ _', '', { gain: 0.63, room: 0.6, echo: 0.2 }),
    l('musicbox', 'a wish, folded inside', 'musicbox', '. . . . d6 . f6 . | . . . . . . . . | . . . . c6 . a5 . | . . . . . . . . | . . . . bb5 . d6 . | . . . . . . . . | . . . . g5 . bb5 . | . . . . c6 . . .', '', { gain: 0.38, room: 0.6, echo: 0.5, pan: 0.35 }),
  ], { creux: ['kick', 'snap', 'hat', 'sub'], chant: 'choir', reponse: { choir: 'bb5 _ _ _ a5 _ _ _ | f5 _ _ _ d5 _ _ _ | a5 _ _ _ f5 _ _ _ | c5 _ _ _ _ _ _ _ | bb5 _ _ _ g5 _ _ _ | d5 _ _ _ f5 _ _ _ | g5 _ _ _ eb5 _ _ _ | f5 _ _ _ a5 _ _ _' } }),

  air('chateau', 'A Shy Ghost', 'Dungeon synth', 76, 0, 5000, 'Medieval fantasies recorded on cheap keyboards in the 1990s, often in Norwegian bedrooms. The castle is made of cardboard, and that’s exactly why it works.', [
    l('pipeorgan', 'the organ nobody has tuned', 'pipeorgan', 'd4 _ _ f4 a4 _ _ _ | bb3 _ _ d4 f4 _ _ _ | g3 _ _ bb3 d4 _ _ _ | a3 _ _ c#4 e4 _ _ _', '', { gain: 0.48, room: 0.45, wobble: 0.7 }),
    l('choir', 'monks, 8-bit', 'choir', 'Dm Bb Gm A', 'x___ ____ ____ ____', { gain: 0.19, room: 0.6 }),
    l('frame', 'torches along the corridor', 'frame', 'x... ..x. x... x.x.', '', { gain: 0.31, room: 0.4 }),
    l('sub', 'the crypt', 'sub', 'd2 _ _ _ _ _ _ _ | bb1 _ _ _ _ _ _ _ | g1 _ _ _ _ _ _ _ | a1 _ _ _ _ _ _ _', '', { gain: 0.47 }),
    l('harpsichord', 'the ghost plays when you leave', 'harpsichord', 'a5 . f5 . d5 . f5 . | f5 . d5 . bb4 . d5 . | d5 . bb4 . g4 . bb4 . | c#5 . e5 . a5 . e5 .', '', { gain: 0.96, room: 0.5, echo: 0.2, wobble: 0.6, pan: 0.15 }),
    l('churchbell', 'midnight, again', 'churchbell', 'd4 _ _ _ _ _ _ _ | . . . . . . . . | . . . . . . . . | . . . . . . . .', '', { gain: 0.54, room: 0.7 }),
    l('recorder', 'a wandering minstrel, lost', 'recorder', '. . . . . . . . | . . . . . . f5 _ | g5 _ a5 _ bb5 _ g5 _ | a5 _ _ _ _ _ . .', '', { gain: 0.21, room: 0.5, echo: 0.25, pan: -0.3 }),
    l('wind', 'a draft', 'wind', 'd5 _ _ _ _ _ _ _ | a4 _ _ _ _ _ _ _', '', { gain: 0.52, room: 0.4 }),
  ], { creux: ['frame', 'sub'], chant: 'harpsichord', reponse: { harpsichord: 'd5 e5 f5 . a5 . g5 f5 | bb5 . a5 f5 d5 . f5 . | g5 . f5 d5 bb4 . d5 . | e5 . c#5 . a4 . . .' } }),

  air('granderoue', 'Round and Round and', 'Dark cabaret', 84, 0, 7000, 'A waltz with smeared makeup. The piano is slightly out of tune, the accordion knows something, and the wheel keeps turning after the last visitor has left.', [
    l('piano', 'a piano that has seen too many shows', 'piano', 'Am Am E7 E7 Dm Am E7 Am', '.xx .xx', { gain: 0.33, room: 0.25, wobble: 0.6, pan: -0.2 }),
    l('upright', 'the big left foot', 'upright', 'a1 . . e1 . . | a1 . . c2 . . | e1 . . b1 . . | e1 . . g#1 . . | d2 . . a1 . . | a1 . . e1 . . | e1 . . b1 . . | a1 . . a1 . .', '', { gain: 1.55 }),
    l('thud', 'the wheel, turning', 'thud', 'x.. ...', '', { gain: 0.92 }),
    l('brush', 'a dress on the floor', 'brush', '.x. .xx', '', { gain: 0.47, room: 0.2 }),
    l('accordion', 'the accordion knows something', 'accordion', 'e5 _ _ a5 _ g#5 | a5 _ e5 c5 _ _ | d5 _ _ g#5 _ f5 | e5 _ b4 g#4 _ _ | f5 _ _ d5 _ f5 | e5 _ c5 a4 _ _ | b4 _ d5 g#4 _ b4 | a4 _ _ _ . .', '', { gain: 0.74, room: 0.3, echo: 0.12 }),
    l('celesta', 'bulbs, one of them broken', 'celesta', '. . . . e6 . | . . . . . . | . . . . d6 . | . . . . . . | . . . . f6 . | . . . . . . | . . . . b5 . | . . . . . .', '', { gain: 0.48, room: 0.4, echo: 0.3, pan: 0.35 }),
    l('violin', 'the last visitor', 'violin', '. . . . . . | . . . . . . | . . . . . . | b4 _ _ e5 _ _ | . . . . . . | . . . . . . | . . . . . . | c5 _ b4 a4 _ _', '', { gain: 0.36, room: 0.4, pan: 0.25 }),
    l('clarinet', 'the clown, after work', 'clarinet', 'a4 _ _ _ _ _ | . . . . . . | g#4 _ _ _ _ _ | . . . . . . | a4 _ _ _ _ _ | . . . . . . | g#4 _ _ _ _ _ | . . . . . .', '', { gain: 0.41, room: 0.3 }),
  ], { creux: ['upright', 'thud', 'brush'], chant: 'accordion', reponse: { accordion: 'c6 _ b5 a5 _ e5 | c5 _ e5 a5 _ _ | b5 _ a5 g#5 _ d5 | b4 _ d5 e5 _ _ | a5 _ f5 d5 _ a4 | c5 _ e5 a5 _ _ | g#5 _ f5 e5 _ d5 | c5 b4 a4 _ . .' } }),

  air('ville', 'Night Bus, Upper Deck', 'Future garage', 134, 0.14, 6000, 'London after the rave, seen through a wet window. Skipping drums, a voice cut into ghosts, and the hiss of rain turned up until it becomes an instrument.', [
    l('crackle', 'rain on the roof', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.32 }),
    l('pad', 'orange streetlights', 'pad', 'Ebm9 Ebm9 Bmaj7 Dbadd9', 'x___ ____ ____ ____', { gain: 0.12, lowpass: 700, highpass: 150, room: 0.6, wobble: 0.6 }),
    l('thud', 'drums that skip a puddle', 'thud', 'x... .... ..x. .... | x... ...x ..x. ....', '', { gain: 0.77 }),
    l('rim', 'a key, dropped on the stairs', 'rim', '.... x... .... x... | .... x..x .... x...', '', { gain: 0.55, room: 0.35 }),
    l('hat', 'wipers', 'hat', '..x. x.x. ..xx ..x.', '', { gain: 0.28, pan: 0.25, room: 0.15 }),
    l('reese', 'a bus, idling', 'reese', 'eb1 _ _ . . . bb1 _ | eb1 _ . . . . . . | b1 _ _ . . . f#1 _ | c#2 _ . . . ab1 _ .', '', { gain: 0.5, lowpass: 300, wobble: 0.3 }),
    l('voice', 'half a message, left at 4 a.m.', 'voice', 'bb4 _ . gb4 _ _ . . | . . f4 _ gb4 _ _ . | bb4 _ . eb5 _ _ . . | . . db5 _ ab4 _ _ .', '', { gain: 0.59, room: 0.6, echo: 0.5, wobble: 0.7 }),
    l('glass', 'a sign that flickers', 'glass', '. . . . bb5 . . . | . . . . . . . . | . . . . . . gb5 . | . . . . . . . .', '', { gain: 0.51, room: 0.7, echo: 0.6, pan: 0.35 }),
  ], { creux: ['thud', 'rim', 'hat', 'reese'], chant: 'voice', reponse: { voice: 'db5 _ . bb4 _ _ . . | . . gb4 _ bb4 _ _ . | gb5 _ . eb5 _ _ . . | . . f5 _ db5 _ _ .' } }),

  air('train', 'Dining Car, 2 a.m.', 'Motorik', 150, 0, 9500, 'West Germany in the 1970s invented a beat that goes straight ahead and never turns its head. It’s the closest music has come to a railway.', [
    l('thud', 'straight ahead', 'thud', 'x.x. ..x. x.x. ..x.', '', { gain: 0.49 }),
    l('snap', 'never turning its head', 'snap', '.... x... .... x...', '', { gain: 0.53, room: 0.12 }),
    l('hat', 'rails', 'hat', 'x.x. x.x. x.x. x.x.', '', { gain: 0.17, pan: 0.2 }),
    l('bass', 'the engine', 'bass', 'e1 . e1 e1 . e1 e1 . | e1 . e1 e1 . e1 e1 . | e1 . e1 e1 . e1 e1 . | a1 . a1 a1 . b1 b1 .', '', { gain: 0.66, lowpass: 700 }),
    l('strat', 'telegraph poles', 'strat', 'E E E A', 'x.x. x.xx x.x. x.xx', { gain: 0.12, room: 0.2, wobble: 0.5, pan: -0.3, drive: 0.2 }),
    l('organ', 'a warm window', 'organ', 'E E E A', 'x___ ____ ____ ____', { gain: 0.1, lowpass: 1600, wobble: 0.8, room: 0.3, pan: 0.3 }),
    l('lead', 'the mountains, passing', 'lead', 'b4 _ _ _ _ _ g#4 _ | b4 _ _ _ e5 _ _ _ | d5 _ _ _ _ _ b4 _ | c#5 _ _ _ a4 _ _ _', '', { gain: 0.47, lowpass: 1700, room: 0.4, echo: 0.4, wobble: 0.5 }),
    l('strat2', 'a station with nobody on it', 'strat', '. . . . . . . . | . . . . b5 . g#5 . | . . . . . . . . | . . . . a5 . e5 .', '', { gain: 0.63, room: 0.5, echo: 0.6, pan: 0.35 }),
  ], { creux: ['thud', 'snap', 'hat', 'bass'], chant: 'lead', reponse: { lead: 'e5 _ _ _ g#5 _ _ _ | b5 _ _ _ g#5 _ _ _ | f#5 _ _ _ e5 _ _ _ | e5 _ _ _ c#5 _ _ _' } }),

  air('phare', 'Nine Seconds of Dark', 'Darkwave', 122, 0, 7500, 'Drum machines, minor chords and a bass that carries the melody, all dressed in black. Every lighthouse has its own rhythm, and this one turns once every four bars.', [
    l('bass', 'the bass walks along the pier', 'bass', 'd2 . d2 f2 . d2 a2 . | d2 . d2 f2 . e2 c2 . | bb1 . bb1 d2 . bb1 f2 . | c2 . c2 e2 . c2 g2 .', '', { gain: 0.48, lowpass: 1000, wobble: 0.8 }),
    l('kick', 'waves against stone', 'kick', 'x... ..x. x... ..x.', '', { gain: 0.88, lowpass: 2600 }),
    l('snare', 'salt', 'snare', '.... x... .... x...', '', { gain: 0.64, room: 0.5 }),
    l('hat', 'rain, sideways', 'hat', 'x.xx x.xx x.xx x.xx', '', { gain: 0.17, pan: 0.25 }),
    l('strat', 'a guitar in the fog', 'strat', '. . a5 . . f5 . . | . . a5 . . e5 . . | . . bb5 . . f5 . . | . . g5 . . e5 . .', '', { gain: 0.66, room: 0.5, echo: 0.5, wobble: 1, pan: -0.3 }),
    l('voice', 'the keeper, talking to the sea', 'voice', 'a4 _ _ _ f4 _ d4 _ | e4 _ _ _ _ _ f4 _ | d4 _ _ _ f4 _ bb4 _ | g4 _ _ _ _ _ . .', '', { gain: 0.78, room: 0.5, echo: 0.25 }),
    l('strings', 'black water', 'strings', 'Dm Am Bb C', 'x___ ____ ____ ____', { gain: 0.11, lowpass: 1500, highpass: 200, room: 0.45 }),
    l('churchbell', 'the light comes around', 'churchbell', 'd5 _ _ _ _ _ _ _ | . . . . . . . . | . . . . . . . . | . . . . . . . .', '', { gain: 0.29, room: 0.7, pan: 0.3 }),
  ], { creux: ['bass', 'kick', 'snare', 'hat'], chant: 'voice', reponse: { voice: 'd5 _ _ _ a4 _ f4 _ | c5 _ _ _ a4 _ _ _ | bb4 _ _ _ d5 _ f5 _ | e5 _ _ _ c5 _ _ _' } }),

  air('campement', 'Embers in Open G', 'American primitive', 92, 0.06, 9000, 'One steel-string guitar doing the work of three people: the thumb keeps the bass going and the fingers do the talking. A few guitarists turned it into an art of its own in the late 1950s.', [
    l('guitar', 'the thumb never stops', 'guitar', 'g2 . d3 . g2 . d3 . | g2 . d3 . g2 . d3 . | c3 . g3 . c3 . g3 . | g2 . d3 . d3 . f#3 .', '', { gain: 1.36, room: 0.15 }),
    l('guitar2', 'the fingers tell the story', 'guitar', '. b4 d5 . g4 . b4 . | . d5 . b4 g4 . . . | . e5 g5 . c5 . e5 . | . d5 . b4 a4 . f#4 .', '', { gain: 1.55, room: 0.25, pan: 0.15 }),
    l('thud', 'a heel on a log', 'thud', 'x... .... x... ....', '', { gain: 0.71 }),
    l('harmonica', 'a harmonica, on the other side of the fire', 'harmonica', '. . . . . . . . | d5 _ _ b4 _ _ _ _ | . . . . . . . . | a4 _ _ _ g4 _ _ _', '', { gain: 0.61, room: 0.4, echo: 0.2, pan: -0.3 }),
    l('banjo', 'sparks', 'banjo', '. . g4 . b4 . d5 . | . . g4 . b4 . d5 . | . . g4 . c5 . e5 . | . . a4 . d5 . f#5 .', '', { gain: 0.7, room: 0.2, pan: 0.35 }),
    l('crackle', 'and the fire itself', 'crackle', 'x___ ____ ____ ____', '', { gain: 0.44 }),
  ], { creux: ['thud'], chant: 'guitar2', reponse: { guitar2: 'g5 . . d5 . b4 d5 . | . g5 . d5 b4 . g4 . | e5 . . g5 . e5 c5 . | d5 . b4 . a4 . g4 .' } }),

  air('lucioles', 'Forest Protocol', 'IDM', 100, 0, 9500, 'Electronic music that was too restless to dance to, so people listened to it at home and called it intelligent, a little embarrassed. The drums blink on and off like the insects.', [
    l('bell', 'a firefly asks', 'bell', '. a5 . . e5 . . c6 | . . b5 . . g5 . . | . f5 . . a5 . . c6 | . . e5 . . b5 . .', '', { gain: 0.38, room: 0.4, echo: 0.45, pan: -0.25 }),
    l('thud', 'roots', 'thud', 'x..x .... x... .x..', '', { gain: 0.67 }),
    l('snap', 'a drum with nerves', 'snap', '....x... ..xx..x. ....x..x ....xxxx', '', { gain: 0.31, room: 0.12 }),
    l('hat', 'too many wings', 'hat', 'x.xxx.x. xxxx.x.x x.x.xxxx x.xx..xx', '', { gain: 0.1, pan: 0.3 }),
    l('sub', 'moss', 'sub', 'a1 _ . . a1 . c2 . | g1 _ . . . d2 . . | f1 _ . . f1 . a1 . | e1 _ . . . b1 . .', '', { gain: 0.7 }),
    l('pad', 'the clearing', 'pad', 'Am9 G6 Fmaj7 Em7', 'x___ ____ ____ ____', { gain: 0.12, lowpass: 900, highpass: 150, room: 0.5, wobble: 0.8 }),
    l('lead', 'another firefly answers', 'lead', 'e4 _ _ a4 _ _ g4 _ | d5 _ _ _ b4 _ _ _ | c5 _ _ a4 _ _ f4 _ | g4 _ _ _ _ _ . .', '', { gain: 0.49, lowpass: 1100, wobble: 0.8, echo: 0.3, room: 0.3 }),
    l('glass', 'and then all of them', 'glass', '. . . . . . . e6 | . . . . d6 . . . | . . . . . . . c6 | . . . . b5 . . .', '', { gain: 0.39, room: 0.6, echo: 0.6, pan: 0.35 }),
  ], { creux: ['thud', 'snap', 'hat', 'sub'], chant: 'lead', reponse: { lead: 'a4 _ c5 _ e5 _ _ _ | d5 _ _ b4 _ _ g4 _ | f5 _ e5 _ c5 _ _ _ | b4 _ _ _ e4 _ _ _' } }),

  air('artifice', 'Finale First', 'Footwork', 160, 0, 10000, 'Chicago dance battles, 160 beats per minute, feet too fast for the eye. The claps go off in clusters, and so do the rockets.', [
    l('boom', 'the mortar', 'boom', 'd2 . . d2 . . d2 . | . . d2 . . f1 . . | bb1 . . bb1 . . bb1 . | . . c2 . . a1 . .', '', { gain: 0.94 }),
    l('clap', 'a cluster, then a cluster', 'clap', '.... x... .... x..x | .... x... ..x. xxxx', '', { gain: 0.32, room: 0.2 }),
    l('hat', 'sparks falling', 'hat', '..x. ..x. ..x. ..x. | ..x. ..xx ..x. x.xx', '', { gain: 0.22, pan: 0.25 }),
    l('tom', 'feet', 'tom', 'x..x ..x. x..x ..x. | x..x ..x. .xx. x.x.', '', { gain: 0.14, pan: -0.2 }),
    l('chord', 'a soul record, looped', 'chord', 'Dm9 Dm9 Bbmaj9 Am7', 'x..x ..x. .... x...', { gain: 0.19, lowpass: 2400, room: 0.25, wobble: 0.4 }),
    l('voice', 'a voice that can’t finish its sentence', 'voice', 'a4 . a4 . a4 c5 _ . | d5 . d5 . a4 _ _ . | f5 . f5 . f5 d5 _ . | e5 . e5 . c5 _ _ .', '', { gain: 0.66, room: 0.25, echo: 0.25 }),
    l('bell', 'gold rain', 'bell', '. . . a6 . f6 . d6 | . . . . . . . . | . . . f6 . d6 . bb5 | . . . . . . . .', '', { gain: 0.17, room: 0.6, echo: 0.5, pan: 0.35 }),
    l('strings', 'the crowd says ah', 'strings', 'Dm9 Dm9 Bbmaj9 Am7', 'x___ ____ ____ ____', { gain: 0.08, lowpass: 2400, highpass: 280, room: 0.4 }),
  ], { creux: ['boom', 'clap', 'hat', 'tom'], chant: 'voice', reponse: { voice: 'd5 d5 . d5 d5 . f5 _ | a5 . f5 . d5 _ _ . | d5 d5 . d5 d5 . bb4 _ | c5 . e5 . g5 _ _ .' } }),
]);
