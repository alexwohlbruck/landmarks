/**
 * Es Baluard Museu d'Art Contemporani, Palma: a white concrete museum (2004) built into the Bastió de Sant Pere, the
 * south-west corner bastion of the Renaissance city wall. The bastion's west wall is the museum's own outer wall.
 *
 * Shapes come from mallorca-bellver.ts and mallorca-portopi.ts: merge those first. The stone is that of Bellver.
 * Frame: +y runs along the museum hall and the west wall, bearing 37.5; origin 2.6411, 39.5701, in the museum court.
 * Heights are metres above the sea until `V` takes the base off.
 *
 * WHAT IS COVERED: the bastion as one structure with the museum, because its walls carry and enclose the museum and
 * OSM draws both as buildings that overlap. Cut at the north where the city wall and Porta de Santa Catalina go on, and
 * at the south-east corner, where the sea wall goes on.
 *
 * SOURCES
 * - OSM way/126968888 (museum) and way/23267466 (Bastió de Sant Pere), ODbL.
 * - SITIBSA topographic map 1:5000, 2010 flight (CC BY 4.0 SITIBSA): levels of plaza, forecourt, walls and ramparts.
 *   https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - PNOA aerial (CC BY 4.0 scne.es): plan of roofs, walls, stairs. https://www.ign.es/wms-inspire/pnoa-ma
 * - Wikipedia, https://ca.wikipedia.org/wiki/Es_Baluard : architects, opening on 30 January 2004.
 * - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   "Es Baluard Palma.jpg", plaza to the north: Thomas Wolf, CC BY-SA 3.0 de
 *   "PALMA de MALLORCA, AB-179.jpg", the same, closer: Antekbojar, CC0
 *   "PALMA de MALLORCA, AB-177.jpg", entrance passage: Antekbojar, CC0
 *   "PALMA de MALLORCA, AB-184.jpg", south parapet to the west: Antekbojar, CC0
 *   "PALMA de MALLORCA, AB-185.jpg", south wall: Antekbojar, CC0
 *   "Patio-1.jpg", plaza in 2004: Pedro Servera, CC BY-SA 3.0
 *   "Es Baluard 01.jpg", north forecourt: Olaf Tausch, CC BY 3.0
 *   "Es Baluard Museu.jpg", north forecourt with today's sign: EsBaluard, CC BY-SA 4.0
 *   "Es Baluard Palma de Mallorca 02.jpg", court: Boberger, CC BY-SA 4.0
 *   "Es Baluard Palma de Mallorca 04.jpg", court: Boberger, CC BY-SA 4.0
 *   "Es Baluard's Terrace.jpg", from the roof to the east: Esbaluard, CC BY-SA 3.0
 *   "Reflejos mallorquines 07.jpg", south-west corner: Álvaro de la Paz Franco, CC0
 *   "Majorque Palma Bastio Sant Pere Es Baluard Musee - panoramio.jpg", south-east flank: rene boulay, CC BY-SA 3.0
 *   "Es Baluard. Entrada. Vista nocturna.jpg", at night: Anamarija K, CC BY 3.0
 *
 * NUMBERS
 * - Measured (survey): plaza 16.6, forecourt 16.2, ramparts 24.2 to 25.7, foot of the walls 2 to 5.
 * - Measured from photos: five cameras solved together against the plan (errors about 1% of the picture), three more
 *   for the south side: gate wall 25.7, slab beside it 24, hall 24.1, tall north block 25.1, bridge 20.3, south wall
 *   26.1 with its glass to 27.9, west parapet 27.3, sentry boxes 30.6, sea parapet 17.3. Good to 0.5 m.
 * - Estimated: levels of the roofs behind the parapets (from shadows in the aerial), the sunk patio, batter of the
 *   walls, depth of recesses, the second bay of the north block, the turns of the south stair.
 * - Left out: all sculptures (Calatrava's Bou, the corten relief, the slotted column by the gate, the yellow and red
 *   steel pieces), palms and planting, café furniture, the excavated wall stubs, lamps, posters' content.
 *
 * GROUND: flat base. The plaza is a deck of the model, about half a metre above the map's own terrain.
 *
 * DOUBTS: no licensed photo shows the roofs, the patio or the outside of the east rampart.
 */
import { Pen, strokes } from './lettering'
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { STONE, V, area, head, lathe, offset, prism, quad, save, setBase, sheet, tri, type P2 } from './mallorca-bellver'
import { plane, rim, rod, type Plane } from './mallorca-portopi'

const BASE = 3.3
type B = { stone: Part; white: Part; pave: Part; dark: Part; win: Part; glass: Part; D: boolean }
type Hole = { q: P2[]; deep: number; fill?: Part }

const PLAZA = 16.5, FORE = 16.3, ROOF = 25.9

// ---- shapes ----
const mix = (a: P2, b: P2, f: number): P2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
const box4 = (s0: number, s1: number, z0: number, z1: number): P2[] => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]
/** An arched opening: sill, jambs to the spring, a round or flatter head. */
function arch(s: number, w: number, z0: number, crown: number, n: number, rise = w / 2): P2[] {
  const zs = crown - rise
  return [[s - w / 2, z0], [s + w / 2, z0], ...head(-1, 1, 0, 0.5, n).reverse().map(([x, y]): P2 => [s + (x * w) / 2, zs + y * rise])]
}
/** A flat wall between two points (a on the left from outside) with recessed openings. */
function facade(p: Part, P: Plane, outline: P2[], holes: Hole[]) {
  sheet(p, outline, holes.map((h) => h.q), P.at(0), P.N)
  for (const h of holes) { rim(p, h.q, P, 0, -h.deep, true); if (h.fill) sheet(h.fill, h.q, [], P.at(-h.deep), P.N) }
}
/** A band of width t to the left of an open path (outer edge given with the outside on the right). */
function band(path: P2[], t: number): P2[] {
  const n = path.length, nl = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
  const inner = path.map((q, i): P2 => {
    const a = nl(path[Math.max(0, i - 1)], path[Math.max(1, i)]), b = nl(path[Math.min(n - 2, i)], path[Math.min(n - 1, i + 1)])
    const m: P2 = [a[0] + b[0], a[1] + b[1]], k = 2 / (m[0] ** 2 + m[1] ** 2)
    return [q[0] + m[0] * k * t, q[1] + m[1] * k * t]
  })
  return [...path, ...inner.reverse()]
}
/** A closed solid whose foot stands `d` further out than its top; `door` cuts an opening into one side. */
function taper(p: Part, top: P2[], z0: number, z1: number, d: number, door?: { edge: number; at: (l: number) => Hole }) {
  const foot = offset(top, area(top) > 0 ? -d : d), s = Math.sign(area(top))
  top.forEach((a, i) => {
    const j = (i + 1) % top.length, b = top[j], n: V3 = [(b[1] - a[1]) * s, (a[0] - b[0]) * s, 0]
    if (door?.edge === i) {
      const P = plane(a, b), l = P.l, k = d / (z1 - z0), S = (q: P2) => (q[0] - P.m[0]) * P.u[0] + (q[1] - P.m[1]) * P.u[1]
      const M = (dd: number) => (x: number, z: number): V3 => { const o = (z1 - z) * k + dd; return V(P.m[0] + P.u[0] * x + P.n[0] * o, P.m[1] + P.u[1] * x + P.n[1] * o, z) }
      const h = door.at(l)
      sheet(p, [[S(foot[i]), z0], [S(foot[j]), z0], [S(b), z1], [S(a), z1]], [h.q], M(0), P.N)
      h.q.forEach((e, m) => { const g = h.q[(m + 1) % h.q.length]; quad(p, M(0)(...e), M(0)(...g), M(-h.deep)(...g), M(-h.deep)(...e), [-P.u[0] * (g[1] - e[1]), -P.u[1] * (g[1] - e[1]), g[0] - e[0]]) })
      sheet(h.fill ?? p, h.q, [], M(-h.deep), P.N)
      return
    }
    quad(p, V(...foot[i], z0), V(...foot[j], z0), V(...b, z1), V(...a, z1), n)
  })
  sheet(p, top, [], (x, y) => V(x, y, z1), [0, 0, 1]); sheet(p, foot, [], (x, y) => V(x, y, z0), [0, 0, -1])
}
/** A moulding along an open path, outside on the right: profile of [out, z], ends closed. */
function moulding(p: Part, path: P2[], prof: P2[]) {
  const at = prof.map(([o]) => band(path, -o).slice(path.length).reverse())
  for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i + 1 < path.length; i++) {
    const P = plane(path[i], path[i + 1]), dz = prof[k + 1][1] - prof[k][1], dr = prof[k + 1][0] - prof[k][0]
    quad(p, V(...at[k][i], prof[k][1]), V(...at[k][i + 1], prof[k][1]), V(...at[k + 1][i + 1], prof[k + 1][1]), V(...at[k + 1][i], prof[k + 1][1]), [P.n[0] * dz, P.n[1] * dz, -dr])
  }
  for (const [i, k] of [[0, -1], [path.length - 1, 1]] as const) {
    const P = plane(path[i ? i - 1 : 0], path[i ? i : 1]), c = prof.map((q, j) => V(...at[j][i], q[1]))
    for (let j = 1; j + 1 < c.length; j++) tri(p, c[0], c[j], c[j + 1], [P.u[0] * k, P.u[1] * k, 0])
  }
}
const cordon = (b: B, p: Part, path: P2[], z: number, r = 0.2) => moulding(p, path, b.D ? [[-0.05, z - r], [r * 0.7, z - r * 0.7], [r, z], [r * 0.7, z + r * 0.7], [-0.05, z + r]] : [[-0.05, z - r], [r, z], [-0.05, z + r]])
/** A free-standing wall along a line, top height at each end. */
function slab(p: Part, a: P2, b: P2, t: number, z0: number, za: number, zb = za) {
  const P = plane(a, b), l = P.l, ring: P2[] = [a, b, [b[0] - P.n[0] * t, b[1] - P.n[1] * t], [a[0] - P.n[0] * t, a[1] - P.n[1] * t]]
  prism(p, ring, z0, (q) => za + ((zb - za) * ((q[0] - a[0]) * P.u[0] + (q[1] - a[1]) * P.u[1])) / l, { bottom: true })
}
/** Glass balustrade along a path, with posts in the detail model. */
function rail(b: B, path: P2[], z: number, h = 1.05, step = 1.8) {
  for (let i = 0; i + 1 < path.length; i++) {
    const [p, q] = [path[i], path[i + 1]], l = Math.hypot(q[0] - p[0], q[1] - p[1])
    slab(b.glass, p, q, 0.02, z + 0.03, z + h)
    if (b.D) for (let k = 0, m = Math.max(1, Math.round(l / step)); k <= m; k++) { const c = mix(p, q, k / m); rod(b.dark, [c[0], c[1], z - 0.04], [c[0], c[1], z + h + 0.07], 0.05) }
  }
}
/** An openwork steel leaf in a plane: a frame filled with a grid. */
function grille(b: B, P: Plane, s0: number, s1: number, z0: number, z1: number, d: number) {
  const X = P.at(d)
  if (!b.D) { const Y = P.at(d - 0.1), q = box4(s0, s1, z0, z1); sheet(b.dark, q, [], X, P.N); sheet(b.dark, q, [], Y, [-P.N[0], -P.N[1], 0]); rim(b.dark, q, P, d, d - 0.1, false); return }
  const at = (s: number, z: number): V3 => [P.m[0] + P.u[0] * s + P.n[0] * d, P.m[1] + P.u[1] * s + P.n[1] * d, z]
  const bar = (s: number, z: number, t: number, y: number, r: number) => rod(b.dark, at(s, z), at(t, y), r)
  for (const s of [s0 + 0.06, s1 - 0.06]) bar(s, z0, s, z1, 0.06)
  for (const z of [z0 + 0.06, z1 - 0.06]) bar(s0, z, s1, z, 0.058)
  const n = Math.round((s1 - s0) / 0.24), m = Math.round((z1 - z0) / 0.24)
  for (let i = 1; i < n; i++) { const s = s0 + ((s1 - s0) * i) / n; bar(s, z0 + 0.05, s, z1 - 0.05, 0.035) }
  for (let i = 1; i < m; i++) { const z = z0 + ((z1 - z0) * i) / m; bar(s0 + 0.05, z, s1 - 0.05, z, 0.033) }
}
/** A flight between two parallel lines a-b (bottom to top, left side) and the same moved right by w. */
function flight(b: B, a: P2, e: P2, w: number, z0: number, z1: number, n: number) {
  const l = Math.hypot(e[0] - a[0], e[1] - a[1]), r: P2 = [((e[1] - a[1]) / l) * w, (-(e[0] - a[0]) / l) * w], m = b.D ? n : Math.ceil(n / 3)
  for (let i = 0; i < m; i++) {
    const p = mix(a, e, i / m), q = mix(a, e, 1)
    // each step runs on under the next, so the flight is one stack without gaps
    prism(b.white, [p, [p[0] + r[0], p[1] + r[1]], [q[0] + r[0], q[1] + r[1]], q], i ? z0 + ((z1 - z0) * i) / m - 0.02 : BASE, z0 + ((z1 - z0) * (i + 1)) / m)
  }
}

// ---- lettering of the sign wall, strokes in cap heights ----
const GLYPH: Record<string, [number, (p: Pen) => void]> = {
  A: [0.76, (p) => { p.moveTo([0, 0]).lineTo([0.38, 0.92]).lineTo([0.76, 0]); p.moveTo([0.16, 0.32]).lineTo([0.6, 0.32]) }],
  B: [0.62, (p) => { p.moveTo([0.4, 0.5]).lineTo([0, 0.5]).lineTo([0, 0.92]).lineTo([0.38, 0.92]).arc([0.38, 0.71], -Math.PI, 5); p.moveTo([0, 0.5]).lineTo([0, 0]).lineTo([0.4, 0]).arc([0.4, 0.25], Math.PI, 5) }],
  C: [0.74, (p) => { p.moveTo([0.72, 0.68]).cubicTo([0.6, 1.02], [0, 1.08], [0, 0.46], 6).cubicTo([0, -0.16], [0.6, -0.1], [0.72, 0.24], 6) }],
  D: [0.68, (p) => { p.moveTo([0, 0]).lineTo([0, 0.92]).lineTo([0.26, 0.92]).cubicTo([0.82, 0.92], [0.82, 0], [0.26, 0], 8).lineTo([0, 0]) }],
  E: [0.54, (p) => { p.moveTo([0.54, 0.92]).lineTo([0, 0.92]).lineTo([0, 0]).lineTo([0.54, 0]); p.moveTo([0, 0.47]).lineTo([0.48, 0.47]) }],
  I: [0.02, (p) => { p.moveTo([0.01, 0]).lineTo([0.01, 0.92]) }],
  L: [0.48, (p) => { p.moveTo([0, 0.92]).lineTo([0, 0]).lineTo([0.48, 0]) }],
  M: [0.8, (p) => { p.moveTo([0, 0]).lineTo([0, 0.92]).lineTo([0.4, 0.1]).lineTo([0.8, 0.92]).lineTo([0.8, 0]) }],
  N: [0.62, (p) => { p.moveTo([0, 0]).lineTo([0, 0.92]).lineTo([0.62, 0]).lineTo([0.62, 0.92]) }],
  O: [0.82, (p) => { p.circle([0.41, 0.46], 0.41, 0.47, 14) }],
  P: [0.58, (p) => { p.moveTo([0, 0]).lineTo([0, 0.92]).lineTo([0.34, 0.92]).arc([0.34, 0.67], -Math.PI, 5).lineTo([0, 0.42]) }],
  R: [0.62, (p) => { p.moveTo([0, 0]).lineTo([0, 0.92]).lineTo([0.36, 0.92]).arc([0.36, 0.69], -Math.PI, 5).lineTo([0, 0.46]); p.moveTo([0.32, 0.46]).lineTo([0.62, 0]) }],
  S: [0.6, (p) => { p.moveTo([0.57, 0.7]).cubicTo([0.5, 1.02], [0.03, 1], [0.03, 0.7], 5).cubicTo([0.03, 0.42], [0.6, 0.54], [0.6, 0.23], 5).cubicTo([0.6, -0.08], [0.04, -0.1], [0, 0.24], 5) }],
  T: [0.62, (p) => { p.moveTo([0, 0.92]).lineTo([0.62, 0.92]); p.moveTo([0.31, 0.9]).lineTo([0.31, 0]) }],
  U: [0.62, (p) => { p.moveTo([0, 0.92]).lineTo([0, 0.31]).arc([0.31, 0.31], Math.PI, 6).lineTo([0.62, 0.92]) }],
  "'": [0.04, (p) => { p.moveTo([0.02, 0.92]).lineTo([0.02, 0.66]) }],
}
function word(p: Part, text: string, at: number, right: boolean, z: number, cap: number, P: Plane, d: number, depth = 0.08) {
  const pen = new Pen(); let u = 0
  for (const ch of text) { const [w, f] = GLYPH[ch], g = new Pen(); f(g); pen.add(g, u); u += w + 0.27 }
  const shift = right ? at - (u - 0.27) * cap : at
  strokes(p, pen.paths, { width: 0.15, depth, place: (x, y, w) => P.at(d + w)(shift + x * cap, z + y * cap) })
}

// ---- plan, local metres ----
const NE: P2 = [-6.3, 73.2], NW: P2 = [-30.2, 68], SW: P2 = [-29.6, -59.4], S1: P2 = [-11, -47.2], S2: P2 = [-10.2, -26.9], S3: P2 = [25.8, -3.1]
const RAMPART: P2[] = [[8.2, 83.1], [18.4, 40.6], [19.2, 42.5], [24, 42.2], [26.2, 37], [29.5, 30], [34.5, 20], [44.5, 0], [53.5, -16], [59.5, -17.7], [49.7, 0], [38.8, 17.1], [27.5, 40.1], [19.9, 55.5], [18.9, 83.8]]
const SEA: P2[] = [[-29.3, -59.5], [-28.3, -62.8], [45.5, -40.9], [42.2, -22.6], [55, -18.6]]
/** The south stair: s along its front wall from the gate, o across towards the rampart. */
const st = (s: number, o: number): P2 => [14.5 + 0.761 * s + 0.649 * o, 37.7 - 0.649 * s + 0.761 * o]

function bastion(b: B) {
  const D = b.D, S = b.stone, n = D ? 14 : 6
  // the west side with its two sentry boxes: battered wall, cordon, solid parapet
  const west = [NE, NW, SW, S1]
  taper(S, band(west, 2.4), BASE, 25.8, 1.4); prism(S, band(west, 1.7), 25.75, 27.3)
  cordon(b, S, west, 25.85)
  taper(S, [[-2.4, 63.2], NE, [-12, 71.6], [-9.3, 61.6]], BASE, 27.3, 2.1)
  for (const c of [SW, NW]) {
    const m = D ? 20 : 8, dn = D ? 6 : 3, dome = Array.from({ length: dn }, (_, i): P2 => { const t = (i / (dn - 1)) * 1.45; return [1.68 * Math.cos(t), 29.2 + 1.4 * Math.sin(t)] })
    lathe(S, c, D ? [[0.001, 21.9], [0.75, 22.6], [1.15, 23], [1.3, 23.05], [1.3, 23.3], [1.2, 23.4], [1.62, 25.6], [1.85, 25.75], [1.88, 25.9], [1.62, 26.05], [1.6, 28.8], [1.86, 28.95], [1.86, 29.1], [1.68, 29.2]] : [[0.001, 21.9], [1.2, 23.1], [1.85, 25.8], [1.6, 26.05], [1.6, 28.8], [1.86, 29], [1.68, 29.2]], m)
    lathe(S, c, dome, m); lathe(S, c, [[dome[dome.length - 1][0], dome[dome.length - 1][1]], [0.2, 30.62], [0.2, 30.85], [0.001, 30.95]], D ? 8 : 4)
    if (D) for (const a of [0.35, 1.9, 3.5, 5]) { // loopholes, as dark plates let into the drum
      const u: P2 = [Math.cos(a), Math.sin(a)], q = (r: number, t: number): P2 => [c[0] + u[0] * r - u[1] * t, c[1] + u[1] * r + u[0] * t]
      prism(b.dark, [q(1.3, -0.2), q(1.68, -0.2), q(1.68, 0.2), q(1.3, 0.2)], 27.7, 28.25, { bottom: true })
    }
  }

  // the south wall and the block that closes the court, with an arch on either side
  const ring: P2[] = [S1, S2, S3, [18.3, 8.3], [11.9, 4.4], [17, -4.2], [-6.6, -19.9], [-14.3, -25.4], [-14.3, -46.4]]
  const Ps = plane(S2, S3), Pc = plane([11.9, 4.4], [17, -4.2])
  prism(S, ring, BASE, ROOF, { bottom: true, top: false, skip: (p) => p === S2 || p === ring[4] })
  sheet(b.pave, ring, [], (x, y) => V(x, y, ROOF), [0, 0, 1])
  facade(S, Ps, box4(-Ps.l / 2, Ps.l / 2, BASE, ROOF), [{ q: arch(-5.6, 4, PLAZA + 0.1, 21.35, n, 1.5), deep: 1.6, fill: b.dark }])
  facade(S, Pc, box4(-Pc.l / 2, Pc.l / 2, BASE, ROOF), [{ q: arch(0, 3.2, PLAZA + 0.1, 21.6, n), deep: 1.6, fill: b.dark }])
  // white roll and glass parapet from the bend to the corner
  const top = [S1, S2, S3]
  cordon(b, b.white, top, ROOF + 0.05, 0.24)
  const g = band(top, 0.25).slice(3).reverse(), h = band(top, 0.32).slice(3).reverse(), l1 = Math.hypot(g[1][0] - g[0][0], g[1][1] - g[0][1])
  for (let i = 0; i < 2; i++) {
    slab(b.glass, h[i], h[i + 1], 0.03, ROOF - 0.05, 27.65); slab(b.white, g[i], g[i + 1], 0.2, 27.6, 27.8)
    const m = D ? Math.round((i ? 43 : l1) / 1.9) : 0
    for (let k = 0; k <= m && D; k++) { const c = mix(h[i], h[i + 1], k / m); rod(b.white, [c[0], c[1], ROOF - 0.05], [c[0], c[1], 27.65], 0.11) }
  }

  // the gate wall: one arch right through, cordon to the north
  const N: [P2, P2] = [[18.6, 40.55], [2.7, 37.8]], F: [P2, P2] = [[3.1, 35.5], [18.6, 38.7]], Pn = plane(...N), Pf = plane(...F), zt = 25.7
  const an = arch(7.75 - Pn.l / 2, 2.5, FORE, 22.3, n), af = arch(8.1 - Pf.l / 2, 2.5, FORE, 22.35, n)
  prism(S, [N[0], N[1], F[0], F[1]], BASE, zt, { bottom: true, skip: (p) => p === N[0] || p === F[0] })
  sheet(S, box4(-Pn.l / 2, Pn.l / 2, BASE, zt), [an], Pn.at(0), Pn.N); sheet(S, box4(-Pf.l / 2, Pf.l / 2, BASE, zt), [af], Pf.at(0), Pf.N)
  { // tunnel between the two outlines; seen from the south, left and right change over
    const far = an.map(([s, z]): P2 => [-s, z]), mir = far.map((_, i): P2 => { const m = far.length, j = i < 2 ? 1 - i : m + 1 - i; return an[j] }), c = (8.1 - Pf.l / 2), zc = 19.4
    af.forEach((p, i) => { const j = (i + 1) % af.length, q = af[j], ms = (p[0] + q[0]) / 2 - c, mz = (p[1] + q[1]) / 2 - zc; quad(i === 0 ? b.pave : S, Pf.at(0)(...p), Pf.at(0)(...q), Pn.at(0)(...mir[j]), Pn.at(0)(...mir[i]), i === 0 ? [0, 0, 1] : [-Pf.u[0] * ms, -Pf.u[1] * ms, -mz]) })
  }
  cordon(b, S, [mix(N[0], N[1], 0.03), N[1]], 24.65)

  // the east rampart with two blind arches over the forecourt
  const Pr = plane(RAMPART[0], RAMPART[1])
  prism(S, RAMPART, BASE, 25.7, { bottom: true, top: false, skip: (p) => p === RAMPART[0] }); sheet(b.pave, RAMPART, [], (x, y) => V(x, y, 25.7), [0, 0, 1])
  facade(S, Pr, box4(-Pr.l / 2, Pr.l / 2, BASE, 25.7), [{ q: arch(31.1 - Pr.l / 2, 7.4, 20.5, 24.9, n), deep: 2.4, fill: S }, { q: arch(40.2 - Pr.l / 2, 5.6, 20.5, 24.9, n), deep: 2.4, fill: S }])
  slab(S, RAMPART[10], RAMPART[11], 0.6, 25.6, 26.4); slab(S, RAMPART[11], RAMPART[12], 0.6, 25.6, 26.4); slab(S, RAMPART[12], RAMPART[13], 0.6, 25.6, 26.4); slab(S, RAMPART[13], RAMPART[14], 0.6, 25.6, 26.4)

  // the sea wall under the terrace, with a door in its flank
  taper(S, band(SEA, 2), BASE, 16.2, 0.9, { edge: 2, at: (l) => ({ q: arch(5.2 - l / 2, 1.5, BASE + 0.8, BASE + 3.3, D ? 8 : 4, 0.6), deep: 0.5, fill: b.dark }) })
  prism(S, band(SEA, 0.9), 16.15, 17.3); cordon(b, S, SEA, 16.2)

  // ground: plaza and court as one deck, forecourt sloping off to the street
  sheet(b.pave, [[-28.4, -59], [-27.6, -61.9], [44.4, -40.4], [41.2, -21.8], [54, -17.8], [48, -2], [38, 16], [27, 38], [18, 39.6], [3, 37], [-0.4, 44.4], [-20, 44.4], [-20, -20]], [], (x, y) => V(x, y, PLAZA), [0, 0, 1])
  const y0 = 46, fall = (q: P2) => FORE - Math.max(0, q[1] - y0) * 0.11
  for (const r of [[[-0.6, 44.6], [1.9, 37.6], [2.7, 37.8], [18.4, 40.6], [17.1, y0], [-1.1, y0]], [[-1.1, y0], [17.1, y0], [14.6, 56.5], [-5.2, 56.5]]] as P2[][]) prism(b.pave, r, BASE, fall, { skip: (p, q) => p[1] === y0 && q[1] === y0 })
}

/** Everything of 2004: white concrete, glass and stairs. */
function museum(b: B) {
  const D = b.D, W = b.white
  const block = (ring: P2[], z: number, skip?: (p: P2) => boolean, over = ring) => { prism(W, ring, BASE, z, { bottom: true, top: false, skip: skip && ((p) => skip(p)) }); sheet(b.stone, over, [], (x, y) => V(x, y, z), [0, 0, 1]) }
  // walk behind the west parapet, galleries, the lower roof at the north end
  block([[-28.4, -29.5], [-25.6, -29.5], [-25.6, 63], [-28.4, 62.4]], 23.9)
  block([[-25.6, -29.5], [-19.5, -29.5], [-14.3, -25.4], [-14.3, 53.5], [-25.6, 51.3]], 25.2)
  block([[-25.6, 51.3], [-16.4, 53.1], [-16.4, 65], [-25.6, 63]], 22.4)
  block([[-28.4, 62.4], [-16.4, 65], [-8.5, 66.5], [-9.5, 71], [-28.4, 67]], 24.6)
  // patio floor and the wall of its ramp
  sheet(b.pave, [[-28, -57], [-13.9, -47.8], [-13.9, -25], [-28, -25]], [], (x, y) => V(x, y, 17.5), [0, 0, 1])
  slab(W, [-16.1, -46.6], [-16.1, -27.5], 1.1, BASE, 24.6)
  prism(W, [[-24.6, -29.2], [-20.2, -29.2], [-20.2, -20], [-24.6, -20]], 25.1, 25.95)
  // rooflights in two long strips
  for (const [x0, x1, y1, y2] of [[-22.7, -20.6, -18.8, 47.5], [-17, -14.7, -26.8, 48.4]]) {
    prism(W, [[x0, y1], [x1, y1], [x1, y2], [x0, y2]], 25.1, 25.42)
    const m = D ? 14 : 1, d = (y2 - y1 - 0.3) / m
    for (let i = 0; i < m; i++) prism(b.win, [[x0 + 0.2, y1 + 0.2 + i * d], [x1 - 0.2, y1 + 0.2 + i * d], [x1 - 0.2, y1 + (D ? 0.05 : 0) + (i + 1) * d], [x0 + 0.2, y1 + (D ? 0.05 : 0) + (i + 1) * d]], 25.35, 25.52)
  }
  if (D) { // louvred plant deck
    for (let i = 0; i < 16; i++) { const x = -25.2 + i * 0.66; prism(b.dark, [[x, 49.2], [x + 0.18, 49.2], [x + 0.18, 51.2 + i * 0.1], [x, 51.2 + i * 0.1]], 25.1, 25.75) }
    slab(W, [-15, 53], [-25.4, 51], 0.25, 25.1, 26)
  }

  // the hall: a long wall over a glazed front, set back under it
  const H: P2[] = [[-14.3, -25.4], [-6.6, -19.9], [-6.6, 43.4], [-0.6, 44.6], [-6.9, 61], [-8.5, 66.5], [-16.4, 65], [-16.4, 53.1], [-14.3, 53.5]]
  const Ph = plane(H[1], H[2]), Pb = plane(H[3], H[4]), mh = Ph.l / 2, z1 = 20.7, S = (y: number) => y - (H[1][1] + H[2][1]) / 2
  const inside = (q: P2): P2 => [q[0] - Pb.n[0] * 1.95, q[1] - Pb.n[1] * 1.95]
  block(H, 23.2, (p) => p === H[1] || p === H[3], [H[0], H[1], H[2], inside(H[3]), inside(mix(H[3], H[4], 0.93)), mix(H[3], H[4], 0.94), ...H.slice(4)]) // clear of the bays
  const deep = 2.5, open = box4(S(-19), S(15), PLAZA + 0.1, z1)
  facade(W, Ph, [[-mh, BASE], [mh, BASE], [mh, 24.1], [-mh, 24.1]], [{ q: open, deep, fill: b.win }])
  const lid = (a: P2, c: P2, z: number, t = 0.4, faced = true) => { const P = plane(a, c), i = (q: P2): P2 => [q[0] - P.n[0] * t, q[1] - P.n[1] * t]; prism(W, [a, c, i(c), i(a)], 23.1, z, { skip: (p) => faced && p === a }) }
  lid(H[1], H[2], 24.1); lid(H[2], H[3], 24.1, 0.4, false)
  for (const y of [-10.4, -2.2, 5.4, 12]) lathe(W, [-7, y], [[0.15, PLAZA], [0.15, z1]], D ? 14 : 6)
  if (D) {
    const at = (s: number, z: number, d: number): V3 => [Ph.m[0] + Ph.n[0] * d, Ph.m[1] + s, z]
    for (let y = -17.25; y < 15; y += 1.9) rod(b.dark, at(S(y), PLAZA, 0.05 - deep), at(S(y), z1, 0.05 - deep), 0.05)
    for (const y of [-2.2, 3.6]) { rod(b.dark, at(S(y), PLAZA + 2.4, 0.1 - deep), at(S(y + 1.9), PLAZA + 2.4, 0.1 - deep), 0.05); for (const o of [0.8, 1.1]) rod(W, at(S(y + o), PLAZA + 0.7, 0.16 - deep), at(S(y + o), PLAZA + 1.9, 0.16 - deep), 0.03) }
    rail(b, [[-6.9, 14.6], [-6.9, 5.8]], PLAZA + 0.1); rail(b, [[-6.9, -4], [-6.9, -18.6]], PLAZA + 0.1)
    { const q = (t: string, i: number, r = false) => word(W, t, r ? S(-3.4) : S(-8.6), r, 19.3 - i * 0.62, 0.44, Ph, -deep, 0.18); q('ESBALUARD', 0, true); q('MUSEU', 1); q("D'ART", 1, true); q('CONTEMPORANI', 2); q('DE', 3) ; word(W, 'PALMA', S(-7.5), false, 17.44, 0.44, Ph, -deep, 0.18) }
    // the poster case beside the entrance
    const q = box4(S(17), S(22.4), PLAZA + 1.1, PLAZA + 3); sheet(b.dark, q, [], Ph.at(0.12), Ph.N); rim(b.dark, q, Ph, 0.12, -0.02, false)
  }
  // north block: two deep bays, the first with a door and a glazed bridge
  const l2 = Pb.l / 2, top = 25.1, bay = (s0: number, s1: number): Hole => ({ q: box4(s0 - l2, s1 - l2, FORE + 0.1, 24), deep: 1.8, fill: W })
  facade(W, Pb, box4(-l2, l2, BASE, top), [bay(0.6, 3.8), bay(8.5, 15.2)]); lid(H[3], H[4], top, 2.1); lid(H[4], H[5], top, 0.6, false)
  { const c = mix(H[3], H[4], 2.2 / Pb.l), at = (s: number, d: number): P2 => [c[0] + Pb.u[0] * s + Pb.n[0] * d, c[1] + Pb.u[1] * s + Pb.n[1] * d]
    prism(b.dark, [at(-1.25, -1.9), at(-1.25, -1.6), at(1.25, -1.6), at(1.25, -1.9)], FORE, 20.8, {})
    prism(W, [at(-1.65, -1.85), at(-1.65, -0.2), at(1.65, -0.2), at(1.65, -1.85)], 21.7, 22, { bottom: true })
    rail(b, [at(-1.55, -0.3), at(1.55, -0.3)], 22, 1.05); prism(b.win, [at(-1.3, -1.9), at(-1.3, -1.68), at(1.3, -1.68), at(1.3, -1.9)], 22, 23.7) }
  // the wall from the gate to that block, with the steel gate to the court
  { const a: P2 = [1.9, 37.6], c = H[3], P = plane(a, c), L = P.l, at = (s: number): P2 => mix(a, c, s / L), z = 23.1
    slab(W, at(0), at(1.85), 0.4, BASE, z); slab(W, at(4.8), at(L), 0.4, BASE, z); slab(W, at(1.85), at(4.8), 0.4, 20.3, z)
    grille(b, P, 1.85 - L / 2, 4.8 - L / 2, PLAZA + 0.1, 20.3, -0.2) }

  // entrance wing on the plaza: glazed room, passage, a walkway on its roof
  { const a: P2 = [14.8, 7.6], c: P2 = [3.2, 33], P = plane(a, c), L = P.l, m = L / 2, at = (s: number, d: number): P2 => [a[0] + P.u[0] * s + P.n[0] * d, a[1] + P.u[1] * s + P.n[1] * d]
    const quadr = (s0: number, s1: number, d0: number, d1: number): P2[] => [at(s0, d1), at(s1, d1), at(s1, d0), at(s0, d0)]
    const room = quadr(0, 20.2, -2.9, 0)
    prism(W, room, BASE, 19.95, { top: false, skip: (p) => p === room[0] })
    facade(W, P, box4(-m, 20.2 - m, BASE, 19.95), [{ q: box4(5.7 - m, 7.5 - m, 17.5, 19.6), deep: 0.25, fill: b.win }, { q: box4(11.6 - m, 19.8 - m, PLAZA + 0.1, 18.8), deep: 0.25, fill: b.win }])
    prism(W, quadr(20.2, 27.8, -2.9, 0), 18.85, 19.95, { bottom: true, top: false }); prism(W, quadr(27.5, 27.8, -2.9, 0), BASE, 18.9, { top: false })
    prism(W, quadr(0, 9, -2.9, 0), 19.9, 20.25, { bottom: true }); prism(W, [at(9, 0.05), at(12, 1.2), at(L + 1.6, 1.2), at(L + 1.6, -2.9), at(9, -2.9)], 19.9, 20.25, { bottom: true })
    slab(W, at(0, 0), at(24.8, 0), 0.3, 20.2, 21.15); rail(b, [at(24.8, 0), at(24.8, 1.1), at(L + 1.4, 1.1)], 20.25, 0.95); rail(b, [at(0.2, -2.8), at(L, -2.8)], 20.25, 0.95)
    grille(b, P, 24 - m, 27.5 - m, PLAZA + 0.1, 18.85, -0.12)
    if (D) {
      for (const s of [11.6, 16.2, 19.8]) rod(b.dark, [...at(s, -0.12), PLAZA], [...at(s, -0.12), 18.8], 0.06)
      word(b.dark, 'ESBALUARD', 21.3 - m, false, 19.2, 0.42, P, 0)
      const q = box4(21.1 - m, 25.2 - m, 19.02, 19.07); sheet(b.dark, q, [], P.at(0.09), P.N); rim(b.dark, q, P, 0.09, -0.02, false)
    } }

  // slab beside the gate, bridge across the gate, steel leaves under it
  slab(W, [3.6, 33.2], [9, 35.6], 0.4, BASE, 24)
  prism(W, [[0.4, 32.4], [3.3, 33.5], [9, 36.02], [14.6, 37.25], [15.4, 38], [3.2, 35.45], [0.2, 34.6]], 20, 20.3, { bottom: true })
  rail(b, [[9.1, 36.12], [14.5, 37.32]], 20.3, 0.95)
  { const P = plane([9, 36.2], [14.6, 37.35]); grille(b, P, -2.85, -1.35, PLAZA + 0.1, 20.05, 0); grille(b, P, 1, 2.6, PLAZA + 0.1, 20.05, 0) }

  // sign wall north of the gate
  { const P = plane([18.6, 40.55], [2.7, 37.8]), m = P.l / 2, s0 = 10.6 - m, s1 = m + 1.7, d = 0.8, q = box4(s0, s1, BASE, 20.25)
    sheet(W, q, [], P.at(d), P.N); sheet(W, q, [], P.at(0.1), [-P.N[0], -P.N[1], 0]); rim(W, q, P, d, 0.1, false)
    if (D) {
      const l = s0 + 0.45, r = l + 6.1, c = 0.5
      word(b.dark, 'ESBALUARD', r, true, 19.45, c, P, d); word(b.dark, 'MUSEU', l, false, 18.75, c, P, d); word(b.dark, "D'ART", r, true, 18.75, c, P, d)
      word(b.dark, 'CONTEMPORANI', l, false, 18.05, c * 0.955, P, d); word(b.dark, 'DE', l, false, 17.35, c, P, d); word(b.dark, 'PALMA', l + 1.1, false, 17.35, c, P, d)
      strokes(b.dark, [[[r - 0.5, 17.1], [r, 16.6]], [[r - 0.45, 16.6], [r, 16.6], [r, 17.05]]], { width: 0.08, depth: 0.08, place: (x, y, w) => P.at(d + w)(x, y) })
    } }

  // north stair, along the rampart up to the gate wall
  slab(W, [12.6, 39.9], [13.3, 51.6], -0.35, BASE, 20.6, 17.4); prism(W, [[15.7, 39.9], [18.8, 40.5], [14.2, 60.2], [13.4, 60.2], [15.2, 52]], BASE, 20.4, { bottom: true })
  flight(b, [13.4, 51.9], [12.8, 41], -2.3, FORE - 0.4, 19.4, 21)
  prism(W, [[12.7, 39.6], [15.9, 40.1], [15.8, 41.1], [12.7, 41.1]], BASE, 19.4)
  if (D) { rod(b.dark, [15.05, 51.2, 17.3], [15.5, 41.4, 20.3], 0.04); const top: V3[] = [[13.7, 59.9, 21.4], [15.4, 51.9, 21.4], [15.9, 41, 21.4]]; for (const i of [0, 1]) { rod(b.dark, top[i], top[i + 1], 0.035); for (const f of [0, 0.34, 0.67, 1]) { const x = top[i][0] + (top[i + 1][0] - top[i][0]) * f, y = top[i][1] + (top[i + 1][1] - top[i][1]) * f; rod(b.dark, [x, y, 20.35], [x, y, 21.4], 0.03) } } }

  // south stair: up beside the front wall to the bridge, back behind the tall wall, and round to the rampart
  slab(W, st(0, 0), st(12.4, 0), 0.4, BASE, 21.35, 18.1)
  prism(W, [st(0.2, 0.3), st(2.2, 0.3), st(2.2, 3), st(0.2, 2.7)], BASE, 20.3)
  flight(b, st(11.9, 3), st(2.1, 3), -2.65, PLAZA, 20.3, 24)
  const T = plane(st(0.4, 3), st(7.4, 3)), m = T.l / 2, door = box4(0.75 - m, 1.75 - m, 20.32, 22.6)
  { const ring: P2[] = [st(0.4, 3), st(7.4, 3), st(7.4, 3.4), st(0.4, 3.4)], h = (s: number) => 23.9 + (0.3 * s) / 7
    prism(W, ring, BASE, (q) => h((q[0] - ring[0][0]) * T.u[0] + (q[1] - ring[0][1]) * T.u[1]), { bottom: true, skip: (p) => p === ring[0] })
    facade(W, T, [[-m, BASE], [m, BASE], [m, h(7)], [-m, h(0)]], [{ q: door, deep: 0.2, fill: b.dark }]) }
  prism(W, [st(0.4, 3.35), st(7, 3.35), st(7, 6.4), st(2.4, 6.4), [18.7, 40.4], [18.2, 38.9]], BASE, 20.29)
  flight(b, st(1.4, 4.7), st(6.7, 4.7), 1.25, 20.3, 22.9, 15)
  prism(W, [st(6.6, 3), st(7.4, 3), [29, 31.6], [26.4, 37], st(6.6, 6.5)], BASE, 22.9)
  flight(b, st(6.7, 6.4), st(2.6, 6.4), -1.45, 22.9, 25.5, 15)
  slab(W, st(2.2, 4.75), st(6.6, 4.75), 0.3, BASE, 26.4, 23.9)
  prism(b.stone, [st(2.6, 4.9), st(2.6, 6.3), st(7.2, 6.3), [26.4, 37], [24.1, 42.4], [19.1, 42.6], [18.3, 40.5], [18.1, 38.9]], BASE, 25.42)
  rail(b, [st(7.5, 3.15), [28.6, 31.95]], 22.9, 0.95)
  if (D) {
    const p = (s: number, z: number): V3 => [...st(s, 2.8), z]
    rod(b.dark, p(2.6, 21.2), p(11.7, 17.7), 0.035); for (const s of [8.4, 10, 11.6]) rod(b.dark, p(s, 16.4), p(s, 21.2 - (s - 2.6) * 0.385), 0.03)
  }

  // the two café pavilions on the terrace and the glass porch at the arch
  const cafe: P2[][] = [[[-5.7, -27.8], [-2.8, -31.6], [5.2, -26.6], [2.3, -22.7]], [[-8, -38.4], [-5.3, -42.6], [3, -37.6], [0.3, -33.5]], [[-1.6, -30.7], [-2.4, -35], [0.3, -33.4], [0.9, -29.2]]]
  cafe.forEach((r, i) => {
    prism(b.win, offset(r, 0.25), PLAZA - 0.1, 19.35, { top: false }); prism(b.stone, r, 19.25 + i * 0.04, 19.6 - i * 0.12, { bottom: true })
    if (D && i < 2) for (let e = 0; e < 4; e++) { const q = offset(r, 0.2), p0 = q[e], p1 = q[(e + 1) % 4], k = Math.round(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 2.4); for (let j = 0; j < k; j++) { const c = mix(p0, p1, j / k); rod(b.white, [c[0], c[1], PLAZA - 0.05], [c[0], c[1], 19.3], 0.07) } }
  })
  prism(b.glass, [[2.4, -22.4], [4.9, -26.2], [6.3, -25.3], [3.9, -19.4], [1, -19.8]].map((q): P2 => [q[0], q[1]]), PLAZA + 0.1, 19.5, {})
}

function build(detail: boolean) {
  setBase(BASE)
  const b: B = { stone: new Part(), white: new Part(), pave: new Part(), dark: new Part(), win: new Part(), glass: new Part(), D: detail }
  bastion(b); museum(b)
  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.55)
  return [
    { part: b.stone, material: STONE }, { part: b.white, material: { ...finish('white-concrete', 0xefebe2), floodlight: lit } }, { part: b.pave, material: finish('mallorca-paving', 0xd9d2c4) },
    { part: b.dark, material: finish('dark-steel', 0x565350) }, { part: b.win, material: PALETTE.window }, { part: b.glass, material: { name: 'glass', color: 0x9dbcbc, roughness: 0.2, opacity: 0.4, doubleSided: true } },
  ] as { part: Part; material: MaterialSpec }[]
}
if (import.meta.main) await save('mallorca-es-baluard', 'Es Baluard Museu', build)
