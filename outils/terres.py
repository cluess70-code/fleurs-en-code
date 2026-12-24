"""Prépare js/terres.js : la carte des terres du globe, un bit par case, tirée de Natural Earth (domaine public).

Usage : python3 outils/terres.py ne_50m_land.geojson ne_50m_lakes.geojson
"""
import base64, json, pathlib, sys
from PIL import Image, ImageDraw

L, H, FIN = 720, 360, 6                      # une case fait un demi-degré ; le dessin est fait six fois plus fin
ici = pathlib.Path(__file__).resolve().parent.parent
carte = Image.new('L', (L * FIN, H * FIN)); d = ImageDraw.Draw(carte)
place = lambda anneau: [((x + 180) / 360 * L * FIN, (90 - y) / 180 * H * FIN) for x, y, *_ in anneau]
for fichier, plein in zip(sys.argv[1:3], (255, 0)):
    for f in json.load(open(fichier))['features']:
        g = f['geometry']
        if not plein and (f['properties'].get('scalerank') or 0) > 2: continue   # seulement les très grands lacs
        for poly in g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]:
            d.polygon(place(poly[0]), fill=plein)
            for trou in poly[1:]: d.polygon(place(trou), fill=255 - plein)
bits = carte.resize((L, H), Image.BOX).point(lambda v: 255 if v > 118 else 0).convert('1')
(ici / 'js/terres.js').write_text('// Fabriqué par outils/terres.py : les terres émergées, une case tous les demi-degrés. Données : Natural Earth, domaine public.\n'
    f"const TERRES = {{ l: {L}, h: {H}, bits: '{base64.b64encode(bits.tobytes()).decode()}' }};\n")
