/**
 * AC Hotel Bella Sky, Copenhagen (3XN, 2011): two leaning white slabs that
 * part as they rise, tied by a bridge near the top, over folded podiums.
 * bun generators/copenhagen-bella-sky.ts
 *
 * Frame: anchor 55.63947 N, 12.57826 E, between the towers; bearing 14.4, so
 * +x runs along the slabs (105 degrees) and Center Boulevard. Elevation 0.
 *
 * PUBLISHED: 76.5 m high, 23 numbered floors, 15 degrees of lean, top storey
 * about 20 m off the bottom one (Wikipedia en and da, citing the Danish
 * Architecture Centre). OSM's height of 11 is on the two podium outlines and is
 * right for them; its parts carry 76.5.
 *
 * MEASURED: the cameras of 14 photographs were solved together with the
 * building's corners, scaled by the published height and by OSM's outline
 * (typical misfit 1 to 8 pixels in 1280). That gives each slab's 15.3 m depth,
 * its 20.4 m shift, the fold at 42.6 m (north, lower west corner swung 7.7 m
 * north) and 45.4 m (south, upper west corner swung 7.8 m south), both bridges,
 * the podium height of 11.6 m, and the entrance canopy, a single plane that
 * falls from the podium roof to a point on the ground. Storey lines (5.7,
 * 11.6, then 21 of 2.86, then 4.9 m) are read off the same photographs.
 * OSM draws the bridges about 10 m further east than all the photographs
 * show, and stops short of the canopy; the photographs are followed.
 *
 * ESTIMATED: the lights' exact order along each storey (their shapes, count
 * and share of the wall are from the photographs, the sequence is not), the
 * wing's splayed end, the posts under the canopy, the doors' sizes.
 *
 * EXTENT: the hotel touches the Bella Center along one 22 m party wall. The
 * model stops at the hotel's own two OSM outlines there: the 1975 exhibition
 * hall is a separate building with its own outline and architecture, and the
 * two only abut.
 *
 * PLAIN BECAUSE NO PHOTO SHOWS THEM: the podium's side to the alley and to the
 * Bella Center (south), and every roof surface. LEFT OUT: the AC Hotels signs
 * (logos), the BELLA SKY letters by the road, the outside stair on the north
 * podium, the window-cleaning crane, the canopy's steel trusses. Photographs
 * of early 2011 show a site tent on the north roof, since gone.
 *
 * TERRAIN: Mapterhorn still has the excavation of about 2008, 4 m deep, under
 * and just south of the north tower. The model stands on that false low point,
 * so its walls run FOOT further down and the street line lands on the real
 * street (checked at each front). In the gap between the towers the drawn
 * ground dips and shows some of that plain wall.
 *
 * NIGHT: windows glow; a string of white lights climbs the vents of each gable
 * (Bella Sky Hotel by night.jpg, CopenhagenBellaCenter 2013-02.jpg).
 *
 * Photographs, all Wikimedia Commons (https://commons.wikimedia.org/wiki/...):
 *   File:Bella_Sky_Hotel_by_day.jpg (Reinhard Müller, CC BY-SA 3.0)
 *   File:Bella_Sky_Comwell_hotell_Orestad_20130421_0247F_(8668782211).jpg (News Oresund, CC BY 2.0)
 *   File:K%C3%B8benhavn_-_Bella_Sky_(25363704199).jpg (Fred Romero from Paris, France, CC BY 2.0)
 *   File:Bella_Sky_Hotel_-_Copenhagen.jpg (lglazier618, CC BY 2.0)
 *   File:Bella_Sky_1.jpg (DanNav, CC BY-SA 3.0)
 *   File:Bella_Center_pic-003.JPG (Alf van Beem, CC0)
 *   File:Bella_Sky.jpg (Typoagent, CC BY-SA 3.0)
 *   File:Bella_Sky_(16700923147).jpg (Susanne Nilsson, CC BY-SA 2.0)
 *   File:Bella_Sky_(16285974064).jpg (Susanne Nilsson, CC BY-SA 2.0)
 *   File:110915_3XN_Bella_Sky_07_(7146282397).jpg (cjreddaway, CC BY 2.0)
 *   File:BELLA_SKY_Hotel_Copenhagen_Comwell_-_panoramio_(1).jpg (Kurt Spalinger-Røes, CC BY 3.0)
 *   File:Bella_Sky_(16722177709).jpg (Susanne Nilsson, CC BY-SA 2.0)
 *   File:Bella_Sky_(16882462166).jpg (Susanne Nilsson, CC BY-SA 2.0)
 *   File:110915_3XN_Bella_Sky_03_(7146283541).jpg (cjreddaway, CC BY 2.0)
 *   File:110915_3XN_Bella_Sky_02_(7146284155).jpg (cjreddaway, CC BY 2.0)
 *   File:Bella_Sky_(16285883944).jpg (Susanne Nilsson, CC BY-SA 2.0)
 *   File:Bella_Center_pic-001.JPG (Alf van Beem, CC0)
 *   File:Hill_at_Amager_F%C3%A6lled_towards_Bella_Sky_-_panoramio.jpg (Thomas Zulu, CC BY 3.0)
 *   File:Copenhagen_Bella_Center_IMG_5573.jpg (Bjoertvedt, CC BY-SA 3.0)
 *   File:Hotel_Bella_Center_002.jpg (DanNav, CC BY-SA 3.0)
 *   File:CopenhagenBellaCenter_2013-02.jpg (Mussklprozz, CC BY-SA 3.0)
 *   File:Bella_Sky_Hotel_by_night.jpg (Reinhard Müller, CC BY-SA 3.0)
 *   File:Bella_Sky_(16722143849).jpg (Susanne Nilsson, CC BY-SA 2.0)
 *   File:K%C3%B8benhavn_-_Bella_Sky_(30999452005).jpg (Fred Romero from Paris, France, CC BY 2.0)
 *   File:Bella_Sky_(16288331823).jpg (Susanne Nilsson, CC BY-SA 2.0)
 * OSM (c) OpenStreetMap contributors. No look-only sources were used.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type XY, face, ship } from './copenhagen-rosenborg'

const H = 76.5, R = 11.6, G1 = 5.7, CROWN = 71.6, ROWS = 21, ROW = (CROWN - R) / ROWS

// ---------------------------------------------------------------- flat shapes
type Map3 = (a: number, z: number) => V3
/** Keep the part of a convex polygon inside another convex polygon (both in the same flat coordinates). */
function clip(poly: XY[], by: XY[]): XY[] {
  let area = 0
  by.forEach((p, i) => { const q = by[(i + 1) % by.length]; area += p[0] * q[1] - q[0] * p[1] })
  const s = Math.sign(area)
  let out = poly
  by.forEach((p, i) => {
    const q = by[(i + 1) % by.length], side = (v: XY) => s * ((q[0] - p[0]) * (v[1] - p[1]) - (q[1] - p[1]) * (v[0] - p[0]))
    const next: XY[] = []
    out.forEach((v, k) => {
      const w = out[(k + 1) % out.length], a = side(v), b = side(w)
      if (a >= 0) next.push(v)
      if ((a > 0 && b < 0) || (a < 0 && b > 0)) { const t = a / (a - b); next.push([v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]) }
    })
    out = next
  })
  return out
}
const areaOf = (p: XY[]) => Math.abs(p.reduce((s, v, i) => { const w = p[(i + 1) % p.length]; return s + v[0] * w[1] - w[0] * v[1] }, 0)) / 2
/** Ear clipping for a plan polygon, given counter-clockwise. */
function plan(p: Part, ring: XY[], z: number | ((x: number, y: number) => number), up = true) {
  const zz = typeof z === 'number' ? () => z : z, r = [...ring]
  const X = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (r.length > 2) {
    let done = false
    for (let i = 0; i < r.length && !done; i++) {
      const a = r[(i + r.length - 1) % r.length], b = r[i], c = r[(i + 1) % r.length]
      if (X(a, b, c) <= 1e-9 || r.some((q) => q !== a && q !== b && q !== c && X(a, b, q) >= 0 && X(b, c, q) >= 0 && X(c, a, q) >= 0)) continue
      face(p, [a, b, c].map(([x, y]) => [x, y, zz(x, y)] as V3), [0, 0, up ? 1 : -1]); r.splice(i, 1); done = true
    }
    if (!done) throw new Error('plan: not a simple counter-clockwise ring')
  }
}
/** Repeatable noise, 0 to 1. */
const rnd = (a: number, b: number, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s) }

/** The hotel's slanted lights: most widen downwards, some lean, some are slivers. Offsets from the module's middle, bottom then top, as shares of its width. */
const LIGHTS: [number, number, number, number][] = [
  [-0.36, 0.34, -0.15, 0.17], [-0.3, 0.06, -0.06, 0.3], [-0.06, 0.3, -0.3, 0.06], [-0.32, 0.2, -0.22, 0.3], [-0.18, 0.2, -0.05, 0.1], [-0.34, 0.3, -0.2, 0.2],
]

// ---------------------------------------------------------------- the towers
/** A leaning slab: a straight end to the east, and a west end whose upper or lower corner is folded sideways. */
type Tower = { w0: number; w1: number; e0: number; e1: number; n: number; s: number; zk: number; xf: number; d: number; upper: boolean; crown: boolean; seed: number }
const NORTH: Tower = { w0: -28.7, w1: -8.2, e0: 20.8, e1: 41.3, n: 4.7, s: -10.6, zk: 42.6, xf: 0, d: 7.7, upper: false, crown: false, seed: 1 }
const SOUTH: Tower = { w0: -30.4, w1: -50.7, e0: 17.3, e1: -3 + 1, n: -27.5, s: -42.8, zk: 45.4, xf: -28.3, d: -7.8, upper: true, crown: true, seed: 2 }

function build(detail: boolean) {
  const white = new Part(), win = new Part(), pale = new Part(), vent = new Part(), roof = new Part(), lamp = new Part()
  const D = 0.06
  // Street above the model's lowest point: a false pit in the map's terrain lies under the north tower (see the header).
  const FOOT = detail ? 5.12 : 5.4
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const r: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
    p.loft([r, r.map(([x, y]) => [x, y, z1] as V3)]); p.cap(r.map(([x, y]) => [x, y, z1] as V3), true)
  }
  const put = (p: Part, poly: XY[], at: Map3, out: V3) => { if (poly.length > 2 && areaOf(poly) > 0.05) face(p, poly.map(([a, z]) => at(a, z)), out) }

  /** A band of lights from a0 to a1 between two heights, cut to the wall's own outline. */
  function lights(p: Part, regions: XY[][], at: Map3, out: V3, a0: number, a1: number, z0: number, z1: number, module: number, seed: number, skip: (a: number) => boolean = () => false, grow = 1) {
    const n = Math.max(1, Math.round((a1 - a0) / module)), m = (a1 - a0) / n, shift = (rnd(seed, 3) - 0.5) * 0.7
    for (let i = -1; i <= n; i++) {
      const c = a0 + (i + 0.5 + shift + (rnd(seed, i, 1) - 0.5) * 0.3) * m
      if (skip(c)) continue
      const q = LIGHTS[Math.floor(rnd(seed, i, 2) * LIGHTS.length)], k = m * grow * (0.8 + 0.3 * rnd(seed, i, 4))
      const poly: XY[] = [[c + q[0] * k, z0], [c + q[1] * k, z0], [c + q[3] * k, z1], [c + q[2] * k, z1]]
      for (const r of regions) { const cut = clip(poly, r); if (areaOf(cut) > (detail ? 0.5 : 2)) put(p, cut, at, out) }
    }
  }

  // Storeys: single in the detail model, in pairs in the low one.
  const bands: [number, number][] = []
  for (let i = 0; i < ROWS; i += detail ? 1 : 2) bands.push([R + i * ROW, R + Math.min(ROWS, i + (detail ? 1 : 2)) * ROW])
  if (!detail) { bands.pop(); bands[bands.length - 1][1] = CROWN }

  for (const t of [NORTH, SOUTH]) {
    const xw = (z: number) => t.w0 + ((t.w1 - t.w0) * z) / H, xe = (z: number) => t.e0 + ((t.e1 - t.e0) * z) / H
    const zc = t.upper ? H : 0, xc = xw(zc), xk = xw(t.zk)
    const L = (x: number, z: number) => (t.xf - xk) * (z - t.zk) - (zc - t.zk) * (x - xk)
    const off = (x: number, z: number) => Math.max(0, L(x, z) / L(xc, zc)) * t.d
    const main: XY[] = t.upper ? [[t.w0, 0], [t.e0, 0], [t.e1, H], [t.xf, H], [xk, t.zk]] : [[t.xf, 0], [t.e0, 0], [t.e1, H], [t.w1, H], [xk, t.zk]]
    const fold: XY[] = [[xc, zc], [t.xf, zc], [xk, t.zk]]
    for (const [y, sy] of [[t.n, 1], [t.s, -1]] as XY[]) {
      const at = (d: number): Map3 => (x, z) => [x, y + off(x, z) + sy * d, z], out: V3 = [0, sy, 0]
      put(white, main, at(0), out); put(white, fold, at(0), out)
      const own = sy > 0 ? t.seed * 40 : t.seed * 40 + 1000
      bands.forEach(([z0, z1], i) => {
        const g = detail ? 0.1 : 0.32
        lights(win, [main, fold], at(D), out, Math.min(xw(z0), xw(z1)), Math.max(xe(z0), xe(z1)), z0 + g, z1 - g, detail ? 2.75 : 3.8, own + i)
      })
      // The two tall storeys at street level, on the sides the podium leaves free.
      if (sy * t.seed === -1 || sy * t.seed === 2) for (const [z0, z1, k] of [[0.15, G1 - 0.15, 90], [G1 + 0.15, R - 0.2, 91]]) {
        const link = t.seed === 1 ? [-1, 6.5] : [-15, -8] // the low bridge
        lights(win, [main, fold], at(D), out, xw(z0), xe(z0), z0, z1, detail ? 3 : 4, own + k, (x) => k === 91 && x > link[0] - 1 && x < link[1] + 1)
      }
      // The top storey: the bar's glass band on the south tower, taller lights on the north one.
      if (t.crown) {
        const b: XY[] = [[-60, CROWN + 0.1], [20, CROWN + 0.1], [20, H - 0.35], [-60, H - 0.35]]
        for (const r of [main, fold]) put(pale, clip(b, r), at(D), out)
        lights(win, [main, fold], at(D * 2), out, xw(H), xe(CROWN), CROWN + 0.1, H - 0.35, detail ? 2.6 : 4, own + 77, undefined, 0.8)
      } else lights(win, [main, fold], at(D), out, xw(H), xe(H), CROWN + 0.15, H - 0.5, detail ? 2.75 : 3.8, own + 77)
    }
    // The gables: lights by the corners, a zigzag of vents up the middle.
    for (const west of [true, false]) {
      const xg = west ? xw : xe, o = (z: number) => (west ? off(xw(z), z) : 0), sx = west ? -1 : 1
      const at = (d: number): Map3 => (y, z) => [xg(z) + sx * d, y, z], out: V3 = [sx, 0, 0]
      const ring: XY[] = [[t.s + o(0), 0], [t.n + o(0), 0], [t.n + o(t.zk), t.zk], [t.n + o(H), H], [t.s + o(H), H], [t.s + o(t.zk), t.zk]]
      const lower: XY[] = [ring[0], ring[1], ring[2], ring[5]], upper: XY[] = [ring[5], ring[2], ring[3], ring[4]]
      const regions = west ? [lower, upper] : [[ring[0], ring[1], ring[3], ring[4]] as XY[]]
      for (const r of regions) put(white, r, at(0), out)
      const W = t.n - t.s
      const quad = (p: Part, z0: number, z1: number, a: number, b: number, c: number, d: number, dd = D) => {
        const poly: XY[] = [[t.s + o(z0) + a, z0], [t.s + o(z0) + b, z0], [t.s + o(z1) + d, z1], [t.s + o(z1) + c, z1]]
        for (const r of regions) put(p, clip(poly, r), at(dd), out)
      }
      const g = detail ? 0.1 : 0.32
      const all = [...bands, ...(t.crown ? [] : [[CROWN, H - 0.35] as XY])]
      all.forEach(([z0, z1], i) => {
        const v = rnd(t.seed * 7 + (west ? 0 : 3), i), k = detail ? 1 : 1.35, a = z0 + g, b = z1 - g
        quad(win, a, b, 0.05, (0.9 + v * 0.8) * k, 0.05, (0.35 + v * 0.3) * k)
        quad(win, a, b, W - (0.5 + v * 0.4) * k, W - 0.05, W - (1.3 + v * 0.5) * k, W - 0.05)
        if (detail) { quad(win, a, b, 1.9 + v, 2.6 + v * 1.3, 2.3 + v * 0.6, 2.5 + v * 1.6); quad(win, a, b, W - 2.8 - v * 0.6, W - 2 - v * 0.3, W - 2.4 - v * 0.8, W - 2.1 - v * 0.8) }
        const m = W / 2, flip = i % 2 === 0, w0 = flip ? 0.65 : 0.25, w1 = flip ? 0.25 : 0.65, kk = detail ? 1 : 1.2
        quad(vent, a, b, m - w0 * kk, m + w0 * kk, m - w1 * kk, m + w1 * kk)
      })
      // Two tall storeys at the foot: blank panels, the vents, and a few small lights.
      for (const [z0, z1, y] of [[1, 4.2, W - 3.6], [G1 + 0.4, R - 2.6, 3.4]]) quad(win, z0, z1, y - 0.6, y + 0.5, y - 0.1, y + 0.5)
      quad(vent, G1 + 0.2, R - 0.2, W / 2 - 0.55, W / 2 + 0.55, W / 2 - 0.4, W / 2 + 0.4)
      if (west) for (const y of t.seed === 1 ? [5.2, 8.4] : [6, 9.6]) quad(vent, 0.02, 2.3, y - 0.55, y + 0.55, y - 0.55, y + 0.55)
      if (t.crown) {
        if (west) quad(pale, CROWN + 0.1, H - 0.35, 0.02, W - 0.02, 0.02, W - 0.02)
        else for (const [a, b] of [[0.02, 5.2], [W - 5.6, W - 0.02]]) quad(pale, CROWN + 0.1, H - 0.35, a, b, a, b)
        const n = detail ? 6 : 4
        for (let i = 0; i < n; i++) { const c = ((i + 0.5) * W) / n, q = LIGHTS[(i * 2 + 1) % 6], k = (W / n) * 0.8; if (west || c < 4.5 || c > W - 4.9) quad(win, CROWN + 0.1, H - 0.35, c + q[0] * k, c + q[1] * k, c + q[2] * k, c + q[3] * k, D * 2) }
        if (!west) quad(vent, CROWN + 0.2, H - 0.6, W / 2 - 0.65, W / 2 + 0.65, W / 2 - 0.25, W / 2 + 0.25)
      }
      // The points of light that run up the vents after dark.
      for (let i = 0; i < ROWS; i += detail ? 2 : 4) {
        const z = R + (i + 1) * ROW, y = t.s + o(z) + W / 2, r = detail ? 0.14 : 0.2, x = xg(z) + sx * D
        const p = (dx: number, dy: number, dz: number): V3 => [x + sx * dx, y + dy, z + dz]
        for (const [a, b] of [[[-r, 0], [0, r]], [[0, r], [r, 0]], [[r, 0], [0, -r]], [[0, -r], [-r, 0]]]) face(lamp, [p(0, a[0], a[1]), p(0, b[0], b[1]), p(r, 0, 0)], [sx, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2])
      }
    }
    // The flat roof behind a low white rim.
    const top: XY[] = t.upper
      ? [[t.w1, t.s + t.d], [t.xf, t.s], [t.e1, t.s], [t.e1, t.n], [t.xf, t.n], [t.w1, t.n + t.d]]
      : [[t.w1, t.s], [t.e1, t.s], [t.e1, t.n], [t.w1, t.n]]
    const k = 0.45, cx = (v: number) => (v === t.w1 ? v + k : v === t.e1 ? v - k : v), inner = top.map(([x, y], i) => [cx(x), y + (i < top.length / 2 ? k : -k)] as XY)
    top.forEach((a, i) => {
      const j = (i + 1) % top.length, b = top[j], c = inner[j], d = inner[i], z = H - 0.9
      face(white, [[...a, H], [...b, H], [...c, H], [...d, H]], [0, 0, 1])
      face(white, [[...d, H], [...c, H], [...c, z], [...d, z]], [a[1] - b[1], b[0] - a[0], 0])
    })
    plan(roof, inner, H - 0.9)
  }

  // ---------------------------------------------------------------- the two bridges
  // Both run askew over Center Boulevard, one above the other: feet on the south tower's side, then the north's.
  for (const [z0, z1, s0, s1, n0, n1] of [[4.7, 10.9, -14.6, -9.6, -0.2, 4.8], [CROWN - 0.5, H - 0.2, -14.4, -10.2, 0.4, 4.6]]) {
    const y0 = SOUTH.n, y1 = NORTH.s, high = z0 > 20
    const a: V3[] = [[s0, y0, 0], [s1, y0, 0], [n1, y1, 0], [n0, y1, 0]], lift = (z: number) => a.map(([x, y]) => [x, y, z] as V3)
    face(high ? roof : roof, lift(z1), [0, 0, 1]); face(white, lift(z0), [0, 0, -1])
    for (const [p, q, sx] of [[a[0], a[3], -1], [a[1], a[2], 1]] as [V3, V3, number][]) {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n: XY = [((q[1] - p[1]) / l) * sx, (-(q[0] - p[0]) / l) * sx]
      const at = (d: number): Map3 => (u, z) => [p[0] + ((q[0] - p[0]) * u) / l + n[0] * d, p[1] + ((q[1] - p[1]) * u) / l + n[1] * d, z]
      const ring: XY[] = [[0, z0], [l, z0], [l, z1], [0, z1]], inner: XY[] = [[0.4, z0], [l - 0.4, z0], [l - 0.4, z1], [0.4, z1]]
      put(white, ring, at(0), [...n, 0])
      lights(win, [inner], at(D), [...n, 0], 0, l, z0 + 0.7, z1 - 0.4, detail ? 2.7 : 3.6, 500 + z0 + sx)
    }
  }

  // ---------------------------------------------------------------- the podiums
  /** An upright or leaning wall from a plan line, its foot and its top given separately; lights in two storeys. */
  function wall(b0: XY, b1: XY, t0: XY, t1: XY, z0: [number, number], z1: [number, number], out: V3, seed: number | null, module = 3, from = 0, p = white) {
    const l = Math.hypot(b1[0] - b0[0], b1[1] - b0[1]), on = Math.hypot(...out)
    const at = (d: number): Map3 => (u, v) => { // u along, v up as a height
      const s = u / l, zt = z1[0] + (z1[1] - z1[0]) * s, zb = z0[0] + (z0[1] - z0[0]) * s, k = zt - zb < 1e-6 ? 0 : (v - zb) / (R - 0)
      const bx = b0[0] + (b1[0] - b0[0]) * s, by = b0[1] + (b1[1] - b0[1]) * s, tx = t0[0] + (t1[0] - t0[0]) * s, ty = t0[1] + (t1[1] - t0[1]) * s
      return [bx + (tx - bx) * k + (out[0] / on) * d, by + (ty - by) * k + (out[1] / on) * d, v]
    }
    const ring: XY[] = [[0, z0[0]], [l, z0[1]], [l, z1[1]], [0, z1[0]]]
    put(p, ring, at(0), out)
    if (seed === null) return at
    const cut: XY[] = [[0.35, z0[0]], [l - 0.35, z0[1]], [l - 0.35, Math.max(z1[1] - 0.35, 0.02)], [0.35, z1[0] - 0.35]]
    for (const [a, b, k] of [[0.15, G1 - 0.12, 0], [G1 + 0.12, R - 0.35, 1]]) if (b > from) lights(win, [cut], at(D), out, 0, l, Math.max(a, from), b, detail ? module : module * 1.35, seed + k, undefined, 1.1)
    return at
  }

  // North podium. Its north edge drops to a point on the ground: one sloping plane, folded down over the drive to the entrance.
  const SL = 0.432, Y0 = 28, zp = (y: number) => R - SL * (y - Y0)
  const eg = NORTH.e0 + ((NORTH.e1 - NORTH.e0) * R) / H // the east wall leans in one plane with the gable
  const Q: XY = [NORTH.e0, 30.9], TQ: XY = [eg, 31.27], A: XY = [-3.3, Y0], B: XY = [-29.8, 42.2], N: XY = [-39.5, 41.6], C: XY = [-39.5, 47.6], T: XY = [-51.1, 54.2], E: XY = [-40.4, Y0], F: XY = [-32.2, 13.1]
  wall([NORTH.e0, NORTH.n], Q, [eg, NORTH.n], TQ, [0, 0], [R, R], [1, 0, 0], 600)
  wall(Q, A, TQ, A, [0, 0], [R, R], [0, 1, 0], 610)
  wall(A, B, A, B, [0, 0], [R, zp(B[1])], [0.48, 0.88, 0], 620)
  // roof up to the plane's upper edge
  const tw = (z: number) => NORTH.w0 + ((NORTH.w1 - NORTH.w0) * z) / H
  plan(roof, [[eg, NORTH.n - 0.1], TQ, A, E, F, [tw(R) - 0.4, NORTH.n + 6.3], [tw(R) + 1, NORTH.n - 0.1]], R - 0.02)
  // the plane, its lights and its underside
  const P1: XY[] = [A, E, N, B], P2: XY[] = [E, T, C, N], pz = (d: number): Map3 => (x, y) => [x, y + 0.4 * d, zp(y) + 0.92 * d]
  for (const q of [P1, P2]) { put(white, q, pz(0), [0, 0.4, 0.9]); put(white, q, pz(-0.45), [0, -0.4, -0.9]) }
  const rows = detail ? 9 : 5, y9 = T[1] - 1.5
  const inset = (r: XY[]) => { const c: XY = [r.reduce((s, v) => s + v[0], 0) / 4, r.reduce((s, v) => s + v[1], 0) / 4]; return r.map(([x, y]) => [x + Math.sign(c[0] - x) * 0.35, y + Math.sign(c[1] - y) * 0.35] as XY) }
  for (let i = 0; i < rows; i++) { // lean the lights, as the plane's panels do
    const a = Y0 + 0.3 + ((y9 - Y0) * i) / rows, b = a + (y9 - Y0) / rows - (detail ? 0.25 : 0.5), m = detail ? 3.4 : 4.6
    for (let j = 0; j < 60 / m; j++) {
      const c = -56 + (j + 0.5 + rnd(i, 9) * 0.8) * m, q = LIGHTS[Math.floor(rnd(i, j, 5) * 3) + 1], k = m * 0.95
      for (const r of [P1, P2]) put(win, clip([[c + q[2] * k + 0.7, a], [c + q[3] * k + 0.7, a], [c + q[1] * k - 0.7, b], [c + q[0] * k - 0.7, b]], inset(r)), pz(D), [0, 0.4, 0.9])
    }
  }
  // edges of the slab over the drive
  for (const [a, b, n] of [[B, N, [0, 1, 0]], [N, C, [1, 0, 0]]] as [XY, XY, V3][]) face(white, [pz(0)(...a), pz(0)(...b), pz(-0.45)(...b), pz(-0.45)(...a)], n)
  // the point's own walls, inside and out
  const low = (y: number) => zp(y) - 0.45
  const wallsAt = (a: XY, b: XY, n: XY, seed: number | null, za: number, zb: number) => {
    wall(a, b, a, b, [0, 0], [za, zb], [...n, 0], seed)
    const i = 0.3, a2: XY = [a[0] - n[0] * i, a[1] - n[1] * i], b2: XY = [b[0] - n[0] * i, b[1] - n[1] * i]
    face(white, [[...a2, 0], [...b2, 0], [...b2, zb - 0.3], [...a2, za - 0.3]], [-n[0], -n[1], 0])
  }
  wallsAt(C, T, [0.49, 0.87], 630, zp(C[1]), zp(T[1]))
  // The long outer wall. The way out of the drive cuts through its first 7 m and turns the corner, under a band of lights.
  const K: XY = [lerpN(E[0], T[0], 0.25), lerpN(E[1], T[1], 0.25)], LZ = 5.2
  wallsAt(K, T, [-0.93, -0.38], 640, zp(K[1]), zp(T[1]))
  {
    const l = Math.hypot(K[0] - E[0], K[1] - E[1]), at = (d: number): Map3 => (u, v) => [E[0] + ((K[0] - E[0]) * u) / l - 0.93 * d, E[1] + ((K[1] - E[1]) * u) / l - 0.38 * d, v]
    const top = zp(K[1])
    put(white, [[0, LZ], [l, LZ], [l, top], [0, R]], at(0), [-0.93, -0.38, 0])
    put(white, [[0, LZ], [l, LZ], [l, top - 0.4], [0, R - 0.4]], at(-0.4), [0.93, 0.38, 0])
    face(white, [at(0)(0, LZ), at(0)(l, LZ), at(-0.4)(l, LZ), at(-0.4)(0, LZ)], [0, 0, -1])
    lights(win, [[[0.3, LZ], [l - 0.3, LZ], [l - 0.3, top - 0.4], [0.3, R - 0.4]]], at(D), [-0.93, -0.38, 0], 0, l, LZ + 0.35, R, detail ? 2.3 : 3.4, 645)
    face(white, [[...K, 0], [K[0] + 0.28, K[1] + 0.11, 0], [K[0] + 0.28, K[1] + 0.11, LZ], [...K, LZ]], [0.38, -0.93, 0])
  }
  // the drive's west side: posts under the plane's inner edge
  for (let i = 0; i <= (detail ? 4 : 2); i++) { const y = lerpN(E[1] + 1, C[1] - 0.3, i / (detail ? 4 : 2)); box(white, N[0] - 0.55, N[0] - 0.1, y - 0.22, y + 0.22, -0.5, low(y) + 0.1) }
  // the lintel over the way out, E to F, and the pier that ties it to the tower
  {
    const l = Math.hypot(F[0] - E[0], F[1] - E[1]), n: XY = [(F[1] - E[1]) / l, -(F[0] - E[0]) / l], z = LZ
    const at = (d: number): Map3 => (u, v) => [E[0] + ((F[0] - E[0]) * u) / l + n[0] * d, E[1] + ((F[1] - E[1]) * u) / l + n[1] * d, v]
    const ring: XY[] = [[0, z], [l, z], [l, R], [0, R]]
    put(white, ring, at(0), [...n, 0]); put(white, [[0, z], [l, z], [l, R - 0.5], [0, R - 0.5]], at(-0.5), [-n[0], -n[1], 0])
    face(white, [at(0)(0, z), at(0)(l, z), at(-0.5)(l, z), at(-0.5)(0, z)], [0, 0, -1])
    lights(win, [[[0.4, z], [l - 0.4, z], [l - 0.4, R - 0.4], [0.4, R - 0.4]]], at(D), [...n, 0], 0, l, z + 0.35, R - 0.4, detail ? 2.5 : 3.4, 650)
    const foot: XY = [NORTH.w0 - 0.4, NORTH.n + NORTH.d - 0.1], up2: XY = [tw(R) + 0.3, NORTH.n + 6.3]
    for (const [d, sy] of [[0, -1], [0.5, 1]]) face(white, [[F[0], F[1] + d, R - 0.05], [F[0], F[1] + d, z], [foot[0], foot[1] + d, 0], [foot[0] + 1.6, foot[1] + d, 0], [up2[0], up2[1] + d, R - 0.05]], [0, sy, 0])
    face(white, [[F[0], F[1], z], [F[0], F[1] + 0.5, z], [foot[0], foot[1] + 0.5, 0], [foot[0], foot[1], 0]], [-1, 0, -0.5])
    // ceiling of the way out, from the plane's upper edge to the lintel
    face(white, [[...E, R - 0.5], [...F, R - 0.5], [-29.6, 13.1, R - 0.5], [-29.8, Y0, R - 0.5]], [0, 0, -1])
  }
  // the entrance wall behind the drive: glass between leaning white fins, with a revolving door
  {
    const x = B[0], a = 13, b = B[1], at = (d: number): Map3 => (y, z) => [x - d, y, z]
    const ring: XY[] = [[a, 0], [b, 0], [b, low(b)], [Y0, low(Y0)], [a, low(Y0)]]
    put(win, ring, at(0), [-1, 0, 0])
    const n = detail ? 15 : 8
    for (let i = 0; i <= n; i++) { const y = lerpN(a + 0.4, b - 0.4, i / n), w = detail ? 0.22 : 0.4; put(white, clip([[y - w - 0.9, 0], [y + w - 0.9, 0], [y + w + 0.9, R], [y - w + 0.9, R]], ring), at(0.2), [-1, 0, 0]) }
    for (const y of [22, 30]) {
      box(white, x - 2.4, x + 0.1, y - 1.9, y + 1.9, 2.6, 3)
      box(pale, x - 2.1, x + 0.1, y - 1.6, y + 1.6, 0, 2.6)
      if (detail) for (const k of [-1.7, -0.55, 0.55, 1.7]) box(white, x - 2.3, x - 2.08, y + k - 0.09, y + k + 0.09, 0, 2.6)
    }
    face(white, [[x, b, 0], [x + 0.6, b - 0.33, 0], [x + 0.6, b - 0.33, zp(b)], [x, b, zp(b)]], [0.48, 0.88, 0])
  }

  // South podium and its wing. The sides along the Bella Center and the alley behind are plain: no photo shows them.
  {
    const s = SOUTH.s, w = -33.5, W0: XY = [w, s], W1: XY = [w, -51.2]
    wall(W1, W0, W1, W0, [0, 0], [R, R], [-1, 0, 0], 700, 2.7, 2.9)
    for (const y of [-45, -48.4]) { face(pale, [[w - D, y - 1.4, 0], [w - D, y + 1.4, 0], [w - D, y + 1.4, 2.5], [w - D, y - 1.4, 2.5]], [-1, 0, 0]); for (const k of [-1.4, 0, 1.4]) box(white, w - 0.16, w, y + k - 0.08, y + k + 0.08, 0, 2.6) }
    face(white, [[w, s, 0], [w, s, R], [-29, s, R], [-29, s, 0]], [0, 1, 0])
    const X: XY[] = [W1, [-29.8, -52.6], [-9.2, -62], [-9.4, -54.3], [62.6, -52.7]]
    for (let i = 0; i < 4; i++) wall(X[i], X[i + 1], X[i], i === 3 ? [60.8, -52.7] : X[i + 1], [0, 0], [R, R], [X[i + 1][1] - X[i][1], X[i][0] - X[i + 1][0], 0], null)
    wall([62.6, -52.7], [62.6, -26.3], [60.8, -52.7], [60.8, -26.3], [0, 0], [R, R], [1, 0, 0], 710)
    // the street front, whose west end leans out over a splayed return
    const at: Map3 = (x, z) => [x, -26.3, z], ring: XY[] = [[26.2, 0], [62.6, 0], [60.8, R], [33.4, R]]
    put(white, ring, at, [0, 1, 0])
    for (const [a, b, k] of [[0.15, G1 - 0.12, 0], [G1 + 0.12, R - 0.35, 1]]) lights(win, [[[26.7, 0], [62.1, 0], [60.3, R], [33.9, R]]], (x, z) => [x, -26.3 + D, z], [0, 1, 0], 26, 62.6, a, b, detail ? 3 : 4, 720 + k, undefined, 1.1)
    const t0: V3 = [33.4, -26.3, R], b0: V3 = [26.2, -26.3, 0], t1: V3 = [23.6, -32.4, R], b1: V3 = [23.6, -32.4, 0]
    face(white, [t0, t1, b1, b0], [-0.8, 0.6, 0])
    // Its lights fan down from the upper edge to the inner foot.
    const nudge = (p: V3): V3 => [p[0] - 0.07, p[1] + 0.05, p[2] + 0.03], on = (p: V3, q: V3, u: number): V3 => [0, 1, 2].map((i) => p[i] + (q[i] - p[i]) * u) as V3
    for (const [u, v] of [[0.14, 0.34], [0.5, 0.68], [0.82, 0.95]]) { const p = on(t0, t1, u), q = on(t0, t1, v); face(win, [on(p, b1, 0.03), on(q, b1, 0.03), on(q, b1, 0.86), on(p, b1, 0.86)].map(nudge), [-0.8, 0.6, 0]) }
    { const p = on(b0, b1, 0.3), q = on(b0, b1, 0.72); face(win, [on(p, t0, 0.03), on(q, t0, 0.03), on(q, t0, 0.8), on(p, t0, 0.8)].map(nudge), [-0.8, 0.6, 0]) }
    wall([19.9, -41.6], [23.6, -32.4], [19.9, -41.6], [23.6, -32.4], [0, 0], [R, R], [-0.93, 0.37, 0], 730)
    face(white, [[16, -41.6, 0], [19.9, -41.6, 0], [19.9, -41.6, R], [13.5, -41.6, R]], [0, 1, 0])
    plan(roof, [[w, s + 0.1], W1, X[1], X[2], X[3], [60.8, -52.7], [60.8, -26.3], [33.4, -26.3], [23.6, -32.4], [19.9, -41.6], [15, -41.6], [15, s + 0.1]], R - 0.02)
  }

  // Everything stands FOOT up on the street; upright walls carry on down to the bottom of the pit.
  for (const p of [white, win, pale, vent, roof, lamp]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT
  const thin = (a: XY, b: XY): XY[] => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [((b[1] - a[1]) / l) * 0.3, (-(b[0] - a[0]) / l) * 0.3]; return [a, b, [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]] }
  const S = SOUTH, M = NORTH, bases: XY[][] = [
    [[S.w0, S.s], [S.e0, S.s], [S.e0, S.n], [S.w0, S.n]],
    [[M.w0, M.s + M.d], [M.xf, M.s], [M.e0, M.s], [M.e0, 30.9], A, B, [B[0], 13.1], [M.w0, M.n + M.d]],
    thin(T, C), thin(K, T),
    [[-33.5, S.s], [-33.5, -51.2], [-29.8, -52.6], [-9.2, -62], [-9.4, -54.3], [62.6, -52.7], [62.6, -26.3], [26.2, -26.3], [23.6, -32.4], [19.9, -41.6], [16, -41.6], [16, S.s]],
  ]
  for (const r of bases) white.loft([r.map(([x, y]) => [x, y, 0] as V3), r.map(([x, y]) => [x, y, FOOT] as V3)])

  ship('AC Hotel Bella Sky', detail ? 'copenhagen-bella-sky.detail' : 'copenhagen-bella-sky', [
    { part: white, material: finish('white-aluminium', 0xf3f2ed, 0.6) },
    { part: win, material: { ...PALETTE.window, color: 0x4f6f7c } },
    { part: pale, material: windowVariant(2, 0x86aeb0) },
    { part: vent, material: finish('vent-grey', 0xb4b0a5) },
    { part: roof, material: PALETTE.roof },
    { part: lamp, material: { name: 'lamp', color: 0xd9d6cc, roughness: 0.6 } },
  ], { bearing: 14.4, osm: 'way/178572487', height: 76.5 }, detail ? 40000 : 5000, detail ? 1_500_000 : 250_000)
}
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t

if (import.meta.main) { build(false); build(true) }
