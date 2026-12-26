// La page « World » : un globe écrit avec des caractères, éclairé par le vrai soleil de l'instant. On le tourne dans tous les sens,
// et chaque ville est un point lumineux qui mène à sa création.
const Monde = (() => {
  'use strict';
  const PI = Math.PI, RAD = PI / 180, D = 4.4, K = Math.sqrt(D * D - 1), borne = (x, a, b) => Math.max(a, Math.min(b, x)), doux = x => { x = borne(x, 0, 1); return x * x * (3 - 2 * x); };
  // id de la création, latitude, longitude, pays, fuseau, côté où s'écrit le nom
  const VILLES = [
    ['paris', 48.86, 2.35, 'France', 'Europe/Paris', 'g'], ['londres', 51.51, -.13, 'United Kingdom', 'Europe/London', 'h'], ['rome', 41.9, 12.5, 'Italy', 'Europe/Rome', 'b'],
    ['istanbul', 41.01, 28.98, 'Turkey', 'Europe/Istanbul', 'd'], ['lecaire', 30.04, 31.24, 'Egypt', 'Africa/Cairo', 'd'], ['pekin', 39.9, 116.4, 'China', 'Asia/Shanghai', 'g'],
    ['tokyo', 35.68, 139.69, 'Japan', 'Asia/Tokyo', 'd'], ['sydney', -33.87, 151.21, 'Australia', 'Australia/Sydney', 'd'], ['rio', -22.91, -43.17, 'Brazil', 'America/Sao_Paulo', 'd'], ['newyork', 40.71, -74.01, 'United States', 'America/New_York', 'd'],
    ['moscou', 55.75, 37.62, 'Russia', 'Europe/Moscow', 'd'], ['barcelone', 41.39, 2.17, 'Spain', 'Europe/Madrid', 'b'], ['dubai', 25.2, 55.27, 'United Arab Emirates', 'Asia/Dubai', 'd'], ['singapour', 1.35, 103.82, 'Singapore', 'Asia/Singapore', 'g'], ['sanfrancisco', 37.77, -122.42, 'United States', 'America/Los_Angeles', 'g'],
    ['athenes', 37.98, 23.73, 'Greece', 'Europe/Athens', 'b'], ['venise', 45.44, 12.34, 'Italy', 'Europe/Rome', 'h'], ['agra', 27.18, 78.01, 'India', 'Asia/Kolkata', 'd'], ['bangkok', 13.76, 100.5, 'Thailand', 'Asia/Bangkok', 'h'], ['lecap', -33.92, 18.42, 'South Africa', 'Africa/Johannesburg', 'd'],
    ['taipei', 25.03, 121.56, 'Taiwan', 'Asia/Taipei', 'd'], ['hongkong', 22.3, 114.17, 'Hong Kong SAR, China', 'Asia/Hong_Kong', 'b'], ['mexico', 19.43, -99.13, 'Mexico', 'America/Mexico_City', 'g'], ['lisbonne', 38.72, -9.14, 'Portugal', 'Europe/Lisbon', 'g'],
  ].map(([id, lat, lon, pays, fuseau, cote]) => ({ id, lat, lon, pays, fuseau, cote }));
  const surSphere = (lat, lon) => { const a = lat * RAD, o = lon * RAD; return [Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)]; };
  // Le soleil : sa hauteur suit la saison, sa longitude suit l'heure.
  const soleil = d => { const an = Date.UTC(d.getUTCFullYear(), 0, 0), j = (d - an) / 864e5; return surSphere(-23.44 * Math.cos(2 * PI * (j + 10) / 365.25), (12 - (d.getUTCHours() + d.getUTCMinutes() / 60)) * 15); };
  const scal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

  // ---------- Les points : des caractères posés sur la sphère, denses sur les terres, rares sur l'eau ----------
  const semer = () => {
    const brut = atob(TERRES.bits), terre = (lat, lon) => { const x = Math.min(TERRES.l - 1, (lon + 180) / 360 * TERRES.l | 0), y = Math.min(TERRES.h - 1, (90 - lat) / 180 * TERRES.h | 0); return brut.charCodeAt(y * TERRES.l / 8 + (x >> 3)) >> (7 - (x & 7)) & 1; };
    const zone = (lat, lon, a, o, la, lo) => Math.max(0, 1 - Math.hypot((lat - a) / la, (lon - o) / lo)) * 2.4, l = [], N = 34000;
    let g = 7; const r = () => (g = g * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < N; i++) {
      const y = 1 - 2 * (i + .5) / N, lat = Math.asin(y) / RAD, lon = ((i * 137.50776405 + 180) % 360) - 180, t = terre(lat, lon);
      if (!t) { if (i % 3 === 0) l.push(...surSphere(lat, lon), .16, .42, .62, .34, 0); continue; }
      // Les vraies couleurs des terres : la glace, les déserts, les forêts, la taïga.
      const glace = borne(Math.max((Math.abs(lat) - 68) / 7, lat < -61 ? 1 : 0, zone(lat, lon, 73, -40, 16, 26)), 0, 1);
      const sable = borne(Math.max(zone(lat, lon, 23, 12, 13, 34), zone(lat, lon, 24, 46, 13, 17), zone(lat, lon, 42, 92, 9, 34), zone(lat, lon, 31, 62, 9, 16), zone(lat, lon, -25, 130, 11, 18), zone(lat, lon, 34, -112, 9, 11), zone(lat, lon, -24, 19, 9, 8), zone(lat, lon, -24, -69, 12, 4)), 0, 1);
      const jungle = Math.exp(-lat * lat / 170), n = .86 + .28 * r();
      const mel = (a, b, k) => a.map((x, j) => x + (b[j] - x) * k); let c = mel(mel([.52, .74, .36], [.2, .66, .34], jungle), [.96, .74, .42], sable); c = mel(c, [.9, .96, 1], glace);
      l.push(...surSphere(lat, lon), c[0] * n, c[1] * n, c[2] * n, 1, 1 + Math.floor(r() * 15));
    }
    return new Float32Array(l);
  };
  const VERT = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 aP; layout(location=1) in vec4 aC; layout(location=2) in float aG;
  uniform mat3 uM; uniform vec3 uSol; uniform vec2 uTaille, uCentre; uniform float uR, uT, uPas, uSorte; out vec4 vC; flat out float vG;
  void main(){
    vec3 p = aP; float haut = length(p); vec3 q = uM * p; float s = uR * ${K.toFixed(5)} / (${D.toFixed(1)} - q.z);
    vec2 e = uCentre + q.xy * s; gl_Position = vec4(e / uTaille * 2. - 1., 0., 1.); vG = aG; gl_PointSize = 0.;
    if (uSorte < .5) {                                       // les terres et les mers
      float face = q.z - ${(1 / D).toFixed(4)}; if (face < 0.) { gl_Position = vec4(9.); return; }
      float j = smoothstep(-.16, .22, dot(p, uSol)), bord = smoothstep(0., .34, face), vie = fract(aP.x * 91.7 + aP.y * 53.3);
      vec3 nuit = aG < .5 ? aC.rgb * vec3(.3, .55, .9) : aC.rgb * vec3(.42, .56, .74) + vec3(.09, .15, .34), jour = aC.rgb * (1.02 + .12 * sin(uT * .9 + vie * 40.));
      vC = vec4(mix(nuit, jour, j), aC.a * mix(.30, 1., bord)); if (aG > .5) vG = 1. + mod(aG + floor(uT * .22 + vie * 9.), 15.);
      gl_PointSize = uPas * uR * (aG < .5 ? .0165 : .0275) * mix(.72, 1., bord);
    } else if (uSorte < 1.5) {                               // les routes : un filet de lumière qui voyage de ville en ville
      vec3 oeil = vec3(0., 0., ${D.toFixed(1)}), v = normalize(q - oeil); float b = dot(oeil, v), pres = sqrt(max(0., dot(oeil, oeil) - b * b)); if (pres < 1. && q.z < ${(1 / D).toFixed(4)}) { gl_Position = vec4(9.); return; }
      float f = fract(aC.x - uT * .035), eclat = pow(f, 26.); vC = vec4(mix(vec3(1., .74, .42), vec3(1., .96, .86), eclat), .26 + .74 * eclat); vG = 0.; gl_PointSize = uPas * uR * (.0085 + .013 * eclat);
    } else { gl_Position = vec4(aP.xy, 0., 1.); vC = aC * vec4(1., 1., 1., .65 + .35 * sin(uT * (.5 + aP.z) + aP.x * 40.)); vG = 0.; gl_PointSize = uPas * (1.2 + 1. * aP.z); }
  }`;
  const FRAG = `#version 300 es
  precision highp float; in vec4 vC; flat in float vG; uniform sampler2D uSignes; out vec4 o;
  void main(){ vec2 q = gl_PointCoord; float a = vG < .5 ? smoothstep(.5, .30, length(q - .5)) : texture(uSignes, vec2((q.x + vG) / 16., q.y)).a; if (a < .02) discard; o = vec4(vC.rgb, 1.) * vC.a * a; }`;
  const PLEIN = `#version 300 es
  void main(){ vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.; gl_Position = vec4(p, 0., 1.); }`;
  const MER = `#version 300 es
  precision highp float; uniform vec2 uCentre; uniform float uR; uniform vec3 uSolVu; out vec4 o;
  void main(){
    vec2 v = (gl_FragCoord.xy - uCentre) / uR; float r = length(v); if (r > 1.6) discard;
    vec3 d = normalize(vec3(v / ${K.toFixed(5)}, -1.)); float b = -d.z * ${D.toFixed(1)}, disc = b * b - ${(D * D - 1).toFixed(4)};
    vec3 n = disc > 0. ? vec3(0., 0., ${D.toFixed(1)}) + d * (b - sqrt(disc)) : vec3(v / max(r, .001), 0.);
    float lum = dot(n, uSolVu), jour = smoothstep(-.18, .30, lum), bord = pow(1. - clamp(dot(n, -d), 0., 1.), 2.6);
    vec3 mer = mix(vec3(.012, .030, .092), vec3(.020, .135, .245), jour) + pow(max(0., dot(reflect(-uSolVu, n), -d)), 26.) * vec3(.42, .36, .24) * jour;
    mer += mix(vec3(.05, .09, .26), vec3(.30, .66, .95), jour) * bord * .85;
    float dans = smoothstep(1.004, .996, r), halo = exp(-max(0., r - 1.) * 9.) * (.20 + .62 * jour) * smoothstep(1.6, 1.2, r);
    vec3 c = mer * dans + mix(vec3(.10, .16, .42), vec3(.34, .70, 1.), jour) * halo * (1. - dans); o = vec4(c, max(dans, halo * .30));
  }`;

  const creer = ({ $, calme, trouver, photo, radio }) => {
    const scene = $('globe'), toile = $('toileMonde'), noms = $('nomsMonde'), villes = VILLES.filter(v => trouver(v.id)).map(v => ({ ...v, c: trouver(v.id), p: surSphere(v.lat, v.lon) }));
    let gl = null, prog = [], tampons = [], pret = false, actif = false, cadre = 0, avant = 0, t = 0, dernier = null;
    let lon = 12, lat = 22, zoom = 1, vLon = 0, vLat = 0, tenu = null, vol = null, repos = 0, survol = null, montree = null, l = 0, h = 0, cx = 0, cy = 0, R = 1, M = [1, 0, 0, 0, 1, 0, 0, 0, 1], sol = soleil(new Date()), taille = 0;
    const doigts = new Map(); let ecart = 0;

    // ---------- La liste des villes et leurs noms sur le globe ----------
    const heure = v => new Intl.DateTimeFormat('en-US', { timeZone: v.fuseau, hour: 'numeric', minute: '2-digit' }).format(new Date());
    const el = (nom, classe, texte) => { const e = document.createElement(nom); if (classe) e.className = classe; if (texte) e.textContent = texte; return e; };
    for (const v of villes) {
      v.a = el('a', 'lieu ' + v.cote); v.a.href = '#' + v.id; v.a.draggable = false; v.a.append(el('i'), el('span', '', v.c.nom)); noms.append(v.a);
      v.a.addEventListener('focus', () => { if (v.a.matches(':focus-visible')) { survol = v; viser(v.lon, v.lat * .8, 700); } }); v.a.addEventListener('blur', () => { if (survol === v) survol = null; repos = 2; });
      v.a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if (!e.detail) partir(v); });   // la souris passe par la scène, le clavier par ici
      const carte = el('article'), a = el('a', 'image'), cartel = el('div', 'cartel'); a.href = '#' + v.id; a.setAttribute('aria-label', v.c.nom); a.append(photo(v.c)); v.heure = el('time'); cartel.append(el('h3', '', v.c.nom), v.heure, el('p', '', v.pays)); carte.append(a, cartel); $('villesMonde').append(carte);
    }
    $('escale').addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || !montree) return; e.preventDefault(); partir(montree); });
    const montrer = v => { if (montree === v) return; montree = v; $('escale').href = '#' + v.id; $('escaleImage').replaceChildren(photo(v.c)); $('escaleNom').textContent = v.c.nom; ecrire(); radio.suivre(v.id); titrer(); for (const x of villes) x.a.classList.toggle('vise', x === v); };
    // La musique de la ville montrée : une fois allumée, elle change quand le globe s'arrête sur une autre ville.
    const titrer = () => { if (!montree) return; const m = ESCALES.find(m => m.id === montree.id); $('ecouterVille').setAttribute('aria-pressed', !!radio.ville); $('ecouterNom').textContent = m.nom; $('ecouterStyle').textContent = m.style; };
    radio.prevenir(titrer); $('ecouterVille').addEventListener('click', () => { if (!montree) return; if (radio.ville) radio.arreter(); else radio.allumer(montree.id).catch(() => {}); titrer(); });
    const ecrire = () => { for (const v of villes) v.heure.textContent = heure(v); if (montree) $('escaleLieu').textContent = `${montree.pays}, ${heure(montree)}`; };

    // ---------- La carte graphique ----------
    const compiler = (a, b) => { const p = gl.createProgram(); for (const [s, x] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const o = gl.createShader(s); gl.shaderSource(o, x); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
    const deposer = d => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); for (const [i, n, o] of [[0, 3, 0], [1, 4, 12], [2, 1, 28]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, o); } return { v, n: d.length / 8 }; };
    const routes = () => {
      const d = [], ordre = [...villes].sort((a, b) => a.lon - b.lon), pas = 90, n = ordre.length;
      ordre.forEach((v, i) => { const a = v.p, b = ordre[(i + 1) % n].p, w = Math.acos(borne(scal(a, b), -1, 1)); for (let k = 0; k <= pas; k++) { const s = k / pas, x = Math.sin((1 - s) * w) / Math.sin(w), y = Math.sin(s * w) / Math.sin(w), haut = 1 + .22 * Math.min(1, w) * 4 * s * (1 - s) * .5; d.push(...a.map((q, j) => (q * x + b[j] * y) * haut), (i + s) / n * 3, 0, 0, 1, 0); } }); return new Float32Array(d);
    };
    const etoiles = () => { const d = []; for (let i = 0; i < 230; i++) { const c = Math.random(); d.push(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.pow(Math.random(), 3), .8 + .2 * c, .88, 1 - .2 * c, .55, 0); } return new Float32Array(d); };
    const signes = () => { const c = document.createElement('canvas'), n = 64, x = c.getContext('2d'); c.width = n * 16; c.height = n; x.font = `800 ${n * .86}px ui-monospace, Menlo, Consolas, monospace`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; [...'{}01<>+*#=;/x%&'].forEach((s, i) => x.fillText(s, n * (i + 1.5), n * .54)); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); };
    const preparer = () => {
      gl = toile.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' }); if (!gl) return false;
      try { prog = [compiler(VERT, FRAG), compiler(PLEIN, MER)]; tampons = [deposer(semer()), deposer(routes()), deposer(etoiles())]; signes(); } catch (e) { console.error(e); return false; }
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); return true;
    };
    toile.addEventListener('webglcontextlost', e => { e.preventDefault(); pret = false; }); toile.addEventListener('webglcontextrestored', () => { pret = preparer(); relancer(); });

    // ---------- La vue ----------
    const mesurer = () => {
      const b = scene.getBoundingClientRect(), g = $('placeGlobe').getBoundingClientRect(); l = b.width; h = b.height; cx = g.left - b.left + g.width / 2; cy = g.top - b.top + g.height / 2; R = Math.min(g.width, g.height) / 2 * .93;
      taille = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / Math.max(1, l * h))); const x = Math.round(l * taille), y = Math.round(h * taille); if (toile.width !== x || toile.height !== y) { toile.width = x; toile.height = y; }
    };
    const tourner = () => { const a = -lon * RAD, b = lat * RAD, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); M = [ca, sb * sa, -cb * sa, 0, cb, sb, sa, -sb * ca, cb * ca]; };
    const voir = p => [M[0] * p[0] + M[3] * p[1] + M[6] * p[2], M[1] * p[0] + M[4] * p[1] + M[7] * p[2], M[2] * p[0] + M[5] * p[1] + M[8] * p[2]];
    const placer = () => {
      let mieux = null, note = -9; const boites = [];
      for (const v of villes) {
        const q = voir(v.p), s = R * zoom * K / (D - q[2]); v.x = cx + q[0] * s; v.y = cy - q[1] * s; v.devant = q[2] > 1 / D + .03; v.z = q[2]; v.a.classList.toggle('cache', !v.devant); if (!v.devant) continue;
        v.a.style.translate = `${v.x.toFixed(1)}px ${v.y.toFixed(1)}px`; v.a.style.setProperty('--clair', borne((q[2] - 1 / D) * 3.2, .15, 1).toFixed(2)); if (q[2] > note) { note = q[2]; mieux = v; }
      }
      // Quand deux noms se touchent, celui de la ville la plus proche de nous reste.
      for (const v of [...villes].sort((a, b) => (b === survol) - (a === survol) || (b === montree) - (a === montree) || b.z - a.z)) { if (!v.devant) continue; const w = v.large || (v.large = v.a.lastChild.offsetWidth), x = v.cote === 'g' ? v.x - 14 - w : v.cote === 'd' ? v.x + 14 : v.x - w / 2, y = v.y + (v.cote === 'h' ? -26 : v.cote === 'b' ? 26 : 0), bo = [x, y - 11, x + w, y + 11], libre = !boites.some(b => bo[0] < b[2] && bo[2] > b[0] && bo[1] < b[3] && bo[3] > b[1]); v.a.classList.toggle('muet', !libre); if (libre) boites.push(bo); }
      if (survol || (mieux && !vol && (!radio.ville || tenu || vLon || vLat) && (!montree || !montree.devant || note > montree.z + .06))) montrer(survol || mieux);
    };
    const dessiner = () => {
      tourner(); placer(); if (!pret) return; const u0 = prog[0].u, u1 = prog[1].u, r = R * zoom * taille, c = [cx * taille, (h - cy) * taille]; gl.viewport(0, 0, toile.width, toile.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      const poser = i => { gl.uniform1f(u0.uSorte, i); gl.bindVertexArray(tampons[i].v); gl.drawArrays(gl.POINTS, 0, tampons[i].n); };
      gl.useProgram(prog[0].p); gl.uniformMatrix3fv(u0.uM, false, M); gl.uniform3fv(u0.uSol, sol); gl.uniform2f(u0.uTaille, toile.width, toile.height); gl.uniform2fv(u0.uCentre, c); gl.uniform1f(u0.uT, t); gl.uniform1f(u0.uPas, taille); gl.uniform1f(u0.uR, r); poser(2);
      gl.useProgram(prog[1].p); gl.uniform2fv(u1.uCentre, c); gl.uniform1f(u1.uR, r); gl.uniform3fv(u1.uSolVu, voir(sol)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.useProgram(prog[0].p); gl.uniform1f(u0.uPas, 1); poser(0); poser(1);
    };
    const image = maintenant => {
      cadre = 0; if (!actif) return; const dt = Math.min(vol ? .12 : .05, (maintenant - avant) / 1000 || 0); avant = maintenant; t += dt;
      if (vol) {
        vol.s = Math.min(1, vol.s + dt * 1000 / vol.ms); const k = doux(vol.s); lon = vol.lon + vol.dLon * k; lat = vol.lat + vol.dLat * k; zoom = vol.zoom * Math.pow(vol.vers / vol.zoom, vol.fin ? k * k : k); if (vol.fin) scene.style.setProperty('--fondu', doux((vol.s - .62) / .38));
        if (vol.s >= 1) { const f = vol.fin; vol = null; repos = 2.5; if (f) { f(); return; } }
      } else if (!tenu) {
        lon += vLon * dt; lat += vLat * dt; const f = Math.exp(-dt * 2.6); vLon *= f; vLat *= f; if (Math.abs(vLon) + Math.abs(vLat) < .6) vLon = vLat = 0;
        if (lat > 82 || lat < -82) { lat = borne(lat, -82, 82); vLat = 0; }
        if (!survol && !calme && !radio.ville) { repos -= dt; if (repos < 0) lon += dt * 5 * Math.min(1, -repos) / Math.max(1, zoom); }
      }
      dessiner(); if (!calme || vol || vLon || vLat || tenu) cadre = requestAnimationFrame(image);
    };
    const relancer = () => { if (actif && !cadre && !document.hidden && dansEcran) { avant = performance.now(); cadre = requestAnimationFrame(image); } };
    let dansEcran = true; new IntersectionObserver(e => { dansEcran = e[0].isIntersecting; if (dansEcran) relancer(); else if (cadre && !vol) { cancelAnimationFrame(cadre); cadre = 0; } }).observe(scene);
    document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(cadre); cadre = 0; } else relancer(); });
    new ResizeObserver(() => { if (!actif) return; mesurer(); dessiner(); }).observe(scene);
    const viser = (o, a, ms, vers = zoom, fin) => { vLon = vLat = 0; vol = { s: 0, ms: calme ? 1 : ms, lon, lat, zoom, vers, dLon: ((o - lon) % 360 + 540) % 360 - 180, dLat: borne(a, -82, 82) - lat, fin }; relancer(); };
    // On s'envole : le globe tourne vers la ville, s'approche, puis la création s'ouvre.
    const partir = v => { if (vol && vol.fin) return; survol = v; montrer(v); dernier = v; const aller = () => { location.hash = v.id; }; if (calme) { aller(); return; } if (scene.getBoundingClientRect().bottom < 120) scene.scrollIntoView({ block: 'start', behavior: 'instant' }); viser(v.lon, v.lat, 1150, 6.5, aller); };

    // ---------- La main ----------
    const local = e => { const b = scene.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const proche = (e, large) => { const [x, y] = local(e), nom = e.target.closest && e.target.closest('.lieu'); if (nom) return villes.find(v => v.a === nom); let m = null, d = large; for (const v of villes) if (v.devant) { const q = Math.hypot(v.x - x, v.y - y); if (q < d) { d = q; m = v; } } return m; };
    const surGlobe = e => { const [x, y] = local(e); return Math.hypot(x - cx, y - cy) < R * zoom * 1.04; };
    scene.addEventListener('pointerdown', e => {
      if (e.button || (vol && vol.fin) || e.target.closest('button,#escale') || !(surGlobe(e) || e.target.closest('.lieu'))) return; vol = null; scene.setPointerCapture(e.pointerId); doigts.set(e.pointerId, local(e)); vLon = vLat = 0;
      if (doigts.size === 2) { const [a, b] = [...doigts.values()]; ecart = Math.hypot(a[0] - b[0], a[1] - b[1]) / zoom; if (tenu) tenu.loin = 99; } else tenu = { x: e.clientX, y: e.clientY, quand: performance.now(), loin: 0, v: proche(e, e.pointerType === 'mouse' ? 24 : 34) }; scene.classList.add('tenu'); relancer();
    });
    scene.addEventListener('pointermove', e => {
      if (!doigts.has(e.pointerId)) { if (e.pointerType === 'mouse' && !vol) { const v = e.target.closest('button,#escale') ? null : proche(e, 24); if (v !== survol) { survol = v; repos = 1.5; relancer(); if (calme) dessiner(); } scene.classList.toggle('sur', !!v); scene.classList.toggle('prenable', surGlobe(e)); } return; }
      doigts.set(e.pointerId, local(e)); if (doigts.size === 2) { const [a, b] = [...doigts.values()]; zoom = borne(Math.hypot(a[0] - b[0], a[1] - b[1]) / ecart, 1, 4); return; } if (!tenu) return;
      const dx = e.clientX - tenu.x, dy = e.clientY - tenu.y, q = performance.now(), dt = Math.max(8, q - tenu.quand) / 1000, k = 1 / (R * zoom * RAD) * .82; tenu.loin += Math.hypot(dx, dy); tenu.x = e.clientX; tenu.y = e.clientY; tenu.quand = q; if (tenu.loin > 6) survol = null;
      lon -= dx * k / Math.max(.35, Math.cos(lat * RAD)); lat = borne(lat + dy * k, -82, 82); const m = .35; vLon += (-dx * k / dt - vLon) * m; vLat += (dy * k / dt - vLat) * m;
    });
    const lacher = e => {
      if (!doigts.delete(e.pointerId)) return; if (doigts.size) { tenu = null; return; } scene.classList.remove('tenu'); const q = tenu; tenu = null; repos = 3; if (!q) return;
      if (performance.now() - q.quand > 90 || calme) vLon = vLat = 0; vLon = borne(vLon, -420, 420); vLat = borne(vLat, -300, 300); if (e.type === 'pointerup' && q.loin < 7) { vLon = vLat = 0; if (q.v) partir(q.v); } relancer();
    };
    scene.addEventListener('pointerup', lacher); scene.addEventListener('pointercancel', lacher); scene.addEventListener('pointerleave', () => { if (survol && !vol) { survol = null; repos = 1.5; } });
    const zoomer = f => { vol = null; viser(lon, lat, 380, borne(zoom * f, 1, 4)); };
    scene.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); vol = null; zoom = borne(zoom * Math.exp(-e.deltaY * .01), 1, 4); repos = 3; relancer(); }, { passive: false });   // pincer sur un pavé tactile ; la molette seule fait défiler la page
    $('plusMonde').addEventListener('click', () => zoomer(1.5)); $('moinsMonde').addEventListener('click', () => zoomer(1 / 1.5));
    scene.addEventListener('keydown', e => { const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key]; if (!d || e.target !== scene) return; e.preventDefault(); viser(lon + d[0], lat + d[1], 260); });

    let horloge = 0;
    return {
      villes,
      ouvrir() {
        actif = true; if (!gl) pret = preparer(); scene.classList.toggle('sansGlobe', !pret); mesurer(); sol = soleil(new Date()); scene.style.setProperty('--fondu', 0); survol = null; vol = null; doigts.clear(); tenu = null; for (const v of villes) v.large = 0; ecrire(); clearInterval(horloge); horloge = setInterval(() => { sol = soleil(new Date()); ecrire(); }, 20000);
        // Au retour d'une ville, on repart d'elle en prenant de la hauteur. La première fois, le globe arrive en tournant.
        if (dernier) { lon = dernier.lon; lat = dernier.lat; zoom = calme ? 1 : 3.4; montrer(dernier); if (!calme) viser(dernier.lon, dernier.lat * .8, 1100, 1); } else if (!calme) { const ou = -new Date().getTimezoneOffset() / 4; lon = ou - 70; lat = 10; zoom = .82; viser(ou, 26, 1700, 1); }
        dessiner(); relancer();
      },
      quitter() { if (!actif) return; actif = false; cancelAnimationFrame(cadre); cadre = 0; clearInterval(horloge); },
      depuis(id) { dernier = villes.find(v => v.id === id) || dernier; },
    };
  };
  return { VILLES, creer };
})();
