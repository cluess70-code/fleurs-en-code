// Moteur commun : dessine une scène WebGL2, puis la convertit en caractères lumineux.
// Chaque création fournit : { id, nom, envie, autre, largeur, hauteur, palettes, source, preparer(gl, outils) -> dessiner(t, options) }
// options : { graine, palette, souris: [-1..1, -1..1], angle: [lacet, tangage], clic: [x, y, age], vers: où dessiner, la toile par défaut }
window.CREATIONS = [];

window.Moteur = (() => {
  const VS_PLEIN = `#version 300 es
out vec2 uv;
void main(){ uv = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(uv*2.-1., 0., 1.); }`;

  const FS_FLOU = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D uImg; uniform vec2 uPas, uPart;   // uPart : la part de la texture qui est remplie
void main(){
  vec3 c = vec3(0.); float s = 0.;
  for(int i=-6;i<=6;i++){ float g = exp(-float(i*i)/14.); c += g*texture(uImg, min((uv+uPas*float(i))*uPart, uPart - .5/vec2(textureSize(uImg, 0)))).rgb; s += g; }
  o = vec4(c/s, 1.);
}`;

  // Chaque case de la grille prend la couleur moyenne de la scène et choisit un caractère selon sa lumière.
  const FS_ASCII = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D uScene, uGlyphes, uHalo, uHaloLarge;
uniform vec2 uGrille, uGrille2; uniform float uNb, uT, uPassage; uniform vec3 uEtape; uniform vec4 uCadre; uniform vec2 uNet;   // cadre de l'image dans la toile ; netteté des caractères dans chaque grille
uniform vec4 uZone, uZoneH;   // de l'image entière à la partie redessinée en fin : échelle, décalage
uniform float uTexte;   // nombre de caractères choisis par le visiteur, écrits à la suite ; 0 : du plus sombre au plus lumineux
uniform vec4 uMusique;   // graves, médiums, aigus, zoom permis
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
vec3 scene(vec2 p){ vec2 b = .5/vec2(textureSize(uScene, 0)); return texture(uScene, clamp(p*uZone.xy + uZone.zw, b, 1. - b)).rgb; }
vec3 halo(sampler2D s, vec2 p){ vec2 b = .5/vec2(textureSize(s, 0)); return texture(s, clamp(p*uZoneH.xy + uZoneH.zw, b, 1. - b)).rgb; }
vec3 lettres(vec2 w, vec2 uGrille, float net, out vec3 c, out float encre, out vec2 f){
  vec2 g = w*uGrille, id = floor(g); f = g - id; c = vec3(0.);
  for(int y=0;y<3;y++) for(int x=0;x<3;x++) c += scene((id+(vec2(x,y)+.5)/3.)/uGrille);
  c /= 9.;
  float l = max(c.r, max(c.g, c.b));
  float n = .5*sin(uT*1.4 + h(id)*6.283);                 // scintillement doux
  float k = clamp(pow(l,.75) + n*.05*smoothstep(.03,.2,l), 0., 1.)*(uNb-1.);
  if (uTexte > .5) {
    vec2 a = vec2((mod(id.x + (uGrille.y - 1. - id.y)*floor(uGrille.x*.62), uTexte) + f.x)/uTexte, 1. - f.y); encre = textureGrad(uGlyphes, a, dFdx(w*uGrille)/vec2(uTexte, 1.), dFdy(w*uGrille)/vec2(uTexte, 1.)).r*smoothstep(0., .30, k/(uNb - 1.));
    return c*mix(.42 + 1.1*encre, .13 + 1.9*encre, net);
  }
  // On passe d'un caractère au suivant en fondu : le mouvement ne saute plus de case en case.
  float i = min(floor(k), uNb-2.);
  vec2 a = vec2((i+f.x)/uNb, 1.-f.y), dx = dFdx(w*uGrille)/vec2(uNb,1.), dy = dFdy(w*uGrille)/vec2(uNb,1.);
  encre = mix(textureGrad(uGlyphes, a, dx, dy).r, textureGrad(uGlyphes, a + vec2(1./uNb,0.), dx, dy).r, smoothstep(0., 1., k-i));
  return c*mix(.42 + .95*encre, .10 + 1.45*encre, net)*(1. + .30*uMusique.x + .8*uMusique.z*step(.86, h(id + floor(uT*9.))));
}
void main(){
  vec2 w = ((gl_FragCoord.xy - uCadre.xy)/uCadre.zw - .5)*(1. - .045*uMusique.x*uMusique.w) + .5;                     // les graves poussent l'image vers toi
  // Quand on s'approche, une grille plus fine prend le relais en fondu.
  vec3 c; float encre, net = uNet.x; vec2 f; vec3 col = lettres(w, uGrille, uNet.x, c, encre, f);
  if (uPassage > 0.) { vec3 c2; float e2; vec2 f2; col = mix(col, lettres(w, uGrille2, uNet.y, c2, e2, f2), uPassage); net = mix(net, uNet.y, uPassage); }
  col = mix(vec3(dot(col, vec3(.3, .59, .11))), col, 1. + .35*uMusique.y);
  col = max(col, 0.) + (halo(uHalo, w)*.24 + halo(uHaloLarge, w)*.26)*(1. + .8*uMusique.x)*(1. - .55*net);
  // L'envers du décor : 0 la scène calculée, 1 les cases, 2 les caractères, 3 la lumière. Un trait descend d'une étape à l'autre.
  if (uEtape.x < 3.) {
    float y = 1. - w.y, e = uEtape.x + step(y, uEtape.y); vec2 b = abs(f - .5);
    if (e < 1.) col = scene(w)*1.2; else if (e < 2.) col = c*1.25*(b.x < .45 && b.y < .46 ? 1. : .35); else if (e < 3.) col = c*(.10 + 1.5*encre);
    col += vec3(1., .86, .62)*uEtape.z*exp(-abs(y - uEtape.y)*uGrille.y*1.4);
  }
  o = vec4(1.-exp(-col*1.45), 1.);
}`;

  // Fonctions GLSL partagées par les créations.
  const BRUIT = `
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
float h2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float h3(vec3 p){ p = fract(p*vec3(.1031,.1030,.0973)); p += dot(p, p.yzx+33.33); return fract((p.x+p.y)*p.z); }
float bruit(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x), f.y); }
float bruit(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x), mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x), f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x), mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x), f.y), f.z); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*bruit(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*bruit(p); p=p.yzx*2.03+1.7; a*=.5; } return s; }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,s,-s,c); }
`;
  // En-tête des créations dessinées pixel par pixel : p va de (0,0) en haut à gauche à (576,632).
  const ENTETE = `#version 300 es
precision highp float; precision highp int;
in vec2 uv; out vec4 o;
uniform float uT, uGraine; uniform vec2 uAngle, uSouris; uniform vec3 uClic, uA, uB, uC, uD;
${BRUIT}
${VIVANT.GLSL}
#define P vec2(uv.x*576., (1.-uv.y)*632.)
`;

  // Tiges, branches, antennes : des rubans courbes, tous dessinés en une seule fois.
  const VS_RUBAN = `#version 300 es
precision highp float;
layout(location=0) in vec2 a; layout(location=1) in vec4 i0; layout(location=2) in vec4 i1; layout(location=3) in vec4 i2; layout(location=4) in vec2 i3;
uniform float uT; uniform vec2 uDecal, uEchelle; uniform vec4 uVent;   // vent : force, vitesse, y du sol, hauteur
out vec4 vC; out float vA;
void main(){
  float g = smoothstep(0., 1., (uT-i3.x)/i3.y), s = a.x*g;
  vec2 A=i0.xy, B=i0.zw, C=i1.xy, p = mix(mix(A,B,s),mix(B,C,s),s), T = normalize(mix(B-A,C-B,s)+1e-4);
  p += vec2(-T.y,T.x)*a.y*mix(i1.z,i1.w,a.x);
  float h = clamp((uVent.z-p.y)/uVent.w, 0., 1.5);
  p.x += uVent.x*sin(uT*uVent.y + p.y*.008 + p.x*.004)*h*h;
  p = uDecal + p*uEchelle; vA = a.y; vC = i2; if (g <= 0.) p = vec2(-999.);
  gl_Position = vec4(p.x/288.-1., 1.-p.y/316., 0., 1.);
}`;
  const FS_RUBAN = `#version 300 es
precision highp float; in vec4 vC; in float vA; out vec4 o;
void main(){ o = vec4(vC.rgb*(1.2-.75*vA*vA), vC.a); }`;

  function creer(canvas) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true });
    if (!gl) return null;

    // Lance la compilation sans l'attendre : la carte graphique travaille pendant que la page reste fluide.
    const lances = new Map(); let grain = 1, ecran = [1, 1];       // grain : de combien la scène est agrandie par rapport à sa taille normale ; ecran : combien d'images la scène couvre en largeur et en hauteur
    const lancer = (vs, fs) => {
      if (vs.includes('gl_PointSize')) vs = vs.replace(/gl_PointSize\s*=\s*([^;]+);/g, 'gl_PointSize = ($1)*uGrain;').replace(/^#version 300 es\n/, '#version 300 es\nuniform highp float uGrain;\n');
      // En plein écran la scène est dessinée au-delà de son cadre : même échelle, un champ plus large. Les ombres, vues de la lumière, ne changent pas.
      if (!vs.includes('#define OMBRE')) vs = vs.replace('void main(){', 'uniform highp vec2 uEcran;\nvoid dessin(){').replaceAll('vec4(9.)', 'vec4(9., 9., 9., 1.)') + (vs === VS_PLEIN ? '\nvoid main(){ dessin(); uv = .5 + (uv - .5)*uEcran; }' : '\nvoid main(){ dessin(); gl_Position.xy /= uEcran; }');
      const cle = vs + fs; if (lances.has(cle)) return lances.get(cle);
      const p = gl.createProgram(), morceaux = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([type, src]) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); return s; });
      gl.linkProgram(p); lances.set(cle, { p, morceaux, cle }); return lances.get(cle);
    };
    const programme = (vs, fs) => {
      const { p, morceaux, cle } = lancer(vs, fs); lances.delete(cle);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) for (const s of morceaux) if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {};
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
        const a = gl.getActiveUniform(p, i);
        const base = a.name.replace('[0]', '');
        for (let k = 0; k < a.size; k++) { const n = a.size > 1 ? `${base}[${k}]` : a.name; u[n] = { l: gl.getUniformLocation(p, n), t: a.type }; }
      }
      // Envoie un objet { nom: valeur } au programme.
      const mettre = vals => {
        for (const n in vals) {
          const x = u[n], v = vals[n]; if (!x) continue;
          if (x.t === gl.SAMPLER_2D || x.t === gl.SAMPLER_2D_SHADOW) gl.uniform1i(x.l, v);
          else if (x.t === gl.FLOAT_MAT4) gl.uniformMatrix4fv(x.l, false, v);
          else if (x.t === gl.FLOAT) gl.uniform1f(x.l, v);
          else gl['uniform' + v.length + 'fv'](x.l, v);
        }
      };
      return { utiliser(vals) { gl.useProgram(p); if (u.uGrain) gl.uniform1f(u.uGrain.l, grain); if (u.uEcran) gl.uniform2fv(u.uEcran.l, ecran); mettre(vals || {}); }, mettre };
    };

    const cible = (w, h, prof) => {
      const tex = gl.createTexture(), fb = gl.createFramebuffer();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']])
        gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      if (prof) {
        const r = prof = gl.createRenderbuffer();
        gl.bindRenderbuffer(gl.RENDERBUFFER, r);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r);
      }
      return { tex, fb, w, h, r: prof };
    };

    // Planche des caractères, du plus sombre au plus lumineux.
    const RAMPE = [...' .·-~:=+≡*#■'], GW = 32, GH = 40;
    const planche = document.createElement('canvas'), ecrire = signes => {
    planche.width = GW * signes.length; planche.height = GH;
    const c2 = planche.getContext('2d');
    c2.fillStyle = '#000'; c2.fillRect(0, 0, planche.width, GH);
    c2.fillStyle = '#fff'; c2.textAlign = 'center'; c2.textBaseline = 'middle';
    c2.font = `bold ${GH * .98}px Consolas, Menlo, "DejaVu Sans Mono", monospace`;
    signes.forEach((ch, i) => {
      if (ch === '■') c2.fillRect(i * GW + 2, GH * .26, GW - 4, GH * .5);
      else { c2.save(); c2.beginPath(); c2.rect(i * GW, 0, GW, GH); c2.clip(); c2.fillText(ch, (i + .5) * GW, GH * .52, GW); c2.restore(); }
    });
    return planche; }; ecrire(RAMPE);
    const glyphes = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, glyphes);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, planche);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);

    // Les caractères choisis dans l'atelier : le texte du visiteur, refait seulement quand il change.
    let choisis = null, signes = null;
    const texteChoisi = texte => {
      if (texte === choisis) return; choisis = texte; signes ||= gl.createTexture(); lier(1, signes); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ecrire([...texte]));
      gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST); for (const k of ['S', 'T']) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_WRAP_' + k], gl.CLAMP_TO_EDGE);
    };

    const vide = gl.createVertexArray();
    const flou = programme(VS_PLEIN, FS_FLOU), ascii = programme(VS_PLEIN, FS_ASCII);
    const plein = () => { gl.bindVertexArray(vide); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const lier = (i, tex) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex); };

    const maille = (n, m) => {
      const pts = [], idx = [];
      for (let i = 0; i <= n; i++) for (let k = 0; k <= m; k++) pts.push(i / n, k / m * 2 - 1);
      for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const q = i * (m + 1) + k; idx.push(q, q + 1, q + m + 1, q + 1, q + m + 2, q + m + 1); }
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
      const dessiner = (nb = 1) => { gl.bindVertexArray(vao); gl.drawElementsInstanced(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0, nb); };
      dessiner.vao = vao;
      return dessiner;
    };

    let pRuban = null;
    // Chaque ruban : { a, b, c, l: [début, fin], t, d, rgb, alpha }
    const rubans = () => {
      pRuban ||= programme(VS_RUBAN, FS_RUBAN);
      const m = maille(10, 2), tampon = gl.createBuffer(); let nb = 0;
      gl.bindVertexArray(m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
      [[1, 4, 0], [2, 4, 16], [3, 4, 32], [4, 2, 48]].forEach(([loc, n, dec]) => {
        gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 56, dec); gl.vertexAttribDivisor(loc, 1);
      });
      return {
        remplir(liste) {
          nb = liste.length; gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(liste.flatMap(e => [...e.a, ...e.b, ...e.c, ...e.l, ...e.rgb, e.alpha ?? 1, e.t || 0, e.d || .01])), gl.DYNAMIC_DRAW);
        },
        dessiner(t, { decal = [0, 0], echelle = [1, 1], vent = [0, 0, 632, 632] } = {}) {
          pRuban.utiliser({ uT: t, uDecal: decal, uEchelle: echelle, uVent: vent }); m(nb);
        },
      };
    };
    const additif = () => { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); };
    const alpha = () => { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); };
    // Réglages communs à toutes les créations.
    const communs = (t, o, pal) => VIVANT.valeurs({ uT: t, uGraine: (o.graine || 0) % 997, uAngle: o.angle || [0, 0], uSouris: o.souris || [0, 0], uClic: o.clic || [0, 0, 99], uA: pal.a, uB: pal.b, uC: pal.c, uD: pal.d }, t, o.vie, o.tient);
    const points = n => { gl.bindVertexArray(vide); gl.drawArrays(gl.POINTS, 0, n); };
    const air = VIVANT.atmosphere(gl, { programme, plein, vide, VS_PLEIN, BRUIT, alpha });
    const pour = (c, faire) => (vs, fs) => faire(VIVANT.coudre(c, vs), VIVANT.coudre(c, fs));       // certaines créations changent avec la saison : leurs dessins sont recousus ici
    const outils = { programme, plein, vide, VS_PLEIN, BRUIT, ENTETE, maille, rubans, additif, alpha, communs, points, lier, cible };

    // La partie de l'image à redessiner en fin, comptée en cases de la grille normale (par blocs de 8, avec une marge pour la lumière autour).
    let fine = null;
    const zone = (s, D, vue) => {
      const [G, V] = s.grille, bloc = (a, n) => Math.max(0, Math.floor(a * n / 8 - .5) * 8), fin = (a, n) => Math.min(n, Math.ceil(a * n / 8 + .5) * 8), x0 = bloc(vue[0], G), y0 = bloc(vue[1], V), nx = Math.max(8, fin(vue[2], G) - x0), ny = Math.max(8, fin(vue[3], V) - y0), q = 3 * D, px = Math.ceil(nx * q), py = Math.ceil(ny * q);
      if (!fine || fine.q !== q || fine.nx < nx || fine.ny < ny || fine.nx > nx * 2.2 + 48) {
        if (fine) jeter(fine);
        const X = Math.ceil(nx / 16 + 1) * 16, Y = Math.ceil(ny / 16 + 1) * 16; fine = { q, nx: X, ny: Y, scene: cible(X * q, Y * q, true), a: cible(X, Y), b: cible(X, Y), c: cible(X >> 2, Y >> 2), d: cible(X >> 2, Y >> 2) };
      }
      return { part: [nx / fine.nx, ny / fine.ny], fenetre: [-x0 * q, -y0 * q, Math.round(G * q), Math.round(V * q)], image: [G / fine.nx, V / fine.ny, -x0 / fine.nx, -y0 / fine.ny] };
    };
    // La scène élargie du plein écran a sa propre grille, refaite seulement quand la taille de l'écran change.
    let large = null; const jeter = s => { for (const k of ['scene', 'a', 'b', 'c', 'd']) { gl.deleteTexture(s[k].tex); gl.deleteFramebuffer(s[k].fb); if (s[k].r) gl.deleteRenderbuffer(s[k].r); } };
    const planches = (cols, rows) => ({ grille: [cols, rows], scene: cible(cols * 3, rows * 3, true), a: cible(cols, rows), b: cible(cols, rows), c: cible(cols >> 2, rows >> 2), d: cible(cols >> 2, rows >> 2) });
    const elargir = (s, [x, y]) => {
      const cols = Math.round(s.grille[0] * x), rows = Math.round(s.grille[1] * y); if (!large || large.grille[0] !== cols || large.grille[1] !== rows) { if (large) jeter(large); large = planches(cols, rows); }
      return { ...large, dessiner: s.dessiner, ecran: [cols / s.grille[0], rows / s.grille[1]] };
    };
    const pretes = new Map(), attentes = new Map(), chaudes = new Set(), parallele = gl.getExtension('KHR_parallel_shader_compile');
    let actuelle = null;

    return {
      gl, outils, glyphes, nbGlyphes: RAMPE.length,
      chauffer(creation) { if (!pretes.has(creation.id)) creation.preparer(gl, { ...outils, programme: pour(creation, lancer) }); },
      prete: creation => pretes.has(creation.id) || chaudes.has(creation.id),
      // Prévient quand la carte graphique a fini de préparer une création. En attendant, la page montre une image et reste fluide.
      attendre(creation) {
        if (!creation.preparer) return Paquets.creation(creation).then(() => this.attendre(creation));      // son code arrive d'abord
        const id = creation.id; if (pretes.has(id)) return Promise.resolve(); if (attentes.has(id)) return attentes.get(id);
        const l = [], suivre = (vs, fs) => { const x = lancer(vs, fs); l.push(x.p); return x; }; try { creation.preparer(gl, { ...outils, programme: pour(creation, suivre) }); } catch { /* l'erreur ressortira à l'affichage */ }
        const fini = new Promise(ok => { const t0 = performance.now(), voir = () => { const d = performance.now() - t0; if (gl.isContextLost() || d > 15000 || (parallele ? l.every(p => gl.getProgramParameter(p, parallele.COMPLETION_STATUS_KHR) !== false) : d > 1800)) { chaudes.add(id); ok(); } else setTimeout(voir, 50); }; setTimeout(voir, 30); });
        attentes.set(id, fini); return fini;
      },
      preparer(creation) { const avant = actuelle; try { this.charger(creation); } finally { actuelle = avant; } },
      charger(creation) {
        actuelle = pretes.get(creation.id); if (actuelle) return;
        const W = creation.largeur || 576, H = creation.hauteur || 632;
        actuelle = { ...planches(Math.round(W / 2.5), Math.round(H / 3.2)), dessiner: creation.preparer(gl, { ...outils, programme: pour(creation, programme) }) };
        pretes.set(creation.id, actuelle);
      },
      rendre(t, options) {
        if (!actuelle) return; const s = options.ecran && Math.max(...options.ecran) > 1.004 ? elargir(actuelle, options.ecran) : actuelle;
        const but = options.vers || { fb: null, w: canvas.width, h: canvas.height }, [x, y, l, h] = options.cadre || [0, 0, but.w, but.h], etape = options.etape ?? 3, reste = etape % 1;   // le cadre peut dépasser de la toile : c'est le zoom
        const bas = but.h - y - h, [G, V] = s.grille, detail = options.detail || [1, 1, 0], D = Math.max(detail[0], detail[1]);
        // De près, seule la partie visible est redessinée, avec d'autant plus de cases : de vrais détails apparaissent, pour le même travail.
        let c = s, z = null; if (D > 1) z = zone(s, D, [-x / l, -bas / h, (but.w - x) / l, (but.h - bas) / h]), c = fine;
        const voir = z ? z.part : [1, 1], vers = (dst, src, dx, dy, part = [1, 1]) => {
          const dl = z ? Math.ceil(dst.w * part[0]) : dst.w, dh = z ? Math.ceil(dst.h * part[1]) : dst.h; gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.viewport(0, 0, dl, dh);
          lier(0, src.tex); flou.utiliser({ uImg: 0, uPas: [dx / dl, dy / dh], uPart: part }); plein();
        };
        gl.bindFramebuffer(gl.FRAMEBUFFER, c.scene.fb); if (z) gl.viewport(...z.fenetre); else gl.viewport(0, 0, s.scene.w, s.scene.h);
        gl.depthMask(true); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        grain = z ? D : 1; ecran = s.ecran || [1, 1]; const apres = s.dessiner(t, options); if (options.vie && options.vie.air) air(options.vie.air, t, options.souris, ecran); if (options.jeu) options.jeu(gl, outils); grain = 1; ecran = [1, 1];
        gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
        vers(c.a, c.scene, 1, 0, voir); vers(c.b, c.a, 0, .8, voir);      // halo serré
        vers(c.c, c.b, 1, 0, voir); vers(c.d, c.c, 0, 1, voir);           // halo large
        gl.bindFramebuffer(gl.FRAMEBUFFER, but.fb); gl.viewport(0, 0, but.w, but.h);
        const { texte = '', gros = 1 } = options.lettrage || {}; if (texte) texteChoisi(texte);
        lier(0, c.scene.tex); lier(1, texte ? signes : glyphes); lier(2, c.b.tex); lier(3, c.d.tex);
        const net = k => { const px = l * gros / G / k / (options.points || 1); return options.net === undefined && gros === 1 ? 0 : Math.min(1, Math.max(0, (px - 6) / 7)); }, tout = [1, 1, 0, 0];
        ascii.utiliser({ uScene: 0, uGlyphes: 1, uHalo: 2, uHaloLarge: 3, uTexte: [...texte].length, uGrille: [G * detail[0] / gros, V * detail[0] / gros].map(Math.round), uGrille2: [G * detail[1] / gros, V * detail[1] / gros].map(Math.round), uPassage: detail[2], uZone: z ? z.image : tout, uZoneH: z ? z.image : tout, uNb: RAMPE.length, uT: t, uCadre: [x, bas, l, h], uNet: [net(detail[0]), net(detail[1])], uEtape: [Math.floor(etape), reste ? (reste * but.h - y) / h : -1, Math.min(1, reste * 8, (1 - reste) * 8) * (reste ? 1 : 0)], uMusique: [...(options.musique || [0, 0, 0]), apres ? 0 : 1] });
        plein();
        gl.viewport(x, bas, l, h); ecran = s.ecran || [1, 1]; if (apres) apres(); ecran = [1, 1];                                    // détails nets, par-dessus les caractères
        gl.disable(gl.BLEND);
      },
    };
  }
  // Hasard reproductible : la même graine redonne toujours la même image.
  const hasard = graine => () => { graine = (graine + 0x6D2B79F5) | 0; let t = Math.imul(graine ^ graine >>> 15, 1 | graine); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  return { creer, hasard };
})();
