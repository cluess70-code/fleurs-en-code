"""Prépare js/reliefs.js : le vrai relief des grands paysages, tiré de données d'altitude publiques.

Source : Terrain Tiles (Registry of Open Data on AWS), format terrarium. Usage : python3 outils/reliefs.py [dossier des tuiles]
Chaque lieu a deux carrés : le proche, détaillé, et le lointain, pour l'horizon. Le nord est en haut.
"""
import io, math, pathlib, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image

LIEUX = {  # latitude, longitude, côté proche (m), points, côté lointain (m), points, pas d'altitude (m)
    'montblanc': (45.8450, 6.8800, 21000, 260, 130000, 130, 8),
    'kilimandjaro': (-3.0720, 37.3550, 46000, 230, 220000, 100, 8),
    'fuji': (35.3760, 138.7400, 38000, 230, 170000, 130, 6),
    'canyon': (36.0850, -112.1050, 20000, 270, 90000, 120, 6),
    'fjord': (62.1080, 7.1000, 14000, 250, 90000, 130, 6),
}
ici = pathlib.Path(__file__).resolve().parent.parent
cache = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/tuiles'); cache.mkdir(parents=True, exist_ok=True)
ALPHABET = ''.join(c for c in map(chr, range(35, 127)) if c not in '\\`$')  # 89 signes


def tuile(z, x, y):
    f = cache / f'{z}-{x}-{y}.png'
    if not f.exists():
        f.write_bytes(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png', timeout=60).read())
    a = np.asarray(Image.open(io.BytesIO(f.read_bytes())).convert('RGB')).astype(np.float32)
    return a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768


def carre(lat, lon, cote, n):
    """Altitudes d'un carré centré, moyennées sur quatre points par case."""
    m = 2 * n; s = (np.arange(m) + .5) / m * cote - cote / 2; s = s * (n / (n - 1))
    la = lat - s / 111320; lo = lon + s / (111320 * math.cos(math.radians(lat)))
    z = min(13, max(5, math.ceil(math.log2(156543 * math.cos(math.radians(lat)) / (cote / m)))))
    X = (lo + 180) / 360 * 2 ** z * 256 - .5; r = np.radians(la); Y = (1 - np.arcsinh(np.tan(r)) / math.pi) / 2 * 2 ** z * 256 - .5
    x0, x1, y0, y1 = (int(v) // 256 for v in (X[0], X[-1] + 1, Y[0], Y[-1] + 1))
    with ThreadPoolExecutor(8) as p:
        T = list(p.map(lambda k: tuile(z, *k), [(x, y) for y in range(y0, y1 + 1) for x in range(x0, x1 + 1)]))
    w = x1 - x0 + 1; G = np.block([T[i * w:(i + 1) * w] for i in range(y1 - y0 + 1)]); X -= x0 * 256; Y -= y0 * 256
    i, j = Y.astype(int), X.astype(int); a, b = (Y - i)[:, None], (X - j)[None]
    H = (G[np.ix_(i, j)] * (1 - b) + G[np.ix_(i, j + 1)] * b) * (1 - a) + (G[np.ix_(i + 1, j)] * (1 - b) + G[np.ix_(i + 1, j + 1)] * b) * a
    return H.reshape(n, 2, n, 2).mean((1, 3))


def ecrire(H, pas):
    """Chaque altitude est devinée d'après ses voisines ; seul l'écart est gardé, en un ou deux signes."""
    q = np.round(H / pas).astype(int); p = np.pad(q, ((1, 0), (1, 0))); e = (q - (p[1:, :-1] + p[:-1, 1:] - p[:-1, :-1])).ravel(); k = len(ALPHABET); s = []
    for v in np.where(e >= 0, 2 * e, -2 * e - 1).tolist():
        s.append(ALPHABET[v] if v < k - 12 else ALPHABET[k - 12 + (v - k + 12) // k] + ALPHABET[(v - k + 12) % k])
        assert v < k - 12 + 12 * k, v
    return ''.join(s)


out = ["// Le vrai relief de cinq grands paysages, d'après des données d'altitude publiques (Terrain Tiles, AWS Open Data). Fichier écrit par outils/reliefs.py.", 'window.RELIEFS = {']
for id, (lat, lon, a, n, b, m, pas) in LIEUX.items():
    P, L = carre(lat, lon, a, n), carre(lat, lon, b, m)
    print(id, 'proche', P.min().round(), P.max().round(), 'loin', L.min().round(), L.max().round())
    out.append(f"  {id}: {{ pas: {pas}, pres: {{ cote: {a}, n: {n}, h: `{ecrire(P, pas)}` }}, loin: {{ cote: {b}, n: {m}, h: `{ecrire(L, pas * 2)}`, pas: {pas * 2} }} }},")
    v = (P - P.min()) / np.ptp(P); g = np.gradient(P, a / n); o = np.clip(.55 + .6 * (-g[1] - g[0]), 0, 1); Image.fromarray((o * (90 + 165 * v)).astype(np.uint8)).resize((480, 480)).save(f'/tmp/relief-{id}.png')
out.append('};')
(ici / 'js/reliefs.js').write_text('\n'.join(out) + '\n')
