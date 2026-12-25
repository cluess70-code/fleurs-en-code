"""Écrit js/vignettes.js : de petites copies des images, pour la visite ouverte par un double-clic.
Un navigateur refuse de lire un fichier image comme une texture ; il accepte une image écrite dans un script.
Usage : python3 outils/vignettes.py"""
import base64, io, json, pathlib
from PIL import Image

racine = pathlib.Path(__file__).resolve().parent.parent
sauf = {'partage', 'atelier', 'exemple-chat', 'visite',  # et les villes, qui ne sont pas dans le musée
        'paris', 'londres', 'rome', 'lecaire', 'newyork', 'rio', 'tokyo', 'pekin', 'sydney', 'istanbul', 'bouquet-automne', 'bouquet-corail', 'bouquet-lilas', 'bouquet-pivoines', 'bouquet-soleil', 'bouquet-tulipes', 'bouquet-prune', 'bouquet-roses', 'bouquet-baies', 'bouquet-tournesols',
        'moscou', 'barcelone', 'dubai', 'singapour', 'sanfrancisco', 'athenes', 'venise', 'agra', 'bangkok', 'lecap'}
images = {}
for f in sorted((racine / 'img').glob('*.jpg')):
    if f.stem in sauf:
        continue
    b = io.BytesIO()
    Image.open(f).convert('RGB').resize((288, 316), Image.LANCZOS).save(b, 'JPEG', quality=74)
    images[f.stem] = 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()
(racine / 'js' / 'vignettes.js').write_text('// Écrit par outils/vignettes.py, chargé seulement quand le site est ouvert depuis un fichier.\nwindow.VIGNETTES = ' + json.dumps(images, indent=0) + ';\n', encoding='utf-8')
