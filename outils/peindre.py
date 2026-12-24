"""Transforme la reproduction d'un tableau en coups de pinceau : position, taille, angle, couleur, plan.

Le tableau est repeint plan par plan, du plus lointain au plus proche, et du gros pinceau au petit.
Là où un plan proche cache le fond, on prolonge les couleurs du fond : il reste plein quand les plans s'écartent.
Il faut opencv-python-headless et numpy. Voir plans.py pour le découpage de chaque œuvre.
"""
import base64, cv2, numpy as np

LARGEURS = (30, 15, 8, 4.4, 2.6, 1.7) # largeur des pinceaux, en unités de l'image finale
S = 2                                 # finesse de travail : pixels par unité

def prolonger(img, m):
    """Remplit ce qui est hors du masque avec les couleurs voisines, de plus en plus floues."""
    m = m.astype(np.float32); niveaux = [(img * m[..., None], m)]
    while min(niveaux[-1][1].shape) > 4:
        a, b = niveaux[-1]; niveaux.append((cv2.pyrDown(a), cv2.pyrDown(b)))
    r = None
    for a, b in reversed(niveaux):
        v = a / np.maximum(b, 1e-4)[..., None]; k = np.clip(b * 1.6, 0, 1)[..., None]
        r = v if r is None else v * k + cv2.resize(r, (b.shape[1], b.shape[0]), interpolation=cv2.INTER_LINEAR) * (1 - k)
    return np.where(m[..., None] > .5, img, r)

def directions(img, flou):
    """Le sens de la matière : le pinceau suit les contours, comme la main du peintre."""
    g = cv2.GaussianBlur(cv2.cvtColor(img, cv2.COLOR_RGB2GRAY), (0, 0), 1.6)
    x, y = cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)
    a, b, c = (cv2.GaussianBlur(v, (0, 0), flou) for v in (x * x, x * y, y * y))
    return .5 * np.arctan2(2 * b, a - c) + np.pi / 2, np.sqrt((a - c) ** 2 + 4 * b * b) / (a + c + 1e-5)

def coup(x, y, l, w, an):
    c, s = np.cos(an), np.sin(an); u, v = np.array([c, s]) * l / 2, np.array([-s, c]) * w / 2; p = np.array([x, y])
    return np.array([p - u - v * .5, p - u * .8 - v, p + u * .8 - v, p + u - v * .5, p + u + v * .5, p + u * .8 + v, p - u * .8 + v, p - u + v * .5])

def peindre(img, plans, taille, soin=None, economie=1, seuils=(0, .055, .05, .045, .045, .03), graine=3, verticale=None):
    """img : RVB flottant 0..1 ; plans : masques booléens du fond vers l'avant ; taille : (l, h) finale ;
    soin : carte 0..1 des endroits à détailler davantage (visages, mains), où passe aussi le pinceau le plus fin. Rend (octets, toile simulée)."""
    l, h = taille; W, H = round(l * S), round(h * S); img = cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32)
    plans = [cv2.resize(p.astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR) > .5 for p in plans]; plans[0] = np.ones((H, W), bool); entiers = [p.copy() for p in plans]
    for i in range(len(plans)):
        for j in range(i + 1, len(plans)): plans[i] = plans[i] & ~plans[j] if i else plans[i]
    soin = np.zeros((H, W), np.float32) if soin is None else cv2.resize(soin.astype(np.float32), (W, H), interpolation=cv2.INTER_AREA)
    r = np.random.default_rng(graine); sortie, toile = [], np.zeros((H, W, 3), np.float32)
    for k, masque in enumerate(plans):
        devant = np.zeros((H, W), bool)
        for q in plans[k + 1:]: devant |= q
        visible = masque & ~devant; proche = cv2.dilate(visible.astype(np.uint8), np.ones((3, 3), np.uint8), iterations=16 * S) > 0
        zone = visible | (devant & (proche | entiers[k])); net = cv2.erode((visible | ~devant).astype(np.uint8), np.ones((3, 3), np.uint8), iterations=3) > 0; source = np.where((visible & net)[..., None], img, prolonger(img, visible & net)); dist = cv2.distanceTransform(zone.astype(np.uint8), cv2.DIST_L2, 5) if k else np.full((H, W), 1e4, np.float32)
        locale = np.zeros((H, W, 3), np.float32) - 1
        for passe, large in enumerate(LARGEURS):
            w0 = large * S; ref = cv2.GaussianBlur(source, (0, 0), max(.6, w0 * .16)); an, coh = directions(source, max(3., w0 * .55)); pas = max(2, int(w0 * (.62 if passe < 2 else .7)))
            err = np.abs(ref - locale).sum(2) / 3; points = [(x, y) for y in range(pas // 2, H, pas) for x in range(pas // 2, W, pas)]; r.shuffle(points)
            for x, y in points:
                x0, y0, x1, y1 = max(0, x - pas // 2), max(0, y - pas // 2), min(W, x + pas // 2 + 1), min(H, y + pas // 2 + 1)
                bloc = err[y0:y1, x0:x1] * zone[y0:y1, x0:x1]
                if passe == 5 and soin[y, x] < .3: continue
                bloc = bloc * (1 + 1.6 * soin[y, x])
                if passe >= 3: bloc = bloc * visible[y0:y1, x0:x1]
                if bloc.size == 0: continue
                vide = (locale[y0:y1, x0:x1, 0] < 0) & zone[y0:y1, x0:x1]
                if not vide.any() and bloc.mean() < seuils[passe] * economie: continue
                j, i = np.unravel_index(np.argmax(bloc + .02 * r.random(bloc.shape)), bloc.shape); px, py = x0 + i, y0 + j
                if not zone[py, px]: continue
                w = min(w0 * r.uniform(.8, 1.15), dist[py, px] * 2.1 + 1.6)
                if w < w0 * .34 and passe < len(LARGEURS) - 1: continue
                a = an[py, px] + r.normal(0, .10 + .5 * (1 - coh[py, px]) ** 2)
                if verticale is not None and coh[py, px] < .25: a = verticale + r.normal(0, .25)
                lon = w * r.uniform(2.0, 2.8 + 2.4 * coh[py, px]); teinte = ref[py, px]
                # On raccourcit le coup s'il sort de son plan ou s'il change trop de couleur.
                for essai in range(5):
                    c, s = np.cos(a) * lon / 2, np.sin(a) * lon / 2; bons = True
                    for t in (-1, -.55, .55, 1):
                        qx, qy = int(px + c * t), int(py + s * t)
                        if 0 <= qx < W and 0 <= qy < H and (not zone[qy, qx] or np.abs(ref[qy, qx] - teinte).sum() / 3 > (.16, .13, .10, .09, .09, .08)[passe]): bons = False; break
                    if bons: break
                    lon *= .68
                lon = max(lon, w); poly = coup(px, py, lon, w, a); cv2.fillConvexPoly(locale, np.round(poly * 8).astype(np.int32), teinte.tolist(), cv2.LINE_AA, 3)
                m = int(lon / 2 + 2); X0, Y0, X1, Y1 = max(0, px - m), max(0, py - m), min(W, px + m), min(H, py + m); err[Y0:Y1, X0:X1] = np.abs(ref[Y0:Y1, X0:X1] - locale[Y0:Y1, X0:X1]).sum(2) / 3
                sortie.append((px / S, py / S, lon / S, w / S, a, teinte, k, passe, coh[py, px]))
        ok = (locale[..., 0] >= 0) & zone; toile[ok] = locale[ok]
    d = np.zeros((len(sortie), 14), np.uint8)
    for q, (x, y, lo, la, a, t, k, passe, coh) in enumerate(sortie):
        X, Y = int(np.clip(x / l, 0, 1) * 65535), int(np.clip(y / h, 0, 1) * 65535)
        naissance = passe * 42 + 44 * np.clip(.7 * y / h + .3 * r.random(), 0, 1)
        d[q] = [X & 255, X >> 8, Y & 255, Y >> 8, min(255, round(lo * 2)), min(255, round(la * 5)), int((a % np.pi) / np.pi * 255.99), *np.clip(np.round(t * 255), 0, 255).astype(int), k, passe, int(np.clip(naissance, 0, 255)), int(r.integers(256))]
    return d.tobytes(), toile

def ecrire(nom, octets, dossier):
    with open(f'{dossier}/{nom}.js', 'w') as f: f.write(f"TABLEAUX.poser('{nom}', '{base64.b64encode(octets).decode()}');\n")
