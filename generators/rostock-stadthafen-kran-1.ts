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
 * - models/rostock-stadthafen-kran-1.glb, the low model: the portal of
 *   three flat welded frames on a hub, the waterside sill, the bogies, the
 *   king post and the round slewing deck, the driver's cab, the column and
 *   its head, the jib as a solid tapered box;
 * - models/rostock-stadthafen-kran-1.detail.glb: the jib's lattice (four
 *   chords and diagonals at half the real panel density) with its solid
 *   foot and head, the railings as rails on posts, the platform on the hub
 *   with the stairs below and above it, the cable reel on the inland leg,
 *   the bogies' wheels and striped ends, the arms' bolted splices, the
 *   cab's separate panes, the platform and aerial on the column.
 *
 * Frame: x along the quay, y across it, z up, metres; bearing 357.6 (the quay
 * runs east-west on the UTM 33 grid, 2.36 degrees off true,
 * the water to the north). Origin: the slewing axis, on the quay. The
 * Warnow quay is the ground (2.2 m over the water in the DGM), elevation 0.
 *
 * What makes them themselves
 * - The portal: a three-armed star, not a table. Each leg is one flat box
 *   plate standing radially about the slewing axis: narrow seen along the
 *   radius (0.6 m), deep from the side, with the foot, a curved haunch, the
 *   arm to the hub and the strut raking up to the deck cut from one
 *   outline. The arms are bolted to a hub under the king post (the rivet
 *   rows in the 2010, 2019 and 2020 photos); the two waterside legs stand
 *   on a sill, the inland one on its own bogie. Drawn so: one outline per
 *   leg, the hub's corners are the arms' ends, so nothing crosses.
 * - The west crane's inland leg has a plate raking down to the quay outside
 *   its bogie (2010 and 2019 photos); the east crane has none.
 * - The light blue paint and the cream-yellow cab with its bent front.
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
 *     opening 5.4 m high, the arms to 6.7, the deck to 11.0, the cab
 *     12.1-14.85, the jib tip about 41 m);
 *   Robin The Nagel, "TAKRAF-Hafenkran-Rostock-2020.jpg", CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:TAKRAF-Hafenkran-Rostock-2020.jpg
 *     (from the north, the jib luffed out: the jib's length, about 26 m
 *     from its pivot over the cab, its solid foot and head; the cab's
 *     shape; the column head about 21.5 m);
 *   Grand-Duc, "Two port cranes of Stadthafen Rostock upstream
 *     2010-12-28.jpg", CC BY-SA 3.0 de,
 *     https://commons.wikimedia.org/wiki/File:Two_port_cranes_of_Stadthafen_Rostock_upstream_2010-12-28.jpg
 *     (from the west along the quay: the outline of the legs,
 *     the hub, the king post, the cab's side, the cable reel);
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
 * (#5f8cc4 after pulling to the palette); the cab a
 * faded cream yellow (#e6c46b); the panes dark; the bogies blue like the
 * portal (2019, 2020), with yellow and dark ends; wheels charcoal.
 * Night: no photo shows the cranes lit, so nothing glows; the cab panes are
 * `glass` (a disused cab stays dark).
 *
 * Doubts
 * - THE CRANES CAN SLEW AND LUFF. The photos show other poses (2010 and
 *   2020: jibs luffed out to the land side and to the east). This is the
 *   parked pose of 2007 and 2019; the 2024 orthophoto cannot settle the
 *   jib's direction (its shadow falls on the dark water).
 * - The jib's lattice section and the head's luffing gear are simplified;
 *   the luffing and hoist ropes, the hook and the caged ladders on the
 *   column are left out (thin).
 * - The portal's profile is read off the 2010 photo (the inland leg at the
 *   axis's depth, 92.7 px a metre at 1.22 times reduction) and checked on
 *   the 2019 one, about +-0.2 m. The waterside legs repeat the inland
 *   leg's profile on their shorter radius. The cab and the stairs are by eye.
 * - An earlier version had a yellow machinery house behind the column at the
 *   deck. That was the other crane's cab seen past this one in the 2010
 *   photo; no photo shows one, and it is gone.
 * - Terrain: the quay is flat (DGM 2.1-2.3 m over the whole portal), but the
 *   map's terrain smooths the quay edge into a 1 m ramp across the
 *   footprint, so the map stands the crane 0.3 m low and the top of the
 *   inland bogie (0.75 m) ends up 0.3-0.4 m under the drawn ground
 *   (`terrain.ts check`). The model is kept true to the flat quay.
 * - The DOM1's flight date is not stated by the service; its heights fit
 *   the parked pose (the cab's back north of the axis, the jib's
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
type P2 = [number, number]
type Parts = { blue: Part; yellow: Part; glass: Part; dark: Part }

/** Ear clipping of a simple polygon; the triangles' corner indices. */
export function ears(q: P2[]): [number, number, number][] {
  const cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const ix = q.map((_, i) => i), out: [number, number, number][] = []
  const sg = Math.sign(q.reduce((s, a, i) => s + a[0] * q[(i + 1) % q.length][1] - a[1] * q[(i + 1) % q.length][0], 0))
  for (let guard = 0; ix.length > 3 && guard < 999; guard++) {
    const n = ix.length
    for (let i = 0; i < n; i++) {
      const [a, b, c] = [ix[(i + n - 1) % n], ix[i], ix[(i + 1) % n]]
      if (sg * cr(q[a], q[b], q[c]) <= 1e-9) continue
      if (ix.some((k) => k !== a && k !== b && k !== c && sg * cr(q[a], q[b], q[k]) >= 0 && sg * cr(q[b], q[c], q[k]) >= 0 && sg * cr(q[c], q[a], q[k]) >= 0)) continue
      out.push([a, b, c])
      ix.splice(i, 1)
      break
    }
  }
  out.push([ix[0], ix[1], ix[2]])
  return out
}

/** A flat outline (any simple polygon) made into a plate from offset o0 to o1; `at` places it. Edges listed in `open` get no wall. */
export function plate(p: Part, q: P2[], o0: number, o1: number, at: (a: number, b: number, o: number) => V3, open: number[] = []) {
  const n = nrm(sub(at(0, 0, 1), at(0, 0, 0)))
  for (const [a, b, c] of ears(q)) {
    tri(p, at(...q[a], o1), at(...q[b], o1), at(...q[c], o1), n)
    tri(p, at(...q[a], o0), at(...q[b], o0), at(...q[c], o0), mul(n, -1))
  }
  const sg = Math.sign(q.reduce((s, a, i) => s + a[0] * q[(i + 1) % q.length][1] - a[1] * q[(i + 1) % q.length][0], 0))
  const O = at(0, 0, 0)
  q.forEach((a, i) => {
    if (open.includes(i)) return
    const b = q[(i + 1) % q.length]
    const out = sub(at(sg * (b[1] - a[1]), -sg * (b[0] - a[0]), 0), O)
    facing(p, [at(...a, o0), at(...b, o0), at(...b, o1), at(...a, o1)], out)
  })
}

// Three flat welded frames stand radially about the slewing axis and meet in
// a hub under the column. Each is one plate-box outline: the foot, the arm to
// the hub with its haunch, and the raked strut up to the deck.
// ang: direction in plan; ro: outer edge; ri: inner edge of the upper opening at the arm; rj: the bolted joint with the hub
const FOOT_Y = [3.6, 3.6, -7.15], FOOT_X = [-4.35, 4.35, 0]
const ARMS = [
  { ang: Math.atan2(3.6, -4.35), ro: 5.98, ri: 3.2, rj: 1.9 },
  { ang: Math.atan2(3.6, 4.35), ro: 5.98, ri: 3.2, rj: 1.9 },
  { ang: -Math.PI / 2, ro: 7.5, ri: 3.7, rj: 2.3 },
]
const T = 0.62 // the frames' thickness
const FOOT_Z = 1.25 // underside of the legs: the top of the sill, of the inland pedestal
const GB = 5.4, GT = 6.7 // the arms' underside and top
const BEND = 5.65 // where the legs' outer edge turns in
const DECK0 = 10.6, DECK1 = 11.0, DECK_R = 2.05 // the slewing deck
const BOGIE = 0.75 // top of the bogies

function portal(L: Parts, detail: boolean, skid: boolean) {
  const { blue, dark, yellow } = L
  const hub: P2[] = []
  for (const a of ARMS) {
    const u: P2 = [Math.cos(a.ang), Math.sin(a.ang)], v: P2 = [-u[1], u[0]]
    const at = (r: number, z: number, o: number): V3 => [u[0] * r + v[0] * o, u[1] * r + v[1] * o, z]
    // the haunch: a curve tangent to the arm's underside and to the leg's inner edge
    const foot = a.ro - 0.72, lean = 0.19
    const C: P2 = [foot - (GB - FOOT_Z) * lean, GB], P0: P2 = [C[0] - 1.35, GB], P1: P2 = [C[0] + 1.4 * lean, GB - 1.4]
    const bez = (A: P2, B: P2, D: P2, k: number) => Array.from({ length: k + 1 }, (_, i) => {
      const t = i / k, s = 1 - t
      return [s * s * A[0] + 2 * s * t * B[0] + t * t * D[0], s * s * A[1] + 2 * s * t * B[1] + t * t * D[1]] as P2
    })
    const top: P2 = [1.2, DECK0 + 0.04], corner: P2 = [a.ri, GT]
    const d = nrm([top[0] - corner[0], top[1] - corner[1], 0])
    const round = bez([corner[0] - 0.4, GT], corner, [corner[0] + d[0] * 0.4, GT + d[1] * 0.4], detail ? 4 : 2)
    const outline: P2[] = [[a.rj, GT], [a.rj, GB], ...bez(P0, C, P1, detail ? 8 : 5), [foot, FOOT_Z], [a.ro, FOOT_Z], [a.ro, BEND], [1.85, DECK0 + 0.04], top, ...round.reverse()]
    plate(blue, outline, -T / 2, T / 2, at, [0])
    // the hub's corners: exactly the arm's end
    for (const o of [-T / 2, T / 2]) { const q = at(a.rj, 0, o); hub.push([q[0], q[1]]) }
    if (detail) {
      // the bolted splice on both sides of the arm
      for (const s of [-1, 1]) plate(blue, [[a.rj + 0.08, GB + 0.1], [a.rj + 0.42, GB + 0.1], [a.rj + 0.42, GT - 0.1], [a.rj + 0.08, GT - 0.1]], s * T / 2 - (s < 0 ? 0.06 : 0.02), s * T / 2 + (s < 0 ? 0.02 : 0.06), at)
    }
  }
  const order = hub.map((q, i) => ({ q, i, t: Math.atan2(q[1], q[0]) })).sort((x, y) => x.t - y.t)
  const inner = order.flatMap((x, k) => (order[(k + 1) % 6].i >> 1 === x.i >> 1 ? [k] : []))
  plate(blue, order.map((x) => x.q), GB, GT, (x, y, z) => [x, y, z], inner)

  // the bogies; the waterside pair carries the sill the two legs stand on
  for (let f = 0; f < 3; f++) {
    const x = FOOT_X[f], y = FOOT_Y[f], at = (a: number, z: number, o: number): V3 => [x + a, y + o, z]
    const w = 0.36
    const zb = detail ? 0.15 : 0 // the low model has no wheels
    plate(blue, [[-1.05, zb], [1.05, zb], [1.05, 0.5], [0.8, BOGIE], [-0.8, BOGIE], [-1.05, 0.5]], -w, w, at)
    if (detail) {
      for (const sx of [-0.55, 0.55]) disc(dark, [x + sx, y, 0.3], [0, 1, 0], 0.3, 0.4, 10)
      for (const e of [-1, 1]) for (let i = 0; i < 3; i++) // the striped ends
        box(i % 2 ? dark : yellow, x + (e > 0 ? 1.05 : -1.17), x + (e > 0 ? 1.17 : -1.05), y - w, y + w, 0.15 + i * 0.12, 0.27 + i * 0.12)
    }
  }
  box(blue, -5.2, 5.2, 3.15, 4.05, BOGIE, FOOT_Z)
  box(blue, -0.4, 0.4, -7.5, -6.8, BOGIE, FOOT_Z - 0.12)
  box(blue, -0.48, 0.48, -7.6, -6.68, FOOT_Z - 0.12, FOOT_Z)
  // the west crane's inland leg carries a raking plate down to the quay
  if (skid) plate(blue, [[7.36, FOOT_Z - 0.12], [7.76, 0], [8.1, 0], [7.7, FOOT_Z - 0.12]], -0.27, 0.27, (r, z, o) => [o, -r, z])

  // the slewing deck, and the tapered king post from the hub up to it
  drum(blue, 0, 0, DECK_R, DECK_R, DECK0, DECK1, 16)
  const sq = (h: number, z: number): V3[] => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]]
  blue.loft([sq(0.42, GT), sq(0.6, DECK0)])
  if (!detail) return

  const ring = (n: number, r: number, z: number, a0: number, a1: number) => Array.from({ length: n + 1 }, (_, i) => {
    const a = (a0 + ((a1 - a0) * i) / n) * D2R
    return [r * Math.cos(a), r * Math.sin(a), z] as V3
  })
  // the platform on the hub, running out beside the inland arm to the stair
  const PZ = GT + 0.12
  plate(blue, [...ring(13, 1.75, 0, -39.4, 279.9).map((v) => [v[0], v[1]] as P2), [0.3, -4.7], [1.35, -4.7]], GT, PZ, (x, y, z) => [x, y, z])
  railing(yellow, [[0.4, -4.62, PZ], [1.27, -4.62, PZ], [1.27, -1.15, PZ], ...ring(9, 1.67, PZ, -20, 255)], 1.0, false, 1.5)
  // the stair from there up to the deck
  const sx = 0.8, s0: V3 = [sx, -4.1, PZ + 0.06], s1: V3 = [sx, -1.98, DECK1 - 0.16], steps = 13
  for (const dx of [-0.36, 0.36]) {
    beam(blue, add(s0, [dx, 0, 0]), add(s1, [dx, 0, 0]), 0.08, 0.2)
    beam(yellow, add(s0, [dx, 0, 1.0]), add(s1, [dx, 0, 1.16]), 0.06)
    for (const q of [s0, s1]) beam(yellow, add(q, [dx, 0, 0]), add(q, [dx, 0, q === s0 ? 1.0 : 1.16]), 0.06)
  }
  for (let k = 1; k < steps; k++) {
    const q = add(s0, mul(sub(s1, s0), k / steps))
    box(blue, q[0] - 0.34, q[0] + 0.34, q[1] - 0.11, q[1] + 0.11, q[2] - 0.03, q[2] + 0.03)
  }
  // the deck's railing, open where the stair arrives
  railing(yellow, ring(13, DECK_R - 0.08, DECK1, -45, 270), 1.05, false, 1.2)
  // the slewing motor
  drum(blue, -1.15, 0.75, 0.34, 0.34, DECK1, DECK1 + 0.5, 10)
  drum(dark, -1.15, 0.75, 0.2, 0.2, DECK1 + 0.5, DECK1 + 1.1, 10)
  // the stair from the sill to the hub
  const t0: V3 = [-2.9, 3.5, FOOT_Z + 0.08], t1: V3 = [-0.1, 1.5, GB - 0.16]
  const run = nrm([t1[0] - t0[0], t1[1] - t0[1], 0]), across: V3 = [-run[1], run[0], 0]
  for (const o of [-0.34, 0.34]) beam(blue, add(t0, mul(across, o)), add(t1, mul(across, o)), 0.08, 0.2)
  for (let k = 1; k < steps; k++) {
    const q = add(t0, mul(sub(t1, t0), k / steps))
    beam(blue, add(q, mul(across, -0.32)), add(q, mul(across, 0.32)), 0.2, 0.06)
  }
  box(blue, -0.35, 0.65, 0.75, 1.6, GB - 0.12, GB)
  // the cable reel on its bracket at the inland leg's side, with its motor
  const R: V3 = [0.7, -5.75, 7.6]
  box(blue, T / 2 - 0.02, 1.6, -6.1, -5.3, 6.2, 6.75)
  for (const dx of [-0.25, 0.25]) disc(blue, add(R, [dx, 0, 0]), [1, 0, 0], 0.78, 0.08, 16)
  disc(dark, R, [1, 0, 0], 0.52, 0.42, 14)
  box(blue, 1.1, 1.5, -5.98, -5.5, 6.75, 7.4)
  disc(dark, [1.3, R[1], R[2]], [1, 0, 0], 0.22, 0.62, 10)
}

// ---------------------------------------------------------------- upper works
// Built with the jib to the south (-y), then turned to the slew.
const CAB0 = 12.1, NOSE = 13.8, CAB1 = 14.85
const HEAD0 = 20.2
const PIVOT: V3 = [0, -1.2, 15.15]
const JIB = 26.0

function upper(L: Parts, detail: boolean, luff: number) {
  const { blue, yellow, glass, dark } = L
  const sq = (hx: number, y0: number, y1: number, z: number): V3[] => [[-hx, y0, z], [hx, y0, z], [hx, y1, z], [-hx, y1, z]]
  // the neck between the deck and the cab, flaring to it; the column; its
  // head, with the arm that carries the luffing sheaves forward
  blue.loft([sq(0.62, -0.62, 0.62, DECK1), sq(0.62, -0.62, 0.62, 11.6), sq(0.78, -0.78, 0.78, CAB0)])
  blue.loft([sq(0.65, -0.62, 0.68, CAB1), sq(0.42, -0.42, 0.48, HEAD0)])
  extrudeX(blue, [[-0.5, HEAD0], [0.55, HEAD0], [0.55, 21.2], [-0.5, 21.2]], -0.48, 0.48)
  plate(blue, [[-0.5, 20.3], [-0.5, 21.1], [-0.95, 21.0], [-1.14, 20.8], [-1.14, 20.55], [-0.75, 20.5]], -0.36, 0.36, (y, z, o) => [o, y, z])
  // the driver's cab: a bent front glazed over and under the nose
  const cab = (z: number, hx: number, back: number, s: number, fx: number, f: number): V3[] => [[-hx, back, z], [-hx, s, z], [-fx, f, z], [fx, f, z], [hx, s, z], [hx, back, z]]
  const rings = [cab(CAB0, 1.2, 2.2, -0.95, 0.75, -1.6), cab(12.45, 1.4, 2.5, -1.15, 0.85, -1.88), cab(NOSE, 1.4, 2.5, -1.4, 0.85, -2.13), cab(CAB1, 1.15, 2.4, -0.4, 0.75, -0.93)]
  yellow.loft(rings)
  yellow.cap(rings[3], true)
  yellow.cap(rings[0], false)
  // a pane as a thin plate: its edges run back into the cab, so no back shows past a corner
  const plateGlass = (q: V3[], n: V3, o: number) => {
    panel(glass, q, n, o)
    const c = mul(add(add(q[0], q[1]), add(q[2], q[3])), 0.25)
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      facing(glass, [add(a, mul(n, -0.02)), add(b, mul(n, -0.02)), add(b, mul(n, o)), add(a, mul(n, o))], sub(mul(add(a, b), 0.5), c))
    })
  }
  // panes set into the facets: front, its two corners, the first bay of the sides
  const pane = (lo: number, i: number, u0: number, u1: number, v0: number, v1: number) => {
    const [a, b, c, d] = [rings[lo][i], rings[lo][i + 1], rings[lo + 1][i + 1], rings[lo + 1][i]]
    const at = (u: number, v: number) => add(mul(add(mul(a, 1 - u), mul(b, u)), 1 - v), mul(add(mul(d, 1 - u), mul(c, u)), v))
    let n = nrm(crs(sub(b, a), sub(d, a)))
    const m = at(0.5, 0.5)
    if (n[0] * m[0] + n[1] * m[1] < 0) n = mul(n, -1)
    plateGlass([at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)], n, 0.06)
  }
  for (const lo of [1, 2]) {
    const [v0, v1] = lo === 1 ? [0.28, 0.93] : [0.1, 0.88]
    for (const i of [1, 3]) pane(lo, i, 0.1, 0.9, v0, v1)
    if (detail && lo === 1) for (const [a, b] of [[0.05, 0.3], [0.35, 0.65], [0.7, 0.95]]) pane(lo, 2, a, b, v0, v1)
    else pane(lo, 2, 0.06, 0.94, v0, v1)
  }
  for (const sd of [-1, 1]) {
    plateGlass(([[-1.3, 12.95], [-0.75, 12.85], [-0.6, 13.7], [-1.3, 13.7]] as P2[]).map(([y, z]) => [sd * 1.4, y, z] as V3), [sd, 0, 0], 0.06)
    if (detail) box(glass, sd * 1.4 - 0.06, sd * 1.4 + 0.06, 0.6, 2.0, 13.4, 13.65)
  }
  if (detail) {
    // the railing round the back of the cab's roof, a platform on the column, the aerial
    railing(yellow, [[-1.07, 0.5, CAB1], [-1.07, 2.3, CAB1], [1.07, 2.3, CAB1], [1.07, 0.5, CAB1]], 0.9, false, 1.0)
    box(blue, -0.85, 0.85, 0.5, 1.35, 17.3, 17.42)
    railing(blue, [[-0.78, 0.66, 17.42], [-0.78, 1.28, 17.42], [0.78, 1.28, 17.42], [0.78, 0.66, 17.42]], 0.9, false, 1.0)
    beam(dark, [0, 0.2, 21.15], [0, 0.2, 23.3], 0.16)
    disc(dark, [0, -0.98, 20.76], [1, 0, 0], 0.3, 0.5, 12)
  }
  // the jib, from its pivot over the cab's front
  const e = luff * D2R, d: V3 = [0, -Math.cos(e), Math.sin(e)]
  const at = (l: number) => add(PIVOT, mul(d, l))
  const side: V3 = [1, 0, 0], up: V3 = crs(side, d) // the jib's depth direction
  const FOOT = 4.0, HEAD = 3.9, L1 = JIB - HEAD
  const W0 = 1.8, H0 = 1.1, W1 = 0.8, H1 = 0.72
  // the solid foot, deeper towards the lattice, and the solid head; the
  // lattice between them is exactly as wide as their ends
  taper(blue, at(0.35), at(FOOT), 1.8, 0.55, W0, H0, up)
  taper(blue, at(L1), at(JIB), W1, H1, 0.6, 0.66, up)
  disc(dark, at(JIB - 0.15), side, 0.5, 0.34, 12)
  // the hinge: lugs on the column, tongues on the jib, the pin through both
  for (const sd of [-1, 1]) {
    plate(blue, [[-0.55, CAB1], [-1.15, CAB1], [-1.4, 15.0], [-1.4, 15.3], [-1.2, 15.42], [-0.55, 15.42]], sd * 0.52 - 0.1, sd * 0.52 + 0.1, (y, z, o) => [o, y, z])
    beam(blue, add(at(-0.15), [sd * 0.76, 0, 0]), add(at(0.4), [sd * 0.76, 0, 0]), 0.2, 0.36, up)
  }
  disc(dark, PIVOT, side, 0.12, 1.84, 8)
  if (!detail) {
    taper(blue, at(FOOT), at(L1), W0, H0, W1, H1, up, false)
    return
  }
  // the lattice: four chords, diagonals on every face
  const n = 9, CH = 0.16
  const w = (l: number) => W0 + ((W1 - W0) * (l - FOOT)) / (L1 - FOOT) - CH
  const h = (l: number) => H0 + ((H1 - H0) * (l - FOOT)) / (L1 - FOOT) - CH
  const C = (l: number, i: number, j: number) => add(at(l), add(mul(side, (i * w(l)) / 2), mul(up, (j * h(l)) / 2)))
  for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) taper(blue, C(FOOT, i, j), C(L1, i, j), CH, CH, CH, CH, up, false)
  for (let k = 0; k < n; k++) {
    const la = FOOT + ((L1 - FOOT) * k) / n, lb = FOOT + ((L1 - FOOT) * (k + 1)) / n
    const z = k % 2 ? 1 : -1
    for (const s of [-1, 1]) {
      beam(blue, C(la, -z, s), C(lb, z, s), 0.09, 0.09, up)
      beam(blue, C(la, s, -z), C(lb, s, z), 0.09, 0.09, up)
      if (k === n - 1) continue
      beam(blue, C(lb, -1, s), C(lb, 1, s), 0.08, 0.08, up)
      beam(blue, C(lb, s, -1), C(lb, s, 1), 0.08, 0.08, side)
    }
  }
}

export type Crane = { slew: number; luff: number; skid?: boolean }

/** One crane: `slew` is the jib's compass direction, `luff` its angle over the horizontal. */
export function buildCrane(detail: boolean, c: Crane): Layer[] {
  const L: Parts = { blue: new Part(), yellow: new Part(), glass: new Part(), dark: new Part() }
  portal(L, detail, !!c.skid)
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
const WEST: Crane = { ...PARKED, skid: true }

if (import.meta.main && process.env.POSE) {
  const [slew, luff] = process.env.POSE.split(',').map(Number)
  const { writeGlb } = await import('./mesh')
  await Bun.write(process.env.OUT!, writeGlb('pose', buildCrane(false, { slew, luff }).filter((l) => l.part.triangles > 0)))
} else if (import.meta.main) {
  await saveLods('rostock-stadthafen-kran-1', 'TAKRAF-Kran 1, Stadthafen Rostock', buildCrane(false, WEST), buildCrane(true, WEST), {
    frame: 'x along the quay (UTM 33 grid east), y grid north, z up; metres; bearing 357.6; origin on the quay at the slewing axis',
    anchor: [54.093091, 12.128549],
    bearing: 357.6,
  })
}
