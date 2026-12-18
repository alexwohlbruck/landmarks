/**
 * TAKRAF-Kran 1 (west), one of the two historic TAKRAF level-luffing portal
 * cranes ("Portalwippdrehkran", Blocksäulen-Einlenker type) kept as
 * monuments on the quay of the Stadthafen, Rostock: original procedural
 * geometry, CC0-1.0, no textures.
 *   bun generators/rostock-stadthafen-kran-1.ts
 *
 * The pair stands 14.6 m apart on the same rails. Each crane is its own
 * model (rostock-stadthafen-kran-1 west, rostock-stadthafen-kran-2 east);
 * this file holds the shared builder `buildCrane` and the geometry helpers
 * (exported; rostock-traditionsschiff.ts uses them too) and writes the
 * west crane; rostock-stadthafen-kran-2.ts imports it. Merge this one first.
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-stadthafen-kran-1.glb, the low model: the three-legged
 *   portal with its three arched faces and the waterside sill, the round
 *   slewing deck, the yellow machinery house and driver's cab, the column
 *   and its head, the jib as a solid tapered box;
 * - models/rostock-stadthafen-kran-1.detail.glb: the jib's lattice (four
 *   chords and diagonals at half the real panel density) with its solid
 *   foot and head, the railings as rails on posts, the stair and platform
 *   on the landside leg, the cable reel, the rail bogies with their wheels
 *   and striped buffers, the cab's separate panes, the mast on the head.
 *
 * Frame: x along the quay, y across it, z up, metres; bearing 357.6 (the quay
 * runs east-west on the UTM 33 grid, 2.36 degrees off true,
 * the water to the north). Origin: the slewing axis, on the quay. The
 * Warnow quay is the ground (2.2 m over the water in the DGM), elevation 0.
 *
 * What makes them themselves
 * - The portal: three legs on two rails, two at the quay edge and one
 *   inland, each pair joined by a girder at about 5 m with rounded
 *   (quarter-round) corners to the opening; above it the legs rake in to
 *   the round slewing deck (all photos; the orthophoto shows the triangle
 *   in plan, a waterside girder and a single leg running inland).
 * - The light blue paint and the cream-yellow cab and machinery house.
 * - The square "block column" over the deck carrying the cab and, at its
 *   head, the luffing gear; the long lattice jib with a solid foot and
 *   head. Parked as in the latest photos (2019, Bahnfrend; 2007, Rimshot):
 *   slewed to the land side (the cab's glazed front faces south) and
 *   luffed nearly upright, the jib tip about 41 m over the quay.
 *
 * Evidence
 * - OSM (© OpenStreetMap contributors, ODbL): node/459916641 (this crane)
 *   and node/363321690 (the east one): man_made=crane, crane:type=
 *   portal_crane, historic=yes, "Petersdorfer Kran, Blocksäulen-Einlenker
 *   Wipp-Dreh-Kran", "Portalwippkran Typ Petersdorf", height=20 (too low:
 *   see below). No building ways under the cranes (osm.py buildings), so
 *   `replaces` is empty.
 * - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *   https://www.geodaten-mv.de/dienste/adv_dop): the portal in plan, a
 *   triangle with the waterside legs 10 m apart overall (8.7 m between centres) 2 m in from
 *   the quay edge and the inland foot 10.8 m further south; the slewing
 *   axis put at a third of the gauge from the waterside rail, where the
 *   legs meet. The quay edge runs due east-west on the orthophoto's UTM 33 grid, whose
 *   north lies 2.36 degrees west of true north here, hence bearing 357.6.
 * - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V, DOM1 (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *   https://www.geodaten-mv.de/dienste/dgm_wcs): the quay at 2.2 m, the
 *   column tops 21.2 m over the quay (23.4 m a.s.l.), the two axes 14.6 m
 *   apart. The 1 m cells miss the lattice jib entirely; its height is from
 *   the photos, scaled by the portal span (below).
 * - Photos (Wikimedia Commons; licences read from the Commons API,
 *   extmetadata LicenseShortName):
 *   Bahnfrend, "TAKRAF-Kräne im Rostocker Stadthafen, 2019 (01).jpg", CC BY-SA
 *     4.0, https://commons.wikimedia.org/wiki/File:TAKRAF-Kr%C3%A4ne_im_Rostocker_Stadthafen,_2019_(01).jpg
 *     (from the south, level: the main reference for proportions and
 *     colours. Scaled by the waterside legs, 10 m apart overall: the
 *     opening 4.8 m high, the girder to 6.0, the deck 10.4-11.0, the cab
 *     12.0-14.8, the jib tip about 41 m);
 *   Robin The Nagel, "TAKRAF-Hafenkran-Rostock-2020.jpg", CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:TAKRAF-Hafenkran-Rostock-2020.jpg
 *     (from the north, the jib luffed out: the jib's length, about 26 m
 *     from its pivot over the cab, its solid foot and head; the cab's
 *     shape; the column head about 21.5 m);
 *   Grand-Duc, "Two port cranes of Stadthafen Rostock upstream
 *     2010-12-28.jpg", CC BY-SA 3.0 de,
 *     https://commons.wikimedia.org/wiki/File:Two_port_cranes_of_Stadthafen_Rostock_upstream_2010-12-28.jpg
 *     (from the west along the quay: the side face of the portal, the
 *     machinery house behind the column, the cable reel, the inland leg);
 *   Rimshot, "Takraf cranes in Rostock Stadthafen 1.jpg" and "... 2.jpg", CC
 *     BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Takraf_cranes_in_Rostock_Stadthafen_1.jpg
 *     (from the hill to the south, far off: jib tip 3.7 times the deck
 *     height, the parked pose);
 *   An-d, "Rostock Stadthafen TAKRAF-Kräne.jpg", CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Rostock_Stadthafen_TAKRAF-Kr%C3%A4ne.jpg
 *   Bahnfrend, "Fritz Reuter, Rostock, 2019 (02).jpg", CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Fritz_Reuter,_Rostock,_2019_(02).jpg
 *  No commercial imagery. No look-only sources.
 *
 * Numbers: the plan is measured (orthophoto, DOM); every height is
 * estimated from the photos scaled by the plan; the jib's luff (82 degrees)
 * and slew (south) are read from the 2019 and 2007 photos. Nothing is
 * published: no data sheet for the type was found.
 *
 * Colours: the paint reads light steel blue in the sunlit 2019 photo
 * (#5f8cc4 after pulling to the palette); the cab and machinery house a
 * faded cream yellow (#e6c46b); the panes dark; bogies and wheels charcoal.
 * Night: no photo shows the cranes lit, so nothing glows; the cab panes are
 * `glass` (a disused cab stays dark).
 *
 * Doubts
 * - THE CRANES CAN SLEW AND LUFF. The photos show other poses (2010 and
 *   2020: jibs luffed out to the land side and to the east). This is the
 *   parked pose of 2007 and 2019; the 2024 orthophoto cannot settle the
 *   jib's direction (its shadow falls on the dark water).
 * - The jib's lattice section and the head's luffing gear are simplified;
 *   the luffing and hoist ropes, the hook and the ladders on the column are
 *   left out (thin).
 * - The east and west faces of the portal are drawn like the waterside
 *   face, with a girder at the same height; the 2010 photo shows them only
 *   from one side.
 * - Terrain: the quay is flat (DGM 2.1-2.3 m over the whole portal), but the
 *   map's terrain smooths the quay edge into a 1 m ramp across the
 *   footprint, so the map stands the crane 0.3 m low and the top of the
 *   inland bogie (0.9 m) ends up 0.3-0.4 m under the drawn ground
 *   (`terrain.ts check`). The model is kept true to the flat quay.
 * - The DOM1's flight date is not stated by the service; its heights fit
 *   the parked pose (the cab and machinery north of the axis, the jib's
 *   foot south of it).
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'
import { saveLods } from './rostock-rathaus'

type Layer = { part: Part; material: MaterialSpec }

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const nrm = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
const D2R = Math.PI / 180

/** A quad wound to face `out` (after garzweiler-bagger-285.ts). */
export function facing(p: Part, q: V3[], out: V3) {
  if (dot(crs(sub(q[1], q[0]), sub(q[2], q[0])), out) >= 0) p.quad(q[0], q[1], q[2], q[3])
  else p.quad(q[3], q[2], q[1], q[0])
}
export function tri(p: Part, a: V3, b: V3, c: V3, out: V3) {
  if (dot(crs(sub(b, a), sub(c, a)), out) >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}

/** A straight member from A to B, tapering from w0 x h0 to w1 x h1, its depth h turned towards `up`. */
export function taper(p: Part, A: V3, B: V3, w0: number, h0: number, w1 = w0, h1 = h0, up: V3 = [0, 0, 1], caps = true) {
  const d = nrm(sub(B, A))
  let s = crs(d, up)
  if (Math.hypot(...s) < 1e-3) s = crs(d, [0, 1, 0])
  s = nrm(s)
  const t = crs(s, d)
  const ring = (c: V3, w: number, h: number): V3[] =>
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(c, add(mul(s, (i * w) / 2), mul(t, (j * h) / 2))))
  const a = ring(A, w0, h0), b = ring(B, w1, h1)
  const outs = [mul(t, -1), s, t, mul(s, -1)]
  for (let i = 0; i < 4; i++) facing(p, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], outs[i])
  if (caps) {
    facing(p, a, mul(d, -1))
    facing(p, b, d)
  }
}
export const beam = (p: Part, A: V3, B: V3, w: number, h = w, up: V3 = [0, 0, 1]) => taper(p, A, B, w, h, w, h, up)

/** A box on the axes. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const ring = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([ring(z0), ring(z1)])
  p.cap(ring(z1), true)
  p.cap(ring(z0), false)
}

/** A round drum about the vertical through (x, y). */
export function drum(p: Part, x: number, y: number, r0: number, r1: number, z0: number, z1: number, n: number) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * (i + 0.5)) / n
    return [x + r * Math.cos(a), y + r * Math.sin(a), z]
  })
  p.loft([ring(r0, z0), ring(r1, z1)])
  p.cap(ring(r1, z1), true)
  p.cap(ring(r0, z0), false)
}

/** A wheel or reel: a disc of radius r about axis `ax` through c, `w` thick. */
export function disc(p: Part, c: V3, ax: V3, r: number, w: number, n: number) {
  const a = nrm(ax)
  const u = nrm(crs(a, Math.abs(a[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), v = crs(a, u)
  const ring = (o: number) => Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * i) / n
    return add(add(c, mul(a, o)), add(mul(u, r * Math.cos(t)), mul(v, r * Math.sin(t))))
  })
  const f = ring(w / 2), b = ring(-w / 2)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    facing(p, [b[i], b[j], f[j], f[i]], sub(mul(add(f[i], f[j]), 0.5), add(c, mul(a, w / 2))))
  }
  for (let i = 1; i < n - 1; i++) {
    tri(p, f[0], f[i], f[i + 1], a)
    tri(p, b[0], b[i], b[i + 1], mul(a, -1))
  }
}

/** A convex profile (y, z) extruded across x from x0 to x1. */
export function extrudeX(p: Part, prof: [number, number][], x0: number, x1: number) {
  const n = prof.length
  const cy = prof.reduce((s, q) => s + q[0], 0) / n, cz = prof.reduce((s, q) => s + q[1], 0) / n
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const [ya, za] = prof[i], [yb, zb] = prof[j]
    facing(p, [[x0, ya, za], [x0, yb, zb], [x1, yb, zb], [x1, ya, za]], [0, (ya + yb) / 2 - cy, (za + zb) / 2 - cz])
  }
  for (let i = 1; i < n - 1; i++) {
    tri(p, [x1, ...prof[0]] as V3, [x1, ...prof[i]] as V3, [x1, ...prof[i + 1]] as V3, [1, 0, 0])
    tri(p, [x0, ...prof[0]] as V3, [x0, ...prof[i]] as V3, [x0, ...prof[i + 1]] as V3, [-1, 0, 0])
  }
}

/** A flat panel just proud of a face: quad corners given, pushed `off` along `out`. */
export function panel(p: Part, q: V3[], out: V3, off = 0.03) {
  facing(p, q.map((v) => add(v, mul(out, off))), out)
}

/** A railing: a top rail and a mid rail on posts, along the polyline `pts` (at deck level). */
export function railing(p: Part, pts: V3[], h: number, closed: boolean, postEvery = 1.6) {
  const n = closed ? pts.length : pts.length - 1
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    for (const zr of [h, h * 0.5]) beam(p, add(a, [0, 0, zr]), add(b, [0, 0, zr]), 0.06, 0.06)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / postEvery))
    for (let j = 0; j < k; j++) {
      const q = add(a, mul(sub(b, a), j / k))
      beam(p, q, add(q, [0, 0, h]), 0.06, 0.06)
    }
  }
  if (!closed) beam(p, pts[pts.length - 1], add(pts[pts.length - 1], [0, 0, h]), 0.06, 0.06)
}

// ---------------------------------------------------------------- portal
// Feet (bogie centres) about the slewing axis: two at the quay edge, one inland.
const FEET: V3[] = [[-4.35, 3.6, 0], [4.35, 3.6, 0], [0, -7.2, 0]]
const LEG = 1.35 // the legs' section
const BOGIE_Z = 0.9 // top of the bogies
const GB = 4.8, GT = 6.0 // the face girders' bottom and top
const BEND = 5.4 // where the legs turn in
const DECK0 = 10.4, DECK1 = 11.0 // the slewing deck
const R_LEG = 1.55 // radius at which the legs meet the deck's underside
const FILLET = 1.7

/** A quarter-round fillet in the vertical face through feet A and B, at the corner (s0, GB). */
function fillet(p: Part, A: V3, B: V3, s0: number, sign: number, t: number) {
  const u = nrm(sub([B[0], B[1], 0], [A[0], A[1], 0])), n: V3 = [u[1], -u[0], 0]
  const P = (s: number, z: number, o: number): V3 => add(add(add(A, mul(u, s)), [0, 0, z]), mul(n, o))
  const c = [s0 + sign * FILLET, GB - FILLET]
  const k = 6
  const arc = Array.from({ length: k + 1 }, (_, i) => {
    const a = (i / k) * (Math.PI / 2)
    return [c[0] - sign * FILLET * Math.cos(a), c[1] + FILLET * Math.sin(a)] // from (s0, GB - r) round to (s0 + sign r, GB)
  })
  for (const o of [t / 2, -t / 2]) {
    const out = mul(n, Math.sign(o))
    for (let i = 0; i < k; i++) tri(p, P(s0, GB, o), P(arc[i][0], arc[i][1], o), P(arc[i + 1][0], arc[i + 1][1], o), out)
  }
  for (let i = 0; i < k; i++) {
    const a = arc[i], b = arc[i + 1]
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const out = add(mul(u, c[0] - m[0]), [0, 0, c[1] - m[1]])
    facing(p, [P(a[0], a[1], t / 2), P(b[0], b[1], t / 2), P(b[0], b[1], -t / 2), P(a[0], a[1], -t / 2)], out)
  }
  // its end against the leg, closed: on the raked faces the square leg doesn't
  // cover it, and the open end showed the fillet's inside
  facing(p, [P(s0, GB - FILLET, t / 2), P(s0, GB, t / 2), P(s0, GB, -t / 2), P(s0, GB - FILLET, -t / 2)], mul(u, -sign))
}

function portal(L: Parts, detail: boolean) {
  const { blue, dark, yellow } = L
  for (const f of FEET) {
    // the leg: upright to the bend, then raked in to the deck
    const dir = nrm([f[0], f[1], 0])
    const top: V3 = [dir[0] * R_LEG, dir[1] * R_LEG, DECK0 + 0.05]
    beam(blue, [f[0], f[1], BOGIE_Z], [f[0], f[1], BEND + 0.3], LEG, LEG)
    taper(blue, [f[0], f[1], BEND - 0.2], top, 1.7, 1.3, 1.15, 1.0, [dir[0], dir[1], 0])
    // the rail bogie, its long side along the rail (east-west)
    if (!detail) box(dark, f[0] - 0.95, f[0] + 0.95, f[1] - 0.5, f[1] + 0.5, 0, BOGIE_Z)
    else {
      box(dark, f[0] - 0.95, f[0] + 0.95, f[1] - 0.45, f[1] + 0.45, 0.35, BOGIE_Z)
      for (const sx of [-0.55, 0.55]) disc(dark, [f[0] + sx, f[1], 0.38], [0, 1, 0], 0.36, 0.7, 10)
      // striped buffers at both ends
      for (const e of [-1, 1]) {
        const x = f[0] + e * 0.95
        for (let i = 0; i < 4; i++) {
          const z0 = 0.35 + (i * (BOGIE_Z - 0.35)) / 4, z1 = 0.35 + ((i + 1) * (BOGIE_Z - 0.35)) / 4
          box(i % 2 ? dark : yellow, e > 0 ? x : x - 0.12, e > 0 ? x + 0.12 : x, f[1] - 0.45, f[1] + 0.45, z0, z1)
        }
      }
    }
  }
  // the three faces: a girder with rounded corners to the opening below it
  for (const [i, j] of [[0, 1], [1, 2], [2, 0]]) {
    const A = FEET[i], B = FEET[j]
    const u = nrm(sub(B, A)), Lf = Math.hypot(B[0] - A[0], B[1] - A[1])
    const a0: V3 = add(A, mul(u, -LEG / 2)), b0: V3 = add(B, mul(u, LEG / 2))
    beam(blue, [a0[0], a0[1], (GB + GT) / 2], [b0[0], b0[1], (GB + GT) / 2], 0.8, GT - GB)
    fillet(blue, A, B, LEG / 2, 1, 0.8)
    fillet(blue, A, B, Lf - LEG / 2, -1, 0.8)
  }
  // the sill along the waterside rail
  beam(blue, [FEET[0][0] + 0.9, FEET[0][1], 0.55], [FEET[1][0] - 0.9, FEET[1][1], 0.55], 0.55, 0.6)
  // the slewing deck and its skirt
  drum(blue, 0, 0, 1.7, 2.3, DECK0 - 0.5, DECK0, 16)
  drum(blue, 0, 0, 2.3, 2.3, DECK0, DECK1, 16)
  if (detail) {
    const ring = Array.from({ length: 16 }, (_, i) => {
      const a = (2 * Math.PI * (i + 0.5)) / 16
      return [2.2 * Math.cos(a), 2.2 * Math.sin(a), DECK1] as V3
    })
    railing(yellow, ring, 1.05, true, 1.0)
    // the landside leg: a platform halfway up with a stair to the deck, and the cable reel
    const S = FEET[2], PZ = 6.6
    drum(blue, S[0], S[1] + 1.0, 1.1, 1.1, PZ - 0.15, PZ, 10)
    railing(yellow, Array.from({ length: 7 }, (_, i) => {
      const a = Math.PI + (i / 6) * Math.PI
      return [S[0] + 1.05 * Math.cos(a), S[1] + 1.0 + 1.05 * Math.sin(a), PZ] as V3
    }), 1.0, false, 1.0)
    const s0: V3 = [0.75, S[1] + 1.4, PZ], s1: V3 = [0.75, -2.3, DECK0]
    for (const dx of [-0.35, 0.35]) beam(blue, add(s0, [dx, 0, 0]), add(s1, [dx, 0, 0]), 0.08, 0.22)
    const steps = 12
    for (let k = 1; k < steps; k++) {
      const q = add(s0, mul(sub(s1, s0), k / steps))
      box(blue, q[0] - 0.35, q[0] + 0.35, q[1] - 0.12, q[1] + 0.12, q[2] - 0.04, q[2])
    }
    for (const dx of [-0.38, 0.38]) beam(yellow, add(s0, [dx, 0, 1.0]), add(s1, [dx, 0, 1.0]), 0.05, 0.05)
    disc(dark, [0.85, S[1] + 1.9, 7.4], [1, 0, 0], 0.8, 0.35, 14)
    disc(blue, [0.55, S[1] + 1.9, 7.4], [1, 0, 0], 0.3, 0.3, 10)
  }
}

// ---------------------------------------------------------------- upper works
// Built with the jib to the south (-y), then turned to the slew.
const COL = { x: 0.75, y0: -0.5, y1: 1.1 }
const CAB0 = 12.0, CAB1 = 14.8
const HEAD0 = 20.4, HEAD1 = 21.4
const PIVOT: V3 = [0, -1.25, 15.4]
const JIB = 26.0

type Parts = { blue: Part; yellow: Part; glass: Part; dark: Part }

function upper(L: Parts, detail: boolean, luff: number) {
  const { blue, yellow, glass, dark } = L
  // the neck between the deck and the cab, the column over it, the head
  box(blue, -0.55, 0.55, -0.3, 0.9, DECK1, CAB0)
  box(blue, -COL.x, COL.x, COL.y0, COL.y1, CAB1, HEAD0)
  extrudeX(blue, [[-1.0, HEAD0], [1.7, HEAD0], [1.7, HEAD1], [-0.4, HEAD1], [-1.0, HEAD1 - 0.5]], -0.65, 0.65)
  // the machinery house, hung behind the column at the deck
  box(yellow, -1.3, 1.3, 1.2, 3.1, DECK0 - 0.9, DECK1 + 0.6)
  // the driver's cab, its glazed front to the jib
  const prof: [number, number][] = [[2.5, CAB0], [-1.9, CAB0], [-2.6, CAB0 + 1.0], [-2.6, CAB1 - 0.5], [-2.3, CAB1], [2.5, CAB1]]
  extrudeX(yellow, prof, -1.5, 1.5)
  const front: V3 = [0, -1, 0]
  if (!detail) {
    panel(glass, [[-1.3, -2.6, CAB0 + 1.1], [1.3, -2.6, CAB0 + 1.1], [1.3, -2.6, CAB1 - 0.55], [-1.3, -2.6, CAB1 - 0.55]], front)
    const sl = nrm([0, -1.0, -0.7])
    panel(glass, [[-1.3, -1.95, CAB0 + 0.1], [1.3, -1.95, CAB0 + 0.1], [1.3, -2.55, CAB0 + 0.95], [-1.3, -2.55, CAB0 + 0.95]], sl)
    for (const sx of [-1, 1]) panel(glass, [[sx * 1.5, -2.45, CAB0 + 1.1], [sx * 1.5, -0.6, CAB0 + 1.1], [sx * 1.5, -0.6, CAB1 - 0.5], [sx * 1.5, -2.45, CAB1 - 0.5]], [sx, 0, 0])
    panel(glass, [[-0.9, 3.1, DECK1 - 0.2], [0.9, 3.1, DECK1 - 0.2], [0.9, 3.1, DECK1 + 0.3], [-0.9, 3.1, DECK1 + 0.3]], [0, 1, 0])
  } else {
    for (const [a, b] of [[-1.3, -0.47], [-0.4, 0.4], [0.47, 1.3]])
      panel(glass, [[a, -2.6, CAB0 + 1.1], [b, -2.6, CAB0 + 1.1], [b, -2.6, CAB1 - 0.55], [a, -2.6, CAB1 - 0.55]], front)
    const sl = nrm([0, -1.0, -0.7])
    for (const [a, b] of [[-1.3, -0.05], [0.05, 1.3]])
      panel(glass, [[a, -1.95, CAB0 + 0.1], [b, -1.95, CAB0 + 0.1], [b, -2.55, CAB0 + 0.95], [a, -2.55, CAB0 + 0.95]], sl)
    for (const sx of [-1, 1]) for (const [a, b] of [[-2.45, -1.6], [-1.5, -0.6]])
      panel(glass, [[sx * 1.5, a, CAB0 + 1.1], [sx * 1.5, b, CAB0 + 1.1], [sx * 1.5, b, CAB1 - 0.5], [sx * 1.5, a, CAB1 - 0.5]], [sx, 0, 0])
    for (const sx of [-1, 1]) panel(glass, [[sx * 1.3, 1.5, DECK1 - 0.2], [sx * 1.3, 2.9, DECK1 - 0.2], [sx * 1.3, 2.9, DECK1 + 0.3], [sx * 1.3, 1.5, DECK1 + 0.3]], [sx, 0, 0])
    panel(glass, [[-0.9, 3.1, DECK1 - 0.2], [0.9, 3.1, DECK1 - 0.2], [0.9, 3.1, DECK1 + 0.3], [-0.9, 3.1, DECK1 + 0.3]], [0, 1, 0])
    // the railing round the cab roof and the mast on the head
    railing(yellow, [[-1.4, 1.2, CAB1], [-1.4, 2.4, CAB1], [1.4, 2.4, CAB1], [1.4, 1.2, CAB1]], 0.9, false, 1.0)
    beam(dark, [0, 1.2, HEAD1], [0, 1.2, HEAD1 + 2.2], 0.14)
    beam(dark, [-0.5, 1.2, HEAD1 + 1.8], [0.5, 1.2, HEAD1 + 1.8], 0.08)
  }
  // the jib, from its pivot over the cab's front
  const e = luff * D2R, d: V3 = [0, -Math.cos(e), Math.sin(e)]
  const at = (l: number) => add(PIVOT, mul(d, l))
  const side: V3 = [1, 0, 0], up: V3 = crs(side, d) // the jib's depth direction (towards its top face)
  const FOOT = 4.0, HEAD = 2.2
  // foot: a solid box; head: a short solid box
  taper(blue, at(-0.6), at(FOOT), 2.0, 1.4, 1.55, 1.1, up)
  taper(blue, at(JIB - HEAD), at(JIB), 0.85, 0.75, 0.7, 0.75, up)
  // the sheaves at the head
  disc(dark, add(at(JIB - 0.3), mul(up, -0.2)), side, 0.45, 0.5, 10)
  if (!detail) {
    taper(blue, at(FOOT - 0.1), at(JIB - HEAD + 0.1), 1.45, 1.05, 0.9, 0.75, up)
  } else {
    // the lattice: four chords, diagonals on every face at about 2.4 m panels
    const n = 9
    const w = (l: number) => 1.3 + ((0.85 - 1.3) * (l - FOOT)) / (JIB - HEAD - FOOT)
    const h = (l: number) => 1.0 + ((0.75 - 1.0) * (l - FOOT)) / (JIB - HEAD - FOOT)
    const C = (l: number, i: number, j: number) => add(at(l), add(mul(side, (i * (w(l) - 0.16)) / 2), mul(up, (j * (h(l) - 0.16)) / 2)))
    const L0 = FOOT - 0.05, L1 = JIB - HEAD + 0.05
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) taper(blue, C(L0, i, j), C(L1, i, j), 0.17, 0.17, 0.14, 0.14, up)
    for (let k = 0; k < n; k++) {
      const la = L0 + ((L1 - L0) * k) / n, lb = L0 + ((L1 - L0) * (k + 1)) / n
      const z = k % 2 ? 1 : -1
      // the two broad faces (top and bottom) and the two narrow sides
      beam(blue, C(la, -z, -1), C(lb, z, -1), 0.09, 0.09, up)
      beam(blue, C(la, -z, 1), C(lb, z, 1), 0.09, 0.09, up)
      beam(blue, C(la, -1, -z), C(lb, -1, z), 0.09, 0.09, up)
      beam(blue, C(la, 1, -z), C(lb, 1, z), 0.09, 0.09, up)
      beam(blue, C(lb, -1, -1), C(lb, 1, -1), 0.08, 0.08, up)
      beam(blue, C(lb, -1, 1), C(lb, 1, 1), 0.08, 0.08, up)
    }
  }
  // the hinge block on the column's front
  box(blue, -0.8, 0.8, -1.6, COL.y0, CAB1, CAB1 + 0.8)
}

export type Crane = { slew: number; luff: number }

/** One crane: `slew` is the jib's compass direction, `luff` its angle over the horizontal. */
export function buildCrane(detail: boolean, c: Crane): Layer[] {
  const L: Parts = { blue: new Part(), yellow: new Part(), glass: new Part(), dark: new Part() }
  portal(L, detail)
  const U: Parts = { blue: new Part(), yellow: new Part(), glass: new Part(), dark: new Part() }
  upper(U, detail, c.luff)
  // turn the upper works from facing south to the slew, about the axis
  const phi = (c.slew - 180) * D2R, cs = Math.cos(phi), sn = Math.sin(phi)
  for (const k of Object.keys(U) as (keyof Parts)[]) {
    const src = U[k], dst = L[k]
    for (let i = 0; i < src.pos.length; i += 3) {
      // glTF frame (x, z, -y): map x = gx, map y = -gz
      const x = src.pos[i], y = -src.pos[i + 2], nx = src.nrm[i], ny = -src.nrm[i + 2]
      dst.pos.push(x * cs + y * sn, src.pos[i + 1], -(-x * sn + y * cs))
      dst.nrm.push(nx * cs + ny * sn, src.nrm[i + 1], -(-nx * sn + ny * cs))
    }
    dst.uv.push(...src.uv)
  }
  return [
    { part: L.blue, material: finish('takraf-blue', 0x5f8cc4) },
    { part: L.yellow, material: finish('takraf-yellow', 0xe6c46b) },
    { part: L.glass, material: { name: 'glass', color: 0x56687a, roughness: 0.3 } },
    { part: L.dark, material: finish('takraf-dark', 0x4a4f57) },
  ]
}

/** The parked pose of the 2007 and 2019 photos: slewed to the land side, nearly upright. */
export const PARKED: Crane = { slew: 180, luff: 82 }

if (import.meta.main && process.env.POSE) {
  const [slew, luff] = process.env.POSE.split(',').map(Number)
  const { writeGlb } = await import('./mesh')
  await Bun.write(process.env.OUT!, writeGlb('pose', buildCrane(false, { slew, luff }).filter((l) => l.part.triangles > 0)))
} else if (import.meta.main) {
  await saveLods('rostock-stadthafen-kran-1', 'TAKRAF-Kran 1, Stadthafen Rostock', buildCrane(false, PARKED), buildCrane(true, PARKED), {
    frame: 'x along the quay (UTM 33 grid east), y grid north, z up; metres; bearing 357.6; origin on the quay at the slewing axis',
    anchor: [54.093091, 12.128549],
    bearing: 357.6,
  })
}
