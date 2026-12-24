// Un navigateur dont l'accélération graphique est désactivée dessine tout avec le processeur : le site saccade.
// Dans ce cas seulement, un message l'explique et donne les étapes pour la réactiver.
const Acceleration = (() => {
  'use strict';
  const CLE = 'fleurs-acceleration';
  // Renvoie « absente » sans WebGL 2, « logicielle » quand le processeur remplace la carte graphique, sinon rien.
  const etat = () => {
    const gl = document.createElement('canvas').getContext('webgl2'); if (!gl) return 'absente';
    const d = gl.getExtension('WEBGL_debug_renderer_info'), nom = String(gl.getParameter(d ? d.UNMASKED_RENDERER_WEBGL : gl.RENDERER)), fin = gl.getExtension('WEBGL_lose_context'); if (fin) fin.loseContext();
    return /swiftshader|llvmpipe|softpipe|basic render|software/i.test(nom) ? 'logicielle' : '';
  };
  const ETAPES = {
    Edge: ['Ouvre le menu « … », puis « Paramètres ».', 'Va dans « Système et performances ».', 'Active « Utiliser l’accélération graphique si disponible ».', 'Redémarre Edge.'],
    Firefox: ['Ouvre le menu ☰, puis « Paramètres ».', 'Descends jusqu’à « Performances » et décoche les paramètres recommandés.', 'Coche « Utiliser l’accélération graphique matérielle si disponible ».', 'Redémarre Firefox.'],
    Chrome: ['Ouvre le menu ⋮, puis « Paramètres ».', 'Va dans « Système ».', 'Active « Utiliser l’accélération graphique si disponible ».', 'Clique sur « Relancer ».'],
  };
  const navigateur = () => /Edg\//.test(navigator.userAgent) ? 'Edge' : /Firefox\//.test(navigator.userAgent) ? 'Firefox' : /Chrome\//.test(navigator.userAgent) ? 'Chrome' : '';
  const memoire = (ecrire) => { try { if (ecrire) localStorage.setItem(CLE, 'vu'); return localStorage.getItem(CLE); } catch { return null; } };
  const prevenir = sansMoteur => {
    const e = sansMoteur ? 'absente' : etat(); if (!e || (e !== 'absente' && memoire())) return;
    const boite = document.getElementById('acceleration'), nom = navigateur(), liste = boite.querySelector('ol'), mobile = /Android|iPhone|iPad/.test(navigator.userAgent);
    boite.querySelector('b').textContent = e === 'absente' ? 'Tu vois des images fixes' : 'Les animations risquent de saccader';
    boite.querySelector('p').textContent = (e === 'absente' ? 'Ton navigateur ne peut pas lancer les animations\u00a0: ' : 'Ton navigateur dessine sans ta carte graphique\u00a0: ') + (nom && !mobile ? 'l’accélération graphique est sans doute désactivée. La réactiver prend une minute.' : 'essaie avec une version récente de Chrome, Edge, Firefox ou Safari.');
    if (nom && !mobile) for (const t of ETAPES[nom]) { const li = document.createElement('li'); li.textContent = t; liste.append(li); } else liste.hidden = true;
    boite.querySelector('summary').textContent = 'Pourquoi, et comment y remédier';
    boite.querySelector('button').addEventListener('click', () => { boite.hidden = true; memoire(true); });
    boite.hidden = false;
  };
  return { prevenir, etat };
})();
