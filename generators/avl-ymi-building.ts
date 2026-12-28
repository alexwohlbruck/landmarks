/**
 * Young Men's Institute Building (YMI Cultural Center), 39 South Market
 * Street, Asheville (Richard Sharp Smith for George Vanderbilt, 1892-1893) —
 * original procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-ymi-building.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres; catalog bearing 358, so South Market Street
 * faces -x and Eagle Street +y. Anchor = centroid of OSM way/490614747.
 *
 * What makes it recognisable: tan pebbledash walls with toothed red-brick
 * quoins and window surrounds; the three-storey centre rising through the
 * long red hipped roof; the round brick arch of the entrance; dark green
 * shopfronts under a tiled pent roof that turns the chamfered street corner;
 * deep bracketed eaves; the tall shouldered brick chimney.
 *
 * Evidence
 * - OSM: way/490614747, a four-cornered outline whose ends follow the skewed
 *   streets. It covers this building only; way/1336897922 (Asheville Supply)
 *   and way/1336897926 are neighbours.
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 0.5 m grid, moved 1.5 m north
 *   onto the outline. y = 0 is 2.2 m over its ground_min, the ground at the
 *   south-west corner; the street climbs to 2.2 at the north-west corner.
 *   Measured: eaves 9.8, ridge 15.5, roof pitch 0.69, hips at both ends;
 *   centre eave 12.8 and ridge 16.5, from y 0 to 10.6; chimney 17.3 and the
 *   lower stack beside it 15.4; small dormers north of the centre (12.8) and
 *   on the east slope (13).
 * - USGS NAIP aerial: hips, roof colour, chimney and dormer positions.
 * - Estimated from the photos, scaled to the lidar heights: every opening,
 *   quoin, pier, shopfront, pent roof and bracket.
 * - Look-only references: none.
 *
 * Photos (evidence)
 * - Warren LeMay, "YMI Cultural Center, Asheville, NC", CC0, Commons files
 *   (46019883754), (46019883934), (46019884164), (46019884334),
 *   (46691724932), (46691725072), (46691725182), (46691725292),
 *   (46691725422):
 *   https://commons.wikimedia.org/wiki/File:YMI_Cultural_Center,_Asheville,_NC_(46019883934).jpg
 * - Upstateherd, "Young Men's Institute Building.jpg", CC BY-SA 4.0:
 *   https://commons.wikimedia.org/wiki/File:Young_Men%27s_Institute_Building.jpg
 * - Karen D. Hoffman, "Young Mens Institute Building 01.JPG" and "02.JPG",
 *   CC BY-SA 3.0:
 *   https://commons.wikimedia.org/wiki/File:Young_Mens_Institute_Building_01.JPG
 * - PunkToad, "Eagle Street, Downtown Asheville 2013.jpg", CC BY 2.0 (dusk:
 *   lamps under the eaves and lit shopfronts):
 *   https://commons.wikimedia.org/wiki/File:Eagle_Street,_Downtown_Asheville_2013.jpg
 *
 * Doubts: no photo shows the east (garden) side, so it is plain brick, and
 * its dormer, known only from the lidar, is plain too. The south wall is
 * plain brick in the photos. The red awning over the door in one later photo
 * is left out: the others show the bare arch.
 *
 * The wall helpers exported here are also used by avl-trinity-episcopal-church.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type P2 = [number, number]

/** A planar convex polygon, wound to face `n`. */
export function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  pts = pts.filter((a, i) => { const b = pts[(i + 1) % pts.length]; return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 1e-6 })
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** A convex counter-clockwise plan, extruded, with its top. */
export function prism(p: Part, P: P2[], z0: number, z1: number, bottom = false, top = true) {
  P.forEach((a, i) => {
    const b = P[(i + 1) % P.length]
    face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [b[1] - a[1], a[0] - b[0], 0])
  })
  if (top) face(p, P.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (bottom) face(p, P.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
export const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) =>
  prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, bottom)

/** A wall seen from outside: u runs right from its left corner `a`, z up, d outward. */
export class Wall {
  l: number; t: P2; n: P2
  constructor(public a: P2, public b: P2) {
    this.l = Math.hypot(b[0] - a[0], b[1] - a[1])
    this.t = [(b[0] - a[0]) / this.l, (b[1] - a[1]) / this.l]
    this.n = [this.t[1], -this.t[0]]
  }
  at(u: number, z: number, d = 0): V3 {
    return [this.a[0] + this.t[0] * u + this.n[0] * d, this.a[1] + this.t[1] * u + this.n[1] * d, z]
  }
  /** A convex shape on the wall, `d` proud of it, with sides from `from` when it is thick enough to need them. */
  put(p: Part, s: P2[], d = 0, from = 0) {
    face(p, s.map(([u, z]) => this.at(u, z, d)), [...this.n, 0])
    if (d - from < 0.08) return
    let area = 0
    s.forEach((a, i) => { const b = s[(i + 1) % s.length]; area += a[0] * b[1] - a[1] * b[0] })
    const k = Math.sign(area)
    s.forEach((a, i) => {
      const b = s[(i + 1) % s.length], du = (b[1] - a[1]) * k, dz = (a[0] - b[0]) * k
      face(p, [this.at(a[0], a[1], from), this.at(b[0], b[1], from), this.at(b[0], b[1], d), this.at(a[0], a[1], d)], [this.t[0] * du, this.t[1] * du, dz])
    })
  }
  rect(p: Part, u0: number, u1: number, z0: number, z1: number, d = 0, from = 0) { this.put(p, rect(u0, u1, z0, z1), d, from) }
}
export const rect = (u0: number, u1: number, z0: number, z1: number): P2[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]

const ID = 'avl-ymi-building'
const EAVE = 9.8, PITCH = 0.69, OVER = 0.75
const C = { y0: 0.75, y1: 9.9, eave: 12.8 } // the three-storey centre
// Wall corners: the OSM outline is the roof's edge near enough; the walls stand inside it.
const NW: P2 = [-7.58, 17.2], NE: P2 = [7.85, 20.6], SE: P2 = [7.8, -16.95], SW: P2 = [-7.98, -21.08]

type Plane = [number, number, number] // z = a x + b y + c
const planeFrom = (w: Wall, out: number): Plane => { // rises inward from the eave line, `out` past the wall
  const a = -w.n[0] * PITCH, b = -w.n[1] * PITCH, p = w.at(0, 0, out)
  return [a, b, EAVE - a * p[0] - b * p[1]]
}
const meet = (A: Plane, B: Plane, D: Plane): V3 => {
  const a = A[0] - B[0], b = A[1] - B[1], e = B[2] - A[2], c = A[0] - D[0], d = A[1] - D[1], f = D[2] - A[2], q = a * d - b * c
  const x = (e * d - b * f) / q, y = (a * f - e * c) / q
  return [x, y, A[0] * x + A[1] * y + A[2]]
}

function build(det: boolean) {
  const m = { brick: new Part(), pebble: new Part(), tile: new Part(), green: new Part(), trim: new Part(), window: new Part() }
  const W = new Wall(NW, SW), N = new Wall(NE, NW), E = new Wall(SE, NE), S = new Wall(SW, SE)

  // ---- helpers on a wall
  /** A vertical brick strip whose free edges are toothed close up. */
  const quoin = (w: Wall, u0: number, u1: number, z0: number, z1: number, left: boolean, right: boolean, d = 0.05) => {
    w.rect(m.brick, u0, u1, z0, z1, d)
    if (!det) return
    const n = Math.max(1, Math.round((z1 - z0) / 0.42)), h = (z1 - z0) / n
    for (let i = 0; i < n; i += 2) {
      if (left) w.rect(m.brick, u0 - 0.13, u0, z0 + i * h, z0 + (i + 1) * h, d)
      if (right) w.rect(m.brick, u1, u1 + 0.13, z0 + i * h, z0 + (i + 1) * h, d)
    }
  }
  const pane = (w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, rail = true) => {
    if (det) w.rect(m.green, u0 - 0.07, u1 + 0.07, z0, z1 + 0.07, d + 0.02)
    w.rect(m.window, u0, u1, z0 + 0.02, z1, d + 0.045)
    if (det && rail) w.rect(m.green, u0, u1, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, d + 0.07)
  }
  /** Sash windows sharing one brick surround and one pale sill. */
  const group = (w: Wall, ws: P2[], z0: number, z1: number, o: { side?: number; head?: number; d?: number; rail?: boolean } = {}) => {
    const { side = 0.42, head = 0.42, d = 0, rail = true } = o
    const a = ws[0][0], b = ws[ws.length - 1][1]
    quoin(w, a - side, b + side, z0 - 0.02, z1 + head, true, true, d + 0.05)
    for (const [u0, u1] of ws) pane(w, u0, u1, z0, z1, d + 0.05, rail)
    w.rect(m.trim, a - 0.2, b + 0.2, z0 - 0.2, z0, d + 0.18)
  }
  /** Dark green shopfront: knee panels, plate glass between posts, a row of small transom lights. */
  const shop = (w: Wall, u0: number, u1: number, g: number, top: number, n: number, door = -1) => {
    w.rect(m.green, u0, u1, g, top, 0.05)
    const k = (u1 - u0) / n, sill = g + 0.7, mid = top - 0.95
    for (let i = 0; i < n; i++) {
      const a = u0 + i * k + 0.1, b = u0 + (i + 1) * k - 0.1
      if (i === door) {
        const c = (a + b) / 2, h = Math.min((b - a) / 2, 0.95)
        for (const s of [-1, 1]) w.rect(m.window, c + (s < 0 ? -h : 0.12), c + (s < 0 ? -0.12 : h), g + 0.55, mid - 0.2, 0.09)
      } else w.rect(m.window, a, b, sill, mid, 0.09)
      const q = det ? 3 : 1
      for (let j = 0; j < q; j++) w.rect(m.window, a + ((b - a) * j) / q + (j ? 0.05 : 0), a + ((b - a) * (j + 1)) / q - (j < q - 1 ? 0.05 : 0), mid + 0.2, top - 0.1, 0.09)
      if (det && i !== door) w.rect(m.green, a + 0.1, b - 0.1, g + 0.12, sill - 0.16, 0.1)
    }
  }
  /** A tiled pent roof from its lip at `lo` up to `hi` at the walls. A middle wall is a chamfer of the lip only: its tiles rise to the corner. */
  const pent = (walls: Wall[], ends: [number, number], lo: number, hi: number, out: number) => {
    // corner points at the wall and at the lip, mitred between consecutive walls
    const lip = (i: number): P2 => {
      const A = walls[i - 1], B = walls[i]
      const p = A.at(0, 0, out), q = B.at(0, 0, out), D = A.t[0] * B.t[1] - A.t[1] * B.t[0]
      const s = ((q[0] - p[0]) * B.t[1] - (q[1] - p[1]) * B.t[0]) / D
      return [p[0] + A.t[0] * s, p[1] + A.t[1] * s]
    }
    walls.forEach((w, i) => {
      const first = i === 0, last = i === walls.length - 1
      const xy = (v: V3): P2 => [v[0], v[1]]
      const a0 = first ? xy(w.at(ends[0], 0)) : i === 1 ? walls[0].b : w.a, a1 = first ? xy(w.at(ends[0], 0, out)) : lip(i)
      const b0 = last ? xy(w.at(ends[1], 0)) : i === walls.length - 2 ? walls[i + 1].a : w.b, b1 = last ? xy(w.at(ends[1], 0, out)) : lip(i + 1)
      const n: V3 = [w.n[0], w.n[1], 0]
      face(m.tile, [[...a1, lo], [...b1, lo], [...b0, hi], [...a0, hi]], [n[0], n[1], 1])
      face(m.green, [[...a1, lo - 0.2], [...b1, lo - 0.2], [...b1, lo], [...a1, lo]], n)
      face(m.green, [[...a1, lo - 0.2], [...b1, lo - 0.2], [...b0, lo - 0.2], [...a0, lo - 0.2]], [0, 0, -1])
      if (first) face(m.green, [[...a0, lo - 0.2], [...a1, lo - 0.2], [...a1, lo], [...a0, hi]], [-w.t[0], -w.t[1], 0])
      if (last) face(m.green, [[...b0, lo - 0.2], [...b1, lo - 0.2], [...b1, lo], [...b0, hi]], [w.t[0], w.t[1], 0])
    })
  }
  const bracket = (w: Wall, u: number, z: number, out: number, h = 0.34) => {
    const a = u - 0.07, b = u + 0.07
    for (const [q, s] of [[a, -1], [b, 1]]) face(m.green, [w.at(q, z), w.at(q, z - h), w.at(q, z - 0.12, out), w.at(q, z, out)], [s * w.t[0], s * w.t[1], 0])
    face(m.green, [w.at(a, z - h), w.at(b, z - h), w.at(b, z - 0.12, out), w.at(a, z - 0.12, out)], [w.n[0], w.n[1], -1])
    face(m.green, [w.at(a, z - 0.12, out), w.at(b, z - 0.12, out), w.at(b, z, out), w.at(a, z, out)], [w.n[0], w.n[1], 0])
  }
  const brackets = (w: Wall, u0: number, u1: number, z: number, out: number) => {
    if (!det) return
    const n = Math.round((u1 - u0) / 0.8)
    for (let i = 0; i <= n; i++) bracket(w, u0 + ((u1 - u0) * i) / n, z, out)
  }

  // ---- the body. Market Street in three lengths: corner shop, centre, south wing
  const uC0 = NW[1] - C.y1, uC1 = NW[1] - C.y0, uD = 21.35 // centre edges; the downpipe where the south shops begin
  const CUT = 1.55, TOP = EAVE + 0.12, NP = 6.75, SP = 5.45 // chamfer; wall tops; where the pent roofs meet the walls
  const cw = W.at(CUT, 0), cn = N.at(N.l - CUT, 0)
  const K = new Wall([cn[0], cn[1]], [cw[0], cw[1]]) // the chamfered corner entrance
  N.rect(m.brick, 0, N.l - CUT, 0, NP); N.rect(m.pebble, 0, N.l, NP, TOP)
  K.rect(m.brick, 0, K.l, 0, NP)
  W.rect(m.brick, CUT, uC0, 0, NP); W.rect(m.pebble, 0, uC0, NP, TOP)
  face(m.green, [[...NW, 5.8], [cn[0], cn[1], 5.8], [cw[0], cw[1], 5.8]], [0, 0, -1])
  W.rect(m.brick, uC1, uD, 0, 1.55); W.rect(m.pebble, uC1, uD, 1.55, TOP)
  W.rect(m.brick, uD, W.l, 0, SP); W.rect(m.pebble, uD, W.l, SP, TOP)
  S.rect(m.brick, 0, S.l, 0, TOP); E.rect(m.brick, 0, E.l, 0, TOP)

  // ---- the main roof: four planes over the skewed plan
  const eN = new Wall(NE, NW), out = { w: OVER, n: OVER, e: 0.6, s: 0.15 }
  const pw = planeFrom(W, out.w), pn = planeFrom(eN, out.n), pe = planeFrom(E, out.e), ps = planeFrom(S, out.s)
  const flat: Plane = [0, 0, EAVE]
  const c = { nw: meet(pw, pn, flat), ne: meet(pe, pn, flat), se: meet(pe, ps, flat), sw: meet(pw, ps, flat), rn: meet(pw, pe, pn), rs: meet(pw, pe, ps) }
  const up: V3 = [0, 0, 1]
  // The street slope is cut where the centre rises through it, so no eave crosses the centre's front.
  const onW = (x: number, y: number): V3 => [x, y, pw[0] * x + pw[1] * y + pw[2]]
  const cut = (a: V3, b: V3, y: number): V3 => { const t = (y - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t, y, a[2] + (b[2] - a[2]) * t] }
  const e1 = cut(c.nw, c.sw, C.y1), e0 = cut(c.nw, c.sw, C.y0), k1 = cut(c.rn, c.rs, C.y1), k0 = cut(c.rn, c.rs, C.y0)
  face(m.tile, [c.nw, e1, k1, c.rn], up); face(m.tile, [e0, c.sw, c.rs, k0], up); face(m.tile, [onW(-7, C.y1), onW(-7, C.y0), k0, k1], up)
  for (const [e, s] of [[e1, -1], [e0, 1]] as [V3, number][]) { // the cut ends of the eave
    const w = onW(-7.2, e[1])
    face(m.green, [[e[0], e[1], EAVE - 0.22], e, w, [w[0], w[1], EAVE - 0.22]], [0, s, 0])
  }
  face(m.tile, [c.ne, c.se, c.rs, c.rn], up)
  face(m.tile, [c.nw, c.ne, c.rn], up); face(m.tile, [c.sw, c.se, c.rs], up)
  const ring: [V3, V3, P2][] = [[c.nw, e1, W.n], [e0, c.sw, W.n], [c.sw, c.se, S.n], [c.se, c.ne, E.n], [c.ne, c.nw, N.n]]
  for (const [a, b, n] of ring) face(m.green, [a, b, [b[0], b[1], EAVE - 0.22], [a[0], a[1], EAVE - 0.22]], [...n, 0])
  const soffit = (P: V3[]) => face(m.green, P.map((v) => [v[0], v[1], EAVE - 0.22] as V3), [0, 0, -1])
  const h1 = cut(c.ne, c.se, C.y1), h0 = cut(c.ne, c.se, C.y0)
  soffit([c.nw, e1, h1, c.ne]); soffit([e0, c.sw, c.se, h0]); soffit([h1, [7, C.y1, 0], [7, C.y0, 0], h0])
  brackets(N, 0.3, N.l - 0.1, EAVE - 0.22, OVER - 0.1)
  brackets(W, 0.1, uC0 - 0.5, EAVE - 0.22, OVER - 0.1)
  brackets(W, uC1 + 0.5, W.l - 0.3, EAVE - 0.22, OVER - 0.1)

  // ---- the centre: a taller block with its own hipped roof
  const xw = Math.min(W.at(uC0, 0)[0], W.at(uC1, 0)[0]) - 0.12
  const F = new Wall([xw, C.y1], [xw, C.y0])
  const cTop = C.eave + 0.1, xe = 3
  F.rect(m.brick, 0, F.l, 0, 2.15); F.rect(m.pebble, 0, F.l, 2.15, cTop)
  for (const [y, s] of [[C.y1, 1], [C.y0, -1]]) face(m.brick, [[xw, y, 0], [xe, y, 0], [xe, y, cTop], [xw, y, cTop]], [0, s, 0])
  const ex0 = xw - OVER, ey0 = C.y0 - OVER, ey1 = C.y1 + OVER, half = (ey1 - ey0) / 2, ym = (ey0 + ey1) / 2
  const rz = C.eave + half * PITCH, rx0 = ex0 + half, rx1 = -1, ex1 = rx1 + half
  const r0: V3 = [rx0, ym, rz], r1: V3 = [rx1, ym, rz]
  const q: V3[] = [[ex0, ey0, C.eave], [ex1, ey0, C.eave], [ex1, ey1, C.eave], [ex0, ey1, C.eave]]
  face(m.tile, [q[0], q[1], r1, r0], up); face(m.tile, [q[3], q[2], r1, r0], up); face(m.tile, [q[0], q[3], r0], up); face(m.tile, [q[1], q[2], r1], up)
  prism(m.green, q.map((v) => [v[0], v[1]] as P2), C.eave - 0.24, C.eave, true, false)
  brackets(F, 0.1, F.l - 0.1, C.eave - 0.24, OVER - 0.1)
  // quoins, windows, the arched door
  quoin(F, 0, 0.5, 0, C.eave - 0.24, false, true); quoin(F, F.l - 0.5, F.l, 0, C.eave - 0.24, true, false)
  group(F, [[0.9, 1.65], [2, 2.75], [3.1, 3.85]], 10.85, 12.05, { side: 0.3, head: 0.3 })
  group(F, [[5.3, 6.05], [6.4, 7.15], [7.5, 8.25]], 10.85, 12.05, { side: 0.3, head: 0.3 })
  group(F, [[1.75, 3.05]], 6.75, 8.75, { side: 0.45 }); group(F, [[6.25, 7.55]], 6.75, 8.75, { side: 0.45 })
  group(F, [[1.4, 3.25]], 4.05, 4.95, { side: 0.42, rail: false })
  const dc = 6.9, dg = 1.35, sp = 4.05, r = 0.95, R = 1.45, seg = det ? 12 : 8
  const arc = (rad: number): P2[] => Array.from({ length: seg + 1 }, (_, i) => { const t = (Math.PI * i) / seg; return [dc + rad * Math.cos(t), sp + rad * Math.sin(t)] })
  F.put(m.brick, [[dc - R, dg], [dc + R, dg], ...arc(R)], 0.12)
  if (det) for (let z = 2.2; z < sp; z += 0.84) { F.rect(m.brick, dc - R - 0.13, dc - R, z, z + 0.42, 0.05); F.rect(m.brick, dc + R, dc + R + 0.13, z, z + 0.42, 0.05) }
  F.rect(m.green, dc - r, dc + r, dg, sp, 0.15)
  F.put(m.window, arc(r - 0.06).map(([u, z]) => [u, z + 0.08] as P2), 0.15)
  if (det) {
    for (const s of [-1, 1]) { F.rect(m.window, dc + s * 0.47 - 0.3, dc + s * 0.47 + 0.3, 3.0, 3.75, 0.18); F.put(m.green, s < 0 ? [[dc - 0.04, sp + 0.08], [dc + 0.04, sp + 0.08], [dc - 0.5, sp + 0.8], [dc - 0.57, sp + 0.75]] : [[dc - 0.04, sp + 0.08], [dc + 0.04, sp + 0.08], [dc + 0.57, sp + 0.75], [dc + 0.5, sp + 0.8]], 0.18) }
    F.rect(m.trim, 4.0, 5.3, 4.2, 4.6, 0.12) // the name board
    F.rect(m.trim, dc - r - 0.1, dc + r + 0.1, dg - 0.15, dg, 0.3)
    F.rect(m.green, 0.62, 0.74, 2.0, 9.6, 0.12) // downpipe
  }
  // chimney with its shoulders, and the lower vented stack beside it
  box(m.brick, -7.1, -3.9, 0.05, 1.65, 9.5, 15.6)
  {
    const lo: V3[] = [[-7.1, 0.05, 15.6], [-3.9, 0.05, 15.6], [-3.9, 1.65, 15.6], [-7.1, 1.65, 15.6]], hi: V3[] = [[-6.6, 0.15, 17.25], [-4.4, 0.15, 17.25], [-4.4, 0.85, 17.25], [-6.6, 0.85, 17.25]]
    m.brick.loft([lo, hi]); m.brick.cap(hi, true)
    box(m.brick, -5.8, -5.2, 0.25, 0.75, 17.25, 17.55)
  }
  box(m.brick, -4.3, -2.6, -1.7, -0.4, 11, 15.4)
  if (det) for (const y of [-1.4, -0.95]) new Wall([-4.3, -0.4], [-4.3, -1.7]).rect(m.window, -0.4 - y - 0.3, -0.4 - y, 14.7, 14.95, 0.03)

  // the flat-topped dormer in the angle north of the centre, and the one on the garden side
  box(m.brick, -5.7, -3.5, C.y1 - 0.1, 12, 11, 12.6)
  const D = new Wall([-5.7, 12], [-5.7, C.y1])
  D.rect(m.green, 0, D.l, 11.3, 12.6, 0.04)
  if (det) for (let i = 0; i < 4; i++) D.rect(m.window, 0.12 + i * 0.33, 0.38 + i * 0.33, 11.95, 12.45, 0.07)
  else D.rect(m.window, 0.12, 1.4, 11.95, 12.45, 0.07)
  box(m.green, -6.2, -3.4, C.y1 - 0.1, 12.3, 12.6, 12.8, true); box(m.tile, -6.1, -3.4, C.y1 - 0.1, 12.2, 12.8, 12.88)
  box(m.brick, 3.6, 7.2, 8.9, 12.2, 10, 12.7); box(m.green, 3.3, 7.6, 8.6, 12.5, 12.7, 12.88, true); box(m.tile, 3.4, 7.5, 8.7, 12.4, 12.88, 12.96)

  // ---- the corner shop: upper windows, quoins, shopfronts, pent roof
  const zq = EAVE - 0.22
  quoin(W, 0, 0.5, NP, zq, false, true); quoin(W, uC0 - 0.55, uC0 - 0.02, NP, zq, true, false)
  group(W, [[1.75, 3]], 7.1, 9.1); group(W, [[4.75, 6]], 7.1, 9.1)
  quoin(N, N.l - 0.5, N.l, NP, zq, true, false); quoin(N, 0, 0.5, NP, zq, false, true)
  const nv = (v: number) => N.l - v // measured from the street corner
  group(N, [[nv(5.8), nv(4.6)], [nv(4), nv(2.8)]], 7.1, 9.1)
  group(N, [[nv(13), nv(11.8)], [nv(11.2), nv(10)]], 7.1, 9.1)
  const NL = 5.95, g = 2.35
  shop(W, CUT + 0.1, uC0 - 0.75, g, NL, det ? 4 : 2)
  shop(K, 0.1, K.l - 0.1, g, NL, 1, 0)
  shop(N, nv(7.7), nv(CUT + 0.1), g, NL, det ? 4 : 2); shop(N, nv(15.3), nv(9.2), g, NL, 3, 1)
  const lipN = N.at(N.l - 0.4, 0), lipW = W.at(0.4, 0)
  pent([N, new Wall([lipN[0], lipN[1]], [lipW[0], lipW[1]]), W], [0, uC0], NL + 0.05, NP + 0.12, 0.85)
  // ---- the south wing: paired windows by the centre, then two shops
  const M0 = uC1 + 0.02
  quoin(W, M0, M0 + 0.45, 1.55, zq, false, true)
  const mid: P2[] = [[uC1 + 1.2, uC1 + 2.35], [uC1 + 2.75, uC1 + 3.9]]
  group(W, mid, 6.05, 8.4, { side: 0.38 }); group(W, mid, 1.95, 3.8, { side: 0.38 })
  const sv = (v: number) => W.l - v
  quoin(W, W.l - 0.5, W.l, SP, zq, true, false)
  group(W, [[sv(13), sv(11.8)], [sv(11.1), sv(9.9)]], 6.05, 8.5); group(W, [[sv(5.6), sv(4.4)], [sv(3.7), sv(2.5)]], 6.05, 8.5)
  shop(W, sv(15.9), sv(8.5), 0.55, 4.55, 3, 1); shop(W, sv(7.1), sv(1), 0.3, 4.55, 3, 1)
  pent([W], [uD, W.l], 4.65, SP + 0.12, 0.85)
  if (det) {
    W.rect(m.green, uD - 0.16, uD - 0.04, 0.8, zq, 0.12)
    for (const v of [16.4, 7.8, 0.5]) bracket(W, sv(v), 4.45, 0.7, 0.6)
    for (const v of [15.5, 8.45, 1.75]) bracket(N, nv(v), NL - 0.15, 0.7, 0.6)
    bracket(W, uC0 - 0.4, NL - 0.15, 0.7, 0.6)
  }
  return m
}

export async function save(id: string, name: string, det: boolean, parts: { part: Part; material: MaterialSpec }[], anchor: P2, bearing: number, height: number) {
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor, bearing, height })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000], file = `${id}${det ? '.detail' : ''}`
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > maxT || glb.length > maxB) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
}
if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save(ID, 'YMI Building', det, [
    { part: m.brick, material: finish('ymi-brick', 0xb9604a) },
    { part: m.pebble, material: finish('pebbledash', 0xcab690) },
    { part: m.tile, material: finish('red-roof', 0xa5675a) },
    { part: m.green, material: finish('shopfront-green', 0x4a625c) },
    { part: m.trim, material: PALETTE.trim },
    { part: m.window, material: PALETTE.window },
  ], [35.5938326, -82.5500439], 358, 17.55)
}
