/**
 * Jubilaeumssaeule, Schlossplatz, Stuttgart: the granite column for King Wilhelm I's
 * silver jubilee (Johann Michael Knapp, 1842-46), with Ludwig von Hofer's Concordia
 * of 1863 on top.
 *
 *   bun generators/stuttgart-jubilaeumssaeule.ts
 *     -> models/stuttgart-jubilaeumssaeule.glb and .detail.glb
 *
 * The kit (makeKit, face, poly, writeModel) comes from ./stuttgart-neues-schloss.
 *
 * Frame: anchor 9.179847, 48.778567, the column's axis; bearing 114.7. -y faces
 * compass 294.7 (Koenigsbau), which is where Concordia looks; +y faces the palace
 * and carries the gilded dedication. G = 0.45 is the pavement.
 *
 * Sources
 * - OSM (ODbL): way/27660353 and its parts 230759289, 230759292, 230759295, 427793256 (axis,
 *   sides of the base 6.15 m and of the pedestal 2.97 m, shaft about 2.1 m), and the
 *   nodes naming the four corner figures.
 * - Wikipedia (de) "Jubiläumssäule": base 9 m, column 18.5 m, statue 5.1 m,
 *   32.6 m in all (OSM says 30 m; the photo's proportions fit the published sum).
 * - Photos
 *   commons.wikimedia.org/wiki/File:"Concordia statue in Stuttgart (4).JPG",
 *   Avi1111 dr. avishai teicher, CC BY-SA 4.0 (the whole column from the ENE, 2015)
 *   "Cuboid pedestal of the anniversary column(close-up).jpg", Yingjie Wu, CC BY-SA 4.0
 *   "20220818 Jubiläumssäule Stuttgart 01.jpg", Flocci Nivis, CC BY 4.0 (the capital was
 *   netted then: used for the shaft and the statue only)
 *   Panoramax picture 0e302d3f-fd4a-40d7-8d10-b2d8f018fd4f, "mapcomplete", CC BY-SA 4.0
 *   (Concordia in profile, 2025)
 *
 * Measured from the first photo, scaled on OSM's pedestal: every height of the base,
 * the corner pedestals, the shaft's taper (2.05 to 1.65 m), capital and abacus.
 * Estimated: the two lowest steps (cut off in the photo), the depth of the reliefs.
 * Invented: the reliefs' figures one by one (four crowded friezes, two with horses), and
 * the poses of the trade and science figures seen only in part.
 * Left out: the granite posts and chains round it, the two fountains, the lettering
 * (gilded bars stand for its lines).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { face, makeKit, poly, writeModel, type Face, type XY } from './stuttgart-neues-schloss'

const G = 0.45 // the pavement round the steps (y = 0 lies 0.3 m under the lowest drawn terrain)
// heights over the pavement; the published 9 m base, 18.5 m column and 5.1 m statue
const Z = {
  step1: 0.32, step2: 0.64, foot: 0.9, rel0: 1.95, rel1: 3.2, cor0: 3.6, top: 3.95, cube: 5.2,
  post0: 5.02, die0: 5.72, str: 7.98, pcor: 8.62, post1: 9.0, neck: 25.1, abac: 27.02, col: 27.5, globe: 28.3, feet: 28.86,
}
const H = { step1: 3.62, step2: 3.3, foot: 3.1, base: 2.98, cor: 3.14, die: 1.43, post: 1.6 } // half widths

export function buildColumn(detail: boolean) {
  const K = makeKit(detail)
  const { lathe, lump, limb } = K
  const granite = new Part(), pale = new Part(), verdigris = new Part(), bronze = new Part(), gold = new Part()
  const four = (f: (R: (p: XY) => XY, i: number) => void) => { for (let i = 0; i < 4; i++) f((p: XY): XY => (i === 0 ? p : i === 1 ? [-p[1], p[0]] : i === 2 ? [-p[0], -p[1]] : [p[1], -p[0]]), i) }
  const side = (h: number, i: number): Face => { const c: XY[] = [[-h, -h], [h, -h], [h, h], [-h, h]]; return face(c[i], c[(i + 1) % 4]) }
  /** A square course from half width h0 (z0) to h1 (z1), its top closed in to `inner`, its underside out from `under`. */
  const block = (part: Part, h0: number, h1: number, z0: number, z1: number, inner: number, under = 0) => {
    four((R) => {
      const o = R([0, -1]), q = (x: number, y: number, z: number): V3 => { const p = R([x, y]); return [p[0], p[1], z] }
      poly(part, [q(-h0, -h0, z0), q(h0, -h0, z0), q(h1, -h1, z1), q(-h1, -h1, z1)], [o[0], o[1], 0])
      if (inner >= 0 && inner < h1) poly(part, [q(-h1, -h1, z1), q(h1, -h1, z1), q(inner, -inner, z1), q(-inner, -inner, z1)], [0, 0, 1])
      if (under > 0) poly(part, [q(-h0, -h0, z0), q(h0, -h0, z0), q(under, -under, z0), q(-under, -under, z0)], [0, 0, -1])
    })
  }

  // ===== The base: two steps, the relief plinth, its cornice ===============================
  block(granite, H.step1, H.step1, 0, G + Z.step1, H.step2)
  block(granite, H.step2, H.step2, G + Z.step1, G + Z.step2, H.foot)
  block(granite, H.foot, detail ? H.foot : H.base, G + Z.step2, G + Z.foot, detail ? -1 : H.base)
  if (detail) block(granite, H.foot, H.base, G + Z.foot, G + Z.foot + 0.12, -1)
  block(granite, H.base, H.base, G + Z.foot + (detail ? 0.12 : 0), G + Z.cor0, -1)
  if (detail) { block(pale, H.base, H.cor, G + Z.cor0, G + Z.cor0 + 0.14, -1); block(pale, H.cor, H.cor, G + Z.cor0 + 0.14, G + Z.top, 0) }
  else block(pale, H.cor, H.cor, G + Z.cor0, G + Z.top, 0, H.base)
  // the four bronze reliefs: framed tablets, crowded with figures and horses in High
  for (let i = 0; i < 4; i++) {
    const F = side(H.base, i), a = 0.08, b = F.L - 0.08, z0 = G + Z.rel0, z1 = G + Z.rel1
    if (!detail) { K.fbox(bronze, F, a, b, z0, z1, 0, 0.07, 'k'); continue }
    poly(bronze, [F.P(a, z0, 0.06), F.P(b, z0, 0.06), F.P(b, z1, 0.06), F.P(a, z1, 0.06)], F.N)
    K.fbox(bronze, F, a, b, z0, z0 + 0.1, 0, 0.14, 'k'); K.fbox(bronze, F, a, b, z1 - 0.1, z1, 0, 0.16, 'k')
    K.fbox(bronze, F, a, a + 0.1, z0 + 0.1, z1 - 0.1, 0, 0.13, 'ktb'); K.fbox(bronze, F, b - 0.1, b, z0 + 0.1, z1 - 0.1, 0, 0.13, 'ktb')
    const n = 15, L = b - a - 0.5
    for (let k = 0; k < n; k++) { // the procession: standing figures, every so often a rider
      const s = a + 0.25 + ((k + 0.5) * L) / n, horse = (k + i) % 4 === 1 && i % 2 === 0, w = horse ? 0.3 : 0.15, h = horse ? 0.62 : 0.78 + 0.08 * ((k * 7) % 3), z = z0 + 0.1
      const body: XY[] = [[s - w * 0.8, z], [s + w * 0.8, z], [s + w, z + h * 0.62], [s + w * 0.35, z + h * 0.86], [s - w * 0.35, z + h * 0.86], [s - w, z + h * 0.62]]
      const m: XY = [s + (k % 2 ? 0.03 : -0.03), z + h * 0.55]
      const put = (pts: XY[], c: XY, d: number) => pts.forEach((p, j) => { const q = pts[(j + 1) % pts.length]; poly(bronze, [F.P(p[0], p[1], 0.065), F.P(q[0], q[1], 0.065), F.P(c[0], c[1], d)], F.N) })
      put(body, m, 0.22)
      const hz = z + h * 0.86 + 0.09, r = 0.085
      put([[s - r, hz], [s, hz - r], [s + r, hz], [s, hz + r]], [s, hz], 0.16)
    }
  }

  // ===== The three-stepped transition and the corner pedestals =============================
  const st = [2.62, 2.22, 1.86], r0 = (Z.post0 - Z.top) / 3
  st.forEach((h, i) => block(granite, h, h, G + Z.top - (i ? 0 : 0.02) + i * r0, G + Z.top + (i + 1) * r0, i < 2 ? st[i + 1] : 1.4))
  const cx = 2.36, cw = 0.47
  for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as XY[]) {
    const x = sx * cx, y = sy * cx
    K.box(granite, x - cw, x + cw, y - cw, y + cw, G + Z.top - 0.02, G + Z.cube, 'b')
    K.box(verdigris, x - cw + 0.06, x + cw - 0.06, y - cw + 0.06, y + cw - 0.06, G + Z.cube - 0.02, G + Z.cube + 0.1, 'b')
  }

  // ===== The inscribed pedestal ============================================================
  block(granite, H.post, H.post, G + Z.post0 - 0.02, G + Z.die0 - 0.16, -1)
  block(granite, H.post, H.die, G + Z.die0 - 0.16, G + Z.die0, -1)
  block(granite, H.die, H.die - 0.02, G + Z.die0, G + Z.pcor, -1)
  if (detail) {
    block(pale, H.die + 0.07, H.die + 0.07, G + Z.str - 0.07, G + Z.str + 0.03, H.die - 0.05, H.die - 0.05)
    block(pale, H.die - 0.02, H.post - 0.06, G + Z.pcor, G + Z.pcor + 0.13, -1); block(pale, H.post - 0.06, H.post, G + Z.pcor + 0.13, G + Z.pcor + 0.2, -1); block(pale, H.post, H.post, G + Z.pcor + 0.2, G + Z.post1, 0)
    // the gilded dedication on the side towards the palace, a bar for each line
    const F = side(H.die, 2), m = F.L / 2, w = [1.35, 1.0, 2.1, 1.35, 2.35, 1.35, 0.75, 1.75, 2.0, 2.0]
    w.forEach((l, i) => { const z = G + 7.78 - i * 0.19 - (i > 2 ? 0.08 : 0), h = i === 2 ? 0.17 : 0.09; poly(gold, [F.P(m - l / 2, z - h, 0.065), F.P(m + l / 2, z - h, 0.065), F.P(m + l / 2, z, 0.065), F.P(m - l / 2, z, 0.065)], F.N) })
  } else block(pale, H.post, H.post, G + Z.pcor, G + Z.post1, 0, H.die - 0.02)

  // ===== Garlands, stags and the laurel wreath round the column's foot ======================
  const N = detail ? 20 : 12
  const torus = (part: Part, z: number, R: number, r: number, n: number, k: number) => {
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
      const P = (a: number, b: number): V3 => { const t = (2 * Math.PI * a) / n, u = (2 * Math.PI * b) / k; return [(R + r * Math.cos(u)) * Math.cos(t), (R + r * Math.cos(u)) * Math.sin(t), z + r * Math.sin(u)] }
      const t = (2 * Math.PI * (i + 0.5)) / n, u = (2 * Math.PI * (j + 0.5)) / k
      poly(part, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], [Math.cos(u) * Math.cos(t), Math.cos(u) * Math.sin(t), Math.sin(u)])
    }
  }
  lathe(granite, 0, 0, [[1.3, G + Z.post1 - 0.05], [1.3, G + Z.post1 + 0.18], [1.12, G + Z.post1 + 0.32]], N)
  torus(verdigris, G + Z.post1 + 0.44, 1.14, 0.25, N, detail ? 8 : 5)
  four((R) => {
    const q = (x: number, y: number, z: number): V3 => { const p = R([x, y]); return [p[0], p[1], G + Z.post1 + z] }
    // the garland along the edge, hung from corner to corner
    const n = detail ? 6 : 2, at = (i: number): V3 => { const t = (2 * i) / n - 1; return q(t * 1.3, -1.36 - 0.1 * (1 - t * t), 0.32 - 0.22 * (1 - t * t)) }
    for (let i = 0; i < n; i++) limb(verdigris, at(i), at(i + 1), 0.15, 0.15, detail ? 6 : 4)
    // a stag's head looking out over the corner
    limb(verdigris, q(1.1, -1.1, 0.1), q(1.42, -1.42, 0.42), 0.24, 0.13, detail ? 7 : 4)
    limb(verdigris, q(1.36, -1.36, 0.45), q(1.62, -1.62, 0.4), 0.13, 0.06, detail ? 6 : 4)
    for (const s of [-1, 1]) {
      const d = (u: number, v: number, z: number): V3 => q(1.36 + 0.707 * (u + s * v), -1.36 - 0.707 * (u - s * v), z) // u out along the diagonal, v to the side
      const B: V3 = d(-0.05, 0.06, 0.52), M: V3 = d(-0.22, 0.26, 0.78), T: V3 = d(-0.08, 0.42, 1.08)
      limb(verdigris, B, M, 0.045, 0.04, 4); limb(verdigris, M, T, 0.04, 0.02, 4)
      if (detail) { limb(verdigris, M, d(0.08, 0.24, 0.98), 0.035, 0.015, 3); limb(verdigris, B, d(0.14, 0.12, 0.76), 0.035, 0.015, 3); limb(verdigris, d(-0.15, 0.34, 0.93), d(-0.34, 0.36, 1.1), 0.03, 0.015, 3) }
    }
  })

  // ===== The shaft: granite drums with a slight swelling, drawn in towards the top ===========
  const rAt = (t: number) => 1.02 - 0.2 * Math.pow(t, 1.35)
  {
    const z0 = G + Z.post1 + 0.3, z1 = G + Z.neck, prof: [number, number][] = [], n = detail ? 10 : 3
    for (let i = 0; i <= n; i++) {
      const t = i / n, z = z0 + (z1 - z0) * t
      if (detail && i > 0 && i < n) prof.push([rAt(t), z - 0.05], [rAt(t) - 0.045, z], [rAt(t), z + 0.05]) // the bed joints
      else prof.push([rAt(t), z])
    }
    lathe(granite, 0, 0, prof, N)
    if (detail) torus(granite, G + Z.neck - 0.12, rAt(1) + 0.02, 0.08, N, 6)
  }

  // ===== The bronze capital: a ring of leaves, eight cornucopias, the abacus =================
  {
    const zc = G + Z.neck
    lathe(bronze, 0, 0, detail ? [[0.84, zc - 0.04], [0.82, zc + 0.1], [0.9, zc + 0.62], [0.99, zc + 0.72], [0.88, zc + 0.78], [0.92, zc + 1.92]] : [[0.84, zc - 0.04], [0.92, zc + 0.72], [1.12, zc + 1.92]], N)
    if (detail) for (let i = 0; i < 12; i++) { // standing leaves with their tips curled out
      const a = (Math.PI * (i + 0.5)) / 6, F = face([0.86 * Math.cos(a - 0.2), 0.86 * Math.sin(a - 0.2)], [0.86 * Math.cos(a + 0.2), 0.86 * Math.sin(a + 0.2)]), m = F.L / 2
      poly(bronze, [F.P(m - 0.17, zc + 0.02, 0.03), F.P(m + 0.17, zc + 0.02, 0.03), F.P(m, zc + 0.6, 0.17)], F.N)
      for (const s of [-1, 1]) poly(bronze, [F.P(m + s * 0.17, zc + 0.02, 0.03), F.P(m, zc + 0.6, 0.17), F.P(m + s * 0.2, zc + 0.6, 0.0)], [F.N[0] + s * F.t[0], F.N[1] + s * F.t[1], 0])
    }
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * i) / 4, diag = i % 2 === 1, R = diag ? 1.5 : 1.12
      const p = (r: number, z: number, da = 0): V3 => [r * Math.cos(a + da), r * Math.sin(a + da), zc + z]
      if (detail) { limb(bronze, p(0.88, 0.62), p(0.98, 1.25), 0.09, 0.16, 6); limb(bronze, p(0.98, 1.25), p(R, 1.84), 0.16, 0.27, 6); lump(bronze, ...p(R - 0.05, 1.84), 0.24, 0.24, 0.16, 6) }
      else if (diag) limb(bronze, p(0.8, 0.7), p(R, 1.88), 0.18, 0.3, 4)
    }
    block(bronze, 1.12, 1.24, G + Z.abac, G + Z.abac + 0.2, -1, 0.001); block(verdigris, 1.24, 1.24, G + Z.abac + 0.2, G + Z.abac + 0.3, -1); block(verdigris, 1.24, 1.14, G + Z.abac + 0.3, G + Z.col, 0)
  }

  // ===== Draped figures ====================================================================
  /** `lv`: [height, ahead, left, half depth, half width, fold depth]; `at` places (ahead, left, up). */
  const drape = (part: Part, at: (u: number, v: number, w: number) => V3, lv: number[][], n: number, capped = true) => {
    const ring = (l: number[]) => Array.from({ length: n }, (_: unknown, i: number) => { const t = (2 * Math.PI * i) / n, f = i % 2 ? 1 - l[5] : 1; return at(l[1] + l[3] * f * Math.cos(t), l[2] + l[4] * f * Math.sin(t), l[0]) })
    const R = lv.map(ring), o = at(0, 0, 0)
    for (let q = 0; q < R.length - 1; q++) {
      const c = at((lv[q][1] + lv[q + 1][1]) / 2, (lv[q][2] + lv[q + 1][2]) / 2, 0)
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, m: V3 = [(R[q][i][0] + R[q][j][0] + R[q + 1][i][0] + R[q + 1][j][0]) / 4 - c[0], (R[q][i][1] + R[q][j][1] + R[q + 1][i][1] + R[q + 1][j][1]) / 4 - c[1], 0]; for (const t of [[R[q][i], R[q][j], R[q + 1][j]], [R[q][i], R[q + 1][j], R[q + 1][i]]]) poly(part, t, m) }
    }
    if (capped) { const T = R[R.length - 1], l = lv[lv.length - 1], c = at(l[1], l[2], l[0] + 0.06); for (let i = 0; i < n; i++) poly(part, [T[i], T[(i + 1) % n], c], [0, 0, 1]) }
    void o
  }
  const nb = detail ? 14 : 6, fd = detail ? 1 : 0

  // the four estates on the corner pedestals, each turned out along its diagonal
  const estate = (sx: number, sy: number, kind: number) => {
    const a = Math.atan2(sy, sx), x = sx * (cx - 0.02), y = sy * (cx - 0.02), z = G + Z.cube + 0.08
    const P = (u: number, v: number, w: number): V3 => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a), z + w]
    const l = (p: V3, q: V3, r: number, s: number) => limb(verdigris, p, q, r, s, detail ? 6 : 4)
    drape(verdigris, P, detail
      ? [[0, 0, 0, 0.36, 0.38, 0.2 * fd], [0.5, 0.02, 0, 0.3, 0.33, 0.18 * fd], [1.1, 0.03, 0.02, 0.25, 0.29, 0.1 * fd], [1.42, 0, 0, 0.2, 0.24, 0.04], [1.8, 0, 0, 0.22, 0.34, 0], [2.0, 0, 0, 0.14, 0.24, 0], [2.1, 0.02, 0, 0.08, 0.09, 0]]
      : [[0, 0, 0, 0.36, 0.38, 0], [1.4, 0, 0, 0.22, 0.26, 0], [1.8, 0, 0, 0.2, 0.32, 0], [2.1, 0.02, 0, 0.09, 0.1, 0]], nb)
    lump(verdigris, ...P(0.03, 0, 2.24), 0.15, 0.14, 0.19, detail ? 8 : 5)
    if (!detail) return
    // the cloak, a second fold of cloth hanging behind
    drape(verdigris, P, [[0.02, -0.12, 0, 0.32, 0.42, 0.2], [1.2, -0.1, 0, 0.25, 0.37, 0.16], [1.7, -0.08, 0, 0.2, 0.37, 0.05], [1.98, -0.05, 0, 0.13, 0.22, 0]], 12)
    // arms and what they hold: 0 agriculture, 1 trade and craft, 2 art and science, 3 the soldier
    if (kind === 3) { l(P(0, -0.3, 1.78), P(0.12, -0.42, 1.35), 0.1, 0.08); l(P(0.12, -0.42, 1.35), P(0.35, -0.3, 1.2), 0.08, 0.06); l(P(0.36, -0.3, 1.35), P(0.36, -0.3, 0.05), 0.05, 0.03); lump(verdigris, ...P(0, 0, 2.36), 0.17, 0.17, 0.12, 8); l(P(0, 0.3, 1.78), P(0.1, 0.42, 1.2), 0.1, 0.07) }
    else {
      l(P(0, -0.3, 1.78), P(0.06, -0.42, 1.35), 0.1, 0.08); l(P(0.06, -0.42, 1.35), P(0.2, -0.4, 0.98), 0.08, 0.05)
      l(P(0, 0.3, 1.78), P(0.12, 0.4, 1.4), 0.1, 0.08); l(P(0.12, 0.4, 1.4), P(0.38, 0.26, 1.62), 0.08, 0.05)
      lathe(verdigris, ...(P(0.03, 0, 0).slice(0, 2) as XY), [[0.15, z + 2.27], [0.175, z + 2.31], [0.15, z + 2.36]], 8) // the wreath or cap
      if (kind === 0) { l(P(0.2, -0.4, 1.0), P(0.34, -0.4, 0.62), 0.03, 0.03); l(P(0.34, -0.4, 0.62), P(0.22, -0.38, 0.3), 0.03, 0.02) } // the sickle
      if (kind === 1) lump(verdigris, ...P(0.38, 0.24, 1.72), 0.1, 0.1, 0.13, 6)
      if (kind === 2) l(P(0.38, 0.26, 1.58), P(0.4, 0.24, 1.86), 0.03, 0.015) // the stylus
    }
  }
  // compass E, S, W, N corners in the model frame (front = 294.7 deg)
  estate(-1, 1, 0); estate(1, 1, 1); estate(1, -1, 2); estate(-1, -1, 3)

  // ===== Four lions round the globe ========================================================
  for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as XY[]) {
    const c = Math.SQRT1_2, z = G + Z.col
    const P = (u: number, v: number, w: number): V3 => [c * (sx * u - sy * v), c * (sy * u + sx * v), z + w]
    const m = detail ? 8 : 5
    limb(verdigris, P(0.3, 0, 0.4), P(0.82, 0, 0.62), 0.27, 0.25, detail ? 7 : 4) // the body
    lump(verdigris, ...P(0.92, 0, 0.78), 0.25, 0.25, 0.32, m) // the mane
    lump(verdigris, ...P(1.12, 0, 0.94), 0.14, 0.14, 0.15, detail ? 7 : 4)
    if (detail) { limb(verdigris, P(1.18, 0, 0.92), P(1.32, 0, 0.88), 0.09, 0.07, 5); for (const s of [-1, 1]) { limb(verdigris, P(1.0, s * 0.13, 0.7), P(1.12, s * 0.15, 0.08), 0.1, 0.07, 5); limb(verdigris, P(1.08, s * 0.15, 0.06), P(1.26, s * 0.15, 0.05), 0.07, 0.06, 5); limb(verdigris, P(0.5, s * 0.2, 0.45), P(0.62, s * 0.24, 0.04), 0.14, 0.08, 5) } }
    else limb(verdigris, P(1.0, 0, 0.7), P(1.12, 0, -0.01), 0.16, 0.12, 4)
  }
  lump(verdigris, 0, 0, G + Z.globe - 0.02, 0.6, 0.6, 0.62, detail ? 14 : 8)

  // ===== Concordia: facing the Koenigsbau (-y), the wreath held out, the palm at her side =====
  {
    const z = G + Z.feet - 0.12
    const P = (u: number, v: number, w: number): V3 => [v, -u, z + w]
    const l = (p: V3, q: V3, r: number, s: number, n = detail ? 7 : 4) => limb(verdigris, p, q, r, s, n)
    drape(verdigris, P, detail
      ? [[0, -0.2, 0, 0.5, 0.42, 0.22], [0.5, -0.16, 0, 0.5, 0.42, 0.2], [1.1, -0.04, 0, 0.46, 0.4, 0.16], [1.6, 0.06, 0, 0.4, 0.38, 0.12], [1.85, 0.09, 0, 0.38, 0.38, 0.14], [2.15, 0.08, 0, 0.3, 0.3, 0.06], [2.6, 0.04, 0, 0.31, 0.36, 0.03], [2.92, 0.02, 0, 0.22, 0.38, 0], [3.05, 0.04, 0, 0.12, 0.14, 0], [3.18, 0.08, 0, 0.1, 0.1, 0]]
      : [[0, -0.2, 0, 0.48, 0.4, 0], [1.5, 0.02, 0, 0.42, 0.38, 0], [2.15, 0.08, 0, 0.29, 0.3, 0], [2.85, 0.03, 0, 0.24, 0.38, 0], [3.1, 0.06, 0, 0.1, 0.1, 0]], nb)
    lump(verdigris, ...P(0.12, 0, 3.4), 0.19, 0.22, 0.25, detail ? 9 : 5)
    if (detail) { lump(verdigris, ...P(-0.14, 0, 3.52), 0.11, 0.11, 0.12, 6); const F = face([0.16, -0.24], [-0.16, -0.24]); void F; poly(verdigris, [P(0.24, -0.14, 3.54), P(0.24, 0.14, 3.54), P(0.22, 0, 3.74)], [0, -1, 0]); poly(verdigris, [P(0.18, -0.14, 3.54), P(0.18, 0.14, 3.54), P(0.22, 0, 3.74)], [0, 1, 0]) }
    // her right arm (towards -x) stretched ahead with the wreath, the left lowered with the palm branch
    l(P(0.06, -0.34, 2.78), P(0.52, -0.42, 2.58), 0.14, 0.1); l(P(0.52, -0.42, 2.58), P(1.18, -0.4, 2.5), 0.1, 0.06)
    const wn = detail ? 10 : 6, wr = (i: number): V3 => { const t = (2 * Math.PI * i) / wn; return P(1.38 + 0.2 * Math.cos(t), -0.4 + 0.2 * Math.sin(t), 2.44 - 0.05 * Math.cos(t)) }
    for (let i = 0; i < wn; i++) l(wr(i), wr(i + 1), 0.05, 0.05, detail ? 5 : 3)
    l(P(0.04, 0.35, 2.76), P(0.1, 0.5, 2.15), 0.13, 0.1); l(P(0.1, 0.5, 2.15), P(0.42, 0.44, 1.62), 0.09, 0.06)
    l(P(0.62, 0.46, 1.2), P(0.3, 0.44, 1.85), 0.02, 0.05, 4); if (detail) l(P(0.3, 0.44, 1.85), P(-0.02, 0.6, 2.7), 0.09, 0.03, 4)
    // the wings, folded back and down to the hips
    const W: XY[] = [[0.1, 2.82], [0.3, 3.25], [0.5, 3.38], [0.68, 3.32], [0.96, 3.0], [1.12, 2.55], [1.42, 1.62], [1.34, 1.48], [1.14, 1.72], [0.78, 2.3], [0.42, 2.25]]
    for (const s of [-1, 1]) {
      const a = 0.62 // splay from straight back, radians
      const at = (b: number, w: number, d: number): V3 => P(-0.12 - b * Math.cos(a) + d * Math.sin(a), s * (0.12 + b * Math.sin(a) + d * Math.cos(a)), w)
      const oN: V3 = [s * Math.cos(a), -Math.sin(a), 0], iN: V3 = [-oN[0], -oN[1], 0]
      const pts = detail ? W : W.filter((_: XY, i: number) => i !== 1 && i !== 3 && i !== 7)
      const c: XY = [0.62, 2.62]
      pts.forEach((p, i) => {
        const q = pts[(i + 1) % pts.length]
        poly(verdigris, [at(p[0], p[1], 0.03), at(q[0], q[1], 0.03), at(c[0], c[1], 0.14)], oN); poly(verdigris, [at(p[0], p[1], -0.03), at(q[0], q[1], -0.03), at(c[0], c[1], -0.1)], iN)
        const e0 = at(p[0], p[1], 0), e1 = at(q[0], q[1], 0), k = at(c[0], c[1], 0)
        poly(verdigris, [at(p[0], p[1], -0.03), at(q[0], q[1], -0.03), at(q[0], q[1], 0.03), at(p[0], p[1], 0.03)], [(e0[0] + e1[0]) / 2 - k[0], (e0[1] + e1[1]) / 2 - k[1], (e0[2] + e1[2]) / 2 - k[2]])
      })
    }
  }
  return { granite, pale, verdigris, bronze, gold }
}

if (import.meta.main) {
  /** Lit from the square at night, the bronzes only faintly. */
  const lit = (f: number) => (_p: V3, n: V3) => (n[2] > 0.6 ? 0.2 : 1) * f
  for (const detail of [false, true]) {
    const m = buildColumn(detail)
    writeModel(`models/stuttgart-jubilaeumssaeule${detail ? '.detail' : ''}.glb`, 'stuttgart-jubilaeumssaeule', [
      { part: m.granite, material: { ...finish('jubilaeum-granite', 0xb4a99a), floodlight: lit(0.7) } }, { part: m.pale, material: { ...finish('jubilaeum-granite-cornice', 0xc6bcad), floodlight: lit(0.7) } },
      { part: m.verdigris, material: { ...finish('jubilaeum-verdigris', 0x4c7a74), floodlight: lit(0.4) } }, { part: m.bronze, material: finish('jubilaeum-dark-bronze', 0x495c55) },
      { part: m.gold, material: finish('jubilaeum-gilding', 0xc7a45c) },
    ])
  }
}
