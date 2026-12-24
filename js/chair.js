// Modeler un animal comme on modèle de l'argile : on pose des boudins, ils se fondent les uns dans les autres, et on en tire une peau continue.
window.CHAIR = (() => {
// Un boudin : deux bouts, deux rayons, la partie du corps (elle dira comment plier), un reflet de matière, et combien il se fond dans les autres.
const pate = () => {
  const L = []; const un = (a, b, ra, rb, os = 0, teint = 0, fondu = 5) => { L.push({ a, d: [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ra, rb, os, teint, fondu }); };
  return { L, un, deux(a, b, ra, rb, os, teint, fondu) { un(a, b, ra, rb, os, teint, fondu); un([a[0], a[1], -a[2]], [b[0], b[1], -b[2]], ra, rb, os > 0 && os < 5 ? os + 1 : os, teint, fondu); },
    // Une feuille de peau (une oreille) : un centre, deux axes avec leurs longueurs, une épaisseur.
    voile(c, u, v, lu, lv, e, os, teint = 0, fondu = 3) { for (const s of [1, -1]) { const U = [u[0], u[1], u[2] * s], V = [v[0], v[1], v[2] * s]; L.push({ a: [c[0], c[1], c[2] * s], U, V, W: [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]], lu, lv, e, os, teint, fondu, voile: 1 }); } } };
};
const distance = (b, x, y, z) => {
  x -= b.a[0]; y -= b.a[1]; z -= b.a[2];
  if (b.voile) { const u = x * b.U[0] + y * b.U[1] + z * b.U[2], v = x * b.V[0] + y * b.V[1] + z * b.V[2], w = x * b.W[0] + y * b.W[1] + z * b.W[2], d = (Math.sqrt((u / b.lu) ** 2 + (v / b.lv) ** 2) - 1) * Math.min(b.lu, b.lv); return Math.hypot(Math.max(d, 0), w) - b.e; }
  const [dx, dy, dz] = b.d, k = Math.max(0, Math.min(1, (x * dx + y * dy + z * dz) / (dx * dx + dy * dy + dz * dz + 1e-6))); return Math.hypot(x - dx * k, y - dy * k, z - dz * k) - b.ra - (b.rb - b.ra) * k;
};
const peau = (L, pas) => {
  const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (const b of L) for (let i = 0; i < 3; i++) { const e = b.voile ? Math.max(b.lu, b.lv) + 3 : Math.max(b.ra, b.rb), f = b.voile ? 0 : b.d[i]; mn[i] = Math.min(mn[i], b.a[i] - e, b.a[i] + f - e); mx[i] = Math.max(mx[i], b.a[i] + e, b.a[i] + f + e); }
  const n = [0, 1, 2].map(i => { mn[i] -= pas * 2.5; return Math.ceil((mx[i] - mn[i]) / pas / 4 + 1) * 4 + 1; }), [nx, ny, nz] = n;
  const champ = (x, y, z, liste = L) => { let d = 1e9; for (const b of liste) { const e = distance(b, x, y, z), k = b.fondu, h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * .25; } return d; };
  // On ne calcule finement que près de la peau, avec les seuls boudins voisins.
  const G = new Float32Array(nx * ny * nz).fill(1), id = (i, j, k) => (i * ny + j) * nz + k, demi = pas * 2 * 1.7321 + pas;
  for (let i = 0; i < nx - 1; i += 4) for (let j = 0; j < ny - 1; j += 4) for (let k = 0; k < nz - 1; k += 4) {
    const x = mn[0] + (i + 2) * pas, y = mn[1] + (j + 2) * pas, z = mn[2] + (k + 2) * pas, d = champ(x, y, z), plein = Math.abs(d) > demi + 6, pres = plein ? null : L.filter(b => distance(b, x, y, z) < demi + 9);
    for (let a = 0; a <= 4; a++) for (let b = 0; b <= 4; b++) for (let c = 0; c <= 4; c++) G[id(i + a, j + b, k + c)] = plein ? d : champ(mn[0] + (i + a) * pas, mn[1] + (j + b) * pas, mn[2] + (k + c) * pas, pres);
  }
  const P = [], I = [], S = new Int32Array(nx * ny * nz).fill(-1), C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], A = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let i = 0; i < nx - 1; i++) for (let j = 0; j < ny - 1; j++) for (let k = 0; k < nz - 1; k++) {
    let m = 0; const v = C.map((c, q) => { const g = G[id(i + c[0], j + c[1], k + c[2])]; if (g < 0) m |= 1 << q; return g; }); if (!m || m === 255) continue;
    let s = [0, 0, 0], nb = 0; for (const [a, b] of A) if ((v[a] < 0) !== (v[b] < 0)) { const f = v[a] / (v[a] - v[b]); for (let q = 0; q < 3; q++) s[q] += C[a][q] + (C[b][q] - C[a][q]) * f; nb++; }
    const x = mn[0] + (i + s[0] / nb) * pas, y = mn[1] + (j + s[1] / nb) * pas, z = mn[2] + (k + s[2] / nb) * pas, e = pas * .4, pr = L.filter(b => distance(b, x, y, z) < 9), N = [champ(x + e, y, z, pr) - champ(x - e, y, z, pr), champ(x, y + e, z, pr) - champ(x, y - e, z, pr), champ(x, y, z + e, pr) - champ(x, y, z - e, pr)], l = Math.hypot(...N) || 1;
    let o = L[0], d = 1e9; for (const b of pr) { const q = distance(b, x, y, z); if (q < d) { d = q; o = b; } } S[id(i, j, k)] = P.length / 8; P.push(x, y, z, N[0] / l, N[1] / l, N[2] / l, o.os, o.teint);
  }
  const face = (a, b, c, d, r) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; r ? I.push(a, c, b, b, c, d) : I.push(a, b, c, b, d, c); };
  for (let i = 1; i < nx - 1; i++) for (let j = 1; j < ny - 1; j++) for (let k = 1; k < nz - 1; k++) { const g = G[id(i, j, k)] < 0; if (g !== G[id(i + 1, j, k)] < 0) face(S[id(i, j - 1, k - 1)], S[id(i, j, k - 1)], S[id(i, j - 1, k)], S[id(i, j, k)], g); if (g !== G[id(i, j + 1, k)] < 0) face(S[id(i - 1, j, k - 1)], S[id(i - 1, j, k)], S[id(i, j, k - 1)], S[id(i, j, k)], g); if (g !== G[id(i, j, k + 1)] < 0) face(S[id(i - 1, j - 1, k)], S[id(i, j - 1, k)], S[id(i - 1, j, k)], S[id(i, j, k)], g); }
  return { P, I };
};
return { pate, peau };
})();
