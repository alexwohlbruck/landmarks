/**
 * Neues Tor, Neubrandenburg: a brick Gothic gate tower over the street with a
 * stepped gable to the town and one to the field. De.wikipedia has it as the
 * youngest of the town's four gates, built in the second half of the 15th
 * century, with eight figures on the town side:
 * https://de.wikipedia.org/wiki/Neues_Tor_(Neubrandenburg)
 *
 * Frame: +x the field side, +y north, placed with bearing 1.6. y = 0 is the
 * lowest map terrain under the footprint; the street lies G above it.
 *
 * Evidence
 *  - OpenStreetMap (ODbL): way 39810651 for position and direction, ways
 *    264897837 and 495248304 for where the town wall meets the gate.
 *  - (c) GeoBasis-DE/M-V: DOM1 surface model (ridge 19.9 m over the street,
 *    gable top about 22), DGM1 terrain, DOP orthophoto (body about 9.6 x 7 m,
 *    buttresses 1.5 m deep).
 *  - Photographs on Wikimedia Commons: Botaurus (2007, public domain; town
 *    side, straightened to an elevation from which every town-side width and
 *    height here was read), Jörg Fuhrmann (2023, CC BY-SA 4.0; field side,
 *    straightened the same way), Dguendel (CC BY 3.0; the figures close up,
 *    and the south side), Tilman2007 (2007, CC BY-SA 3.0; field side and its
 *    sloping corner walls), Sigurd Curman (1912; field side).
 *
 * The official surface model and orthophoto put the gate about 2 m east and
 * 1 m north of OSM's outline. It stands on OSM's outline, as the town wall
 * beside it does, so that gate, wall and street meet on the map. OSM's outline
 * (10.6 m wide) takes in the eaves: the body is 9.5 m, and a short length of
 * town wall on either side closes the rest.
 *
 * Estimated: depth of all relief, the thickness of the gables, the sloping
 * corner walls' depth, the place of the slit window and the tie on the south
 * side. The north side is shown plain: no photo shows it.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  type Face, type Mat, type Rows, type XY, archRows, at, band, beam, box, closedBox, course, discRib, discRows, faceAt, faceBox, finial, fp,
  holedWall, loft, ngon, nz, poly, prism, raised, rect, ribStrip, rim, segRows, sink, symRows, tunnel, writeModel,
} from './neubrandenburg-friedlaender-tor'

/** Street level over the lowest map terrain under the gate. */
const G = 0.15
/** Half width, town face, field face, buttress projection, gable thickness. */
const W = 4.75, X0 = -3.65, X1 = 3.35, B = 1.5, TG = 0.75
const RIDGE = 19.85, EAVE = 11.75, TIP = 11.25, OUT = 0.32
/** Where the figures stand. */
const FEET = 11.5

/** The gables' steps: inner and outer edge, shoulder, gablet apex, height and radius of the eye. */
const STEPS: [number, number, number, number, number, number][] = [
  [3.35, W, 15.0, 16.2, 15.05, 0.31], [1.82, 3.35, 17.33, 18.45, 17.4, 0.31], [0.62, 1.82, 19.65, 20.45, 19.55, 0.23], [-0.62, 0.62, 21.28, 22.1, 21.2, 0.22],
]

export function build(D: boolean): Mat[] {
  const brick = new Part(), white = new Part(), dark = new Part(), win = new Part(), deep = new Part(), stone = new Part()
  const seg = D ? 5 : 1

  /** The gate's own arch: full shoulders drawn in to a narrow point. */
  function shoulder(u: number, hw: number, z0: number, top: number, h = 1.5 * hw): Rows {
    const pts: XY[] = D ? [[1, 0], [0.93, 0.13], [0.66, 0.38], [0.55, 0.5], [0.42, 0.74], [0.22, 0.92], [0, 1]] : [[1, 0], [0.6, 0.45], [0, 1]]
    return [[u - hw, u + hw, z0], ...pts.map(([q, v]): [number, number, number] => [u - q * hw, u + q * hw, top - h + v * h])]
  }
  /** A moulded edge of constant width round the arched part of an opening. */
  function edge(f: Face, rows: Rows, w: number, d0: number, d1: number, from = 1) {
    if (!D) return
    for (const s of [0, 1] as const) {
      const q = rows.slice(from).map((r): XY => [r[s], r[2]]), m = (rows[0][0] + rows[0][1]) / 2, g = s ? 1 : -1
      const o = q.map(([u, z], i): XY => {
        if (i === q.length - 1) return [m, z + w * 1.3]
        const a = q[Math.max(0, i - 1)], b = q[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1])
        return [u + (g * (b[1] - a[1]) * w) / l, z - (g * (b[0] - a[0]) * w) / l]
      })
      ribStrip(brick, f, q, o, d0, d1)
    }
  }
  /** A pointed window in stepped orders; returns the hole to leave in the wall. */
  function lancet(f: Face, u: number, hw: number, z0: number, zs: number, outer: number[], k: number, d = 0): Rows {
    if (!D) {
      const r = archRows(u, hw, z0, zs, k, 2)
      sink(f, r, d, d - 0.14, brick, win)
      return r
    }
    const all = [...outer, 0].map((w) => archRows(u, hw + w, z0, zs, k, seg))
    all.forEach((r, i) => {
      const a = d - i * 0.11
      if (i < all.length - 1) {
        sink(f, r, a, a - 0.11, brick, null)
        holedWall(deep, f, r, [all[i + 1]], a - 0.11)
      } else sink(f, r, a, a - 0.16, brick, win)
    })
    faceBox(brick, f, u - hw - (outer[0] ?? 0) - 0.06, u + hw + (outer[0] ?? 0) + 0.06, z0 - 0.1, z0, d + 0.05, d)
    return all[0]
  }
  /** Three arches one in another, white above each inner arch; returns the hole. */
  function nest(f: Face, u: number, z0: number, hw: number[], top: number[], arm: number[]): Rows {
    if (!D) {
      const o = shoulder(u, hw[0], arm[0], top[0])
      const r: Rows = [[u - hw[2], u + hw[2], z0], [u - hw[2], u + hw[2], arm[0]], ...o]
      sink(f, r, 0, -0.12, brick, white)
      return r
    }
    const o = hw.map((h, i) => shoulder(u, h, z0, top[i]))
    for (let i = 0; i < 3; i++) {
      const a = -0.09 * i
      sink(f, o[i], a, a - 0.09, brick, i === 2 ? white : null)
      if (i === 2) continue
      holedWall(white, f, [[o[i][0][0], o[i][0][1], arm[i]], ...o[i].slice(1)], [o[i + 1]], a - 0.09)
      holedWall(brick, f, box(u - hw[i], u + hw[i], z0, arm[i]), [o[i + 1]], a - 0.09)
      edge(f, o[i + 1], 0.09, a - 0.09, a - 0.03)
    }
    edge(f, o[0], 0.1, 0, 0.035)
    prismSill(f, u, hw[0], z0)
    return o[0]
  }
  /** The weathered brick sill under a nest. */
  function prismSill(f: Face, u: number, h: number, z: number) {
    course(brick, f, u - h, u + h, z - 0.3, z - 0.24, z, 0.05)
  }

  /** The passage's arch, read from the straightened photo: round haunches, nearly straight to the point. */
  const arch = (hw: number, top: number): Rows => {
    const pts: XY[] = [[1, 0], [0.98, 0.16], [0.93, 0.33], [0.85, 0.5], [0.74, 0.65], [0.6, 0.75], [0.3, 0.885], [0, 1]]
    return [[-hw, hw, -G], ...pts.filter((_, i) => D || i % 2 === 0 || i === 7).map(([u, v]): [number, number, number] => [-u * hw, u * hw, 2.2 + v * (top - 2.2)])]
  }
  const passage = arch(1.9, 4.4)

  // ------------------------------------------------------------- the two gables

  const base = STEPS.map(([, , , , ez, er]) => ez - er - 0.08)
  const stepped = (z0: number): Rows => symRows(0, [[W, z0], [W, base[0]], [3.35, base[0]], [3.35, base[1]], [1.82, base[1]], [1.82, base[2]], [0.62, base[2]], [0.62, base[3]]])

  function gable(f: Face, back: Face, holes: Rows[]) {
    holedWall(brick, f, stepped(-G), holes)
    rim(brick, f, stepped(TIP - 0.3), -TG, 0)
    holedWall(brick, back, stepped(TIP - 0.3), [])
    STEPS.forEach(([a, b, sh, ap, ez, er], i) => {
      for (const s of i === 3 ? [1] : [-1, 1]) {
        const u0 = s > 0 ? a : -b, u1 = s > 0 ? b : -a, m = (u0 + u1) / 2
        const face: Rows = [[u0, u1, base[i]], [u0, u1, sh], [m, m, ap]], eye = discRows(m, ez, er, D ? 8 : 3)
        const flip = (r: Rows): Rows => r.map(([p, q, z]) => [-q, -p, z])
        holedWall(brick, f, face, [eye])
        holedWall(brick, back, flip(face), [flip(eye)])
        tunnel(brick, f, eye, 0, -TG)
        rim(brick, f, face, -TG, 0)
        const c = fp(f, m, ap, -TG / 2)
        finial(stone, c[0], c[1], c[2] - 0.05, 0.68, 0.13, D)
        if (!D) continue
        // the eye's swirl, an iron-dark wheel standing in the opening
        discRib(dark, f, m, ez, er * 0.28, 0.035, 6, -0.4, -0.3)
        for (let k = 0; k < 6; k++) {
          const t = (Math.PI * k) / 3, q = t + 0.6
          beam(dark, { ...f, o: fp(f, 0, 0, -0.36) }, [m + Math.cos(t) * er * 0.36, ez + Math.sin(t) * er * 0.36], [m + Math.cos(q) * er * 1.02, ez + Math.sin(q) * er * 1.02], 0.04, 0.05)
        }
        discRib(brick, f, m, ez, er + 0.01, 0.1, 12, 0, 0.03)
        // raked copings with three crockets on each slope
        for (const g of [-1, 1]) {
          const e: XY = [m + g * ((u1 - u0) / 2 + 0.03), sh - 0.03], t: XY = [m, ap - 0.03]
          beam(brick, f, e, t, 0.13, 0.08)
          for (const v of [0.08, 0.38, 0.68]) {
            const cu = e[0] + (t[0] - e[0]) * v, cz = e[1] + (t[1] - e[1]) * v
            closedBox(brick, f, cu - 0.06 + g * 0.05, cu + 0.06 + g * 0.05, cz - 0.02, cz + 0.14, 0.05, -0.16)
          }
        }
      }
    })
  }

  // ------------------------------------------------------------------ town side

  const T = faceAt(X0, 0, -1, 0, G), Tb = faceAt(X0 + TG, 0, 1, 0, G)
  {
    const holes: Rows[] = [passage]
    for (const s of [-1, 1]) {
      holes.push(nest(T, s * 3.28, 2.93, [0.61, 0.45, 0.29], [7.63, 6.7, 6.07], [5.9, 5.6]))
      const p = box(s * 1.79 - 0.36, s * 1.79 + 0.36, 5.25, 8.82)
      sink(T, p, 0, -0.12, brick, white)
      holes.push(p)
      holes.push(lancet(T, s * 1.82, 0.23, 8.95, 9.95, [0.22, 0.11], 0.8))
      // rose of twelve petals on a white ground
      const r = 0.74, zc = 9.5, u = s * 3.49, ro = discRows(u, zc, r, D ? 10 : 4)
      sink(T, ro, 0, -0.13, brick, white)
      holes.push(ro)
      const n = D ? 12 : 6
      for (let i = 0; i < n; i++) {
        const t = (2 * Math.PI * i) / n, P = (q: number, a: number): XY => [u + Math.cos(a) * q * r, zc + Math.sin(a) * q * r], S = { ...T, o: fp(T, 0, 0, -0.13) }
        if (D) {
          beam(brick, S, P(0.27, t), P(0.66, t), 0.05, 0.08)
          for (const g of [-1, 1]) beam(brick, S, P(0.66, t), P(1, t + (g * Math.PI) / n), 0.05, 0.08)
        } else beam(brick, S, P(0.2, t), P(0.98, t), 0.12, 0.07)
      }
      if (D) {
        discRib(brick, T, u, zc, r * 0.22, 0.05, 12, -0.13, -0.04)
        discRib(brick, T, u, zc, r + 0.02, 0.1, 20, 0, 0.05)
        discRib(brick, T, u, zc, r + 0.16, 0.06, 20, 0, 0.03)
      }
    }
    holes.push(lancet(T, 0, 0.28, 9.05, 10.0, [0.26, 0.13], 0.75))
    holes.push(lancet(T, 0, 0.31, 6.1, 7.12, [0.48, 0.32, 0.16], 0.78))
    // the openwork band under the figures
    if (D) {
      const fr = box(-4.32, 4.32, 11.04, 11.38), n = 27, w = 8.64 / n, S = { ...T, o: fp(T, 0, 0, -0.09) }
      sink(T, fr, 0, -0.09, brick, white)
      holes.push(fr)
      for (let i = 0; i < n; i++) {
        const a = -4.32 + i * w
        beam(brick, S, [a + 0.02, 11.06], [a + w - 0.02, 11.36], 0.07, 0.07)
        beam(brick, S, [a + 0.02, 11.36], [a + w - 0.02, 11.06], 0.07, 0.065)
      }
    }
    course(brick, T, -4.4, 4.4, 11.4, 11.46, FEET, 0.12)

    // eight praying women before eight niches, the middle bay with two windows
    const hem = [0.5, 0.25, 0.45, 0.47, 0.5, 0.3, 0.37, 0.53]
    ;[-3.87, -2.89, -1.93, -0.97, 0.97, 1.93, 2.89, 3.87].forEach((u, i) => {
      const a = Math.abs(u), r = shoulder(u, 0.33, FEET, a > 2.5 ? 13.9 : a > 1.5 ? 15.93 : 17.1)
      sink(T, r, 0, -0.14, brick, white)
      edge(T, r, 0.1, 0, 0.035)
      holes.push(r)
      woman(u, FEET + hem[i])
    })
    const mid = shoulder(0, 0.33, FEET + 0.45, 19.4)
    const lo = D ? archRows(0, 0.17, 12.15, 13.0, 0.8, seg) : box(-0.17, 0.17, 12.15, 13.2), up = D ? archRows(0, 0.18, 14.95, 15.8, 0.8, seg) : box(-0.18, 0.18, 14.95, 16.0)
    sink(T, mid, 0, -0.14, brick, null)
    holedWall(white, T, mid, [lo, up], -0.14)
    for (const q of [lo, up]) sink(T, q, -0.14, -0.28, brick, win)
    edge(T, mid, 0.1, 0, 0.035)
    if (D) {
      faceBox(brick, T, -0.25, 0.25, 14.86, 14.95, -0.05, -0.14)
      const ar = archRows(0, 0.18, 12.95, 13.0, 0.8, seg)
      edge(T, ar, 0.12, -0.14, -0.06)
    }
    holes.push(mid)
    gable(T, Tb, holes)
    if (D) edge(T, passage, 0.46, 0, 0.04)
    for (const s of [-1, 1]) faceBox(stone, T, s < 0 ? -W - 0.07 : 1.9, s < 0 ? -1.9 : W + 0.07, -G, 1.9, 0.07, 0, false)
  }

  /** One of the terracotta women, arms raised, in a long pleated dress. `z` is the hem. */
  function woman(u: number, z: number) {
    const n = D ? 10 : 4
    const oval = (a: number, b: number, h: number, d: number): V3[] => {
      const c = fp(T, u, h, d)
      return ngon(0, 0, 1, n).map(([p, q]): V3 => [c[0] + p * b, c[1] + q * a, c[2]])
    }
    const k = D ? 1 : 1.25
    loft(stone, [oval(0.29 * k, 0.16 * k, z, 0.05), oval(0.2 * k, 0.13 * k, 12.85, 0.05), oval(0.19 * k, 0.11 * k, 13.16, 0.05), oval(0, 0, 13.24, 0.05)])
    poly(stone, oval(0.29 * k, 0.16 * k, z, 0.05).reverse())
    const h = fp(T, u, 0, 0.06), head = (r: number, q: number): V3[] => at(ngon(h[0], h[1], r, D ? 7 : 4), G + q)
    loft(brick, [head(0.06, 13.18), head(D ? 0.11 : 0.13, 13.34), head(D ? 0.11 : 0.13, 13.5), head(0, 13.6)])
    if (!D) {
      for (const s of [-1, 1]) beam(brick, T, [u + s * 0.2, 13.05], [u + s * 0.46, 13.5], 0.12, 0.18)
      return
    }
    const b = fp(T, u, 0, 0.0)
    loft(dark, [at(ngon(b[0], b[1], 0.125, 7), G + 13.32), at(ngon(b[0], b[1], 0.13, 7), G + 13.52), at(ngon(b[0], b[1], 0, 7), G + 13.64)])
    for (const s of [-1, 1]) {
      faceBox(brick, T, u + s * 0.13 - 0.05, u + s * 0.13 + 0.05, FEET, z + 0.02, 0.08, -0.13)
      beam(brick, T, [u + s * 0.15, 13.13], [u + s * 0.37, 13.06], 0.1, 0.17)
      beam(brick, T, [u + s * 0.35, 13.03], [u + s * 0.45, 13.5], 0.09, 0.2)
      faceBox(brick, T, u + s * 0.46 - 0.05, u + s * 0.46 + 0.05, 13.48, 13.62, 0.22, 0)
    }
  }

  // ----------------------------------------------------------------- field side

  const F = faceAt(X1, 0, 1, 0, G), Fb = faceAt(X1 - TG, 0, -1, 0, G)
  {
    const holes: Rows[] = [passage]
    holes.push(lancet(F, 0, 0.32, 6.06, 7.2, [0.46, 0.31, 0.15], 0.78))
    const FOOT = 9.28
    // tall white niches, with windows let into some
    const bay = (u: number, hw: number, z0: number, top: number, ws: [number, number, number][]) => {
      const r = shoulder(u, hw, z0, top, 1.5 * Math.min(hw, 0.36))
      sink(F, r, 0, -0.14, brick, null)
      const hs = ws.map(([h, a, b]) => (D ? archRows(u, h, a, b, 0.8, seg) : archRows(u, h, a, b, 0.8, 1)))
      holedWall(white, F, r, hs, -0.14)
      for (const [i, h] of hs.entries()) {
        sink(F, h, -0.14, -0.3, brick, win)
        if (!D) continue
        const w = Math.min(0.1, hw - ws[i][0] - 0.005)
        if (z0 + 1 > ws[i][1] || ws[i][1] < 13) {
          edge(F, h, w, -0.14, -0.04)
          for (const s of [-1, 1]) faceBox(brick, F, s < 0 ? u - hw : u + ws[i][0], s < 0 ? u - ws[i][0] : u + hw, ws[i][1], ws[i][2], -0.04, -0.14)
        }
        faceBox(brick, F, u - hw, u + hw, ws[i][1] - 0.09, ws[i][1], 0.03, -0.14)
      }
      edge(F, r, 0.1, 0, 0.035)
      holes.push(r)
    }
    bay(0, 0.39, FOOT, 19.9, [[0.28, 9.38, 10.35], [0.25, 12.1, 13.1], [0.24, 15.8, 16.7]])
    for (const s of [-1, 1]) {
      bay(s * 1.26, 0.29, FOOT, 18.63, [[0.13, 12.1, 13.2]])
      bay(s * 2.56, 0.43, FOOT, 16.33, [[0.26, 9.45, 10.3]])
      bay(s * 3.87, 0.31, FOOT, 14.0, [])
    }
    gable(F, Fb, holes)
    if (D) edge(F, passage.map((r): [number, number, number] => [r[0], r[1], r[2]]), 0.46, 0, 0.04, 4)

    const BF = X1 + B
    for (const s of [-1, 1]) {
      // buttresses, each with a nest of three arches
      const c = s * 3.35, h = 1.25, f = faceAt(BF, c, 1, 0, G), TOP = 8.95
      const n = nest(f, 0, 2.6, [0.55, 0.42, 0.27], [6.4, 5.5, 4.5], [4.75, 4.25])
      holedWall(brick, f, box(-h, h, -G, TOP), [n])
      for (const g of [-1, 1]) band(brick, faceAt(X1 + B / 2, c + g * h, 0, g, G), box(-B / 2, B / 2, -G, TOP), 0)
      const y0 = c - h, y1 = c + h
      const rs = (a: number, z: number): V3[] => at(rect(X1 - 0.05, BF + a, y0 - a, y1 + a), z)
      loft(brick, [rs(0.1, G + TOP - 0.02), rs(0.1, G + TOP + 0.1), rs(-0.2, G + TOP + 0.28)])
      poly(brick, rs(0.1, G + TOP - 0.02).reverse())
      poly(brick, rs(-0.2, G + TOP + 0.28))
      if (D) {
        // stepped corbels and a row of headers under the cap
        const sides: [Face, number][] = [[f, h], [faceAt(X1 + B / 2, c - s * h, 0, -s, G), B / 2]]
        for (const [q, l] of sides) {
          const m = Math.round((2 * l) / 0.42), w = (2 * l) / m
          for (let i = 0; i < m; i++) {
            const a = -l + (i + 0.5) * w
            faceBox(brick, q, a - w * 0.3, a + w * 0.3, 8.5, 8.6, 0.06, 0)
            faceBox(brick, q, a - w * 0.12, a + w * 0.12, 8.4, 8.5, 0.06, 0)
          }
          faceBox(brick, q, -l, l, 8.6, 8.68, 0.06, 0)
          for (let i = 0; i < m * 2; i++) faceBox(brick, q, -l + (i + 0.2) * (w / 2), -l + (i + 0.8) * (w / 2), 8.8, 8.93, 0.08, 0)
        }
      }
      // the sloping corner wall beside it
      const wedge = [[W - 0.15, -G], [5.3, -G], [5.25, 4.7], [W - 0.15, 6.5]].map(([y, z]): XY => [s * y, z])
      const E = faceAt(X1, 0, 1, 0, G)
      raised(brick, E, wedge, -0.6, 1.2)
      poly(brick, wedge.map(([y, z]): V3 => [X1 - 0.6, y, G + z]), [-1, 0, 0])
      // fieldstone foot round both
      const yy = [s * 2.03, s * 5.37].sort((a, b) => a - b)
      prism(stone, rect(X1 - 0.67, BF + 0.07, yy[0], yy[1]), 0, G + 1.9)
      const q = [s * 1.9, s * 2.1].sort((a, b) => a - b)
      faceBox(stone, F, q[0], q[1], -G, 1.9, 0.07, 0, false)
    }
  }

  // ------------------------------------------------------- sides, roof, passage

  const mx = (X0 + X1) / 2, hx = (X1 - X0) / 2
  for (const s of [-1, 1]) {
    const f = faceAt(mx, s * W, 0, s, G), holes: Rows[] = []
    if (s < 0) {
      const u = 0.75, r = segRows(u, 0.24, 5.0, 5.55, 0.13, D ? 4 : 2)
      sink(f, r, 0, -0.18, brick, win)
      holes.push(r)
      if (D) faceBox(dark, f, u - 0.03, u + 0.03, 7.1, 9.4, 0.07, 0)
    }
    holedWall(brick, f, box(-hx, hx, -G, EAVE), holes)
    faceBox(stone, f, -hx - 0.07, hx + 0.07, -G, 1.9, 0.07, 0, false)
    // roof slope, its tile edge and the soffit
    const a = X0 + TG, b = X1 - TG, yo = s * (W + OUT), V = (x: number, y: number, z: number): V3 => [x, y, G + z]
    poly(deep, [V(a - 0.05, yo, TIP), V(b + 0.05, yo, TIP), V(b + 0.05, 0, RIDGE), V(a - 0.05, 0, RIDGE)], nz([0, s * 1.7, 1]))
    poly(deep, [V(a - 0.05, yo, TIP), V(b + 0.05, yo, TIP), V(b + 0.05, yo, TIP - 0.1), V(a - 0.05, yo, TIP - 0.1)], [0, s, 0])
    poly(brick, [V(a - 0.05, yo, TIP - 0.1), V(b + 0.05, yo, TIP - 0.1), V(b + 0.05, s * W, TIP - 0.1), V(a - 0.05, s * W, TIP - 0.1)], [0, 0, -1])
    for (const [x, g] of [[a - 0.05, -1], [b + 0.05, 1]] as [number, number][])
      poly(brick, [V(x, yo, TIP - 0.1), V(x, yo, TIP), V(x, s * W, TIP + OUT * 1.7), V(x, s * W, TIP - 0.1)], [g, 0, 0])
    if (D) {
      const m = 18, w = (b - a) / m
      for (let i = 0; i < m; i++) faceBox(brick, f, -hx + TG + (i + 0.2) * w, -hx + TG + (i + 0.75) * w, 10.98, TIP - 0.1, 0.14, 0)
      faceBox(brick, f, -hx + TG, hx - TG, 10.86, 10.96, 0.07, 0)
    }
    // a short length of the town wall, up to where the wall's own model begins
    // (the wall north of the gate is about 1.4 m lower than the one south of it)
    const wx = s > 0 ? -0.84 : -1.55, ys = [s * (W - 0.1), s * 5.2].sort((p, q) => p - q), h = 0.7, dz = s > 0 ? -1.4 : 0, V2 = (x: number, y: number, z: number): V3 => [x, y, G + z + dz]
    prism(stone, rect(wx - h, wx + h, ys[0], ys[1]), 0, G + 3.78 + dz)
    prism(brick, rect(wx - h, wx + h, ys[0], ys[1]), G + 3.78 + dz, G + 4.75 + dz, false)
    for (const g of [-1, 1]) {
      poly(brick, [V2(wx + g * h, ys[0], 4.75), V2(wx + g * h, ys[1], 4.75), V2(wx, ys[1], 5.07), V2(wx, ys[0], 5.07)], nz([g * 0.32, 0, h]))
      const y = g > 0 ? ys[1] : ys[0]
      poly(brick, [V2(wx - h, y, 4.75), V2(wx + h, y, 4.75), V2(wx, y, 5.07)], [0, g, 0])
    }
  }
  if (D) {
    // ridge tiles
    const a = X0 + TG, b = X1 - TG, V = (x: number, y: number, z: number): V3 => [x, y, G + z]
    for (const s of [-1, 1]) poly(deep, [V(a, s * 0.16, RIDGE - 0.14), V(b, s * 0.16, RIDGE - 0.14), V(b, 0, RIDGE + 0.1), V(a, 0, RIDGE + 0.1)], nz([0, s * 0.24, 0.16]))
  }
  // plastered reveals at both ends, a brick vault between them
  const L = X1 - X0, R = 0.55
  if (D) {
    tunnel(white, T, passage, 0, -R)
    tunnel(white, F, passage, 0, -R)
    const wide = arch(2.12, 4.62)
    tunnel(brick, T, wide, -R, -(L - R))
    holedWall(brick, faceAt(X0 + R, 0, 1, 0, G), wide, [passage])
    holedWall(brick, faceAt(X1 - R, 0, -1, 0, G), wide, [passage])
  } else tunnel(brick, T, passage, 0, -L) // from afar the white reveals would only draw a line round the arch

  return [
    { part: brick, material: finish('neubrandenburg-brick', 0xa96f5a) },
    { part: white, material: finish('neubrandenburg-plaster', 0xeee6d8) },
    { part: dark, material: finish('neubrandenburg-timber', 0x5d4c44) },
    { part: win, material: PALETTE.window },
    { part: deep, material: finish('neubrandenburg-brick-recess', 0x8f5b4a) },
    { part: stone, material: finish('neubrandenburg-fieldstone', 0xa79d90) },
  ]
}

if (import.meta.main) {
  await writeModel('Neues Tor, Neubrandenburg', 'neubrandenburg-neues-tor.glb', build(false), 8000, 250_000, 'generators/neubrandenburg-neues-tor.ts')
  await writeModel('Neues Tor, Neubrandenburg', 'neubrandenburg-neues-tor.detail.glb', build(true), 40_000, 1_500_000, 'generators/neubrandenburg-neues-tor.ts')
}
