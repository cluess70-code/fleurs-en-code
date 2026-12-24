# Fleurs en code

Des illustrations animées, dessinées entièrement par du code, dans sept salles : le jardin, les arbres, l'eau, les animaux, le ciel, la nuit et les tableaux.

Le site en ligne : https://cluess70-code.github.io/fleurs-en-code/

Sur ton ordinateur, un double-clic sur `index.html` suffit. Il n'y a rien à installer.

- `js/moteur.js` : transforme n'importe quelle scène en caractères lumineux.
- `js/creations/` : un fichier par création (formes, couleurs, mouvement).
- `js/flore.js` : les outils communs aux fleurs, aux arbres et aux scènes de nuit (pétales en 3D, branches, feuilles, essaims de lumières). Leurs descriptions sont dans `fleurs.js`, `arbres.js` et `nuits.js`.
- `js/relief.js` : les outils des pièces maîtresses, une par salle : une vraie scène en 3D, dont on fait le tour, avec une lumière qui porte des ombres. Le bouquet est dans `js/creations/bouquet.js`, l’arbre millénaire dans `millenaire.js`, le grand récif dans `barriere.js`, le système solaire dans `systeme.js`, la ville illuminée dans `metropole.js`, la savane dans `savane.js` (les animaux sont modelés avec `js/chair.js`).
- `js/faune.js` : les outils communs aux animaux (un squelette couvert de poils, de plumes ou d'écailles). Les animaux sont dans `animaux.js` et `eaux.js`, les scènes de ciel dans `ciels.js`.
- `js/creations/tableaux.js` : neuf tableaux célèbres qui se peignent coup par coup, puis dont les plans s'écartent en 3D. Les coups de pinceau de chaque œuvre (place, taille, sens, couleur, plan) sont dans `js/tableaux/`. Ils sont calculés d'avance par `outils/peindre.py` et `outils/plans.py` à partir d'une reproduction de l'œuvre ; aucune photo n'est chargée par le site.
- `js/app.js` : la galerie, les salles, les boutons, la souris. `js/titre.js` : le grand titre en caractères. `polices/` : Unbounded, Figtree, Mona Sans et JetBrains Mono (licence OFL). `style.css` : la mise en page.
- `js/sens.js` : le souffle dans le micro et la main devant la caméra. Rien ne s'allume sans un clic, et rien ne quitte le navigateur.
- `js/son.js` : les ambiances, fabriquées en code avec le son du navigateur, et la danse sur un morceau choisi par le visiteur (le fichier n'est jamais envoyé).
- `js/heure.js` : les murs, la lumière, la lune (dans sa vraie phase) et la neige, les pétales, les lucioles ou les feuilles, d'après l'horloge et le fuseau du visiteur.
- `js/envers.js` : l'envers du décor sur l'accueil. Le défilement montre les étapes du moteur (dessin calculé, cases, caractères, lumière) sur le dragon, puis le cerisier et le trou noir.
- `js/visite.js` : la visite. Un musée en 3D (un hall, sept salles) où l'on avance de halte en halte avec des flèches au sol, avec chaque création accrochée au mur ; celle qu'on regarde est redessinée en direct par le moteur. `js/vignettes.js` (écrit par `outils/vignettes.py`) contient de petites copies des images, chargées seulement quand le site est ouvert par un double-clic.
- `js/textes.js` : la petite description de chaque création, et l'histoire vraie de chaque tableau.
- `js/loupe.js` : le plein écran, le zoom jusqu'aux caractères et le déplacement, pour toutes les créations.
- Les cartes à offrir (dans `app.js`) : le message tient dans l'adresse `#carte?...`, rien n'est enregistré.
- `js/atelier.js` : l'atelier, qui dessine un mot ou une photo du visiteur. Tout reste dans son navigateur.
- `img/` : les images fixes de la galerie, une par création.

Pour ajouter une création : copie un fichier de `js/creations/`, change son `id`, son `nom` et son `envie` (le texte du bouton), ajoute une image `img/<id>.jpg`, une description dans `js/textes.js`, puis une ligne `<script>` dans `index.html`. Ajoute enfin son `id` à une salle dans `SALLES`, au début de `js/app.js`.

Photo d'exemple de l'atelier : Stefan van der Walt (CC0).

Tableaux : œuvres du domaine public (Van Gogh, Hokusai, Léonard de Vinci, Munch, Vermeer, Klimt, Matejko, Friedrich, Monet), d'après les reproductions de Wikimedia Commons.

Contours des continents : Natural Earth (domaine public).

La barre du haut est dans `js/barre.js` : le logo fleuri (calculé, copie dans `img/logo.svg`), le projecteur qui suit l'onglet et le menu des galeries, construit d'après `SALLES`. `js/acceleration.js` prévient le visiteur quand son navigateur dessine sans carte graphique.
