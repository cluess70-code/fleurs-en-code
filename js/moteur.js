// Moteur commun : dessine une scène WebGL2, puis la convertit en caractères lumineux.
// Chaque création fournit : { id, nom, largeur, hauteur, palettes, source, preparer(gl, outils) -> dessiner(t, options) }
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
uniform vec2 uGrille; uniform float uNb, uT;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
void main(){
  vec2 g = uv*uGrille, id = floor(g), f = g-id;
  vec3 c = vec3(0.);
  for(int y=0;y<3;y++) for(int x=0;x<3;x++) c += texture(uScene, (id+(vec2(x,y)+.5)/3.)/uGrille).rgb;
  c /= 9.;
  float l = max(c.r, max(c.g, c.b));
  float n = h(id + floor(uT*5.)*.37) - .5;
  float k = clamp(pow(l,.75) + n*.07*smoothstep(.03,.2,l), 0., .999);
  float i = floor(k*uNb);
  float encre = texture(uGlyphes, vec2((i+f.x)/uNb, 1.-f.y)).r;
  vec3 col = c*(.42 + .95*encre);
  col += texture(uHalo, uv).rgb*.24 + texture(uHaloLarge, uv).rgb*.26;
  o = vec4(1.-exp(-col*1.45), 1.);
}`;

  function creer(canvas) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true });
    if (!gl) return null;

    const programme = (vs, fs) => {
      const p = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {};
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
        const a = gl.getActiveUniform(p, i);
        u[a.name] = { l: gl.getUniformLocation(p, a.name), t: a.type };
      }
      // Envoie un objet { nom: valeur } au programme.
      const mettre = vals => {
        for (const n in vals) {
          const x = u[n], v = vals[n]; if (!x) continue;
          if (x.t === gl.SAMPLER_2D) gl.uniform1i(x.l, v);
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

    let actuelle = null;

    return {
      charger(creation) {
        const W = creation.largeur, H = creation.hauteur;
        const cols = Math.round(W / 3.0), rows = Math.round(H / 3.85);
        actuelle = {
          grille: [cols, rows],
          scene: cible(cols * 3, rows * 3, true),
          a: cible(cols, rows), b: cible(cols, rows), c: cible(cols >> 2, rows >> 2), d: cible(cols >> 2, rows >> 2),
          dessiner: creation.preparer(gl, { programme, plein, vide, VS_PLEIN, W, H }),
        };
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
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height);
        lier(0, s.scene.tex); lier(1, glyphes); lier(2, s.b.tex); lier(3, s.d.tex);
        ascii.utiliser({ uScene: 0, uGlyphes: 1, uHalo: 2, uHaloLarge: 3, uGrille: s.grille, uNb: RAMPE.length, uT: t });
        plein();
        if (apres) apres();                                    // détails nets, par-dessus les caractères
        gl.disable(gl.BLEND);
      },
    };
  }
  return { creer };
})();
