/**
 * Guardians of the Galaxy: Cosmic Rewind, EPCOT, Florida: procedural, CC0-1.0.
 * bun generators/wdw-epcot-cosmic-rewind.ts [low|detail]
 * Writes models/wdw-epcot-cosmic-rewind.glb and .detail.glb.
 *
 * The Wonders of Xandar pavilion (the Universe of Energy of 1982, reclad), the plain show building behind it, the link between them, and the
 * Starblaster of the Nova Corps on its pylon outside. The coaster (Vekoma, designed by Benjamin Bloemendaal, 27 May 2022) runs entirely indoors: no track or train can be seen,
 * and none is drawn.
 * Frame: x east, y north, z up, metres about the catalog's anchor; bearing 0. Heights in the code are NAVD88; DATUM is y = 0. The map's terrain
 * still has a ditch from before the show building, so y = 0 is about 3 m under the yard and 5 m under the plaza; the walls run down to it.
 *
 * TODAY. The newest open photo (26 February 2026, by its page) shows the front, the ship and the gate as modelled. The shop's sign was last
 * photographed in April 2022 and the show building in October 2023. No report of a change since was found, which does not prove there was none.
 *
 * MEASURED, lidar flown 7 February 2019 (USGS 3DEP, FL_Peninsular_FDEM_Orange_2018). By then the show building was roofed and the link's frame
 *   stood: show roof 70.9 (41.4 m over the yard), its air handlers 74.4, the corner stair house 74.7, the link's head 74.1, the link's flat roof
 *   45.9 and its slope up to 66.8, the deck over the road 35.4; the old pavilion's roof, 38 at the front to 49.9 at the ridge and 48.5 behind.
 * MEASURED, aerial of 12 January 2023 (USGS NAIP) and OpenStreetMap: the plan, moved up to 1.1 m on to the lidar's roof edges; the seven rows of
 *   roof panels, 5.2 m apart; the block behind the pavilion; the ducts. The aerial lies about 3 m west of the lidar and was shifted to it.
 * MEASURED, cameras fitted to four plaza photos on lidar points: the pavilion's new skin, which the flight is too early for. Ridge 50.4, eave
 *   39.3, canopy edge 37.5 (three photos agree to 0.2 m), fins, gate, shop canopy, and the ship's blades: 17.3 m across the wings.
 * PUBLISHED: the Starblaster is 51 ft (15.5 m) tall. The fit gives 16.3 m; the published figure is used.
 * ESTIMATED: the block behind (parapet 45.2, deck 43) from its shadow in the aerial, good to about 1.5 m; how far the panels tilt, about 23
 *   degrees, from their glare in it; the bands of green, 9.5 and 14.2 m, from two photos; how far the link's parapet and cladding stand over
 *   its frame; the headroom over Avenue of the Stars (4.9 m), from the deck; the pylon's depth; the wall under the canopy.
 * NOT SEEN in any open photo: the back walls of the pavilion and the walls of the block behind it. They are plain, in the nearest known colour.
 *
 * SIGNS. "TREASURES OF XANDAR" over the shop is lettered, beyond STYLE.md's "Famous signs" as the user asked: capitals after the pavilion's own
 *   wall sign, drawn about half as tall again as they are so that they hold. The gate's two screens change their words (WELCOME TERRANS in
 *   2022, STANDBY ENTRANCE and LIGHTNING LANE in 2026) and are left blank. No sign with the ride's name was seen outside.
 * METAL. Only the strip down the pylon is bare metal: brushed, and it shines at its foot. The roof panels have a soft sheen in every photo but
 *   mirror nothing, so they are matte paint, as is the ship.
 * NIGHT (photo of 17 July 2023): the blades' front edges are lit, a blue line runs under the eave, and there are small lamps in the soffit. The
 *   violet floodlighting on the ship is left out: the map's floodlight is white.
 * LEFT OUT: the plaza's planter, railings and lamps, the dark star painted behind the gate, the machinery in the backs of the blades, trees.
 *   The low model has no tan, steel, glass or indigo of its own (LOW), to keep to six colours and the light.
 *
 * Photos, Wikimedia Commons: "Guardians of the Galaxy Cosmic Rewind at Epcot (2026-07-27 k82z)" (CoasterCredit, CC0); "… at EPCOT" (Jedi94, CC
 *   BY-SA 4.0); "…-Cast Preview (52030963395)" (elisfkc2, CC BY-SA 2.0); "… construction 3" (Anthony Quintano, CC BY 2.0); "… construction 1"
 *   (Alexander Alzona, CC BY-SA 2.0); "… 2" (Wacky Windjammer, CC BY-SA 4.0); "Cosmic Rewind at Night" (LuxembourgBoy42, CC BY-SA 4.0); "EPCOT
 *   from above" (Steve Jurvetson, CC BY 2.0). Flickr, CC BY 2.0: 52636279424 and 52636460715 (Jeremy Thompson), 51922104979 and 51922393490
 *   (Anthony Quintano), 52212872756 and 52215676368 (Eden, Janine and Jim).
 */
import { Part, writeGlb, sub, cross, type MaterialSpec, type V3 } from './mesh'
import { Pen, strokes, type Pt } from './lettering'
import { FLOODLIGHT, finish } from './palette'

/** NAVD88 height of the model's y = 0: 0.3 m under the lowest ground the map draws here, an old ditch south of the show building. */
const DATUM = 26.4
const M = (x: number, y: number, z: number): V3 => [x, y, Math.max(0, z - DATUM)]
/** Real ground: at the pavilion's plaza, and round the show building. */
const PLAZA = 31.4, YARD = 29.5

type Key = 'slate' | 'taupe' | 'pale' | 'sky' | 'sage' | 'olive' | 'gold' | 'steel' | 'window' | 'indigo' | 'light'
const COLOUR: Record<Key, MaterialSpec> = {
  slate: finish('xandar-slate', 0x505a66),
  taupe: finish('xandar-taupe', 0x9c938a),
  pale: finish('roof-panel', 0xbfc1c4),
  sky: finish('rewind-sky', 0xb4cde3),
  sage: finish('rewind-sage', 0xa7b38f),
  olive: finish('rewind-olive', 0x858f6c),
  gold: finish('nova-gold', 0xdca537),
  steel: finish('brushed-steel', 0xc9ccd0, 0.38, 1),
  window: { name: 'window', color: 0x4c5a68, roughness: 0.35 },
  indigo: finish('neon-indigo', 0x343283),
  light: { ...FLOODLIGHT },
}
/** The low model keeps six colours and the light; these small ones fall in with their neighbours. */
const LOW: Partial<Record<Key, Key>> = { taupe: 'pale', steel: 'pale', window: 'slate', indigo: 'slate' }
type Kit = Record<Key, Part> & { fine: boolean }
function kit(fine: boolean): Kit {
  const K = { fine } as Kit
  for (const c of Object.keys(COLOUR) as Key[]) K[c] = new Part()
  if (!fine) for (const [a, b] of Object.entries(LOW) as [Key, Key][]) K[a] = K[b]
  return K
}

// ------------------------------------------------------------- helpers ----
/** A flat convex face, wound to look along `out`. */
function face(part: Part, p: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < p.length; i++) { const c = cross(sub(p[i], p[0]), sub(p[i + 1], p[0])); n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]] }
  const q = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] >= 0 ? p : [...p].reverse()
  for (let i = 1; i + 1 < q.length; i++) { const c = cross(sub(q[i], q[0]), sub(q[i + 1], q[0])); if (Math.hypot(...c) > 1e-6) part.tri(q[0], q[i], q[i + 1]) }
}
/** A box from its foot's centre: half length `hu` along the unit direction `u`, half width `hv` across it. */
function box(part: Part, c: Pt, u: Pt, hu: number, hv: number, z0: number, z1: number, under = false) {
  const P = (a: number, b: number, z: number) => M(c[0] + u[0] * hu * a - u[1] * hv * b, c[1] + u[1] * hu * a + u[0] * hv * b, z)
  const ring = (z: number) => [P(-1, -1, z), P(1, -1, z), P(1, 1, z), P(-1, 1, z)]
  part.loft([ring(z0), ring(z1)]); part.cap(ring(z1), true); if (under) part.cap(ring(z0), false)
}
/** The show building's paint: olive, sage and sky blue, in level bands. */
const BANDS: [Key, number, number][] = [['olive', 0, YARD + 9.5], ['sage', YARD + 9.5, YARD + 14.2], ['sky', YARD + 14.2, 1e3]]
/** A wall from a to b in those bands, from z0 up to a top that may slope from za to zb. */
function painted(K: Kit, a: Pt, b: Pt, za: number, zb: number, out: V3, z0 = DATUM) {
  type Q = [number, number]
  const cut = (p: Q[], keep: (z: number) => boolean, at: number) => p.flatMap((A, i) => { const B = p[(i + 1) % p.length], r: Q[] = keep(A[1]) ? [A] : []; if (keep(A[1]) !== keep(B[1])) r.push([A[0] + ((B[0] - A[0]) * (at - A[1])) / (B[1] - A[1]), at]); return r })
  for (const [c, lo, hi] of BANDS) {
    const p = cut(cut([[0, z0], [1, z0], [1, zb], [0, za]], (z) => z >= lo, lo), (z) => z <= hi, hi)
    if (p.length > 2) face(K[c], p.map(([t, z]) => M(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z)), out)
  }
}
const unit = (a: Pt, b: Pt): Pt => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }

// ------------------------------------------------------- show building ----
// Corners: OSM's outline moved up to 1.1 m on to the roof edges the lidar saw. T, W and V bound the taller head where the link comes in.
const N: Pt = [73.5, 89.2], E: Pt = [159.6, 52.3], S: Pt = [131.3, -10.9], V: Pt = [48.7, 25.1], W: Pt = [33.7, 31.7], T: Pt = [47.4, 46.3], J: Pt = [53.8, 43.3]
const ROOF = 70.9, EDGE = 71.9, HEAD = 74.1
const LONG = unit(N, E), CROSS: Pt = [LONG[1], -LONG[0]] // along the north-east wall, and across the roof to the south-west
function show(K: Kit) {
  const { fine } = K, out = (a: Pt, b: Pt): V3 => { const u = unit(a, b); return [-u[1], u[0], 0] }
  for (const [a, b, h] of [[N, E, EDGE], [E, S, EDGE], [S, V, EDGE], [J, N, EDGE], [V, W, HEAD], [W, T, HEAD], [T, J, HEAD]] as [Pt, Pt, number][]) painted(K, a, b, h, h, out(a, b))
  if (fine) {
    // The roofs lie behind parapets.
    const deck = (p: Pt[], z: number, top: number, open: number[] = []) => {
      const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length
      const inner = p.map(([x, y]): Pt => { const d = Math.hypot(cx - x, cy - y); return [x + ((cx - x) * 0.7) / d, y + ((cy - y) * 0.7) / d] })
      face(K.pale, inner.map(([x, y]) => M(x, y, z)), [0, 0, 1])
      p.forEach((a, i) => { if (open.includes(i)) return; const j = (i + 1) % p.length, b = p[j], c = inner[i], d = inner[j]; face(K.sky, [M(...a, top), M(...b, top), M(...d, top), M(...c, top)], [0, 0, 1]); face(K.sky, [M(...c, z), M(...d, z), M(...d, top), M(...c, top)], [cx - a[0], cy - a[1], 0]) })
    }
    deck([N, E, S, V, J], ROOF, EDGE, [3]); deck([V, W, T, J], ROOF + 0.3, HEAD)
  } else { face(K.pale, [N, E, S, V, J].map((p) => M(...p, EDGE)), [0, 0, 1]); face(K.pale, [V, W, T, J].map((p) => M(...p, HEAD)), [0, 0, 1]) }
  face(K.sky, [M(...V, ROOF), M(...J, ROOF), M(...J, HEAD), M(...V, HEAD)], [LONG[0], LONG[1], 0]) // the head's back, over the main roof
  // The stair house on the east corner.
  box(K.sky, [E[0] - LONG[0] * 4.6 + CROSS[0] * 3.1, E[1] - LONG[1] * 4.6 + CROSS[1] * 3.1], LONG, 4.6, 3.1, ROOF, 74.7)
  // Six air handlers: a long bar of fans and a taller stem, in two rows that turn their backs on each other.
  for (const [b, s] of [[[83.5, 66.5], [78.5, 60.9]], [[108.8, 55.4], [104.1, 50]], [[134.5, 44.4], [129.6, 38.8]], [[70.4, 36.6], [71.5, 45.3]], [[95.6, 24.5], [97.2, 32.6]], [[121.1, 14.1], [122.4, 20.9]]] as [Pt, Pt][]) {
    box(K.sky, b, LONG, 6.6, 1.1, fine ? ROOF : EDGE, 73.6); box(K.sky, s, CROSS, 3.7, 1.6, fine ? ROOF : EDGE, 74.4)
    if (fine) for (const k of [-1, 1]) box(K.slate, [b[0] + LONG[0] * 3.3 * k, b[1] + LONG[1] * 3.3 * k], LONG, 2.7, 0.7, 73.6, 73.75)
  }
  // Ducts between them, over the roof.
  if (fine) for (const [a, b] of [[[86, 58], [94.5, 54.4]], [[94.5, 54.4], [80, 18.5]], [[112, 47.2], [121, 43.4]], [[121, 43.4], [104.8, 8.2]], [[50.5, 31.4], [104.8, 8.2]]] as [Pt, Pt][]) box(K.pale, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], unit(a, b), Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 0.45, ROOF, ROOF + 1.1)
  // Rain pipes down the long walls, five a side, and the narrow shaft beside the link.
  for (const [a, b] of [[N, E], [S, V]] as [Pt, Pt][]) for (let k = 1; k <= 5; k++) {
    const u = unit(a, b), o: Pt = [-u[1], u[0]], t = (Math.hypot(b[0] - a[0], b[1] - a[1]) * k) / 6, r = fine ? 0.2 : 0.35
    box(K.sky, [a[0] + u[0] * t + o[0] * r, a[1] + u[1] * t + o[1] * r], u, r, r, YARD + 14.2, EDGE - 0.4)
  }
  box(K.sky, [51.3, 22.7], LONG, 1.3, 1.3, DATUM, YARD + 31)
}

// ---------------------------------------------------------------- link ----
// It runs north-east between two parallel walls. `s` is metres along it, `e` = x - y picks the wall. A road goes through at ground level.
const SE = 23.3, NW = 1.6, L = (s: number, e: number): Pt => [(s * Math.SQRT2 + e) / 2, (s * Math.SQRT2 - e) / 2]
const FLAT = 45.9, KNEE = 21.9, CREST = 44.9, TOP = 67.2, CLEAR = YARD + 4.9
function link(K: Kit) {
  const top = (s: number) => (s <= KNEE ? 47.2 : s >= CREST ? TOP : 47.2 + ((s - KNEE) / (CREST - KNEE)) * (TOP - 47.2))
  const ways: [number, number, number, number, V3][] = [[SE, 24.9, 44.9, 52.2, [1, -1, 0]], [NW, 18.9, 38.9, 46.2, [-1, 1, 0]]]
  for (const [e, a, b, end, out] of ways) {
    const at = [...new Set([-31, KNEE, a, b, CREST, end])].sort((p, q) => p - q)
    for (let i = 0; i + 1 < at.length; i++) { const [p, q] = [at[i], at[i + 1]]; painted(K, L(p, e), L(q, e), top(p), top(q), out, p >= a - 1e-6 && q <= b + 1e-6 ? CLEAR : DATUM) }
  }
  // The passage for the road: its two sides and its ceiling.
  const [[, a, b], [, c, d]] = ways, g = (s: number, e: number, z: number) => M(...L(s, e), z)
  face(K.slate, [g(a, SE, DATUM), g(c, NW, DATUM), g(c, NW, CLEAR), g(a, SE, CLEAR)], [1, 1, 0])
  face(K.slate, [g(b, SE, DATUM), g(d, NW, DATUM), g(d, NW, CLEAR), g(b, SE, CLEAR)], [-1, -1, 0])
  face(K.slate, [g(a, SE, CLEAR), g(b, SE, CLEAR), g(d, NW, CLEAR), g(c, NW, CLEAR)], [0, 0, -1])
  const over = (p: number, q: number, zp: number, zq: number, i = 0) => face(K.pale, [g(p, SE - i, zp), g(q, SE - i, zq), g(q, NW + i, zq), g(p, NW + i, zp)], [0, 0, 1])
  face(K.pale, [g(KNEE, SE, 47.2), g(CREST, SE, TOP), g(CREST, NW, TOP), g(KNEE, NW, 47.2)], [-1, -1, 1])
  face(K.pale, [g(CREST, SE, TOP), g(52.2, SE, TOP), g(46.2, NW, TOP), g(CREST, NW, TOP)], [0, 0, 1])
  if (!K.fine) { over(-31, KNEE, 47.2, 47.2); return }
  over(-31, KNEE, FLAT, FLAT, 0.6)
  for (const [e, i, o] of [[SE, SE - 0.6, [-1, 1, 0]], [NW, NW + 0.6, [1, -1, 0]]] as [number, number, V3][]) { face(K.sky, [g(-31, e, 47.2), g(KNEE, e, 47.2), g(KNEE, i, 47.2), g(-31, i, 47.2)], [0, 0, 1]); face(K.sky, [g(-31, i, FLAT), g(KNEE, i, FLAT), g(KNEE, i, 47.2), g(-31, i, 47.2)], o) }
  face(K.sky, [g(KNEE, SE, FLAT), g(KNEE, NW, FLAT), g(KNEE, NW, 47.2), g(KNEE, SE, 47.2)], [-1, -1, 0])
  // Three double-backed ducts on its flat roof.
  const u: Pt = [Math.SQRT1_2, Math.SQRT1_2], v: Pt = [-u[1], u[0]]
  for (const c of [[-9.8, -16.6], [3.5, -6.6], [15, 3.7]] as Pt[]) { for (const k of [-1, 1]) box(K.pale, [c[0] + u[0] * 1.6 * k, c[1] + u[1] * 1.6 * k], v, 3.2, 0.6, FLAT, FLAT + 1.5); box(K.pale, [c[0] + v[0] * 2.6, c[1] + v[1] * 2.6], u, 2.2, 0.6, FLAT, FLAT + 1.5) }
}

// ------------------------------------------------------------ pavilion ----
// Symmetrical about x = CX. Its long sides run at 45 degrees, so half its width is h(y); B(y) is the roof's slope from eave to ridge.
const CX = -78.4, RIDGE = -32.4, BACK = 1.1, EAVE = -80.8, PITCH = 5.2, FIN = -71.6, ROW = FIN - PITCH
const h = (y: number) => (y <= RIDGE ? 99.3 + y : 66.9 - (y - RIDGE)), B = (y: number) => 39.5 + 0.2325 * (y + 80)
/** The cheeks and the fins stand proud of the wall; LEAN is how far a fin leans to the front, in y, for each metre up. */
const cheek = (y: number) => 100.75 + y, proud = (y: number) => 100.45 + y, LEAN = 0.235
function pavilion(K: Kit) {
  const { fine } = K, P = (k: number, x: number, y: number, z: number) => M(CX + k * x, y, z)
  const across = (part: Part, y0: number, z0: number, w0: number, y1: number, z1: number, w1: number, out: V3 = [0, -0.2, 1]) => face(part, [P(-1, w0, y0, z0), P(1, w0, y0, z0), P(1, w1, y1, z1), P(-1, w1, y1, z1)], out)
  // Roof: the eave, seven rows of tilted panels each with a ledge behind, a plain band up to the ridge, then the flat back.
  across(K.pale, EAVE, 39.3, h(EAVE), ROW, B(ROW) - 1, h(ROW))
  for (let i = 0; i < 7; i++) {
    const y = ROW + PITCH * i, m = y + 2.9, n = y + PITCH, w = (q: number) => (i ? h(q) - 6.95 : h(q)), top = B(y) + 0.25, next = B(n) - 1
    across(K.pale, y, B(y) - 1, w(y), m, top, w(m)); if (fine) across(K.slate, m, top, w(m), m + 0.05, top - 0.25, w(m), [0, 1, 0.2])
    across(K.pale, m, top - (fine ? 0.25 : 0), w(m), n, next, w(n))
  }
  // The plain band stops at the last arm's inner end, then runs out to the walls behind it.
  const y7 = ROW + PITCH * 7, last = y7 + PITCH, inner = (y: number) => h(y) - 6.95, band = (y: number) => B(y7) - 0.6 + ((y - y7) / (RIDGE - y7)) * (51 - B(y7))
  across(K.slate, y7, B(y7) - 1, inner(y7), y7, band(y7), inner(y7), [0, -1, 0]); across(K.slate, last, B(last) - 1, h(last), last, band(last), h(last), [0, -1, 0])
  across(K.pale, y7, band(y7), inner(y7), last, band(last), inner(last)); across(K.pale, last, band(last), h(last), RIDGE, 50.4, h(RIDGE)); across(K.slate, RIDGE, 50.4, h(RIDGE), RIDGE + 0.5, 49.9, h(RIDGE + 0.5), [0, 1, 0.5]); across(K.pale, RIDGE + 0.5, 49.9, h(RIDGE + 0.5), BACK, 48.9, h(BACK), [0, 0, 1])
  face(K.taupe, [P(-1, h(BACK), BACK, DATUM), P(1, h(BACK), BACK, DATUM), P(1, h(BACK), BACK, 48.9), P(-1, h(BACK), BACK, 48.9)], [0, 1, 0])
  if (fine) for (const [x, y] of [[-79.2, -9], [-71.2, -16.8], [-71.2, -21.8], [-96.2, -23.3], [-80.5, -22.8], [-43.7, -25]] as Pt[]) box(K.slate, [x, y], [1, 0], 0.7, 1, 48.9, 50.4)
  // The eave's lip, and the slot under it that is lit blue at night.
  across(K.pale, EAVE, 38.95, h(EAVE), EAVE, 39.3, h(EAVE), [0, -1, 0]); across(K.indigo, EAVE + 0.15, 38.6, h(EAVE), EAVE + 0.15, 38.95, h(EAVE), [0, -1, 0])
  for (const k of [-1, 1]) {
    const o: V3 = [k, -1, 0], rear: V3 = [k, 1, 0], side = (a: number, b: number, w: (y: number) => number, za: number, zb: number, part: Part, out: V3) => face(part, [P(k, w(a), a, DATUM), P(k, w(b), b, DATUM), P(k, w(b), b, zb), P(k, w(a), a, za)], out)
    // The wall under the roof's edge: up to the first fin it follows the first row of panels, and past the last one it is taupe.
    for (const [a, b, za, zb] of [[EAVE, ROW, 39.3, B(ROW) - 1], [ROW, ROW + 2.9, B(ROW) - 1, B(ROW) + 0.25], [ROW + 2.9, FIN, B(ROW) + (fine ? 0 : 0.25), B(FIN) - 1]]) side(a, b, h, za, zb, K.slate, o)
    side(y7, last, inner, band(y7), band(last), K.slate, o); side(last, RIDGE, h, band(last), 50.4, K.taupe, o); side(RIDGE, BACK, h, 49.9, 48.9, K.taupe, rear)
    // The first stretch, a flat cheek beside the entrance: its front edge leans too. The lower back half is taupe.
    const f = -84.4, r = -75.6, zf = 37.45, zr = 40.3, ff = f + (zf - PLAZA) * LEAN, rf = r + (zr - PLAZA) * LEAN, c = (y: number, z: number, d = 0) => P(k, cheek(y) + d, y, z)
    face(K.slate, [c(ff, DATUM), c(rf, DATUM), c(rf, PLAZA), c(ff, PLAZA)], o); face(K.slate, [c(ff, PLAZA), c(rf, PLAZA), c(r, zr), c(f, zf)], o)
    face(K.slate, [P(k, cheek(rf), rf, DATUM), P(k, h(rf), rf, DATUM), P(k, h(r), r, zr), c(r, zr), c(rf, PLAZA)], rear)
    face(K.slate, [c(f, zf), c(r, zr), P(k, h(r), r, zr), P(k, h(EAVE), EAVE, 38.7)], [0, 0, 1])
    if (fine) {
      face(K.taupe, [c(-79.6, DATUM, 0.08), c(rf, DATUM, 0.08), c(rf, PLAZA, 0.08), c(-79.6, PLAZA, 0.08)], o); face(K.taupe, [c(-79.6, PLAZA, 0.08), c(rf, PLAZA, 0.08), c(r + (zr - 36.6) * LEAN, 36.6, 0.08)], o)
      if (k < 0) for (const y of [-77.6, -76.4]) face(K.slate, [c(y, PLAZA, 0.16), c(y + 1, PLAZA, 0.16), c(y + 1, PLAZA + 2.4, 0.16), c(y, PLAZA + 2.4, 0.16)], o)
      else { face(K.window, [c(-78.6, PLAZA, 0.16), c(-76, PLAZA, 0.16), c(-76, PLAZA + 2.4, 0.16), c(-78.6, PLAZA + 2.4, 0.16)], o) }
    }
    // Seven fins, leaning to the front within the wall's plane. Each folds over on to the roof as a broad arm, tilted like the panels beside it.
    for (let i = 0; i < 7; i++) {
      const y = FIN + PITCH * i, m = y + 2.9, e = y + PITCH, lo = B(y) - 0.95, hi = B(y) + 0.55, d = (hi - PLAZA) * LEAN
      const Q = (x: number, q: number, z: number) => P(k, x, q, z), ring = (q: number, za: number, zb = za): V3[] => [Q(proud(q), q, za), Q(proud(q + 2.9), q + 2.9, zb), Q(h(q + 2.9) - 0.1, q + 2.9, zb), Q(h(q) - 0.1, q, za)]
      side(y, m, h, lo, hi - 0.5, K.slate, o); side(m, e, h, hi - 0.5, B(e) - 0.95, K.slate, o)
      // One tan panel in the slot behind each fin, leaning with them.
      { const g = (q: number, z: number): V3 => Q(h(q) + 0.12, q, z), a = e - 1.35, b = e - 0.05, l = (B(e) - 0.95 - PLAZA) * LEAN, zt = B(y); if (i < 6) { face(K.taupe, [g(a + l, DATUM), g(b + l, DATUM), g(b + l, PLAZA), g(a + l, PLAZA)], o); face(K.taupe, [g(a + l, PLAZA), g(b + l, PLAZA), g(b, zt), g(a, zt)], o) } }
      const R = [ring(y + d, DATUM), ring(y + d, PLAZA), ring(y, lo, hi)]
      for (let j = 0; j < 2; j++) { face(K.slate, [R[j][0], R[j][1], R[j + 1][1], R[j + 1][0]], o); face(K.taupe, [R[j][3], R[j][0], R[j + 1][0], R[j + 1][3]], [-k, -1, 0]); face(K.slate, [R[j][1], R[j][2], R[j + 1][2], R[j + 1][1]], rear) }
      face(K.slate, [Q(h(y) - 7, y, lo), Q(proud(y), y, lo), Q(proud(m), m, hi), Q(h(m) - 7, m, hi)], [0, -0.5, 1]) // the arm's tilted top
      face(K.slate, [Q(h(m) - 7, m, hi), Q(h(m), m, hi), Q(h(m), m, hi - 0.5), Q(h(m) - 7, m, hi - 0.5)], [0, 1, 0]) // its crest
      face(K.slate, [Q(h(m) - 7, m, hi - 0.5), Q(h(m), m, hi - 0.5), Q(h(e), e, B(e) - 0.95), Q(h(e) - 7, e, B(e) - 0.95)], [0, 0, 1]) // the ledge behind
      face(K.slate, [Q(h(y) - 7, y, lo - 0.3), Q(h(m) - 7, m, hi - 1.6), Q(h(m) - 7, m, hi), Q(h(y) - 7, y, lo)], [-k, 1, 0])
      face(K.slate, [Q(h(m) - 7, m, hi - 2), Q(h(e) - 7, e, B(e) - 2.4), Q(h(e) - 7, e, B(e) - 0.95), Q(h(m) - 7, m, hi - 0.5)], [-k, 1, 0])
      face(K.slate, [Q(h(y) - 7, y, lo - 0.4), Q(proud(y), y, lo - 0.4), Q(proud(y), y, lo), Q(h(y) - 7, y, lo)], [0, -1, 0])
    }
  }
  entrance(K); shop(K)
  // The block behind, with its plant.
  const x0 = -92.8, x1 = -35.6, y1 = 27.6, c: Pt[] = [[x0, BACK], [x1, BACK], [x1, y1], [x0, y1]], z = fine ? 43 : 45.2, i = 0.5
  for (const [a, b, o] of [[c[0], c[1], [0, -1, 0]], [c[1], c[2], [1, 0, 0]], [c[2], c[3], [0, 1, 0]], [c[3], c[0], [-1, 0, 0]]] as [Pt, Pt, V3][]) {
    face(K.pale, [M(...a, DATUM), M(...b, DATUM), M(...b, 45.2), M(...a, 45.2)], o)
    if (fine) { const q = (p: Pt, zz: number) => M(Math.min(x1 - i, Math.max(x0 + i, p[0])), Math.min(y1 - i, Math.max(BACK + i, p[1])), zz); face(K.pale, [q(a, z), q(b, z), q(b, 45.2), q(a, 45.2)], [-o[0], -o[1], 0]); face(K.pale, [M(...a, 45.2), M(...b, 45.2), q(b, 45.2), q(a, 45.2)], [0, 0, 1]) }
  }
  face(K.pale, c.map((p) => M(...p, z)), [0, 0, 1]); box(K.pale, [-84.7, 17.5], [1, 0], 1.3, 3, z, 45.8)
  if (fine) { box(K.pale, [-64.8, 14.3], [1, 0], 18.5, 0.5, 44, 44.6, true); for (const x of [-81, -70.5, -57, -47]) box(K.pale, [x, 11], [1, 0], 0.35, 3.3, z, 44) }
}

/** Under the front eave: a thin canopy, its dark soffit, a faceted wall and the gate the queue goes through. */
function entrance(K: Kit) {
  const { fine } = K, P = (x: number, y: number, z: number) => M(CX + x, y, z), F = -84.6, w = 16.2, G = PLAZA
  face(K.pale, [P(-h(EAVE) - 0.2, EAVE + 0.15, 38.65), P(h(EAVE) + 0.2, EAVE + 0.15, 38.65), P(w + 0.25, F, 37.5), P(-w - 0.25, F, 37.5)], [0, 0, 1])
  face(K.slate, [P(-w, F, 37.2), P(w, F, 37.2), P(w, F, 37.5), P(-w, F, 37.5)], [0, -1, 0])
  // Wall facets, left to right: x, y and top of each corner.
  const C: V3[] = [[-15.4, -80, 35.5], [-8, -77, 36.6], [0, -76.6, 37], [8, -77, 36.6], [15.4, -80, 35.5]]
  for (let i = 0; i < 4; i++) {
    const [a, b] = [C[i], C[i + 1]]
    face(K.slate, [P(a[0], a[1], DATUM), P(b[0], b[1], DATUM), P(b[0], b[1], b[2]), P(a[0], a[1], a[2])], [0, -1, 0])
    const u = [a, b].map((c) => P((c[0] / 15.4) * w, F, 37.2)); face(K.slate, [u[0], u[1], P(b[0], b[1], b[2]), P(a[0], a[1], a[2])], [0, 0, -1])
  }
  for (const k of [-1, 1]) {
    const q = (y: number, z: number) => P(k * cheek(y), y, z), e = C[k < 0 ? 0 : 4], foot = -84.4 + 6.05 * LEAN
    face(K.slate, [q(foot, DATUM), P(e[0], e[1], DATUM), P(...e), P(k * w, F, 37.2), q(-84.4, 37.45), q(foot, G)], [-k, -0.3, 0])
    // Doors either side of the gate, in the slanting facets.
    if (fine) { const t = (x: number): number => -77 - ((x - 8) / 7.4) * 3 - 0.06; face(K.window, [P(k * 9.4, t(9.4), G), P(k * 12.4, t(12.4), G), P(k * 12.4, t(12.4), G + 2.5), P(k * 9.4, t(9.4), G + 2.5)], [0, -1, 0]) }
    if (fine) for (const [x, y] of [[4, -82.4], [9, -82.8], [13, -83.2]]) face(K.light, [P(k * x - 0.14, y - 0.14, 36.9), P(k * x + 0.14, y - 0.14, 36.9), P(k * x + 0.14, y + 0.14, 36.9), P(k * x - 0.14, y + 0.14, 36.9)], [0, 0, -1])
  }
  // The gate: a deep slab on two leaning side walls, lined in pale grey.
  const y0 = -87.1, y1 = -77.2, H = 5.15, z0 = G + 2.75, z1 = G + 3.65
  for (const k of [-1, 1]) {
    const o = (z: number) => H + 0.35 - ((z - G) / 3.65) * 0.35, i = (z: number) => o(z) - 0.75, lean = (z: number) => ((z - G) / 3.65) * -0.8
    const q = (x: number, y: number, z: number) => P(k * x, y + lean(Math.max(G, z)), z), t = y0 + 0.8
    for (const [a, b] of [[DATUM, G], [G, z1]] as [number, number][]) face(K.slate, [q(o(G > a ? G : a), t, a), q(o(G > a ? G : a), y1, a), q(o(b), y1, b), q(o(b), t, b)], [k, 0, 0])
    for (const [a, b] of [[DATUM, G], [G, z0]] as [number, number][]) { const s = (z: number) => Math.max(G, z); for (const [part, u, v] of [[K.pale, t, t + 1.3], [K.slate, t + 1.3, y1]] as [Part, number, number][]) face(part, [q(i(s(a)), u, a), q(i(s(a)), v, a), q(i(b), v, b), q(i(b), u, b)], [-k, 0, 0]); face(K.pale, [q(i(s(a)), t, a), q(i(s(a)) + 0.45, t, a), q(i(b) + 0.45, t, b), q(i(b), t, b)], [0, -1, 0]); face(K.slate, [q(i(s(a)) + 0.45, t, a), q(o(s(a)), t, a), q(o(b), t, b), q(i(b) + 0.45, t, b)], [0, -1, 0]) }
    // An indigo light line down each leg, and a hexagonal screen over each lane.
    if (fine) {
      face(K.indigo, [q(i(G + 0.6) + 0.15, t - 0.04, G + 0.6), q(i(G + 0.6) + 0.3, t - 0.04, G + 0.6), q(i(G + 2.4) + 0.3, t - 0.04, G + 2.4), q(i(G + 2.4) + 0.15, t - 0.04, G + 2.4)], [0, -1, 0])
      const hex = (d: number, y: number) => ([[0.55, 0.42], [0.95, 0.84], [4.0, 0.84], [4.4, 0.42], [4.0, 0], [0.95, 0]] as Pt[]).map(([x, z]) => P(k * (2.475 + (x - 2.475) * (1 - d)), y, z0 - 0.62 + 0.42 + (z - 0.42) * (1 - d * 2.2)))
      const a = hex(0, y0 - 0.1), b = hex(0, y0 + 0.4); face(K.pale, a, [0, -1, 0]); face(K.indigo, hex(0.13, y0 - 0.14), [0, -1, 0]); a.forEach((p, j) => { const n = (j + 1) % 6, m: V3 = [p[0] + a[n][0] - 2 * (CX + k * 2.475), 0, p[2] + a[n][2] - 2 * (z0 - 0.2 - DATUM)]; face(K.pale, [p, a[n], b[n], b[j]], m) }); face(K.slate, b, [0, 1, 0])
    }
  }
  const s = [P(-H, y0, z0), P(H, y0, z0), P(H, y1, z0), P(-H, y1, z0)], t = [P(-H, y0, z1 - 0.25), P(H, y0, z1 - 0.25), P(H, y1, z1), P(-H, y1, z1)]
  K.slate.loft([s, t]); K.slate.cap(t, true); K.slate.cap(s, false)
  if (fine) for (let j = -4; j <= 4; j++) box(K.slate, [CX + j * 0.42, y0 + 1], [0, 1], 0.95, 0.07, z1 - 0.3, z1 - 0.08)
}

/** Capital letters of the pavilion's own face, wide and square-shouldered, by centre-line: cap height 1. */
const ABC: Record<string, { w: number; d: (p: Pen) => unknown }> = {
  A: { w: 1.02, d: (p) => p.moveTo([0, 0]).lineTo([0.32, 1]).lineTo([0.6, 1]).lineTo([0.86, 0]).moveTo([0.16, 0.3]).lineTo([0.78, 0.3]) },
  D: { w: 1, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.62, 1]).lineTo([0.82, 0.8]).lineTo([0.82, 0.2]).lineTo([0.62, 0]).lineTo([0, 0]) },
  E: { w: 0.9, d: (p) => p.moveTo([0.72, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.72, 0]).moveTo([0, 0.5]).lineTo([0.64, 0.5]) },
  F: { w: 0.86, d: (p) => p.moveTo([0.7, 1]).lineTo([0, 1]).lineTo([0, 0]).moveTo([0, 0.48]).lineTo([0.6, 0.48]) },
  N: { w: 1.04, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.86, 0]).lineTo([0.86, 1]) },
  O: { w: 1.04, d: (p) => p.moveTo([0.2, 0]).lineTo([0, 0.2]).lineTo([0, 0.8]).lineTo([0.2, 1]).lineTo([0.66, 1]).lineTo([0.86, 0.8]).lineTo([0.86, 0.2]).lineTo([0.66, 0]).lineTo([0.2, 0]) },
  R: { w: 1, d: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.64, 1]).lineTo([0.8, 0.84]).lineTo([0.8, 0.54]).lineTo([0.64, 0.38]).lineTo([0, 0.38]).moveTo([0.46, 0.38]).lineTo([0.84, 0]) },
  S: { w: 0.98, d: (p) => p.moveTo([0.78, 1]).lineTo([0.18, 1]).lineTo([0, 0.84]).lineTo([0, 0.66]).lineTo([0.18, 0.52]).lineTo([0.62, 0.52]).lineTo([0.8, 0.36]).lineTo([0.8, 0.16]).lineTo([0.62, 0]).lineTo([0, 0]) },
  T: { w: 0.96, d: (p) => p.moveTo([0, 1]).lineTo([0.84, 1]).moveTo([0.42, 1]).lineTo([0.42, 0]) },
  U: { w: 1.02, d: (p) => p.moveTo([0, 1]).lineTo([0, 0.2]).lineTo([0.2, 0]).lineTo([0.64, 0]).lineTo([0.84, 0.2]).lineTo([0.84, 1]) },
  X: { w: 1.06, d: (p) => p.moveTo([0.1, 1]).lineTo([0.88, 0]).moveTo([0.88, 1]).lineTo([-0.06, -0.2]) },
  ' ': { w: 0.5, d: () => {} },
}
/** Treasures of Xandar, the shop beside the ride's way out: a long flat canopy along the east side, with the name in lights on its edge. */
function shop(K: Kit) {
  const { fine } = K, u: Pt = [Math.SQRT1_2, Math.SQRT1_2], q = (y: number, d: number, z: number) => M(CX + cheek(y) + d, y, z), z0 = 34.4, z1 = 34.9, a = -82, b = -66
  const ring = (z: number) => [q(a, 0, z), q(a, 3.4, z), q(b, 3.4, z), q(b, -0.3, z)]
  K.slate.loft([ring(z0), ring(z1)]); K.slate.cap(ring(z1), true); K.slate.cap(ring(z0), false)
  // The sign box on the edge, its pale and indigo cap, and the letters.
  const c: Pt = [CX + cheek(-78) + 3.4, -78], at = (s: number): Pt => [c[0] + u[0] * s, c[1] + u[1] * s]
  box(K.slate, at(0.2), u, 3.2, 0.14, 34.35, 35.12, true); box(K.pale, at(-1.6), u, 1.2, 0.2, 35.12, 35.3); box(K.indigo, at(0.35), u, 0.7, 0.2, 35.12, 35.3)
  const H = 0.4, text = 'TREASURES OF XANDAR', wide = [...text].reduce((s, l) => s + ABC[l].w, 0) - 0.16, k = 5.7 / wide, pen = new Pen()
  let x = 0; for (const l of text) { const p = new Pen(); ABC[l].d(p); pen.add(p, x); x += ABC[l].w }
  strokes(K.light, pen.paths, { width: 0.17, depth: 0.06, flat: !fine, place: (s, v, w) => { const [px, py] = at(0.2 - 2.85 + s * k); return M(px + u[1] * (0.14 + w), py - u[0] * (0.14 + w), 34.55 + v * H) } })
  // The hanging box sign over the door says the name again, too small to draw.
  box(K.slate, [CX + cheek(-79.6) + 1.6, -79.6], u, 1.1, 0.12, 33.5, 34.3, true)
}

// --------------------------------------------------------- Starblaster ----
// The Nova Corps ship, nose to the plaza, on a pylon that leans out over it.
const X = -80.3, HUB: V3 = [X, -102, 37.9]
function starblaster(K: Kit) {
  const { fine } = K, P = (x: number, y: number, z: number) => M(X + x, y, z), G = PLAZA
  // Pylon: z, front and back in y, half width.
  const S: [number, number, number, number][] = [[DATUM, -104.7, -100.9, 1.05], [G, -104.7, -100.9, 1.05], [32.3, -104, -101.2, 0.98], [33.6, -103.9, -101.4, 0.95], [36.6, -105.3, -102.6, 0.95]]
  const ring = ([z, a, b, w]: [number, number, number, number], d = 0) => [P(-w - d, a - d, z), P(w + d, a - d, z), P(w + d, b + d, z), P(-w - d, b + d, z)]
  K.slate.loft(S.map((s) => ring(s))); const c = [ring([36.6, -105.3, -102.6, 0.95], 0.15), ring([37, -105.5, -102.6, 0.95], 0.15)]; K.slate.loft(c); K.slate.cap(c[1], true); K.slate.cap(c[0], false)
  box(K.slate, [X, -100.4], [1, 0], 1.3, 0.6, DATUM, G + 1)
  // The brushed steel strip down its front, edged in gold.
  for (let i = 1; i + 1 < S.length; i++) {
    const [za, ya] = S[i], [zb, yb] = S[i + 1], w = [0.42, 0.42, 0.36, 0.34, 0.3], v = 0.05
    face(K.steel, [P(-w[i], ya - v, za), P(w[i], ya - v, za), P(w[i + 1], yb - v, zb), P(-w[i + 1], yb - v, zb)], [0, -1, 0.2])
    if (fine) for (const k of [-1, 1]) face(K.gold, [P(k * w[i], ya - v, za), P(k * (w[i] + 0.1), ya - v, za), P(k * (w[i + 1] + 0.1), yb - v, zb), P(k * w[i + 1], yb - v, zb)], [0, -1, 0.2])
  }
  // Body, nose to tail: y, half widths low, middle and high, then the heights of those.
  const H: number[][] = [[-107.2, 0.45, 0.72, 0.5, 37.1, 37.3, 37.5], [-106.4, 0.55, 0.98, 0.6, 37, 37.55, 38.3], [-104.7, 0.8, 1.35, 0.68, 37, 37.8, 39.45], [-103.4, 1, 1.3, 0.62, 37.1, 38, 39.6], [-102.2, 0.6, 0.8, 0.4, 37.3, 38, 39]]
  const hull = H.map(([y, a, b, d, p, q, r]) => [P(-a, y, p), P(a, y, p), P(b, y, q), P(d, y, r), P(-d, y, r), P(-b, y, q)])
  const mid: V3 = [X, -104.7, 38.1 - DATUM], outward = (p: V3[]): V3 => [p.reduce((s, q) => s + q[0], 0) / p.length - mid[0], (p.reduce((s, q) => s + q[1], 0) / p.length - mid[1]) * 0.3, p.reduce((s, q) => s + q[2], 0) / p.length - mid[2]]
  for (let i = 0; i + 1 < hull.length; i++) for (let j = 0; j < 6; j++) { const p = [hull[i][j], hull[i][(j + 1) % 6], hull[i + 1][(j + 1) % 6], hull[i + 1][j]]; face(j === 0 && i === 0 ? K.slate : K.gold, p, outward(p)) }
  face(K.slate, hull[0], [0, -1, 0]); face(K.slate, hull[4], [0, 1, 0])
  // Dark panes: one down the brow, one along each flank.
  const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], lift = (p: V3, d: V3): V3 => [p[0] + d[0] * 0.06, p[1] + d[1] * 0.06, p[2] + d[2] * 0.06]
  for (const [i, a, b, t0, t1] of [[0, 0.3, 0.3, 0.25, 1], [1, 0.3, 0.36, 0, 0.9]]) { const q = (t: number, w: number) => lift(mix(mix(hull[i][4], hull[i][3], w), mix(hull[i + 1][4], hull[i + 1][3], w), t), [0, -0.6, 0.8]); face(K.slate, [q(t0, a), q(t0, 1 - a), q(t1, 1 - b), q(t1, b)], [0, -1, 1]) }
  for (const k of [-1, 1]) { const lo = k > 0 ? 2 : 5, hi = k > 0 ? 3 : 4, q = (i: number, t: number, w: number) => lift(mix(mix(hull[i][lo], hull[i][hi], w), mix(hull[i + 1][lo], hull[i + 1][hi], w), t), [k * 0.8, 0, 0.5]); face(K.slate, [q(1, 0.1, 0.55), q(1, 1, 0.35), q(1, 1, 0.85), q(1, 0.4, 0.85)], [k, 0, 0.5]); face(K.slate, [q(2, 0, 0.35), q(2, 0.8, 0.45), q(2, 0.7, 0.8), q(2, 0, 0.85)], [k, 0, 0.5]) }
  // The hub the blades turn on, open at the back.
  { const n = fine ? 10 : 6, R = (y: number, r: number) => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return P(Math.cos(a) * r, y, HUB[2] + Math.sin(a) * r) }), a = R(-102.6, 0.95), b = R(-101.2, 0.7); for (let i = 0; i < n; i++) { const p = [a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]]; face(K.slate, p, [p[0][0] + p[1][0] - 2 * X, 0, p[0][2] + p[1][2] - 2 * (HUB[2] - DATUM)]) } face(K.slate, b, [0, 1, 0]) }
  // Seven blades: angle from east, reach, half thickness, chord, lit edge. Each is a folded plate, its crease to the front, swept back to the tip.
  for (const [deg, R, w, chord, lit] of [[90, 9.05, 0.46, 1.75, 1], [44, 5.2, 0.5, 1.3, 0], [136, 5.2, 0.5, 1.3, 0], [-2, 8.65, 0.56, 1.7, 1], [182, 8.65, 0.56, 1.7, 1], [-47, 5.45, 0.5, 1.3, 1], [227, 5.45, 0.5, 1.3, 1]]) {
    const a = (deg * Math.PI) / 180, d = [Math.cos(a), Math.sin(a)], n = [-d[1], d[0]], y = (r: number) => HUB[1] + (1.7 * r) / R
    const at = (r: number, off: number, back: number) => P(d[0] * r + n[0] * off, y(r) + back, HUB[2] + d[1] * r + n[1] * off)
    const size = (r: number) => { const t = r / R; return t < 0.3 ? 0.7 + t : t < 0.55 ? 1 - (t - 0.3) * 0.4 : 0.9 * (1 - (t - 0.55) / 0.45) }
    const fr = (r: number, o = 0) => at(r, 0, (-chord / 2) * size(r) - o), bk = (r: number, s: number, o = 0) => at(r, s * (w * size(r) + o), (chord / 2) * size(r) - o)
    const cuts = [0.12 * R, 0.3 * R, 0.55 * R, R]
    for (const s of [-1, 1]) {
      const out: V3 = [n[0] * s, -0.35, n[1] * s]
      for (let i = 0; i < 3; i++) face(K.slate, [fr(cuts[i]), bk(cuts[i], s), bk(cuts[i + 1], s), fr(cuts[i + 1])], out)
      const g = (r: number, t: number) => { const p = fr(r, 0.05), q = bk(r, s, 0.05); return mix(p, q, t) }
      face(K.gold, [g(0.46 * R, 1), g(0.55 * R, 0.55), g(0.8 * R, 0.1), at(R, 0, -0.05), g(0.55 * R, 1)], out)
      if (R < 6) face(K.gold, [g(0.2 * R, 1), g(0.26 * R, 0.5), g(0.46 * R, 0.8), g(0.44 * R, 1)], out)
    }
    for (let i = 0; i < 3; i++) face(K.slate, [bk(cuts[i], -1), bk(cuts[i], 1), bk(cuts[i + 1], 1), bk(cuts[i + 1], -1)], [0, 1, 0])
    if (lit) { const v = fine ? 0.05 : 0.09, e = (r: number, k: number) => { const p = fr(r, 0.1); return [p[0] + n[0] * v * k, p[1], p[2] + n[1] * v * k] as V3 }; [1.35, cuts[1], cuts[2], 0.97 * R].forEach((q, i, all) => { if (i) face(K.light, [e(all[i - 1], -1), e(all[i - 1], 1), e(q, 1), e(q, -1)], [0, -1, 0]) }) }
  }
}

// --------------------------------------------------------------- build ----
export function build(fine: boolean) {
  const K = kit(fine)
  show(K); link(K); pavilion(K); starblaster(K)
  return (Object.keys(COLOUR) as Key[]).filter((c) => (fine || !LOW[c]) && K[c].triangles).map((c) => ({ part: K[c], material: COLOUR[c] }))
}
if (import.meta.main) {
  const only = process.argv[2]
  for (const fine of [false, true]) {
    if (only && (only === 'detail') !== fine) continue
    const parts = build(fine), glb = writeGlb('Guardians of the Galaxy: Cosmic Rewind', parts, { height: 48.3, source: 'generators/wdw-epcot-cosmic-rewind.ts' })
    const file = `../models/wdw-epcot-cosmic-rewind${fine ? '.detail' : ''}.glb`
    await Bun.write(new URL(file, import.meta.url), glb)
    console.log(file, parts.reduce((s, q) => s + q.part.triangles, 0), 'triangles', (glb.length / 1024).toFixed(0), 'KB', parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', '))
  }
}
