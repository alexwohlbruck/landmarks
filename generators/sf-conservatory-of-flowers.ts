/**
 * Conservatory of Flowers, Golden Gate Park, San Francisco: original
 * procedural geometry, CC0-1.0.
 *   bun generators/sf-conservatory-of-flowers.ts
 * writes models/sf-conservatory-of-flowers.glb (low) and
 * models/sf-conservatory-of-flowers.detail.glb (detail, drawn from zoom 16).
 *
 * Map frame: x east, y north, z up, metres, built turned to bearing 354.5
 * (the wings run 5.5 degrees off east-west; the entrance faces south-south-
 * west). Origin = the anchor, the centroid of the OSM outline way/30675038;
 * z = 0 is the lawn in front (the lowest ground under the footprint).
 *
 * What it is: a white-painted wooden glasshouse (1879). An octagonal central
 * pavilion (walls, a bell-shaped lower dome with three gabled dormers, a
 * clerestory drum, an upper dome and a tall finial) with a gabled entrance
 * porch on the south; two long wings with curved glass roofs; two end
 * pavilions running north-south with apsidal south ends, a cupola where their
 * ridge crosses the wing's and a small gabled door at each apse; lower ridge
 * glasshouses and a flat-roofed service block behind. Everything is white
 * frame and glass: it reads as a white lattice.
 *
 * Evidence
 * - OSM way/30675038 (building=conservatory, height 15), fetched with
 *   tools/osm.py: the whole glasshouse, the back ranges included. Nothing
 *   else is under the model (the nursery greenhouses north of y = 19 are
 *   separate ways and are not drawn).
 * - USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023), 0.5 m DSM, read in this
 *   frame with tools/lidar_frame.py; heights are above the front lawn
 *   (75.35 m NAVD88; the ground behind is 0.3-0.5 m higher). Measured:
 *   - central pavilion: axis at (1.0, -2.5); octagon 18 m across the flats
 *     (x -8..10, y -11.5..6.5); the lower dome reaches 9.2-9.4 at r 5-6 and
 *     6-7 near the octagon's corners; the side and front dormer ridges hold
 *     9.1-9.3 out to the walls (no dormer shows on the north side); the drum
 *     cornice 11.9-12.1 at r 5; the upper dome 14.6 at r 4, 15.7 at r 3,
 *     16.3 at r 2, 16.8 at r 1; the highest return 19.9 (on the finial);
 *   - entrance porch: the gabled centre bay to y -20.5, ridge 5.4 on x = 1;
 *     the flanking lean-tos x -3..5, y -19.5..-11.5, 3.4 at their outer
 *     edges, 3.9-4.5 against the centre bay;
 *   - wings: y -8.5..3.5, eaves 1.6-1.8, the curved roof 3.1 / 3.8 / 4.4 /
 *     4.9 at 4.5 / 3.5 / 2.5 / 1.5 m from the ridge line y = -2.5, crest
 *     5.4 including the cresting;
 *   - end pavilions: centred x -30.2 and 32.4 (mirrored about the dome's
 *     axis, so drawn at -30.3 and 32.3), 12 m wide, the same section as the
 *     wings, the apse centred y -12.3 with its foot at -18.3, a door porch
 *     to -19.4 at 3.2-3.4; a cupola at the crossing with the wing ridge
 *     (y -2.5), 8.6 / 9.0 at its finial;
 *   - back ranges: west two ridge glasshouses (x -31..-4, y 5.6..11.8 and
 *     x -25..-4, y 11.8..17.6), eaves/valleys 2.6, ridges 3.9; a flat
 *     service block behind the dome (x -3.5..4.5, y 6.5..17.6) at 5.3-6.1;
 *     east one glasshouse x 5.5..19.5, y 6..16, ridge 5.3 on y = 11, eaves
 *     3.0, and a lower one x 19.5..35, y 6..11.5, ridge 4.2; a courtyard
 *     (lawn) between them and the wings, y 3.5..5.6.
 *   The lidar outline runs about 1 m further south and 2 m further north than
 *   the OSM way; x agrees. The model follows the lidar.
 * - Mapterhorn terrain (tools/terrain.ts grid): the site is flat to 0.5 m.
 * - Published (Wikipedia; NRHP 1971; HABS CA-2227): 1879, wood and glass,
 *   the oldest municipal wooden conservatory in the US; white-painted;
 *   restored 1999-2003.
 * - Photos (Wikimedia Commons):
 *   - "Front of Conservatory of Flowers, San Francisco.jpg", Kefr4000,
 *     CC BY-SA 4.0 (south front, the whole length);
 *   - "Summer of Love 50th, Conservatory of Flowers San Francisco - 02.jpg",
 *     Frank Schulenburg, CC BY-SA 4.0 (the central pavilion face-on, at night);
 *   - "SF Conservatory of Flowers 3.jpg", WolfmanSF, CC BY-SA 3.0 (from the
 *     south-east);
 *   - "San Francisco Conservatory of Flowers-4/-5/-6/-7.jpg", Almonroth,
 *     CC BY-SA 3.0 (from the south-east, the domes and east pavilion);
 *   - "San Francisco Conservatory of Flowers 2.jpg", nlamore, CC BY 2.0
 *     (south front);
 *   - HABS CAL,38-SANFRA,147- photos 1 (front elevation), 2 (oblique of the
 *     central pavilion), 3 (central pavilion and entrance), 5 (end wing and
 *     secondary entrance), 6 (rooftops from the north), public domain
 *     (Library of Congress, via Commons).
 *   Flickr (Openverse): "SF Conservatory of Flowers at night", hortulus,
 *   CC BY 2.0 (the night look); "Conservatory of Flowers, Golden Gate Park,
 *   San Francisco", Stephen Kelly, CC BY 2.0 (south front at dusk).
 *
 * Estimated (from the photos, scaled by the lidar): the wall height of the
 * central pavilion (cornice 4.75-5.4, the frieze of lattice windows under
 * it), the lower dome's bell profile between the lidar points, the drum's
 * base (9.35), the dormers' fronts (r 8.6, eaves 8.0), the finial's tip
 * (21.0: the photos show a spire about 4 m over the dome; lidar only hit
 * it at 19.9); the porch's fanlight and doors; the wing and pavilion walls
 * (a pale plinth 0.45, white panels to 1.8); the cupolas (1.45 m apothem);
 * the back ranges' walls (white) and the service block's roof (drawn white).
 * Invented: nothing.
 *
 * Low model: the white frame is the base of every surface, and the glass is
 * laid over it as panels, so the frame shows between them as ribs: corner
 * hips raised on both domes, panels about 5 m wide on the wings and one per dome face, so the model reads white at 80 px. Cresting on
 * the ridges and cornices is a solid white band; the finials are bold.
 * Detail model: the same building with panels about 1.1 m, the cresting as
 * pickets on a rail, pinnacles on the octagon's corners, arched panels in
 * the wing walls, the frieze and wall glazing split into lights.
 *
 * Materials: conservatory-white (frame, walls, cresting); glass (roofs and
 * domes, dark at night); window (wall glazing, the drum's lattice, the
 * cupolas and fanlights, near-white like the glass by day (the glass is whitewashed), lit
 * at night as the drum and cupolas are in the night photo); window-2 (the
 * frieze of lattice lights, darker, as it reads in the photos); entrance
 * (the doors); conservatory-plinth (the base, light: it reads white in the photos), entrance as dark glass doors (lit at night). Night: the white walls carry
 * a floodlight wash, strongest at the foot (the uplights in the night
 * photo) and on the drum; the domes stay dark.
 *
 * Doubts: the north side and the back ranges are seen only in HABS 6 (from
 * the north, 1980s) and the lidar; their walls are guessed. The OSM outline
 * is about 3 m shorter north-south than the lidar.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { lathe, report } from './sf-de-young'

const ANCHOR = { lng: -122.46023301, lat: 37.77263055 }
const ID = 'sf-conservatory-of-flowers'

type XY = [number, number]
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const subV = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]
const area3 = (a: V3, b: V3, c: V3) => Math.hypot(...crs(subV(b, a), subV(c, a))) / 2

/** A convex planar polygon facing `n` (the winding follows n). */
function poly(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i + 1 < pts.length; i++) {
    if (area3(pts[0], pts[i], pts[i + 1]) < 1e-6) continue
    p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [n, n, n])
  }
}
/** A planar polygon facing whichever way `hint` points. */
function polyH(p: Part, pts: V3[], hint: V3) {
  let n = nrm(crs(subV(pts[1], pts[0]), subV(pts[2], pts[0])))
  if (dot(n, hint) < 0) n = mul(n, -1)
  poly(p, pts, n)
}
/** An axis-aligned box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false, top = true) {
  poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  poly(p, [[x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1]], [0, 1, 0])
  poly(p, [[x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1]], [-1, 0, 0])
  poly(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
  if (top) poly(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (bottom) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
}
/** A bar of rectangular section along a polyline lying on a surface: w wide, standing h proud along `outs`. */
function rib(p: Part, pts: V3[], outs: V3[], w: number, h: number, caps = true) {
  const sec = (i: number) => {
    const d = nrm(subV(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]))
    const o = nrm(outs[i]), s = nrm(crs(d, o))
    const a = pts[i]
    return [add(a, mul(s, -w / 2)), add(a, mul(s, w / 2)), add(add(a, mul(s, w / 2)), mul(o, h)), add(add(a, mul(s, -w / 2)), mul(o, h))]
  }
  const S = pts.map((_, i) => sec(i))
  for (let i = 0; i + 1 < pts.length; i++) {
    const A = S[i], B = S[i + 1]
    const c = mul(add(add(pts[i], pts[i + 1]), mul(add(nrm(outs[i]), nrm(outs[i + 1])), h * 0.5)), 0.5)
    for (let k = 1; k < 4; k++) { // sides and top; the face on the surface is left out
      const j = (k + 1) % 4
      const q = [A[k], A[j], B[j], B[k]]
      const m = mul(add(add(q[0], q[1]), add(q[2], q[3])), 0.25)
      polyH(p, q, subV(m, c))
    }
  }
  if (caps) {
    polyH(p, S[0], subV(pts[0], pts[1]))
    polyH(p, S[S.length - 1], subV(pts[pts.length - 1], pts[pts.length - 2]))
  }
}

type Surf = (u: number, v: number) => V3
/** Numeric unit normal of a parametric surface, turned to agree with `hint`. */
function snrm(P: Surf, u: number, v: number, hint: V3, du = 1e-3, dv = 1e-3) {
  const a = subV(P(u + du, v), P(u - du, v)), b = subV(P(u, v + dv), P(u, v - dv))
  let n = nrm(crs(a, b))
  if (dot(n, hint) < 0) n = mul(n, -1)
  return n
}
/**
 * A parametric surface over the grid us x vs: the frame (`base`) as a plain
 * skin, and, when `glass` is given, a panel over every cell inset `gap`/2
 * metres from each cell edge and lifted `off` along the normal, so the frame
 * shows round it as ribs. `out(u, v)` points outward. `skip(i, j)` leaves a
 * cell's panel out.
 */
function skin(base: Part | null, glass: Part | null, P: Surf, us: number[], vs: number[], out: (u: number, v: number) => V3, gap = 0.3, off = 0.04, skip?: (i: number, j: number) => boolean, gv = 1) {
  const su = 1e-4 * Math.abs(us[us.length - 1] - us[0] || 1), sv = 1e-4 * Math.abs(vs[vs.length - 1] - vs[0] || 1)
  const N = (u: number, v: number) => snrm(P, u, v, out(u, v), su, sv)
  const tri = (part: Part, c: [V3, V3][], a: number, b: number, d: number) => {
    if (area3(c[a][0], c[b][0], c[d][0]) < 1e-6) return
    part.tri(c[a][0], c[b][0], c[d][0], undefined, undefined, undefined, [c[a][1], c[b][1], c[d][1]])
  }
  for (let i = 0; i + 1 < us.length; i++) {
    const u0 = us[i], u1 = us[i + 1]
    if (base) for (let j = 0; j + 1 < vs.length; j++) {
      const v0 = vs[j], v1 = vs[j + 1]
      const c = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([u, v]) => [P(u, v), N(u, v)] as [V3, V3])
      tri(base, c, 0, 1, 2); tri(base, c, 0, 2, 3)
    }
    if (glass) for (let j = 0; j + 1 < vs.length; j += gv) {
      if (skip && skip(i, j)) continue
      const jt = Math.min(vs.length - 1, j + gv)
      const v0 = vs[j], v1 = vs[jt], um = (u0 + u1) / 2, vm = vs[Math.min(jt, j + 1)] * 0.5 + v0 * 0.5
      const wu = Math.hypot(...subV(P(u1, vm), P(u0, vm)))
      let wv = 0
      for (let k = j; k < jt; k++) wv += Math.hypot(...subV(P(um, vs[k + 1]), P(um, vs[k])))
      if (wu < gap * 1.6 || wv < gap * 1.6) continue
      const fu = gap / 2 / wu
      const a0 = lerp(u0, u1, fu), a1 = lerp(u0, u1, 1 - fu)
      // the panel's rows: the cells' v lines, with its outer edges pulled in by gap/2
      const first = Math.hypot(...subV(P(um, vs[j + 1]), P(um, vs[j]))), last = Math.hypot(...subV(P(um, vs[jt]), P(um, vs[jt - 1])))
      const rows = vs.slice(j, jt + 1)
      rows[0] = lerp(vs[j], vs[j + 1], gap / 2 / first)
      rows[rows.length - 1] = lerp(vs[jt], vs[jt - 1], gap / 2 / last)
      for (let k = 0; k + 1 < rows.length; k++) {
        const c = [[a0, rows[k]], [a1, rows[k]], [a1, rows[k + 1]], [a0, rows[k + 1]]].map(([u, v]) => { const n = N(u, v); return [add(P(u, v), mul(n, off)), n] as [V3, V3] })
        tri(glass, c, 0, 1, 2); tri(glass, c, 0, 2, 3)
      }
    }
  }
}
const steps = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n))
/** Steps from a to b at most about `max` apart. */
const stepsMax = (a: number, b: number, max: number) => steps(a, b, Math.max(1, Math.round(Math.abs(b - a) / max)))

// --- Measured layout (see the header) ---
const C: XY = [1.0, -2.5] // the central pavilion's axis
const OCT = 9.0 // its apothem
const T8 = Math.tan(Math.PI / 8)
const YC = -2.5 // the wings' ridge line
const HALF = 6.0 // half-width of the wings and end pavilions
const EAVE = 1.8, CREST = 5.0
const PAV_X = [C[0] - 31.3, C[0] + 31.3] // the end pavilions' centre lines
const APSE_Y = -12.3 // centre of the apses
const BACK_Y = 3.5 // the wings' and pavilions' back walls

// the curved roof's section: a circular segment from the eaves to the crest
const ARC_R = (HALF * HALF + (CREST - EAVE) ** 2) / (2 * (CREST - EAVE))
const ARC_Z0 = CREST - ARC_R
const ARC_A0 = Math.asin((EAVE - ARC_Z0) / ARC_R)
/** The section at s from 0 (south / west eave) to 1 (north / east eave): (offset from the ridge line, z). */
const arc = (s: number): XY => { const a = lerp(Math.PI - ARC_A0, ARC_A0, s); return [ARC_R * Math.cos(a), ARC_Z0 + ARC_R * Math.sin(a)] }

/** A face of an octagon about (cx, cy): face k = 0 looks south, counting anticlockwise; s from -1 to 1 across it. */
const octAt = (cx: number, cy: number, k: number, s: number, a: number, z: number): V3 => {
  const th = -Math.PI / 2 + (k * Math.PI) / 4
  const c = Math.cos(th), sn = Math.sin(th)
  return [cx + a * c - s * a * T8 * sn, cy + a * sn + s * a * T8 * c, z]
}
const faceN = (k: number): V3 => { const th = -Math.PI / 2 + (k * Math.PI) / 4; return [Math.cos(th), Math.sin(th), 0] }
/** An octagonal surface through (apothem, z) points: u in [0, 8] round the faces, v the profile index. */
const octSurf = (cx: number, cy: number, prof: XY[]): Surf => (u, v) => {
  const k = Math.min(7, Math.floor(u)), s = (u - k) * 2 - 1
  const j = Math.max(0, Math.min(prof.length - 2, Math.floor(v))), t = v - j
  return octAt(cx, cy, k, s, lerp(prof[j][0], prof[j + 1][0], t), lerp(prof[j][1], prof[j + 1][1], t))
}
const octUs = (cols: number) => { const r: number[] = []; for (let k = 0; k < 8; k++) for (let c = 0; c < cols; c++) r.push(k + c / cols); r.push(8); return r }

export function build(D: boolean) {
  const white = new Part(), glass = new Part(), win = new Part(), frieze = new Part(), door = new Part(), brick = new Part()
  const GAP = D ? 0.18 : 0.5 // the white frame showing between panels
  const BAY = D ? 1.15 : 5.0 // panel width along the long roofs
  const CREST_H = D ? 0.55 : 0.5

  /** Cresting along a straight line at height z: a solid band (low) or spear pickets on a rail (detail). */
  function cresting(a: XY, b: XY, z: number, h = CREST_H) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L
    const nx = -dy, ny = dx
    const P = (s: number, o: number, zz: number): V3 => [a[0] + dx * s + nx * o, a[1] + dy * s + ny * o, zz]
    const slab = (s0: number, s1: number, z0: number, z1: number, th: number) => {
      const q = [P(s0, -th, z0), P(s1, -th, z0), P(s1, th, z0), P(s0, th, z0)]
      const r = [P(s0, -th, z1), P(s1, -th, z1), P(s1, th, z1), P(s0, th, z1)]
      poly(white, [q[0], q[1], r[1], r[0]], [-nx, -ny, 0]); poly(white, [q[2], q[3], r[3], r[2]], [nx, ny, 0])
      poly(white, [q[1], q[2], r[2], r[1]], [dx, dy, 0]); poly(white, [q[3], q[0], r[0], r[3]], [-dx, -dy, 0])
      poly(white, r, [0, 0, 1])
    }
    if (!D) { slab(0, L, z - 0.05, z + h, 0.11); return }
    slab(0, L, z - 0.05, z + 0.14, 0.05) // the rail
    const n = Math.max(1, Math.round(L / 0.6))
    for (let i = 0; i <= n; i++) {
      const s = Math.min(L - 0.05, Math.max(0.05, (L * i) / n))
      const tall = i % 2 === 0 ? h : h * 0.7
      slab(s - 0.04, s + 0.04, z + 0.1, z + tall - 0.12, 0.035)
      const tip: V3 = P(s, 0, z + tall + 0.06), mid = P(s, 0, z + tall - 0.1)
      const ring = [P(s - 0.09, 0, z + tall - 0.12), P(s, -0.06, z + tall - 0.12), P(s + 0.09, 0, z + tall - 0.12), P(s, 0.06, z + tall - 0.12)]
      for (let k = 0; k < 4; k++) polyH(white, [ring[k], ring[(k + 1) % 4], tip], subV(mul(add(ring[k], ring[(k + 1) % 4]), 0.5), mid))
    }
  }
  /** A turned finial of height H standing at (x, y, z); k scales its girth. */
  function finial(x: number, y: number, z: number, H: number, k: number) {
    if (D) lathe(white, [[0.55 * k, z], [0.6 * k, z + 0.12 * H], [0.32 * k, z + 0.2 * H], [0.55 * k, z + 0.32 * H], [0.5 * k, z + 0.42 * H], [0.2 * k, z + 0.5 * H], [0.3 * k, z + 0.62 * H], [0.12 * k, z + 0.72 * H], [0.06 * k, z + 0.95 * H], [0, z + H]], k < 0.5 ? 8 : 12, [x, y])
    else lathe(white, [[0.6 * k, z], [0.6 * k, z + 0.15 * H], [0.55 * k, z + 0.4 * H], [0.25 * k, z + 0.55 * H], [0.12 * k, z + 0.8 * H], [0, z + H]], 6, [x, y])
  }

  // ================================================================ the central pavilion
  const octP = (k: number, s: number, a: number, z: number) => octAt(C[0], C[1], k, s, a, z)
  const radial = (p: V3, z0: number): V3 => [p[0] - C[0], p[1] - C[1], p[2] - z0]
  const octWall = (part: Part, a: number, z0: number, z1: number) => {
    for (let k = 0; k < 8; k++) poly(part, [octP(k, -1, a, z0), octP(k, 1, a, z0), octP(k, 1, a, z1), octP(k, -1, a, z1)], faceN(k))
  }
  /** A flush panel on octagon face k: across s0..s1, up z0..z1, `off` proud of apothem a. */
  const octPanel = (part: Part, k: number, a: number, s0: number, s1: number, z0: number, z1: number, off = 0.04) => {
    const n = faceN(k), d = mul(n, off)
    poly(part, [add(octP(k, s0, a, z0), d), add(octP(k, s1, a, z0), d), add(octP(k, s1, a, z1), d), add(octP(k, s0, a, z1), d)], n)
  }
  /** A sloped band between two apothems and heights (a cornice's soffit or top). */
  const octBand = (part: Part, a0: number, z0: number, a1: number, z1: number) => {
    for (let k = 0; k < 8; k++) polyH(part, [octP(k, -1, a0, z0), octP(k, 1, a0, z0), octP(k, 1, a1, z1), octP(k, -1, a1, z1)], add(faceN(k), [0, 0, a1 < a0 ? 0.5 : a1 > a0 ? -0.5 : 0]))
  }
  const octCap = (part: Part, a: number, z: number) => { for (let k = 0; k < 8; k++) poly(part, [[C[0], C[1], z], octP(k, -1, a, z), octP(k, 1, a, z)], [0, 0, 1]) }

  // the plinth, the walls with their glazing, the frieze of lattice lights, the cornice
  octWall(brick, OCT + 0.08, 0, 0.5)
  octWall(white, OCT, 0.5, 4.75)
  for (const k of [1, 3, 4, 5, 7]) { // the faces the porch and wings leave open
    if (D) {
      for (let c = 0; c < 6; c++) octPanel(win, k, OCT, -0.88 + c * 0.3, -0.88 + c * 0.3 + 0.24, 0.85, 3.8)
      for (let c = 0; c < 8; c++) octPanel(frieze, k, OCT, -0.9 + c * 0.226, -0.9 + c * 0.226 + 0.17, 4.05, 4.55)
    } else {
      for (let c = 0; c < 3; c++) octPanel(win, k, OCT, -0.86 + c * 0.6, -0.86 + c * 0.6 + 0.52, 0.85, 3.8)
      octPanel(frieze, k, OCT, -0.9, 0.9, 4.0, 4.6)
    }
  }
  // the south face keeps the ends of its frieze over the porch's lean-tos
  if (D) for (const c of [0, 1, 6, 7]) octPanel(frieze, 0, OCT, -0.9 + c * 0.226, -0.9 + c * 0.226 + 0.17, 4.05, 4.55)
  else { octPanel(frieze, 0, OCT, -0.9, -0.5, 4.0, 4.6); octPanel(frieze, 0, OCT, 0.5, 0.9, 4.0, 4.6) }
  octBand(white, OCT, 4.75, OCT + 0.35, 4.95)
  octWall(white, OCT + 0.35, 4.95, 5.35)
  octBand(white, OCT + 0.35, 5.35, OCT - 0.1, 5.4)
  // corner piers
  for (let k = 0; k < 8; k++) {
    const P0 = octP(k, 1, OCT, 0.5), o = nrm([P0[0] - C[0], P0[1] - C[1], 0])
    rib(white, [P0, [P0[0], P0[1], 4.75]], [o, o], D ? 0.5 : 0.6, D ? 0.12 : 0.15)
  }

  // the lower dome: a bell from the cornice to the drum
  const LOWER: XY[] = [[OCT - 0.1, 5.4], [8.75, 6.5], [8.25, 7.55], [7.45, 8.45], [6.4, 9.05], [5.25, 9.35]]
  const lowerP = octSurf(C[0], C[1], LOWER)
  const dormerFaces = [0, 2, 6]
  const lowCols = D ? 6 : 1
  // (the panels run on behind the dormers, which hide them)
  skin(white, glass, lowerP, octUs(lowCols), steps(0, LOWER.length - 1, D ? 10 : 5), (u, v) => radial(lowerP(u, v), 0), GAP, 0.04, undefined, D ? 1 : 3)
  /** A rib down an octagonal surface at lateral s of face k. */
  const hip = (prof: XY[], s: number, k: number, w: number, h: number, n: number, z0: number) => {
    const P = octSurf(C[0], C[1], prof), u = Math.min(7.9999, Math.max(1e-4, k + (s + 1) / 2))
    const vs = steps(0, prof.length - 1, n)
    rib(white, vs.map((v) => P(u, v)), vs.map((v) => snrm(P, u, v, radial(P(u, v), z0), 1e-4, 1e-4)), w, h)
  }
  for (let k = 0; k < 8; k++) {
    hip(LOWER, 1, k, D ? 0.3 : 0.45, D ? 0.14 : 0.18, D ? 10 : 5, 0)
    if (D && !dormerFaces.includes(k)) hip(LOWER, 0, k, 0.2, 0.1, 10, 0)
  }

  // the dormers: gabled, on the south, east and west faces
  for (const k of dormerFaces) {
    const n = faceN(k), t: V3 = [-n[1], n[0], 0]
    const at = (a: number, s: number, z: number): V3 => [C[0] + n[0] * a + t[0] * s, C[1] + n[1] * a + t[1] * s, z]
    const A = 8.6, BACK = 5.0, W = 1.55, E = 8.0, R = 9.3, Z0 = 5.35
    poly(white, [at(A, -W, Z0), at(A, W, Z0), at(A, W, E), at(A, 0, R), at(A, -W, E)], n)
    poly(white, [at(BACK, -W, Z0), at(A, -W, Z0), at(A, -W, E), at(BACK, -W, E)], mul(t, -1))
    poly(white, [at(A, W, Z0), at(BACK, W, Z0), at(BACK, W, E), at(A, W, E)], t)
    const ov = 0.25
    for (const sg of [-1, 1]) {
      const q = [at(A + ov, sg * (W + ov), E - 0.12), at(BACK, sg * (W + ov), E - 0.12), at(BACK, 0, R), at(A + ov, 0, R)]
      const up = (() => { const m = nrm(crs(subV(q[1], q[0]), subV(q[3], q[0]))); return m[2] > 0 ? m : mul(m, -1) })()
      poly(white, q, up)
      const g = [lerp3(q[0], q[1], 0.1), lerp3(q[0], q[1], 0.9), lerp3(q[3], q[2], 0.9), lerp3(q[3], q[2], 0.1)]
      const pane = [lerp3(g[0], g[3], 0.12), lerp3(g[1], g[2], 0.12), lerp3(g[2], g[1], 0.12), lerp3(g[3], g[0], 0.12)].map((p) => add(p, mul(up, 0.04)))
      poly(glass, pane, up)
    }
    // bargeboards along the gable, a finial at its peak
    rib(white, [at(A + 0.3, -W - 0.3, E - 0.15), at(A + 0.3, 0, R + 0.05)], [n, n], 0.28, 0.2)
    rib(white, [at(A + 0.3, 0, R + 0.05), at(A + 0.3, W + 0.3, E - 0.15)], [n, n], 0.28, 0.2)
    // the window: round-headed
    const F = A + 0.05, arcN = D ? 10 : 6, sp = 7.85
    if (D) for (let c = 0; c < 4; c++) poly(win, [at(F, -1.15 + c * 0.6, 5.6), at(F, -0.67 + c * 0.6, 5.6), at(F, -0.67 + c * 0.6, sp), at(F, -1.15 + c * 0.6, sp)], n)
    else poly(win, [at(F, -1.15, 5.6), at(F, 1.15, 5.6), at(F, 1.15, sp), at(F, -1.15, sp)], n)
    for (let i = 0; i < arcN; i++) {
      const a0 = (Math.PI * i) / arcN, a1 = (Math.PI * (i + 1)) / arcN
      poly(win, [at(F, 0, sp), at(F, 1.15 * Math.cos(a0), sp + 0.95 * Math.sin(a0)), at(F, 1.15 * Math.cos(a1), sp + 0.95 * Math.sin(a1))], n)
    }
    const fp = at(A + 0.15, 0, 0)
    finial(fp[0], fp[1], R, D ? 1.3 : 1.2, D ? 0.4 : 0.45)
    if (D) for (const s of [-1, 1]) { const q = at(A + 0.1, s * (W + 0.1), 0); finial(q[0], q[1], E, 0.9, 0.3) }
  }
  // pinnacles on the octagon's corners, over the cornice (detail)
  if (D) for (let k = 0; k < 8; k++) { const p = octP(k, 1, OCT + 0.2, 0); finial(p[0], p[1], 5.35, 1.1, 0.35) }

  // the clerestory drum: lattice lights between white posts, under a crested cornice
  const DRUM = 4.95
  octWall(white, DRUM, 9.3, 11.65)
  for (let k = 0; k < 8; k++) {
    if (D) for (let c = 0; c < 3; c++) {
      octPanel(win, k, DRUM, -0.86 + c * 0.6, -0.86 + c * 0.6 + 0.52, 9.6, 10.45)
      octPanel(win, k, DRUM, -0.86 + c * 0.6, -0.86 + c * 0.6 + 0.52, 10.6, 11.45)
    }
    else for (const [s0, s1] of [[-0.82, -0.06], [0.06, 0.82]]) { octPanel(win, k, DRUM, s0, s1, 9.6, 10.45); octPanel(win, k, DRUM, s0, s1, 10.65, 11.45) }
  }
  octBand(white, DRUM, 11.65, DRUM + 0.4, 11.85)
  octWall(white, DRUM + 0.4, 11.85, 12.15)
  octCap(white, DRUM + 0.4, 12.15)
  for (let k = 0; k < 8; k++) {
    const a = octP(k, -1, DRUM + 0.3, 0), b = octP(k, 1, DRUM + 0.3, 0)
    cresting([a[0], a[1]], [b[0], b[1]], 12.15, D ? 0.5 : 0.45)
  }

  // the upper dome: octagonal, swelling a little over the drum
  const UPPER: XY[] = [[5.05, 12.15], [5.2, 12.85], [5.0, 13.65], [4.5, 14.35], [3.85, 14.9], [3.0, 15.6], [2.0, 16.25], [1.0, 16.75], [0.55, 16.9]]
  const upperP = octSurf(C[0], C[1], UPPER)
  skin(white, glass, upperP, octUs(D ? 4 : 1), steps(0, UPPER.length - 1, D ? 16 : 8), (u, v) => radial(upperP(u, v), 11), GAP, 0.04,
    (_, j) => !D && j === 0, D ? 1 : 4)
  octCap(white, 0.55, 16.9)
  for (let k = 0; k < 8; k++) {
    hip(UPPER, 1, k, D ? 0.3 : 0.4, D ? 0.14 : 0.18, D ? 16 : 8, 11)
    if (D) hip(UPPER, 0, k, 0.2, 0.1, 16, 11)
  }
  if (D) for (let k = 0; k < 8; k++) rib(white, [octP(k, -1, 5.0, 13.65), octP(k, 1, 5.0, 13.65)], [faceN(k), faceN(k)], 0.2, 0.1)
  // the lantern and the finial
  lathe(white, [[0.95, 16.75], [1.0, 17.0], [0.7, 17.35], [0.75, 17.8], [0.55, 18.1], [0, 18.1]], D ? 12 : 8, C, 0, true)
  finial(C[0], C[1], 18.1, 2.9, D ? 0.75 : 0.85)

  // ================================================================ the entrance porch
  {
    const x0 = C[0] - 1.35, x1 = C[0] + 1.35, yf = -20.5, yb = C[1] - OCT + 0.3, eave = 3.7, ridge = 5.3, xm = C[0]
    box(brick, x0 - 0.06, x1 + 0.06, yf - 0.06, yb, 0, 0.45, false, false)
    poly(white, [[x0, yf, 0.45], [x1, yf, 0.45], [x1, yf, eave], [xm, yf, ridge], [x0, yf, eave]], [0, -1, 0])
    poly(white, [[x1, yf, 0.45], [x1, yb, 0.45], [x1, yb, eave], [x1, yf, eave]], [1, 0, 0])
    poly(white, [[x0, yb, 0.45], [x0, yf, 0.45], [x0, yf, eave], [x0, yb, eave]], [-1, 0, 0])
    // the roof: white frame and glass, overhanging the front
    const ov = 0.3
    for (const sg of [-1, 1]) {
      const xe = sg > 0 ? x1 + ov : x0 - ov
      const P: Surf = (u, v) => [lerp(xm, xe, v), lerp(yf - ov, yb, u), lerp(ridge, eave - 0.12, v)]
      skin(white, glass, P, stepsMax(0, 1, D ? 0.12 : 0.34), [0, 1], () => [sg, 0, 1.5], GAP)
      polyH(white, [[xm, yf - ov, ridge - 0.12], [xe, yf - ov, eave - 0.24], [sg > 0 ? x1 : x0, yf, eave - 0.24], [xm, yf, ridge - 0.12]], [0, 0, -1])
    }
    rib(white, [[x0 - ov - 0.05, yf - ov - 0.05, eave - 0.2], [xm, yf - ov - 0.05, ridge + 0.02]], [[0, -1, 0], [0, -1, 0]], 0.32, 0.18)
    rib(white, [[xm, yf - ov - 0.05, ridge + 0.02], [x1 + ov + 0.05, yf - ov - 0.05, eave - 0.2]], [[0, -1, 0], [0, -1, 0]], 0.32, 0.18)
    finial(xm, yf - 0.2, ridge, D ? 1.2 : 1.1, D ? 0.4 : 0.45)
    if (D) for (const x of [x0 - ov, x1 + ov]) finial(x, yf - ov, eave - 0.2, 0.8, 0.28)
    cresting([xm, yf], [xm, yb], ridge, D ? 0.45 : 0.4)
    // the front: doors, sidelights, a sign band and the round-headed fanlight
    const F = yf - 0.04
    poly(door, [[xm - 0.75, F, 0.45], [xm + 0.75, F, 0.45], [xm + 0.75, F, 2.5], [xm - 0.75, F, 2.5]], [0, -1, 0])
    // the fanlight: round-headed lights over a transom, filling the gable
    const fz = 3.25, fr = 1.0, arcN = D ? 12 : 8
    poly(win, [[xm - fr, F, 2.8], [xm + fr, F, 2.8], [xm + fr, F, fz], [xm - fr, F, fz]], [0, -1, 0])
    for (let i = 0; i < arcN; i++) {
      const a0 = (Math.PI * i) / arcN, a1 = (Math.PI * (i + 1)) / arcN
      poly(win, [[xm, F, fz], [xm + fr * Math.cos(a0), F, fz + fr * Math.sin(a0)], [xm + fr * Math.cos(a1), F, fz + fr * Math.sin(a1)]], [0, -1, 0])
    }
    if (D) {
      for (const x of [-0.5, 0, 0.5]) rib(white, [[xm + x, F, 2.8], [xm + x, F, fz + Math.sqrt(fr * fr - x * x) - 0.03]], [[0, -1, 0], [0, -1, 0]], 0.07, 0.04, false)
      for (let i = 0; i < 3; i++) poly(white, [[xm - 0.75, F - 0.02, 0.95 + i * 0.55], [xm + 0.75, F - 0.02, 0.95 + i * 0.55], [xm + 0.75, F - 0.02, 1.02 + i * 0.55], [xm - 0.75, F - 0.02, 1.02 + i * 0.55]], [0, -1, 0])
      poly(white, [[xm - 0.03, F - 0.02, 0.45], [xm + 0.03, F - 0.02, 0.45], [xm + 0.03, F - 0.02, 2.5], [xm - 0.03, F - 0.02, 2.5]], [0, -1, 0])
    }
    // the lean-tos either side: glazed walls on a white frame, glass roofs hipped at the front
    for (const sg of [-1, 1]) {
      const xi = sg > 0 ? x1 : x0, xo = xm + sg * 4.1, yl = -19.5, ybk = C[1] - 8.4, lo = 3.0, hi = 3.65
      const X = (f: number) => lerp(xi, xo, f)
      box(brick, Math.min(xi, xo), Math.max(xi, xo), yl - 0.06, ybk, 0, 0.45, false, false)
      poly(white, [[xo, yl, 0.45], [xo, ybk, 0.45], [xo, ybk, lo], [xo, yl, lo]], [sg, 0, 0])
      poly(white, [[xi, yl, 0.45], [xo, yl, 0.45], [xo, yl, lo], [xi, yl, lo]], [0, -1, 0])
      const wl = D ? 0.55 : 1.1
      for (const y of stepsMax(yl + 0.4, ybk - 0.2, wl).slice(0, -1)) {
        const y1 = Math.min(ybk - 0.2, y + wl - (D ? 0.12 : 0.25))
        if (y1 - y > 0.3) poly(win, [[xo + sg * 0.04, y, 1.1], [xo + sg * 0.04, y1, 1.1], [xo + sg * 0.04, y1, lo - 0.7], [xo + sg * 0.04, y, lo - 0.7]], [sg, 0, 0])
      }
      poly(win, [[Math.min(X(0.12), X(0.88)), yl - 0.04, 1.1], [Math.max(X(0.12), X(0.88)), yl - 0.04, 1.1], [Math.max(X(0.12), X(0.88)), yl - 0.04, lo - 0.7], [Math.min(X(0.12), X(0.88)), yl - 0.04, lo - 0.7]], [0, -1, 0])
      poly(frieze, [[xo + sg * 0.05, yl + 0.3, lo - 0.55], [xo + sg * 0.05, ybk - 0.3, lo - 0.55], [xo + sg * 0.05, ybk - 0.3, lo - 0.2], [xo + sg * 0.05, yl + 0.3, lo - 0.2]], [sg, 0, 0])
      poly(frieze, [[Math.min(X(0.1), X(0.9)), yl - 0.05, lo - 0.55], [Math.max(X(0.1), X(0.9)), yl - 0.05, lo - 0.55], [Math.max(X(0.1), X(0.9)), yl - 0.05, lo - 0.2], [Math.min(X(0.1), X(0.9)), yl - 0.05, lo - 0.2]], [0, -1, 0])
      // roof
      const xe = xo + sg * 0.2, hipY = yl + 0.9
      const up: V3 = nrm([sg * (hi - lo), 0, Math.abs(xe - xi)])
      poly(white, [[xi, hipY, hi], [xi, ybk, hi], [xe, ybk, lo], [xe, yl - 0.2, lo]], up)
      polyH(white, [[xi, hipY, hi], [xe, yl - 0.2, lo], [xi, yl - 0.2, lo]], [0, -1, 1])
      const nSide = D ? 6 : 3
      for (let i = 0; i < nSide; i++) {
        const yA = lerp(hipY, ybk, i / nSide), yB = lerp(hipY, ybk, (i + 1) / nSide)
        const q: V3[] = [[xi, yA, hi], [xi, yB, hi], [xe, yB, lo], [xe, yA, lo]]
        const c = mul(q.reduce((s, p) => add(s, p), [0, 0, 0] as V3), 0.25)
        poly(glass, q.map((p) => add(lerp3(p, c, D ? 0.08 : 0.18), mul(up, 0.04))), up)
      }
      rib(white, [[xi + sg * 0.1, hipY, hi], [xi + sg * 0.1, ybk, hi]], [[0, 0, 1], [0, 0, 1]], 0.22, 0.12)
      rib(white, [[xi, hipY, hi], [xe, yl - 0.2, lo]], [[sg * 0.5, -0.5, 1], [sg * 0.5, -0.5, 1]], 0.22, 0.12)
    }
  }

  // ================================================================ the wings and end pavilions
  const arcS = D ? steps(0, 1, 16) : steps(0, 1, 8)
  /** The low walls under a curved roof: a pale plinth, white panels, a plate at the eave. */
  function walls(a0: number, a1: number, c: number, along: 'x' | 'y', side: number) {
    const lo = Math.min(a0, a1), hi = Math.max(a0, a1)
    const Q = (s: number, o: number, z: number): V3 => (along === 'x' ? [s, c + side * o, z] : [c + side * o, s, z])
    const n: V3 = along === 'x' ? [0, side, 0] : [side, 0, 0]
    // the north walls face the courtyard, whose ground is up to 0.7 m higher: no plinth there
    const pl = along === 'x' && side > 0 ? 0 : 0.45
    if (pl) {
      poly(brick, [Q(lo, 0.08, 0), Q(hi, 0.08, 0), Q(hi, 0.08, pl), Q(lo, 0.08, pl)], n)
      poly(brick, [Q(lo, 0.08, pl), Q(hi, 0.08, pl), Q(hi, 0, pl), Q(lo, 0, pl)], [0, 0, 1])
    }
    poly(white, [Q(lo, 0, pl), Q(hi, 0, pl), Q(hi, 0, EAVE), Q(lo, 0, EAVE)], n)
    const g = 0.2
    poly(white, [Q(lo, g, EAVE - 0.25), Q(hi, g, EAVE - 0.25), Q(hi, g, EAVE + 0.05), Q(lo, g, EAVE + 0.05)], n)
    poly(white, [Q(lo, g, EAVE + 0.05), Q(hi, g, EAVE + 0.05), Q(hi, 0, EAVE + 0.05), Q(lo, 0, EAVE + 0.05)], [0, 0, 1])
    poly(white, [Q(lo, 0, EAVE - 0.25), Q(hi, 0, EAVE - 0.25), Q(hi, g, EAVE - 0.25), Q(lo, g, EAVE - 0.25)], [0, 0, -1])
    if (D) { // round-headed panels framed in the wall, with posts between them
      const nP = Math.max(1, Math.round((hi - lo) / 1.2))
      for (let i = 0; i < nP; i++) {
        const s0 = lerp(lo, hi, i / nP) + 0.2, s1 = lerp(lo, hi, (i + 1) / nP) - 0.2, sm = (s0 + s1) / 2, r = (s1 - s0) / 2
        const fr = (pa: V3, pb: V3) => rib(white, [pa, pb], [n, n], 0.06, 0.05, false)
        fr(Q(s0, 0, 0.7), Q(s1, 0, 0.7)); fr(Q(s0, 0, 0.7), Q(s0, 0, 1.3)); fr(Q(s1, 0, 0.7), Q(s1, 0, 1.3))
        const arcPts: V3[] = []
        for (let k = 0; k <= 4; k++) { const a = Math.PI - (Math.PI * k) / 4; arcPts.push(Q(sm + r * Math.cos(a), 0, 1.3 + r * 0.6 * Math.sin(a))) }
        rib(white, arcPts, arcPts.map(() => n), 0.06, 0.05, false)
        if (i > 0) rib(white, [Q(lerp(lo, hi, i / nP), 0, 0.45), Q(lerp(lo, hi, i / nP), 0, EAVE - 0.25)], [n, n], 0.12, 0.08)
      }
    }
  }
  /** A long wing between x0 and x1, its ridge on y = YC. */
  function wing(x0: number, x1: number) {
    const P: Surf = (u, v) => { const [d, z] = arc(v); return [u, YC + d, z] }
    skin(white, glass, P, stepsMax(x0, x1, BAY), arcS, (u, v) => { const p = P(u, v); return [0, p[1] - YC, p[2] - ARC_Z0] }, GAP, 0.04, undefined, D ? 2 : 4)
    walls(x0, x1, YC - HALF, 'x', -1)
    walls(x0, x1, YC + HALF, 'x', 1)
    cresting([x0, YC], [x1, YC], CREST)
  }
  wing(PAV_X[0], C[0] - 6.7) // from the pavilion's centre line to just inside the octagon
  wing(C[0] + 6.7, PAV_X[1])

  /** An end pavilion: a curved roof running north-south, an apse at the south, a cupola at the crossing. */
  function pavilion(xc: number) {
    const P: Surf = (u, v) => { const [d, z] = arc(v); return [xc + d, u, z] }
    skin(white, glass, P, stepsMax(APSE_Y, BACK_Y, BAY), arcS, (u, v) => { const p = P(u, v); return [p[0] - xc, 0, p[2] - ARC_Z0] }, GAP, 0.04, undefined, D ? 2 : 4)
    walls(APSE_Y, BACK_Y, xc - HALF, 'y', -1)
    walls(APSE_Y, BACK_Y, xc + HALF, 'y', 1)
    // the north end: a white gable wall
    const ring: V3[] = arcS.map((s) => { const [d, z] = arc(s); return [xc + d, BACK_Y, z] as V3 })
    poly(white, [[xc - HALF, BACK_Y, 0], [xc + HALF, BACK_Y, 0], ...ring.slice().reverse()], [0, 1, 0])
    // the apse: a faceted half-cylinder wall and half-dome, with hip ribs
    const nF = D ? 6 : 4
    const A: Surf = (u, v) => {
      const f = Math.min(nF - 1e-9, ((u + Math.PI) / Math.PI) * nF), k = Math.floor(f), t = f - k
      const p0 = -Math.PI + (Math.PI * k) / nF, p1 = -Math.PI + (Math.PI * (k + 1)) / nF
      const [d, z] = arc(v), r = -d // v from 0 (the eave) to 0.5 (the crest)
      return [xc + lerp(Math.cos(p0), Math.cos(p1), t) * r, APSE_Y + lerp(Math.sin(p0), Math.sin(p1), t) * r, z]
    }
    skin(white, glass, A, steps(-Math.PI, 0, nF * (D ? 2 : 1)), steps(0, 0.5, D ? 8 : 4), (u, v) => { const p = A(u, v); return [p[0] - xc, p[1] - APSE_Y, p[2] - ARC_Z0] }, GAP, 0.04, undefined, D ? 1 : 2)
    const W = (p: number, r: number, z: number): V3 => [xc + Math.cos(p) * r, APSE_Y + Math.sin(p) * r, z]
    for (let k = 0; k < nF; k++) {
      const p0 = -Math.PI + (Math.PI * k) / nF, p1 = -Math.PI + (Math.PI * (k + 1)) / nF
      const nn: V3 = [Math.cos((p0 + p1) / 2), Math.sin((p0 + p1) / 2), 0]
      poly(brick, [W(p0, HALF + 0.08, 0), W(p1, HALF + 0.08, 0), W(p1, HALF + 0.08, 0.45), W(p0, HALF + 0.08, 0.45)], nn)
      poly(brick, [W(p0, HALF + 0.08, 0.45), W(p1, HALF + 0.08, 0.45), W(p1, HALF, 0.45), W(p0, HALF, 0.45)], [0, 0, 1])
      poly(white, [W(p0, HALF, 0.45), W(p1, HALF, 0.45), W(p1, HALF, EAVE), W(p0, HALF, EAVE)], nn)
      poly(white, [W(p0, HALF + 0.2, EAVE - 0.25), W(p1, HALF + 0.2, EAVE - 0.25), W(p1, HALF + 0.2, EAVE + 0.05), W(p0, HALF + 0.2, EAVE + 0.05)], nn)
      poly(white, [W(p0, HALF + 0.2, EAVE + 0.05), W(p1, HALF + 0.2, EAVE + 0.05), W(p1, HALF, EAVE + 0.05), W(p0, HALF, EAVE + 0.05)], [0, 0, 1])
      if (k > 0) {
        const vs = steps(0, 0.5, D ? 8 : 4)
        rib(white, vs.map((v) => A(p0, v)), vs.map((v) => { const p = A(p0, v); return nrm([p[0] - xc, p[1] - APSE_Y, p[2] - ARC_Z0]) }), D ? 0.22 : 0.34, D ? 0.1 : 0.14)
      }
    }
    cresting([xc, APSE_Y], [xc, BACK_Y], CREST)
    // the door porch at the apse's foot: a small gable on a white frame
    {
      const w = 1.4, yf = APSE_Y - HALF - 1.1, yb = APSE_Y - HALF + 0.8, e = 2.75, r = 3.45
      box(white, xc - w, xc + w, yf, yb, 0, e)
      poly(white, [[xc - w, yf, e], [xc + w, yf, e], [xc, yf, r]], [0, -1, 0])
      for (const sg of [-1, 1]) polyH(white, [[xc, yf - 0.25, r + 0.02], [xc, yb, r + 0.02], [xc + sg * (w + 0.25), yb, e - 0.1], [xc + sg * (w + 0.25), yf - 0.25, e - 0.1]], [sg, 0, 1.5])
      poly(white, [[xc - w - 0.25, yf - 0.25, e - 0.1], [xc + w + 0.25, yf - 0.25, e - 0.1], [xc, yf - 0.25, r + 0.02]], [0, -1, 0])
      poly(door, [[xc - 0.75, yf - 0.04, 0.3], [xc + 0.75, yf - 0.04, 0.3], [xc + 0.75, yf - 0.04, 2.35], [xc - 0.75, yf - 0.04, 2.35]], [0, -1, 0])
      poly(win, [[xc - 0.75, yf - 0.04, 2.45], [xc + 0.75, yf - 0.04, 2.45], [xc, yf - 0.04, 3.05]], [0, -1, 0])
      finial(xc, yf - 0.1, r, 0.9, 0.35)
      if (D) for (const sg of [-1, 1]) box(white, xc + sg * (w + 0.05) - 0.1, xc + sg * (w + 0.05) + 0.1, yf + 0.05, yf + 0.25, 0, e)
    }
    // the cupola at the crossing with the wing's ridge: an octagonal glazed lantern under a pointed dome
    {
      const cz = CREST - 0.35, cy = YC, A0 = 1.45
      const cP = (k: number, s: number, a: number, z: number) => octAt(xc, cy, k, s, a, z)
      for (let k = 0; k < 8; k++) {
        const n = faceN(k), d = mul(n, 0.04)
        poly(white, [cP(k, -1, A0, cz), cP(k, 1, A0, cz), cP(k, 1, A0, 6.15), cP(k, -1, A0, 6.15)], n)
        poly(win, [add(cP(k, -0.7, A0, 5.2), d), add(cP(k, 0.7, A0, 5.2), d), add(cP(k, 0.7, A0, 6.0), d), add(cP(k, -0.7, A0, 6.0), d)], n)
        polyH(white, [cP(k, -1, A0, 6.15), cP(k, 1, A0, 6.15), cP(k, 1, A0 + 0.25, 6.3), cP(k, -1, A0 + 0.25, 6.3)], add(n, [0, 0, -0.5]))
      }
      const CUP: XY[] = [[A0 + 0.25, 6.3], [A0 + 0.15, 6.8], [1.2, 7.4], [0.7, 7.95], [0.25, 8.35]]
      const P2 = octSurf(xc, cy, CUP)
      const vs = steps(0, CUP.length - 1, D ? 8 : 4)
      skin(white, win, P2, octUs(1), vs, (u, v) => { const p = P2(u, v); return [p[0] - xc, p[1] - cy, p[2] - 6] }, D ? 0.14 : 0.2)
      if (D) for (let k = 0; k < 8; k++) {
        const u = k + 1 - 1e-4
        rib(white, vs.map((v) => P2(u, v)), vs.map((v) => { const p = P2(u, v); return nrm([p[0] - xc, p[1] - cy, p[2] - 6]) }), D ? 0.16 : 0.22, 0.08)
      }
      octCap(white, 0.25, 8.35)
      finial(xc, cy, 8.3, 1.2, 0.4)
    }
  }
  pavilion(PAV_X[0])
  pavilion(PAV_X[1])

  // ================================================================ the back ranges
  /** A ridge glasshouse along x: white walls to the eaves, a glass gable roof with a white ridge. */
  function range(x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number) {
    const ym = (y0 + y1) / 2
    // (no plinth: the ground behind is up to 0.8 m higher, so these walls run into it)
    poly(white, [[x0, y0, 0], [x1, y0, 0], [x1, y0, eave], [x0, y0, eave]], [0, -1, 0])
    poly(white, [[x1, y1, 0], [x0, y1, 0], [x0, y1, eave], [x1, y1, eave]], [0, 1, 0])
    poly(white, [[x0, y1, 0], [x0, y0, 0], [x0, y0, eave], [x0, ym, ridge], [x0, y1, eave]], [-1, 0, 0])
    poly(white, [[x1, y0, 0], [x1, y1, 0], [x1, y1, eave], [x1, ym, ridge], [x1, y0, eave]], [1, 0, 0])
    for (const [ya, sg] of [[y0, -1], [y1, 1]] as [number, number][]) {
      const P: Surf = (u, v) => [u, lerp(ya, ym, v), lerp(eave, ridge, v)]
      skin(white, glass, P, stepsMax(x0, x1, D ? 1.1 : 6.0), [0, 1], () => [0, sg, 2], D ? 0.16 : 0.4)
    }
    rib(white, [[x0, ym, ridge], [x1, ym, ridge]], [[0, 0, 1], [0, 0, 1]], D ? 0.18 : 0.3, 0.12)
  }
  range(-31.0, -3.6, 5.6, 11.8, 2.6, 3.9)
  range(-25.0, -3.6, 11.8, 17.6, 2.6, 3.9)
  range(4.6, 19.5, 6.0, 16.0, 3.0, 5.3)
  range(19.5, 35.0, 6.0, 11.5, 3.0, 4.2)
  // the service block behind the dome: white, flat-roofed, a parapet, a row of windows
  const yS = C[1] + OCT - 0.5
  box(white, -3.6, 4.6, yS, 17.6, 0, 5.4)
  box(white, -3.6, 4.6, yS, yS + 0.25, 5.4, 6.0)
  box(white, -3.6, 4.6, 17.35, 17.6, 5.4, 6.0)
  box(white, -3.6, -3.35, yS + 0.25, 17.35, 5.4, 6.0)
  box(white, 4.35, 4.6, yS + 0.25, 17.35, 5.4, 6.0)
  for (const yy of steps(8.5, 15.5, 2)) {
    poly(win, [[4.64, yy - 1.2, 3.4], [4.64, yy + 1.2, 3.4], [4.64, yy + 1.2, 4.6], [4.64, yy - 1.2, 4.6]], [1, 0, 0])
    poly(win, [[-3.64, yy + 1.2, 3.4], [-3.64, yy - 1.2, 3.4], [-3.64, yy - 1.2, 4.6], [-3.64, yy + 1.2, 4.6]], [-1, 0, 0])
  }

  return { white, glass, win, frieze, door, brick }
}

/** Night: the walls are washed by uplights at their feet, and the drum is lit. */
function floodlight(p: V3, n: V3) {
  const r = Math.hypot(p[0] - C[0], p[1] - C[1])
  if (r < 5.8 && p[2] > 9.2 && p[2] < 12.7) return n[2] > 0.5 ? 0.3 : 0.8
  if (p[2] > 6.5) return 0
  const f = Math.max(0, 1 - p[2] / 7)
  // the uplights wash the walls; the roofs' frames over them catch little
  return n[2] > 0.35 ? 0.1 * f : f
}

function materials(parts: ReturnType<typeof build>) {
  return [
    { part: parts.white, material: { ...finish('conservatory-white', 0xf6f4ee), floodlight } },
    { part: parts.glass, material: { ...PALETTE.glass, color: 0xe8eeeb } },
    { part: parts.win, material: { ...PALETTE.window, color: 0xdce4e1 } },
    { part: parts.frieze, material: { name: 'window-2', color: 0x93a3a3, roughness: 0.35 } },
    { part: parts.door, material: { ...PALETTE.entrance, color: 0x6f7d84 } },
    { part: parts.brick, material: { ...finish('conservatory-plinth', 0xe6e1d6), floodlight } },
  ].filter((m) => m.part.triangles > 0)
}

if (import.meta.main) {
  const extras = {
    license: 'CC0-1.0', bearing: 354.5, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: 21.0,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    replaces: ['way/30675038'],
  }
  for (const D of [false, true]) {
    const parts = materials(build(D))
    const glb = writeGlb('Conservatory of Flowers', parts, extras)
    const tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    if (!D) report('Conservatory', parts, glb, 6500)
    else if (tris > 40000 || glb.length > 1_536_000) throw new Error(`detail over budget: ${tris} tris, ${glb.length} bytes`)
    const out = new URL(`../models/${ID}${D ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
  }
}
