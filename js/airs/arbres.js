// Les musiques des arbres : un morceau par création. Le langage est expliqué dans js/platine.js, le déroulé dans js/airs.js.
AIRS.salle('arbres', ({ l, air }) => [
  air('millenaire', 'The King’s Oak', 'Acid folk', 100, 0, 8500, 'British folk from around 1970, after it ate the wrong mushroom. Lute and recorder play an old-fashioned dance, and the drone underneath never blinks.', [
    l('lute', 'a lute in the roots', 'lute', 'd4 a4 d5 f4 a4 d5 | c4 g4 c5 e4 g4 c5 | d4 a4 d5 f4 a4 d5 | g3 d4 b4 a4 g4 e4', '', { gain: 0.66, room: 0.25, pan: -0.25 }),
    l('cello', 'one note, a thousand years old', 'cello', 'd2 _ _ _ _ _ | d2 _ _ _ _ _ | d2 _ _ _ _ _ | d2 _ _ _ _ _', '', { gain: 0.52, room: 0.35 }),
    l('frame', 'a hand drum around the trunk', 'frame', 'x..o.x x..o..', '', { gain: 0.41, room: 0.25 }),
    l('bells', 'ankles with bells', 'bells', 'x.. x.. x.. x.x', '', { gain: 0.12, pan: 0.3, room: 0.2 }),
    l('recorder', 'the owl’s favorite tune', 'recorder', 'a5 _ g5 f5 _ d5 | e5 _ f5 g5 _ _ | f5 _ e5 d5 _ f5 | g5 _ _ b4 _ _', '', { gain: 0.65, room: 0.4, echo: 0.12, pan: 0.2 }),
    l('harp', 'sunlight, falling through 26,000 leaves', 'harp', 'Dm C Dm G', '..0 .1. ..2 .3.', { gain: 0.78, room: 0.4, pan: 0.35 }),
    l('upright', 'the trunk', 'upright', 'd2 . . a1 . . | c2 . . g1 . . | d2 . . a1 . . | g1 . . b1 . .', '', { gain: 1.33 }),
    l('sitar', 'the mushroom', 'sitar', '. . . . . . | . . . . . . | . . . a4 . g4 | b4 . a4 g4 . .', '', { gain: 0.26, room: 0.5, echo: 0.45, pan: -0.35 }),
  ], { creux: ['frame', 'bells', 'upright'], chant: 'recorder', reponse: { recorder: 'd6 _ c6 a5 _ f5 | g5 _ e5 c5 _ _ | a5 _ g5 f5 _ e5 | d5 _ _ _ _ .' } }),

  air('cerisier', 'Hanami FM', 'Shibuya-kei', 132, 0.06, 10000, 'Tokyo, the 1990s: record collectors cut up bossa nova, French pop and film music, and glued it all back together with a smile. It sounds like a very stylish shop.', [
    l('guitar', 'a bossa guitar with a shopping bag', 'guitar', 'Fmaj7 E7 Am7 Gm7', 'x..x ..x. ..x. x...', { gain: 0.31, room: 0.15, pan: -0.25 }),
    l('thud', 'a drum loop from an old soul record', 'thud', 'x.x. ...x ..x. ....', '', { gain: 0.6 }),
    l('snap', 'the same loop, second half', 'snap', '.... x..x .x.. x...', '', { gain: 0.44, room: 0.12 }),
    l('shaker', 'quick little steps', 'shaker', 'x.xx x.xx x.xx x.xx', '', { gain: 0.07, pan: 0.3 }),
    l('bass', 'the bass window-shops', 'bass', 'f1 . . c2 . . f2 . | e1 . . b1 . . g#1 . | a1 . . e2 . . a2 . | g1 . . d2 . c2 . bb1', '', { gain: 0.82, lowpass: 800 }),
    l('voice', 'pa, pa pa', 'voice', 'a4 . c5 . e5 _ c5 . | b4 _ g#4 _ . . . . | c5 . e5 . g5 _ e5 . | f5 _ d5 _ bb4 _ . .', '', { gain: 0.66, room: 0.2, echo: 0.12 }),
    l('organ', 'a tiny organ', 'organ', 'Fmaj7 E7 Am7 Gm7', '...x ..x. .... ..x.', { gain: 0.17, lowpass: 2600, wobble: 0.5, pan: 0.3 }),
    l('flute', 'petals, caught in the wind', 'flute', '. . . . . . . . | . . b5 g#5 e5 _ . . | . . . . . . . . | . . a5 f5 d5 _ c5 _', '', { gain: 0.39, room: 0.35, echo: 0.2, pan: 0.2 }),
  ], { creux: ['thud', 'snap', 'shaker', 'bass'], chant: 'voice', reponse: { voice: 'e5 _ _ c5 a4 _ c5 _ | d5 _ _ b4 g#4 _ _ . | c5 _ _ e5 a5 _ g5 _ | f5 _ d5 _ g5 _ _ .' } }),

  air('saule', 'Curtain', 'Slowcore', 66, 0, 8000, 'Rock music with the weight taken off. Around 1990, a few bands decided to play as slowly and as quietly as they could, and people leaned in to listen.', [
    l('strat', 'one guitar, nearly asleep', 'strat', 'Bbmaj7 Gm7 Ebmaj7 F', '0.1. 2... 3.2. 1...', { gain: 0.75, room: 0.35, echo: 0.15, pan: -0.2 }),
    l('thud', 'a drum, when it feels like it', 'thud', 'x... .... ..x. ....', '', { gain: 0.67, room: 0.15 }),
    l('snap', 'a brush of a snare', 'snap', '.... x... .... x...', '', { gain: 0.4, room: 0.5, lowpass: 4200 }),
    l('bass', 'a bass with wet feet', 'bass', 'bb1 _ _ _ _ _ f1 _ | g1 _ _ _ _ _ d2 _ | eb2 _ _ _ _ _ bb1 _ | f1 _ _ _ _ _ a1 _', '', { gain: 0.72, lowpass: 420 }),
    l('voice', 'a voice, close to the water', 'voice', 'd5 _ _ _ c5 _ bb4 _ | bb4 _ _ _ _ _ . . | g4 _ _ _ bb4 _ c5 _ | a4 _ _ _ _ _ . .', '', { gain: 0.75, room: 0.45, echo: 0.2 }),
    l('ride', 'small ripples', 'ride', 'x... x... x... x...', '', { gain: 0.1, room: 0.3, pan: 0.3 }),
    l('cello', 'the branches reach the river', 'cello', 'f3 _ _ _ d3 _ _ _ | d3 _ _ _ bb2 _ _ _ | g3 _ _ _ eb3 _ _ _ | c3 _ _ _ f3 _ _ _', '', { gain: 0.31, room: 0.5, pan: 0.2 }),
  ], { creux: ['thud', 'snap', 'bass', 'ride'], chant: 'voice', reponse: { voice: 'f5 _ _ _ d5 _ _ _ | d5 _ _ _ bb4 _ g4 _ | bb4 _ _ _ d5 _ eb5 _ | c5 _ _ _ _ _ . .' } }),

  air('erable', 'Leaves on the Windshield', 'Midwest emo', 112, 0, 10000, 'Tangled, twinkling guitars from American college towns. Two of them play at once, both a little sad, and neither wants to be the first to stop.', [
    l('strat', 'a guitar, tapping', 'strat', 'Dmaj7 A Bm7 Gmaj7', '0213 0231 0213 4231', { gain: 0.39, room: 0.15, pan: -0.35 }),
    l('strat2', 'another one, tangled in the first', 'strat', 'f#5 . a5 . . e5 . d5 | e5 . c#5 . . a5 . e5 | d5 . f#5 . . a5 . f#5 | b5 . a5 . f#5 . d5 .', '', { gain: 0.73, room: 0.2, pan: 0.35 }),
    l('bass', 'the bass drives', 'bass', 'd2 . d2 . f#2 . a1 . | a1 . a1 . c#2 . e2 . | b1 . b1 . d2 . f#2 . | g1 . g1 . b1 . d2 .', '', { gain: 0.78, lowpass: 900 }),
    l('thud', 'the drummer had too much coffee', 'thud', 'x..x .x.. x.x. ..x.', '', { gain: 0.57 }),
    l('snap', 'and somewhere to be', 'snap', '.... x..x ..x. x..x', '', { gain: 0.49, room: 0.12 }),
    l('ride', 'a cymbal like headlights', 'ride', 'x.x. x.x. x.x. x.x.', '', { gain: 0.06, pan: 0.2 }),
    l('trumpet', 'a trumpet, in a parking lot', 'trumpet', 'a4 _ _ _ f#4 _ _ _ | e4 _ _ a4 _ _ c#5 _ | d5 _ _ _ b4 _ _ _ | d5 _ _ c#5 _ _ b4 _', '', { gain: 0.53, room: 0.4 }),
  ], { creux: ['bass', 'thud', 'snap', 'ride'], chant: 'trumpet', reponse: { trumpet: 'f#5 _ _ _ d5 _ a4 _ | c#5 _ _ _ _ _ a4 _ | b4 _ _ d5 _ _ f#5 _ | g5 _ _ _ f#5 _ d5 _' } }),

  air('glycine', 'Wisteria Plaza', 'Vaporwave', 64, 0.08, 5000, 'A shopping mall from 1988, remembered in slow motion. Smooth music for escalators, pitched down until it turns strange and rather beautiful.', [
    l('chord', 'elevator chords, underwater', 'chord', 'Dbmaj9 Cm7 Bbm9 Ab', 'x___ ..x_ ____ x_..', { gain: 0.17, lowpass: 1300, wobble: 1, room: 0.45 }),
    l('sub', 'a bass on the wrong speed', 'sub', 'db2 _ _ . ab1 . db2 . | c2 _ _ . g1 . c2 . | bb1 _ _ . f1 . bb1 . | ab1 _ _ . eb2 . ab1 .', '', { gain: 0.66 }),
    l('thud', 'a beat that melts at the edges', 'thud', 'x... ..x. x... ....', '', { gain: 0.69, room: 0.15 }),
    l('snap', 'a clap in an empty atrium', 'snap', '.... x... .... x...', '', { gain: 0.63, room: 0.8, lowpass: 5000 }),
    l('hat', 'the escalator', 'hat', 'x.x. x.x. x.x. x.x.', '', { gain: 0.28, wobble: 0.6 }),
    l('sax', 'the saxophone nobody was listening to', 'sax', 'f5 _ _ _ eb5 _ c5 _ | bb4 _ _ g4 _ _ _ _ | db5 _ _ _ c5 _ ab4 _ | c5 _ _ _ _ _ . .', '', { gain: 0.3, room: 0.6, echo: 0.45, wobble: 0.8, lowpass: 2600 }),
    l('koto', 'the fountain on level two', 'koto', '. . ab5 . f5 . . . | . . . . . . g5 . | . . f5 . db5 . . . | . . . . . . eb5 .', '', { gain: 0.54, room: 0.5, echo: 0.5, pan: 0.3 }),
    l('bell', 'attention, shoppers', 'bell', 'db6 . . . . . . . | . . . . . . . . | . . . . . . . . | . . . . ab5 . eb6 .', '', { gain: 0.27, room: 0.7, echo: 0.5, pan: -0.3 }),
  ], { creux: ['sub', 'thud', 'snap', 'hat'], chant: 'sax', reponse: { sax: 'ab5 _ _ f5 _ _ eb5 _ | g5 _ _ _ eb5 _ _ _ | f5 _ _ db5 _ _ c5 _ | eb5 _ _ _ ab4 _ _ _' } }),

  air('baobab', 'Under the Palaver Tree', 'Mbalax', 108, 0.06, 9500, 'Dance music from Senegal, where talking drums argue with electric guitars and everybody is right. The baobab is the country’s emblem.', [
    l('djembe', 'the drums open the discussion', 'djembe', 'x.oo x.xo ..ox oo.x', '', { gain: 0.27, pan: -0.25, room: 0.15 }),
    l('darbuka', 'a second drum disagrees', 'darbuka', '..x. xx.x .x.x .xxo', '', { gain: 0.36, pan: 0.3, room: 0.15 }),
    l('marimba', 'a keyboard that thinks it’s wood', 'marimba', 'a4 c5 . e5 . c5 a4 . | g4 b4 . d5 . b4 g4 . | f4 a4 . c5 . a4 f4 . | e4 g#4 . b4 . g#4 e4 .', '', { gain: 0.55, room: 0.2 }),
    l('bass', 'the bass talks back', 'bass', 'a1 . . a1 . e2 . c2 | g1 . . g1 . d2 . b1 | f1 . . f1 . c2 . a1 | e1 . . e1 . b1 . g#1', '', { gain: 0.74, lowpass: 700 }),
    l('thud', 'the ground', 'thud', 'x... ..x. x... ..x.', '', { gain: 0.64 }),
    l('strat', 'a bright, dry guitar', 'strat', 'Am G F E7', '.xx. x.x. .xx. x.xx', { gain: 0.18, decay: 0.1, highpass: 400, pan: -0.35, room: 0.15 }),
    l('voice', 'a voice that carries across the square', 'voice', 'e5 _ _ _ d5 c5 _ . | d5 _ _ b4 _ _ . . | c5 _ _ _ a4 f4 _ . | e4 _ g#4 _ b4 _ . .', '', { gain: 0.91, room: 0.35, echo: 0.15 }),
    l('trumpet', 'the horns settle the matter', 'trumpet', '. . . . . . . . | . . . . b4 d5 g5 _ | . . . . . . . . | . . e5 _ d5 _ b4 _', '', { gain: 0.35, room: 0.25, pan: 0.15 }),
  ], { creux: ['djembe', 'darbuka', 'bass', 'thud'], chant: 'voice', reponse: { voice: 'a4 _ c5 _ e5 _ _ _ | d5 _ _ _ g5 _ _ . | f5 _ e5 _ c5 _ a4 _ | b4 _ _ _ _ _ . .' } }),

  air('bonsai', 'Very Small House', 'Microhouse', 122, 0.1, 10000, 'House music with nearly everything pruned away. What’s left is tiny: a click, a pop, half a note. Like the tree, it takes patience to keep it this small.', [
    l('kick', 'a kick the size of a pebble', 'kick', 'x... x... x... x...', '', { gain: 0.83, lowpass: 1800 }),
    l('rim', 'snip', 'rim', '...x ..x. .... x..x', '', { gain: 0.37, pan: 0.3 }),
    l('hat', 'snip, snip', 'hat', '..x. ..xx ..x. .xx.', '', { gain: 0.18, pan: -0.25 }),
    l('sub', 'half a bass note', 'sub', 'a1 . . a1 . . . . | . . a1 . . c2 . . | f1 . . f1 . . . . | . . g1 . . e1 . .', '', { gain: 0.74 }),
    l('koto', 'one string, trimmed', 'koto', '. . e5 . . . . . | . a4 . . . . c5 . | . . e5 . . . f5 . | . . . b4 . . . .', '', { gain: 0.53, room: 0.35, echo: 0.4, pan: -0.2 }),
    l('mallet', 'a melody, three needles long', 'mallet', 'Am9 Am9 Fmaj7 Em7', '..0. .2.. ...3 ....', { gain: 0.79, decay: 0.2, echo: 0.3, room: 0.2 }),
    l('wood', 'a pot turned a quarter', 'wood', 'x... .... ..x. .... | .... ..x. .... x...', '', { gain: 0.45, room: 0.35, pan: 0.4 }),
    l('pad', 'the round window', 'pad', 'Am9 Am9 Fmaj7 Em7', 'x___ ____ ____ ____', { gain: 0.09, lowpass: 700, highpass: 200, room: 0.5, duck: 0.5 }),
  ], { creux: ['kick', 'rim', 'hat', 'sub'], chant: 'mallet', reponse: { mallet: '0.2. ..3. .1.. 4..2' } }),

  air('palmier', 'Barefoot Tuning', 'Slack-key guitar', 84, 0.12, 9000, 'Hawaiian guitarists loosened their strings until the open guitar played a chord by itself, then kept their tunings a family secret. It sounds the way a hammock feels.', [
    l('guitar', 'a guitar with its strings let down', 'guitar', 'g3 . b3 d4 . g4 . d4 | c4 . e4 g4 . c5 . g4 | g3 . b3 d4 . g4 . b4 | d4 . f#4 a4 . c5 . a4', '', { gain: 1.46, room: 0.2, pan: -0.2 }),
    l('upright', 'low tide', 'upright', 'g1 . . . d2 . . . | c2 . . . g1 . . . | g1 . . . d2 . . . | d2 . . . a1 . . .', '', { gain: 1.39 }),
    l('brush', 'the waves do the drumming', 'brush', 'o... x... o... x...', '', { gain: 0.25, room: 0.3 }),
    l('ukulele', 'a ukulele strolls by', 'ukulele', 'G C G D7', '..x. .xx. ..x. .xx.', { gain: 0.68, pan: 0.3, room: 0.15 }),
    l('slide', 'a steel bar slides along the sunset', 'slide', 'd5 _ _ b4 _ _ g4 _ | e5 _ _ _ g5 _ e5 _ | d5 _ _ _ b4 _ _ _ | c5 _ _ a4 _ _ f#4 _', '', { gain: 0.72, room: 0.45, echo: 0.25, pan: 0.15 }),
    l('celesta', 'the first star', 'celesta', '. . . . . . . b5 | . . . . . . . . | . . . . . . d6 . | . . . . . . . .', '', { gain: 0.37, room: 0.6, echo: 0.4, pan: 0.35 }),
    l('shaker', 'sand between your toes', 'shaker', 'x.x. x.x. x.x. x.xx', '', { gain: 0.1, pan: -0.35 }),
  ], { creux: ['upright', 'brush'], chant: 'slide', reponse: { slide: 'g5 _ _ _ d5 _ b4 _ | c5 _ _ e5 _ _ g5 _ | b5 _ _ _ g5 _ d5 _ | f#5 _ _ _ a5 _ _ .' } }),

  air('bouleau', 'Bark Like Paper', 'Blackgaze', 92, 0, 7000, 'Black metal guitars played so fast that they turn soft, like snow at a distance. Underneath all that noise there’s a melody, and it’s gentle.', [
    l('strat', 'a guitar, trembling', 'strat', 'b4 b4 b4 b4 b4 b4 b4 b4 d5 d5 d5 d5 b4 b4 b4 b4 | g4 g4 g4 g4 g4 g4 g4 g4 b4 b4 b4 b4 a4 a4 a4 a4 | a4 a4 a4 a4 a4 a4 a4 a4 d5 d5 d5 d5 a4 a4 a4 a4 | f#4 f#4 f#4 f#4 f#4 f#4 f#4 f#4 a4 a4 a4 a4 c#5 c#5 c#5 c#5', '', { gain: 0.08, drive: 0.6, room: 0.55, lowpass: 3200, wobble: 0.4, pan: -0.25 }),
    l('strat2', 'a wall behind it', 'strat', 'B5 G5 D5 A5', 'xxxx xxxx xxxx xxxx', { gain: 0.06, drive: 0.95, lowpass: 2000, room: 0.35, pan: 0.3 }),
    l('thud', 'two feet, running', 'thud', 'x.x. x.x. x.x. x.x.', '', { gain: 0.48 }),
    l('snap', 'a snare in the frost', 'snap', '..x. ..x. ..x. ..x.', '', { gain: 0.49, room: 0.35 }),
    l('bass', 'the roots', 'bass', 'b1 g1 d2 a1', 'xx.x xx.x xx.x xx.x', { gain: 0.52, lowpass: 420 }),
    l('choir', 'the forest, humming', 'choir', 'f#4 _ _ _ d5 _ _ _ | d5 _ _ _ b4 _ _ _ | f#5 _ _ _ d5 _ _ _ | e5 _ _ _ c#5 _ _ _', '', { gain: 0.68, room: 0.7 }),
    l('piano', 'a piano, when the wind drops', 'piano', '. . b5 . . f#5 . . | . . d6 . . b5 . . | . . a5 . . f#5 . . | . . e5 . . a5 . .', '', { gain: 0.47, room: 0.6, echo: 0.3 }),
    l('wind', 'the wind itself', 'wind', 'b5 _ _ _ _ _ _ _ | a5 _ _ _ _ _ _ _', '', { gain: 0.35, room: 0.4, pan: 0.2 }),
  ], { creux: ['thud', 'snap', 'bass'], chant: 'choir', reponse: { choir: 'b4 _ _ _ f#5 _ _ _ | g5 _ _ _ d5 _ _ _ | a5 _ _ _ f#5 _ _ _ | e5 _ _ _ _ _ _ _' } }),

  air('sapin', 'Batteries Included', 'Toytronica', 110, 0.04, 10000, 'Electronic music played on toys: music boxes, plastic keyboards, a robot that walks in circles. The youngest instrument here still has its price tag.', [
    l('musicbox', 'a music box wound a bit too tight', 'musicbox', 'f5 a5 c6 a5 f5 a5 d6 c6 | d5 f5 bb5 f5 d5 f5 a5 bb5 | g5 bb5 d6 bb5 g5 bb5 d6 bb5 | e5 g5 c6 g5 e5 g5 bb5 c6', '', { gain: 0.45, room: 0.25, pan: -0.2 }),
    l('kick', 'a wooden soldier', 'kick', 'x... x... x... x...', '', { gain: 0.78, lowpass: 1500 }),
    l('bells', 'sleigh bells, off duty', 'bells', 'x.x. x.x. x.x. x.xx', '', { gain: 0.12, pan: 0.3, room: 0.2 }),
    l('rim', 'a robot walks in circles', 'rim', '..x. ..x. ..x. .xx.', '', { gain: 0.3, pan: -0.3 }),
    l('bass', 'a plastic keyboard, left hand', 'bass', 'f1 . f2 . c2 . f2 . | bb1 . bb2 . f2 . bb2 . | g1 . g2 . d2 . g2 . | c2 . c3 . g2 . e2 .', '', { gain: 0.83, lowpass: 600 }),
    l('chip', 'a plastic keyboard, right hand', 'chip', 'a4 _ c5 _ f5 _ _ c5 | d5 _ _ _ bb4 _ _ _ | bb4 _ d5 _ g5 _ _ d5 | e5 _ _ _ c5 _ _ _', '', { gain: 0.51, lowpass: 3200, room: 0.2, echo: 0.2 }),
    l('glass', 'snow, seen from inside', 'glass', '. . . c6 . . . . | . . . . . f6 . . | . . . d6 . . . . | . . . . . e6 . .', '', { gain: 0.67, room: 0.6, echo: 0.4, pan: 0.3 }),
    l('choir', 'everyone, softly', 'choir', 'F Bb Gm C7', 'x___ ____ ____ ____', { gain: 0.14, room: 0.5 }),
  ], { creux: ['kick', 'bells', 'rim', 'bass'], chant: 'chip', reponse: { chip: 'f5 _ f5 e5 f5 _ a5 _ | f5 _ d5 _ bb4 _ _ _ | g5 _ g5 f5 g5 _ bb5 _ | g5 _ e5 _ c5 _ _ _' } }),
]);
