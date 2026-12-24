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
    Edge: ['Open the “…” menu, then “Settings”.', 'Go to “System and performance”.', 'Turn on “Use graphics acceleration when available”.', 'Restart Edge.'],
    Firefox: ['Open the ☰ menu, then “Settings”.', 'Scroll to “Performance” and uncheck “Use recommended performance settings”.', 'Turn on hardware acceleration.', 'Restart Firefox.'],
    Chrome: ['Open the ⋮ menu, then “Settings”.', 'Go to “System”.', 'Turn on “Use graphics acceleration when available”.', 'Click “Relaunch”.'],
  };
  const navigateur = () => /Edg\//.test(navigator.userAgent) ? 'Edge' : /Firefox\//.test(navigator.userAgent) ? 'Firefox' : /Chrome\//.test(navigator.userAgent) ? 'Chrome' : '';
  const memoire = (ecrire) => { try { if (ecrire) localStorage.setItem(CLE, 'vu'); return localStorage.getItem(CLE); } catch { return null; } };
  const prevenir = sansMoteur => {
    const e = sansMoteur ? 'absente' : etat(); if (!e || (e !== 'absente' && memoire())) return;
    const boite = document.getElementById('acceleration'), nom = navigateur(), liste = boite.querySelector('ol'), mobile = /Android|iPhone|iPad/.test(navigator.userAgent);
    boite.querySelector('b').textContent = e === 'absente' ? 'You’re seeing still images' : 'The animations may stutter';
    boite.querySelector('p').textContent = (e === 'absente' ? 'Your browser can’t run the animations: ' : 'Your browser is drawing without your graphics card: ') + (nom && !mobile ? 'graphics acceleration is probably turned off. Turning it back on takes a minute.' : 'try a recent version of Chrome, Edge, Firefox or Safari.');
    if (nom && !mobile) for (const t of ETAPES[nom]) { const li = document.createElement('li'); li.textContent = t; liste.append(li); } else liste.hidden = true;
    boite.querySelector('summary').textContent = 'How to fix it';
    boite.querySelector('button').addEventListener('click', () => { boite.hidden = true; memoire(true); });
    boite.hidden = false;
  };
  return { prevenir, etat };
})();
