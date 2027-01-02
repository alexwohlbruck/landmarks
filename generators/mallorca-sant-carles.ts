/**
 * Castell de Sant Carles, Palma: the sea fort at the mouth of Porto Pi, begun 1610-1612, enlarged in the 1660s;
 * now the military museum. A low star of leaning scarps with a string course: west and north bastions with
 * embrasured parapets, an east bastion with an earth-backed breastwork, a lower south bastion with later concrete
 * casemates, a gun battery on the sea side, and the older square keep with four corner turrets, which stands in the
 * north side of an open three-sided court. Two pantiled ranges and one flat-roofed one face the court; a ramp between
 * curved walls climbs to the ramparts.
 *
 * Shapes and stone colours come from mallorca-bellver.ts: merge that first.
 * Frame: x east, y north, bearing 0.
 *
 * SOURCES
 * - OSM relation/2885399 (museum building, outline and court) and way/295500564 (castle grounds), ODbL. The OSM outline
 *   leaves out most of the south bastion and draws the gun platforms as its edge.
 * - PNOA aerial (CC BY 4.0 scne.es): plan of bastions, parapets, embrasures, ranges, ramp, battery, and the lengths of
 *   shadows. https://www.ign.es/wms-inspire/pnoa-ma
 * - SITIBSA topographic map 1:5000, 2010 flight (CC BY 4.0 SITIBSA): ground heights only, it has no wall heights.
 *   https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   "Castell de Sant Carles - Exterior.jpg", "Castell de Sant Carles - Interior.jpg": Macesito, CC BY-SA 4.0
 *   "Fuerte de San Carlos (Palma de Mallorca) -- 02.jpg", 08, 09, 10, 12, 13, 14, 15: Fernando Domínguez Cerejido
 *   (Fedoce1), CC BY-SA 4.0
 *   "Fortalesa de Sant Carles.jpg", from the sea: Vicenç Salvador Torres Guerola, CC BY-SA 3.0
 *   "RI-51-0005350.JPG", CC BY-SA 4.0, "Castell de Sant Carles - RI-51-0005350 (7).JPG", CC BY-SA 3.0 es: Beaudroit
 *   "+2021 In Palma de Mallorca. 02.jpg", floodlit at night: Holger Uwe Schmitt, CC BY-SA 4.0
 *
 * NUMBERS (metres above sea level)
 * - Measured (survey): forecourt 23.3, moat 18.7, ground by the sea 17.4-18.9.
 * - Measured from the aerial: the whole plan, to about 0.5 m.
 * - Measured from photos and shadows, 1 m at best: camera of the exterior and of the sea photo solved against the plan, and
 *   shadow lengths (0.61 of the height). They agree on keep 34.4, west parapet 30.8, sea front 28-30, string course 26.4 there,
 *   south bastion 26.5-27.2, casemates 30.7.
 * - Estimated: rampart walk 28.5 and eaves 28.2 (from the court's height and the openings), roof pitch, thickness of
 *   parapets, lean of the scarps, size of openings. Order of doors and windows follows the photos of the court;
 *   the south-east side is a regular row, its west end is seen in one oblique photo.
 * - Invented: the shape of the outer gate in the west curtain (no photo shows it; the passage inside does).
 * - Left out: field guns, lamps, the flag, planting, the counterscarp walls and forecourt walls (separate structures),
 *   paving of the court. No sentry box shows in any photo or in the aerial, so there is none.
 *
 * GROUND: the map's terrain is about 2.4 m lower than the survey round the fort, so the model is sunk by as much (BASE).
 * The doors open on a low pavement, as they do in fact.
 *
 * DOUBTS: walls on the sea side look 1-2 m taller than they are because the map's ground falls away faster there.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE } from './palette'
import { DECK, OAK, STONE, TILE, TRIM, V, area, lathe, offset, panel, prism, quad, save, setBase, sheet, type Bag, type Open, type P2 } from './mallorca-bellver'

// x east, y north of the anchor; heights in metres above sea level until `V` takes the base off.
const BASE = 14.2 // the lowest ground under the walls, as the map draws it (2.4 m lower than surveyed)
const Z_COURT = 23.25, Z_DECK = 28.5 // courtyard, rampart walk
const Z_EAVE = 28.2, Z_RIDGE = 30
const Z_KEEP = 34.4, Z_KEEP_CORDON = 32.9

/** The body of the fort: scarps outside, its north side hidden in the keep. Counter-clockwise. */
const FORT: P2[] = [
  [-41.4, 15], [-29, -5.6], [-23, -4], [-9.5, -34.9], [-6, -41], [6.7, -46], [12.3, -42.6], [14.2, -41.4], [16.6, -43.5], [31.8, -32.2], [32.6, -28.6], [41.3, -23.2], [49.6, -18.6],
  [52.7, -16.1], [57.9, -13.5], [63.9, -12.6], [68.2, -10.4], [58.3, -2], [51.8, -7.4], [25.6, 23.1], [30.8, 28.8], [22, 48.3], [9.3, 28.6], [-12, 14.6],
]
const COURT: P2[] = [[9.2, 20.9], [9.6, 20.5], [34.8, -9.3], [6.5, -26.1], [4.9, -31.3], [-9.7, 6.9], [-9.6, 9.4], [-6, 11], [6, 14]]
const KEEP: P2[] = [
  [-15.2, 9.2], [-9.7, 9.2], [-9.4, 10.2], [4.1, 7.2], [3.5, 4.2], [8.7, 2.6], [9.2, 7.8], [7.3, 8.3], [9.9, 23.6], [13.4, 23.2], [15.6, 27.9], [9.6, 29], [9.2, 26.8],
  [-4.4, 29.6], [-4, 32], [-11.4, 33.6], [-13, 26], [-10.2, 25.2], [-12.4, 14.1], [-14.7, 14.3],
]
const EAST: P2[] = [[49.6, -18.6], [52.2, -24.8], [73, -14.5], [68.2, -10.4], [63.9, -12.6], [57.9, -13.5], [52.7, -16.1]]
const SHARED: P2 = [68.2, -10.4], TIP: P2[] = [[73, -14.5], [58.3, -2]]
const SOUTH: P2[] = [[-9.5, -34.9], [-22.3, -40.9], [-18.5, -54.9], [-11.3, -54.2], [-7.3, -72.2], [11.3, -52.9], [6.7, -46], [-6, -41]]
const VAULT: P2[] = [[-11.3, -46.5], [-6.7, -56.5], [6.2, -47.2], [0.2, -42.3]] // the concrete casemates on the south bastion

const mix = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const same = (a: P2, b: P2) => a[0] === b[0] && a[1] === b[1]
const len = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** Left normal of a to b: the inside of a counter-clockwise ring. */
const left = (a: P2, b: P2): P2 => { const l = len(a, b); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
const add = (a: P2, n: P2, d: number): P2 => [a[0] + n[0] * d, a[1] + n[1] * d]

/** Leaning walls below a ring; `skip` names sides that are inside the building. */
function scarp(p: Part, ring: P2[], z1: number, lean: number, skip: number[] = []) {
  // where two rings share a corner on one straight wall, the foot follows that wall and not the corner
  const m = left(TIP[0], TIP[1]), foot = offset(ring, -lean).map((q, i) => (same(ring[i], SHARED) ? add(SHARED, m, -lean) : q))
  ring.forEach((a, i) => {
    if (skip.includes(i)) return
    const j = (i + 1) % ring.length, b = ring[j], n = left(a, b)
    quad(p, V(...foot[i], BASE), V(...foot[j], BASE), V(...b, z1), V(...a, z1), [-n[0], -n[1], 0.1])
  })
}
/** The string course round the wall head: half round in detail, one ridge from afar. `sides` are the sides that carry it. */
function cordon(B: Bag, ring: P2[], z: number, sides: number[], r = 0.24) {
  const prof: P2[] = B.D ? [[-0.05, -r], [r * 0.75, -r * 0.7], [r, 0], [r * 0.75, r * 0.7], [-0.05, r]] : [[-0.05, -r], [r, 0], [-0.05, r]]
  const rings = prof.map(([d]) => offset(ring, -d)), has = (i: number) => sides.includes((i + ring.length) % ring.length)
  for (const i of sides) {
    const j = (i + 1) % ring.length, n = left(ring[i], ring[j])
    for (let k = 0; k < prof.length - 1; k++) {
      const t = [prof[k + 1][1] - prof[k][1], -(prof[k + 1][0] - prof[k][0])]
      quad(B.trim, V(...rings[k][i], z + prof[k][1]), V(...rings[k][j], z + prof[k][1]), V(...rings[k + 1][j], z + prof[k + 1][1]), V(...rings[k + 1][i], z + prof[k + 1][1]), [-n[0] * t[0], -n[1] * t[0], t[1]])
    }
    for (const [e, s] of [[i, -1], [j, 1]] as const) if (!has(s < 0 ? i - 1 : j)) {
      const u: V3 = [((ring[j][0] - ring[i][0]) * s), ((ring[j][1] - ring[i][1]) * s), 0], pts = prof.map((q, k) => V(...rings[k][e], z + q[1]))
      for (let k = 1; k < pts.length - 1; k++) quad(B.trim, pts[0], pts[k], pts[k + 1], pts[k + 1], u)
    }
  }
}
/** A parapet inside the line a-b (the fort to its left), cut by embrasures at `cuts` (metres from a), wider outside than in. */
function parapet(B: Bag, a: P2, b: P2, t: number, z0: number, z1: number, cuts: number[] = [], sill = z0 + 0.7, ends: [number, number] = [0, 0]) {
  const L = len(a, b), n = left(a, b), at = (s: number, d: number): P2 => add(mix(a, b, s / L), n, d)
  // ends: how far the inner edge is pulled in, so that two parapets meet in a mitre
  const inA = ends[0], inB = L - ends[1]
  if (!cuts.length) { prism(B.stone, [at(0, 0), at(L, 0), at(inB, t), at(inA, t)], z0 - 0.1, z1); return }
  prism(B.stone, [at(0, 0), at(L, 0), at(inB, t), at(inA, t)], z0 - 0.1, sill)
  const s = [0, ...cuts, L]
  for (let i = 0; i < s.length - 1; i++) {
    const o0 = i ? s[i] + 0.95 : 0, i0 = i ? s[i] + 0.4 : inA, o1 = i < s.length - 2 ? s[i + 1] - 0.95 : L, i1 = i < s.length - 2 ? s[i + 1] - 0.4 : inB
    const q = [at(o0, 0), at(o1, 0), at(i1, t), at(i0, t)]
    prism(B.stone, q, sill, (p) => (same(p, q[0]) || same(p, q[1]) ? z1 - 0.35 : z1)) // tops fall outwards
  }
}
const mitre = (p: P2, a: P2, b: P2, t: number) => { // pull-in of a parapet of thickness t at the corner a between p-a and a-b
  const u: P2 = [(p[0] - a[0]) / len(p, a), (p[1] - a[1]) / len(p, a)], v: P2 = [(b[0] - a[0]) / len(a, b), (b[1] - a[1]) / len(a, b)]
  const c = u[0] * v[0] + u[1] * v[1], turn = v[0] * u[1] - v[1] * u[0]
  return (t * (1 + c)) / turn
}

function walls(B: Bag) {
  const F = FORT, k = F.length
  scarp(B.stone, F, Z_DECK, 1.1, [12, 13, 14, 15, 22])
  scarp(B.stone, EAST, Z_DECK, 1.1, [3, 4, 5, 6])
  scarp(B.stone, SOUTH, 26.5, 0.9, [6, 7])
  sheet(B.deck, F, [COURT], (x, y) => V(x, y, Z_DECK), [0, 0, 1])
  // the earth-backed breastwork of the east bastion slopes up from its outer edge
  prism(B.stone, EAST, Z_DECK - 0.5, (q) => (same(q, EAST[1]) || same(q, EAST[2]) ? Z_DECK : 30.1), { skip: (a) => EAST.indexOf(a) < 3 })
  for (const i of [0, 1, 2]) { // its sides above the scarp
    const a = EAST[i], b = EAST[i + 1], n = left(a, b), h = (j: number) => (j === 1 || j === 2 ? Z_DECK : 30.1)
    if (i !== 1) quad(B.stone, V(...a, Z_DECK), V(...b, Z_DECK), V(...b, h(i + 1)), V(...a, h(i)), [-n[0], -n[1], 0])
  }
  sheet(B.deck, SOUTH, [], (x, y) => V(x, y, 26.5), [0, 0, 1])
  cordon(B, F, 28.75, [k - 1, 0, 1], 0.24)
  cordon(B, F, 28.25, [2], 0.24)
  cordon(B, F, 28.55, [20, 21], 0.24)
  cordon(B, F, 26.4, [10, 11, 16, 17, 18], 0.22)
  cordon(B, EAST, 26.4, [0, 1, 2], 0.22)
  cordon(B, SOUTH, 26.5, [0, 1, 2, 3, 4, 5], 0.2)

  // west bastion: thick parapets with embrasures to the moat and the forecourt
  const W0 = F[k - 1], W1 = F[0], W2 = F[1], W3 = F[2], m0 = mitre(W0, W1, W2, 2.3), m1 = mitre(W1, W2, W3, 1.2)
  parapet(B, W0, W1, 2.3, Z_DECK, 30.8, [10.9, 17.1, 23.4].map((s) => len(W0, W1) - s).reverse(), 29.2, [2.2, m0])
  parapet(B, W1, W2, 2.3, Z_DECK, 30.8, [8.6, 13.6, 18.6], 29.2, [m0, 2.2])
  parapet(B, W2, W3, 1.2, Z_DECK, 30.2, [], 0, [m1 * 0, 0])
  // north bastion
  const N0 = F[20], N1 = F[21], N2 = F[22], n0 = mitre(N0, N1, N2, 2.1)
  parapet(B, N0, N1, 2.1, Z_DECK, 30.4, [4.6, 9.4, 13.9], 29.1, [2.1, n0])
  parapet(B, N1, N2, 2.1, Z_DECK, 31, [7.9, 11.6, 15.2, 18.8], 29.1, [n0, 0])
  parapet(B, F[19], N0, 1.4, Z_DECK, 30.2)
  // rampart over the harbour, the flank and shoulder of the east bastion
  parapet(B, F[18], F[19], 0.8, Z_DECK, 29.5)
  parapet(B, F[17], F[18], 1, Z_DECK, 29.6)
  parapet(B, F[16], F[17], 1, Z_DECK, 29.6)
  // towards the sea: platform for the guns, two magazines, a wall at the east end
  parapet(B, F[11], F[12], 1.1, Z_DECK, 29.8)
  const BATTERY: P2[] = [[7.4, -45.5], [12.3, -42.6], [14.2, -41.4], [16.6, -43.5], [31.8, -32.2], [32.6, -28.6], [30.1, -24.4], [10.6, -36.3], [12, -39]]
  const c1: P2 = [17.3, -38.7], c2: P2 = [27.7, -30.9], n = B.D ? 28 : 12
  const circle = (c: P2, r: number): P2[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i * 2 * Math.PI) / n), c[1] + r * Math.sin((i * 2 * Math.PI) / n)])
  prism(B.stone, BATTERY, Z_DECK - 0.1, 29.4, { top: false })
  sheet(B.deck, BATTERY, B.D ? [circle(c1, 3.2), circle(c2, 2.9)] : [circle(c2, 2.9)], (x, y) => V(x, y, 29.4), [0, 0, 1])
  const p2 = circle(c2, 2.9) // a sunk platform and a raised one
  p2.forEach((a, i) => { const b = p2[(i + 1) % n], q = left(a, b); quad(B.stone, V(...a, 28.6), V(...b, 28.6), V(...b, 29.4), V(...a, 29.4), [q[0], q[1], 0]) })
  sheet(B.deck, p2, [], (x, y) => V(x, y, 28.6), [0, 0, 1])
  if (B.D) { prism(B.stone, circle(c1, 3.2), 29.4, 29.8, { top: false }); sheet(B.deck, circle(c1, 3.2), [], (x, y) => V(x, y, 29.8), [0, 0, 1]) }
  const block = (r: P2[], z: number) => prism(B.stone, r, Z_DECK - 0.1, z)
  block([[36.6, -26], [41.2, -23.1], [38.9, -19.3], [34.3, -22.1]], 30.9)
  block([[32.7, -28.4], [36.6, -26], [35.1, -23.5], [31.2, -25.9]], 30.4)
  block([[6.8, -45.8], [11, -43.2], [8.6, -39.6], [4.4, -42.2]], 30.6)
  // gun ring of the east bastion
  const c3: P2 = [61, -9.4]
  prism(B.stone, circle(c3, 2.7), Z_DECK - 0.1, 29, { top: false }); sheet(B.deck, circle(c3, 2.7), [], (x, y) => V(x, y, 29), [0, 0, 1])
  // south bastion: breast wall round the lower battery, and the vaulted concrete casemates above it
  for (const [i, t, z] of [[0, 0.7, 27.7], [1, 0.8, 27.2], [2, 0.8, 27.2], [3, 0.9, 27.2], [4, 0.9, 27.2], [5, 0.9, 27.2]] as const) parapet(B, SOUTH[i], SOUTH[i + 1], t, 26.5, z)
  prism(B.stone, VAULT, 26.4, 29.4, { top: false })
  const v1 = offset(VAULT, 0.5), v2 = offset(VAULT, 1.5), ring = (r0: P2[], z0: number, r1: P2[], z1: number) => r0.forEach((a, i) => { const j = (i + 1) % 4, q = left(a, r0[j]); quad(B.stone, V(...a, z0), V(...r0[j], z0), V(...r1[j], z1), V(...r1[i], z1), [-q[0], -q[1], 1]) })
  ring(VAULT, 29.4, v1, 30.3); ring(v1, 30.3, v2, 30.75); sheet(B.stone, v2, [], (x, y) => V(x, y, 30.75), [0, 0, 1])
  // the low room outside the flank of the north bastion
  prism(B.stone, [[25.9, 23.2], [28.6, 20.2], [34, 26.2], [30.9, 29]], BASE, 25.6)
}

/** Court fronts: the two ranges with pantile roofs, and the casemates under the south-east rampart. */
function ranges(B: Bag) {
  const D = B.D, W0: P2 = [-9.7, 6.9], W1: P2 = [4.9, -31.3], E0: P2 = [9.6, 20.5], E1: P2 = [34.8, -9.3], S1: P2 = [6.5, -26.1]
  const up = (s: number): Open => ({ kind: 'square', s, z: 26.7, w: 0.95, h: 0.75 })
  const win = (s: number): Open => ({ kind: 'square', s, z: 24, w: 0.95, h: 1.55 })
  const door = (s: number, w = 1.15): Open => ({ kind: 'door', s, z: Z_COURT + 0.15, w, h: 2.25 })
  const front = (a: P2, b: P2, z1: number, opens: Open[]) => { // openings measured from a, to the right as seen from the court
    const L = len(a, b); panel(B, a, b, BASE, z1, opens.map((o) => ({ ...o, s: o.s! - L / 2 })))
  }
  // west range, seen from the court: right end at the keep. Two arches near the south end, one the way in.
  const Lw = len(W0, W1), w = (o: Open): Open => ({ ...o, s: Lw - o.s! })
  front(W1, W0, Z_EAVE + 0.15, [
    ...[4, 7.6, 11.2, 14.8, 18.4, 22, 33].map((s) => w(up(s))), ...[7.6, 14.8, 22].map((s) => w(win(s))), ...[2.6, 4.4, 11.2, 18.4].map((s) => w(door(s))),
    w({ kind: 'arch', s: 25.6, z: Z_COURT + 0.15, w: 1.7, h: 3 }), w({ kind: 'portal', s: 29.4, z: Z_COURT + 0.15, w: 2.3, h: 3.4 }),
  ])
  const Le = len(E0, E1), e = [0.11, 0.23, 0.36, 0.49, 0.61, 0.74, 0.87].map((t) => t * Le)
  front(E0, E1, Z_EAVE + 0.15, [...e.map(up), ...[0, 1, 3, 4, 6].map((i) => win(e[i])), door(e[2], 1.4), door(e[5], 1.4), door(Le * 0.95)])
  front(E1, S1, Z_DECK, [win(1.8), door(4.4), win(7.4), door(10.8, 1.5), win(14.2), door(17.4), win(20.6), door(23.8), win(27)])
  front(S1, W1, Z_DECK, [])
  front(W0, [-9.6, 9.4], Z_DECK, []); front([9.2, 20.9], E0, Z_DECK, []) // short returns to the keep
  if (D) for (const [s, wd] of [[1.8, 1.5], [4.4, 1.8], [7.4, 1.5], [10.8, 2.2], [14.2, 1.5], [17.4, 1.8], [20.6, 1.5], [23.8, 1.8], [27, 1.5]]) { // drip shelves over the openings
    const q = left(E1, S1), a = mix(E1, S1, (s - wd / 2) / len(E1, S1)), b = mix(E1, S1, (s + wd / 2) / len(E1, S1))
    prism(B.trim, [add(a, q, 0.02), add(b, q, 0.02), add(b, q, -0.3), add(a, q, -0.3)], 25.85, 26.02, { bottom: true })
  }
  if (D) for (const [a, b, at] of [[W1, W0, [4, 7.6, 11.2, 14.8, 18.4, 22, 33].map((s) => Lw - s)], [E0, E1, []]] as [P2, P2, number[]][]) for (const s of at) for (const k of [-1, 1]) { // open shutters of the west range
    const q = left(a, b), L = len(a, b), m = s + k * 0.78, A = mix(a, b, (m - 0.25) / L), Z = mix(a, b, (m + 0.25) / L)
    prism(B.door, [add(A, q, 0.02), add(Z, q, 0.02), add(Z, q, -0.09), add(A, q, -0.09)], 26.7, 27.45, { bottom: true })
  }
  // the gate from the forecourt, through the west curtain
  const G0 = FORT[2], G1 = FORT[3], g = left(G0, G1), Lg = len(G0, G1), ga = add(mix(G0, G1, 0.5 - 1.9 / Lg), g, -0.75), gb = add(mix(G0, G1, 0.5 + 1.9 / Lg), g, -0.75)
  panel(B, ga, gb, BASE, 27.5, [{ kind: 'portal', z: Z_COURT + 0.05, w: 2.3, h: 3.2 }])
  const gate: P2[] = [ga, gb, add(gb, g, 1), add(ga, g, 1)]
  prism(B.stone, gate, BASE, 27.5, { skip: (p) => p === ga })
  prism(B.deck, [[0.15, -1.2], [-0.15, -1.2], [-0.15, 0.02], [0.15, 0.02]].map(([along, d], i) => add(add(i % 3 ? gb : ga, g, d), [-g[1] * -1, -g[0]], along)), BASE, Z_COURT)
  // cornice of the flat-roofed side
  const cn = left(E1, S1), ledge: P2[] = [add(E1, cn, 0), add(S1, cn, 0), add(S1, cn, -0.7), add(E1, cn, -0.7)]
  prism(B.trim, offsetSide(ledge, -0.18), 28.42, 28.95, { bottom: true })
  // pantile roofs, one slope to the court
  roof(B, W1, W0, [-15.4, 7.7], [0.1, -35.4]); roof(B, E0, E1, [44, -10.9], [15.7, 25])
  // raised pavement along the fronts, on which the doors open
  const kerb = (a: P2, b: P2, t0: number, t1: number) => { const q = left(a, b), A = mix(a, b, t0), Z = mix(a, b, t1); prism(B.deck, [add(A, q, -1.3), add(Z, q, -1.3), add(Z, q, 0.02), add(A, q, 0.02)], BASE, Z_COURT + 0.12) }
  kerb(W1, W0, 0.3, 0.97); kerb(E0, E1, 0.08, 0.96); kerb(E1, S1, 0.045, 0.93)
  // the ramp to the ramparts, between curved walls
  const L: P2[] = D ? [[5.2, -17.6], [4.9, -19.8], [4.3, -22.4], [3.6, -25], [3.3, -27.2]] : [[5.2, -17.6], [4.3, -22.4], [3.3, -27.2]]
  const R: P2[] = D ? [[9.6, -18.2], [8.6, -19.6], [7.6, -21.4], [7, -23.6], [6.5, -26.1]] : [[9.6, -18.2], [7.6, -21.4], [6.5, -26.1]]
  const rise = (q: P2) => Math.min(Z_DECK, Z_COURT + ((-17.9 - q[1]) * 5.25) / 12.6)
  const L0: P2 = [mix(L[0], L[1], 0.1)[0] + 0.1, mix(L[0], L[1], 0.1)[1]], R0: P2 = [mix(R[0], R[1], 0.15)[0] - 0.1, mix(R[0], R[1], 0.15)[1]]
  prism(B.deck, [L0, ...L.slice(1), W1, ...R.slice(1).reverse(), R0], BASE, (q) => Math.max(Z_COURT, rise(q)), { skip: (a, b) => !(a === R0 && b === L0) })
  for (const [r, s] of [[L, 1], [R, -1]] as [P2[], number][]) for (let i = 0; i < r.length - 1; i++) {
    const t = (j: number): P2 => { const a = r[Math.max(0, j - 1)], b = r[Math.min(r.length - 1, j + 1)], q = left(a, b); return add(r[j], q, 0.4 * s) }
    prism(B.stone, [r[i], r[i + 1], t(i + 1), t(i)], BASE, (q) => Math.max(Z_COURT, rise(q)) + 1, { skip: (a, b) => (i > 0 && (a === r[i] || b === r[i]) && a !== r[i + 1] && b !== r[i + 1]) || (i < r.length - 2 && (a === r[i + 1] || b === r[i + 1]) && a !== r[i] && b !== r[i]) })
  }
}
const offsetSide = (r: P2[], d: number): P2[] => { const n = left(r[0], r[1]); return [add(r[0], n, -d * 0 + d), add(r[1], n, d), r[2], r[3]] }

/** One slope from the eave a-b (court side, left to right seen from the court) up to the back edge c-d. */
function roof(B: Bag, a: P2, b: P2, c: P2, d: P2) {
  const n = left(a, b), o = 0.35, A = add(a, n, -o), Z = add(b, n, -o), t = 0.22
  const ring = [A, Z, c, d], ccw = area(ring) > 0
  const h = (q: P2) => (same(q, A) || same(q, Z) ? Z_EAVE : Z_RIDGE)
  // the slab with its own underside, and the wall that closes the back over the rampart walk
  prism(B.tile, ring, h, (q) => h(q) + t, { bottom: true })
  const v: P2 = [(b[0] - a[0]) / len(a, b), (b[1] - a[1]) / len(a, b)], m0 = left(c, d)
  const e: P2[] = [add(add(a, n, 0.05), v, 0.25), add(add(b, n, 0.05), v, -0.25), add(add(c, m0, 0.12), v, -0.25), add(add(d, m0, 0.12), v, 0.25)]
  const hw = (q: P2) => (q === e[0] || q === e[1] ? Z_EAVE + 0.18 : Z_RIDGE + 0.05)
  prism(B.stone, e, Z_DECK - 0.4, (q) => Math.max(Z_DECK - 0.4, hw(q)), { top: false, skip: (p, q) => p === e[0] && q === e[1] })
  if (!ccw) throw new Error('roof ring')
  if (!B.D) return
  const m = Math.round(len(A, Z) / 0.95) // rows of pantiles
  for (let i = 0; i < m; i++) {
    const s = (i + 0.5) / m, w = 0.2 / len(A, Z), P = (t0: number, k: number, up: number): V3 => { const lo = mix(A, Z, t0), hi = mix(d, c, t0), q = mix(lo, hi, k); return V(...q, Z_EAVE + t + (Z_RIDGE - Z_EAVE) * k + up) }
    const u = mix(A, Z, 1), ux = (u[0] - A[0]) / len(A, Z), uy = (u[1] - A[1]) / len(A, Z)
    quad(B.tile, P(s - w, 0, -0.01), P(s, 0, 0.13), P(s, 1, 0.13), P(s - w, 1, -0.01), [-ux, -uy, 1])
    quad(B.tile, P(s + w, 0, -0.01), P(s, 0, 0.13), P(s, 1, 0.13), P(s + w, 1, -0.01), [ux, uy, 1])
    quad(B.tile, P(s - w, 0, -0.01), P(s, 0, 0.13), P(s + w, 0, -0.01), P(s + w, 0, -0.01), [-n[0], -n[1], 0])
    quad(B.tile, P(s - w, 1, -0.01), P(s, 1, 0.13), P(s + w, 1, -0.01), P(s + w, 1, -0.01), [n[0], n[1], 0])
  }
}

function keep(B: Bag) {
  const K = KEEP, k = K.length
  K.forEach((a, i) => {
    const j = (i + 1) % k, b = K[j]
    if (i === 17) { // the wall over the gate side, with the great window
      panel(B, a, b, BASE, Z_KEEP, [{ kind: 'arch', s: 0.2, z: 29.4, w: 1.5, h: 2.5 }]); return
    }
    const n = left(a, b)
    quad(B.stone, V(...a, BASE), V(...b, BASE), V(...b, Z_KEEP), V(...a, Z_KEEP), [-n[0], -n[1], 0])
  })
  cordon(B, K, Z_KEEP_CORDON, K.map((_, i) => i), 0.26)
  const IN = offset(K, 0.85) // inside of the parapet, which follows the corner turrets
  const zr = 33.4
  sheet(B.stone, K, [IN], (x, y) => V(x, y, Z_KEEP), [0, 0, 1])
  IN.forEach((a, i) => { const b = IN[(i + 1) % IN.length], n = left(a, b); quad(B.stone, V(...a, zr), V(...b, zr), V(...b, Z_KEEP), V(...a, Z_KEEP), [n[0], n[1], 0]) })
  sheet(B.deck, IN, [], (x, y) => V(x, y, zr), [0, 0, 1])
  if (B.D) lathe(B.trim, [7, 5], [[0.09, Z_KEEP - 0.1], [0.05, 43], [0.001, 43.05]], 6)
}

function build(detail: boolean) {
  setBase(BASE)
  const B: Bag = { stone: new Part(), trim: new Part(), deck: new Part(), tile: new Part(), win: new Part(), door: new Part(), D: detail }
  walls(B); ranges(B); keep(B)
  return [{ part: B.stone, material: STONE }, { part: B.trim, material: TRIM }, { part: B.deck, material: DECK }, { part: B.tile, material: TILE }, { part: B.win, material: PALETTE.window }, { part: B.door, material: OAK }] as { part: Part; material: MaterialSpec }[]
}
if (import.meta.main) await save('mallorca-sant-carles', 'Castell de Sant Carles', build)
