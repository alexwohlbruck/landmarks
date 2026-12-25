/**
 * Der Elefant (Antikolonialdenkmal), Nelson-Mandela-Park, Bremen: a brick
 * elephant on a twelve-sided plinth over a crypt. Built in 1931 to a design by
 * the sculptor Fritz Behn (1878-1970) with the architect Otto Blendermann,
 * unveiled in 1932 as a colonial monument, an anti-colonial one since 1989/90.
 *
 * Rights: Behn died on 26 January 1970, so the sculpture is protected until
 * the end of 2040. It stands permanently in a public park; the model is shaped
 * from photos taken there (freedom of panorama, § 59 UrhG) and is a
 * simplified rendering. CC0 covers our modelling only, not Behn's work.
 *
 * Frame: x right, y forward, z up, metres, turned by the placement's bearing
 * of 30 degrees; the head looks to -y (south-west). z 0 is the lowest map
 * terrain under the plan. Inside, the file counts s along the animal (+ to
 * the head), u across it and h over the underside of the plinth's coping.
 *
 * Sources
 *  - OSM way/162564205, 373824829, 373824830, 373824833 and the crypt stair
 *    1020030862. (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model (plinth only) and DOP20 orthophoto 2023,
 *    Landesamt GeoInformation Bremen, CC BY 4.0.
 *  - Photos on Wikimedia Commons: Antikolonialdenkmal Bremen -msu-2022-9798-
 *    .jpg and Antikolonialdenkmal Bremen-2024-msu-8072-/-8400-.jpg (Matthias
 *    Süßen, CC BY-SA 4.0): flank, night lighting, head; Antikolonialdenkmal
 *    .jpg (Anastasiya Lvova, CC BY-SA 4.0, July 2026, the newest);
 *    Antikolonialdenkmal 2013-09 (1).jpg (Godewind, CC BY-SA 3.0); Namibia
 *    memorial hg.jpg (Hannes Grobe, CC BY-SA 2.5); Antikolonialdenkmal-2009
 *    .jpg (Jürgen Howaldt, CC BY-SA 3.0 de).
 *  - Published: plinth 15 x 11.2 x 1.5 m, about 10 m high with both plinths,
 *    dark red Oldenburg clinker (German Wikipedia, "Antikolonialdenkmal").
 *
 * Measured: side view, relief and widths, on a camera solved over four photos
 * with the plinth as the scale. That puts the crown at 10.6 m over the lawn
 * (+-0.4 m); the published 10 m is taken as a round figure.
 * Estimated: how far the relief stands out, the far flank (mirrored), the
 * crypt door behind its hedge. No photo shows the north-east end of the
 * plinth: left plain. Invented: the exact places of the single standing-out
 * bricks, fewer than in life. Left out: the stair pit below the lawn, the plaques.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, makeKit, orient, poly, rect, triangulate, type Open } from './bremen-baumwollboerse'
import { dropHidden } from './bremen-hidden'

type XY = [number, number]

// ===== Frame ================================================================
// s: along the axis, positive to the head (south-west); u: across, positive to
// the north-west; h: above the underside of the big plinth's coping, which is
// ZC over the model's base. Every figure below was read from the photos in
// that frame, on a camera solution over four of them (see the header).
const ZC = 1.5
const P = (s: number, u: number, h: number): V3 => [-u, -s, h + ZC]

const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
/** Piecewise linear table. */
function tab(t: XY[], x: number): number {
  if (x <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return t[i - 1][1] + ((t[i][1] - t[i - 1][1]) * (x - t[i - 1][0])) / (t[i][0] - t[i - 1][0])
  return t[t.length - 1][1]
}
const inside = (p: XY, r: XY[]) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > p[1] !== r[j][1] > p[1] && p[0] < ((r[j][0] - r[i][0]) * (p[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c }
/** Distance to an open line. */
const toLine = (p: XY, l: XY[]) => Math.min(...l.slice(1).map((b: XY, i: number) => { const a = l[i], d: XY = [b[0] - a[0], b[1] - a[1]], t = Math.min(1, Math.max(0, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return Math.hypot(p[0] - a[0] - d[0] * t, p[1] - a[1] - d[1] * t) }))
/** A smooth curve through the points. */
function curve(p: XY[], n: number): XY[] {
  const at = (i: number) => p[Math.min(p.length - 1, Math.max(0, i))], out: XY[] = []
  for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    out.push([0, 1].map((q: number) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)) as XY)
  }
  return [...out, p[p.length - 1]]
}

// ===== The elephant's side view =============================================
const BASE = 1.35
/** Tail, rump and back, from the foot up to the crown. */
const BACK: XY[] = [[-3.3, BASE], [-3.13, 3.1], [-3.05, 4.8], [-3.0, 5.95], [-2.84, 6.58], [-2.51, 7.21], [-2.05, 7.82], [-1.62, 8.08], [-1.13, 8.25], [-0.41, 8.4], [0.28, 8.47], [0.6, 8.62], [1.11, 9.14], [1.43, 9.25]]
/** Brow, trunk and the block under it, from the crown down. */
const FRONT: XY[] = [[2.77, 9.24], [3.72, 9.12], [4.04, 8.88], [4.27, 8.47], [4.45, 7.9], [4.53, 6.9], [4.53, 5.1], [4.5, 4.5], [4.0, 3.95], [3.98, 2.2], [4.15, 1.85], [4.28, BASE]]
const EAR: XY[] = [[0.56, 8.3], [0.17, 7.5], [0.62, 6.79], [1.39, 6.05], [2.0, 5.58], [2.38, 5.27], [2.84, 4.88], [3.04, 4.45], [3.17, 4.72], [3.25, 5.1], [3.27, 5.69], [3.12, 6.07], [2.95, 6.75], [2.66, 7.44], [2.1, 7.95], [1.36, 8.2]]
/** The front lobe of the ear, forward of the long fold. */
const LOBE: XY[] = [[1.45, 8.12], [1.94, 7.71], [2.33, 7.21], [2.55, 6.6], [2.7, 6.14], [2.84, 5.65], [3.0, 5.3], [3.3, 5.3], [3.3, 5.69], [3.12, 6.07], [2.95, 6.75], [2.69, 7.44], [2.2, 7.95]]
const BELLY: XY[] = [[-2.02, 1.3], [-1.96, 2.7], [-1.87, 3.3], [-1.56, 3.95], [-1.1, 4.42], [-0.45, 4.75], [0.18, 4.95], [0.95, 5.1]]
const LEG_REAR: XY[] = [[1.3, 1.1], [4.0, 1.08], [5.08, 0.93], [5.9, 0.77], [6.6, 0.66]]
const LEG_FRONT: XY[] = [[1.3, 2.28], [2.9, 2.2], [4.0, 2.33], [5.2, 2.4], [6.6, 2.4]]
/** The skin fold in front of the hip. */
const FOLD: XY[] = [[4.9, -0.1], [5.4, -0.2], [5.75, -1.02], [6.05, -1.22], [6.36, -1.38], [6.8, -1.07], [7.35, -1.15], [7.8, -1.35], [8.3, -1.4]]

const bellyH = (s: number) => tab(BELLY, s)
const hindS = (h: number) => tab(BELLY.slice(0, 4).map(([s, z]: XY): XY => [z, s]), h)
const backS = (h: number) => tab(BACK.map(([s, z]: XY): XY => [z, s]), h)
const frontS = (h: number) => tab([...FRONT].reverse().map(([s, z]: XY): XY => [z, s]), h)
const topH = (s: number) => (s < 1.43 ? tab(BACK, s) : s < 2.77 ? 9.25 : tab(FRONT.slice(0, 5), s))
/** Half-width of the flat front of the brow and trunk. */
const browW = (h: number) => tab([[1.35, 0.46], [2.2, 0.32], [3.9, 0.36], [4.6, 0.44], [5.6, 0.52], [7, 0.56], [8, 0.55], [9.25, 0.5]], h)

/** The rounded body: half-width at a point of the side view. */
function bodyW(s: number, h: number): number {
  const df = Math.max(0, frontS(h) - s), v = 0.76 + 0.24 * ss(4.2, 6.9, h)
  const wf = browW(h), side = tab([[0, 0], [0.5, 0.3], [1.0, 0.52], [1.7, 0.74], [2.6, 0.98], [3.6, 1.08]], df)
  let w = Math.min(1.58, wf + side * (df < 2.4 ? v : v + (1 - v) * ss(2.4, 3.4, df)))
  const dt = Math.max(0, topH(s) - h), head = ss(0.3, 1.5, s)
  const round = (d: number, r: number, e: number) => e + (1 - e) * Math.sqrt(1 - (1 - Math.min(1, d / r)) ** 2)
  w *= (1 - head) * round(dt, 1.7, 0.2) + head * (0.7 + 0.3 * Math.min(1, dt / 1.7))
  w *= round(Math.max(0, s - backS(Math.min(h, 7))) , 1.5, 0.3)
  return w * (1 + 0.05 * (1 - ss(1.4, 3.4, h)))
}
/** Brick panel that closes the space between the legs and behind the trunk. */
function infillW(s: number, h: number): number {
  if (s < 1.5) return Math.min(1.2, bodyW(s, h) - 0.12)
  const chest = tab([[2.2, 1.12], [2.9, 0.8], [3.65, 0.25], [4.0, 0.25]], s)
  return h < 2.2 ? Math.max(chest, s > 3.4 ? browW(h) * (1 - ss(1.95, 2.2, h)) : 0) : chest + (bodyW(s, h) - chest) * ss(4.25, 5.2, h)
}
function legW(s: number, h: number): number {
  const a = tab(LEG_REAR, h), b = tab(LEG_FRONT, h), t = Math.min(1, Math.abs((2 * (s - a)) / (b - a) - 1))
  const w = 1.36 + 0.34 * Math.sqrt(1 - 0.92 * t * t) + 0.1 * (1 - ss(1.3, 2.6, h))
  return w + (bodyW(s, h) + 0.08 - w) * ss(4.0, 5.5, h)
}
/** Layer at a point (highest wins) and its height. */
let fine = true // the low model lays the ear on as one plate and leaves out the folds
function layerAt(s: number, h: number): number {
  if (fine && inside([s, h], LOBE)) return 5
  if (fine && inside([s, h], EAR)) return 4
  if (h < 6.6 && s > tab(LEG_REAR, h) && s < tab(LEG_FRONT, h)) return 3
  if (fine && h > 4.9 && s < tab(FOLD, h)) return h > bellyH(s) ? 2 : 0
  if (s < 1.0 ? h > bellyH(s) || (h < 4 && s < hindS(h)) : h > 6.6) return 1
  return 0
}
function layerW(l: number, s: number, h: number): number {
  if (l === 0) return h > 5.25 ? bodyW(s, h) : infillW(s, h)
  if (l === 3) return legW(s, h)
  const w = bodyW(s, h)
  if (l === 1) return w
  if (l === 2) return w + 0.13 * ss(4.9, 5.7, h) * (0.35 + 0.65 * ss(0, 0.2, tab(FOLD, h) - s))
  const ear = w + (0.27 - 0.08 * ss(7.3, 8.3, h)) * (0.3 + 0.7 * ss(0, 0.2, toLine([s, h], EAR.slice(0, 9))))
  return l === 4 ? ear : ear + (0.15 - 0.05 * ss(7.3, 8.2, h)) * (0.3 + 0.7 * ss(0, 0.16, toLine([s, h], LOBE.slice(0, 6))))
}
/** Panels between the limbs, and the corbelled undersides of the ear and folds. */
const inShade = (l: number, [s, h]: XY) => (l === 0 ? h < 5.25 && (h < 2.2 ? s < 3.5 : s < 3.75 - 0.5 * ss(4.4, 5.2, h)) : l === 4 ? toLine([s, h], EAR.slice(0, 9)) < 0.11 : l === 5 ? toLine([s, h], LOBE.slice(0, 6)) < 0.1 : l === 2 ? h > 5.3 && tab(FOLD, h) - s < 0.1 : false)
const surfW = (s: number, h: number) => layerW(layerAt(s, h), s, h)

// ===== The build ============================================================
function build(detail: boolean) {
  fine = detail
  const body = new Part(), brick = body, shade = new Part(), band = new Part(), cap = new Part(), dark = new Part(), door = new Part()
  const K = makeKit(detail, band, dark, door), { fbox, reveal, flat } = K

  // ----- the body: both flanks as one relief on a grid of brick courses ------
  const DS = detail ? 0.105 : 0.3, DH = detail ? 0.14 : 0.28
  const outline: XY[] = orient([...(detail ? BACK : BACK.filter((_: XY, i: number) => ![2, 4, 8, 11].includes(i))), ...(detail ? FRONT : FRONT.filter((_: XY, i: number) => ![2].includes(i)))], true)
  const S0 = -3.36, H0 = BASE, nS = Math.ceil((4.6 - S0) / DS), nH = Math.ceil((9.3 - H0) / DH)
  const key = (v: number) => Math.round(v * 1e5) / 1e5
  const pt = (s: number, h: number): XY => [key(s), key(h)]
  function clip(poly0: XY[], ax: 0 | 1, v: number, keepLess: boolean): XY[] {
    const out: XY[] = [], ok = (p: XY) => (keepLess ? p[ax] <= v + 1e-9 : p[ax] >= v - 1e-9)
    poly0.forEach((a: XY, i: number) => {
      const b = poly0[(i + 1) % poly0.length]
      if (ok(a)) out.push(a)
      if (ok(a) !== ok(b)) { const t = (v - a[ax]) / (b[ax] - a[ax]), o = 1 - ax; const q: XY = [0, 0]; q[ax] = v; q[o] = a[o] + (b[o] - a[o]) * t; out.push(pt(q[0], q[1])) }
    })
    return out.filter((a: XY, i: number) => { const b = out[(i + 1) % out.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-4 })
  }
  type Cell = { l: number; p: XY[] }
  const cells: (Cell | null)[][] = []
  const normal = (l: number, s: number, h: number, g: number): V3 => {
    const e = 0.06, a = (layerW(l, s + e, h) - layerW(l, s - e, h)) / (2 * e), b = (layerW(l, s, h + e) - layerW(l, s, h - e)) / (2 * e)
    const n: V3 = [-g, a, -b], L = Math.hypot(...n); return [n[0] / L, n[1] / L, n[2] / L]
  }
  const rows: XY[][] = []
  for (let j = 0; j < nH; j++) { let r = clip(outline, 1, key(H0 + j * DH), false); r = clip(r, 1, key(H0 + (j + 1) * DH), true); rows.push(r) }
  for (let j = 0; j < nH; j++) {
    cells.push([])
    for (let i = 0; i < nS; i++) {
      const s0 = key(S0 + i * DS), s1 = key(S0 + (i + 1) * DS)
      let p = rows[j].length < 3 ? [] : clip(rows[j], 0, s0, false); if (p.length > 2) p = clip(p, 0, s1, true)
      if (p.length < 3) { cells[j].push(null); continue }
      const c: XY = [p.reduce((t: number, q: XY) => t + q[0], 0) / p.length, p.reduce((t: number, q: XY) => t + q[1], 0) / p.length], l = layerAt(c[0], c[1])
      cells[j].push({ l, p })
    }
  }
  // Four cells of one layer are laid as one; a midpoint stays on every side whose neighbour needs it, so nothing gapes.
  const mid = (c: Cell): XY => [c.p.reduce((t: number, q: XY) => t + q[0], 0) / c.p.length, c.p.reduce((t: number, q: XY) => t + q[1], 0) / c.p.length]
  const area = (p: XY[]) => p.reduce((t: number, a: XY, i: number) => { const b = p[(i + 1) % p.length]; return t + (a[0] * b[1] - b[0] * a[1]) / 2 }, 0)
  const block = (i: number, j: number): Cell | null => {
    if (!detail || i < 0 || j < 0) return null
    const four = [cells[j]?.[i], cells[j]?.[i + 1], cells[j + 1]?.[i], cells[j + 1]?.[i + 1]]
    if (four.some((c: Cell | null | undefined) => !c || Math.abs(area(c.p)) < DS * DH * 0.999 || c.l !== four[0]!.l || inShade(c.l, mid(c)) !== inShade(four[0]!.l, mid(four[0]!)))) return null
    return { l: four[0]!.l, p: rect(S0 + i * DS, S0 + (i + 2) * DS, H0 + j * DH, H0 + (j + 2) * DH).map(([s, h]: XY) => pt(s, h)) }
  }
  const lay = (l: number, c: XY, tris: XY[][]) => {
    for (const g of [1, -1]) for (const t of tris) {
      const u: number[] = [0, 0], n = t.map(([s, h]: XY) => normal(l, s, h, g)), v = t.map(([s, h]: XY) => P(s, g * layerW(l, s, h), h))
      ;(inShade(l, c) ? shade : body).tri(v[0], v[1], v[2], u, u, u, n)
    }
  }
  for (let j = 0; j < nH; j += 2) for (let i = 0; i < nS; i += 2) {
    const B = block(i, j)
    if (!B) { for (const c of [cells[j][i], cells[j][i + 1], cells[j + 1]?.[i], cells[j + 1]?.[i + 1]]) if (c) lay(c.l, mid(c), triangulate(c.p)); continue }
    const m = mid(B), ring: XY[] = []
    B.p.forEach((a: XY, k: number) => {
      const b = B.p[(k + 1) % 4], e: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = block(i + 2 * Math.sign(Math.round((e[0] - m[0]) * 1e3)), j + 2 * Math.sign(Math.round((e[1] - m[1]) * 1e3)))
      ring.push(a); if (n?.l !== B.l) ring.push(pt(e[0], e[1]))
    })
    lay(B.l, mid(cells[j][i]!), ring.length === 4 ? triangulate(ring) : ring.map((a: XY, k: number): XY[] => [m, a, ring[(k + 1) % ring.length]]))
  }
  /** The step between two layers along an edge, facing the lower one. */
  function cliff(a: XY, b: XY, lo: number, hi: number, to: XY) {
    const w = (l: number, p: XY) => layerW(l, p[0], p[1])
    const [d0, d1] = [w(hi, a) - w(lo, a), w(hi, b) - w(lo, b)]
    if (Math.abs(d0) < 1e-6 && Math.abs(d1) < 1e-6) return
    if (d0 < 1e-9 && d1 < 1e-9) { cliff(a, b, hi, lo, [-to[0], -to[1]]); return }
    if (d0 * d1 < -1e-12) { const t = d0 / (d0 - d1), m: XY = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; cliffTri(a, m, lo, hi, to); cliffTri(b, m, lo, hi, to); return }
    for (const g of [1, -1]) poly(shade, [P(a[0], g * w(lo, a), a[1]), P(b[0], g * w(lo, b), b[1]), P(b[0], g * w(hi, b), b[1]), P(a[0], g * w(hi, a), a[1])], [0, -to[0], to[1]])
  }
  function cliffTri(a: XY, m: XY, lo: number, hi: number, to: XY) {
    const w = (l: number, p: XY) => layerW(l, p[0], p[1]), k = w(hi, a) > w(lo, a) ? 1 : -1
    for (const g of [1, -1]) poly(shade, [P(a[0], g * w(lo, a), a[1]), P(m[0], g * w(lo, m), m[1]), P(a[0], g * w(hi, a), a[1])], [0, -to[0] * k, to[1] * k])
  }
  const shared = (a: Cell, b: Cell): XY[] => a.p.filter((q: XY) => b.p.some((r: XY) => Math.hypot(q[0] - r[0], q[1] - r[1]) < 1e-4))
  for (let j = 0; j < nH; j++) for (let i = 0; i < nS; i++) {
    const c = cells[j][i]; if (!c) continue
    for (const [n, dir] of [[i + 1 < nS ? cells[j][i + 1] : null, [1, 0]], [j + 1 < nH ? cells[j + 1][i] : null, [0, 1]]] as [Cell | null, XY][]) {
      if (!n || n.l === c.l) continue
      const e = shared(c, n); if (e.length < 2) continue
      cliff(e[0], e[1], n.l, c.l, dir) // faces towards n when c is the higher
    }
  }
  // the edge of the side view: brow, trunk front, crown, back and tail
  for (let j = 0; j < nH; j++) for (const c of cells[j]) if (c) c.p.forEach((a: XY, i: number) => {
    const b = c.p[(i + 1) % c.p.length]
    const on = (q: XY) => outline.some((r: XY, k: number) => { const t = outline[(k + 1) % outline.length], L = Math.hypot(t[0] - r[0], t[1] - r[1]); return Math.abs((t[0] - r[0]) * (q[1] - r[1]) - (t[1] - r[1]) * (q[0] - r[0])) / L < 2e-4 && q[0] > Math.min(r[0], t[0]) - 1e-4 && q[0] < Math.max(r[0], t[0]) + 1e-4 && q[1] > Math.min(r[1], t[1]) - 1e-4 && q[1] < Math.max(r[1], t[1]) + 1e-4 })
    const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    if (!on(a) || !on(b) || !on(m) || m[1] < BASE + 0.01) return
    const w = (q: XY) => layerW(c.l, q[0], q[1])
    poly(body, [P(a[0], w(a), a[1]), P(b[0], w(b), b[1]), P(b[0], -w(b), b[1]), P(a[0], -w(a), a[1])], [0, -(b[1] - a[1]), -(b[0] - a[0])])
  })

  // ----- bands of upright bricks, laid over the relief -----------------------
  /** A flat band along a curve of the side view, `out` proud of the relief. */
  function strip(part: Part, path: XY[], w: number | ((t: number) => number), out: number, under = (s: number, h: number) => surfW(s, h), deep = 0.3) {
    const wd = (t: number) => (typeof w === 'number' ? w : w(t))
    for (const g of [1, -1]) {
      const st = path.map((p: XY, i: number) => {
        const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], t = i / (path.length - 1)
        const l: XY = [p[0] + (n[0] * wd(t)) / 2, p[1] + (n[1] * wd(t)) / 2], r: XY = [p[0] - (n[0] * wd(t)) / 2, p[1] - (n[1] * wd(t)) / 2]
        const u = Math.max(under(p[0], p[1]), under(l[0], l[1]), under(r[0], r[1])) + out
        return { n, q: [P(l[0], g * (u - deep), l[1]), P(l[0], g * u, l[1]), P(r[0], g * u, r[1]), P(r[0], g * (u - deep), r[1])], t: [(b[0] - a[0]) / L, (b[1] - a[1]) / L] as XY }
      })
      for (let i = 0; i < st.length - 1; i++) {
        const a = st[i], b = st[i + 1]
        poly3(part, [a.q[1], a.q[2], b.q[2], b.q[1]], [-g, 0, 0])
        poly3(part, [a.q[0], a.q[1], b.q[1], b.q[0]], [0, -a.n[0], a.n[1]])
        poly3(part, [a.q[3], a.q[2], b.q[2], b.q[3]], [0, a.n[0], -a.n[1]])
      }
      poly(part, st[0].q, [0, st[0].t[0], -st[0].t[1]]); poly(part, st[st.length - 1].q, [0, -st[st.length - 1].t[0], st[st.length - 1].t[1]])
    }
  }
  /** A quad that need not be flat, as two triangles. */
  function poly3(part: Part, q: V3[], out: V3) { poly(part, [q[0], q[1], q[2]], out); poly(part, [q[0], q[2], q[3]], out) }
  /** A tube along points with radii, smooth, closed at both ends. */
  function tube(part: Part, pts: V3[], rad: number[], n: number) {
    const rings = pts.map((p: V3, i: number) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), w = d.map((x: number) => x / L)
      let e = [1, 0, 0]; const k = w[0]; e = [1 - k * w[0], -k * w[1], -k * w[2]]; const le = Math.hypot(...e); e = e.map((x: number) => x / le)
      const f = [w[1] * e[2] - w[2] * e[1], w[2] * e[0] - w[0] * e[2], w[0] * e[1] - w[1] * e[0]]
      return Array.from({ length: n }, (_: unknown, j: number) => { const t = (2 * Math.PI * j) / n, m = [0, 1, 2].map((x: number) => e[x] * Math.cos(t) + f[x] * Math.sin(t)) as V3; return { m, p: [0, 1, 2].map((x: number) => p[x] + m[x] * rad[i]) as V3 } })
    })
    const u: number[] = [0, 0]
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n; j++) { const [a, b, c, d] = [rings[i][j], rings[i][(j + 1) % n], rings[i + 1][(j + 1) % n], rings[i + 1][j]]; part.tri(a.p, b.p, c.p, u, u, u, [a.m, b.m, c.m]); part.tri(a.p, c.p, d.p, u, u, u, [a.m, c.m, d.m]) }
    const dir = (a: V3, b: V3): V3 => [b[0] - a[0], b[1] - a[1], b[2] - a[2]], z = rings.length - 1
    poly(part, rings[0].map((r: { p: V3 }) => r.p), dir(pts[1], pts[0])); poly(part, rings[z].map((r: { p: V3 }) => r.p), dir(pts[z - 1], pts[z]))
  }
  const N = detail ? 5 : 2
  // the belly line, from the foreleg round to the hind leg
  strip(band, curve([[0.98, 5.07], [0.2, 4.94], [-0.43, 4.73], [-1.05, 4.46], [-1.5, 4.03], [-1.81, 3.58], [-1.98, 3.05]], detail ? 4 : 1), 0.27, 0.09, (s: number, h: number) => bodyW(s, h), 0.5)
  // brow, lids and the dark of the eye
  strip(band, curve([[3.36, 7.98], [3.77, 7.86], [4.06, 7.58], [4.19, 7.2]], N), 0.2, 0.1)
  strip(band, curve([[3.17, 7.02], [3.28, 6.88], [3.52, 6.8], [3.76, 6.93], [3.85, 7.16]], N), (t: number) => 0.24 - 0.08 * t, 0.12)
  strip(band, curve([[3.4, 7.3], [3.52, 7.43], [3.7, 7.42], [3.82, 7.27]], detail ? 4 : 1), 0.18, 0.17)
  strip(dark, [[3.42, 7.2], [3.6, 7.26], [3.79, 7.2]], 0.17, 0.05)
  if (detail) for (const [s, h, w] of [[3.12, 6.5, 0.34], [3.2, 6.24, 0.34], [3.27, 5.98, 0.3], [3.33, 5.72, 0.26]] as [number, number, number][]) strip(body, [[s - 0.05, h], [s + w, h - 0.03]], 0.09, 0.05) // corbelled courses behind the jaw

  if (!detail) {
    // the ear as one raised plate with closed edges, and the fold across it
    const E = orient(EAR, true), w = (q: XY) => bodyW(q[0], q[1]) + 0.3, on = (q: XY) => E.some((a: XY, k: number) => { const b = E[(k + 1) % E.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / L; return t > -1e-3 && t < L + 1e-3 && Math.abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / L < 2e-4 })
    for (let h = 4.4; h < 8.4; h += 0.5) for (let x = 0; x < 3.4; x += 0.5) {
      let p = clip(clip(E, 1, key(h), false), 1, key(h + 0.5), true)
      if (p.length > 2) p = clip(p, 0, key(x), false)
      if (p.length > 2) p = clip(p, 0, key(x + 0.5), true)
      if (p.length < 3) continue
      for (const g of [1, -1]) for (const t of triangulate(p)) {
        const u: number[] = [0, 0], v = t.map((q: XY) => P(q[0], g * w(q), q[1])), n = t.map(([a, b]: XY) => normal(4, a, b, g))
        body.tri(v[0], v[1], v[2], u, u, u, n)
      }
      p.forEach((a: XY, i: number) => {
        const b = p[(i + 1) % p.length], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        if (!on(a) || !on(b) || !on(m)) return
        for (const g of [1, -1]) poly3(shade, [P(a[0], g * w(a), a[1]), P(b[0], g * w(b), b[1]), P(b[0], g * (w(b) - 0.55), b[1]), P(a[0], g * (w(a) - 0.55), a[1])], [0, -(b[1] - a[1]), -(b[0] - a[0])])
      })
    }
    for (const l of [EAR.slice(0, 9), LOBE.slice(0, 6)]) strip(shade, l, 0.15, 0.36, bodyW, 0.5)
  }

  // ----- tusks, their collars and roots -------------------------------------
  for (const g of [1, -1]) {
    const t = curve([[3.72, 5.62], [3.74, 5.05], [3.92, 4.62], [4.2, 4.24], [4.64, 3.9]], detail ? 4 : 1), U: XY[] = [[3.7, 0.84], [3.92, 0.84], [4.2, 0.72], [4.64, 0.46]]
    tube(band, t.map(([s, h]: XY) => P(s, g * tab(U, s), h)), t.map((_: XY, i: number) => 0.3 - 0.12 * (i / (t.length - 1))), detail ? 10 : 6)
    if (detail) tube(band, [P(4.6, g * 0.48, 3.93), P(4.74, g * 0.4, 3.83)], [0.2, 0.11], 10) // the blunt cap
    tube(band, [P(3.72, g * 0.84, 5.72), P(3.72, g * 0.84, 5.5)], [0.37, 0.37], detail ? 12 : 6)
    tube(body, [P(3.6, g * 0.72, 6.75), P(3.68, g * 0.8, 6.3), P(3.72, g * 0.84, 5.6)], [0.22, 0.31, 0.32], detail ? 10 : 6)
  }

  // ----- the trunk: a slab right through the block, curled back at the foot --
  {
    const inn = curve([[3.66, 2.85], [3.6, 2.5], [3.45, 2.3], [3.28, 2.26], [3.1, 2.36], [3.0, 2.56]], detail ? 3 : 1)
    const outr = curve([[2.7, 2.6], [2.84, 2.2], [3.14, 1.95], [3.48, 1.87], [3.8, 2.0], [4.16, 2.41], [4.38, 2.93], [4.5, 3.6], [4.53, 4.3]], detail ? 3 : 1)
    const ring: XY[] = orient([[3.66, 4.7], ...inn, ...outr, [4.45, 4.7]], true), W = 0.41
    for (const g of [1, -1]) for (const t of triangulate(ring)) poly(body, t.map(([s, h]: XY) => P(s, g * W, h)), [-g, 0, 0])
    ring.forEach((a: XY, i: number) => { const b = ring[(i + 1) % ring.length]; if (a[1] === 4.7 && b[1] === 4.7) return; poly(body, [P(a[0], W, a[1]), P(b[0], W, b[1]), P(b[0], -W, b[1]), P(a[0], -W, a[1])], [0, -(b[1] - a[1]), -(b[0] - a[0])]) })
  }

  // the curl itself lies on the brickwork behind it, laid in upright bricks
  strip(band, curve([[4.02, 4.6], [4.08, 3.6], [4.02, 2.95], [3.84, 2.42], [3.53, 2.09], [3.24, 2.08], [2.98, 2.3], [2.85, 2.62]], detail ? 4 : 1), (t: number) => 0.62 - 0.22 * ss(0.3, 0.6, t), 0.1, (s: number, h: number) => (s > 3.75 ? 0.4 : Math.max(0.4, infillW(Math.min(s, 3.7), Math.max(h, 2.25)))), 0.45)

  // ----- the twelve-sided plinth and its sloping brick top -------------------
  const dec = (g: number): XY[] => { const q: XY[] = [[4.65, 1.1], [3.1, 2.6], [1.07, 3.2]], k = q.map(([s, u]: XY): XY => [s + (g * s) / 3.6, u + (g * u) / 3]); return [...k, ...k.map(([s, u]: XY): XY => [-s, u]).reverse(), ...k.map(([s, u]: XY): XY => [-s, -u]), ...k.map(([s, u]: XY): XY => [s, -u]).reverse()] }
  const D0 = 0.18, D1 = 1.25, D2 = 1.41, ring12 = dec(0), out12 = dec(0.12)
  const xy = ([s, u]: XY): XY => [-u, -s]
  /** A face of a plinth, seen from outside. */
  const side = (a: XY, b: XY) => { const A = xy(a), B = xy(b), F = face(A, B); return (F.o[0] * (A[0] + B[0]) + F.o[1] * (A[1] + B[1])) > 0 ? F : face(B, A) }
  const lattice = (F: ReturnType<typeof face>, s: number, h0: number, nx: number, ny: number, bw: number, bh: number): Open => {
    if (detail) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if ((i + j) % 2) fbox(brick, F, s - (nx * bw) / 2 + i * bw, s - (nx * bw) / 2 + (i + 1) * bw, h0 + j * bh, h0 + (j + 1) * bh, -0.2, -0.02, 'k')
    return { s, w: nx * bw, h0, h1: h0 + ny * bh, fr: 0, dep: 0.2 }
  }
  /** A wall with openings; low: dark panels. */
  function wall(F: ReturnType<typeof face>, h0: number, h1: number, opens: Open[]) {
    const hole = (o: Open) => rect(o.s - o.w / 2, o.s + o.w / 2, o.h0, o.h1)
    for (const t of triangulate(rect(0, F.L, h0, h1), detail ? opens.map(hole) : [])) poly(brick, t.map(([s, h]: XY) => F.P(s, h)), F.N)
    for (const o of opens) { if (detail) { reveal(brick, F, hole(o), -(o.dep ?? 0.2), 0); flat(dark, F, hole(o), -(o.dep ?? 0.2)) } else flat(dark, F, hole(o), 0.06) }
  }
  /** Single bricks left standing out of the face, in slanting rows. */
  const studs = (F: ReturnType<typeof face>, h0: number, h1: number, keep: Open[], st = 0.95, off = 0) => {
    if (!detail) return
    for (let r = 0, h = h0 + 0.14; h < h1 - 0.12; r++, h += 0.26) for (let s = 0.35 + ((r * 0.37 + off) % 1) * st; s < F.L - 0.25; s += st) if (!keep.some((o: Open) => Math.abs(o.s - s) < o.w / 2 + 0.2 && h > o.h0 - 0.12 && h < o.h1 + 0.12)) fbox(brick, F, s - 0.09, s + 0.09, h - 0.035, h + 0.035, 0, 0.07)
  }
  ring12.forEach((a: XY, i: number) => {
    const b = ring12[(i + 1) % 12], F = side(a, b), flank = Math.abs(a[1]) > 2.5 && Math.abs(b[1]) > 2.5
    const o = flank ? [lattice(F, F.L / 2, ZC + 0.4, detail ? 4 : 3, detail ? 5 : 3, detail ? 0.1 : 0.13, detail ? 0.085 : 0.14)] : []
    wall(F, ZC + D0 - 0.05, ZC + D1, o); studs(F, ZC + D0, ZC + D1, o, 1.15, i * 0.31)
  })
  const lv = (r: XY[], h: number) => r.map(([s, u]: XY) => P(s, u, h))
  const skirt = (part: Part, r0: XY[], h0: number, r1: XY[], h1: number, up: number) => r0.forEach((a: XY, i: number) => {
    const j = (i + 1) % r0.length, b = r0[j], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = [P(...a, h0), P(...b, h0), P(...r1[j], h1), P(...r1[i], h1)]
    poly3(part, q, [-m[1] * (up ? 0.01 : 1), -m[0] * (up ? 0.01 : 1), up])
  })
  skirt(cap, dec(0), D1, out12, D1, -1); skirt(cap, out12, D1, out12, D2, 0)
  // the paving climbs to the foot of the elephant, highest beside the forelegs
  const foot = (g: number): XY[] => { const q: XY[] = [[4.2, 0.4], [2.5, 1.2], [1.6, 1.45], [-1.2, 1.2], [-2.6, 1.1], [-3.15, 0.45]].map(([s, u]: number[]): XY => [s, u * g]); return q }
  {
    const A = [...foot(1), ...foot(-1).reverse()], hA = A.map(([s]: XY) => (s > 1 && s < 3 ? 1.72 : 1.6)), n = A.length
    const O = [out12[0], out12[1], out12[2], out12[3], out12[4], out12[5], out12[6], out12[7], out12[8], out12[9], out12[10], out12[11]]
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; poly3(cap, [P(...O[i], D2), P(...O[j], D2), P(...A[j], hA[j]), P(...A[i], hA[i])], [0, 0, 1]) }
    // and runs on under the elephant, whose foot is narrower than this ring at the trunk
    for (let i = 0; i < 5; i++) poly3(cap, [P(...A[i], hA[i]), P(...A[i + 1], hA[i + 1]), P(...A[n - 2 - i], hA[n - 2 - i]), P(...A[n - 1 - i], hA[n - 1 - i])], [0, 0, 1])
  }

  // ----- the big plinth over the crypt ---------------------------------------
  const L = 7.5, B = 5.535, R: XY[] = [[L, B], [L, -B], [-L, -B], [-L, B]], RO: XY[] = R.map(([s, u]: XY): XY => [s + Math.sign(s) * 0.08, u + Math.sign(u) * 0.08])
  R.forEach((a: XY, i: number) => {
    const b = R[(i + 1) % 4], F = side(a, b), o: Open[] = []
    if (i === 1 || i === 3) for (const s of [2.1, F.L - 2.1]) o.push(lattice(F, s, 0.62, detail ? 5 : 3, detail ? 8 : 4, detail ? 0.13 : 0.22, detail ? 0.085 : 0.17))
    if (i === 0) {
      // the crypt's door: only its head stands over the lawn, the stair goes down in front
      const d: Open = { s: F.L / 2, w: 1.35, h0: 0, h1: ZC - 0.52, fr: 0, dep: 0.38 }
      for (const t of triangulate([[0, 0], [d.s - d.w / 2, 0], [d.s - d.w / 2, d.h1], [d.s + d.w / 2, d.h1], [d.s + d.w / 2, 0], [F.L, 0], [F.L, ZC], [0, ZC]])) poly(brick, t.map(([s, h]: XY) => F.P(s, h)), F.N)
      const x0 = d.s - d.w / 2, x1 = d.s + d.w / 2
      poly(brick, [F.P(x0, 0, -0.38), F.P(x0, 0), F.P(x0, d.h1), F.P(x0, d.h1, -0.38)], [F.t[0], F.t[1], 0]); poly(brick, [F.P(x1, 0, -0.38), F.P(x1, 0), F.P(x1, d.h1), F.P(x1, d.h1, -0.38)], [-F.t[0], -F.t[1], 0])
      poly(brick, [F.P(x0, d.h1, -0.38), F.P(x1, d.h1, -0.38), F.P(x1, d.h1), F.P(x0, d.h1)], [0, 0, -1])
      flat(door, F, rect(x0, x1, 0, d.h1), -0.38)
      if (detail) {
        flat(dark, F, rect(x0 + 0.2, x1 - 0.2, 0, d.h1 - 0.24), -0.34)
        for (let k = 0; k < 9; k++) fbox(door, F, x0 + 0.24 + k * 0.105, x0 + 0.28 + k * 0.105, 0, d.h1 - 0.2, -0.33, -0.27, 'kb')
        fbox(band, F, x0 - 0.08, x1 + 0.08, d.h1, d.h1 + 0.26, 0, 0.05) // the lintel of upright bricks
      }
      studs(F, 0.35, ZC, [{ ...d, w: 1.6, h1: ZC }], 1.35, 0.4)
      // the low walls beside the stair
      for (const [c, w] of [[x0 - 0.2, 0.4], [x1 + 0.2, 0.4]]) { fbox(brick, F, c - w / 2, c + w / 2, 0, 0.26, 0, 3.7, 'kb'); fbox(cap, F, c - w / 2 - 0.05, c + w / 2 + 0.05, 0.26, 0.36, 0, 3.75, 'k') }
      return
    }
    wall(F, 0, ZC, o); studs(F, 0.35, ZC, o, 1.35, i * 0.23)
  })
  skirt(cap, R, 0, RO, 0, -1); skirt(cap, RO, 0, RO, D0, 0)
  // its top, round the twelve-sided plinth
  for (const t of triangulate(orient(RO.map(xy), true), [orient(ring12.map(xy), true)])) poly(cap, t.map(([x, y]: XY): V3 => [x, y, ZC + D0]), [0, 0, 1])

  // Floodlit from the lawn after dark (photos of June 2024): strongest low on the flanks and the head.
  const lit = (p: V3, n: V3) => (p[2] < ZC + D2 ? 0 : (0.75 - 0.055 * (p[2] - 3)) * Math.max(0.15, 1 - Math.max(0, n[2]) * 1.4))
  const bytes = writeGlb('bremen-elefant', dropHidden(([
    { part: body, material: { ...finish('klinker', 0x9c7c70), floodlight: lit } },
    { part: shade, material: { ...finish('klinker-shade', 0x7f6259), floodlight: lit } },
    { part: band, material: { ...finish('klinker-band', 0xb59584), floodlight: lit } },
    { part: cap, material: finish('klinker-paving', 0x8d655c) },
    { part: dark, material: finish('opening', 0x4a4f57) },
    { part: door, material: { ...PALETTE.metal, color: 0x8a9298 } },
  ] as { part: Part; material: MaterialSpec }[]).filter((x: { part: Part }) => x.part.triangles > 0)), { source: 'generators/bremen-elefant.ts', license: 'CC0-1.0' })
  const out = join(import.meta.dir, '..', 'models', `bremen-elefant${detail ? '.detail' : ''}.glb`)
  writeFileSync(out, bytes)
  console.log(out, bytes.length, 'bytes')
}
if (import.meta.main) { build(false); build(true) }
