/**
 * Augustusbrücke, Dresden: the sandstone-faced arch bridge between
 * Schlossplatz and Neustädter Markt, built 1907-10 by Wilhelm Kreis and
 * Hermann Klette on the site of Pöppelmann's bridge, renewed 2017-22.
 *
 *   bun generators/dresden-augustusbruecke.ts
 *
 * Frame: x across (east, upstream, +), y along the bridge towards Neustadt,
 * z up, metres; anchor 13.73968, 51.05545, bearing 23.72. z = 0 is the
 * lowest map terrain under the bridge, the Elbe at 104.0 m above sea level.
 *
 * Measured
 * - Plan: OSM way/192544387 (long walls, the seven pairs of pier heads, the
 *   wide block over the Terrassenufer, the north wall), checked against the
 *   DOP20 orthophoto. Both sides are averaged; they differ by up to 0.5 m.
 * - Roadway heights on the axis: DOM1 (GeoSN), the ROAD table below, in
 *   metres above sea level. Ground: DGM1. Kerbs and rails: DOP20.
 * - Arch crowns: the clearances on OSM's seamark nodes in the two shipping
 *   spans (10.96 m and 9.97 m at gauge 1.96 m, gauge zero 102.7 m) put both
 *   crowns 2.1 m below the roadway. The other arches use the same depth.
 *
 * Published: nine arches with clear spans of 17.6 to 39.3 m, 390 m long with
 * the approaches, 18 m wide between the parapets. The pier thicknesses are
 * chosen so that the two widest spans come out at 39.2 and 39.3 m and the
 * Terrassenufer arch at 17.5 m.
 *
 * Estimated from photos: springing heights, thickness of the arch rings,
 * cornice and corbel sizes, rolls of the pier feet, height of the cutwater
 * hoods, lamp and mast positions between the piers. The scatter of dark and
 * pale blocks follows the photos in density, not stone by stone. The two
 * small arches at the Neustadt end are seen in no broadside photo.
 *
 * Roadway heights: OSM has no `ele` on the bridge's ways, so the map guesses
 * its deck. The model is built to the ROAD table; those are the values to
 * tag. The setts of the roadway are the map's; the model has a slab 0.32 m
 * under it, the kerbs and the pavements. The four tram rails lie on that slab,
 * so they show in the viewer and the map's roadway covers them.
 *
 * Left out: overhead wires, navigation signs and their booms, the temporary
 * heating pipes of 2026, the stairs behind the north wall and the retaining
 * walls beyond the bridge's outline.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, sub, cross, len, lerp, type V3, type MaterialSpec } from './mesh'
import { piecewise } from './bridge-kit'

const SEA = 104.0
const ROAD: [number, number][] = [
  [-180, 114.2], [-168, 114.6], [-152, 115.1], [-136, 115.6], [-120, 116.1], [-104, 116.55], [-92, 116.95], [-80, 117.27],
  [-68, 117.5], [-52, 117.75], [-36, 117.88], [-28, 117.88], [-12, 117.78], [4, 117.55], [20, 117.28], [36, 116.95], [52, 116.55],
  [68, 116.15], [84, 115.7], [100, 115.25], [116, 114.8], [132, 114.35], [148, 113.9], [160, 113.6], [172, 113.1],
]
const roadAbs = piecewise(ROAD)
const road = (y: number) => roadAbs(y) - SEA

const WALL = 9.1 // outer face of the long walls
const WIDE = 15.2 // and of the block over the Terrassenufer
const KERB = 5.7
const DEEP = -1 // bottom of the abutments, below the ground
const SOUTH = -170.4, BLOCK = -147.9, NORTH = 157.4, END = 159.6

/** Pier centre, half thickness at the arches, half length and reach of its head, top of its foot and the ground there. */
type Pier = { y: number; w: number; head: number; reach: number; foot: number; ground: number }
const PIERS: Pier[] = [
  { y: -120, w: 3.2, head: 3.85, reach: 13.3, foot: 2.1, ground: 0 },
  { y: -77.1, w: 3.5, head: 4.4, reach: 13.8, foot: 2.1, ground: 0 },
  { y: -30.6, w: 3.7, head: 5.7, reach: 16.1, foot: 2.1, ground: 0 },
  { y: 15.8, w: 3.5, head: 4.5, reach: 14.0, foot: 2.1, ground: 0.4 },
  { y: 58.6, w: 3.3, head: 4.3, reach: 13.6, foot: 2.6, ground: 1.2 },
  { y: 98, w: 3.0, head: 4.0, reach: 12.8, foot: 3.2, ground: 1.8 },
  { y: 132.4, w: 2.6, head: 3.2, reach: 12.4, foot: 4.8, ground: 3.6 },
]
type Arch = { y0: number; y1: number; spring: number; x: number; ring: number; base: [boolean, boolean] }
const ARCHES: Arch[] = [
  { y0: -169.6, y1: -152.1, spring: 4.0, x: WIDE, ring: 0.75, base: [true, true] },
  { y0: -147.0, y1: -123.2, spring: 2.1, x: WALL, ring: 0.95, base: [true, false] },
  ...PIERS.slice(0, -1).map((p, i) => {
    const q = PIERS[i + 1]
    return { y0: p.y + p.w, y1: q.y - q.w, spring: Math.min(p.foot, q.foot), x: WALL, ring: 0.95, base: [false, false] as [boolean, boolean] }
  }),
  { y0: 135, y1: 154.4, spring: 4.6, x: WALL, ring: 0.8, base: [false, true] },
]

/** Outer edge of a pier head beside the wall: a bell that flares into the straight parapet, from OSM's points. */
const BELL: [number, number][] = [[1, 0], [0.86, 0.13], [0.68, 0.38], [0.48, 0.68], [0.22, 0.94]]

type Look = { dark: number; pale: number }

function build(detail: boolean): { part: Part; material: MaterialSpec }[] {
  const stone = new Part(), pale = new Part(), dark = new Part(), paving = new Part(), iron = new Part(), lamp = new Part()

  // ---- helpers ----------------------------------------------------------
  const unit = (v: V3): V3 => {
    const l = len(v) || 1
    return [v[0] / l, v[1] / l, v[2] / l]
  }
  /** A convex polygon turned to face `n`: flat, or shaded with the normal `smooth` gives at each corner. */
  const poly = (p: Part, pts: V3[], n: V3, smooth?: (v: V3) => V3) => {
    let g: V3 = [0, 0, 0]
    for (let i = 1; i < pts.length - 1; i++) {
      const c = cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))
      g = [g[0] + c[0], g[1] + c[1], g[2] + c[2]]
    }
    const r = g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0 ? [...pts].reverse() : pts
    const l = len(g) || 1, s = r === pts ? 1 : -1
    const m: V3 = [(g[0] / l) * s, (g[1] / l) * s, (g[2] / l) * s]
    for (let i = 1; i < r.length - 1; i++) if (len(cross(sub(r[i], r[0]), sub(r[i + 1], r[0]))) > 1e-5) p.tri(r[0], r[i], r[i + 1], undefined, undefined, undefined, smooth ? [smooth(r[0]), smooth(r[i]), smooth(r[i + 1])] : [m, m, m])
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) => {
    poly(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    poly(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    poly(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    poly(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
    if (bottom) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }
  /** An upright of `n` sides through rings [radius, z], smooth, closed on top. */
  const turned = (p: Part, x: number, y: number, rings: [number, number][], n: number, capTop = true, capBottom = false) => {
    const at = (k: number, i: number): V3 => {
      const a = ((i + 0.5) / n) * 2 * Math.PI
      return [x + rings[k][0] * Math.cos(a), y + rings[k][0] * Math.sin(a), rings[k][1]]
    }
    for (let k = 0; k < rings.length - 1; k++)
      for (let i = 0; i < n; i++) {
        const a = ((i + 1) / n) * 2 * Math.PI
        poly(p, [at(k, i), at(k, i + 1), at(k + 1, i + 1), at(k + 1, i)], [Math.cos(a), Math.sin(a), (rings[k][0] - rings[k + 1][0]) * 2], (v) => unit([v[0] - x, v[1] - y, (Math.hypot(v[0] - x, v[1] - y) * (rings[k][0] - rings[k + 1][0])) / (rings[k + 1][1] - rings[k][1])]))
      }
    const last = rings.length - 1
    if (capTop) poly(p, Array.from({ length: n }, (_, i) => at(last, i)), [0, 0, 1])
    if (capBottom) poly(p, Array.from({ length: n }, (_, i) => at(0, i)), [0, 0, -1])
  }
  /** Repeatable noise, 0-1. */
  const noise = (...k: number[]) => {
    let h = 2166136261
    for (const v of k) h = Math.imul(h ^ (Math.round(v * 97) + 0x9e37), 16777619) ^ (h >>> 13)
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296
  }
  /** Material of one block: runs of one to three blocks in a course, gathered in patches. */
  const block = (seed: number, along: number, course: number, look: Look): Part => {
    if (!detail) return stone
    const run = Math.floor((along + noise(seed, course) * 3) / (0.8 + 0.9 * noise(seed, course, 5)))
    const patch = noise(seed, Math.floor(along / 6.5), Math.floor(course / 3), 9)
    const v = noise(seed, run, course, 3), d = look.dark * (0.35 + 1.5 * patch * patch), l = look.pale * (0.5 + 1.1 * (1 - patch))
    return v < d ? dark : v > 1 - l ? pale : stone
  }
  /** How weathered the spandrels are: the downstream side towards the Altstadt is the darkest. */
  const lookAt = (s: number, y: number): Look => (s < 0 ? (y < 20 ? { dark: 0.32, pale: 0.12 } : { dark: 0.15, pale: 0.24 }) : y < 20 ? { dark: 0.07, pale: 0.12 } : { dark: 0.1, pale: 0.18 })

  const COURSE = 0.66
  /** Vertices on an upright line between two heights: its ends and every course between them. */
  const line = (z0: number, z1: number) => {
    const out = [z0]
    if (detail) for (let k = Math.ceil((z0 + 0.2) / COURSE); k * COURSE < z1 - 0.2; k++) out.push(k * COURSE)
    out.push(z1)
    return out
  }
  /**
   * An upright strip of wall between two lines a and b, in blocks. Both
   * neighbours of a line put the same vertices on it, so no light comes
   * through between them.
   */
  const strip = (a: [number, number], a0: number, a1: number, b: [number, number], b0: number, b1: number, n: V3, pick: (course: number) => Part, na?: V3, nb?: V3) => {
    const la = line(a0, a1), lb = line(b0, b1)
    const common = la.slice(1, -1).filter((z) => lb.slice(1, -1).includes(z))
    const cuts = [null, ...common, null]
    for (let i = 0; i < cuts.length - 1; i++) {
      const lo = cuts[i], hi = cuts[i + 1]
      const side = (l: number[]) => l.filter((z, k) => (lo === null ? true : z >= lo) && (hi === null ? true : z <= hi) && (k > 0 || lo === null) && (k < l.length - 1 || hi === null))
      const A = side(la).map((z): V3 => [a[0], a[1], z]), B = side(lb).map((z): V3 => [b[0], b[1], z])
      poly(pick(Math.round((lo ?? (hi === null ? a0 : hi - COURSE)) / COURSE)), [...A, ...B.reverse()], n, na && nb ? (v) => (v[0] === a[0] && v[1] === a[1] ? na : nb) : undefined)
    }
  }

  // ---- arches: vaults, rings and the walls above them ----------------------
  const cornice = (y: number) => road(y) - 0.22
  ARCHES.forEach((a, ai) => {
    const mid = (a.y0 + a.y1) / 2, half = (a.y1 - a.y0) / 2
    const crown = road(mid) - 2.1, rise = crown - a.spring
    const R = (half * half + rise * rise) / (2 * rise), cz = crown - R, top = Math.asin(half / R)
    const segs = detail ? (half > 14 ? 12 : 7) : half > 14 ? 10 : 7, fine = detail ? (half > 14 ? 3 : 4) : 1
    const P = Array.from({ length: segs + 1 }, (_, i): [number, number] => {
      const t = lerp(-top, top, i / segs)
      return [mid + R * Math.sin(t), cz + R * Math.cos(t)]
    })
    // Points along the ring: on the chords of the vault below, and at the ring's thickness above.
    const inner: [number, number][] = [], outer: [number, number][] = []
    for (let i = 0; i <= segs * fine; i++) {
      const k = Math.min(Math.floor(i / fine), segs - 1), f = i / fine - k
      const p: [number, number] = [lerp(P[k][0], P[k + 1][0], f), lerp(P[k][1], P[k + 1][1], f)]
      const t = Math.atan2(p[0] - mid, p[1] - cz), th = a.ring * (1 + 0.35 * Math.abs(t / top))
      inner.push(p)
      outer.push([p[0] + th * Math.sin(t), p[1] + th * Math.cos(t)])
    }
    for (const s of [-1, 1]) {
      const X = s * a.x, n: V3 = [s, 0, 0]
      for (let i = 0; i < inner.length - 1; i++) {
        const [p, q, r, t] = [inner[i], inner[i + 1], outer[i + 1], outer[i]]
        // Ring: dark downstream towards the Altstadt, pale renewed stone in places.
        const v = noise(ai, i, s, 77), west = s < 0 && mid < 20
        const m = !detail ? (west ? dark : pale) : west ? (v < 0.72 ? dark : v < 0.86 ? pale : stone) : v < 0.14 ? dark : v < 0.55 ? pale : stone
        poly(m, [[X, p[0], p[1]], [X, q[0], q[1]], [X, r[0], r[1]], [X, t[0], t[1]]], n)
        strip([X, t[0]], t[1], cornice(t[0]), [X, r[0]], r[1], cornice(r[0]), n, (c) => block(ai * 2 + (s > 0 ? 1 : 0), t[0] + 400, c, lookAt(s, mid)))
      }
      if (detail) {
        // The keystone, a carved cartouche on the river arches.
        const w = 0.62, z0 = crown - (half > 14 ? 0.22 : 0.36), z1 = crown + 1.35, big = half > 10
        const o = X + s * (big ? 0.42 : 0.16)
        const [xa, xb] = s > 0 ? [X - 0.1, o] : [o, X + 0.1]
        box(pale, xa, xb, mid - w, mid + w, z0, z1, true)
        if (big) {
          const c: V3 = [o + s * 0.22, mid, (z0 + z1) / 2]
          const ring: V3[] = [[o, mid - w, z0 + 0.3], [o, mid - w, z1 - 0.3], [o, mid, z1], [o, mid + w, z1 - 0.3], [o, mid + w, z0 + 0.3], [o, mid, z0]]
          ring.forEach((p, i) => poly(pale, [p, ring[(i + 1) % 6], c], [s, 0, 0]))
        }
      }
    }
    // Vault. In detail each stretch carries a row of coffers, sunk to a point.
    const across = detail ? (a.x > 10 ? 8 : 5) : 1
    for (let k = 0; k < segs; k++) {
      const [ya, za] = P[k], [yb, zb] = P[k + 1]
      const t = lerp(-top, top, (k + 0.5) / segs), inw: V3 = [0, -Math.sin(t), -Math.cos(t)]
      if (!detail) {
        poly(stone, [[-a.x, ya, za], [a.x, ya, za], [a.x, yb, zb], [-a.x, yb, zb]], inw)
        continue
      }
      const at = (x: number, f: number, d = 0): V3 => [x, lerp(ya, yb, f) - inw[1] * d, lerp(za, zb, f) - inw[2] * d]
      for (let c = 0; c < across; c++) {
        const x0 = lerp(-a.x, a.x, c / across), x1 = lerp(-a.x, a.x, (c + 1) / across), m = 0.5, g = m / Math.hypot(yb - ya, zb - za)
        const i00 = at(x0 + m, g), i10 = at(x1 - m, g), i11 = at(x1 - m, 1 - g), i01 = at(x0 + m, 1 - g)
        const edge = (x: number, on: boolean) => Array.from({ length: on ? fine + 1 : 2 }, (_, j) => at(x, on ? j / fine : j))
        poly(stone, [at(x0, 0), at(x1, 0), i10, i00], inw)
        poly(stone, [at(x0, 1), at(x1, 1), i11, i01], inw)
        poly(stone, [i01, i00, ...edge(x0, c === 0)], inw)
        poly(stone, [i11, i10, ...edge(x1, c === across - 1)], inw)
        const mid3 = at((x0 + x1) / 2, 0.5, 0.3)
        const ring = [i00, i10, i11, i01], out: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
        ring.forEach((p, j) => {
          const c0: V3 = [inw[0] - out[j][0] * 0.05, inw[1], inw[2]]
          poly(stone, [p, ring[(j + 1) % 4], mid3], c0)
        })
      }
    }
    // Upright faces below the springing, where no pier foot stands.
    if (a.base[0]) poly(stone, [[-a.x, a.y0, DEEP], [a.x, a.y0, DEEP], [a.x, a.y0, P[0][1]], [-a.x, a.y0, P[0][1]]], [0, 1, 0])
    if (a.base[1]) poly(stone, [[-a.x, a.y1, DEEP], [a.x, a.y1, DEEP], [a.x, a.y1, P[segs][1]], [-a.x, a.y1, P[segs][1]]], [0, -1, 0])
  })

  // ---- plain walls: the block over the Terrassenufer and the north end -----
  /** A wall along a path of plan points, in blocks of about a metre. */
  const wall = (path: [number, number][], z0: number, side: (dx: number, dy: number) => V3, seed: number, look: Look) => {
    let s = 0
    for (let i = 0; i < path.length - 1; i++) {
      const [a, b] = [path[i], path[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = detail ? Math.max(1, Math.round(l / 0.95)) : 1
      for (let k = 0; k < n; k++) {
        const p: [number, number] = [lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)], q: [number, number] = [lerp(a[0], b[0], (k + 1) / n), lerp(a[1], b[1], (k + 1) / n)]
        const at = s + (l * k) / n
        strip(p, z0, cornice(p[1]), q, z0, cornice(q[1]), side(b[0] - a[0], b[1] - a[1]), (c) => block(seed, at, c, look))
      }
      s += l
    }
  }
  for (const s of [-1, 1]) {
    const look = lookAt(s, s < 0 ? -150 : 100)
    const a0 = ARCHES[0], a8 = ARCHES[ARCHES.length - 1]
    const springOuter = (a: Arch, end: 0 | 1): [number, number] => {
      const half = (a.y1 - a.y0) / 2, rise = road((a.y0 + a.y1) / 2) - 2.1 - a.spring, R = (half * half + rise * rise) / (2 * rise), t = Math.asin(half / R)
      return [(end ? a.y1 : a.y0) + (end ? 1 : -1) * a.ring * 1.35 * Math.sin(t), a.spring + a.ring * 1.35 * Math.cos(t)]
    }
    // North pier of the Terrassenufer arch, round its chamfer to the long wall.
    const [y1, z1] = springOuter(a0, 1), [y0, z0] = springOuter(a0, 0)
    wall([[s * WIDE, y1], [s * WIDE, -150.2], [s * 12.9, BLOCK], [s * (WALL - 0.3), BLOCK]], DEEP, (dx, dy) => (dx === 0 ? [s, 0, 0] : Math.abs(dy) < 0.01 ? [0, 1, 0] : [s, 1, 0]), 40 + s, look)
    // The foot of that wall between the ring and the ground.
    poly(stone, [[s * WIDE, a0.y1, DEEP], [s * WIDE, y1, DEEP], [s * WIDE, y1, z1], [s * WIDE, a0.y1, a0.spring]], [s, 0, 0])
    poly(stone, [[s * WIDE, a0.y0, DEEP], [s * WIDE, y0, DEEP], [s * WIDE, y0, z0], [s * WIDE, a0.y0, a0.spring]], [s, 0, 0])
    // The same foot at the first river arch, half inside the block.
    const [y2, z2] = springOuter(ARCHES[1], 0)
    poly(stone, [[s * WALL, -147, DEEP], [s * WALL, BLOCK - 0.05, DEEP], [s * WALL, y2, z2], [s * WALL, -147, 2.1]], [s, 0, 0])
    // Sloping buttress in the corner of the quay.
    const bx0 = s * (WALL + 0.2), bx1 = s * (WALL + 3.2), by = BLOCK + 3.4
    const T: V3[] = [[bx0, BLOCK - 0.1, 7.4], [bx1, BLOCK - 0.1, 7.4]], B: V3[] = [[bx0, by, 2.2], [bx1, by, 2.2]]
    poly(stone, [T[0], T[1], B[1], B[0]], [0, 1, 1])
    poly(stone, [T[1], B[1], [bx1, BLOCK - 0.1, 2.2]], [s, 0, 0])
    poly(stone, [T[0], B[0], [bx0, BLOCK - 0.1, 2.2]], [-s, 0, 0])
    poly(stone, [B[0], B[1], [bx1, BLOCK - 0.1, 2.2], [bx0, BLOCK - 0.1, 2.2]], [0, 0, -1])
    // Neustadt abutment and the cross wall in front of the stairs.
    const [y8, z8] = springOuter(a8, 1)
    wall([[s * WALL, y8], [s * WALL, NORTH], [s * 15.9, NORTH], [s * 15.9, END]], DEEP, (dx, dy) => (dx === 0 ? [s, 0, 0] : [0, -1, 0]), 50 + s, lookAt(s, 100))
    poly(stone, [[s * WALL, a8.y1, DEEP], [s * WALL, y8, DEEP], [s * WALL, y8, z8], [s * WALL, a8.y1, a8.spring]], [s, 0, 0])
  }
  for (const f of [-1, 1]) poly(stone, [[-15.9, END, DEEP], [15.9, END, DEEP], [15.9, END, cornice(END)], [-15.9, END, cornice(END)]], [0, f, 0])
  const south = SOUTH - 0.2 // the first arch's ring reaches a little past the end
  { const z = cornice(SOUTH); poly(stone, [[-WIDE, south, z], [WIDE, south, z], [WIDE, SOUTH, z], [-WIDE, SOUTH, z]], [0, 0, 1]); for (const s of [-1, 1]) { const a = s * (WIDE - 0.1), b = s * (WIDE + 0.07); box(stone, Math.min(a, b), Math.max(a, b), south - 0.05, SOUTH + 0.05, DEEP, z, true) } }
  for (const f of [-1, 1]) poly(stone, [[-WIDE, south, DEEP], [WIDE, south, DEEP], [WIDE, south, cornice(SOUTH)], [-WIDE, south, cornice(SOUTH)]], [0, f, 0])

  // Undersides of the abutments, closed.
  for (const [x, y0, y1] of [[WIDE, SOUTH, ARCHES[0].y0], [WIDE, ARCHES[0].y1, -150.2], [WALL, ARCHES[8].y1, NORTH], [15.9, NORTH, END]])
    poly(stone, [[-x, y0, DEEP], [x, y0, DEEP], [x, y1, DEEP], [-x, y1, DEEP]], [0, 0, -1])
  poly(stone, [[-WIDE, -150.2, DEEP], [WIDE, -150.2, DEEP], [12.9, BLOCK, DEEP], [-12.9, BLOCK, DEEP]], [0, 0, -1])
  poly(stone, [[-WALL, BLOCK, DEEP], [WALL, BLOCK, DEEP], [WALL, ARCHES[1].y0, DEEP], [-WALL, ARCHES[1].y0, DEEP]], [0, 0, -1])

  // ---- piers ----------------------------------------------------------------
  /** Half plan of a rounded nose from (x0, -w) to (x0, w), reaching r; ex 2 is an ellipse, more is squarer. */
  const nose = (x0: number, w: number, r: number, ex: number, n: number): [number, number][] =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = lerp(-Math.PI / 2, Math.PI / 2, i / n), c = Math.max(0, Math.cos(t)), q = Math.sin(t)
      return [x0 + (r - x0) * c ** (2 / ex), Math.sign(q) * w * Math.abs(q) ** (2 / ex)]
    })
  PIERS.forEach((p, pi) => {
    const n = detail ? 8 : 5, f = p.foot, g = p.ground - 1.7
    // The foot runs through under both arches: a rounded plinth with a ledge at the springing.
    const plan = (grow: number, w: number, m: number): V3[] => {
      const e = nose(WALL - 0.6, w + grow, p.reach + 0.05 + grow, 2.3, m)
      return [...e.map(([x, y]): V3 => [x, y, 0]), ...e.map(([x, y]): V3 => [-x, -y, 0])]
    }
    const ringsAt = (list: [number, number][], w: number, part: Part, m = n) => {
      const L = list.map(([grow, z]) => plan(grow, w, m).map((v): V3 => [v[0], p.y + v[1], z]))
      for (let k = 0; k < L.length - 1; k++)
        for (let i = 0; i < L[0].length; i++) {
          const j = (i + 1) % L[0].length, dir: V3 = [L[k][i][1] === L[k][j][1] ? 0 : L[k][i][0] + L[k][j][0], 0, 0]
          const e = sub(L[k][j], L[k][i])
          poly(part, [L[k][i], L[k][j], L[k + 1][j], L[k + 1][i]], [e[1] || dir[0] * 0, -e[0], 0.4])
        }
      poly(part, L[L.length - 1], [0, 0, 1])
      poly(part, L[0], [0, 0, -1])
    }
    ringsAt(detail ? [[0.75, g], [0.75, f - 0.45], [0.62, f - 0.12], [0.35, f]] : [[0.7, g], [0.7, f - 0.25], [0.35, f]], p.w, stone)
    for (const s of [-1, 1]) {
      const ws = p.w - 0.3, r = p.reach - 0.45
      const put = (q: [number, number], z: number): V3 => [s * q[0], p.y + q[1], z]
      /** A band of nose between two plans. */
      const bandOf = (a: [number, number][], za: number, b: [number, number][], zb: number, pick: (i: number) => Part, up = 0.2) => {
        for (let i = 0; i < a.length - 1; i++) {
          const dx = a[i + 1][0] - a[i][0], dy = a[i + 1][1] - a[i][1]
          poly(pick(i), [put(a[i], za), put(a[i + 1], za), put(b[i + 1], zb), put(b[i], zb)], [s * dy, -dx, up])
        }
      }
      /** Horizontal normals at the points of a nose, for smooth shading round it. */
      const round = (a: [number, number][]) => a.map((_, i): V3 => {
        const q = a[Math.max(0, i - 1)], t = a[Math.min(a.length - 1, i + 1)]
        return unit([s * (t[1] - q[1]), -(t[0] - q[0]), 0])
      })
      const lid = (a: [number, number][], z: number, part: Part, up: number) => poly(part, a.map((q) => put(q, z)), [0, 0, up])
      // Two more rolls round the nose above the plinth.
      const h = p.foot < 3 ? 0.85 : 0.6
      const base = WALL - 0.3
      let z = f
      for (const grow of detail ? [0.45, 0.2] : [0.3]) {
        const A = nose(base, ws + grow - 0.1, r + grow + 0.45, 2.3, n), B = nose(base, ws + grow - 0.25, r + grow + 0.15, 2.3, n)
        const tall = detail ? h : h * 2, m = detail && noise(pi, s, grow) < 0.4 ? dark : stone
        bandOf(A, z - (z === f ? 0.5 : 0.05), A, z + tall * 0.62, () => m)
        bandOf(A, z + tall * 0.62, B, z + tall, () => m, 1)
        lid(B, z + tall, m, 1)
        lid(A, z - (z === f ? 0.5 : 0.05), m, -1)
        z += tall
      }
      // The shaft, in blocks, up to the cornice.
      // It keeps inside the bell of the parapet above it.
      const list = detail ? BELL : [BELL[0], BELL[2], BELL[3]]
      const bell = piecewise([...list].reverse().map(([v, u]): [number, number] => [v * p.head, lerp(WALL, p.reach, u) - 0.14]))
      const shaft = nose(base, ws, r, 2.3, n).map(([x, y]): [number, number] => [Math.min(x, bell(Math.max(Math.abs(y), list[list.length - 1][0] * p.head))), y]), look: Look = s < 0 ? { dark: 0.36, pale: 0.15 } : { dark: 0.13, pale: 0.17 }
      const nShaft = round(shaft)
      const cum = shaft.reduce<number[]>((l, q, i) => [...l, i ? l[i - 1] + Math.hypot(q[0] - shaft[i - 1][0], q[1] - shaft[i - 1][1]) : 0], [])
      for (let i = 0; i < shaft.length - 1; i++) {
        const a = put(shaft[i], 0), b = put(shaft[i + 1], 0), dx = shaft[i + 1][0] - shaft[i][0], dy = shaft[i + 1][1] - shaft[i][1]
        // Behind the cutwater only its flanks show, so it starts in courses above that.
        const lo = s > 0 && detail ? lerp(z, cornice(p.y), 0.5) - 0.3 : z - 0.1
        if (lo > z) poly(stone, [put(shaft[i], z - 0.1), put(shaft[i + 1], z - 0.1), put(shaft[i + 1], lo), put(shaft[i], lo)], [s * dy, -dx, 0])
        strip([a[0], a[1]], lo, cornice(a[1]) + 0.05, [b[0], b[1]], lo, cornice(b[1]) + 0.05, [s * dy, -dx, 0], (c) => block(60 + pi * 2 + s, cum[i], c, look), nShaft[i], nShaft[i + 1])
      }
      // Upstream a hooded cutwater stands in front of the shaft.
      if (s > 0) {
        const eave = lerp(z, cornice(p.y), 0.5), cw = nose(base, ws - 0.35, r + 0.25, 2.5, n), m2 = nose(base, ws - 0.75, r - 0.05, 2.5, n), tip = nose(base, ws - 1.5, r - 0.5, 2.4, n)
        const out = nose(base, ws - 0.3, r + 0.4, 2.5, n)
        const nCut = round(cw)
        for (let i = 0; i < cw.length - 1; i++) {
          const a = put(cw[i], 0), b = put(cw[i + 1], 0), dx = cw[i + 1][0] - cw[i][0], dy = cw[i + 1][1] - cw[i][1]
          strip([a[0], a[1]], z - 0.1, eave + 0.02, [b[0], b[1]], z - 0.1, eave + 0.02, [dy, -dx, 0], (c) => block(90 + pi, cum[i], c, { dark: 0.55, pale: 0.16 }), nCut[i], nCut[i + 1])
        }
        if (detail) {
          bandOf(cw, eave, out, eave, () => dark, -1)
          bandOf(out, eave, out, eave + 0.22, () => dark)
          bandOf(out, eave + 0.22, m2, eave + 0.95, () => dark, 1)
          bandOf(m2, eave + 0.95, tip, eave + 1.5, () => dark, 1)
          lid(tip, eave + 1.5, dark, 1)
        } else {
          bandOf(cw, eave, tip, eave + 1.4, () => dark, 1)
          lid(tip, eave + 1.4, dark, 1)
        }
      }
    }
  })

  // ---- cornice, parapet, pavement -------------------------------------------
  // The outer edge from north to south, on the east side; the west is its mirror.
  type Stop = { x: number; y: number }
  const path: Stop[] = []
  const straight = (y0: number, y1: number, x: number, step: number) => {
    const n = Math.max(1, Math.round(Math.abs(y1 - y0) / step))
    for (let i = 1; i < n; i++) path.push({ x, y: lerp(y0, y1, i / n) })
  }
  const step = detail ? 3.1 : 16
  path.push({ x: 15.9, y: END }, { x: 15.9, y: NORTH }, { x: WALL, y: NORTH - 0.02 })
  let from = NORTH
  for (const p of [...PIERS].reverse()) {
    straight(from, p.y + p.head, WALL, step)
    const pts = BELL.map(([v, u]): [number, number] => [v, u]), list = detail ? pts : [pts[0], pts[2], pts[3]]
    for (const [v, u] of list) path.push({ x: lerp(WALL, p.reach, u), y: p.y + v * p.head })
    if (detail) path.push({ x: p.reach, y: p.y })
    for (const [v, u] of [...list].reverse()) path.push({ x: lerp(WALL, p.reach, u), y: p.y - v * p.head })
    from = p.y - p.head
  }
  straight(from, BLOCK, WALL, step)
  path.push({ x: WALL, y: BLOCK + 0.02 }, { x: 12.9, y: BLOCK }, { x: WIDE, y: -150.2 })
  straight(-150.2, SOUTH, WIDE, step)
  path.push({ x: WIDE, y: SOUTH })
  // Miters: how far a point moves per metre of offset outwards.
  const miter = path.map((q, i): [number, number] => {
    const nrm = (a: Stop, b: Stop): [number, number] => {
      const l = Math.hypot(b.x - a.x, b.y - a.y)
      return [-(b.y - a.y) / l, (b.x - a.x) / l]
    }
    const a = i ? nrm(path[i - 1], q) : nrm(q, path[1]), b = i < path.length - 1 ? nrm(q, path[i + 1]) : a
    const m: [number, number] = [a[0] + b[0], a[1] + b[1]], k = Math.max(0.6, (m[0] * a[0] + m[1] * a[1]) || 1)
    return [m[0] / k, m[1] / k]
  })
  const at = (s: number, i: number, d: number, z: number): V3 => {
    const x = path[i].x + miter[i][0] * d, y = path[i].y + miter[i][1] * d
    return [s * x, y, road(path[i].y) + z]
  }
  const INNER = -0.46, WALK = 0.12
  // Offset outwards and height over the roadway, from under the cornice over the parapet to the pavement.
  const PROFILE: { a: [number, number]; b: [number, number]; kind: 'string' | 'wall' | 'cope' | 'in' }[] = detail
    ? [
        { a: [-0.35, -0.3], b: [0.2, -0.3], kind: 'string' },
        { a: [0.2, -0.3], b: [0.36, 0.08], kind: 'string' },
        { a: [0.36, 0.08], b: [0.03, 0.2], kind: 'string' },
        { a: [0.03, 0.2], b: [0.03, 0.56], kind: 'wall' },
        { a: [0.03, 0.56], b: [0.03, 0.92], kind: 'wall' },
        { a: [0.03, 0.92], b: [0.07, 1.14], kind: 'cope' },
        { a: [0.07, 1.14], b: [INNER, 1.12], kind: 'cope' },
        { a: [INNER, 1.12], b: [INNER, WALK], kind: 'in' },
      ]
    : [
        { a: [-0.35, -0.3], b: [0.3, -0.3], kind: 'string' },
        { a: [0.3, -0.3], b: [0.12, 0.16], kind: 'string' },
        { a: [0.12, 0.16], b: [0.05, 1.15], kind: 'wall' },
        { a: [0.05, 1.15], b: [INNER, 1.15], kind: 'cope' },
        { a: [INNER, 1.15], b: [INNER, WALK], kind: 'in' },
      ]
  for (const s of [-1, 1])
    for (let i = 0; i < path.length - 1; i++) {
      const y = (path[i].y + path[i + 1].y) / 2, along = i * 1.9
      const out: V3 = [s * (miter[i][0] + miter[i + 1][0]), miter[i][1] + miter[i + 1][1], 0]
      const sharp = Math.abs(path[i].y - path[i + 1].y) < 0.8 || [i, i + 1].some((j) => path[j].y > NORTH - 0.1 || (path[j].y < BLOCK + 0.1 && path[j].y > -150.3))
      const nAt = (j: number, dA: number, dZ: number): V3 => unit([s * miter[j][0] * dZ, miter[j][1] * dZ, -dA])
      PROFILE.forEach(({ a, b, kind }, k) => {
        const north = y > 25, v = noise(s, i, k, 21), w = noise(s, Math.floor(i / 2), 23)
        // Cornice and coping are nearly black, with renewed lengths of pale stone; the coping towards Neustadt is mostly new.
        const m = !detail
          ? kind === 'wall' || kind === 'in' ? stone : north ? pale : dark
          : kind === 'string' ? (w < (north ? 0.45 : 0.82) ? dark : pale)
          : kind === 'cope' ? (noise(s, Math.floor(i / 3), 29) < (north ? 0.4 : 0.85) ? dark : pale)
          : kind === 'wall' ? (v < (north ? 0.3 : 0.52) ? dark : v < 0.72 ? pale : stone)
          : block(110 + s, along, k, { dark: 0.45, pale: 0.4 })
        const dA = b[0] - a[0], dZ = b[1] - a[1]
        const nn: V3 = [out[0] * dZ, out[1] * dZ, -dA * 2]
        poly(m, [at(s, i, a[0], a[1]), at(s, i + 1, a[0], a[1]), at(s, i + 1, b[0], b[1]), at(s, i, b[0], b[1])], nn, sharp ? undefined : (v) => (Math.abs(v[1] - path[i].y) < Math.abs(v[1] - path[i + 1].y) ? nAt(i, dA, dZ) : nAt(i + 1, dA, dZ)))
      })
      // Underside of the pier heads, which overhang their shafts.
      if (y > BLOCK && y < NORTH - 0.1 && Math.max(path[i].x, path[i + 1].x) > WALL + 0.01) {
        const p = at(s, i, -0.35, -0.3), q = at(s, i + 1, -0.35, -0.3)
        poly(detail ? stone : y > 25 ? pale : dark, [p, q, [s * (WALL - 0.3), q[1], q[2]], [s * (WALL - 0.3), p[1], p[2]]], [0, 0, -1], () => [0, 0, -1])
      }
      // Pavement from the kerb to the parapet, the kerb, and the slab under the map's roadway.
      const p = at(s, i, INNER, WALK), q = at(s, i + 1, INNER, WALK)
      if (Math.abs(p[1] - q[1]) > 0.005) {
        const K = (v: V3, z: number): V3 => [s * KERB, v[1], v[2] + z]
        poly(paving, [p, q, K(q, 0), K(p, 0)], [0, 0, 1], () => [0, 0, 1])
        poly(detail ? stone : paving, [K(p, 0), K(q, 0), K(q, -0.7), K(p, -0.7)], [-s, 0, 0])
      }
    }
  // Ends of the parapets, closed.
  for (const s of [-1, 1])
    for (const [i, n] of [[0, 1], [path.length - 1, -1]] as [number, number][]) {
      const end = PROFILE.map(({ a }) => at(s, i, a[0], a[1]))
      poly(stone, [...end, at(s, i, INNER, WALK), at(s, i, -0.4, -0.3)], [0, n, 0])
    }
  // The slab under the map's roadway.
  const ys = Array.from({ length: (detail ? 60 : 20) + 1 }, (_, i, l = detail ? 60 : 20) => lerp(END, SOUTH, i / l))
  for (let i = 0; i < ys.length - 1; i++) {
    const [a, b] = [ys[i], ys[i + 1]], x = KERB + 0.03
    poly(paving, [[-x, a, road(a) - 0.32], [x, a, road(a) - 0.32], [x, b, road(b) - 0.32], [-x, b, road(b) - 0.32]], [0, 0, 1], () => [0, 0, 1])
  }
  // Ends of the slab and the pavements.
  for (const [y, n, x] of [[END, 1, 15.9], [SOUTH, -1, WIDE]]) {
    const z = road(y), low = z - 0.5
    poly(stone, [[-KERB, y, low], [KERB, y, low], [KERB, y, z - 0.33], [-KERB, y, z - 0.33]], [0, n, 0])
    for (const s of [-1, 1]) poly(stone, [[s * KERB, y, low], [s * (x - 0.35), y, low], [s * (x - 0.35), y, z - 0.3], [s * (x + INNER), y, z + WALK], [s * KERB, y, z + WALK]], [0, n, 0])
  }

  // ---- lamps and masts --------------------------------------------------------
  const lampAt = (s: number, y: number, tall: boolean) => {
    const x = WALL - 0.21, r = road(y)
    // Pedestal in the parapet.
    if (detail) {
      const [a, b] = s > 0 ? [WALL - 0.54, WALL + 0.12] : [-WALL - 0.12, -WALL + 0.54]
      box(pale, a, b, y - 0.65, y + 0.65, r + 0.14, r + 1.27)
      const [c, d] = s > 0 ? [a - 0.065, a + 0.05] : [b - 0.05, b + 0.065]
      if (!tall) box(iron, c, d, y - 0.13, y + 0.13, r + 0.42, r + 1.0)
    }
    const X = s * x, z = r + (detail ? 1.27 : 1.1)
    if (tall) {
      if (detail) {
        turned(pale, X, y, [[0.36, z], [0.34, z + 0.25], [0.24, z + 0.4], [0.13, z + 8.6]], 6, false)
        turned(iron, X, y, [[0.16, z + 8.55], [0.02, z + 9.5]], 5, false, true)
      } else turned(pale, X, y, [[0.26, z], [0.15, z + 8.9]], 3)
      return
    }
    if (!detail) {
      turned(pale, X, y, [[0.2, z], [0.13, z + 4.5]], 3, false)
      turned(lamp, X, y, [[0.14, z + 3.95], [0.42, z + 4.36]], 4, false, true)
      turned(iron, X, y, [[0.52, z + 4.34], [0.04, z + 4.9]], 4, false, true)
      return
    }
    turned(iron, X, y, [[0.36, z], [0.13, z + 0.62]], 6, false)
    turned(pale, X, y, [[0.16, z + 0.5], [0.12, z + 4.3]], 6, false)
    turned(iron, X, y, [[0.21, z + 4.2], [0.2, z + 4.5], [0.02, z + 4.85]], 5, false, true)
    // The arms reach across the parapet, a bell and a globe hanging from each.
    box(iron, X - 0.85, X + 0.85, y - 0.045, y + 0.045, z + 4.32, z + 4.42, true)
    for (const e of [-1, 1]) {
      turned(iron, X + e * 0.78, y, [[0.25, z + 3.98], [0.05, z + 4.36]], 5, false, true)
      turned(pale, X + e * 0.78, y, [[0.08, z + 3.77], [0.17, z + 3.99]], 5, false, true) // the glass by day
      turned(lamp, X + e * 0.78, y, [[0.09, z + 3.73], [0.21, z + 3.99]], 5, false, true)
    }
  }
  for (const s of [-1, 1]) {
    for (const p of PIERS) for (const e of [-1, 1]) lampAt(s, p.y + e * (p.head + 0.9), false)
    ARCHES.slice(1).forEach((a) => {
      const w = a.y1 - a.y0, m = (a.y0 + a.y1) / 2
      if (w > 34) {
        lampAt(s, m, false)
        lampAt(s, m - 9.5, true)
        lampAt(s, m + 9.5, true)
      } else lampAt(s, m, true)
    })
  }

  if (detail) {
    // Corbels under the cornice, over the arches only.
    for (const s of [-1, 1])
      ARCHES.slice(1).forEach((a, ai) => {
        const lo = Math.max(a.y0 - 1, BLOCK + 1), hi = a.y1 + 1, n = Math.round((hi - lo) / 2.05)
        for (let i = 0; i < n; i++) {
          const y = lerp(lo, hi, (i + 0.5) / n)
          if (Math.abs(y - (a.y0 + a.y1) / 2) < 0.95) continue
          const r = road(y), v = noise(s, ai, i, 31), m = v < (y > 25 ? 0.2 : 0.42) ? dark : pale, w = 0.42
          const x0 = s * (WALL - 0.05), x1 = s * (WALL + 0.2), z0 = r - 1.05, z1 = r - 0.66, z2 = r - 0.25
          poly(m, [[x1, y - w, z1], [x1, y + w, z1], [x1, y + w, z2], [x1, y - w, z2]], [s, 0, 0])
          poly(m, [[x0, y - w, z0], [x0, y + w, z0], [x1, y + w, z1], [x1, y - w, z1]], [s, 0, -1])
          for (const e of [-1, 1]) poly(m, [[x0, y + e * w, z0], [x1, y + e * w, z1], [x1, y + e * w, z2], [x0, y + e * w, z2]], [0, e, 0])
        }
      })
    // Stone benches round the inside of the pier heads.
    for (const s of [-1, 1])
      for (const p of PIERS) {
        const idx = path.map((_, i) => i).filter((i) => Math.abs(path[i].y - p.y) < p.head * 0.7 && path[i].x > WALL + 0.5)
        for (let k = 0; k < idx.length - 1; k++) {
          const i = idx[k], j = idx[k + 1], a = INNER + 0.05, b = INNER - 0.5
          poly(pale, [at(s, i, a, 0.56), at(s, j, a, 0.56), at(s, j, b, 0.56), at(s, i, b, 0.56)], [0, 0, 1])
          poly(pale, [at(s, i, b, 0.1), at(s, j, b, 0.1), at(s, j, b, 0.56), at(s, i, b, 0.56)], [-s, 0, 0])
          for (const [q, e] of [[idx[0], 1], [idx[idx.length - 1], -1]] as [number, number][])
            if (q === i && k === 0 && e > 0 || q === j && k === idx.length - 2 && e < 0) poly(pale, [at(s, q, a, 0.1), at(s, q, b, 0.1), at(s, q, b, 0.56), at(s, q, a, 0.56)], [0, e, 0])
        }
      }
    // Tram rails, on the slab: they show where no map roadway covers them, and nothing stands at road level.
    for (const x of [-2.42, -0.98, 0.48, 1.92])
      for (let i = 0; i < ys.length - 1; i++) {
        const [a, b] = [ys[i], ys[i + 1]], za = road(a), zb = road(b), w = 0.05
        poly(iron, [[x - w, a, za - 0.25], [x + w, a, za - 0.25], [x + w, b, zb - 0.25], [x - w, b, zb - 0.25]], [0, 0, 1], () => [0, 0, 1])
      }
  }

  return [
    { part: stone, material: { name: 'stone', color: 0xb9a37f, roughness: 0.92 } },
    { part: pale, material: { name: 'stone-new', color: 0xd8c4a0, roughness: 0.9 } },
    { part: dark, material: { name: 'stone-old', color: 0x776c5e, roughness: 0.95 } },
    { part: paving, material: { name: 'paving', color: 0xb8b1a4, roughness: 0.95 } },
    { part: iron, material: { name: 'iron', color: 0x55534f, roughness: 0.75 } },
    { part: lamp, material: { name: 'lamp', color: 0xf3efe2, roughness: 0.4 } },
  ]
}

if (import.meta.main)
  for (const [detail, file] of [[false, 'dresden-augustusbruecke.glb'], [true, 'dresden-augustusbruecke.detail.glb']] as [boolean, string][]) {
    const parts = build(detail)
    const glb = writeGlb(detail ? 'Augustusbrücke (detail)' : 'Augustusbrücke', parts)
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((s, p) => s + p.part.triangles, 0), 'triangles', glb.byteLength, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
