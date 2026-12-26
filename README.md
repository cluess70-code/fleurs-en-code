# Fleurs en code

Animated illustrations drawn entirely in code, in nine rooms: garden, bouquets, trees, water, landscapes, animals, sky, night and paintings.

Live site: https://cluess70-code.github.io/fleurs-en-code/

On your computer, double-click `index.html`. There is nothing to install.

- `js/moteur.js`: turns any scene into glowing characters.
- `js/creations/`: the creations (shapes, colors, motion). Shared tools are in `js/flore.js` (flowers, trees), `js/faune.js` (animals), `js/relief.js` and `js/chair.js` (3D masterpieces).
- `js/catalogue.js`: what the pages show of every creation (name, colors, sentences) and which files draw it. Written by `node outils/catalogue.mjs`: run it again after adding or changing a creation.
- `js/paquets.js`: loads code only when it is needed. A creation’s code arrives when you look at it; the museum, Studio, Music and World pages arrive when you open them, or as soon as you point at their link.
- `js/paysage.js`: the landscape engine (land, sky, water, clouds, camera that circles the scene). `js/reliefs/` holds the real shape of five places, one file each, prepared by `outils/reliefs.py` from public elevation data.
- `js/creations/tableaux.js` and `js/tableaux/`: nine famous paintings, repainted stroke by stroke. The strokes are computed in advance by `outils/peindre.py` and `outils/plans.py` from a reproduction; the site loads no photo of them.
- `js/app.js`: gallery, rooms, buttons, cards. `js/barre.js`: top bar. `js/loupe.js`: full screen and zoom. `js/envers.js`: behind the scenes. `js/visite.js`: the 3D museum. `js/parcours.js`: its four themed tours (rooms, artworks, pace, music); to add one, copy a block and change it. `js/atelier.js`: the studio.
- `js/jouer.js`: the ways to play. `JEUX` lists what each creation offers (water a flower, feed the koi, skip a stone), `MOTEURS` says how each gesture works; whatever appears is drawn into the scene before it turns into characters.
- `js/sens.js` and `js/son.js`: microphone, camera and sound. Nothing starts without a click and nothing leaves the browser.
- `js/heure.js`: walls, light, moon and seasons follow the visitor's clock.
- `js/compositeur.js`: the studio's bouquet maker: every flower of the site (color, season, care), how the stems arrange themselves, moving them by hand, the florist's list. Pictures of the stems are in `img/tiges/`.
- `js/fleuriste.js` and `js/trace.js`: the studio's flower composer and its living brushes. Everything fits in the link.
- `js/bouquetier.js`: the florist's bench (flowers, paper, ribbon, spiral of stems). Each bouquet in `js/creations/bouquets.js` is a list of flowers. The 3D museum has eight doors, so this room is not in the tour.
- `js/favoris.js`: hearts and the visitor's own room, kept in the browser. `js/fonds.js`: wallpapers at the exact size of a phone, tablet or computer.
- `js/monde.js`: the World page. A globe made of characters, lit by the real position of the sun, with one light per city. `js/terres.js` is the map of the land, prepared by `outils/terres.py`. `js/ville.js` builds the cities (blocks, roofs, domes, bridges, traffic), described in `js/creations/villes1.js` to `villes5.js`.
- `js/platine.js` and `js/musique.js`: the Music page. A tiny music language (drum patterns, notes, chords, settings) played live with the Web Audio API, no recording, and nine original tracks written in it. `js/escales.js`: one more original track per city of the World page, each in its own genre. They play from the globe (`radio` in `js/app.js`), from the Music page, and from the city’s page, where the same machine writes the code live beside the image.
- `js/lutherie.js`: about a hundred instruments made for specific styles (808, jazz, tape and rock drum kits, fretless, slap, dub and picked basses, Rhodes, Farfisa, surf and fuzz guitars, several voices). Every city and creation track has its own band: before adding one, pick instruments that belong to its genre, and avoid sharing more than four with any other track.
- `js/airs.js` and `js/airs/`: one original track per creation, 90 niche genres from Ethio-jazz to dungeon synth, one file per room, loaded when you open a creation of that room. Each `air(...)` block holds the lines of code, the rhythm lines that drop out (`creux`), the melody (`chant`) and its second phrase (`reponse`). On the Music page, `js/musique.js` sorts them by room; the nine tracks not tied to a creation are under “Custom creations”.
- `js/vivant.js`: real-life changes added to the colors (seasons, weather, time of day, age of a flower), chosen in the right column of a creation.
- `js/textes.js`: the short text of each creation.
- `langues/fr/`: every text of the site in French, next to its English version.

To add a creation: copy a file from `js/creations/`, change its `id`, `nom` and `envie`, add `img/<id>.jpg`, a text in `js/textes.js`, its music in `js/airs/`, a `<script>` line in `index.html`, then its `id` in `SALLES` at the top of `js/app.js`.

Credits: museum signs set in Cinzel (The Cinzel Project Authors, SIL Open Font License). Museum statues made from the free 3D scans of the Three D Scans project (threedscans.com). Sample photo by Stefan van der Walt (CC0). Paintings in the public domain (Van Gogh, Hokusai, Leonardo da Vinci, Munch, Vermeer, Klimt, Matejko, Friedrich, Monet), after Wikimedia Commons reproductions. Globe: Natural Earth (public domain). Elevation: Terrain Tiles (Mapzen, Registry of Open Data on AWS), built from SRTM and GMTED2010 (U.S. Geological Survey), ETOPO1 (NOAA), EU-DEM (produced using Copernicus data and information funded by the European Union) and Kartverket (Norway). Continent outlines: Natural Earth (public domain). Fonts: Unbounded, Figtree, Mona Sans, JetBrains Mono (OFL).
