/**
 * Trolley Barn Fermentory & Food Hall, 2104 South Boulevard, South End,
 * Charlotte — procedural, CC0-1.0.
 * bun generators/clt-trolley-barn.ts
 *
 * The streetcar barn beside the Lynx Blue Line, reopened as a food hall
 * (Legion Brewing and others): a long, flat-roofed shed clad in pale
 * corrugated metal over a red-brick base, with tall multi-pane steel
 * windows, flat steel canopies over its doors, and at the
 * north-east end, facing the plaza with the old track in its paving, a
 * two-storey steel porch in front of a red-brick end wall. It carries three
 * timber signs lettered TROLLEY BARN.
 *
 * Model frame: bearing 33. Model +y runs along the barn to the north-east
 * (the porch end), +x to the south-east (the alley); -x is the railway side.
 * Origin: the outline's centroid.
 *
 * Evidence:
 *  - OSM: way/146307369 (outline, height 10). The barn is x -12.3..6.4,
 *    y -23.2..18.0; the porch x -8.2..6.4, y 18.0..24.2.
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016, 0.5 m (ground_min
 *    226.20 m NAVD88), sampled in this frame: the roof is flat at 11.0 m
 *    above the lowest ground under the footprint (the railway side); the
 *    alley, the plaza and the south-west end lie 1.8 m higher, so OSM's
 *    10 m is the alley-side height. The 2016 flight shows no porch: it was
 *    added in the renovation, so its heights come from the photos.
 *  - Photos: City Dweller 2, CC BY-SA 4.0 (Wikimedia Commons): "Trolley Barn
 *    close up Late May 2024" (the porch end and the alley side), "Trolley
 *    Barn side of building Late May 2024" (the alley side: windows,
 *    canopies, brick base), "Legion Brewing Trolley Barn Mid-April 2024" (the
 *    porch end from the plaza). denton.harryman, "20220115_trolley_barn",
 *    Flickr, CC0 (the corrugated cladding and the corner sign). USGS NAIP
 *    (plan, the white roof).
 *
 *    NC OneMap orthoimagery, latest (NC OneMap terms: free and unrestricted
 *    use), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 *    (the canopies' places and depths, the white roof).
 *
 * Reworked December 2026 for its signs. STYLE.md letters only famous signs; the
 * user asked for this building's own, so it is an exception. All three are
 * pale timber with dark sans letters set with bulbs:
 *  - a planked panel on the porch's alley side, upper floor: TROLLEY with a
 *    small raised O, BARN under it (2.4 m square, letters 0.44 m);
 *  - a post down the porch front: TROLLEY BARN, one letter above another;
 *  - a blade over the alley at the south-west corner: TROLLEY down it, BARN
 *    along its arm, on both faces.
 * The first two are placed with cameras fitted to "close up" and "Legion
 * Brewing"; the blade by scale from "side of building" and the Flickr photo.
 * The bulbs are lamps in the detail model because the photos show them; no
 * open night photo was found. FERMENTORY & FOOD HALL and the TB monogram,
 * under 15 cm high, are left out. The one lettered panel of the first version
 * stood on the wrong face, blank.
 *
 * The same fit corrected the porch: roof 9.3 m, not 10.35; deck 5.6 m, not
 * 5.7; posts at x -8.0, -4.95, 0.7 and 6.2. The alley side has two canopies,
 * not three, a tall entrance bay by the porch and a glazed run at the far end.
 *
 * Estimated: the alley's glazed run (from the oblique "side" photo), what is
 * under the south-west canopy (left blank), and the railway side, which no
 * photo shows and which keeps the first version's windows.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { shape as outline, type Face } from './venue-kit'

// A small kit: chamfered boxes and flat shapes on axis-aligned faces.

type F = 'S' | 'N' | 'E' | 'W'
type AZ = [number, number]
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const NRM: Record<F, V3> = { S: [0, -1, 0], N: [0, 1, 0], E: [1, 0, 0], W: [-1, 0, 0] }
const SIGN: Record<F, number> = { S: -1, N: 1, E: 1, W: -1 }
const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]

function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) {
  p.tri(a, b, c, undefined, undefined, undefined, [n, n, n])
  p.tri(a, c, d, undefined, undefined, undefined, [n, n, n])
}

/** An axis-aligned box, its top edges chamfered by b; sides = [S, E, N, W]. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0, top: Part | null = p, sides = [true, true, true, true]) {
  if (x0 > x1) [x0, x1] = [x1, x0]
  if (y0 > y1) [y0, y1] = [y1, y0]
  const zt = z1 - b
  if (sides[0]) quadN(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, zt], [x0, y0, zt], NRM.S)
  if (sides[1]) quadN(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, zt], [x1, y0, zt], NRM.E)
  if (sides[2]) quadN(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, zt], [x1, y1, zt], NRM.N)
  if (sides[3]) quadN(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, zt], [x0, y1, zt], NRM.W)
  if (b > 0) {
    const i0 = x0 + b, i1 = x1 - b, j0 = y0 + b, j1 = y1 - b
    quadN(p, [x0, y0, zt], [x1, y0, zt], [i1, j0, z1], [i0, j0, z1], unit([0, -1, 1]))
    quadN(p, [x1, y0, zt], [x1, y1, zt], [i1, j1, z1], [i1, j0, z1], unit([1, 0, 1]))
    quadN(p, [x1, y1, zt], [x0, y1, zt], [i0, j1, z1], [i1, j1, z1], unit([0, 1, 1]))
    quadN(p, [x0, y1, zt], [x0, y0, zt], [i0, j0, z1], [i0, j1, z1], unit([-1, 0, 1]))
    if (top) quadN(top, [i0, j0, z1], [i1, j0, z1], [i1, j1, z1], [i0, j1, z1], UP)
  } else if (top) quadN(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], UP)
}
/** The underside of a slab. */
function soffit(p: Part, x0: number, x1: number, y0: number, y1: number, z: number) {
  if (x0 > x1) [x0, x1] = [x1, x0]
  if (y0 > y1) [y0, y1] = [y1, y0]
  quadN(p, [x0, y0, z], [x0, y1, z], [x1, y1, z], [x1, y0, z], DN)
}

/**
 * A flat convex shape on face f (the plane x = d for E/W, y = d for S/N),
 * standing o metres proud of it. Points are (a, z): a is x on S/N faces and
 * y on E/W faces, listed anticlockwise with a increasing to the right.
 */
function shape(p: Part, f: F, d: number, pts: AZ[], o = 0.04) {
  const dd = d + SIGN[f] * o
  const P = ([a, z]: AZ): V3 => (f === 'S' || f === 'N' ? [a, dd, z] : [dd, a, z])
  // On N and W faces a increases to the viewer's left, so the order flips.
  const q = f === 'N' || f === 'W' ? [...pts].reverse() : pts
  const n = NRM[f]
  for (let i = 1; i < q.length - 1; i++) p.tri(P(q[0]), P(q[i]), P(q[i + 1]), undefined, undefined, undefined, [n, n, n])
}
const rect = (p: Part, f: F, d: number, a0: number, a1: number, z0: number, z1: number, o = 0.04) => {
  if (a0 > a1) [a0, a1] = [a1, a0]
  shape(p, f, d, [[a0, z0], [a1, z0], [a1, z1], [a0, z1]], o)
}
// ---------------------------------------------------------------------------

let metal: Part, brick: Part, win: Part, steel: Part, wood: Part, bulbs: Part
let detail = false

const X0 = -12.3, X1 = 6.4, Y0 = -23.2, Y1 = 18.0
const PX0 = -8.2, PY1 = 23.8       // the porch
const Z_ROOF = 11.0                // lidar
const G = 1.8                      // alley, plaza and south-west ground (lidar)
const Z_BASE = G + 1.3             // top of the brick base
const Z_DECK = 5.6, Z_PORCH = 8.75, Z_TOP = 9.3 // the porch (two fitted photos)

/** A steel window with, in the detail model, `nu` lights across and `nz` up. */
function sash(f: F, d: number, a0: number, a1: number, z0: number, z1: number, nu: number, nz: number) {
  rect(win, f, d, a0, a1, z0, z1)
  if (!detail) return
  for (let i = 1; i < nu; i++) { const a = a0 + (a1 - a0) * i / nu; rect(steel, f, d, a - 0.05, a + 0.05, z0, z1, 0.07) }
  for (let i = 1; i < nz; i++) { const z = z0 + (z1 - z0) * i / nz; rect(steel, f, d, a0, a1, z - 0.05, z + 0.05, 0.07) }
}

// ---------------------------------------------------------------------------
// The sign letters: a broad, even sans of stroke 0.24 to a cap height of 1,
// set with bulbs, traced from the blade sign and the alley panel. Each is its
// width, its centre-lines, and where its bulbs sit.
const B = 0.12, T = 1 - B, Q = Math.PI / 2
type Letter = [number, (p: Pen, n: number) => void, Pt[]]
const FONT: Record<string, Letter> = {
  T: [0.7, (p) => { p.moveTo([0, T]).lineTo([0.7, T]); p.moveTo([0.35, T]).lineTo([0.35, 0]) }, [[0.08, T], [0.35, T], [0.62, T], [0.35, 0.5], [0.35, 0.12]]],
  R: [0.72, (p, n) => {
    p.moveTo([B, 0]).lineTo([B, 1])
    p.moveTo([B, T]).lineTo([0.38, T]).arc([0.38, 0.66], -Q * 2, 2 * n).lineTo([B, 0.44])
    p.moveTo([0.34, 0.44]).lineTo([0.6, 0])
  }, [[B, 0.1], [B, 0.5], [B, 0.9], [0.45, T], [0.58, 0.62], [0.55, 0.1]]],
  O: [0.78, (p, n) => p.moveTo([0.66, 0.5]).cubicTo([0.66, 1.0], [B, 1.0], [B, 0.5], 2 * n).cubicTo([B, 0], [0.66, 0], [0.66, 0.5], 2 * n), [[0.39, T], [0.39, B], [B, 0.5], [0.66, 0.5]]],
  L: [0.6, (p) => { p.moveTo([B, 0]).lineTo([B, 1]); p.moveTo([B, B]).lineTo([0.6, B]) }, [[B, 0.9], [B, 0.5], [B, 0.12], [0.5, B]]],
  E: [0.62, (p) => { p.moveTo([B, 0]).lineTo([B, 1]); for (const [v, u] of [[B, 0.62], [0.5, 0.56], [T, 0.62]]) p.moveTo([B, v]).lineTo([u, v]) }, [[B, 0.12], [B, 0.5], [B, 0.88], [0.52, B], [0.48, 0.5], [0.52, T]]],
  Y: [0.8, (p) => { p.moveTo([0.1, 1]).lineTo([0.4, 0.46]).lineTo([0.4, 0]); p.moveTo([0.7, 1]).lineTo([0.4, 0.46]) }, [[0.15, 0.9], [0.65, 0.9], [0.4, 0.45], [0.4, 0.1]]],
  B: [0.72, (p, n) => {
    p.moveTo([B, 0]).lineTo([B, 1])
    p.moveTo([B, T]).lineTo([0.38, T]).arc([0.38, 0.69], -Q * 2, 2 * n).lineTo([B, 0.5])
    p.moveTo([0.36, 0.5]).lineTo([0.41, 0.5]).arc([0.41, 0.31], -Q * 2, 2 * n).lineTo([B, B])
  }, [[B, 0.12], [B, 0.5], [B, 0.88], [0.5, 0.84], [0.58, 0.3], [0.4, B]]],
  // The A keeps its flat top, which overhangs to the left.
  A: [0.86, (p) => {
    p.moveTo([0.12, T]).lineTo([0.54, T])
    p.moveTo([0.36, T]).lineTo([B, 0]); p.moveTo([0.5, T]).lineTo([0.74, 0]); p.moveTo([0.2, 0.36]).lineTo([0.66, 0.36])
  }, [[0.2, T], [0.5, T], [0.17, 0.12], [0.69, 0.12], [0.43, 0.36]]],
  N: [0.78, (p) => { p.moveTo([B, 0]).lineTo([B, 1]); p.moveTo([0.66, 0]).lineTo([0.66, 1]); p.moveTo([0.16, 0.92]).lineTo([0.62, 0.08]) }, [[B, 0.1], [B, 0.9], [0.39, 0.5], [0.66, 0.1], [0.66, 0.9]]],
}

/** One letter `h` high, its lower left corner at (u, v) on the sign's face, squeezed to `k` of its width. */
function letter(face: Face, c: string, u: number, v: number, h: number, depth: number, k = 1) {
  const [, draw, lights] = FONT[c], pen = new Pen()
  draw(pen, detail ? 3 : 2)
  strokes(steel, pen.paths, { lines: [0.12, 0.88], width: k < 1 ? 0.2 : 0.24, depth, place: (a, b, w) => face(u + a * h * k, v + b * h, w), flat: !detail })
  if (detail) for (const [a, b] of lights) shape4(bulbs, face, u + a * h * k, v + b * h, 0.055 * h + 0.008, depth + 0.02)
}
/** A bulb: a small diamond on the letter's face. */
const shape4 = (p: Part, face: Face, u: number, v: number, r: number, w: number) => outline(p, face, [[u - r, v], [u, v - r], [u + r, v], [u, v + r]], w)

/** A line of letters `width` long. */
function line(face: Face, text: string, u0: number, width: number, v: number, h: number, depth: number, k = 1) {
  const sum = [...text].reduce((s, c) => s + FONT[c][0] * h * k, 0), gap = (width - sum) / (text.length - 1)
  let u = u0
  for (const c of text) { letter(face, c, u, v, h, depth, k); u += FONT[c][0] * h * k + gap }
}
/** Letters stacked down a column centred on u, tops from z1 to feet at z0. */
function column(face: Face, text: string, u: number, z1: number, z0: number, h: number, depth: number) {
  const step = text.length > 1 ? (z1 - h - z0) / (text.length - 1) : 0
  ;[...text].forEach((c, i) => letter(face, c, u - FONT[c][0] * h / 2, z1 - h - i * step, h, depth))
}

function barn() {
  // The shed: brick base, corrugated walls, flat white roof behind a chamfered eave.
  box(brick, X0, X1, Y0, Y1, 0, Z_BASE, 0, null)
  box(metal, X0, X1, Y0, Y1, Z_BASE, Z_ROOF, 0.35, metal)
  // The porch end wall is brick up to the porch roof.
  rect(brick, 'N', Y1, PX0, X1, Z_BASE, Z_TOP, 0.02)

  // Railway side: a tall steel window per bay high up (no photo shows it).
  for (let i = 0; i < 6; i++) { const m = (Y1 - Y0) / 6, a = Y0 + i * m; sash('W', X0, a + 1.4, a + m - 1.4, G + 4.6, Z_ROOF - 1.4, 4, 3) }

  // Alley side, from the plaza: the main entrance under a canopy, three small
  // windows, then a glazed run with roll-up doors to the south-west corner.
  sash('E', X1, 13.7, 17.0, 6.5, 7.95, 4, 3)
  sash('E', X1, 13.7, 17.0, 3.9, 5.9, 4, 3)
  sash('E', X1, 13.7, 17.0, G + 0.1, 3.9, 4, 1)
  for (const a of [10.9, 7.6, 4.3]) rect(win, 'E', X1, a, a + 0.8, 6.95, 8.0)
  for (const [a, b] of [[-2.6, 1.4], [-7.6, -3.7], [-13.6, -9.6], [-18.8, -14.7]] as AZ[]) {
    sash('E', X1, a, b, 6.1, 8.1, 4, 3)
    sash('E', X1, a, b, G + 0.1, 5.0, 4, 3)
  }
  rect(brick, 'E', X1, -8.9, -8.3, Z_BASE, 8.1, 0.05)
  for (const [a, b, out] of [[10.9, 17.8, 2.5], [-3.5, 1.7, 1.8]]) canopy([X1, X1 + out, a, b])
  // South-west end: a window over a canopy as wide (photo, aerial).
  sash('S', Y0, -4.4, 4.4, 6.2, 8.1, 8, 3)
  canopy([-5.0, 5.0, Y0 - 1.7, Y0])

  // The porch end wall: roll-up door, door and window on each floor.
  for (const z of [G + 0.1, Z_DECK]) {
    const h = z > 3 ? 1.95 : 2.2
    sash('N', Y1, 2.0, 6.0, z, z + h, 4, 4)
    rect(win, 'N', Y1, -0.3, 0.7, z, z + h - 0.1)
    sash('N', Y1, -3.4, -0.9, z + 0.4, z + h - 0.1, 4, 3)
  }
  rect(win, 'N', Y1, -9.9, -8.9, Z_DECK + 0.9, 7.9)

  // The two-storey porch: steel posts, a deck, a flat roof.
  const posts = [PX0 + 0.2, -4.95, 0.7, X1 - 0.2]
  for (const x of posts) box(steel, x - 0.15, x + 0.15, PY1 - 0.35, PY1 - 0.05, 0, Z_PORCH, 0, null)
  box(steel, PX0, X1, Y1, PY1, Z_DECK - 0.45, Z_DECK, 0, steel, [false, true, true, true])
  soffit(steel, PX0, X1, Y1, PY1, Z_DECK - 0.45)
  box(metal, PX0 - 0.2, X1 + 0.2, Y1, PY1 + 0.2, Z_TOP - 0.2, Z_TOP, 0, metal, [false, true, true, true])
  box(steel, PX0 - 0.2, X1 + 0.2, Y1, PY1 + 0.2, Z_PORCH, Z_TOP - 0.2, 0, null, [false, true, true, true])
  soffit(steel, PX0 - 0.2, X1 + 0.2, Y1, PY1 + 0.2, Z_PORCH)
  // Railings: a top rail, and in the detail model bars and posts.
  const rail = (z: number, h: number) => {
    box(steel, PX0 + 0.3, X1 - 0.3, PY1 - 0.35, PY1 - 0.29, z, z + h, 0)
    box(steel, X1 - 0.25, X1 - 0.19, Y1 + 0.1, PY1 - 0.3, z, z + h, 0)
    box(steel, PX0 + 0.19, PX0 + 0.25, Y1 + 0.1, PY1 - 0.3, z, z + h, 0)
  }
  rail(Z_DECK + 1.0, 0.08)
  if (detail) {
    for (const z of [0.25, 0.5, 0.75]) rail(Z_DECK + z, 0.04)
    for (const x of [-6.5, -3.0, -1.2, 2.6, 4.4]) box(steel, x - 0.04, x + 0.04, PY1 - 0.37, PY1 - 0.29, Z_DECK, Z_DECK + 1.0, 0, null)
  }

  // ---- The three signs, all pale timber with dark letters. ----
  // The alley panel: planks between two timber posts, on the porch's side.
  {
    const a = 20.1, b = 22.5, x = X1 + 0.12, z1 = 8.0
    box(wood, X1 - 0.22, x, a, b, Z_DECK, z1, 0.03)
    soffit(wood, X1 - 0.22, x, a, b, Z_DECK)
    for (const y of [a + 0.2, b - 0.2]) box(wood, X1 - 0.22, x - 0.03, y - 0.19, y + 0.19, z1, Z_PORCH, 0, null)
    if (detail) for (let z = Z_DECK + 0.3; z < z1; z += 0.3) rect(steel, 'E', x, a, b, z - 0.012, z + 0.012, 0.01)
    const face: Face = (u, v, w) => [x + w, a + u, v]
    const d = detail ? 0.07 : 0.03
    // TROLLEY with its small raised O over a bar, BARN under it.
    const h = 0.44, up = 7.18, k = 0.74, set: [string, number][] = [['T', 0.06], ['R', 0.33], ['L', 0.87], ['L', 1.12], ['E', 1.37], ['Y', 1.6]]
    for (const [c, u] of set) letter(face, c, u, up, h, d, k)
    letter(face, 'O', 0.615, up + 0.15, h * 0.66, d, 0.9)
    outline(steel, face, [[0.61, up + 0.02], [0.79, up + 0.02], [0.79, up + 0.09], [0.61, up + 0.09]], d)
    line(face, 'BARN', 0.42, 1.24, 6.66, 0.44, d, 0.8)
  }
  // The plaza post sign: TROLLEY BARN down the porch's second post.
  {
    const c = -4.95, y = PY1 + 0.3
    box(wood, c - 0.21, c + 0.21, PY1 - 0.05, y, 5.42, 8.85, 0)
    soffit(wood, c - 0.21, c + 0.21, PY1 - 0.05, y, 5.42)
    const face: Face = (u, v, w) => [c - u, y + w, v], d = detail ? 0.08 : 0.03
    column(face, 'TROLLEY', 0, 8.74, 6.86, 0.235, d)
    column(face, 'BARN', 0, 6.62, 5.5, 0.235, d)
  }
  // The blade sign over the alley at the south-west corner: a timber column,
  // an arm lettered BARN and a foot cut back at its outer corner; the same on
  // both faces (the alley photo shows the far one).
  {
    const y0 = Y0 + 0.35, y1 = Y0 + 0.75, x0 = X1 + 0.1
    const prof: Pt[] = [[0, 5.42], [0.3, 5.25], [0.62, 5.5], [0.62, 5.72], [1.25, 5.72], [1.25, 6.28], [0.62, 6.28], [0.62, 8.4], [0, 8.4]]
    box(steel, X1, x0, y0 - 0.08, y1 + 0.08, 5.2, 8.5, 0)
    const at: Face = (u, v, w) => [x0 + u, y0 - w, v]
    outline(wood, at, prof, 0, y0 - y1, true)
    const d = detail ? 0.1 : 0.03
    for (const back of [false, true]) {
      // BARN reads away from the wall to the south-west, toward it on the other face.
      const face: Face = back ? (u, v, w) => [x0 + 1.25 - u, y1 + w, v] : (u, v, w) => [x0 + u, y0 - w, v]
      column(face, 'TROLLEY', back ? 0.96 : 0.29, 8.32, 6.4, 0.25, d)
      line(face, 'BARN', 0.07, 1.11, 5.8, 0.38, d, 0.85)
    }
  }
}

/** A flat steel canopy [x0, x1, y0, y1]. */
function canopy([x0, x1, y0, y1]: number[]) {
  box(steel, x0, x1, y0, y1, 6.0, 6.35, 0)
  soffit(steel, x0, x1, y0, y1, 6.0)
}

// Colours from the daylight photos: silvery-white corrugated cladding (the
// roof is as pale from above), the red brick, one mid grey between the dark
// canopies and letters and the lighter porch steel, pale timber.
for (detail of [false, true]) {
[metal, brick, win, steel, wood, bulbs] = Array.from({ length: 6 }, () => new Part())
barn()
const parts = [
  { part: metal, material: finish('barn-metal', 0xdcdfdf) },
  { part: brick, material: finish('barn-brick', 0xb97563) },
  { part: win, material: PALETTE.window },
  { part: steel, material: finish('barn-steel', 0x565e65) },
  { part: wood, material: finish('barn-sign', 0xd6ae76) },
  { part: bulbs, material: finish('lamp-sign-bulbs', 0x565e65) },
].filter(({ part }) => part.triangles)
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
console.log(parts.map(({ part, material }) => `${material.name}: ${part.triangles}`).join(', '))
if (triangles > (detail ? 5000 : 1500)) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Trolley Barn', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 33, osm: 'way/146307369', height: Z_ROOF,
})
if (glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL(`../models/clt-trolley-barn${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
