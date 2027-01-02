/**
 * Schokoladenmuseum with the old customs house (Hafenzollamt), Rheinauhafen,
 * Köln. Original procedural geometry, CC0-1.0.
 *
 * The Prussian customs house of 1898 with the chocolate museum of 1993 built
 * round it: a ship moored at the tip of the peninsula.
 *
 * One building, not two: a glass bridge building, two galleries high and shut
 * from the ground to its roof, runs from the new hall into the customs house
 * (aerial 2017, "8878", "Eingang Koeln2007"), the glasshouse is built onto its
 * yard side, and a glass stair joins its gable to the terrace building
 * ("Dach 7148"). OSM draws three outlines that share nodes at these joints;
 * the state's LoD2 model has the whole group as one building. The swing
 * bridge and the Malakoffturm stand apart and are not in this model.
 *
 * Identity, in order (with the photo that shows it):
 *  1. the new museum: two rings of offices with raking glass, set off like the
 *     decks of a ship, round a glass hall (48986429708, 8878, aerial 2017);
 *  2. the two curved white shells of the lift tower (same photos);
 *  3. the sandstone customs house: steep zinc hip over the high block, glass
 *     north gable, two stair towers, pointed ground floor windows (3075, 3078,
 *     0988, "Dach 7148");
 *  4. the terrace building: leaning glass bow, white flanks with portholes and
 *     long stairs, louvres to the Rhine, four octagonal rooflights (7423, 1818,
 *     "Schokoladenmuseum koeln", 48986429708);
 *  5. the glasshouse cube under its tube truss (3075, 3078);
 *  6. the slatted glass canopy, the low hall and its stone wall (Eingang
 *     Koeln2007), and the lettering on both flanks (aerial 2017, 0988).
 *
 * Frame: x to the Rhine, y north along the peninsula, z up, metres; bearing
 * 348.4, from the customs house in OSM. Heights in the code are over the quay.
 *
 * LIFT: the building stands on a quay 5.4 m above the edge of the water, and
 * the map's terrain (Mapterhorn) slopes from the quay to the water under the
 * north end. The map sets y = 0 under the lowest ground below the plan, so
 * the quay is raised by LIFT inside the model and every outer wall runs
 * straight down to y = 0. Without terrain the walls look 5.6 m too tall.
 *
 * Measured
 *  - plan: OSM (ODbL) way/334606061, 205988508, 369375842 and their parts. The
 *    two office rings are arcs of true circles (fit within 0.1 m);
 *  - heights: Geobasis NRW surface model (1 m), roof lines, rooflights and rims:
 *    orthophoto (0.1 m), dl-de/zero-2-0,
 *    https://www.opengeodata.nrw.de/produkte/geobasis/. Over the quay: high
 *    block 24.6 m, long wing 18.3, office rings 16.2 and 12.5, tower shells
 *    21.4 and 23.6, terrace 8.9, glasshouse truss 13.6. OSM's heights are up
 *    to 6 m lower and were not used.
 * Scaled from photos: storeys, windows, mouldings, mullions, louvres, portholes,
 * canopy, railings, lettering. The yard side plaza lies 1.4 m over the quay.
 * Estimated: the south wall of the customs house (behind the bridge), the
 * interiors seen through glass, the inner faces of the shells, how far the
 * canopy rises. Invented: which offices have their blinds down.
 *
 * The canopy is missing in the 2017 aerial, but is there in 2007, 2014, the
 * current orthophoto and the night photo. The lettering is the present one;
 * older photos show Lindt boards. It is dark by day and lit at night, so it
 * is `window`; the small "Lindt" line under it is left out.
 * Left out: the golden bunny, flags, parasols, market stalls, air conditioning
 * units, plants in the glasshouse, the fan of steps in the plaza, carved
 * ornament, joints of the white cladding.
 *
 * Photos (Wikimedia Commons)
 *  - dronepicr, CC BY 2.0: "Schokoladenmuseum Köln Luftbild (33881551611)",
 *    "Schokoladenmuseum Köln, Deutschland (48986429708)"
 *  - Raimond Spekking, CC BY-SA 4.0: "Imhoff-Schokoladenmuseum, Köln-0988",
 *    "Riesenrad Schokoladenmuseum, Rheinauhafen Köln-8878", "Hafenzollamt Köln -
 *    Schokoladenmuseum-3075", "Imhoff-Schokoladenmuseum, nordwestliche Seite mit
 *    Glasfassade und Aussichtsplattform-7423", "Rheinauhafen Köln - Drehbrücke
 *    und Schokoladenmuseum", "Schokoladenmuseum Köln mit Riesenrad,
 *    Rheinauhafen, Rhein - Luftaufnahme-0143"; CC BY-SA 3.0: "Hafenzollamt Köln -
 *    Schokoladenmuseum-3078"
 *  - Dietmar Rabich, CC BY-SA 4.0: "Köln, Schokoladenmuseum -- 2014 -- 1818"
 *  - Bin im Garten, CC BY-SA 3.0: "Imhoff-Schokoladenmuseum Dach 7148"
 *  - VollwertBIT, CC BY-SA 2.5: "Schokoladenmuseum Eingang Koeln2007"
 *  - Mkill, CC BY 2.5: "Schokoladenmuseum koeln"
 *  - CEphoto, Uwe Aranas, CC BY-SA 3.0: "Cologne Germany Chocolate-Museum-01"
 *  - Jorge Franganillo, CC BY 4.0: "Schokoladenmuseum Köln", "Schokoladenmuseum
 *    Köln (55701124582)", "Cologne Am Schokoladenmuseum (55693300455)" (night)
 */
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'cologne-schokoladenmuseum'
/** The quay over y = 0 (see the header). */
const LIFT = 5.65
const F = -LIFT // foot of every outer wall
const PLAZA = 1.4 // the raised plaza on the harbour side
type P2 = [number, number]
type Pt3 = [number, number, number]

// ================ surfaces: s left to right seen from outside, t up, d out
type Surf = (s: number, t: number, d: number) => V3
/** Upright wall from a to b, seen from its right hand side; t = height. */
const wall = (a: P2, b: P2): Surf => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return (s, t, d) => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, t]
}
/** A leaning round wall: s is the angle (radians, counter-clockwise), upright below z = 0. */
const cone = (c: P2, r: number, lean: number): Surf => (s, t, d) => { const q = r - lean * Math.max(0, t) + d; return [c[0] + q * Math.cos(s), c[1] + q * Math.sin(s), t] }
/** A plane through a (origin), b (to its right) and c (up it). */
const plane = (a: V3, b: V3, c: V3): Surf => {
  const u = unit(sub(b, a)), n = unit(cross(u, sub(c, a))), v = cross(n, u)
  return (s, t, d) => [0, 1, 2].map((k) => a[k] + u[k] * s + v[k] * t + n[k] * d) as V3
}
const flatUp: Surf = (s, t, d) => [s, t, d]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const len2 = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mix2 = (a: P2, b: P2, t: number): P2 => [mix(a[0], b[0], t), mix(a[1], b[1], t)]

const rect = (p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d = 0) => { if (s1 - s0 > 1e-4 && t1 - t0 > 1e-4) p.quad(f(s0, t0, d), f(s1, t0, d), f(s1, t1, d), f(s0, t1, d)) }
/** A box on a surface, without its back ('k' in `also` adds it); `skip` leaves out l, r, b, t. */
function bar(p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d0: number, d1: number, skip = '', also = '') {
  rect(p, f, s0, s1, t0, t1, d1)
  if (!skip.includes('l')) p.quad(f(s0, t0, d0), f(s0, t0, d1), f(s0, t1, d1), f(s0, t1, d0))
  if (!skip.includes('r')) p.quad(f(s1, t0, d1), f(s1, t0, d0), f(s1, t1, d0), f(s1, t1, d1))
  if (!skip.includes('b')) p.quad(f(s0, t0, d0), f(s1, t0, d0), f(s1, t0, d1), f(s0, t0, d1))
  if (!skip.includes('t')) p.quad(f(s0, t1, d1), f(s1, t1, d1), f(s1, t1, d0), f(s0, t1, d0))
  if (also.includes('k')) p.quad(f(s1, t0, d0), f(s0, t0, d0), f(s0, t1, d0), f(s1, t1, d0))
}
/** Triangles of a simple counter-clockwise polygon. */
function ears(q: P2[]): [number, number, number][] {
  const ix = q.map((_, i) => i), out: [number, number, number][] = []
  const area = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (ix.length > 3) {
    let best = -1, worst = -1
    for (let i = 0; i < ix.length; i++) {
      const [a, b, c] = [ix[(i + ix.length - 1) % ix.length], ix[i], ix[(i + 1) % ix.length]], A = area(q[a], q[b], q[c])
      if (A <= 1e-9) { if (Math.abs(A) <= 1e-9) { best = i; break } continue }
      if (ix.some((k) => k !== a && k !== b && k !== c && area(q[a], q[b], q[k]) >= -1e-9 && area(q[b], q[c], q[k]) >= -1e-9 && area(q[c], q[a], q[k]) >= -1e-9)) continue
      const w = A / Math.max(len2(q[a], q[b]), len2(q[b], q[c]), len2(q[c], q[a])) ** 2
      if (w > worst) { worst = w; best = i }
    }
    if (best < 0) throw new Error('polygon does not close')
    const n = ix.length, a = ix[(best + n - 1) % n], b = ix[best], c = ix[(best + 1) % n]
    if (Math.abs(area(q[a], q[b], q[c])) > 1e-9) out.push([a, b, c])
    ix.splice(best, 1)
  }
  out.push([ix[0], ix[1], ix[2]])
  return out
}
/** A polygon (s, t), counter-clockwise from outside, on a surface at d. */
const poly = (p: Part, f: Surf, q: P2[], d = 0, down = false) => { for (const [a, b, c] of ears(q)) { const v = [a, b, c].map((i) => f(q[i][0], q[i][1], d)); down ? p.tri(v[0], v[2], v[1]) : p.tri(v[0], v[1], v[2]) } }
/** The same with sides from d0 to d1; `back` closes it behind. */
function plate(p: Part, f: Surf, q: P2[], d0: number, d1: number, back = false, side = p) {
  poly(p, f, q, d1); if (back) poly(p, f, q, d0, true)
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; side.quad(f(a[0], a[1], d0), f(b[0], b[1], d0), f(b[0], b[1], d1), f(a[0], a[1], d1)) })
}
/** An outline moved out by d. */
function grow(o: P2[], d: number): P2[] {
  const n = o.length, N = o.map((a, i) => { const b = o[(i + 1) % n], l = len2(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
  return o.map((a, i) => { const m = N[(i + n - 1) % n], k = N[i], c = 1 + m[0] * k[0] + m[1] * k[1]; return [a[0] + ((m[0] + k[0]) * d) / c, a[1] + ((m[1] + k[1]) * d) / c] })
}
/** A closed moulding along an outline from d0 to d1; `only` picks edges. */
function ring(p: Part, o: P2[], d0: number, d1: number, z0: number, z1: number, only?: number[], skip = '') {
  const a = grow(o, d0), b = grow(o, d1), n = o.length, v = (q: P2, z: number): V3 => [q[0], q[1], z]
  for (let i = 0; i < n; i++) {
    if (only && !only.includes(i)) continue
    const j = (i + 1) % n
    p.quad(v(b[i], z0), v(b[j], z0), v(b[j], z1), v(b[i], z1))
    if (!skip.includes('t')) p.quad(v(b[i], z1), v(b[j], z1), v(a[j], z1), v(a[i], z1))
    if (!skip.includes('b')) p.quad(v(a[i], z0), v(a[j], z0), v(b[j], z0), v(b[i], z0))
    if (skip.includes('k')) p.quad(v(a[j], z0), v(a[i], z0), v(a[i], z1), v(a[j], z1)) // the inner side
    if (only) {
      if (!only.includes((i + n - 1) % n)) p.quad(v(a[i], z0), v(b[i], z0), v(b[i], z1), v(a[i], z1))
      if (!only.includes(j)) p.quad(v(b[j], z0), v(a[j], z0), v(a[j], z1), v(b[j], z1))
    }
  }
}
const sides = (p: Part, o: P2[], z0: number, z1: number, only?: number[]) => o.forEach((a, i) => { if (!only || only.includes(i)) rect(p, wall(a, o[(i + 1) % o.length]), 0, len2(a, o[(i + 1) % o.length]), z0, z1) })
const ngon = (c: P2, r: number, n: number, a0 = 0): P2[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos(a0 + (2 * Math.PI * i) / n), c[1] + r * Math.sin(a0 + (2 * Math.PI * i) / n)])
/** An open path moved out by d to its right hand side, mitred at the bends. */
function shift(o: P2[], d: number): P2[] {
  const N = o.slice(1).map((b, i) => { const a = o[i], l = len2(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
  return o.map((a, i) => { const m = N[Math.max(0, i - 1)], k = N[Math.min(N.length - 1, i)], c = 1 + m[0] * k[0] + m[1] * k[1]; return [a[0] + ((m[0] + k[0]) * d) / c, a[1] + ((m[1] + k[1]) * d) / c] })
}
/** A moulding along an open path, closed all round. */
function strip(p: Part, o: P2[], d0: number, d1: number, z0: number, z1: number) {
  const a = shift(o, d0), b = shift(o, d1), v = (q: P2, z: number): V3 => [q[0], q[1], z]
  for (let i = 0; i + 1 < o.length; i++) {
    const j = i + 1
    p.quad(v(b[i], z0), v(b[j], z0), v(b[j], z1), v(b[i], z1)); p.quad(v(b[i], z1), v(b[j], z1), v(a[j], z1), v(a[i], z1))
    p.quad(v(a[i], z0), v(a[j], z0), v(b[j], z0), v(b[i], z0)); p.quad(v(a[j], z0), v(a[i], z0), v(a[i], z1), v(a[j], z1))
  }
  const e = o.length - 1
  p.quad(v(a[0], z0), v(b[0], z0), v(b[0], z1), v(a[0], z1)); p.quad(v(b[e], z0), v(a[e], z0), v(a[e], z1), v(b[e], z1))
}
/** Points at even steps along a path. */
function even(path: P2[], n: number): P2[] {
  const L = [0]; for (let i = 1; i < path.length; i++) L.push(L[i - 1] + len2(path[i - 1], path[i]))
  return Array.from({ length: n + 1 }, (_, k) => { const s = (L[L.length - 1] * k) / n; let i = 1; while (i < path.length - 1 && L[i] < s) i++; return mix2(path[i - 1], path[i], (s - L[i - 1]) / (L[i] - L[i - 1])) })
}
/** Where the line s (first coordinate) crosses a polygon: from the lowest to the highest t. */
function span(q: P2[], s: number): P2 | null {
  const t: number[] = []
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; if ((a[0] - s) * (b[0] - s) < 0) t.push(mix(a[1], b[1], (s - a[0]) / (b[0] - a[0]))) })
  return t.length < 2 ? null : [Math.min(...t), Math.max(...t)]
}

function build(hi: boolean) {
  const stone = new Part(), plaster = new Part(), white = new Part(), roof = new Part(), win = new Part(), glass = new Part()

  // ================ windows
  /** Outline of an opening: 'r' square head, 'a' pointed, 'o' round; counter-clockwise from the lower left. */
  const head = (w: number, h: number, k: string, g = 0): P2[] => {
    const a = w / 2 + g, n = hi ? 4 : 2, o: P2[] = [[-a, 0], [a, 0]]
    if (k === 'r') return [...o, [a, h + g], [-a, h + g]]
    const rise = k === 'a' ? w * 0.72 : w / 2, sp = h - rise
    for (let i = 0; i <= 2 * n; i++) {
      const u = i / n - 1, m = 1 - Math.abs(u) // right spring to apex to left spring
      if (k === 'o') { const q = (Math.PI * i) / (2 * n); o.push([a * Math.cos(q), sp + (rise + g) * Math.sin(q)]) }
      else { const q = (m * Math.PI) / 3; o.push([(u <= 0 ? 1 : -1) * (-a + 2 * a * Math.cos(q)), sp + ((rise + g) * Math.sin(q)) / Math.sin(Math.PI / 3)]) }
    }
    return o
  }
  const at = (f: Surf, s: number, t: number): Surf => (x, y, d) => f(s + x, t + y, d)
  /** One window: a raised surround with the pane set back in it, and a cross of bars. */
  function pane(f0: Surf, s: number, t: number, w: number, h: number, k = 'r', frame: Part = stone, cross = 1, sink = 0) {
    const f = at(f0, s, t), q = head(w, h, k)
    if (!hi) { plate(win, f, q, 0, 0.08); return }
    poly(win, f, q, 0.06)
    const g = 0.17, o = head(w, h, k, g), D = 0.17
    for (let i = 1; i < q.length; i++) { // jambs and head
      const j = (i + 1) % q.length, a = q[i], b = q[j], c = o[i], e = o[j]
      if (len2(a, b) < 1e-5) continue
      frame.quad(f(...c, D), f(...e, D), f(...b, D), f(...a, D))
      frame.quad(f(...c, sink), f(...e, sink), f(...e, D), f(...c, D))
      frame.quad(f(...b, 0), f(...a, 0), f(...a, D), f(...b, D))
    }
    bar(frame, f, -w / 2 - g - 0.05, w / 2 + g + 0.05, -0.16, 0, sink, 0.24)
    if (!cross) return
    const top = k === 'r' ? h : h - 0.12
    bar(roof, f, -0.05, 0.05, 0, top, 0.06, 0.13, 'b')
    const y = k === 'r' ? h * 0.6 : h - w * (k === 'a' ? 0.72 : 0.5)
    bar(roof, f, -w / 2, w / 2, y - 0.05, y + 0.05, 0.06, 0.125, 'lr')
  }

  // ================ sloping roofs of the customs house
  /** A roof face: its eave first, counter-clockwise from outside; standing seams in the detail model. */
  const steps = new Map<Surf, number>()
  function face(q: V3[], seams = true): Surf {
    const f = plane(q[0], q[1], q[2]), u = unit(sub(q[1], q[0])), o = f(0, 0, 0), v = sub(f(0, 1, 0), o)
    const g = q.map((p) => [dot(sub(p, o), u), dot(sub(p, o), v)] as P2)
    poly(roof, f, g)
    if (hi && seams) {
      const n = Math.round(g[1][0] / 1.05); steps.set(f, g[1][0] / n)
      for (let i = 1; i < n; i++) { const s = (g[1][0] * i) / n, r = span(g, s); if (r && r[1] - r[0] > 0.6) bar(roof, f, s - 0.03, s + 0.03, r[0] + 0.02, r[1] - 0.12, 0, 0.07, 'b') }
    }
    return f
  }
  /** A rooflight on a roof face. */
  const light = (f: Surf, s0: number, t: number, w = 0.95, h = 1.35) => {
    // moved by up to 16 cm, so that no side of the frame lies on a seam
    const p = steps.get(f) ?? 0, off = (x: number) => Math.min(...[-1, 1].flatMap((m) => [w / 2 - 0.05, w / 2, w / 2 + 0.05].flatMap((e) => [-0.03, 0.03].map((k) => { const u = x + m * e - k; return Math.abs(u - Math.round(u / p) * p) }))))
    const s = hi && p ? s0 + ([0, 0.04, -0.04, 0.08, -0.08, 0.12, -0.12, 0.16, -0.16].find((d) => off(s0 + d) > 0.036) ?? 0) : s0
    if (!hi) { bar(win, f, s - w / 2, s + w / 2, t, t + h, 0, 0.1, 'b'); return }
    bar(win, f, s - w / 2, s + w / 2, t, t + h, 0, 0.14)
    for (const x of [-1, 1]) bar(white, f, s + (x * w) / 2 - 0.05, s + (x * w) / 2 + 0.05, t - 0.05, t + h + 0.05, 0, 0.21)
    for (const y of [t - 0.05, t + h - 0.05]) bar(white, f, s - w / 2 + 0.05, s + w / 2 - 0.05, y, y + 0.1, 0, 0.21, 'lr')
  }

  // ================ customs house, 1898
  const BASE = 1.35, STR = 6.3
  const wing: P2[] = [[-11.7, -14.2], [6.2, -14.2], [6.2, 12], [-3.7, 12], [-3.7, -4.25], [-11.7, -4.25]] // south block and long wing
  const block: P2[] = [[-10.9, 11.6], [6.8, 11.6], [6.8, 22.2], [-10.9, 22.2]] // the high block
  const north: P2[] = [[3.4, 22], [3.4, 31.9], [-7.4, 31.9], [-7.4, 22]] // three walls of the gabled north wing
  const ne: P2[] = [[3.2, 22], [6.5, 22], [6.5, 24.1], [5.1, 25.4], [3.2, 25.4]], nw: P2[] = [[-7.2, 25.4], [-9.2, 25.4], [-10.6, 24.1], [-10.6, 22], [-7.2, 22]]
  const bay: P2[] = [[6, -8.8], [7.7, -8.8], [7.7, -3], [6, -3]]
  const plinth = (o: P2[], only?: number[]) => { ring(roof, o, -0.05, 0.14, F, BASE, only, 'b'); if (hi) ring(stone, o, -0.05, 0.09, BASE, BASE + 0.18, only, 'b') }
  plinth(wing, [0, 1, 3, 4, 5]); plinth(block, [1, 2, 3, 0]); plinth(north, [0, 1, 2]); plinth(ne, [1, 2, 3]); plinth(nw, [0, 1, 2]); plinth(bay, [0, 1, 2])
  sides(stone, wing, BASE, 11, [0, 1, 3, 4, 5])
  for (const [o, e, top] of [[block, [0, 1, 2, 3], 15.3], [north, [0, 1, 2], 15.3], [ne, [1, 2, 3], 15.2], [nw, [0, 1, 2], 15.2]] as [P2[], number[], number][]) {
    sides(stone, o, BASE, STR, e); sides(plaster, o, STR, top, e)
    ring(stone, o, -0.05, 0.14, STR - 0.02, STR + 0.24, e)
  }
  sides(plaster, bay, BASE, 11.5, [0, 1, 2]); poly(roof, flatUp, [[5.2, -8.8], [7.7, -8.8], [7.7, -3], [5.2, -3]], 11.45)
  ring(plaster, bay, -0.2, 0.2, 11.2, 11.75, undefined, 'k')
  if (hi) ring(stone, wing, -0.05, 0.14, STR - 0.02, STR + 0.2, [0, 1, 5])
  ring(stone, wing, -0.05, 0.2, 10.35, 10.72, [0, 1, 3, 4, 5]) // cornice
  if (hi) ring(plaster, block, -0.05, 0.16, 14.15, 14.4, [1, 2, 3]); ring(plaster, block, -0.05, 0.22, 14.7, 14.97)
  ring(plaster, north, -0.05, 0.2, 14.78, 15.04, [0, 2])
  for (const o of [ne, nw]) { poly(roof, flatUp, o, 14.6); ring(plaster, o, -0.25, 0.12, 14.7, 15.25, undefined, 'k'); if (hi) ring(plaster, o, -0.05, 0.1, 13.4, 13.6, o === ne ? [1, 2, 3] : [0, 1, 2]) }

  // roofs: long wing and south block, one ridge height
  const e0 = 10.7, r0 = 18.3
  face([[-11.9, -14.4, e0], [6.4, -14.4, e0], [1.25, -9.25, r0], [-6.75, -9.25, r0]])
  const south = plane([-11.9, -14.4, e0], [6.4, -14.4, e0], [1.25, -9.25, r0])
  const east = face([[6.4, -14.4, e0], [6.4, 12, e0], [1.25, 13.4, r0], [1.25, -9.25, r0]])
  const west = face([[-3.9, 12, e0], [-3.9, -4.1, e0], [1.25, -9.25, r0], [1.25, 13.4, r0]])
  face([[-3.9, -4.1, e0], [-11.9, -4.1, e0], [-6.75, -9.25, r0], [1.25, -9.25, r0]])
  face([[-11.9, -4.1, e0], [-11.9, -14.4, e0], [-6.75, -9.25, r0]])
  // the steep hip of the high block
  const e1 = 14.95, r1 = 24.6, a = 5.5
  const bs = face([[-11.1, 11.4, e1], [7, 11.4, e1], [7 - a, 16.9, r1], [-11.1 + a, 16.9, r1]])
  const be = face([[7, 11.4, e1], [7, 22.4, e1], [7 - a, 16.9, r1]])
  const bn = face([[7, 22.4, e1], [-11.1, 22.4, e1], [-11.1 + a, 16.9, r1], [7 - a, 16.9, r1]])
  const bw = face([[-11.1, 22.4, e1], [-11.1, 11.4, e1], [-11.1 + a, 16.9, r1]])
  // north wing: a gable of glass
  const e2 = 15.02, r2 = 22.95, G = 31.9
  const ne2 = face([[3.6, 22.1, e2], [3.6, G + 0.2, e2], [-2, G + 0.2, r2], [-2, 17.5, r2]])
  const nw2 = face([[-7.6, G + 0.2, e2], [-7.6, 22.1, e2], [-2, 17.5, r2], [-2, G + 0.2, r2]])
  {
    const f = wall([3.4, G], [-7.4, G]), c = 5.4, k = (r2 - e2) / 5.6, y = (s: number) => e2 + 0.28 + k * (c - Math.abs(s - c)) - 0.12
    poly(plaster, f, [[0, 15.2], [10.8, 15.2], [c, y(c)]])
    poly(win, f, [[0.3, 15.55], [10.5, 15.55], [c, y(c) - 0.35]], 0.08)
    if (hi) {
      bar(white, f, 0, 10.8, 15.3, 15.6, 0, 0.14)
      for (const s of [c - 2.9, c - 0.95, c + 0.95, c + 2.9]) bar(white, f, s - 0.05, s + 0.05, 15.6, y(s) - 0.15, 0, 0.15, 'b')
      for (const z of [16.4, 18.3, 20.4]) { const w = (y(c) - 0.35 - z) / k; bar(white, f, c - w, c + w, z - 0.05, z + 0.05, 0, 0.14, 'lr') }
    }
    for (const m of [-1, 1]) { // verge boards
      const q: P2[] = m < 0 ? [[-0.2, e2], [0.35, e2 - 0.12], [c, y(c) - 0.45], [c, r2]] : [[c, r2], [c, y(c) - 0.45], [10.45, e2 - 0.12], [11, e2]]
      plate(roof, f, q, 0, 0.2)
    }
    pane(f, 8.7, 10.5, 1.5, 2.3, 'r', plaster)
  }
  // rooflights, as in the orthophoto (positions along the ridge measured there)
  const lights = (f: Surf, l: number[], t: number) => { if (hi) l.forEach((s) => light(f, s, t)); else bar(win, f, l[0] - 0.45, l[l.length - 1] + 0.45, t, t + 1.35, 0, 0.1, 'b') }
  lights(east, [15.9, 17.4, 18.8, 20.1, 21.5, 23, 24.4], 5.3); lights(east, [24.4], 3.2)
  if (hi) lights(east, Array.from({ length: 14 }, (_, i) => 3.8 + i * 1.62), 0.7); else for (const [s0, s1] of [[3.3, 10], [11, 17.6], [18.6, 25.2]]) bar(win, east, s0, s1, 0.7, 2.05, 0, 0.1, 'b')
  lights(west, [1.2, 2.6, 4, 5.4, 6.8, 8.2, 9.6], 6); lights(west, [0.9, 2.4, 3.9, 5.4, 6.9, 8.4, 9.9, 11.4, 12.9], 0.7)
  lights(south, [4, 5.5, 7], 0.9)
  lights(be, [2.7, 4.1], 0.9); lights(be, [7.2, 8.6], 0.9); lights(bw, [2.5, 4], 0.9); light(bw, 3.9, 5.2, 1.2, 1.4)
  light(bn, 4.6, 4, 1.1, 1.4); light(bn, 13.5, 4, 1.1, 1.4); light(bs, 13.6, 5, 0.9, 1.1)
  lights(ne2, [3.6, 5.1, 6.6, 8.1], 0.8); lights(nw2, [2, 3.5, 5, 6.5], 0.8)
  if (hi) for (const y of [-6.2, -5.7, -5.2]) { const o = ngon([-1.6, y], 0.14, 6); sides(white, o, 13.4, 19.4); poly(white, flatUp, o, 19.4) }

  // ---- its windows: ground floor pointed, first floor square, second floor low
  const G0 = 2, G1 = 3, W1 = 6.72, W2 = 10.8
  const eW = wall([6.2, 0], [6.2, 1]), eB = wall([6.8, 0], [6.8, 1]), eY = wall([7.7, 0], [7.7, 1]), eN = wall([3.4, 0], [3.4, 1])
  for (const y of [-11.4, -0.9, 3.8, 8.6]) { pane(eW, y, G0, 1.9, G1, 'a'); pane(eW, y, W1, 1.75, 2.4) }
  pane(eY, -5.9, G0, 1.9, G1, 'a'); pane(eY, -5.9, W1, 1.7, 3.7, 'o')
  for (const y of [13.9, 18.4]) { pane(eB, y, G0, 1.9, G1, 'a'); pane(eB, y, W1, 1.5, 2.35, 'r', plaster); pane(eB, y, W2, 1.5, 1.55, 'r', plaster) }
  pane(eN, 28.4, G0 + 0.2, 1.7, 2.4); pane(eN, 28.4, W1, 1.6, 2.35, 'r', plaster); pane(eN, 28.4, W2, 1.6, 2, 'r', plaster)
  const eC = wall([6.5, 0], [6.5, 1]); if (hi) for (const [z, h] of [[W1, 2.2], [W2, 1.6]]) pane(eC, 23.1, z, 0.7, h, 'r', plaster, 0)
  const wB = wall([-10.9, 0], [-10.9, -1]), wN = wall([-7.4, 0], [-7.4, -1]), wS = wall([-11.7, 0], [-11.7, -1]), wC = wall([-10.6, 0], [-10.6, -1]), wL = wall([-3.7, 0], [-3.7, -1])
  for (const y of [15.75, 19.3]) { pane(wB, -y, G0, 1.45, 2.95, 'a'); pane(wB, -y, W1, 1.4, 2.4, 'r', plaster); pane(wB, -y, W2, 1.35, 1.55, 'r', plaster) }
  pane(wN, -28.2, G0 + 0.2, 1.7, 2.4); pane(wN, -28.2, W1, 1.6, 2.35, 'r', plaster); pane(wN, -28.2, W2, 1.6, 1.95, 'r', plaster)
  if (hi) for (const [z, h] of [[W1, 2.2], [W2, 1.6]]) pane(wC, -23, z, 0.6, h, 'r', plaster, 0)
  for (const y of [-0.5, 3.4]) { pane(wL, -y, G0, 1.5, 2.9, 'a'); if (hi) pane(wL, -y, W1, 1.6, 2.2) }
  // the porch on the south block: a deep pointed arch at the south-west corner
  {
    const q = head(2.7, 3.9, 'o'), f = at(wS, 11.7, PLAZA + 0.05), o = head(2.7, 3.9, 'o', 0.42)
    poly(roof, f, q, 0.15); const f2: Surf = (s, t, d) => f(s, t, d + 0.15)
    for (let i = 1; i < q.length; i++) { const j = (i + 1) % q.length; if (len2(q[i], q[j]) < 1e-5) continue; const [a, b, c, e] = [q[i], q[j], o[i], o[j]]; stone.quad(f(...c, 0.3), f(...e, 0.3), f(...b, 0.3), f(...a, 0.3)); stone.quad(f(...c, 0), f(...e, 0), f(...e, 0.3), f(...c, 0.3)); stone.quad(f(...b, 0), f(...a, 0), f(...a, 0.3), f(...b, 0.3)) }
    bar(roof, f, -1.75, 1.75, -PLAZA - LIFT, 0, 0, 0.75); if (hi) bar(roof, f, -1.75, 1.75, -PLAZA - LIFT, -0.35, 0.75, 1.15, ''), bar(roof, f, -1.75, 1.75, -PLAZA - LIFT, -0.7, 1.15, 1.55)
    pane(f2, -0.2, 0.1, 1.3, 2.5, 'o', stone, 1)
    for (const s of [9.95, 12.6]) pane(wS, s, W1, 1.45, 1.6)
    if (hi) for (const m of [0, 1]) { // corner canopy over the porch
      const g = m ? wall([-11.7, -14.2], [-10, -14.2]) : wall([-11.7, -13], [-11.7, -14.2])
      bar(stone, g, 0, 1.2, 9.2, 10.35, 0, 0.45); bar(stone, g, 0.15, 1.05, 8.7, 9.2, 0, 0.3); bar(stone, g, 0.45, 0.75, 7.1, 8.7, 0, 0.22)
    }
  }
  const sS = wall([-11.7, -14.2], [6.2, -14.2])
  pane(sS, 2.4, W1, 1.5, 2.3); pane(sS, 2.4, G0, 1.5, 2.6); for (const s of [13.4, 16.2]) { pane(sS, s, G0, 1.9, G1, 'a'); pane(sS, s, W1, 1.7, 2.4) }

  // ---- the big stair tower
  {
    const c: P2 = [-10.75, 11.6], n = hi ? 24 : 8, r = 2.95, o = ngon(c, r, n, Math.PI / n), oct = ngon(c, 3.49, 8, Math.PI / 8)
    ring(roof, o, -0.1, 0.14, F, BASE, undefined, 'b'); sides(stone, o, BASE, 15.3)
    for (const [z0, z1, d] of [[BASE, BASE + 0.16, 0.09], [4.55, 4.75, 0.1], [STR, STR + 0.2, 0.1]] as Pt3[]) if (hi) ring(stone, o, -0.05, d, z0, z1, z0 === 4.55 ? undefined : o.map((_, i) => i).filter((i) => Math.abs(i - 11) > 1)) // not across the door and window
    // corbels out to the octagon
    const lo = ngon(c, 2.9, 8, Math.PI / 8)
    lo.forEach((p, i) => { const j = (i + 1) % 8; stone.quad([...p, 14.75], [...lo[j], 14.75], [...oct[j], 15.35], [...oct[i], 15.35]) })
    sides(stone, oct, 15.35, 17.1); if (hi) ring(stone, oct, -0.05, 0.1, 15.35, 15.55); ring(stone, oct, -0.45, 0.12, 17.1, 17.35, undefined, 'bk')
    ring(stone, oct, 0, 0.12, 17.1, 17.12, undefined, 't'); poly(roof, flatUp, grow(oct, -0.4), 17.12)
    const x = c[0] - r * Math.cos(Math.PI / n), flat = wall([x, c[1] + 5], [x, c[1]]) // the west side
    const w: Surf = (s, t, d) => flat(5 + s, t, d)
    for (const [z, h, wd] of [[5.55, 2.3, 1.15], [9.75, 2.15, 1.15], [13, 1.65, 1.1]] as Pt3[]) pane(w, 0, z, wd, h, 'o', stone, 1, -0.2)
    { const q = head(1.5, 2.75, 'o'), g = at(w, 0, PLAZA + 0.05); plate(win, g, q, -0.3, 0.08); if (hi) { const o2 = head(1.5, 2.75, 'o', 0.35); for (const x of [-1.1, 0.75]) stone.quad(g(x, 0, -0.3), g(x + 0.35, 0, -0.3), g(x + 0.35, 0, 0.25), g(x, 0, 0.25))
      for (let i = 1; i < q.length; i++) { const j = (i + 1) % q.length; if (len2(q[i], q[j]) < 1e-5) continue; const [a, b, k, e] = [q[i], q[j], o2[i], o2[j]]; stone.quad(g(...k, 0.25), g(...e, 0.25), g(...b, 0.25), g(...a, 0.25)); stone.quad(g(...k, -0.3), g(...e, -0.3), g(...e, 0.25), g(...k, 0.25)); stone.quad(g(...b, -0.3), g(...a, -0.3), g(...a, 0.25), g(...b, 0.25)) }
      plate(stone, w, [[-1.15, 4.6], [1.15, 4.6], [0.75, 5.25], [-0.75, 5.25]], -0.3, 0.3); bar(roof, g, -0.05, 0.05, 0, 2.7, 0, 0.15); bar(roof, g, -0.75, 0.75, 1.95, 2.05, 0, 0.14, 'lr')
      for (const p of ngon(c, 3.02, 8, Math.PI / 8)) { const k = ngon(p, 0.17, 5, 0.3); sides(stone, k, 12.4, 15.35); poly(stone, flatUp, k, 12.4, true) } } }
    if (hi) { const k: P2[] = [[-11.6, 11], [-10, 11], [-10, 12.4], [-11.6, 12.4]]; sides(white, k, 17, 17.75); poly(win, flatUp, k, 17.75) }
  }
  // ---- the slim stair tower
  {
    const c: P2 = [-12.75, -6.9], r = 2.15, o = ngon(c, r, 8, Math.PI / 8)
    ring(roof, o, -0.1, 0.14, F, BASE, undefined, 'b'); sides(stone, o, BASE, 10.9); sides(plaster, o, 10.9, 15.3)
    if (hi) { ring(stone, o, -0.05, 0.16, 10.7, 10.98); ring(stone, o, -0.05, 0.09, BASE, BASE + 0.16); ring(stone, o, -0.05, 0.08, 10.35, 10.5) }
    if (hi) ring(plaster, o, -0.05, 0.16, 14.3, 14.55); ring(plaster, o, -0.35, 0.1, 15.05, 15.45, undefined, 'k'); poly(roof, flatUp, grow(o, -0.3), 15.1)
    const x = c[0] - r * Math.cos(Math.PI / 8), f = wall([x, 0], [x, -1])
    for (const [z, h] of [[2.7, 1.6], [5.9, 1.5], [9.2, 0.8]]) pane(f, 6.9, z, 0.8, h, 'r', stone, 0)
    pane(f, 6.9, 11.9, 0.8, 1.6, 'r', plaster, 0)
    const m = r * Math.cos(Math.PI / 8), g = wall([c[0] - 1, c[1] - m], [c[0], c[1] - m]); if (hi) for (const [z, h] of [[4.4, 1.5], [7.8, 1.5]]) pane(g, 1, z, 0.7, h, 'r', stone, 0); pane(g, 1, 11.9, 0.7, 1.6, 'r', plaster, 0)
  }

  // ================ glasshouse (Tropenhaus)
  {
    const o: P2[] = [[-13.5, -2.7], [-4.8, -2.7], [-4.8, 7.8], [-13.5, 7.8]], top = 11.6, E = [3, 0, 2], z0 = PLAZA + 0.05
    ring(roof, o, -0.3, 0.1, F, z0, [0, 2, 3], 't'); { const y: P2[] = [[-13.6, -4.6], [-3.7, -4.6], [-3.7, 8.7], [-13.6, 8.7]]; poly(plaster, flatUp, y, z0); sides(roof, y, F, z0, [0, 2]) }
    for (const i of E) {
      const p = o[i], q = o[(i + 1) % 4], l = len2(p, q), f = wall(p, q), n = i === 3 ? 6 : 5
      rect(glass, f, 0, l, z0, top)
      if (hi) for (let k = 1; k < n; k++) bar(white, f, (l * k) / n - 0.04, (l * k) / n + 0.04, z0, top, -0.06, 0.08, 'bt', 'k')
      if (hi) for (let k = 1; k < 6; k++) { const z = mix(z0, top, k / 6); bar(white, f, 0.1, l - 0.1, z - 0.035, z + 0.035, -0.05, 0.07, 'lr', 'k') }
      // the tube truss that carries the roof
      const m = hi ? (i === 3 ? 6 : 5) : 3, w = hi ? 0.075 : 0.12
      for (const z of [top + 0.1, 13.55]) bar(white, f, 0, l, z - w, z + w, -w, w, '', 'k')
      for (let k = 0; k < m; k++) {
        const s0 = (l * k) / m, s1 = (l * (k + 1)) / m, x = (a: P2, b: P2) => { const e = len2(a, b), u: P2 = [((b[1] - a[1]) / e) * w * 0.7, (-(b[0] - a[0]) / e) * w * 0.7]; plate(white, f, [[a[0] - u[0], a[1] - u[1]], [a[0] + u[0], a[1] + u[1]], [b[0] + u[0], b[1] + u[1]], [b[0] - u[0], b[1] - u[1]]], -w * 0.6, w * 0.6, true) }
        if (hi) { x([s0, top + 0.1], [s1, 13.5]); x([s0, 13.5], [s1, top + 0.1]); if (k) bar(white, f, s0 - w, s0 + w, top + 0.1, 13.5, -w, w * 0.9, 'bt', 'k') } else k % 2 ? x([s0, 13.5], [s1, top + 0.1]) : x([s0, top + 0.1], [s1, 13.5])
      }
    }
    for (const [x, y] of o) { const k = ngon([x, y], hi ? 0.2 : 0.24, hi ? 8 : 4, Math.PI / 4); sides(white, k, F, 13.75); poly(white, flatUp, k, 13.75) }
    const f = wall([-4.8, -2.7], [-4.8, 7.8]); rect(glass, f, 0, 10.5, z0, top); bar(white, f, 0, 10.5, 13.47, 13.63, -0.08, 0.08, '', 'k')
    glass.quad([o[0][0], o[0][1], top], [o[1][0], o[1][1], top], [o[2][0], o[2][1], top], [o[3][0], o[3][1], top])
    // the space frame seen from above
    const N = hi ? 5 : 1, b = (p: P2, q: P2, w: number, z: number) => bar(white, wall(p, q), 0.1, len2(p, q) - 0.1, z - w, z + w, -w, w, '', 'k')
    for (let k = 1; k <= N; k++) { const y = mix(-2.7, 7.8, k / (N + 1)), x = mix(-13.5, -4.8, k / (N + 1)); b([-13.5, y], [-4.8, y], hi ? 0.07 : 0.12, 13.4); b([x, -2.7], [x, 7.8], hi ? 0.07 : 0.12, 13.4) }
    if (hi) for (let k = 0; k <= N; k++) for (const m of [0, 1]) { const y0 = mix(-2.7, 7.8, k / 6), y1 = mix(-2.7, 7.8, (k + 1) / 6); b(m ? [-13.4, y0] : [-13.4, y1], m ? [-11.76, y1] : [-11.76, y0], 0.05, 13.25); b(m ? [-6.55, y0] : [-6.55, y1], m ? [-4.9, y1] : [-4.9, y0], 0.05, 13.25) }
    // steps up to it
    const S = hi ? 8 : 4
    for (let k = 0; k < S; k++) { const x1 = -13.4, x0 = -14.7 - k * (2.6 / S), z = PLAZA - (k * PLAZA) / S, q: P2[] = [[x0, -4.6], [x1, -4.6], [x1, 8.7], [x0, 8.7]]; sides(roof, q, k === S - 1 ? F : z - PLAZA / S, z, [0, 2, 3]); poly(roof, flatUp, k ? [[x0, -4.6], [x0 + 2.6 / S, -4.6], [x0 + 2.6 / S, 8.7], [x0, 8.7]] : q, z) }
  }

  // ================ terrace building at the tip of the peninsula
  const T = 8.85, COP = 9.2
  {
    const w0: P2 = [-19.3, 20.7], w1: P2 = [-10.98, 38], W: P2 = [-3.1, 54.4], r0: P2 = [-0.9, 53.4], e1: P2 = [17.3, 58.7], q1: P2 = [14.9, 58.7]
    const base: P2[] = [W, [1.8, 64.8], [2.6, 66.4], [3.4, 67.6], [4.4, 68.6], [5.6, 69.5], [6.9, 70], [8.2, 70.5], [9.8, 70.5], [11.2, 70.3], [12.5, 69.8], [13.9, 69.2], [14.9, 68.2], [15.9, 67.1], [16.6, 65.6], [17.1, 64.2], [17.3, 62.8], [17.4, 60.5], e1]
    const rim: P2[] = [r0, [4, 63.8], [4.9, 65.4], [6, 66.6], [7.5, 67.6], [9.2, 68], [11, 67.8], [12.6, 67], [13.9, 65.7], [14.7, 63.9], [15, 61.8], q1]
    const nb = hi ? 27 : 10, B = even(base, nb), R = even(rim, nb), H = T - 0.35
    const s0 = 1.0, z = (t: number) => t * H
    const at3 = (i: number, t: number, d = 0): V3 => { const a = B[i], b = R[i], p = B[Math.max(0, i - 1)], q = B[Math.min(nb, i + 1)], l = len2(p, q), m = mix2(a, b, t); return [m[0] + ((q[1] - p[1]) / l) * d * -1, m[1] - ((q[0] - p[0]) / l) * d * -1, z(t)] }
    for (let i = 0; i < nb; i++) { // the path runs clockwise from the harbour side, so outside is on its left
      const j = i + 1, k = s0 / H, m = 0.52
      white.quad([...B[j], F], [...B[i], F], [...B[i], 0], [...B[j], 0])
      white.quad(at3(j, 0), at3(i, 0), at3(i, k, 0.1), at3(j, k, 0.1)); white.quad(at3(j, k, 0.1), at3(i, k, 0.1), at3(i, k), at3(j, k))
      glass.quad(at3(j, k), at3(i, k), at3(i, 1), at3(j, 1))
      const beam = (t0: number, t1: number, d: number) => { white.quad(at3(j, t0, d), at3(i, t0, d), at3(i, t1, d), at3(j, t1, d)); white.quad(at3(i, t0, 0), at3(i, t0, d), at3(j, t0, d), at3(j, t0, 0)); white.quad(at3(i, t1, d), at3(i, t1, 0), at3(j, t1, 0), at3(j, t1, d)); white.quad(at3(i, t0, -0.05), at3(j, t0, -0.05), at3(j, t1, -0.05), at3(i, t1, -0.05)) }
      if (hi) beam(m - 0.007, m + 0.007, 0.06)
    }
    { const k = s0 / H, e = (i: number) => [at3(i, 0), at3(i, k), at3(i, k, 0.1)] as [V3, V3, V3], [a, b, c] = e(0), [p, q, o] = e(nb); white.tri(a, c, b); white.tri(a, b, c); white.tri(p, o, q); white.tri(p, q, o) }
    const rib = (i: number, w: number) => { // a mullion up the glass
      const a = at3(i, s0 / H), b = at3(i, 1), t = unit(sub(at3(Math.min(nb, i + 1), 0), at3(Math.max(0, i - 1), 0))), n = unit(cross(sub(b, a), t)), v = (p: V3, x: number, y: number): V3 => [p[0] + t[0] * x + n[0] * y, p[1] + t[1] * x + n[1] * y, p[2] + n[2] * y]
      const c = [[-w, -0.06], [-w, 0.09], [w, 0.09], [w, -0.06]] as P2[]
      c.forEach((p, k) => { const q = c[(k + 1) % 4]; white.quad(v(a, ...q), v(a, ...p), v(b, ...p), v(b, ...q)) })
    }
    if (hi) for (let i = 0; i <= nb; i++) rib(i, 0.045); else for (const i of [0, 5, nb]) rib(i, 0.09)
    // inside: ground floor, gallery, back wall and the chocolate fountain
    const inside = grow([...even(rim, 10)].reverse(), -0.6)
    poly(plaster, flatUp, B.map((p, i) => mix2(p, R[i], 0.13)).reverse(), 0.95)
    { const g: P2[] = [[-1.5, 52.4], [14.9, 52.4], [14.9, 60], [9, 62.5], [2, 58.6]]; poly(plaster, flatUp, g, 4.75); poly(white, flatUp, g, 4.4, true); const o = [g[2], g[3], g[4], g[0]]; for (let i = 0; i < 3; i++) rect(white, wall(o[i], o[i + 1]), 0, len2(o[i], o[i + 1]), 4.4, i ? 5.6 : 4.75) }
    poly(white, flatUp, inside, H - 0.3, true)
    sides(white, [[17.1, 54.2], [-3.2, 54.2]], 0.9, T - 0.4, [0])
    for (const p of [[4.4, 60], [11.6, 61.5]] as P2[]) { const k = ngon(p, 0.22, hi ? 8 : 4); sides(white, k, 0.95, H - 0.3) }
    { const c: P2 = [8.6, 65.4], n = hi ? 12 : 5, L = !hi ? [[1.1, 0.95], [0.6, 1.9], [1.35, 2.3], [0.1, 4.9]] : [[1.1, 0.95], [0.5, 1.3], [0.5, 1.8], [1.35, 2.2], [1.35, 2.35], [0.75, 2.5], [0.95, 3], [0.65, 4], [0.1, 4.9]]; stone.loft(L.map(([r, h]) => ngon(c, r, n).map((p) => [...p, h] as V3))) }
    // long walls: level under the terrace, then down with the stairs
    const CH = 0.32, S1: P2 = [16.9, 17.3], S0: P2 = [13.2, 17.3]
    const f = wall(W, w0), lw = len2(W, w0), k1 = len2(W, w1) // west side, north to south
    poly(white, f, [[0, F], [lw, F], [lw, CH], [k1, COP], [0, COP]])
    const g = wall(S1, [17.2, 58.7]), lg = 41.4, k2 = 19.1
    poly(white, g, [[0, F], [lg, F], [lg, COP], [k2, COP], [0, CH]])
    // the ends of both walls beside the glass front
    { const a = wall(r0, W); poly(white, a, [[0, F], [len2(r0, W), F], [len2(r0, W), COP - 0.1], [0, COP - 0.1]]); const b = wall(e1, q1); poly(white, b, [[0, F], [2.4, F], [2.4, COP - 0.1], [0, COP - 0.1]]); rect(white, wall([17.19, 58.7], e1), 0, 0.11, F, COP - 0.1) }
    // back of the terrace towards the customs house
    const s2: P2 = [-7.7, 36.4], s3: P2 = [-16.1, 19]
    sides(white, [s2, [-1.1, 36.5]], F, COP - 0.1, [0]); sides(white, [[1.2, 36.5], [13.2, 36.5]], F, COP - 0.1, [0])
    sides(white, [[-1.1, 36.5], [1.2, 36.5]], F, T, [0])
    // stairs between sloping cheeks
    for (const [a, b, c, d] of [[w0, s3, s2, w1], [S0, S1, [17.04, 36.4], [13.2, 36.4]]] as P2[][]) { // foot left, foot right, head right, head left (looking up)
      const l = len2(a, d), v = (x: number, y: number, h: number): V3 => { const p = mix2(mix2(a, d, y), mix2(b, c, y), x); return [p[0], p[1], h] }
      const N = hi ? 40 : 1
      for (let i = 0; i < N; i++) { const y0 = i / N, y1 = (i + 1) / N, h0 = y0 * T, h1 = y1 * T
        if (hi) { roof.quad(v(0.11, y0, h0), v(0.89, y0, h0), v(0.89, y0, h1), v(0.11, y0, h1)); roof.quad(v(0.1, y0, h1), v(0.9, y0, h1), v(0.9, y1, h1), v(0.1, y1, h1)) } else roof.quad(v(0.1, y0, h0), v(0.9, y0, h0), v(0.9, y1, h1), v(0.1, y1, h1)) }
      white.quad(v(0, 0, F), v(1, 0, F), v(1, 0, 0), v(0, 0, 0))
      const up = 0.35
      for (const [x0, x1] of [[0, 0.11], [0.89, 1]]) { // cheeks: top, inner side, foot
        white.quad(v(x0, 0, CH), v(x1, 0, CH), v(x1, 1, T + up), v(x0, 1, T + up))
        const xi = x0 ? x0 : x1, q = [v(xi, 0, -0.4), v(xi, 1, T - 0.3), v(xi, 1, T + up), v(xi, 0, CH)]; x0 ? white.quad(q[1], q[0], q[3], q[2]) : white.quad(q[0], q[1], q[2], q[3])
        white.quad(v(x0, 0, F), v(x1, 0, F), v(x1, 0, CH), v(x0, 0, CH)); white.quad(v(x1, 1, T - 0.05), v(x0, 1, T - 0.05), v(x0, 1, T + up), v(x1, 1, T + up))
        if (hi) { // handrail on posts
          const xr = (x0 + x1) / 2, m = 9, wd = 0.03 / len2(a, b), h = (y: number) => CH + y * (T + up - CH) + 0.03
          for (let i = 0; i <= m; i++) { const y = 0.02 + (0.96 * i) / m, y2 = y + 0.05 / l; const c4 = [v(xr - wd, y, h(y) - 0.1), v(xr + wd, y, h(y) - 0.1), v(xr + wd, y2, h(y) - 0.1), v(xr - wd, y2, h(y) - 0.1)]; const t4 = c4.map((p) => [p[0], p[1], p[2] + 1.1] as V3); white.loft([c4, t4]) }
          for (const o of [0.45, 0.95]) { const c4 = (y: number, z: number) => [v(xr - wd, y, h(y) + z), v(xr + wd, y, h(y) + z), v(xr + wd, y, h(y) + z + 0.06), v(xr - wd, y, h(y) + z + 0.06)]; const A = c4(0.015, o), Z = c4(0.99, o); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; white.quad(A[j], A[i], Z[i], Z[j]) } white.quad(A[0], A[1], A[2], A[3]); white.quad(Z[3], Z[2], Z[1], Z[0]) }
        }
      }
      // the inner long side of each stair, seen from the yard
      if (d === w1) white.quad(v(1, 0, F), v(1, 1, F), v(1, 1, T + up), v(1, 0, CH)); else white.quad(v(0, 1, F), v(0, 0, F), v(0, 0, CH), v(0, 1, T + up))
    }
    // the terrace: paving, coping, railing
    const rimR = [...R].reverse(), top: P2[] = [w1, s2, [-1.1, 36.5], [1.2, 36.5], [13.2, 36.5], [13.2, 36.4], [17.04, 36.4], [17.2, 58.7], ...rimR, W]
    poly(roof, flatUp, top, T)
    const cop = (p: P2[], close = false) => { const n = p.length - 1; for (let i = 0; i < n; i++) { const s = wall(p[i], p[i + 1]), l = len2(p[i], p[i + 1]); bar(white, s, 0, l, T - 0.4, COP, -0.5, 0.06, close ? '' : i && i < n - 1 ? 'lr' : '', 'k') } }
    cop([[1.2, 36.5], [13.2, 36.5]]); cop([[17.2, 36.4], [17.2, 58.75], q1]); cop([r0, W, w1]); cop([s2, [-1.1, 36.5]])
    strip(white, rimR, -0.5, 0.06, T - 0.4, COP)
    if (hi) for (const p of [[[1.6, 36.5], [13, 36.5]], [[17, 36.8], [17, 58.4], ...rimR.slice(1, -1), [-1.2, 53.6], [-3.1, 53.9], [-11, 38]], [[-7.5, 36.5], [-1.4, 36.6]]] as P2[][]) {
      for (let i = 0; i + 1 < p.length; i++) {
        const l = len2(p[i], p[i + 1]), s = wall(p[i], p[i + 1]), n = Math.max(1, Math.round(l / 2))
        for (const z of [0.4, 0.95]) bar(white, s, 0, l, COP + z, COP + z + 0.06, -0.27, -0.21, i && i < p.length - 2 ? 'lr' : '', 'k')
        for (let k = i ? 1 : 0; k <= n; k++) { const x = Math.min(l - 0.06, Math.max(0, (l * k) / n - 0.03)); bar(white, s, x, x + 0.06, COP - 0.05, COP + 1, -0.26, -0.2, 'b', 'k') }
      }
    }
    // octagonal rooflights
    for (let i = 0; i < 4; i++) {
      const c: P2 = [8.5, 42.9 + 4.62 * i], o = ngon(c, 2.62, 8, Math.PI / 8), z = T + 0.62
      sides(win, grow(o, hi ? -0.17 : 0.06), T, hi ? z - 0.2 : z - 0.22); if (hi) ring(white, o, -0.4, 0.06, z - 0.22, z, undefined, 'k'); else sides(white, grow(o, 0.06), z - 0.22, z - 0.02)
      if (hi) for (const p of o) { const k = ngon(p, 0.1, 4); sides(white, k, T, z - 0.1) }
      const A: V3 = [...c, z + 0.42]
      const og = hi ? o : grow(o, 0.06); og.forEach((p, k) => { const q = og[(k + 1) % 8], u: V3 = [...p, z - 0.02], v: V3 = [...q, z - 0.02]; win.tri(u, v, A)
        if (hi) { const e = plane(u, v, A), L = len2(p, q), hgt = Math.hypot(2.62 * Math.cos(Math.PI / 8), 0.44); plate(white, e, [[0, 0], [0.16, 0], [L / 2 + 0.05, hgt - 0.12], [L / 2, hgt - 0.02]], 0, 0.08); plate(white, e, [[L - 0.16, 0], [L, 0], [L / 2, hgt - 0.02], [L / 2 - 0.05, hgt - 0.12]], 0, 0.075); bar(white, e, 0.16, L - 0.16, 0, 0.12, 0, 0.08, 'lr') } })
    }
    // harbour side: portholes; river side: louvres
    const hole = (s: number, z: number, r: number) => { const n = hi ? (r > 1 ? 18 : 12) : r > 1 ? 8 : 5, o = ngon([s, z], r, n), i = ngon([s, z], r * 0.86, n); if (!hi) { plate(win, f, o, 0, 0.08); return } poly(win, f, i, 0.06); o.forEach((p, k) => { const j = (k + 1) % n; white.quad(f(...p, 0.15), f(...o[j], 0.15), f(...i[j], 0.15), f(...i[k], 0.15)); white.quad(f(...p, 0), f(...o[j], 0), f(...o[j], 0.15), f(...p, 0.15)); white.quad(f(...i[j], 0), f(...i[k], 0), f(...i[k], 0.15), f(...i[j], 0.15)) }) }
    hole(6.8, 6.1, 1.25); for (const s of [13.2, 15.1, 17, 18.9]) hole(s, 2.9, 0.6)
    const L0 = 19.3, Lw = (41.2 - L0 - 0.3) / 5
    for (let i = 0; i < 5; i++) for (const [z0, z1] of [[0.9, 4.55], [4.75, 8.4]]) {
      const a = L0 + i * Lw + 0.08, b = L0 + (i + 1) * Lw - 0.08
      if (!hi) { if (z0 < 1) bar(roof, g, a, b, 0.9, 8.4, 0, 0.06); continue }
      rect(roof, g, a, b, z0, z1, 0.065)
      for (const x of [a, b - 0.08]) bar(white, g, x, x + 0.08, z0, z1, 0, 0.24)
      for (let k = 0; k < 12; k++) { const z = z0 + ((z1 - z0 - 0.13) * k) / 11; bar(white, g, a + 0.08, b - 0.08, z, z + 0.13, 0.065, 0.2, 'lr') }
    }
    sign(g, 13.1, 2.3, 0.86)
    // the glass stair from the terrace up into the gable
    const x0 = -1.1, x1 = 1.2, y1 = 48.5, h = (y: number) => 14.2 - ((y - 31.9) * 4.35) / 16.6
    const gE = wall([x1, 31.9], [x1, y1]), gW = wall([x0, y1], [x0, 31.9]), l = y1 - 31.9, S = y1 - 36.5
    for (const [f, q] of [[gE, [[0, F], [4.6, F], [4.6, T], [l, T], [l, h(y1)], [0, h(31.9)]]], [gW, [[0, T], [S, T], [S, F], [l, F], [l, h(31.9)], [0, h(y1)]]]] as [Surf, P2[]][]) {
      poly(glass, f, q)
      const e = f === gE, y = (s: number) => (e ? h(31.9 + s) : h(y1 - s)), w = hi ? 0.07 : 0.11
      const sa = e ? 0 : -0.06, sb = e ? l + 0.06 : l; plate(white, f, [[sa, y(sa) - 2 * w], [sb, y(sb) - 2 * w], [sb, y(sb) + 0.09], [sa, y(sa) + 0.09]], -w, w, true)
      for (let i = hi ? 1 : 12; i < 13; i += hi ? 1 : 12) { const s = (l * i) / 13; if (hi) bar(white, f, s - 0.035, s + 0.035, (e ? s < 4.6 : s > S) ? F : T - 0.1, y(s) - 0.1, -0.05, 0.08, 'bt', 'k') }
      bar(white, f, e ? 4.6 : -0.06, e ? l + 0.06 : S, T - 0.05, T + 0.1, -0.06, 0.06, '', 'k')
    }
    const rf = plane([x1, y1, h(y1)], [x0, y1, h(y1)], [x0, 31.9, h(31.9)]), rl = Math.hypot(l, 4.35)
    rect(glass, rf, 0, x1 - x0, 0, rl); for (let i = 0; i <= (hi ? 13 : 1); i++) { const t = ((rl - 0.14) * i) / (hi ? 13 : 1); bar(white, rf, 0, x1 - x0, t, t + 0.12, -0.08, 0.06, 'lr', 'k') }
    { const e = wall([x1, y1], [x0, y1]); rect(glass, e, 0, x1 - x0, T, h(y1)); for (const s of [-0.06, x1 - x0 - 0.08]) bar(white, e, s, s + 0.14, T - 0.05, h(y1), -0.12, 0.08, 't', 'k') }
    { const n = hi ? 14 : 1; for (let i = 0; i < n; i++) { const a = 45 - (13 * i) / n, b = 45 - (13 * (i + 1)) / n, za = T + (2.7 * i) / n, zb = T + (2.7 * (i + 1)) / n; if (hi) { plaster.quad([0.9, a, za], [-0.8, a, za], [-0.8, a, zb], [0.9, a, zb]); plaster.quad([0.9, a, zb], [-0.8, a, zb], [-0.8, b, zb], [0.9, b, zb]) } else plaster.quad([0.9, a, za], [-0.8, a, za], [-0.8, b, zb], [0.9, b, zb]) }
      for (const m of [0, 1]) { const f = m ? wall([0.9, 32], [0.9, 45]) : wall([-0.8, 45], [-0.8, 32]); poly(plaster, f, m ? [[0, T], [13, T], [0, T + 2.7]] : [[0, T], [13, T], [13, T + 2.7]]) } 
      poly(plaster, flatUp, [[-0.8, 32], [0.9, 32], [0.9, 36.5], [-0.8, 36.5]], T, true) }
  }

  // ================ the new museum, 1993: two rings of offices round a glass hall
  const CS: P2 = [-11.74, -40.41], RS = 17.28, LS = 1.9 / 15.5, CE: P2 = [-11.26, -41.13], RE = 25.96, LE = 2.1 / 12.3, D = Math.PI / 180
  const ringS = cone(CS, RS, LS), ringE = cone(CE, RE, LE)
  const a0 = -154.2 * D, a1 = -64 * D, a2 = 42.5 * D, eA = -64.2 * D, eB2 = 37.3 * D
  const I0: P2 = [-17.8, -44.5]
  const inner: P2[] = [I0, [-16.4, -46.7], [-14.8, -48.4], [-13.3, -49.2], [-11.5, -49.7], [-9.8, -49.8], [-7.3, -49.2], [-5.7, -48.3], [-3.7, -46.7], [-2.3, -44.6], [-1.8, -42.3], [-2.3, -40.7]]
  /** One storey of raking glass between a sill and a head: panes, posts, some with a sunblind down. */
  function storey(f: Surf, s0: number, s1: number, n: number, t0: number, t1: number, blind: (i: number) => boolean) {
    for (let i = 0; i < n; i++) {
      const a = mix(s0, s1, i / n), b = mix(s0, s1, (i + 1) / n), e = ((s1 - s0) / n) * 0.045
      rect(blind(i) ? plaster : win, f, a, b, t0, t1)
      if (hi) { bar(white, f, a - e, a + e, t0, t1, 0, 0.24); if (i === n - 1) bar(white, f, b - e, b + e, t0, t1, 0, 0.24) }
    }
    if (hi) for (const z of [0.8]) for (let i = 0; i < n; i++) bar(white, f, mix(s0, s1, i / n), mix(s0, s1, (i + 1) / n), t0 + z, t0 + z + 0.05, 0.2, 0.26, i ? (i === n - 1 ? 'l' : 'lr') : 'r', 'k')
  }
  const skin = (f: Surf, s0: number, s1: number, n: number, Z: [number, number][]) => { for (let i = 0; i < n; i++) for (const [z0, z1] of Z) rect(white, f, mix(s0, s1, i / n), mix(s0, s1, (i + 1) / n), z0, z1) }
  /** The white rim round a roof. */
  const rim = (f: Surf, s0: number, s1: number, n: number, z0: number, z1: number) => { for (let i = 0; i < n; i++) bar(white, f, mix(s0, s1, i / n), mix(s0, s1, (i + 1) / n), z0, z1, -0.55, 0.14, i ? (i === n - 1 ? 'l' : 'lr') : 'r', 'k') }
  const nS = hi ? 20 : 7, nU = hi ? 22 : 7, nE = hi ? 34 : 9
  const V = [[5.1, 7.75], [8.75, 11.4], [12.4, 15.05]]
  skin(ringS, a0, a1, nS, [[F, 0], [0, 5.1], [7.75, 8.75], [11.4, 12.4], [15.05, 15.3]])
  V.forEach(([a, b], k) => storey(ringS, a0, a1, nS, a, b, (i) => (hi ? (i * 7 + k * 3) % 5 === 0 : false)))
  if (hi) for (let i = 0; i <= nS; i++) { const a = mix(a0, a1, i / nS); bar(white, ringS, a - 0.002, a + 0.002, 0.2, 5, -0.03, 0.12) }
  rim(ringS, a0, a1, nS, 15.25, 16.15)
  // the top storey behind the lower ring's roof
  skin(ringS, 32 * D, a2, hi ? 3 : 1, [[F, 0], [0, 11.8]])
  skin(ringS, a1, a2, nU, [[11.8, 12.95], [14.85, 15.3]]); storey(ringS, a1, a2, nU, 12.95, 14.85, () => false); rim(ringS, a1, a2, nU, 15.25, 16.15)
  // lower ring towards the river
  skin(ringE, eA, eB2, nE, [[F, 0], [0, 0.45], [4.15, 5], [7.55, 8.3], [10.95, 11.2]])
  const far = (i: number) => i / nE
  storey(ringE, eA, eB2, nE, 0.45, 4.15, (i) => far(i) < 0.58)
  storey(ringE, eA, eB2, nE, 5, 7.55, (i) => !(far(i) > 0.63 && far(i) < 0.72) && i % 9 !== 4)
  storey(ringE, eA, eB2, nE, 8.3, 10.95, (i) => far(i) < 0.68 && i % 11 !== 5)
  rim(ringE, eA, eB2, nE, 11.15, 12.55)
  // roofs of both rings
  const pol = (c: P2, r: number, a: number): P2 => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]
  {
    const n = nS + nU, path: P2[] = [...inner, [-1.2, -38], [-1.2, -35], [-0.9, -31]], IP = path.length === n + 1 ? path : even(path, n)
    for (let i = 0; i < n; i++) { const a = mix(a0, a2, i / n), b = mix(a0, a2, (i + 1) / n), o = pol(CS, 14.9, a), q = pol(CS, 14.9, b); roof.quad([...o, 15.85], [...q, 15.85], [...IP[i + 1], 16.5], [...IP[i], 16.5]) }
    for (let i = 0; i < nE; i++) { const a = mix(eA, eB2, i / nE), b = mix(eA, eB2, (i + 1) / nE), rr = RE - LE * 12.3 - 0.45, o = pol(CE, rr, a), q = pol(CE, rr, b), c = pol(CS, 15.6, mix(-63.76 * D, 34 * D, i / nE)), d = pol(CS, 15.6, mix(-63.76 * D, 34 * D, (i + 1) / nE)); roof.quad([...o, 12.2], [...q, 12.2], [...d, 12.55], [...c, 12.55]) }
    // seams
    if (hi) for (let i = 2; i < nE; i += 2) { const a = mix(eA, eB2, i / nE), o = pol(CE, RE - LE * 12.3 - 0.5, a), c = pol(CS, 15.75, mix(-63.76 * D, 34 * D, i / nE)), l = len2(o, c), s: Surf = plane([...o, 12.21], [o[0] + (c[1] - o[1]) / l, o[1] - (c[0] - o[0]) / l, 12.21], [...c, 12.56]); bar(roof, s, -0.03, 0.03, 0, l, 0, 0.07, 'bt') }
    if (hi) for (let i = 1; i < n; i++) { const o = pol(CS, 14.85, mix(a0, a2, i / n)), c = IP[i], l = len2(o, c), s = plane([...o, 15.86], [o[0] + (c[1] - o[1]) / l, o[1] - (c[0] - o[0]) / l, 15.86], [...c, 16.51]); bar(roof, s, -0.03, 0.03, 0, l - 0.3, 0, 0.07, 'bt') }
  }
  // the wall round the glass hall, with its raised edge
  for (let i = 0; i + 1 < inner.length; i++) { const f = wall(inner[i + 1], inner[i]), l = len2(inner[i], inner[i + 1]); rect(white, f, 0, l, PLAZA - 0.1, 16.95); }
  strip(white, [...inner].reverse(), -0.3, 0.01, 16, 16.95)
  // end walls of the rings
  const endWall = (a: P2, b: P2, q: P2[], t: number) => { const f = wall(a, b); plate(white, f, q, -t, 0.06, true); return ((s, t, d) => f(s, t, d + 0.06)) as Surf }
  const O: P2 = [-27.45, -47.72], lW = len2(I0, O)
  const sg = endWall(I0, O, [[0, F], [lW, F], [lW, 0], [lW - 2, 16.95], [0, 16.95]], 0.4)
  sign(sg, 0.55, 11.4, 1.12)
  { // river ring, south end, with two columns of windows
    const p = pol(CE, 15, eA), q = pol(CE, RE + 0.12, eA), l = len2(p, q), f = endWall(p, q, [[0, F], [l, F], [l, 0], [l - 2.1, 12.65], [0, 12.65]], 0.4)
    for (const [z, h] of [[1.9, 2.2], [5, 2.5], [8.3, 2.6]]) for (const s of [2, 3.4]) pane(f, s, z, 1.15, h, 'r', white, 0)
  }
  { const p = pol(CE, RE + 0.12, eB2), q = pol(CE, 15.4, eB2), l = len2(p, q); endWall(p, q, [[0, F], [l, F], [l, 12.65], [2.1, 12.65], [0, 0]], 0.4) }
  { const p = pol(CS, RS + 0.12, a2), q = pol(CS, 12.6, a2), l = len2(p, q); endWall(p, q, [[0, F], [l, F], [l, 16.3], [2, 16.3], [0, 0]], 0.4) }

  // ---- hall: front, glass roof, floor
  const F0: P2 = [-17.75, -32.75], F1: P2 = [-23.6, -46.25], n0: P2 = [(F0[1] - F1[1]) / len2(F0, F1), -(F0[0] - F1[0]) / len2(F0, F1)] // up the slope
  const rise = 0.54, ZF = 7.5, hz = (p: P2) => Math.min(16.45, ZF + rise * ((p[0] - F0[0]) * n0[0] + (p[1] - F0[1]) * n0[1]))
  const nArc: P2[] = [[-9.0, -35.6], [-10.3, -34.5], [-11.5, -34.0], [-14.1, -33.2], [-15.6, -33.0], F0] // over the low hall
  const TW: P2 = [-3.95, -37.2]
  const hall: P2[] = [F1, I0, ...inner.slice(1), [-4.2, -39.5], [-7.2, -39.6], [-8.4, -37.6], ...nArc]
  {
    const lF = len2(F0, F1), f = wall(F0, F1)
    for (const [a, b, c] of ears(hall)) glass.tri([...hall[a], hz(hall[a])], [...hall[b], hz(hall[b])], [...hall[c], hz(hall[c])])
    // rafters up the slope and purlins across it
    const u: P2 = [(F1[0] - F0[0]) / lF, (F1[1] - F0[1]) / lF], loc = (p: P2): P2 => [(p[0] - F0[0]) * u[0] + (p[1] - F0[1]) * u[1], (p[0] - F0[0]) * n0[0] + (p[1] - F0[1]) * n0[1]]
    const H = hall.map(loc), K = Math.hypot(1, rise), tm = (16.45 - ZF) / rise
    const sl = plane([...F0, ZF], [...F1, ZF], [F0[0] + n0[0], F0[1] + n0[1], ZF + rise]) // s along the front, t up the slope
    const nr = hi ? 11 : 3
    for (let i = 1; i < nr; i++) { const s = (lF * i) / nr, r = span(H, s); if (r) { const t1 = Math.min(r[1], tm); bar(white, sl, s - 0.05, s + 0.05, Math.max(0, r[0]) * K, t1 * K - 0.15, -0.08, 0.07, 'b', 'k') } }
    for (let i = 1; i < (hi ? 7 : 3); i++) { const t = (tm * i) / (hi ? 7 : 3), r = span(H.map(([a, b]) => [b, a] as P2), t); if (r) bar(white, sl, r[0] + 0.15, r[1] - 0.15, t * K - 0.05, t * K + 0.05, -0.07, 0.06, 'lr', 'k') }
    bar(white, f, -0.1, lF + 0.1, 7.1, 7.75, -0.4, 0.12, '', 'k') // edge beam
    // entrance front
    rect(glass, f, 0, lF, PLAZA + 0.08, 7.2); rect(white, f, 0, lF, F, PLAZA + 0.08); bar(white, f, 0, lF, 4, 4.2, -0.1, 0.08, 'lr', 'k')
    for (let i = 0; i <= (hi ? 11 : 4); i++) { const s = mix(0.08, lF - 0.08, i / (hi ? 11 : 4)); bar(white, f, s - 0.06, s + 0.06, PLAZA, 7.15, -0.1, 0.09, 'bt', 'k') }
    { const c: P2 = [f(6.6, 0, 0)[0], f(6.6, 0, 0)[1]], o = ngon(c, 1.4, hi ? 16 : 8); sides(win, o, F, 3.7); ring(white, o, -1.2, 0.1, 3.65, 3.95); poly(white, flatUp, o, 3.94)
      if (hi) { ring(white, o, -0.05, 0.08, F, PLAZA + 0.1); for (let i = 0; i < 16; i += 2) { const k = ngon(o[i], 0.07, 4); sides(white, k, PLAZA, 3.7) } for (const s of [4, 9.2]) { bar(white, f, s - 0.95, s + 0.95, PLAZA + 0.05, 3.6, 0, 0.1); for (const x of [-0.45, 0.45]) bar(win, f, s + x - 0.36, s + x + 0.36, PLAZA + 0.25, 3.45, 0.1, 0.17) } } }
    // glass side over the low hall
    for (let i = 0; i + 1 < nArc.length; i++) { const p = nArc[i], q = nArc[i + 1], l = len2(p, q)
      const a = wall(p, q); glass.quad(a(0, 5.2, 0), a(l, 5.2, 0), [...q, hz(q)], [...p, hz(p)])
      if (hi) bar(white, a, -0.05, 0.05, 5, hz(p), -0.05, 0.07, 'bt', 'k')
      plate(white, a, [[0, hz(p) - 0.16], [l, hz(q) - 0.16], [l, hz(q) + 0.06], [0, hz(p) + 0.06]], -0.1, 0.1, true)
      rect(white, a, 0, l, PLAZA, 5.2); if (hi) rect(white, wall(q, p), 0, l, PLAZA, 5.2, 0.02) }
    poly(plaster, flatUp, hall, PLAZA + 0.04)
    // a gallery along the back of the hall
    { const q: P2[] = [[-11.5, -49.6], [-9.8, -49.7], [-7.3, -49.1], [-5.7, -48.2], [-3.7, -46.6], [-2.3, -44.5], [-1.9, -42.3], [-2.4, -41.5], [-5, -41.6], [-8, -45.5], [-12, -46.6]]
      for (const z of hi ? [5.4, 9.1] : [5.4]) { poly(plaster, flatUp, q, z); poly(plaster, flatUp, q, z - 0.35, true); for (let i = 7; i < 11; i++) { const p = q[i], e = q[(i + 1) % 11]; rect(white, wall(p, e), 0, len2(p, e), z - 0.35, z + 0.9); rect(white, wall(e, p), 0, len2(p, e), z, z + 0.9, 0.01) } } }
    // the slatted glass canopy over the entrance
    const cp: P2[] = [[-20.3, -34], [-22.6, -36.7], [-24.3, -40.2], [-24.9, -43], [-24.3, -45.8]], full: P2[] = [F0, ...cp, F1], zc = (p: P2) => 7.35 + 0.33 * Math.max(0, -((p[0] - F0[0]) * n0[0] + (p[1] - F0[1]) * n0[1]))
    for (const [a, b, c] of ears(full)) glass.tri([...full[a], zc(full[a])], [...full[b], zc(full[b])], [...full[c], zc(full[c])])
    const Q = full.map(loc)
    for (let i = 1; i < (hi ? 13 : 3); i++) { const s = (lF * i) / (hi ? 13 : 5), r = span(Q, s); if (!r) continue
      const out = Math.min(r[0], r[1]), a = f(s, 0, 0.1), b = f(s, 0, -out), z0 = 7.35, z1 = 7.35 + 0.33 * -out, q = wall([a[0], a[1]], [b[0], b[1]]), l = -out - 0.1; plate(white, q, [[0, z0 - 0.35], [l, z1 - 0.12], [l, z1 - 0.07], [0, z0 - 0.04]], -0.05, 0.05, true) }
    for (let i = 0; i + 1 < full.length; i++) { const p = full[i], q = full[i + 1], w = wall(p, q), l = len2(p, q); plate(white, w, [[0, zc(p) - 0.1], [l, zc(q) - 0.1], [l, zc(q) + 0.1], [0, zc(p) + 0.1]], -0.07, 0.07, true) }
  }

  // ---- low hall between the entrance and the customs house (shop), its curved glass front and stone wall
  {
    const c: P2 = [-5.92, -39.79], r = 23.53, b0 = 134.4 * D, b1 = 85.4 * D, n = hi ? 16 : 5, f = cone(c, r, 0), top = (p: P2) => 6.1 + (p[0] + 6) * 0.055
    const A = Array.from({ length: n + 1 }, (_, i) => pol(c, r, mix(b1, b0, i / n)))
    const q: P2[] = [...A, [-17.6, -32.6], [-15.6, -33], [-14.1, -33.2], [-11.5, -34], [-10.3, -34.5], [-8.6, -35.4], [-6, -33], [-3.95, -32], [-3.9, -20]]
    for (const [a, b, d] of ears(q)) roof.tri([...q[a], top(q[a])], [...q[b], top(q[b])], [...q[d], top(q[d])])
    if (hi) for (let x = -20; x < -4.4; x += 1.1) { const s = wall([x, -40], [x, -10]), y = span(q.map(([a, b]) => [a, b] as P2), x); if (y) { const z = 6.1 + (x + 6) * 0.055; bar(roof, s, y[0] + 40 + 0.4, y[1] + 40 - 0.4, z - 0.05, z + 0.08, -0.03, 0.03, 'lrb', 'k') ; } }
    for (let i = 0; i < n; i++) {
      const a = mix(b1, b0, i / n), b = mix(b1, b0, (i + 1) / n), za = 4.75
      rect(white, f, a, b, F, PLAZA + 0.35); rect(win, f, a, b, PLAZA + 0.35, za);
      plate(white, f, [[a, za], [b, za], [b, top(A[i + 1]) + 0.12], [a, top(A[i]) + 0.12]], -0.4, 0.15, true)
      if (hi) bar(white, f, a - 0.003, a + 0.003, PLAZA + 0.35, za, 0, 0.12, 'bt')
    }
    const s0: P2 = [-23.45, -21.75], s1: P2 = [-17.75, -32.75], s2: P2 = [-17.3, -32.55], s3: P2 = [-22.95, -21.5], w: P2[] = [s0, s1, s2, s3]
    sides(stone, w, PLAZA, 5.6); ring(roof, w, -0.05, 0.08, F, PLAZA + 0.1, undefined, 'b'); poly(stone, flatUp, w, 5.6)
    if (hi) { const f = wall(s0, s1); for (let i = 1; i < 10; i++) bar(stone, f, 0.05, 12.3, PLAZA + 0.1 + i * 0.4, PLAZA + 0.16 + i * 0.4, 0, 0.03); bar(roof, f, 1.5, 11, PLAZA, PLAZA + 0.42, 0.05, 0.55) }
    // the short wall that closes the gap to the customs house
    sides(white, [[-4.2, -16.35], [-4.2, -14.1]].reverse() as P2[], F, 3.2, [0]); sides(white, [[-4.2, -16.35], [-4.2, -14.1]] as P2[], F, 3.2, [0]); poly(roof, flatUp, [[-4.2, -16.4], [-3.8, -16.4], [-3.8, -14.1], [-4.2, -14.1]], 3.2)
  }

  // ---- the glass bridge building between the new hall and the customs house
  {
    const x0 = -3.85, x1 = -0.35, y0 = -33.8, y1 = -11.7, top = 14.05
    for (const [f, E] of [[wall([x1, y0], [x1, y1]), true], [wall([x0, y1], [x0, y0]), false]] as [Surf, boolean][]) {
      const a = E ? 2.6 : 2.5, b = E ? 19.6 : 21.4, z0 = E ? 1.1 : 1.4;
      rect(glass, f, a, b, z0, top); rect(roof, f, a, b, F, z0)
      poly(glass, f, E ? [[19.6, 11.2], [22.1, top], [19.6, top]] : [[2.5, 11.2], [2.5, top], [0, top]])
      const n = hi ? 10 : 2
      for (let i = 0; i <= n; i++) { const s = mix(a + (E ? 0.06 : 0.24), b - (E ? 0.24 : 0.06), i / n), w = hi ? 0.05 : 0.09; bar(white, f, s - w, s + w, z0, top, -0.08, 0.1, 'bt', 'k') }
      for (const z of hi ? [2.9, 5.5, 9.65, 13.1] : [9.65]) bar(white, f, a, b, z - 0.05, z + 0.05, -0.07, 0.08, 'lr', 'k')
      bar(white, f, 0, 22.1, top - 0.05, 14.5, -0.3, 0.16, '', 'k')
      if (hi) for (let i = 1; i < n; i += 2) { const s = mix(a, b, i / n) + 0.17; bar(white, f, s, s + 1.4, 13.25, 13.95, 0, 0.09); bar(win, f, s + 0.12, s + 1.28, 13.35, 13.85, 0.09, 0.16) }
    }
    for (const z of [5.5, 9.6]) { rect(plaster, flatUp, x0 + 0.3, x1 - 0.3, y0, -14.3, z); poly(plaster, flatUp, [[x0 + 0.3, y0], [x1 - 0.3, y0], [x1 - 0.3, -14.3], [x0 + 0.3, -14.3]], z - 0.4, true); for (const [p, q] of [[[x1 - 0.3, y0], [x1 - 0.3, -14.3]], [[x0 + 0.3, -14.3], [x0 + 0.3, y0]]] as [P2, P2][]) rect(plaster, wall(p, q), 0, len2(p, q), z - 0.4, z) }
    rect(white, wall([x1 + 0.3, y0], [x0 - 0.3, y0]), 0, x1 - x0 + 0.6, 1.3, 14.4); if (hi) rect(white, wall([x0 - 0.3, y0], [x1 + 0.3, y0]), 0, x1 - x0 + 0.6, 12, 14.4)
    rect(plaster, flatUp, x0, x1, y0, -14.4, 1.35)
    rect(glass, flatUp, x0 + 0.05, x1 - 0.05, y0, y1, 14.42)
    const n = hi ? 14 : 3; for (let i = 0; i <= n; i++) { const y = mix(y0 + 2.5, y1 - 0.1, i / n); bar(white, wall([x0 + 0.2, y], [x1 - 0.2, y]), 0, x1 - x0 - 0.4, 14.35, 14.5, -0.06, 0.06, 'lr', 'k') }
  }

  // ---- the two curved shells of the lift and stair tower
  {
    const shell = (c: P2, r: number, lean: number, ri: number, ci: P2, b0: number, b1: number, z0: number, z1: number, n: number) => {
      const f: Surf = (s, t, d) => { const q = r - lean * (t - z0) + d; return [c[0] + q * Math.cos(s), c[1] + q * Math.sin(s), t] }
      const I = (s: number, t: number): V3 => [ci[0] + ri * Math.cos(s), ci[1] + ri * Math.sin(s), t]
      // inner edge of the rim, on the line from the outer to the inner side so that it meets the ends
      const rimIn = (s: number, t: number): V3 => { const p = f(s, t, 0), u = unit(sub(I(s, t), p)); return [p[0] + u[0] * 0.28, p[1] + u[1] * 0.28, t] }
      for (let i = 0; i < n; i++) {
        const a = mix(b0, b1, i / n), b = mix(b0, b1, (i + 1) / n)
        rect(white, f, a, b, z0, z1); const zi = hi ? z1 - 0.6 : z1; white.quad(I(b, Math.max(14, z0)), I(a, Math.max(14, z0)), I(a, zi), I(b, zi))
        if (hi) { white.quad(f(a, z1, 0), f(b, z1, 0), rimIn(b, z1), rimIn(a, z1)); white.quad(rimIn(b, z1 - 0.6), rimIn(a, z1 - 0.6), rimIn(a, z1), rimIn(b, z1)); roof.quad(f(a, z1 - 0.6, 0), f(b, z1 - 0.6, 0), I(b, z1 - 0.6), I(a, z1 - 0.6)) } else white.quad(f(a, z1, 0), f(b, z1, 0), I(b, z1), I(a, z1))
      }
      for (const [s, m] of [[b0, 0], [b1, 1]]) { // the ends; above the roof they are seen from both sides
        const end = (h0: number, h1: number, out: boolean) => { const p = [f(s, h0, 0), I(s, h0), I(s, h1), f(s, h1, 0)]; out === !!m ? white.quad(p[0], p[1], p[2], p[3]) : white.quad(p[0], p[3], p[2], p[1]) }
        if (hi) { end(z0, z1 - 0.6, true); end(z1 - 0.6, z1, true); end(z1 - 0.6, z1, false) } else end(z0, z1, true)
      }
    }
    shell(TW, 5.3, 0.65 / 20, 3.25, [-4, -37.5], 90 * D, 228 * D, PLAZA, 21.35, hi ? 13 : 6)
    shell([-3.46, -37.19], 3.95, 0.5 / 8, 2.75, [-3.9, -37.1], -114 * D, 60 * D, 14.3, 23.55, hi ? 13 : 6)
    const o = ngon([-3.95, -37.2], 2.7, hi ? 16 : 8); sides(win, o, 16.9, 17.2)
    const q: P2[] = [[-2.35, -40.75], [-1.2, -38], [-1.2, -35], [-0.9, -30.9]]; for (let i = 0; i < 3; i++) rect(white, wall(q[i + 1], q[i]), 0, len2(q[i], q[i + 1]), PLAZA - 0.1, 16.5)
    { const g = ngon([-3.95, -37.2], 3.6, hi ? 16 : 8); sides(white, g, PLAZA, 16.9); poly(roof, flatUp, g, 16.9) } // the lift shaft between the shells
    poly(roof, flatUp, o, 17.2); ring(white, o, -0.05, 0.12, 17.1, 17.35, undefined, 'k')
  }

  /** "S | schokoladen museum", raised letters after the 2017 aerial and the 2019 drone photo; k is the height of a small letter's line. */
  function sign(f: Surf, s: number, t: number, k: number) {
    const put = (x: number, y: number, z: number) => (u: number, v: number, d: number) => f(s + (x + u * z) * k, t + (y + v * z) * k, d)
    const m = hi ? 7 : 3, S = new Pen().moveTo([1.02, 1.62]).cubicTo([0.95, 2.05], [0.2, 2.2], [0.17, 1.62], m).cubicTo([0.15, 1.1], [1.12, 1.25], [1.1, 0.6], m).cubicTo([1.08, 0.0], [0.2, 0.0], [0.1, 0.62], m)
    strokes(win, S.paths, { width: 0.26, depth: 0.1, place: put(0, 0, 1) })
    if (!hi) return
    bar(win, f, s + 1.42 * k, s + 1.5 * k, t, t + 2.05 * k, 0, 0.08)
    // lower-case letters on an x-height of 1
    const R = 0.36, w = 0.26
    const G: Record<string, [number, (p: Pen) => void]> = {
      s: [0.78, (p) => p.moveTo([0.62, 0.72]).cubicTo([0.55, 0.98], [0.08, 0.95], [0.13, 0.68], 4).cubicTo([0.18, 0.46], [0.66, 0.55], [0.64, 0.28], 4).cubicTo([0.6, 0.02], [0.12, 0.05], [0.08, 0.3], 4)],
      c: [0.8, (p) => p.moveTo([0.7, 0.75]).arc([0.42, 0.5], 4.7, 7)],
      h: [0.92, (p) => { p.moveTo([0.13, 0]).lineTo([0.13, 1.5]); p.moveTo([0.13, 0.6]).cubicTo([0.2, 0.95], [0.72, 1.05], [0.72, 0.6], 4).lineTo([0.72, 0]) }],
      o: [0.92, (p) => p.circle([0.44, 0.5], R, 0.38, 10)],
      k: [0.88, (p) => { p.moveTo([0.13, 0]).lineTo([0.13, 1.5]); p.moveTo([0.68, 0.95]).lineTo([0.22, 0.45]); p.moveTo([0.34, 0.55]).lineTo([0.72, 0]) }],
      l: [0.36, (p) => p.moveTo([0.13, 0]).lineTo([0.13, 1.5])],
      a: [0.92, (p) => { p.circle([0.42, 0.45], 0.33, 0.34, 9); p.moveTo([0.75, 0]).lineTo([0.75, 0.95]) }],
      d: [0.92, (p) => { p.circle([0.42, 0.45], 0.33, 0.34, 9); p.moveTo([0.75, 0]).lineTo([0.75, 1.5]) }],
      e: [0.88, (p) => p.moveTo([0.1, 0.52]).lineTo([0.76, 0.52]).arc([0.43, 0.5], 5.3, 7)],
      n: [0.92, (p) => { p.moveTo([0.13, 0]).lineTo([0.13, 0.95]); p.moveTo([0.13, 0.6]).cubicTo([0.2, 0.95], [0.72, 1.05], [0.72, 0.6], 4).lineTo([0.72, 0]) }],
      u: [0.92, (p) => { p.moveTo([0.72, 1]).lineTo([0.72, 0]); p.moveTo([0.13, 0.95]).lineTo([0.13, 0.45]).cubicTo([0.13, -0.05], [0.65, 0], [0.72, 0.4], 4) }],
      m: [1.4, (p) => { p.moveTo([0.13, 0]).lineTo([0.13, 0.95]); for (const x of [0.13, 0.65]) p.moveTo([x, 0.6]).cubicTo([x + 0.05, 0.95], [x + 0.52, 1.05], [x + 0.52, 0.6], 3).lineTo([x + 0.52, 0]) }],
    }
    const word = (text: string, y: number, z: number) => { let u = 0; for (const c of text) { const [adv, draw] = G[c], p = new Pen(); draw(p); strokes(win, p.paths, { lines: [0.13, 0.86], width: w, depth: 0.09, place: put(1.66 + u * z, y, z) }); u += adv } }
    word('schokoladen', 1.32, 0.5); word('museum', 0.6, 0.5)
  }

  // night: small uplights at the foot of the old walls ("Schokoladenmuseum Köln", dusk)
  const uplight = (p: V3, n: V3) => Math.abs(n[2]) > 0.6 || p[1] < -15 ? 0 : 0.5 * Math.exp(-Math.max(0, p[2] - LIFT - 1) / 7)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: stone, material: { ...finish('zollamt-sandstone', 0xd2bb96), floodlight: uplight } },
    { part: plaster, material: finish('zollamt-plaster', 0xeae0ca) },
    { part: white, material: finish('museum-white', 0xe6eaec, 0.6) },
    { part: roof, material: finish('zollamt-zinc', 0x8d979d) },
    { part: win, material: { ...PALETTE.window } },
    { part: glass, material: { name: 'glass', color: 0x8fc3d6, roughness: 0.24, opacity: 0.32, doubleSided: true } },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return parts
}

for (const hi of [false, true]) {
  const parts = build(hi), title = 'Schokoladenmuseum and Hafenzollamt, Köln'
  const tris = parts.reduce((n, { part }) => n + part.triangles, 0), bytes = writeGlb(title, parts).length
  if (!process.env.OPEN) closeUp(parts, roomFor(tris, hi ? 36000 : 5000, bytes, hi ? 1.43e6 : 239e3))
  const out = writeGlb(title, parts), n = parts.reduce((n, { part }) => n + part.triangles, 0)
  await Bun.write(`${import.meta.dir}/../models/${ID}${hi ? '.detail' : ''}.glb`, out)
  console.log(`${hi ? 'detail' : 'low'}: ${tris} triangles, ${n} closed, ${(out.length / 1000).toFixed(0)} KB`)
}
