/**
 * Fünf-Giebel-Haus, Rostock: the 1986 GDR housing and shop block on the
 * north side of Universitätsplatz, Universitätsplatz 8 and Kröpeliner
 * Straße 8-10: five brick houses in a "neo-Hanseatic" row, each with a tall
 * flat-topped gable of its own design, and a white rendered corner house
 * under a steep tile roof at the west end. Original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-fuenf-giebel-haus.ts
 *
 * Writes two levels of detail in the same frame:
 *  - models/rostock-fuenf-giebel-haus.glb, the low model;
 *  - models/rostock-fuenf-giebel-haus.detail.glb, drawn from zoom 17: frames
 *    with their thickness and transoms, the dark glazed courses of the fifth
 *    house, the dormers' lights, the terracotta cat on the fourth gable.
 *
 * Frame: x east, y north, z up, metres, turned by the bearing; origin at the
 * area centroid of the two OSM outlines; z 0 the lowest ground under the
 * footprint (the square slopes about 0.5 m, highest in the west).
 *
 * One model: OSM draws the row as way/34479561 (the corner house and the
 * three western gables) and way/34479525 (the two eastern gables, No. 8);
 * they share a party wall, so both are drawn here. Left out: the white
 * corner house at the east end (Universitätsplatz 7, way/34479595), a
 * separate building with its own address and design, and the flat-roofed
 * courtyard block behind (way/34479486), which stands apart.
 *
 * Evidence (open only):
 *  - OSM ways 34479561 and 34479525 (outline, front steps), node/1312765083
 *    (name, address, wikidata Q138510164).
 *  - GeoBasis-DE/M-V DOM1 and DGM (© GeoBasis-DE/M-V 2024, attribution
 *    required), read on a 1 m grid in the model frame: ridge plateaus of
 *    21.3 m, 4-5 m wide, behind each gable; 19.2 m between them; every front
 *    about 1 m forward of its western neighbour; the corner house's eaves on
 *    y -4.5, its roof rising to 18.7 m within 2.7 m.
 *  - GeoBasis-DE/M-V digital orthophoto 2024 (roof layout).
 *  - Photos on Wikimedia Commons: Schiwago, "Rostock Universitaetsplatz
 *    2011-02-12" (CC BY 2.5), the whole south front square on, full size;
 *    Darkone, "Rostock Fünfgiebelhaus 1" (CC BY-SA 2.5) from the south-east;
 *    Jörg Blobelt, "19860909040NR Rostock Universitätsplatz Fünfgiebelhaus",
 *    "19860909060NR", "19860909100NR" and "19860909140NR Rostock Kröpeliner
 *    Straße 8-10 Fünfgiebelhaus" and "19860909150NR Rostock Pädagogienstraße
 *    Ecke Kröpeliner Straße" (CC BY-SA 4.0): the bays, the corner house from
 *    the street corner, the striped east flank; Ra Boe, "Rostock 2010 -
 *    Fünfgiebelhaus - by-RaBoe 003" (CC BY-SA 3.0 de); Jürgen Sindermann,
 *    Bundesarchiv Bild 183-1986-0502-011 (CC BY-SA 3.0 de), the fifth gable
 *    and its corner arcade from above.
 *
 * Measured from Schiwago's photo, house by house (it is a stitched panorama,
 * so each house is scaled on its own OSM front width, about 39 px a metre,
 * heights from its own foot): every window column, bay, strip, slot and
 * gable edge in UNITS. West to east:
 *  1 bay left, pair, single; plain slot window; green panel in the slot.
 *  2 triple between dark quoins, round heads over it; hung lantern window.
 *  3 bay left, pair under a green round head, single; slot window.
 *  4 white window panels between bundles of three thin white strips; hung
 *    lantern with the cat over it; the tallest gable.
 *  5 tall bay under a half spire, pair under a white round head, single;
 *    dark glazed courses; an arcade on a round column at its corner.
 * Between the gables small terraces lie in front of set-back strip windows.
 * Doubts: the courtyard side is not seen in any open photo (windows there
 * are guesses); gable tops 22.3-24.0 m are photo-scaled, to about 0.4 m; the
 * shop fronts behind the trees are simplified; the corner house's pavilion
 * is drawn as in 1986, its present glazing partly hidden.
 */
import { closed } from './close-backs'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { triangulate, type XY } from './chi-aon-center'
import { walls, cap, face, ccw } from './munich-frauenkirche'
import { writeLods, fac, boxF, type Fac } from './frankfurt-roemer'

const ID = 'rostock-fuenf-giebel-haus'
const BEARING = -4.5
const ZB = 16.7 // top of the full walls: the terraces between the gables (photo, DOM)
const ZE = 18.0 // eaves of the roofs, over the set-back strip windows
const ZV = 19.2 // the cross roofs between the gables (DOM)
const ZR = 21.3 // the ridge plateaus behind the gables (DOM)
const FL = [5.3, 8.13, 10.96, 13.8] // sills of the four full storeys
const WH = 1.75 // window height
const ATTIC = 16.65 // sill of the window row in the gables
const GT = 0.5 // thickness of the free-standing gable wall
const SET = 1.3 // how far the strip windows stand back

/** Plates, then glass, stand off the wall by these: 6 cm or more apart, so nothing flickers. */
const O1 = 0.07, O2 = 0.14

type Span = [number, number]
/**
 * One of the five houses. All s are metres from its west edge, read off the rectified photo.
 * top: the flat top; foot: where the sloping edges reach the terraces; slot: the notch at the top.
 */
type Unit = {
  x0: number; x1: number; yf: number; yb: number; zt: number
  top: Span; foot: Span; slot: Span; small: Span
  oriel?: { s: Span; rows: number; spire?: boolean }
  triple?: Span; white?: boolean
  mid: Span; midHead: 'none' | 'white' | 'green' | 'lintel'; side: Span
  lantern?: Span // z of the hanging lantern window in the slot
  slotWin?: Span // z of the plain window in the slot
  quoins: Span[]
}
const UNITS: Unit[] = [
  { x0: -19.0, x1: -9.7, yf: -5.5, yb: 8.4, zt: 22.3, top: [1.45, 6.3], foot: [0.1, 8.1], slot: [3.4, 4.1], small: [1.85, 2.5],
    oriel: { s: [0.26, 2.23], rows: 3 }, mid: [4.6, 6.47], midHead: 'lintel', side: [7.6, 8.5], slotWin: [18.6, 20.9], quoins: [[2.3, 2.55]] },
  { x0: -9.7, x1: 0.65, yf: -6.5, yb: 8.5, zt: 22.8, top: [2.33, 7.5], foot: [0.65, 8.95], slot: [4.2, 5.18], small: [2.5, 3.35],
    triple: [1.1, 4.1], mid: [6.47, 7.5], midHead: 'white', side: [8.7, 9.7], lantern: [16.9, 21.3], quoins: [[0.78, 1.03], [4.17, 4.42]] },
  { x0: 0.65, x1: 10.3, yf: -7.5, yb: 7.55, zt: 23.0, top: [2.0, 7.07], foot: [0.55, 8.55], slot: [3.85, 4.65], small: [2.15, 3.0],
    oriel: { s: [0.75, 2.65], rows: 3 }, mid: [5.2, 7.07], midHead: 'green', side: [8.15, 9.0], slotWin: [19.4, 21.6], quoins: [[2.72, 2.97]] },
  { x0: 10.3, x1: 20.2, yf: -8.7, yb: 6.4, zt: 24.0, top: [2.6, 6.45], foot: [0.8, 8.8], slot: [4.15, 5.0], small: [2.4, 3.25],
    triple: [1.0, 4.0], white: true, mid: [6.35, 7.3], midHead: 'white', side: [8.6, 9.45], lantern: [17.1, 22.3], quoins: [] },
  { x0: 20.2, x1: 30.1, yf: -9.6, yb: 4.6, zt: 22.9, top: [2.24, 7.1], foot: [0.5, 9.1], slot: [4.26, 5.13], small: [2.8, 3.55],
    oriel: { s: [1.2, 3.3], rows: 4, spire: true }, mid: [5.58, 7.45], midHead: 'white', side: [8.55, 9.45], slotWin: [19.4, 21.6], quoins: [] },
]
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
/** The gable's sloping edges at height z. */
const edgeL = (g: Unit, z: number) => lerp(g.foot[0], g.top[0], (z - ZB) / (g.zt - ZB))
const edgeR = (g: Unit, z: number) => lerp(g.foot[1], g.top[1], (z - ZB) / (g.zt - ZB))

/** A flat (s, z) outline on a facade at offset o, facing out (or in). */
function flat(p: Part, F: Fac, o: XY[], out: number, back = false) {
  const ar = o.reduce((sum, q, i) => { const r = o[(i + 1) % o.length]; return sum + q[0] * r[1] - r[0] * q[1] }, 0)
  const ring = ar < 0 ? [...o].reverse() : o
  for (const [i, j, k] of triangulate(ring)) face(p, [F.P(ring[i][0], ring[i][1], out), F.P(ring[j][0], ring[j][1], out), F.P(ring[k][0], ring[k][1], out)], back ? F.V(0, 0, -1) : F.N)
}
/** A closed slab with the outline (s, z) between offsets o0 (inner) and o1 (outer). */
function slab(p: Part, F: Fac, o: XY[], o0: number, o1: number, back = true) {
  const ar = o.reduce((sum, q, i) => { const r = o[(i + 1) % o.length]; return sum + q[0] * r[1] - r[0] * q[1] }, 0)
  const ring = ar < 0 ? [...o].reverse() : o
  flat(p, F, ring, o1)
  if (back) flat(p, F, ring, o0, true)
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    face(p, [F.P(a[0], a[1], o0), F.P(b[0], b[1], o0), F.P(b[0], b[1], o1), F.P(a[0], a[1], o1)], F.V(b[1] - a[1], a[0] - b[0], 0))
  }
}
/** A box off a facade closed on all six sides, for one seen from behind too. */
function boxB(p: Part, F: Fac, s0: number, s1: number, z0: number, z1: number, o0: number, o1: number) {
  boxF(p, F, s0, s1, z0, z1, o0, o1)
  if (o0 <= 0) face(p, [F.P(s0, z0, o0), F.P(s1, z0, o0), F.P(s1, z1, o0), F.P(s0, z1, o0)], F.V(0, 0, -1))
}
/** The points of a half disc over a springing line, right to left. */
const half = (c: number, r: number, z: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, k) => [c + r * Math.cos((k / n) * Math.PI), z + r * Math.sin((k / n) * Math.PI)] as XY)

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), white = new Part(), glass = new Part(), dark = new Part(), green = new Part()
  const quad = (p: Part, F: Fac, s0: number, s1: number, z0: number, z1: number, o: number) => { if (s1 > s0 && z1 > z0) face(p, [F.P(s0, z0, o), F.P(s1, z0, o), F.P(s1, z1, o), F.P(s0, z1, o)], F.N) }

  /**
   * A white casement window over s: `leaves` lights side by side, one white frame round them all.
   * The detail model gives the frame its thickness and each light its transom. `solid` closes frame and panes
   * at their edges in both models, where they are seen from the side or past a corner.
   */
  const win = (F: Fac, [s0, s1]: Span, z0: number, z1: number, leaves = 1, base = 0, frame = true, solid = false) => {
    const pane = (a: number, b: number, za: number, zb: number) => { if (solid) boxF(glass, F, a, b, za, zb, frame ? base + O1 : base, base + O2); else quad(glass, F, a, b, za, zb, base + O2) }
    if (frame) { if (detail || solid) boxF(white, F, s0, s1, z0, z1, base, base + O1); else quad(white, F, s0, s1, z0, z1, base + O1) }
    const e = 0.1, m = 0.14, w = (s1 - s0 - 2 * e - (leaves - 1) * m) / leaves
    for (let k = 0; k < leaves; k++) {
      const a = s0 + e + k * (w + m), b = a + w
      const zm = z0 + e + (z1 - z0 - 2 * e) * 0.36
      if (detail && z1 - z0 > 1.2) { pane(a, b, z0 + e, zm - 0.05); pane(a, b, zm + 0.05, z1 - e) }
      else pane(a, b, z0 + e, z1 - e)
    }
  }
  /** A filled half-round head over a window. */
  const head = (p: Part, F: Fac, [s0, s1]: Span, z: number) => {
    const o = half((s0 + s1) / 2, (s1 - s0) / 2, z, detail ? 10 : 6)
    if (detail) slab(p, F, o, 0, O1, false); else flat(p, F, o, O1)
  }
  /** A sloping shop canopy. */
  const canopy = (F: Fac, s0: number, s1: number, z0: number, z1: number, d: number) => {
    const P = F.P
    face(dark, [P(s0, z1, 0), P(s1, z1, 0), P(s1 - 0.1, z0 + 0.16, d), P(s0 + 0.1, z0 + 0.16, d)], F.V(0, d, z1 - z0))
    face(dark, [P(s0 + 0.1, z0, d), P(s1 - 0.1, z0, d), P(s1 - 0.1, z0 + 0.16, d), P(s0 + 0.1, z0 + 0.16, d)], F.N)
    face(dark, [P(s0, z0, 0), P(s1, z0, 0), P(s1 - 0.1, z0, d), P(s0 + 0.1, z0, d)], [0, 0, -1])
    face(dark, [P(s0, z0, 0), P(s0 + 0.1, z0, d), P(s0 + 0.1, z0 + 0.16, d), P(s0, z1, 0)], F.V(-1, 0, 0.1))
    face(dark, [P(s1, z0, 0), P(s1 - 0.1, z0, d), P(s1 - 0.1, z0 + 0.16, d), P(s1, z1, 0)], F.V(1, 0, 0.1))
  }
  /** The three outer faces of a bay over s, d deep, its flanks cut back by c, as facades of their own. */
  const bay = (F: Fac, [s0, s1]: Span, d: number, c: number): { faces: Fac[]; pts: XY[] } => {
    const pts: XY[] = [[s0, 0], [s0 + c, d], [s1 - c, d], [s1, 0]]
    const w = pts.map(([s, o]) => { const q = F.P(s, 0, o); return [q[0], q[1]] as XY })
    return { faces: [fac(w[0], w[1]), fac(w[1], w[2]), fac(w[2], w[3])], pts }
  }
  const bayCap = (p: Part, F: Fac, pts: XY[], z: number, up: boolean) => face(p, pts.map(([s, o]) => F.P(s, z, o)), [0, 0, up ? 1 : -1])
  /** A pointed corbel under a bay, or a half spire over it, meeting the wall at (s, z1). */
  const bayPoint = (p: Part, F: Fac, pts: XY[], z0: number, z1: number) => {
    const s = (pts[0][0] + pts[3][0]) / 2
    for (let i = 0; i < 3; i++) {
      const [a, b] = [pts[i], pts[i + 1]], n = [-(b[1] - a[1]), b[0] - a[0]]
      face(p, [F.P(a[0], z0, a[1]), F.P(b[0], z0, b[1]), F.P(s, z1, 0)], F.V(n[0], z1 > z0 ? 0.4 : -0.4, n[1]))
    }
  }

  UNITS.forEach((g, gi) => {
    const W = g.x1 - g.x0, F = fac([g.x0, g.yf], [g.x1, g.yf]), B = fac([g.x1, g.yb], [g.x0, g.yb])
    const last = gi === UNITS.length - 1
    const AR = last ? 5.6 : W // the corner arcade of the easternmost house starts here
    const AD = 1.4, AZ = 3.1 // its depth and height

    // ---- the body: front, back, flanks, terraces, cross roofs ----------------
    quad(brick, F, 0, AR, 0, AZ, 0)
    quad(brick, F, 0, W, AZ, ZB, 0)
    quad(brick, B, 0, W, 0, ZB, 0)
    const y1 = g.yf + SET, y2 = y1 + 1.5, y3 = g.yb - 1.6
    for (const [x, nx] of [[g.x0, -1], [g.x1, 1]] as const) {
      const ya = last && nx > 0 ? g.yf + AD : g.yf
      face(brick, [[x, ya, 0], [x, g.yb, 0], [x, g.yb, AZ], [x, ya, AZ]], [nx, 0, 0])
      face(brick, [[x, g.yf, AZ], [x, g.yb, AZ], [x, g.yb, ZB], [x, g.yf, ZB]], [nx, 0, 0])
      face(brick, [[x, y1, ZB], [x, g.yb, ZB], [x, y3, ZV], [x, y2, ZV], [x, y1, ZE]], [nx, 0, 0])
    }
    const pl = edgeL(g, ZE) + 0.3, pr = edgeR(g, ZE) - 0.3 // the gable roof's eaves
    const at = (s: number, y: number, z: number): V3 => [g.x0 + s, y, z]
    face(dark, [at(0, g.yf, ZB), at(W, g.yf, ZB), at(W, y1, ZB), at(0, y1, ZB)], [0, 0, 1])
    face(brick, [at(0, y1, ZB), at(W, y1, ZB), at(W, y1, ZE), at(0, y1, ZE)], [0, -1, 0])
    face(tile, [at(0, y1, ZE), at(W, y1, ZE), at(W, y2, ZV), at(0, y2, ZV)], [0, -1, 1])
    face(dark, [at(0, y2, ZV), at(W, y2, ZV), at(W, y3, ZV), at(0, y3, ZV)], [0, 0, 1])
    face(tile, [at(0, y3, ZV), at(W, y3, ZV), at(W, g.yb, ZB), at(0, g.yb, ZB)], [0, 1, 1])
    // the strip windows behind the terraces, and the parapets in front of them
    const T = fac([g.x0, y1], [g.x1, y1])
    for (const [a, b] of [[0, pl], [pr, W]] as Span[]) if (b - a > 0.9) win(T, [a + 0.12, b - 0.12], ZB + 0.15, ZE - 0.1, Math.round((b - a) / 0.7))
    for (const [a, b] of [[0, g.foot[0]], [g.foot[1], W]] as Span[]) if (b - a > 0.3) boxB(white, F, a, b, ZB, ZB + 0.16, -0.3, 0.08)

    // ---- the steep roof running back from the gable ----------------------------
    const q0 = edgeL(g, ZR) + 0.3, q1 = edgeR(g, ZR) - 0.3, yg = g.yf + GT - 0.1
    for (const [a, b, nx] of [[pl, q0, -1], [pr, q1, 1]] as const) {
      face(brick, [at(a, yg, ZB), at(a, g.yb, ZB), at(a, g.yb, ZE), at(a, yg, ZE)], [nx, 0, 0])
      face(tile, [at(a, yg, ZE), at(a, g.yb, ZE), at(b, g.yb, ZR), at(b, yg, ZR)], [nx, 0, 0.35])
    }
    face(dark, [at(q0, yg, ZR), at(q1, yg, ZR), at(q1, g.yb, ZR), at(q0, g.yb, ZR)], [0, 0, 1])
    face(brick, [at(pl, g.yb, ZB), at(pr, g.yb, ZB), at(pr, g.yb, ZE), at(q1, g.yb, ZR), at(q0, g.yb, ZR), at(pl, g.yb, ZE)], [0, 1, 0])

    // ---- the free gable: two flat-topped halves with a slot between them -------
    const [c0, c1] = g.slot, sill = g.slotWin ? g.slotWin[0] : g.lantern![1] - 0.1, zc = g.zt - 0.5
    slab(brick, F, [[g.foot[0], ZB], [g.foot[0] + 0.5, ZB - 0.3], [c0, ZB - 0.3], [c0, g.zt], [g.top[0], g.zt]], -GT, 0)
    slab(brick, F, [[c1, ZB - 0.3], [g.foot[1] - 0.5, ZB - 0.3], [g.foot[1], ZB], [g.top[1], g.zt], [c1, g.zt]], -GT, 0)
    slab(brick, F, [[c0, ZB - 0.3], [c1, ZB - 0.3], [c1, sill], [c0, sill]], -GT, 0)
    slab(brick, F, [[c0, sill], [c1, sill], [c1, zc], [c0, zc]], -GT, -0.3)
    const e = 0.08, w = 0.4 // the white copings: proud of the edge, width on the face
    for (const [a, b, sg] of [[g.foot[0], g.top[0], 1], [g.foot[1], g.top[1], -1]] as const) {
      const k = Math.hypot(b - a, g.zt - ZB) / (g.zt - ZB)
      slab(white, F, [[a - sg * e * k, ZB], [a + sg * w * k, ZB], [b + sg * w * k, g.zt + 0.14], [b - sg * e * k, g.zt + 0.14]], -GT - 0.08, 0.1)
    }
    boxB(white, F, g.top[0], c0 + 0.04, g.zt, g.zt + 0.14, -GT - 0.08, 0.1)
    boxB(white, F, c1 - 0.04, g.top[1], g.zt, g.zt + 0.14, -GT - 0.08, 0.1)
    if (g.slotWin) {
      win(F, [c0 + 0.04, c1 - 0.04], g.slotWin[0] + 0.02, g.slotWin[1], 1, -0.3)
      boxF(green, F, c0 + 0.04, c1 - 0.04, g.slotWin[1] + 0.04, zc, -0.3, -0.3 + O1)
    }
    if (g.lantern) {
      // a narrow glazed lantern hung in front of the slot, ending in a point below
      const b = bay(F, [c0 + 0.02, c1 - 0.02], 0.5, 0.24), [z0, z1] = g.lantern
      for (const f of b.faces) {
        quad(white, f, 0, f.L, z0, z1, 0)
        const n = 2, h = (z1 - z0) / n
        for (let k = 0; k < n; k++) quad(glass, f, 0.07, f.L - 0.07, z0 + k * h + 0.2, z0 + (k + 1) * h - 0.2, 0.06)
      }
      bayCap(dark, F, b.pts, z1, true)
      bayPoint(dark, F, b.pts, z0, z0 - 0.75)
      boxF(white, F, c0 + 0.04, c1 - 0.04, z1 + 0.05, zc, -0.3, -0.3 + O1)
    }

    // ---- windows ---------------------------------------------------------------
    const taken: [number, number, number, number][] = [] // s0, s1, z0, z1, kept clear of the glazed courses
    const put = (s: Span, z0: number, z1: number, leaves: number, frame = true) => { win(F, s, z0, z1, leaves, g.white && !frame ? O1 : 0, frame); taken.push([s[0] - 0.1, s[1] + 0.1, z0 - 0.1, z1 + 0.1]) }
    const ml = g.mid[1] - g.mid[0] > 1.4 ? 2 : 1
    if (g.white) {
      // the fourth house has its windows in white panels, between bundles of three thin white strips
      for (const [a, b] of [g.triple!, g.mid, g.side]) { quad(white, F, a, b, 4.2, FL[3] + WH + 0.1, O1); if (detail) for (const [s, n] of [[a, -1], [b, 1]] as const) face(white, [F.P(s, 4.2, 0), F.P(s, 4.2, O1), F.P(s, FL[3] + WH + 0.1, O1), F.P(s, FL[3] + WH + 0.1, 0)], F.V(n, 0, 0)) }
      const clear = (s: number) => ZB + ((g.foot[1] - 0.5 - s) / (g.foot[1] - g.top[1])) * (g.zt - ZB)
      for (const [a, z0, z1] of [[0.12, 4.25, ZB], [5.15, 7.6, g.zt], [7.5, 5.6, 18.4]] as const) for (let k = 0; k < 3; k++) {
        const s = a + k * 0.32, t = a > 7 ? Math.min(z1, clear(s + 0.17)) : z1
        boxF(white, F, s, s + 0.17, z0, t, 0, 0.12)
      }
      boxF(white, F, 3.65, 3.85, ZB + 0.3, 21.3, 0, 0.12)
    }
    for (const z of FL) {
      if (g.triple) put(g.triple, z, z + WH, 3, !g.white)
      put(g.mid, z, z + WH, ml, !g.white)
      put(g.side, z, z + WH, 1, !g.white)
    }
    if (g.triple) { const t = (g.triple[1] - g.triple[0]) / 3; for (let k = 0; k < 3; k++) head(white, F, [g.triple[0] + k * t + 0.03, g.triple[0] + (k + 1) * t - 0.03], FL[3] + WH + (g.white ? 0.1 : 0)) }
    put(g.mid, ATTIC, ATTIC + WH, ml)
    if (g.midHead === 'lintel') boxF(white, F, g.mid[0], g.mid[1], ATTIC + WH, ATTIC + WH + 0.25, 0, O1)
    else { head(g.midHead === 'green' ? green : white, F, g.mid, ATTIC + WH); taken.push([g.mid[0], g.mid[1], ATTIC + WH, ATTIC + WH + (g.mid[1] - g.mid[0]) / 2 + 0.1]) }
    put(g.small, 17.35, 18.15, 1)
    // dark glazed-brick quoins beside the bays
    for (const [a, b] of g.quoins) boxF(dark, F, a, b, gi === 1 ? 4.65 : 4.4, FL[3] + WH, 0, 0.1)

    // ---- the three-sided bay --------------------------------------------------
    if (g.oriel) {
      const { s, rows, spire } = g.oriel, b = bay(F, s, 1.0, 0.5)
      const z0 = 4.75, z1 = spire ? 16.3 : FL[rows] + 0.35
      for (const f of b.faces) {
        quad(brick, f, 0, f.L, z0, z1, 0)
        const wide = f === b.faces[1]
        for (let r = 0; r < rows; r++) win(f, [wide ? 0.08 : 0.12, f.L - (wide ? 0.08 : 0.12)], FL[r] - 0.15, FL[r] + (spire ? 2.1 : WH), wide ? 2 : 1, 0, true, true)
      }
      bayPoint(brick, F, b.pts, z0, z0 - 0.75)
      if (spire) { bayCap(tile, F, b.pts, z1, true); bayPoint(tile, F, b.pts, z1, z1 + 2.1) }
      else { bayCap(dark, F, b.pts, z1, true); win(F, [s[0] + 0.05, s[1] - 0.05], z1 + 0.12, FL[3] + WH, 2) }
      taken.push([s[0] - 0.05, s[1] + 0.05, 0, spire ? z1 + 2.1 : FL[3] + WH + 0.1])
    }

    // ---- the fifth house's dark glazed courses, round its east side too ----------
    if (last && detail) {
      for (let z = 4.8; z < g.zt - 0.4; z += 0.75) {
        const lo = z < ZB - 0.2 ? 0.05 : edgeL(g, z) + 0.5, hi = z < ZB - 0.2 ? W : edgeR(g, z + 0.13) - 0.5
        const cuts = taken.filter((t) => t[2] < z + 0.14 && t[3] > z).map((t) => [t[0], t[1]] as Span)
        if (z > sill - 0.2) cuts.push([c0 - 0.02, c1 + 0.02])
        cuts.sort((p, q) => p[0] - q[0])
        let a = lo
        for (const [p, q] of [...cuts, [hi, hi] as Span]) { if (Math.min(p, hi) - a > 0.12) boxF(dark, F, a, Math.min(p, hi), z, z + 0.13, 0, 0.07); a = Math.max(a, q) }
        if (z < ZB - 0.2) boxF(dark, fac([g.x1, g.yf], [g.x1, g.yb]), 0, 3.2, z, z + 0.13, 0, 0.07)
      }
    }

    // ---- the courtyard side (no photo: the storeys carried round) ---------------
    for (const z of FL) for (const [a, b, n] of [[1.2, 2.9, 2], [4.2, 5.2, 1], [6.6, 8.3, 2]] as const) win(B, [a, b], z, z + WH, n)
  })

  // ---- the shop storey ------------------------------------------------------
  const FU = UNITS.map((g) => fac([g.x0, g.yf], [g.x1, g.yf]))
  const bandZ: Span = [3.75, 4.2]
  for (const [i, a, b] of [[0, 2.6, 9.3], [1, 4.2, 10.35], [2, 4.4, 9.65], [3, 4.15, 9.9], [4, 3.6, 9.9]] as const) boxF(white, FU[i], a, b, i === 4 ? AZ5 : bandZ[0], bandZ[1], 0, i === 4 ? 0.12 : 0.16)
  boxF(white, fac([30.1, -9.6], [30.1, 4.6]), 0, 3.2, AZ5, bandZ[1], 0, 0.12)
  // brick segmental arches over two shops
  for (const i of [1, 3]) {
    const o: XY[] = [[0.2, 3.45], [4.1, 3.45], [4.1, 3.9]]
    for (let k = 1; k < 8; k++) o.push([4.1 - (3.9 * k) / 8, 3.9 + 0.65 * Math.sin((k / 8) * Math.PI)])
    o.push([0.2, 3.9])
    slab(brick, FU[i], o, 0, 0.2, false)
  }
  win(FU[0], [0.45, 2.35], 0.7, 3.2, 2)
  win(FU[0], [4.0, 7.1], 0.7, 3.1, 3); canopy(FU[0], 3.75, 7.35, 3.12, 3.72, 1.2)
  win(FU[1], [1.5, 3.9], 0.6, 3.3, 2); win(FU[1], [4.4, 6.6], 0.6, 3.3, 2); win(FU[1], [7.0, 9.9], 0.6, 3.3, 3)
  win(FU[2], [0.6, 2.9], 0.35, 3.3, 2); win(FU[2], [4.9, 8.3], 0.35, 3.1, 3); canopy(FU[2], 4.6, 8.6, 3.12, 3.72, 1.2)
  win(FU[3], [1.1, 3.7], 0.35, 3.3, 2); win(FU[3], [5.8, 9.4], 0.35, 3.1, 3); canopy(FU[3], 5.5, 9.7, 3.12, 3.72, 1.2)
  win(FU[4], [0.9, 3.5], 0.35, 3.0, 3); canopy(FU[4], 0.6, 3.85, 3.02, 3.72, 1.35)
  {
    // the arcade cut into the south-east corner, on one round brick column
    const g = UNITS[4], x = g.x0 + 5.6, y = g.yf + 1.4
    const R = fac([x, y], [g.x1, y])
    quad(brick, R, 0, R.L, 0, AZ5, 0)
    win(R, [0.3, R.L - 0.3], 0.35, 2.95, 4)
    face(brick, [[x, g.yf, 0], [x, y, 0], [x, y, AZ5], [x, g.yf, AZ5]], [1, 0, 0])
    face(white, [[x, g.yf, AZ5], [g.x1, g.yf, AZ5], [g.x1, y, AZ5], [x, y, AZ5]], [0, 0, -1])
    const col: XY[] = Array.from({ length: detail ? 12 : 8 }, (_, k, n = detail ? 12 : 8) => [g.x1 - 0.42 + 0.3 * Math.cos((k / n) * 2 * Math.PI), g.yf + 0.42 + 0.3 * Math.sin((k / n) * 2 * Math.PI)] as XY)
    walls(brick, ccw(col), 0, AZ5)
  }
  if (detail) {
    // the terracotta cat crouching on the fourth gable, over the lantern
    const F = FU[3], z = UNITS[3].lantern![1]
    boxF(tile, F, 4.36, 4.8, z + 0.02, z + 0.5, 0.0, 0.3)
    boxF(tile, F, 4.3, 4.86, z + 0.5, z + 0.95, -0.28, 0.55)
    boxF(tile, F, 4.4, 4.76, z + 0.85, z + 1.3, 0.45, 0.9)
  }

  // ---- the white corner house --------------------------------------------------
  const X0 = -30.5, Y0 = -4.2, YB = 8.4, ZC = 12.0, ZT = 18.7, IN = 2.7
  const shop: XY[] = ccw([[-31.1, YB], [-31.1, -4.0], [-29.9, -5.4], [-19.0, -5.4], [-19.0, YB]])
  const body: XY[] = ccw([[X0, Y0], [-19.0, Y0], [-19.0, YB], [X0, YB]])
  walls(white, shop, 0, 3.25)
  walls(dark, shop, 3.25, 3.4)
  // the pavilion's glass lean-to roof, up to the white wall
  const lean = (a: XY, b: XY, c: XY, d: XY, n: V3) => face(dark, [[a[0], a[1], 3.4], [b[0], b[1], 3.4], [c[0], c[1], 4.0], [d[0], d[1], 4.0]], n)
  lean([-29.9, -5.4], [-19.0, -5.4], [-19.0, Y0], [X0, Y0], [0, -0.5, 1])
  lean([-31.1, YB], [-31.1, -4.0], [X0, Y0], [X0, YB], [-0.5, 0, 1])
  face(dark, [[-31.1, -4.0, 3.4], [-29.9, -5.4, 3.4], [X0, Y0, 4.0]], [-0.5, -0.5, 1])
  face(dark, [[-31.1, YB, 3.4], [X0, YB, 3.4], [X0, YB, 4.0]], [0, 1, 0]) // its north end
  walls(white, body, 3.4, ZC - 0.2)
  // one steep tile roof, hipped at the street corner, against its neighbours at the other two ends
  const ov = 0.3, eave: XY[] = [[X0 - ov, Y0 - ov], [-19.0, Y0 - ov], [-19.0, YB], [X0 - ov, YB]]
  const crown: XY[] = [[X0 + IN, Y0 + IN], [-19.0, Y0 + IN], [-19.0, YB], [X0 + IN, YB]]
  walls(dark, eave, ZC - 0.2, ZC)
  cap(dark, eave, ZC - 0.2, false)
  walls(tile, eave, ZC, ZT, crown)
  cap(dark, crown, ZT)
  const Fs = fac([X0, Y0], [-19.0, Y0]), Fw = fac([X0, YB], [X0, Y0]), Fn = fac([-19.0, YB], [X0, YB])
  const Ps = fac([-29.9, -5.4], [-19.0, -5.4]), Pw = fac([-31.1, YB], [-31.1, -4.0])
  for (const P of [Ps, Pw]) { const n = Math.round(P.L / 2.2), h = P.L / n; for (let k = 0; k < n; k++) win(P, [k * h + 0.12, (k + 1) * h - 0.12], 0.75, 3.1, 2, 0, false, true) }
  // windows in tall strips, each between two dark glazed-brick quoins, a third up the middle of a pair
  const strip = (F: Fac, s0: number, s1: number, n: number) => {
    for (const z of [4.95, 7.55, 10.15]) win(F, [s0, s1], z, z + 1.55, n)
    const q = n > 1 ? [s0 - 0.28, (s0 + s1) / 2 - 0.1, s1 + 0.04] : [s0 - 0.28, s1 + 0.04]
    q.forEach((s, i) => { const mid = n > 1 && i === 1; boxF(dark, F, s, s + (mid ? 0.2 : 0.24), 4.5, 11.75, 0, mid ? 0.2 : 0.12) })
  }
  strip(Fs, 1.6, 3.5, 2); strip(Fs, 5.3, 7.2, 2); strip(Fs, 9.1, 11.0, 2)
  strip(Fw, 0.9, 2.8, 2); strip(Fw, 4.2, 6.1, 2); strip(Fw, 9.0, 9.9, 1)
  if (detail) for (const z of [4.95, 7.55, 10.15]) for (const s of [1.6, 5.0, 8.4]) win(Fn, [s, s + 1.2], z, z + 1.5, 2)
  // round-headed dormers in two rows
  const dormer = (F: Fac, c: number, z: number) => {
    const hw = 0.85, o1 = 0.3 - ((z - ZC) / (ZT - ZC)) * (IN + ov) + 0.12, n = detail ? 10 : 6
    const ring = (k: number, j: number): XY[] => [[c - k, z + j], [c + k, z + j], ...half(c, k, z + 0.55, n)]
    const o = ring(hw, 0)
    flat(dark, F, o, o1)
    for (let i = 1; i < o.length; i++) {
      const a = o[i], b = o[(i + 1) % o.length]
      face(dark, [F.P(a[0], a[1], o1 - 1.1), F.P(b[0], b[1], o1 - 1.1), F.P(b[0], b[1], o1), F.P(a[0], a[1], o1)], F.V(b[1] - a[1], a[0] - b[0], 0))
    }
    slab(white, F, ring(hw - 0.15, 0.12), o1, o1 + O1, false)
    if (detail) {
      // four lights: two quarter heads over two squares
      for (const sg of [-1, 1]) {
        quad(glass, F, Math.min(c + sg * 0.06, c + sg * 0.6), Math.max(c + sg * 0.06, c + sg * 0.6), z + 0.22, z + 0.55, o1 + O2)
        const q = [...half(0, 0.6, 0, n).filter(([s]) => s > 0.08), [0.06, 0.597] as XY].map(([s, dz]) => [c + sg * s, z + 0.67 + dz * 0.9] as XY)
        slab(glass, F, [[c + sg * 0.06, z + 0.67], ...q], o1 + O1, o1 + O2, false)
      }
    } else slab(glass, F, ring(hw - 0.27, 0.24), o1 + O1, o1 + O2, false)
  }
  for (const s of [4.9, 8.8]) { dormer(Fs, s, 12.75); dormer(Fs, s + 0.4, 15.5) }
  for (const s of [2.4, 6.0]) { dormer(Fw, s, 12.75); dormer(Fw, s + 0.6, 15.5) }

  return [
    { part: brick, material: finish('fuenfgiebel-brick', 0xac745c) },
    { part: tile, material: finish('fuenfgiebel-tile', 0xb8664a) },
    { part: white, material: finish('fuenfgiebel-white', 0xe8e2d8) },
    { part: glass, material: { ...PALETTE.window } },
    { part: dark, material: finish('fuenfgiebel-roof', 0x62625c) },
    { part: green, material: finish('fuenfgiebel-green', 0x92ad80) },
  ]
}
const AZ5 = 3.1 // the arcade's soffit

if (import.meta.main) await writeLods(ID, 'Fünf-Giebel-Haus', [54.088567, 12.133952], BEARING, closed(build(false), 250_000), closed(build(true), 1_500_000), 5000)
