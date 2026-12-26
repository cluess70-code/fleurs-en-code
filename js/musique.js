// La page « Music » : des morceaux originaux qui s'écrivent en direct. Le code affiché est vraiment celui que js/platine.js joue :
// le visiteur peut couper une ligne, glisser un nombre ou cliquer une case, et il l'entend aussitôt.
window.Musique = (() => {
  'use strict';
  const l = (id, mot, instrument, motif, rhythm, reglages) => ({ id, mot, instrument, motif, ...(rhythm && { rhythm }), reglages });
  const QUATRE = 'x... x... x... x...';
  const MORCEAUX = [
    { id: 'velvet', nom: 'Velvet Hour', style: 'Deep house', tempo: 122, swing: .14, creation: 'rose', texte: 'Warm chords, a round bass and a bell that answers them. The slow part of the night, when nobody wants to go home.',
      lignes: [
        l('accords', 'four soft chords, one per bar', 'chord', 'Am9 Dm9 Fmaj9 Em7', 'x..x ..x. ..x. .x..', { lowpass: 520, gain: .52, room: .28, echo: .22, duck: .45 }),
        l('kick', 'the heartbeat: four kicks in every bar', 'kick', QUATRE, '', { gain: .92 }),
        l('hat', 'cymbals fall between the kicks', 'hat', '..x. ..x. ..x. ..xx', '', { gain: .5, pan: .12 }),
        l('clap', 'hands on beats two and four', 'clap', '.... x... .... x...', '', { gain: .40, room: .22 }),
        l('basse', 'the bass follows the chords, down low', 'bass', 'a1 d2 f1 e1', 'x..x ..o. ..x. x.o.', { lowpass: 380, gain: .66, duck: .5 }),
        l('shaker', 'sand in a box, almost a whisper', 'shaker', 'x.xx x.xx x.xx x.xx', '', { gain: .24, pan: -.3 }),
        l('cloche', 'a bell sings the tune', 'bell', 'e5 . . c5 . . b4 . | a4 . . f4 . . e4 . | g4 . . a4 . . c5 . | b4 . . g4 . . d5 .', '', { gain: .34, echo: .4, room: .3 }),
        l('voix', 'a voice nobody recorded', 'voice', 'a4 _ _ . . . g4 _ | f4 _ _ _ . . . . | a4 _ _ . . . c5 _ | b4 _ _ _ _ _ . .', '', { gain: .34, echo: .3, room: .4, duck: .35 }),
      ],
      gestes: [[0, 'ecrire', 'accords'], [3, 'ecrire', 'kick'], [6, 'ecrire', 'hat'], [7, 'glisser', 'accords', 'lowpass', 2600, 9], [9, 'ecrire', 'clap'], [11, 'ecrire', 'basse'], [15, 'ecrire', 'shaker'], [19, 'ecrire', 'cloche'],
        [28, 'couper', 'kick', 'basse', 'clap', 'shaker'], [28, 'glisser', 'accords', 'lowpass', 700, 3], [28, 'ecrire', 'voix'], [32, 'glisser', 'accords', 'lowpass', 3400, 4], [35, 'couper', 'hat'], [36, 'rendre', 'kick', 'basse', 'clap', 'shaker', 'hat'], [44, 'couper', 'cloche'], [44, 'recopier', 'basse', 'rhythm', 'x.ox ..o. x.x. o.ox'], [52, 'rendre', 'cloche'], [56, 'couper', 'voix', 'kick'], [58, 'rendre', 'kick']], plein: 36, reprise: 20, fin: 60 },
    { id: 'horizon', nom: 'Event Horizon', style: 'Techno', tempo: 134, swing: 0, creation: 'trounoir', texte: 'One chord, one pattern, one very heavy kick. Almost nothing changes, except the filter, which opens like a door.',
      lignes: [
        l('kick', 'heavy, dry, and it never stops', 'kick', QUATRE, '', { gain: 1, tune: .94 }),
        l('sol', 'the floor shakes between two kicks', 'rumble', '.xxx .xxx .xxx .xxx', '', { gain: .46, duck: .85 }),
        l('hat', 'open cymbals push everything forward', 'open', '..x. ..x. ..x. ..x.', '', { gain: .4, highpass: 900 }),
        l('sequence', 'eight notes going round in circles', 'pluck', 'f3 . f3 ab3 . f3 . c4 . f3 eb3 . f3 . ab3 .', '', { lowpass: 420, gain: .64, echo: .25, duck: .4 }),
        l('rim', 'a small stick, always off the beat', 'rim', '...x ..x. .x.. ...x', '', { gain: .20, pan: .35, echo: .3 }),
        l('clap', 'a clap in a very large room', 'clap', '.... x... .... x...', '', { gain: .34, room: .5 }),
        l('stab', 'one chord, thrown into an echo', 'stab', 'Fm7 Fm7 Dbmaj7 Cm7', '..x. .... ...x ....', { lowpass: 900, gain: .62, echo: .6, room: .3, duck: .3 }),
        l('ride', 'metal on top, for the last mile', 'ride', 'x.x. x.x. x.x. x.x.', '', { gain: .24 }),
      ],
      gestes: [[0, 'ecrire', 'kick'], [3, 'ecrire', 'sol'], [6, 'ecrire', 'hat'], [9, 'ecrire', 'sequence'], [11, 'glisser', 'sequence', 'lowpass', 1500, 9], [14, 'ecrire', 'rim'], [17, 'ecrire', 'clap'], [20, 'ecrire', 'stab'], [24, 'glisser', 'stab', 'lowpass', 2400, 6],
        [32, 'couper', 'kick', 'sol', 'clap'], [32, 'glisser', 'sequence', 'lowpass', 400, 2], [34, 'glisser', 'sequence', 'lowpass', 3600, 6], [35, 'ecrire', 'ride'], [39, 'couper', 'hat', 'ride'], [40, 'rendre', 'kick', 'sol', 'clap', 'hat', 'ride'], [48, 'recopier', 'sequence', 'motif', 'f3 . f4 ab3 . f3 c4 . eb4 f3 . c4 f3 . ab3 eb3'], [56, 'couper', 'ride', 'stab'], [60, 'glisser', 'sequence', 'lowpass', 900, 4]], plein: 40, reprise: 22, fin: 64 },
    { id: 'acide', nom: 'Acid Dandelion', style: 'Acid house', tempo: 128, swing: .08, creation: 'pissenlit', texte: 'A single bass line whose filter whistles as it opens. In the 1980s, this sound came from turning one knob too far. Drag “lowpass” and do it yourself.',
      lignes: [
        l('acide', 'the acid line: drag lowpass and squelch', 'acid', 'a1 a1 a2 . c2 a1 _ g1 a1 . a2 e2 . d2 c2 _', '', { lowpass: 190, squelch: 13, decay: .24, gain: .58, echo: .12 }),
        l('kick', 'the heartbeat', 'kick', QUATRE, '', { gain: .95 }),
        l('hat', 'open cymbals, right between the kicks', 'open', '..x. ..x. ..x. ..x.', '', { gain: .26 }),
        l('clap', 'hands on two and four', 'clap', '.... x... .... x..x', '', { gain: .42, room: .18 }),
        l('conga', 'two hands on a drum skin', 'conga', '.x.. x.x. .x.. x.xx', '', { gain: .26, pan: -.35, room: .15 }),
        l('stab', 'bright chords, straight from a rave', 'stab', 'Am7 Am7 Fmaj7 G', 'x..x ..x. .... ..x.', { lowpass: 2200, gain: .46, room: .3, echo: .25, duck: .35 }),
        l('caisse', 'the drum roll that says: get ready', 'snare', 'x... x... x... x... | x.x. x.x. xxxx xxxx', '', { gain: .26, room: .25 }),
      ],
      gestes: [[0, 'ecrire', 'acide'], [3, 'ecrire', 'kick'], [4, 'glisser', 'acide', 'lowpass', 620, 10], [6, 'ecrire', 'hat'], [9, 'ecrire', 'clap'], [12, 'ecrire', 'conga'], [16, 'glisser', 'acide', 'lowpass', 1500, 7], [19, 'ecrire', 'stab'],
        [28, 'couper', 'kick', 'clap', 'conga'], [28, 'glisser', 'acide', 'lowpass', 240, 2], [30, 'glisser', 'acide', 'lowpass', 2300, 6], [30, 'glisser', 'acide', 'squelch', 19, 6], [31, 'ecrire', 'caisse'], [36, 'couper', 'caisse'], [36, 'rendre', 'kick', 'clap', 'conga'], [44, 'recopier', 'acide', 'motif', 'a1 . a2 a1 _ e2 g2 a1 . a1 c3 _ a1 d2 _ e2'], [52, 'glisser', 'acide', 'squelch', 13, 4], [52, 'glisser', 'acide', 'lowpass', 800, 6]], plein: 36, reprise: 18, fin: 60 },
    { id: 'aurore', nom: 'Northern Lights', style: 'Melodic electro', tempo: 120, swing: 0, creation: 'aurore', texte: 'A long chord that breathes, then a rain of notes picked from inside it. Close your eyes when the melody comes in.',
      lignes: [
        l('nappe', 'one long breath per bar', 'pad', 'Em9 Cmaj7 G Dsus2', 'x___ ____ ____ ____', { lowpass: 600, highpass: 160, gain: .48, room: .5, duck: .5 }),
        l('arpege', 'each digit picks a note inside the chord', 'arp', 'Em9 Cmaj7 G Dsus2', '0.1. 2.3. 4.3. 2.1.', { lowpass: 900, gain: .44, echo: .45, room: .3, duck: .25 }),
        l('kick', 'the heartbeat', 'kick', QUATRE, '', { gain: .9 }),
        l('basse', 'the bass jumps in after every kick', 'bass', 'e1 c2 g1 d2', '..xx ..xx ..xx ..xo', { lowpass: 420, gain: .62, duck: .6 }),
        l('hat', 'light frost on top', 'hat', 'x.xx x.xx x.xx x.xx', '', { gain: .4, pan: .2 }),
        l('clap', 'hands, far away', 'clap', '.... x... .... x...', '', { gain: .32, room: .45 }),
        l('chant', 'the melody, four bars long', 'lead', 'b4 _ _ _ g4 _ f#4 _ | e4 _ _ _ _ _ g4 _ | d5 _ _ _ b4 _ a4 _ | a4 _ _ e4 _ _ _ _', '', { lowpass: 2600, gain: .46, echo: .35, room: .45, duck: .2 }),
        l('cloche', 'stars, one by one', 'bell', '. . e6 . . b5 . . | . g5 . . e6 . . .', '', { gain: .18, echo: .55, room: .5, pan: -.3 }),
      ],
      gestes: [[0, 'ecrire', 'nappe'], [3, 'ecrire', 'arpege'], [4, 'glisser', 'nappe', 'lowpass', 2200, 12], [7, 'ecrire', 'kick'], [10, 'ecrire', 'basse'], [12, 'glisser', 'arpege', 'lowpass', 2600, 8], [13, 'ecrire', 'hat'], [15, 'ecrire', 'clap'], [19, 'ecrire', 'chant'],
        [28, 'couper', 'kick', 'basse', 'clap', 'hat'], [28, 'glisser', 'arpege', 'lowpass', 800, 3], [29, 'ecrire', 'cloche'], [32, 'glisser', 'arpege', 'lowpass', 4200, 4], [36, 'rendre', 'kick', 'basse', 'clap', 'hat'], [44, 'recopier', 'arpege', 'rhythm', '0123 4321 0246 5432'], [52, 'couper', 'chant'], [56, 'glisser', 'arpege', 'lowpass', 2200, 4]], plein: 36, reprise: 20, fin: 60 },
    { id: 'boule', nom: 'Mirror Ball', style: 'French house', tempo: 124, swing: .12, creation: 'artifice', texte: 'A disco loop played through a filter that opens and closes, like a party heard from the street until someone opens the door. That trick made the Paris sound of the 1990s.',
      lignes: [
        l('violons', 'a disco loop, heard through a wall', 'strings', 'Dm9 G7 Cmaj9 Am9', 'X_.x _.x. .x_. x.x.', { lowpass: 260, gain: .56, room: .16, duck: .6 }),
        l('kick', 'round and close, right in your chest', 'kick', QUATRE, '', { gain: .96 }),
        l('hat', 'the cymbal that makes you nod', 'open', '..x. ..x. ..x. ..x.', '', { gain: .34, pan: .1 }),
        l('basse', 'a funky bass that jumps an octave', 'bass', 'd2 g1 c2 a1', 'x..o x.x. .xo. x.ox', { lowpass: 620, gain: .60, duck: .4 }),
        l('clap', 'hands on two and four', 'clap', '.... x... .... x...', '', { gain: .44, room: .14 }),
        l('guitare', 'a guitar player with a quick wrist', 'pluck', 'Dm9 G7 Cmaj9 Am9', '.xx. x.x. .xx. .xxx', { lowpass: 1900, highpass: 420, decay: .10, gain: .30, pan: -.35, duck: .25 }),
        l('hats', 'sixteen tiny steps in every bar', 'hat', 'xxxx xxxx xxxx xxxx', '', { gain: .26, pan: .3 }),
        l('chant', 'four notes to hum on the way home', 'lead', 'a4 _ . c5 . . b4 _ | g4 _ . . . a4 . b4 | g4 _ . e4 . . g4 _ | a4 _ _ . . . . .', '', { lowpass: 2200, gain: .34, echo: .3, room: .25, duck: .3 }),
      ],
      gestes: [[0, 'ecrire', 'violons'], [3, 'ecrire', 'kick'], [5, 'glisser', 'violons', 'lowpass', 900, 7], [6, 'ecrire', 'hat'], [9, 'ecrire', 'basse'], [12, 'ecrire', 'clap'], [15, 'glisser', 'violons', 'lowpass', 4600, 5], [16, 'ecrire', 'guitare'], [19, 'ecrire', 'hats'],
        [28, 'couper', 'kick', 'basse', 'clap', 'hat', 'hats'], [28, 'glisser', 'violons', 'lowpass', 240, 3], [32, 'glisser', 'violons', 'lowpass', 5200, 4], [31, 'ecrire', 'chant'], [35, 'couper', 'guitare'], [36, 'rendre', 'kick', 'basse', 'clap', 'hat', 'hats', 'guitare'], [44, 'recopier', 'basse', 'rhythm', 'x.xo ..x. x.ox .oxo'], [52, 'couper', 'chant'], [52, 'glisser', 'violons', 'lowpass', 700, 4], [56, 'glisser', 'violons', 'lowpass', 3800, 3]], plein: 36, reprise: 20, fin: 60 },
    { id: 'dimanche', nom: 'Sunday Keys', style: 'Piano house', tempo: 123, swing: .10, creation: 'tournesol', texte: 'Big, happy piano chords that refuse to land on the beat. This is how dance music sounded in the clubs of Chicago when somebody brought a keyboard.',
      lignes: [
        l('piano', 'big happy chords, never quite on the beat', 'piano', 'F G Am7 Em7', 'X..x ..x. .x.. x.x.', { gain: .62, room: .24, echo: .08, duck: .2 }),
        l('kick', 'the heartbeat', 'kick', QUATRE, '', { gain: .92 }),
        l('clap', 'the whole room claps', 'clap', '.... x... .... x...', '', { gain: .48, room: .28 }),
        l('hat', 'open, bright, between the kicks', 'open', '..x. ..x. ..x. ..x.', '', { gain: .32 }),
        l('basse', 'an organ plays the bass', 'organ', 'f2 g2 a2 e2', 'x..x ..x. .xo. ..x.', { lowpass: 700, gain: .70, duck: .3 }),
        l('tambourin', 'a tambourine, shaken by a friend', 'shaker', 'x.xX x.xX x.xX x.xX', '', { gain: .26, pan: .3 }),
        l('voix', 'someone sings without words', 'voice', 'c5 _ _ a4 . . c5 _ | d5 _ _ b4 . . . . | e5 _ _ d5 _ c5 _ . | b4 _ _ _ g4 _ . .', '', { gain: .36, room: .4, echo: .25, duck: .25 }),
        l('cordes', 'violins lift the ceiling', 'strings', 'F G Am7 Em7', 'x___ ____ ____ ____', { lowpass: 2400, highpass: 300, gain: .26, room: .4, duck: .4 }),
      ],
      gestes: [[0, 'ecrire', 'piano'], [4, 'ecrire', 'kick'], [6, 'ecrire', 'clap'], [8, 'ecrire', 'hat'], [10, 'ecrire', 'basse'], [14, 'ecrire', 'tambourin'], [18, 'ecrire', 'voix'],
        [28, 'couper', 'kick', 'clap', 'hat', 'basse', 'tambourin'], [28, 'recopier', 'piano', 'rhythm', 'X___ __x_ x___ x_x_'], [30, 'ecrire', 'cordes'], [35, 'couper', 'voix'], [36, 'recopier', 'piano', 'rhythm', 'X..x ..x. .x.. x.x.'], [36, 'rendre', 'kick', 'clap', 'hat', 'basse', 'tambourin', 'voix'], [44, 'recopier', 'piano', 'rhythm', 'X.xx .xx. x.x. xx.x'], [52, 'couper', 'cordes', 'voix'], [56, 'recopier', 'piano', 'rhythm', 'X..x ..x. .x.. x.x.']], plein: 36, reprise: 20, fin: 60 },
    { id: 'baobab', nom: 'Baobab Moon', style: 'Afro house', tempo: 120, swing: .16, creation: 'baobab', texte: 'The drums tell the story here. Several simple rhythms cross each other, and together they make one that nobody is playing.',
      lignes: [
        l('conga', 'two hands on a drum skin', 'conga', 'x..x ..x. x.x. .xX.', '', { gain: .44, pan: -.3, room: .22 }),
        l('kick', 'soft, deep, patient', 'kick', QUATRE, '', { gain: .86, tune: .92 }),
        l('shaker', 'dry seeds in a gourd', 'shaker', 'x.xX x.xX x.xX x.xX', '', { gain: .30, pan: .3 }),
        l('bois', 'wooden bars answer each other', 'mallet', 'Fm9 Fm9 Dbmaj7 Eb', '0.2. 1..3 .2.4 ..1.', { gain: .52, decay: .40, echo: .35, room: .3, duck: .15 }),
        l('tom', 'the big drum speaks last', 'tom', '.... ..x. .... x.xX | .... ..x. ...x ..x.', '', { gain: .52, room: .25 }),
        l('basse', 'the bass leaves room for the drums', 'bass', 'f1 f1 db2 eb2', 'x... ..x. .x.. x...', { lowpass: 300, gain: .74, duck: .4 }),
        l('rim', 'the key that holds it all together', 'rim', 'x..x ..x. ..x. x...', '', { gain: .26, pan: .4, echo: .15 }),
        l('nappe', 'the sky, very slowly', 'pad', 'Fm9 Fm9 Dbmaj7 Eb', 'x___ ____ ____ ____', { lowpass: 700, highpass: 180, gain: .36, room: .5, duck: .4 }),
        l('voix', 'a call, and the answer', 'voice', 'c5 _ bb4 _ ab4 _ _ . | . . . . . . . . | f4 _ ab4 _ bb4 _ _ . | . . . . g4 _ ab4 _', '', { gain: .36, room: .5, echo: .35, duck: .15 }),
      ],
      gestes: [[0, 'ecrire', 'conga'], [3, 'ecrire', 'kick'], [5, 'ecrire', 'shaker'], [7, 'ecrire', 'bois'], [11, 'ecrire', 'tom'], [13, 'ecrire', 'basse'], [16, 'ecrire', 'rim'], [19, 'ecrire', 'nappe'], [22, 'glisser', 'nappe', 'lowpass', 1800, 6],
        [28, 'couper', 'kick', 'basse', 'tom', 'rim'], [27, 'ecrire', 'voix'], [32, 'recopier', 'bois', 'rhythm', '0.24 1.3. 5.2. 43.1'], [36, 'rendre', 'kick', 'basse', 'tom', 'rim'], [44, 'couper', 'voix'], [44, 'recopier', 'conga', 'motif', 'x.xx .xx. x.xx .xXx'], [50, 'rendre', 'voix'], [56, 'recopier', 'bois', 'rhythm', '0.2. 1..3 .2.4 ..1.']], plein: 36, reprise: 20, fin: 60 },
    { id: 'neon', nom: 'Back Alley', style: 'Tech house', tempo: 127, swing: .10, creation: 'metropole', texte: 'A rubber bass, a dry kick and very little else. The holes between the notes do most of the work.',
      lignes: [
        l('kick', 'short and dry, like a knock on a door', 'kick', QUATRE, '', { gain: 1, tune: 1.06 }),
        l('basse', 'the bass bounces, drag lowpass to wake it up', 'bass', 'g1 g1 g1 bb1', '..x. x.ox ..xo .xx.', { lowpass: 330, gain: .78, duck: .55 }),
        l('hat', 'tight little cymbals', 'hat', '..x. ..xx ..x. .xx.', '', { gain: .52, pan: .15 }),
        l('clap', 'a clap that arrives with friends', 'clap', '.... x... .... x..x', '', { gain: .46, room: .1 }),
        l('rim', 'something is tapping on a pipe', 'rim', '.x.. ..x. x... .x..', '', { gain: .26, pan: -.4, echo: .2 }),
        l('orgue', 'one organ chord, cut into pieces', 'organ', 'Gm7 Gm7 Gm7 Bb7', '...x ..x. .... x...', { lowpass: 1500, gain: .54, echo: .3, room: .15, duck: .2 }),
        l('voix', 'a voice that only knows two notes', 'voice', '. . . . . d4 . d4 | . . . . f4 _ . .', '', { gain: .40, echo: .45, room: .15 }),
        l('caisse', 'the drum roll before everything comes back', 'snare', '.... x... .... x... | x.x. x.x. xxxx xxxx', '', { gain: .26, room: .2 }),
      ],
      gestes: [[0, 'ecrire', 'kick'], [2, 'ecrire', 'basse'], [6, 'ecrire', 'hat'], [8, 'glisser', 'basse', 'lowpass', 780, 8], [9, 'ecrire', 'clap'], [12, 'ecrire', 'rim'], [15, 'ecrire', 'orgue'], [19, 'ecrire', 'voix'],
        [28, 'couper', 'kick', 'clap', 'hat'], [28, 'glisser', 'basse', 'lowpass', 220, 3], [31, 'ecrire', 'caisse'], [32, 'glisser', 'orgue', 'lowpass', 4200, 4], [35, 'couper', 'basse'], [36, 'couper', 'caisse'], [36, 'rendre', 'kick', 'clap', 'hat', 'basse'], [36, 'glisser', 'basse', 'lowpass', 900, 1], [44, 'recopier', 'basse', 'rhythm', '..xx .ox. x.x. ox.o'], [44, 'couper', 'voix'], [52, 'rendre', 'voix'], [52, 'glisser', 'orgue', 'lowpass', 1500, 4], [56, 'recopier', 'basse', 'rhythm', '..x. x.ox ..xo .xx.']], plein: 36, reprise: 20, fin: 60 },
    { id: 'orbite', nom: 'Long Way Up', style: 'Progressive house', tempo: 126, swing: 0, creation: 'galaxie', texte: 'It climbs for a long time before it gives you the melody. Every four bars, one small thing opens a little wider.',
      lignes: [
        l('arpege', 'each digit picks a note inside the chord', 'arp', 'Bm7 Gmaj7 D A', '0.2. 1.3. 0.2. 4.3.', { lowpass: 420, decay: .24, gain: .52, echo: .42, room: .25, duck: .35 }),
        l('kick', 'the heartbeat', 'kick', QUATRE, '', { gain: .94 }),
        l('nappe', 'a wide chord that breathes with the kick', 'pad', 'Bm7 Gmaj7 D A', 'x___ ____ ____ ____', { lowpass: 500, highpass: 170, gain: .44, room: .45, duck: .7 }),
        l('basse', 'the bass runs between the kicks', 'bass', 'b1 g1 d2 a1', '.xxx .xxx .xxx .xxo', { lowpass: 360, gain: .60, duck: .7 }),
        l('hat', 'open cymbals push everything forward', 'open', '..x. ..x. ..x. ..x.', '', { gain: .30 }),
        l('clap', 'hands, in a very large room', 'clap', '.... x... .... x...', '', { gain: .38, room: .4 }),
        l('chant', 'the melody you were waiting for', 'lead', 'f#4 _ . f#4 . b4 _ a4 | f#4 _ . d4 . e4 _ f#4 | a4 _ . a4 . d5 _ c#5 | a4 _ _ e4 _ f#4 _ _', '', { lowpass: 3000, gain: .46, echo: .32, room: .4, duck: .3 }),
        l('caisse', 'the roll that says: now', 'snare', 'x... x... x... x... | x.x. x.x. xxxx xxxx', '', { gain: .24, room: .3 }),
      ],
      gestes: [[0, 'ecrire', 'arpege'], [2, 'glisser', 'arpege', 'lowpass', 1100, 10], [3, 'ecrire', 'kick'], [6, 'ecrire', 'nappe'], [8, 'glisser', 'nappe', 'lowpass', 1800, 14], [10, 'ecrire', 'basse'], [13, 'ecrire', 'hat'], [16, 'ecrire', 'clap'], [16, 'glisser', 'arpege', 'lowpass', 2600, 8],
        [26, 'couper', 'kick', 'basse', 'clap', 'hat'], [26, 'glisser', 'arpege', 'lowpass', 600, 2], [27, 'ecrire', 'chant'], [29, 'glisser', 'arpege', 'lowpass', 4600, 7], [30, 'glisser', 'nappe', 'lowpass', 4200, 6], [33, 'ecrire', 'caisse'], [36, 'couper', 'caisse'], [36, 'rendre', 'kick', 'basse', 'clap', 'hat'], [44, 'recopier', 'arpege', 'rhythm', '0213 2435 0213 4642'], [52, 'couper', 'chant'], [54, 'glisser', 'arpege', 'lowpass', 1400, 4]], plein: 36, reprise: 20, fin: 60 },
  ];
  // Jusqu'où chaque réglage peut glisser ; « log » pour les fréquences, comme l'oreille.
  const BORNES = { gain: [0, 1.6], lowpass: [80, 8000, 'log'], highpass: [20, 2000, 'log'], room: [0, 1], echo: [0, 1], duck: [0, 1], pan: [-1, 1], squelch: [1, 22], decay: [.05, 2, 'log'], tune: [.5, 2, 'log'], wobble: [0, 1], drive: [0, 1], late: [0, .05] }, JAUGES = new Set(['lowpass', 'squelch']);
  const part = (k, v) => { const [a, b, g] = BORNES[k]; return g ? Math.log(v / a) / Math.log(b / a) : (v - a) / (b - a); }, valeur = (k, x) => { const [a, b, g] = BORNES[k]; x = Math.max(0, Math.min(1, x)); const v = g ? a * (b / a) ** x : a + (b - a) * x; return v > 20 ? Math.round(v) : Math.round(v * 100) / 100; };
  const ecrit = v => String(v).replace(/^(-?)0\./, '$1.');

  // Chaque création (js/airs/) et chaque ville (js/escales.js) a son morceau : ils s'ouvrent et se modifient ici aussi, rangés par salle.
  const creer = ({ $, calme, contexte, choisir, salles = [] }) => {
    let hote = $('musique');                          // la page qui accueille le code : Music, ou celle d'une ville
    const el = (n, c, t) => { const e = document.createElement(n); if (c) e.className = c; if (t !== undefined) e.textContent = t; return e; }, partition = $('partition'), onde = $('onde'), crayon = onde.getContext('2d');
    let M = MORCEAUX[0], lignes = Platine.depart(M), vues = [], table = null, minuteur = 0, joue = false, pas = 0, quand = 0, file = [], histoire = [], ici = -1, coup = -9, tempsFort = false, image = 0, ouvert = false, aRemettre = false, teinte = '#fff', encre = '#fff';
    const s16 = () => 15 / M.tempo;

    // ---------- L'écran : chaque ligne du code, ses cases et ses nombres ----------
    const morceaux = x => {                          // le texte de la ligne, découpé en petits bouts colorés
      const out = [[x.instrument, 'm'], ['("', 'p']], cases = (quoi, frappes) => { const t = x[quoi]; let p = 0; for (const c of t.matchAll(frappes ? /[xXo_.\d]/g : /[^\s|]+/g)) { if (c.index > p) out.push([t.slice(p, c.index), 'p']); out.push([c[0], 'case' + (/[._]/.test(c[0]) ? ' vide' : ''), { quoi, de: c.index }]); p = c.index + c[0].length; } if (p < t.length) out.push([t.slice(p), 'p']); };
      cases('motif', Platine.FRAPPES.has(x.instrument)); out.push(['")', 'p']); if (x.rhythm) { out.push(['\u200b.', 'p'], ['rhythm', 't'], ['("', 'p']); cases('rhythm', true); out.push(['")', 'p']); }
      for (const k in x.reglages) out.push(['\u200b.', 'p'], [k, 't'], ['(', 'p'], [ecrit(x.reglages[k]), 'n', { k }], [')', 'p']); return out;
    };
    const peindreLigne = (v, combien = 1e9) => {
      const x = v.x, bouts = []; let n = combien; v.cases = {}; v.nombres = {};
      for (const [t, c, d] of morceaux(x)) {
        if (n <= 0) break; const s = el('span', c, t.slice(0, n)); n -= t.length;
        if (d?.quoi) { s.dataset.quoi = d.quoi; s.dataset.de = d.de; v.cases[d.quoi + d.de] = s; }
        if (d?.k) { s.dataset.k = d.k; s.tabIndex = 0; s.setAttribute('role', 'slider'); s.setAttribute('aria-label', `${x.instrument}, ${d.k}`); s.setAttribute('aria-valuemin', BORNES[d.k][0]); s.setAttribute('aria-valuemax', BORNES[d.k][1]); s.setAttribute('aria-valuenow', x.reglages[d.k]); s.style.setProperty('--v', part(d.k, x.reglages[d.k])); if (JAUGES.has(d.k)) s.classList.add('jauge'); v.nombres[d.k] = s; }
        bouts.push(s);
      }
      v.code.replaceChildren(...bouts); v.allumees = [];
    };
    const nombre = (v, k) => { const s = v.nombres[k]; if (!s) return; s.textContent = ecrit(v.x.reglages[k]); s.style.setProperty('--v', part(k, v.x.reglages[k])); s.setAttribute('aria-valuenow', v.x.reglages[k]); };
    const marquer = v => { v.boite.classList.toggle('coupee', v.x.coupee); v.num.setAttribute('aria-pressed', !!v.x.coupee); };
    const taille = x => morceaux(x).reduce((n, [t]) => n + t.length, 0);
    // Taper une ligne : lettre après lettre, le temps d'une mesure.
    const taper = v => { v.boite.classList.remove('attente'); if (calme || !joue) { v.tape = null; peindreLigne(v); return; } v.tape = { de: performance.now(), duree: Platine.TAPE * 16 * s16() * 1000 * .92, n: taille(v.x) }; peindreLigne(v, 0); if (matchMedia('(max-width:820px)').matches) v.boite.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    const dresser = () => {
      vues = lignes.map((x, i) => {
        const boite = el('div', 'piste'), num = el('button', 'num'), mot = el('p', 'mot', x.mot), code = el('p', 'code'), roule = el('canvas', 'roule'); num.type = 'button'; num.append(el('i', '', i + 1)); num.setAttribute('aria-label', `Mute ${x.instrument}`); num.title = 'Mute or unmute this line'; roule.setAttribute('aria-hidden', 'true');
        boite.append(num, mot, code, roule); const v = { x, boite, num, code, roule, trait: roule.getContext('2d'), cases: {}, nombres: {}, allumees: [], eclat: 0 }; peindreLigne(v); marquer(v); boite.classList.toggle('attente', !x.ecrite); return v;
      }); partition.replaceChildren(...vues.map(v => v.boite)); mesurer();
    };
    const mesurer = () => { const d = Math.min(2, devicePixelRatio || 1); for (const c of [onde, ...vues.map(v => v.roule)]) { const w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (w && (c.width !== w || c.height !== h)) { c.width = w; c.height = h; } } const st = getComputedStyle($('ecran')); teinte = st.getPropertyValue('--teinte').trim() || '#fff'; encre = st.color; };
    new ResizeObserver(mesurer).observe(partition);

    // ---------- Le métronome : il prépare les notes un peu à l'avance, pour que rien ne tremble ----------
    const montrer = (t, f) => file.push([t, f]);
    const avancer = () => {
      const ctx = table.ctx, limite = ctx.currentTime + .20; if (quand < ctx.currentTime - .3) quand = ctx.currentTime + .05;
      while (quand < limite) {
        const m = Math.floor(pas / 16), q = pas % 16, t = quand + (q % 2 ? M.swing * s16() : 0);
        if (!q) {
          if (m >= M.fin) { reprendre(M.reprise, true); pas = M.reprise * 16; continue; }
          for (const g of M.gestes) if (g[0] === m) { Platine.appliquer(lignes, g, calme && g[1] === 'ecrire'); const [, quoi, id] = g, v = vues.find(v => v.x.id === id); montrer(quand, () => { if (quoi === 'ecrire' && v.boite.classList.contains('attente')) taper(v); else if (quoi === 'recopier') { v.eclat = performance.now(); peindreLigne(v); } else for (const w of vues) marquer(w); }); }
          for (const x of lignes) if (x.ecrite) x.partition = Platine.lire(x, m); montrer(quand, () => { ici = m; situer(); });
        }
        for (const x of lignes) { if (x.pentes) Platine.pentes(x, pas / 16); if (!(q % 2)) table.regler(x, quand); }
        for (const [i, x] of lignes.entries()) if (x.ecrite && !x.coupee && x.sonne <= m) for (const e of x.partition || []) if (Math.floor(e.pas + .01) === q) { const t2 = t + (e.pas - q) * s16(); table.jouer(x, e, t2, lignes); montrer(t2, () => allumer(vues[i], e, t2)); if (Platine.GROSSES.has(x.instrument)) { const grand = !q && !(m % 4); montrer(t, () => { coup = performance.now(); tempsFort ||= grand; }); } }
        histoire.push([quand, pas]); if (histoire.length > 80) histoire.shift(); quand += s16(); pas++;
      }
    };
    // Revient à l'état du morceau à une mesure donnée, sans toucher à ce que le visiteur a changé lui-même.
    const reprendre = (mesure, enDouceur) => {
      const L = Platine.etatA(M, mesure);
      lignes.forEach((x, i) => { const y = L[i]; x.pentes = y.pentes; x.ecrite = y.ecrite || enDouceur; x.sonne = y.ecrite ? y.sonne : enDouceur ? 0 : Infinity; if (!y.ecrite && enDouceur) y.coupee = true; if (!x.tenu.coupee) x.coupee = y.coupee; for (const k of ['motif', 'rhythm']) if (x[k] !== undefined && !x.tenu[k]) x[k] = y[k]; for (const k in x.reglages) if (!x.tenu[k]) x.reglages[k] = y.reglages[k]; if (x.ecrite) x.partition = Platine.lire(x, mesure); });
      const f = () => vues.forEach(v => { v.tape = null; peindreLigne(v); marquer(v); v.boite.classList.toggle('attente', !v.x.ecrite); }); if (enDouceur) montrer(quand, f); else f();
    };
    const allumer = (v, e, t) => { for (const s of [v.cases['motif' + e.i], e.j >= 0 && v.cases['rhythm' + e.j]]) if (s) { s.classList.remove('sonne'); void s.offsetWidth; s.classList.add('sonne'); v.allumees.push([s, t + Math.max(.11, e.long * s16() * .9)]); } v.eclat = performance.now(); };
    const demarrer = async (mesure = 0) => {
      const ctx = contexte(); if (table) table.fermer(); table = Platine.creer(ctx, ctx.destination, M.voile); table.temps(s16(), M.tempo); file = []; histoire = []; joue = true; aRemettre = false; reprendre(mesure, false); pas = mesure * 16; ici = mesure;
      for (const x of lignes) table.regler(x, ctx.currentTime, true); quand = ctx.currentTime + .12; clearInterval(minuteur); minuteur = setInterval(avancer, 30); avancer(); etat();
    };
    const arreter = () => { if (!joue) return; joue = false; clearInterval(minuteur); if (table) table.fermer(); table = null; file = []; for (const v of vues) { for (const [s] of v.allumees) s.classList.remove('sonne'); v.allumees = []; if (v.tape) { v.tape = null; peindreLigne(v); } } aRemettre = true; etat(); };
    const etat = () => { hote.classList.toggle('enJeu', joue); hote.classList.toggle('ecoutee', joue || aRemettre); $('jouerMusique').setAttribute('aria-pressed', joue); $('jouerMusique').querySelector('span').textContent = joue ? 'Pause' : aRemettre ? 'Resume' : 'Play'; $('grandJouer').hidden = joue || aRemettre; situer(); };
    const situer = () => { const m = Math.max(0, ici), n = lignes.filter(x => x.ecrite).length; $('avancee').style.setProperty('--v', joue || aRemettre ? m / M.fin : 0); $('oueEst').textContent = joue || aRemettre ? `Bar ${m + 1}, ${n} of ${lignes.length} lines written` : `${lignes.length} lines of code, ${M.tempo} beats per minute`; };
    // Un morceau de ville renvoie à sa ville et à la chanson qui a donné l'envie de l'écrire.
    const esprit = () => { const p = $('espritMusique'), lien = (t, h) => { const a = el('a', '', t); a.href = h; return a; }; p.replaceChildren(); p.hidden = !M.ville && !M.air; if (p.hidden) return; p.append(lien(M.ville ? 'See the city' : 'See the creation', '#' + M.creation)); if (M.esprit) { const a = lien(`“${M.esprit.titre}” by ${M.esprit.artiste}`, 'https://www.tiktok.com/@zigzagfm.music/video/' + M.esprit.video); a.target = '_blank'; a.rel = 'noopener'; p.append('. In the spirit of ', a, '.'); } };
    const reglerMorceau = (n, garder) => { const jouait = joue; if (jouait) arreter(); M = n; lignes = Platine.depart(M); ici = 0; aRemettre = false; dresser(); etat(); situerRayon(); for (const b of $('morceaux').children) { const la = b.dataset.id === M.id, rang = $('morceaux'); b.toggleAttribute('aria-current', la); if (la) glisser(rang, b); } $('titreMusique').textContent = M.nom; $('texteMusique').textContent = M.texte; $('styleMusique').textContent = `${M.style}, ${M.tempo} bpm`; esprit(); choisir(M); mesurer(); if (jouait && garder) demarrer(0); };

    // ---------- Chaque image : ce qui sonne s'allume, les notes défilent sous leur ligne ----------
    const dessiner = () => {
      if (!ouvert) return; image = requestAnimationFrame(dessiner); const n = performance.now(); let t = 0, p = ici * 16;
      if (joue) { const c = table.ctx, retard = c.outputLatency || c.baseLatency || 0; t = c.currentTime - retard; file.sort((a, b) => a[0] - b[0]); while (file.length && file[0][0] <= t) file.shift()[1](); for (const h of histoire) if (h[0] <= t) p = h[1] + (t - h[0]) / s16(); dernier = p; } else p = dernier; if (calme) p = Math.floor(p / 16) * 16;
      for (const v of vues) {
        if (v.tape) { const k = Math.min(1, (n - v.tape.de) / v.tape.duree), combien = Math.floor(k * v.tape.n); if (combien !== v.tape.vu) { v.tape.vu = combien; peindreLigne(v, combien); } v.boite.classList.toggle('tape', k < 1); if (k >= 1) v.tape = null; }
        if (joue && v.x.pentes) for (const k in v.x.pentes) nombre(v, k); if (v.allumees.length) v.allumees = v.allumees.filter(([s, f]) => f > t || (s.classList.remove('sonne'), false));
        v.boite.style.setProperty('--eclat', joue ? Math.exp(-(n - v.eclat) / 160).toFixed(2) : 0); if (!v.boite.classList.contains('attente')) rouler(v, p);
      }
      const force = joue ? Math.exp(-(n - coup) / 170) : 0; $('ecran').style.setProperty('--coup', force.toFixed(3)); tracer();
    };
    let dernier = 0; const RANG = new Map();
    const rouler = (v, p) => {
      const c = v.trait, W = v.roule.width, H = v.roule.height; if (!W) return; c.clearRect(0, 0, W, H); const x = v.x, u = W / (W / (devicePixelRatio || 1) < 420 ? 34 : 66), tete = W * .28, m0 = Math.max(0, Math.floor((p - tete / u) / 16)), m1 = Math.floor((p + (W - tete) / u) / 16), cle = x.motif + '/' + x.rhythm; let r = RANG.get(cle); if (!r) { const tout = []; for (let m = 0; m < 8; m++) for (const e of Platine.lire(x, m)) if (e.notes) tout.push(...e.notes); RANG.set(cle, r = [Math.min(...tout), Math.max(...tout)]); }
      const ferme = x.coupee; for (let m = m0; m <= m1; m++) { if (m < x.sonne && joue) continue; for (const e of Platine.lire(x, m)) { const a = tete + (m * 16 + e.pas - p) * u, w = Math.max(2, e.long * u - Math.max(1, u * .18)), la = a <= tete && a + w > tete, passe = a + w <= tete; c.globalAlpha = (ferme ? .16 : la ? 1 : passe ? .26 : .50) * Math.min(1, Math.max(0, a + w) / (W * .10)) * Math.min(1, Math.max(0, W - a) / (W * .16)); c.fillStyle = la && !ferme ? encre : teinte;
        const h = e.notes ? Math.max(3, H / 7) : H * .42; for (const n of e.notes || [0]) { const y = e.notes ? (H - h) * (1 - (r[1] > r[0] ? (n - r[0]) / (r[1] - r[0]) : .5)) : (H - h) / 2; c.beginPath(); c.roundRect ? c.roundRect(a, y, e.notes ? w : Math.min(w, u * .8), h, h / 2.6) : c.rect(a, y, w, h); c.fill(); } } }
      c.globalAlpha = .4; c.fillStyle = encre; c.fillRect(Math.round(tete), 0, Math.max(1, Math.round(devicePixelRatio || 1)), H);
    };
    const points = new Float32Array(2048), tracer = () => {
      const W = onde.width, H = onde.height; if (!W) return; crayon.clearRect(0, 0, W, H); crayon.strokeStyle = teinte; crayon.lineWidth = Math.max(1.5, H / 34); crayon.lineJoin = 'round'; if (joue) table.oeil.getFloatTimeDomainData(points); else points.fill(0);
      let d = 0; if (joue) for (let i = 1; i < 900; i++) if (points[i - 1] < 0 && points[i] >= 0) { d = i; break; } crayon.beginPath(); for (let i = 0; i <= 240; i++) { const x = i / 240, y = H / 2 - points[d + Math.floor(x * 1100)] * H * .62 * Math.sin(Math.PI * x) ** .5; i ? crayon.lineTo(x * W, y) : crayon.moveTo(0, y); } crayon.stroke();
    };

    // ---------- Les mains du visiteur ----------
    const vueDe = e => { const b = e.target.closest('.piste'); return b && vues.find(v => v.boite === b); }, poser = (v, k, x) => { v.x.reglages[k] = valeur(k, x); v.x.tenu[k] = true; if (v.x.pentes) delete v.x.pentes[k]; nombre(v, k); };
    let tire = null; partition.addEventListener('pointerdown', e => { const s = e.target.closest('[data-k]'), v = vueDe(e); if (!s || !v || v.tape) return; tire = { v, k: s.dataset.k, x: e.clientX, de: part(s.dataset.k, v.x.reglages[s.dataset.k]) }; s.setPointerCapture(e.pointerId); s.classList.add('tenu'); if (e.pointerType === 'mouse') e.preventDefault(); s.focus({ preventScroll: true, focusVisible: false }); });
    partition.addEventListener('pointermove', e => { if (tire) poser(tire.v, tire.k, tire.de + (e.clientX - tire.x) / 220); }); for (const f of ['pointerup', 'pointercancel']) partition.addEventListener(f, () => { if (tire) tire.v.nombres[tire.k]?.classList.remove('tenu'); tire = null; });
    partition.addEventListener('keydown', e => { const s = e.target.closest('[data-k]'), v = vueDe(e), d = { ArrowRight: .04, ArrowUp: .04, ArrowLeft: -.04, ArrowDown: -.04 }[e.key]; if (!s || !v || !d) return; e.preventDefault(); e.stopPropagation(); poser(v, s.dataset.k, part(s.dataset.k, v.x.reglages[s.dataset.k]) + d); });
    partition.addEventListener('click', e => {
      const v = vueDe(e); if (!v) return; const x = v.x; if (e.target.closest('.num')) { x.coupee = !x.coupee; x.tenu.coupee = true; marquer(v); return; }
      const s = e.target.closest('.case'); if (!s || v.tape) return; const quoi = s.dataset.quoi, de = +s.dataset.de, t = x[quoi], a = s.textContent, origine = M.lignes.find(y => y.id === x.id)[quoi], frappes = quoi === 'rhythm' || Platine.FRAPPES.has(x.instrument); let b = '.';
      if (a === '.' || a === '_') { if (frappes) b = /\d/.test(t) ? (/\d/.test(origine[de]) ? origine[de] : '0') : /[xXo]/.test(origine[de]) ? origine[de] : 'x'; else { const avant = t.slice(0, de).match(/[a-g][#b]?\d/g), apres = t.slice(de).match(/[a-g][#b]?\d/); b = avant ? avant[avant.length - 1] : apres[0]; } } else if (!frappes && x.rhythm) return;
      x[quoi] = t.slice(0, de) + b + t.slice(de + a.length); x.tenu[quoi] = true; if (x.ecrite) x.partition = Platine.lire(x, Math.floor(Math.max(0, pas - 1) / 16)); peindreLigne(v);
    });
    const basculer = () => { if (joue) arreter(); else demarrer(aRemettre ? Math.max(0, ici) : 0); }; $('jouerMusique').addEventListener('click', basculer); $('grandJouer').addEventListener('click', () => { basculer(); $('jouerMusique').focus({ preventScroll: true, focusVisible: false }); });
    const neuf = () => { lignes = Platine.depart(M); ici = 0; dernier = 0; dresser(); }; $('debutMusique').addEventListener('click', () => { neuf(); demarrer(0); }); $('pleinMusique').addEventListener('click', () => demarrer(M.plein));
    addEventListener('keydown', e => { if (!ouvert || e.key !== ' ' || e.target.closest('button,a,input,[role=slider]')) return; e.preventDefault(); basculer(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) arreter(); });
    // Les rayons : les morceaux écrits pour eux-mêmes d'abord, puis un rayon par salle, et le tour du monde. Un seul est ouvert à la fois.
    let RAYONS = [], rayon = null;
    const ranger = () => {
      if (RAYONS.length) return; const airs = window.AIRS?.tous || [];
      RAYONS = [{ nom: 'Custom creations', l: MORCEAUX }, ...salles.map(s => ({ nom: s.nom, l: s.ids.map(id => airs.find(m => m.creation === id)).filter(Boolean) })), { nom: 'Around the world', l: window.ESCALES || [] }].filter(r => r.l.length);
      $('rayons').replaceChildren(...RAYONS.map(r => { const b = r.b = el('button', 'rayon', r.nom); b.type = 'button'; b.addEventListener('click', () => ouvrirRayon(r)); return b; }));
    };
    const glisser = (rang, b) => { if (rang.scrollWidth > rang.clientWidth) rang.scrollTo({ left: b.offsetLeft - rang.offsetLeft - 16, behavior: calme ? 'auto' : 'smooth' }); };
    const ouvrirRayon = r => {
      if (rayon === r) return; rayon = r; for (const x of RAYONS) x.b.setAttribute('aria-pressed', x === r); glisser($('rayons'), r.b);
      $('morceaux').replaceChildren(...r.l.map(m => { const b = el('button', 'morceau'); b.type = 'button'; b.dataset.id = m.id; b.toggleAttribute('aria-current', m === M); const i = el('img'); i.src = `img/${m.creation}.jpg`; i.alt = ''; i.loading = 'lazy'; i.width = 576; i.height = 632; const t = el('span'); t.append(el('b', '', m.nom), el('small', '', `${m.style}, ${m.tempo} bpm`)); b.append(i, t); b.addEventListener('click', () => { if (m !== M) reglerMorceau(m, true); }); return b; })); $('morceaux').scrollLeft = 0;
    };
    // Le rayon du morceau choisi s'ouvre avec lui.
    const situerRayon = () => { const r = RAYONS.find(r => r.l.includes(M)); if (r) ouvrirRayon(r); };

    const raies = new Uint8Array(1024);
    return {
      // Le même code sert sur deux pages : il s'installe dans celle qui l'appelle.
      ouvrir(quoi, chez = $('musique')) { ouvert = true; if (chez.id === 'musique') ranger(); const platine = $('ecran').parentNode; if (platine.parentNode !== chez) { if (chez.id === 'musique') chez.prepend(platine); else chez.append(platine); } hote = chez; reglerMorceau(typeof quoi === 'object' && quoi || RAYONS.flatMap(r => r.l).find(m => m.id === quoi) || M); cancelAnimationFrame(image); image = requestAnimationFrame(dessiner); }, quitter() { if (!ouvert) return; ouvert = false; arreter(); cancelAnimationFrame(image); },
      // La création accrochée à côté danse : graves, médiums, aigus, et vrai au premier temps de chaque phrase.
      lire() { if (!joue || !table) return null; const bande = Platine.bandes(table, raies, (performance.now() - coup) / 1000), fort = tempsFort; tempsFort = false; return { bande, fort }; },
      demarrer, get joue() { return joue; },
    };
  };
  return { creer, MORCEAUX };
})();
