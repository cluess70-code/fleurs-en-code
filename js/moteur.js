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
uniform sampler2D uImg; uniform vec2 uPas;
void main(){
  vec3 c = vec3(0.); float s = 0.;
  for(int i=-6;i<=6;i++){ float g = exp(-float(i*i)/14.); c += g*texture(uImg, uv+uPas*float(i)).rgb; s += g; }
  o = vec4(c/s, 1.);
}`;

  // Chaque case de la grille prend la couleur moyenne de la scène et choisit un caractère selon sa lumière.
  const FS_ASCII = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform sampler2D uScene, uGlyphes, uHalo, uHaloLarge;
uniform vec2 uGrille; uniform float uNb, uT; uniform vec3 uEtape; uniform vec4 uCadre; uniform vec3 uLoupe;   // cadre de l'image dans la toile ; déborder autour, netteté des caractères
uniform vec4 uMusique;   // graves, médiums, aigus, zoom permis
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
// Hors de l'image, on étire les couleurs de son bord.
vec2 bord(vec2 p){ vec2 q = p - .5; return .5 + sign(q)*(min(abs(q), .5) - .12*max(abs(q) - .5, 0.)); }
void main(){
  vec2 w = ((gl_FragCoord.xy - uCadre.xy)/uCadre.zw - .5)*(1. - .045*uMusique.x*uMusique.w) + .5;                     // les graves poussent l'image vers toi
  vec2 g = w*uGrille, id = floor(g), f = g-id;
  vec3 c = vec3(0.);
  for(int y=0;y<3;y++) for(int x=0;x<3;x++) c += texture(uScene, (id+(vec2(x,y)+.5)/3.)/uGrille).rgb;
  c /= 9.;
  // En plein écran, les couleurs de l'image se prolongent en caractères jusqu'aux bords.
  vec2 m = (id + .5)/uGrille, q = abs(m - .5); float hors = max(uLoupe.x*smoothstep(.40, .5, q.x), uLoupe.y*smoothstep(.40, .5, q.y));
  if (hors > 0.) {
    vec3 s = vec3(0.); vec2 e = bord(m), pas = uLoupe.yx*.05*smoothstep(.45, .8, max(q.x, q.y)) + uLoupe.xy*.012;
    for (float i = -3.; i < 4.; i++) s += texture(uHaloLarge, e + pas*i).rgb/7.;
    c = mix(c, s*mix(1., .38, smoothstep(.5, 1.1, max(q.x, q.y))), hors);
  }
  float l = max(c.r, max(c.g, c.b));
  float n = .5*sin(uT*1.4 + h(id)*6.283);                 // scintillement doux
  float k = clamp(pow(l,.75) + n*.05*smoothstep(.03,.2,l), 0., 1.)*(uNb-1.);
  // On passe d'un caractère au suivant en fondu : le mouvement ne saute plus de case en case.
  float i = min(floor(k), uNb-2.);
  vec2 a = vec2((i+f.x)/uNb, 1.-f.y), dx = dFdx(w*uGrille)/vec2(uNb,1.), dy = dFdy(w*uGrille)/vec2(uNb,1.);
  float encre = mix(textureGrad(uGlyphes, a, dx, dy).r, textureGrad(uGlyphes, a + vec2(1./uNb,0.), dx, dy).r, smoothstep(0., 1., k-i));
  vec3 col = c*mix(.42 + .95*encre, .10 + 1.45*encre, uLoupe.z)*(1. + .30*uMusique.x + .8*uMusique.z*step(.86, h(id + floor(uT*9.))));
  col = mix(vec3(dot(col, vec3(.3, .59, .11))), col, 1. + .35*uMusique.y);
  vec2 v = bord(w); col = max(col, 0.) + (texture(uHalo, v).rgb*.24 + texture(uHaloLarge, v).rgb*.26*(1. - .5*smoothstep(.5, 1.1, max(q.x, q.y))))*(1. + .8*uMusique.x)*(1. - .55*uLoupe.z);
  // L'envers du décor : 0 la scène calculée, 1 les cases, 2 les caractères, 3 la lumière. Un trait descend d'une étape à l'autre.
  if (uEtape.x < 3.) {
    float y = 1. - w.y, e = uEtape.x + step(y, uEtape.y); vec2 b = abs(f - .5);
    if (e < 1.) col = texture(uScene, w).rgb*1.2; else if (e < 2.) col = c*1.25*(b.x < .45 && b.y < .46 ? 1. : .35); else if (e < 3.) col = c*(.10 + 1.5*encre);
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
    const lances = new Map();
    const lancer = (vs, fs) => {
      const cle = vs + fs; if (lances.has(cle)) return lances.get(cle);
      const p = gl.createProgram(), morceaux = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([type, src]) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); return s; });
      gl.linkProgram(p); lances.set(cle, { p, morceaux }); return lances.get(cle);
    };
    const programme = (vs, fs) => {
      const { p, morceaux } = lancer(vs, fs); lances.delete(vs + fs);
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
      return { utiliser(vals) { gl.useProgram(p); mettre(vals || {}); }, mettre };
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
        const r = gl.createRenderbuffer();
        gl.bindRenderbuffer(gl.RENDERBUFFER, r);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r);
      }
      return { tex, fb, w, h };
    };

    // Planche des caractères, du plus sombre au plus lumineux.
    const RAMPE = [...' .·-~:=+≡*#■'], GW = 32, GH = 40;
    const planche = document.createElement('canvas');
    planche.width = GW * RAMPE.length; planche.height = GH;
    const c2 = planche.getContext('2d');
    c2.fillStyle = '#000'; c2.fillRect(0, 0, planche.width, GH);
    c2.fillStyle = '#fff'; c2.textAlign = 'center'; c2.textBaseline = 'middle';
    c2.font = `bold ${GH * .98}px Consolas, Menlo, "DejaVu Sans Mono", monospace`;
    RAMPE.forEach((ch, i) => {
      if (ch === '■') c2.fillRect(i * GW + 2, GH * .26, GW - 4, GH * .5);
      else { c2.save(); c2.beginPath(); c2.rect(i * GW, 0, GW, GH); c2.clip(); c2.fillText(ch, (i + .5) * GW, GH * .52, GW); c2.restore(); }
    });
    const glyphes = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, glyphes);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, planche);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);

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
    const communs = (t, o, pal) => ({ uT: t, uGraine: (o.graine || 0) % 997, uAngle: o.angle || [0, 0], uSouris: o.souris || [0, 0], uClic: o.clic || [0, 0, 99], uA: pal.a, uB: pal.b, uC: pal.c, uD: pal.d });
    const points = n => { gl.bindVertexArray(vide); gl.drawArrays(gl.POINTS, 0, n); };
    const outils = { programme, plein, vide, VS_PLEIN, BRUIT, ENTETE, maille, rubans, additif, alpha, communs, points, lier };

    const pretes = new Map();
    let actuelle = null;

    return {
      gl, outils, glyphes, nbGlyphes: RAMPE.length,
      chauffer(creation) { if (!pretes.has(creation.id)) creation.preparer(gl, { ...outils, programme: lancer }); },
      preparer(creation) { const avant = actuelle; try { this.charger(creation); } finally { actuelle = avant; } },
      charger(creation) {
        actuelle = pretes.get(creation.id); if (actuelle) return;
        const W = creation.largeur || 576, H = creation.hauteur || 632;
        const cols = Math.round(W / 2.5), rows = Math.round(H / 3.2);
        actuelle = {
          grille: [cols, rows],
          scene: cible(cols * 3, rows * 3, true),
          a: cible(cols, rows), b: cible(cols, rows), c: cible(cols >> 2, rows >> 2), d: cible(cols >> 2, rows >> 2),
          dessiner: creation.preparer(gl, outils),
        };
        pretes.set(creation.id, actuelle);
      },
      rendre(t, options) {
        const s = actuelle; if (!s) return;
        const vers = (dst, src, dx, dy) => {
          gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.viewport(0, 0, dst.w, dst.h);
          lier(0, src.tex); flou.utiliser({ uImg: 0, uPas: [dx / dst.w, dy / dst.h] }); plein();
        };
        gl.bindFramebuffer(gl.FRAMEBUFFER, s.scene.fb); gl.viewport(0, 0, s.scene.w, s.scene.h);
        gl.depthMask(true); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        const apres = s.dessiner(t, options);
        gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
        vers(s.a, s.scene, 1, 0); vers(s.b, s.a, 0, .8);      // halo serré
        vers(s.c, s.b, 1, 0); vers(s.d, s.c, 0, 1);           // halo large
        const but = options.vers || { fb: null, w: canvas.width, h: canvas.height }, [x, y, l, h] = options.cadre || [0, 0, but.w, but.h], etape = options.etape ?? 3, reste = etape % 1;   // le cadre peut dépasser de la toile : c'est le zoom
        gl.bindFramebuffer(gl.FRAMEBUFFER, but.fb); gl.viewport(0, 0, but.w, but.h);
        lier(0, s.scene.tex); lier(1, glyphes); lier(2, s.b.tex); lier(3, s.d.tex);
        ascii.utiliser({ uScene: 0, uGlyphes: 1, uHalo: 2, uHaloLarge: 3, uGrille: s.grille, uNb: RAMPE.length, uT: t, uCadre: [x, but.h - y - h, l, h], uLoupe: [...(options.deborde || [0, 0]), options.net || 0], uEtape: [Math.floor(etape), reste ? (reste * but.h - y) / h : -1, Math.min(1, reste * 8, (1 - reste) * 8) * (reste ? 1 : 0)], uMusique: [...(options.musique || [0, 0, 0]), apres ? 0 : 1] });
        plein();
        gl.viewport(x, but.h - y - h, l, h); if (apres) apres();                                    // détails nets, par-dessus les caractères
        gl.disable(gl.BLEND);
      },
    };
  }
  // Hasard reproductible : la même graine redonne toujours la même image.
  const hasard = graine => () => { graine = (graine + 0x6D2B79F5) | 0; let t = Math.imul(graine ^ graine >>> 15, 1 | graine); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  return { creer, hasard };
})();
