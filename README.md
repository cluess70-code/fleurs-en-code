# Fleurs en code

Des illustrations animées, dessinées entièrement par du code : lys, Terre, papillons, méduses, galaxie, carpes koï, baleine, cerisier, aurore boréale, feu d'artifice.

Le site en ligne : https://cluess70-code.github.io/fleurs-en-code/

Sur ton ordinateur, un double-clic sur `index.html` suffit. Il n'y a rien à installer.

- `js/moteur.js` : transforme n'importe quelle scène en caractères lumineux.
- `js/creations/` : un fichier par création (formes, couleurs, mouvement).
- `js/app.js` : la galerie, les salles, les boutons, la souris. `js/titre.js` : le grand titre en caractères. `polices/` : Mona Sans et JetBrains Mono (licence OFL). `style.css` : la mise en page.
- `img/` : les images fixes de la galerie, une par création.

Pour ajouter une création : copie un fichier de `js/creations/`, change son `id`, son `nom` et son `envie` (le texte du bouton), ajoute une image `img/<id>.jpg`, puis une ligne `<script>` dans `index.html`. Ajoute enfin son `id` à une salle dans `SALLES`, au début de `js/app.js`.

Contours des continents : Natural Earth (domaine public).
