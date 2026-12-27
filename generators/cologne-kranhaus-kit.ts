/**
 * The three Kranhäuser, Rheinauhafen, Köln: the shared building code. Original
 * procedural geometry, CC0-1.0. Each building has its own thin generator:
 *   cologne-kranhaus-nord.ts, cologne-kranhaus-mitte.ts, cologne-kranhaus-sued.ts
 *
 * Bothe Richter Teherani (BRT) with Alfons Linster, 2008 to 2010. Three towers
 * shaped like harbour cranes: a split arm reaches over the quay to the Rhine,
 * resting on the tower at the harbour side and a slim glass stair and lift
 * tower near the water. They stand apart, so each is its own model.
 *
 * Identity, in order (with the photo that shows it):
 *  1. the upside-down L with the open space under the arm (Kranhaus Süd 8451);
 *  2. the split into two halves: slots at both ends and an opening right
 *     through the arm (orthophoto; "von unten");
 *  3. the see-through stair tower with dark horizontal bars, a pale lift shaft
 *     and flights of stairs (8451, "von unten", Pandion Vista 1561);
 *  4. the pale metal border: a storey-high band under the arm and a strip down
 *     the tower, whose Rhine face has a row of slots a storey either side of a
 *     glazed strip (8451, 1732-34, 1726-28, "Architekturdetails");
 *  5. the set-back top storey with its opening and roof plant.
 *
 * What differs between the three
 *  - Nord (Pandion Vista) is housing: 17 storeys of 3.1 m, cream spandrels,
 *    dark frames, and loggias with projecting glass balconies that shift by one
 *    bay a storey, repeating every three storeys and wrapping the corners (read
 *    off 2023-04-13 for the north side and 1561 for the south and Rhine sides;
 *    3606 for the harbour side); brown coping, planted terraces behind glass
 *    rails; the glazed strip on the tower lies 6 m deeper.
 *  - Mitte is offices: 15 storeys of 3.6 m, 52 bays of 1.35 m; many silver blinds
 *    down on the Rhine ends; a plain blue-black sheet-metal top; steel vents.
 *  - Süd is the same office grid in greener glass; its top storey has a glazed
 *    corner to the north-east with a glass-railed terrace over the north half.
 *
 * Frame: x towards the Rhine, y the north side, z up, metres; origin at the
 * centroid of the OSM outline; bearings 346.82, 346.28 and 345.30 from the OSM
 * outlines' long sides.
 *
 * LIFT: the arm reaches over the quay wall, and the map's terrain (Mapterhorn)
 * falls to the Rhine's edge there, 5.4 m below the quay. The map sets y = 0 on
 * the lowest ground under the whole plan, so the street is raised inside the
 * model: plain foot from 0 to LIFT (5.54 to 5.66), the quay at LIFT, the plaza
 * 1.55 m higher (1.4 m measured, plus what the map sinks a model). Without terrain the feet therefore look 5.5 m too long.
 *
 * Measured
 *  - plan 70.2 x 33.8 m, slots, opening, towers: OSM (ODbL) relation/3138412,
 *    184729, 184725 and their parts; Wikipedia gives 70.20 x 33.75 m;
 *  - cornice, top storey, opening and plant: Geobasis NRW surface model (1 m) and
 *    orthophoto (0.1 m), dl-de/zero-2-0, https://www.opengeodata.nrw.de/produkte/geobasis/;
 *    tops 61.4 to 61.8 m over the plaza, Wikipedia: 61.60 to 61.91 m.
 *  - quay 5.5 m and plaza 6.9 m over the water in the same surface model.
 * Scaled from photos: storey heights, underside of the arm (36 m over the plaza;
 * Wikipedia's "from 40 m" and OSM's 38.5 are its first floor), metal band,
 * slots, bays, balcony widths and depth, stair tower interior.
 * Estimated: the walls inside the slots and the opening, the south side of
 * Mitte and the harbour ends of Mitte and Süd (seen only from afar in the
 * drone photo), the stair's exact flights. Invented: which panes have blinds.
 * Left out: plants, parasols and awnings, the facade cleaning cradle, the
 * cladding joints of the underside, the house number at Süd.
 *
 * Photos (Wikimedia Commons)
 *  - Raimond Spekking, CC BY-SA 4.0: "Kranhaus Pandion Vista im Rheinauhafen
 *    2011-1561", "Kranhaus Nord, Rückseite an der Marina-3606", "Rheinauhafen -
 *    Kranhaus Mitte - Rheinseite (1732-34)", "Rheinauhafen - Kranhaus Süd -
 *    Rheinseite (1726-28)", "Kranhaus Süd, Rheinauhafen, Köln-8451",
 *    "Ballonfahrt über Köln - Rheinauhafen, Kranhäuser-RS-4052"
 *  - Ogven, CC BY-SA 4.0: "2023-04-13 Kölner Kranhäuser Westseite von der
 *    Severinsbrücke über den Rheinauhafen zum Hafenamt blickend"
 *  - dronepicr, CC BY 2.0: "Kranhäuser im Rheinauhafen (33198439913)"
 *  - Thomas Beez, CC BY-SA 4.0: "Köln Rheinauhafen Kranhaus von unten mit
 *    Beleuchtung", "Köln Rheinauhafen Kranhaus Architekturdetails"
 *  - Achim Raschka, CC BY-SA 4.0: "13-10-18 Kranhäuser nacht 01" (night: the
 *    underside is softly lit; the green line on Mitte is left out: it is
 *    in no other photo and looks like part of a light painting shot that night)
 */
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, windowVariant } from './palette'

// ---- flat frames: s along a face (left to right from outside), t up it, d out of it
export type Frame = { o: V3; u: V3; v: V3; n: V3 }
const pt = (f: Frame, s: number, t: number, d: number): V3 => [0, 1, 2].map((k) => f.o[k] + f.u[k] * s + f.v[k] * t + f.n[k] * d) as V3
/** The wall from (x0, y0) to (x1, y1), seen from its right hand side: s from the first point, t = z. */
const wall = (x0: number, y0: number, x1: number, y1: number): Frame => {
  const l = Math.hypot(x1 - x0, y1 - y0), u: V3 = [(x1 - x0) / l, (y1 - y0) / l, 0]
  return { o: [x0, y0, 0], u, v: [0, 0, 1], n: [u[1], -u[0], 0] }
}
const UP: Frame = { o: [0, 0, 0], u: [1, 0, 0], v: [0, 1, 0], n: [0, 0, 1] }
const DOWN: Frame = { o: [0, 0, 0], u: [1, 0, 0], v: [0, -1, 0], n: [0, 0, -1] } // t = -y, d = -z

function rect(p: Part, f: Frame, s0: number, s1: number, t0: number, t1: number, d: number) {
  if (s1 - s0 < 1e-4 || t1 - t0 < 1e-4) return
  p.quad(pt(f, s0, t0, d), pt(f, s1, t0, d), pt(f, s1, t1, d), pt(f, s0, t1, d))
}
/** A bar on a wall, from d0 out to d1: front and sides, and the back with 'k' in `also`; `skip` leaves out l, r, b, t. */
function bar(p: Part, f: Frame, s0: number, s1: number, t0: number, t1: number, d0: number, d1: number, skip = '', also = '') {
  const q = (a: number[], b: number[], c: number[], e: number[]) => p.quad(pt(f, a[0], a[1], a[2]), pt(f, b[0], b[1], b[2]), pt(f, c[0], c[1], c[2]), pt(f, e[0], e[1], e[2]))
  rect(p, f, s0, s1, t0, t1, d1)
  if (!skip.includes('l')) q([s0, t0, d0], [s0, t0, d1], [s0, t1, d1], [s0, t1, d0])
  if (!skip.includes('r')) q([s1, t0, d1], [s1, t0, d0], [s1, t1, d0], [s1, t1, d1])
  if (!skip.includes('b')) q([s0, t0, d0], [s1, t0, d0], [s1, t0, d1], [s0, t0, d1])
  if (!skip.includes('t')) q([s0, t1, d1], [s1, t1, d1], [s1, t1, d0], [s0, t1, d0])
  if (also.includes('k')) q([s1, t0, d0], [s0, t0, d0], [s0, t1, d0], [s1, t1, d0])
}
/** A sunk field: its four reveals in `p`, its back in `back`. */
function pocket(p: Part, f: Frame, s0: number, s1: number, t0: number, t1: number, d: number, depth: number, back: Part) {
  const e = d - depth, q = (a: number[], b: number[], c: number[], g: number[]) => p.quad(pt(f, a[0], a[1], a[2]), pt(f, b[0], b[1], b[2]), pt(f, c[0], c[1], c[2]), pt(f, g[0], g[1], g[2]))
  q([s0, t0, d], [s0, t0, e], [s0, t1, e], [s0, t1, d])
  q([s1, t0, e], [s1, t0, d], [s1, t1, d], [s1, t1, e])
  q([s0, t0, d], [s1, t0, d], [s1, t0, e], [s0, t0, e])
  q([s0, t1, e], [s1, t1, e], [s1, t1, d], [s0, t1, d])
  rect(back, f, s0, s1, t0, t1, e)
}
type R4 = [number, number, number, number]
/** A flat field [s0, s1, t0, t1] with rectangular holes. */
function tile(p: Part, f: Frame, [s0, s1, t0, t1]: R4, d: number, holes: R4[]) {
  const T = [...new Set([t0, t1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((t) => t >= t0 && t <= t1).sort((a, b) => a - b)
  for (let i = 0; i + 1 < T.length; i++) {
    let s = s0
    for (const h of holes.filter((h) => h[2] < T[i + 1] - 1e-6 && h[3] > T[i] + 1e-6).sort((a, b) => a[0] - b[0])) { rect(p, f, s, h[0], T[i], T[i + 1], d); s = h[1] }
    rect(p, f, s, s1, T[i], T[i + 1], d)
  }
}
/** A box; `skip` leaves out w, e, s, n, b, t. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
  const go = (k: string, f: Frame, s: number) => { if (!skip.includes(k)) rect(p, f, 0, s, z0, z1, 0) }
  go('s', wall(x0, y0, x1, y0), x1 - x0); go('e', wall(x1, y0, x1, y1), y1 - y0); go('n', wall(x1, y1, x0, y1), x1 - x0); go('w', wall(x0, y1, x0, y0), y1 - y0)
  if (!skip.includes('t')) rect(p, UP, x0, x1, y0, y1, z1)
  if (!skip.includes('b')) rect(p, DOWN, x0, x1, -y1, -y0, -z0)
}
/** Convex solid between two quads of corners (bottom counter-clockwise from above, top above them). */
function prism(p: Part, lo: V3[], hi: V3[]) { p.loft([lo, hi]); p.cap(hi, true); p.cap(lo, false) }
/** A right-angled outline moved out by d. */
function grow(o: [number, number][], d: number): [number, number][] {
  const n = o.length, N = o.map((a, i) => { const b = o[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
  return o.map((a, i) => { const m = N[(i + n - 1) % n], k = N[i]; return [a[0] + (m[0] + k[0]) * d, a[1] + (m[1] + k[1]) * d] })
}
/** A closed band along an outline, from d0 to d1 out of it: a coping, a string, a rail. */
function ring(p: Part, o: [number, number][], d0: number, d1: number, z0: number, z1: number, gap = -1) {
  const a = grow(o, d0), b = grow(o, d1), n = o.length
  for (let i = 0; i < n; i++) {
    if (i === gap) continue
    const j = (i + 1) % n, v = (q: [number, number], z: number): V3 => [q[0], q[1], z]
    p.quad(v(b[i], z0), v(b[j], z0), v(b[j], z1), v(b[i], z1))
    p.quad(v(a[j], z0), v(a[i], z0), v(a[i], z1), v(a[j], z1))
    p.quad(v(b[i], z1), v(b[j], z1), v(a[j], z1), v(a[i], z1))
    p.quad(v(a[i], z0), v(a[j], z0), v(b[j], z0), v(b[i], z0))
  }
}

export type Spec = {
  kind: 'nord' | 'mitte' | 'sued'
  /** Title inside the GLB. */
  title: string
  /** Top of the main cornice, top of the set-back storey, top of the arm's metal band, underside of the arm (m over y = 0). */
  eave: number; top: number; band: number; under: number
  /** Floor height of the arm and tower. */
  floor: number
  /** The set-back storey: west and east wall, half width; its opening. */
  pent: [number, number, number]; well: [number, number, number]
  /** West end of the opening through the arm, where the tower's glazed strip stands. */
  strip: number
  /** Ground at the plaza side (m over y = 0). */
  plaza: number
  /** How far the quay lies over y = 0, which the map sets on the Rhine's edge under the arm. */
  lift: number
  /** Roof plant: x, y, half sizes, height; 'm' metal, 'd' dark, 'g' glass (domelight). */
  plant: [number, number, number, number, number, 'm' | 'd' | 'g'][]
  /** Round vents: x, y, r, height. */
  vents: [number, number, number, number][]
}

const X0 = -34.4, X1 = 35.8, Y = 16.9, G = 3.4 // outline; half width of the slot between the two halves
const XN = -31.2, XB = 23.5, XH = 11.3 // west recess, Rhine-side recess, east end of the opening
const XT = -12 // Rhine face of the tower
const BAY = (X1 - X0) / 11 // a bay of Pandion Vista
const XM = X0 + 3 * BAY // where the metal border begins

export function build(S: Spec, hi: boolean): { part: Part; material: MaterialSpec }[] {
  const nord = S.kind === 'nord', mitte = S.kind === 'mitte', rec = nord ? 0 : 0.18
  const metal = new Part(), dark = new Part(), win = new Part(), alt = new Part(), glass = new Part(), roof = new Part()
  const { eave: E, top: P, band: B, under: U, floor: H, plaza: Z } = S, GT = nord ? 58.7 : E - 0.4
  let seed = nord ? 11 : mitte ? 23 : 37
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  // ---- metal cladding, in the detail model with sunk joints
  function clad(f: Frame, s0: number, s1: number, t0: number, t1: number, step = 1.2, upright = false) {
    if (nord && upright) step *= 2
    const g = 0.07
    if (rec) bar(metal, f, s0, s1, t0, t1, -rec, -0.06, 'b'); else if (hi) rect(metal, f, s0, s1, t0, t1, -0.06)
    if (!hi) { rect(metal, f, s0, s1, t0, t1, 0); if (rec) { bar(metal, f, s0, s1, t0, t1, -0.06, 0, '') } return }
    const L = upright ? s1 - s0 : t1 - t0, n = Math.max(1, Math.round(L / step))
    for (let i = 0; i < n; i++) {
      const a = (L * i) / n + (i ? g / 2 : 0), b = (L * (i + 1)) / n - (i < n - 1 ? g / 2 : 0)
      if (upright) bar(metal, f, s0 + a, s0 + b, t0, t1, -0.06, 0, ''); else bar(metal, f, s0, s1, t0 + a, t0 + b, -0.06, 0, '')
    }
  }

  // ---- office curtain wall: glass 25 cm behind pale floor lines and dark mullions, as the towers read from afar; c0, c1 say whether the wall ends at an outer (1) or an inner (0) corner
  function curtain(f: Frame, len: number, t0: number, t1: number, c0: number, c1: number, blinds = 0.1, s0 = 0, s1 = len) {
    const bays = Math.round((s1 - s0) / 1.35), w = (s1 - s0) / bays, floors = Math.max(1, Math.round((t1 - t0) / H)), h = (t1 - t0) / floors
    const a = s0 + (c0 === 1 ? rec : c0 === 0 ? -rec : 0), b = s1 - (c1 === 1 ? rec : c1 === 0 ? -rec : 0)
    for (let j = 0; j < floors; j++) {
      const kind: boolean[] = []
      while (kind.length < bays) { const on = rnd() < blinds, n = 1 + Math.floor(rnd() * (on ? 5 : 7)); for (let i = 0; i < n; i++) kind.push(on) }
      if (!hi) for (let i = 0; i < bays; i++) kind[i] = kind[i - (i % 4)] // whole low panels only
      const cuts: [number, boolean][] = [] // where a pane begins, and whether it is a light one
      for (let i = 0; i < bays; i++) {
        const x = i ? s0 + i * w : a
        if (kind[i] || !hi) cuts.push([x, kind[i]]); else cuts.push([x, true], [s0 + i * w + (mitte ? 0.32 : 0.24), false])
      }
      for (let i = 0; i < cuts.length; ) { let k = i + 1; while (k < cuts.length && cuts[k][1] === cuts[i][1]) k++; rect(cuts[i][1] ? alt : win, f, cuts[i][0], k < cuts.length ? cuts[k][0] : b, t0 + j * h, t0 + (j + 1) * h, -rec); i = k }
    }
    const v = mitte ? 0.1 : 0.09, step = hi ? 1 : 4, fat = hi ? v : 0.24
    for (let i = 0; i <= bays; i += step) {
      const m = Math.min(i, bays), x = Math.min(s1 - fat / 2, Math.max(s0 + fat / 2, s0 + m * w))
      const e0 = m === 0 && c0 === 1 ? s0 : x - fat / 2, e1 = m === 0 && c0 === 1 ? s0 + Math.max(fat, 0.2) : x + fat / 2, edge = m === bays && c1 === 1 // corner posts cover the depth of the glass
      bar(m === 0 || m === bays ? metal : dark, f, edge ? s1 - Math.max(fat, 0.2) : e0, edge ? s1 : e1, t0, t1, -rec, m === 0 || m === bays ? 0 : -0.1, 'bt')
      if (!hi && m < bays && m + step > bays) bar(metal, f, s1 - fat, s1, t0, t1, -rec, 0, 'bt')
      if (hi && m < bays) { const y = s0 + m * w + (mitte ? 0.32 : 0.24); bar(dark, f, y - 0.03, y + 0.09, t0, t1, -rec, -rec + 0.08, 'bt') }
    }
    const th = hi ? 0.22 : 0.34
    for (let j = 0; j <= floors; j++) { const t = Math.min(t1 - th / 2, Math.max(t0 + th / 2, t0 + j * h)); bar(metal, f, s0 + 0.02, s1 - 0.02, t - th / 2, t + th / 2, -rec, -0.03, 'lr') }
  }

  // ---- the glazed strips between the two halves: dark glass with close dark bars
  function strip(f: Frame, len: number, t0: number, t1: number, pane = win) {
    const g = hi ? -0.1 : 0, o = hi ? 0 : 0.06 // flush glass in the low model, or its edges would stand open
    rect(pane, f, 0, len, t0, t1, g)
    const n = Math.round((t1 - t0) / (hi ? 1.2 : 3.6))
    for (let i = 0; i <= n; i++) { const t = t0 + ((t1 - t0 - 0.14) * i) / n + (i ? 0 : 0.07), big = i % 3 === 0; bar(dark, f, 0, len, t, t + (big ? 0.26 : 0.1) * (i === n ? 0.5 : 1), g, 0.02 + o, 'lr') }
    for (const s of hi ? [0.09, len / 2, len - 0.09] : [len / 2]) bar(dark, f, s - 0.09, s + 0.09, t0, t1, g, 0.09 + o, 'b')
  }

  /** A dog-leg stair: flights along y between -w and w, side by side in x0..x1, one turn a storey. */
  function stairs(x0: number, x1: number, w: number, z0: number, h: number, n: number) {
    const m = (x0 + x1) / 2, l = w - 1.05
    for (let i = 0; i < n; i++) for (const [a, b, y0, y1, z] of [[x0, m - 0.1, -l, l, z0 + i * h], [m + 0.1, x1, l, -l, z0 + (i + 0.5) * h]]) {
      const c: [number, number, number][] = [[a, y0, z], [b, y0, z], [b, y1, z + h / 2], [a, y1, z + h / 2]], q = y0 < y1 ? c : [c[1], c[0], c[3], c[2]]
      prism(metal, q.map(([x, y, k]): V3 => [x, y, k - 0.3]), q.map(([x, y, k]): V3 => [x, y, k]))
      const s = Math.sign(y1)
      box(metal, x0, x1, Math.min(s * l, s * w), Math.max(s * l, s * w), z + h / 2 - 0.25, z + h / 2)
    }
  }

  // ---- Pandion Vista: cream spandrels, dark-framed window bands, loggias and balconies
  type Seg = [number, number, 'w' | 'l' | 'o']
  const cellTop = (r: number) => GT - H * r
  /** One storey of wall, cut into pieces: window band, loggia, open corner. */
  function storey(f: Frame, r: number, segs: Seg[], flush = !hi) {
    const t1 = cellTop(r), t0 = t1 - H
    if (flush) { // one cream band and one window band, the loggias as dark fields
      const a = Math.min(...segs.map((s) => s[0])), b = Math.max(...segs.map((s) => s[1]))
      rect(alt, f, a, b, t0, t0 + 1.35, 0)
      const S = [...segs].sort((p, q) => p[0] - q[0]), open = (g: Seg) => g[2] !== 'w' && g[1] - g[0] > 2.6
      for (let i = 0; i < S.length; ) { let k = i + 1; while (k < S.length && open(S[k]) === open(S[i])) k++; rect(open(S[i]) ? dark : win, f, S[i][0], S[k - 1][1], t0 + 1.35, t1, 0); i = k }
      return
    }
    for (const [a, b, k] of segs) {
      if (k === 'w') {
        rect(alt, f, a, b, t0, t0 + 1.35, 0)
        const m = hi ? 0.2 : 0 // wider than the pane is deep, so panes never cross at a corner
        if (m) { rect(dark, f, a, a + m, t0 + 1.35, t1, 0); rect(dark, f, b - m, b, t0 + 1.35, t1, 0) }
        pocket(dark, f, a + m, b - m, t0 + 1.35, t1, 0, 0.18, rnd() < 0.16 ? alt : win)
        if (hi) {
          const n = Math.max(1, Math.round((b - a) / 2.2))
          for (let i = 1; i < n; i++) { const s = a + ((b - a) * i) / n, w = n > 3 && i === Math.round(n / 2) ? 0.16 : 0.07; bar(dark, f, s - w, s + w, t0 + 1.35, t1, -0.18, -0.05, 'bt') }
        }
      } else {
        rect(dark, f, a, b, t0, t0 + 0.5, 0)
        rect(dark, f, a, b, t1 - 0.15, t1, 0)
        if (k === 'l') {
          const m = 0.12
          rect(dark, f, a, a + m, t0 + 0.5, t1 - 0.15, 0); rect(dark, f, b - m, b, t0 + 0.5, t1 - 0.15, 0)
          pocket(dark, f, a + m, b - m, t0 + 0.5, t1 - 0.15, 0, hi ? 1.2 : 0.6, win)
          if (hi) { const n = Math.round((b - a) / 1.6); for (let i = 1; i < n; i++) { const s = a + ((b - a) * i) / n; bar(dark, f, s - 0.07, s + 0.07, t0 + 0.5, t1 - 0.15, -1.2, -1.08, 'bt') } }
        }
      }
    }
  }
  const OUT = 1.1
  /** A balcony: slab with a sloping underside, glass on the front and the ends in `ends`, a tall glass screen at `screen`. */
  function balcony(f: Frame, r: number, a: number, b: number, ends: string, corner: string, screen = '') {
    const t = cellTop(r) - H, lo = t + (corner ? 0.08 : -0.12), z = t + 0.5, q = (...v: [number, number, number][]) => dark.quad(...(v.map((c) => pt(f, ...c)) as [V3, V3, V3, V3]))
    if (!hi) { // a wedge with a glass front
      q([a, z, OUT], [b, z, OUT], [b, z, 0], [a, z, 0]); q([a, lo, 0], [b, lo, 0], [b, z, OUT], [a, z, OUT])
      dark.tri(pt(f, a, lo, 0), pt(f, a, z, OUT), pt(f, a, z, 0)); dark.tri(pt(f, b, lo, 0), pt(f, b, z, 0), pt(f, b, z, OUT))
      glass.quad(pt(f, a, z, OUT), pt(f, b, z, OUT), pt(f, b, z + 1.1, OUT), pt(f, a, z + 1.1, OUT))
      if (corner === 'c') q([b, lo, 0], [a, lo, 0], [a, z, 0], [b, z, 0]) // its back shows past the corner of the building
      return
    }
    q([a, t + 0.08, OUT], [b, t + 0.08, OUT], [b, z, OUT], [a, z, OUT])
    q([a, z, OUT], [b, z, OUT], [b, z, 0], [a, z, 0])
    q([a, lo, 0], [b, lo, 0], [b, t + 0.08, OUT], [a, t + 0.08, OUT])
    if (corner !== 'l') q([a, lo, 0], [a, t + 0.08, OUT], [a, z, OUT], [a, z, 0])
    if (corner !== 'r') q([b, t + 0.08, OUT], [b, lo, 0], [b, z, 0], [b, z, OUT])
    const g = (s0: number, d0: number, s1: number, d1: number, t1: number) => glass.quad(pt(f, s0, z, d0), pt(f, s1, z, d1), pt(f, s1, t1, d1), pt(f, s0, t1, d0))
    g(a, OUT - 0.05, b, OUT - 0.05, z + 1.1)
    if (ends.includes('l')) g(a + 0.05, 0, a + 0.05, OUT - 0.05, screen === 'l' ? t + H - 0.15 : z + 1.1)
    if (ends.includes('r')) g(b - 0.05, OUT - 0.05, b - 0.05, 0, screen === 'r' ? t + H - 0.15 : z + 1.1)
    bar(dark, f, a, b, z + 1.08, z + 1.14, OUT - 0.09, OUT - 0.01, '', 'k')
  }
  /** An open corner loggia: two glazed walls behind it, floor and ceiling. */
  function openCorner(r: number, x0: number, x1: number, y0: number, y1: number, ex: number, ny: number) {
    if (!hi) return
    const t1 = cellTop(r) - 0.15, t0 = cellTop(r) - H + 0.5
    const fx = ex > 0 ? wall(x0, y0, x0, y1) : wall(x1, y1, x1, y0), fy = ny > 0 ? wall(x1, y0, x0, y0) : wall(x0, y1, x1, y1)
    for (const [f, l] of [[fx, y1 - y0], [fy, x1 - x0]] as [Frame, number][]) {
      rect(win, f, 0, l, t0, t1, 0)
      if (hi) { const n = Math.max(1, Math.round(l / 2.2)); for (let i = 0; i <= n; i++) { const s = Math.min(l - 0.07, Math.max(0.07, (l * i) / n)); bar(dark, f, s - 0.07, s + 0.07, t0, t1, 0, 0.1, 'bt') } }
    }
    rect(dark, UP, x0, x1, y0, y1, t0); rect(dark, DOWN, x0, x1, -y1, -y0, -t1)
  }
  const ARM = 6, ROWS = 17
  const flip = (segs: Seg[], l: number, on: boolean): Seg[] => (on ? segs.map(([a, b, k]): Seg => [l - b, l - a, k]).reverse() : segs)
  function vista() {
    const LW = Y - G
    for (const n of [1, -1]) { // the north and the south half mirror each other
      const side = n > 0 ? wall(X1, Y, X0, Y) : wall(X0, -Y, X1, -Y), L = X1 - X0
      const at = (a: number, b: number): [number, number] => (n > 0 ? [a, b] : [L - b, L - a]) // a, b from the Rhine corner
      const near = n > 0 ? 'l' : 'r', far = n > 0 ? 'r' : 'l' // the Rhine end and the harbour end of a piece
      const west = n > 0 ? wall(X0, Y, X0, G) : wall(X0, -G, X0, -Y), east = n > 0 ? wall(X1, G, X1, Y) : wall(X1, -Y, X1, -G)
      const wAt = (a: number, b: number): [number, number] => (n > 0 ? [a, b] : [LW - b, LW - a]), eAt = (a: number, b: number): [number, number] => (n > 0 ? [LW - b, LW - a] : [a, b]) // from the outer corner
      const yy = (d: number): [number, number] => (n > 0 ? [Y - d, Y] : [-Y, -Y + d])
      for (let r = 0; r < ROWS; r++) {
        const segs: Seg[] = [], add = (a: number, b: number, k: Seg[2]) => segs.push([...at(a, b), k])
        for (let c = r < ARM ? 0 : 8; c < 11; c++) {
          const a = c * BAY, b = a + BAY, m = a + BAY / 2, k = (c + r) % 3
          if (c === 0) { add(a, b, 'o'); openCorner(r, X1 - BAY, X1, ...yy(3.2), 1, n); balcony(side, r, ...at(-OUT, r % 3 === 0 ? 2 * BAY : BAY), near + far, 'c', r % 3 === 0 ? far : '') }
          else if (c === 10 && k !== 0) {
            if (k === 1) add(a, b, 'o'); else { add(a, m, 'w'); add(m, b, 'o') }
            openCorner(r, X0, X0 + (k === 1 ? BAY : BAY / 2), ...yy(2.7), -1, n)
            balcony(side, r, ...at(k === 1 ? a : m, b), near + far, '')
          } else if (k === 1) { add(a, b, 'l'); if (!(c === 1 && r % 3 === 0)) balcony(side, r, ...at(a, b), near + far, '', far) }
          else if (k === 2) { add(a, m, 'w'); add(m, b, 'l'); balcony(side, r, ...at(m, b), near + far, '', far) }
          else add(a, b, 'w')
        }
        storey(side, r, segs)
        const harbour = (10 + r) % 3 === 0
        storey(west, r, flip(harbour ? [[0, 2.9, 'w'], [2.9, 6, 'l'], [6, LW, 'w']] : [[0, 2.7, 'o'], [2.7, 8.1, 'w'], [8.1, LW, 'w']], LW, n < 0))
        if (harbour) balcony(west, r, ...wAt(0, 6), 'lr', '')
        if (r < ARM) {
          const wide = r % 2 === 0
          storey(east, r, flip([[0, 3.2, 'o'], ...(wide ? [[3.2, 6.4, 'l']] : [[3.2, 6.4, 'w']]) as Seg[], [6.4, 9.9, 'w'], [9.9, LW, 'w']], LW, n > 0))
          balcony(east, r, ...eAt(0, wide ? 6.4 : 3.2), n > 0 ? 'l' : 'r', near === 'l' ? 'r' : 'l')
        }
      }
      // the ground floor under the last storey: plinth, shop windows, louvres
      const g1 = cellTop(ROWS - 1) - H, xM = XM - X0
      for (const [f, a, b] of [[side, ...at(L - xM, L)], [west, 0, LW]] as [Frame, number, number][]) {
        rect(dark, f, a, b, 0, Z, 0); rect(alt, f, a, b, 4.9, g1, 0)
        const n = Math.round((b - a) / 6.6), w = (b - a) / n
        tile(alt, f, [a, b, Z, 4.9], 0, Array.from({ length: n }, (_, i): R4 => [a + i * w + 0.5, a + (i + 1) * w - 0.5, Z + 0.35, 4.6]))
        for (let i = 0; i < n; i++) {
          const s0 = a + i * w + 0.5, s1 = a + (i + 1) * w - 0.5
          pocket(dark, f, s0, s1, Z + 0.35, 4.6, 0, 0.25, win)
          if (hi) { for (let j = 1; j < 4; j++) { const s = s0 + ((s1 - s0) * j) / 4; bar(dark, f, s - 0.06, s + 0.06, Z + 0.35, 4.6, -0.25, -0.1, 'bt') } for (const t of [3.6, 4.05]) bar(alt, f, s0, s1, t, t + 0.2, -0.25, -0.03, 'lr') }
        }
      }
    }
  }
  /** Plain window bands, for the walls inside the slot. */
  function bands(f: Frame, len: number, r1: number, flush = false) {
    const n = Math.max(1, Math.round(len / 9))
    for (let r = 0; r < r1; r++) storey(f, r, Array.from({ length: n }, (_, i): Seg => [(len * i) / n, (len * (i + 1)) / n, 'w']), flush || !hi)
  }

  // ================ facades
  const LEN = X1 - X0, W = Y - G
  if (nord) vista()
  for (const n of [1, -1]) {
    const side = n > 0 ? wall(X1, Y, X0, Y) : wall(X0, -Y, X1, -Y), at = (x0: number, x1: number): [number, number] => (n > 0 ? [X1 - x1, X1 - x0] : [x0 - X0, x1 - X0])
    // the long side: glazed tower and arm, with the pale metal border between them
    if (!nord) {
      curtain(side, LEN, B, GT, 1, 1)
      const [a, b] = at(X0, XM)
      curtain(side, LEN, Z, B, n > 0 ? 2 : 1, n > 0 ? 1 : 2, 0.1, a, b)
      rect(dark, side, ...at(X0, XM), 0, Z, -0.05)
    }
    clad(side, ...at(XM, X1), U, B, 1.35, true)
    if (hi || rec) bar(metal, side, ...at(XM, XT), 0, Z + 0.25, -0.1, 0, 'b' + (n > 0 ? 'l' : 'r')); else rect(metal, side, ...at(XM, XT), 0, Z + 0.25, 0)
    clad(side, ...at(XM, XT), Z + 0.25, U)
    // ends of the halves, and the slot between them
    const west = n > 0 ? wall(X0, Y, X0, G) : wall(X0, -G, X0, -Y), east = n > 0 ? wall(X1, G, X1, Y) : wall(X1, -Y, X1, -G)
    const wn = n > 0 ? wall(X0, G, XN, G) : wall(XN, -G, X0, -G), en = n > 0 ? wall(XB, G, X1, G) : wall(X1, -G, XB, -G), hs = n > 0 ? wall(S.strip, G, XH, G) : wall(XH, -G, S.strip, -G)
    if (nord) { bands(wn, XN - X0, ROWS); bands(en, X1 - XB, ARM); bands(hs, XH - S.strip, ARM, true); rect(alt, wn, 0, XN - X0, 0, cellTop(ROWS - 1) - H, 0) }
    else {
      curtain(west, W, Z, GT, 1, 1); rect(dark, west, 0, W, 0, Z, -0.05)
      curtain(east, W, B, GT, 1, 1, mitte ? 0.8 : 0.12)
      curtain(wn, XN - X0, Z, GT, n > 0 ? 1 : 0, n > 0 ? 0 : 1); rect(dark, wn, n > 0 ? 0.05 : 0, XN - X0 - (n > 0 ? 0 : 0.05), 0, Z, -0.05)
      curtain(en, X1 - XB, B, GT, n > 0 ? 0 : 1, n > 0 ? 1 : 0)
      curtain(hs, XH - S.strip, B, GT, 0, 0)
    }
    clad(east, 0, W, U, B, 1.35, true)
    clad(en, 0, X1 - XB, U, B, 1.35, true)
    clad(hs, 0, XH - S.strip, U, B, 1.35, true)

    // the tower's Rhine face under the arm: metal with a row of slots a storey
    const tf = n > 0 ? wall(XT, G, XT, Y) : wall(XT, -Y, XT, -G), a = n > 0 ? W - 9.4 : 4, b = a + 5.4 // 4 to 9.4 m from the outer edge
    const row0 = nord ? U - 1.1 : U - 2, h = nord ? 1.1 : 1.2, slots: [number, number][] = [[Z + 0.25, Z + 2.55]]
    for (let z = row0; z > Z + 3.4; z -= H) slots.push([z - h / 2, z + h / 2])
    slots.sort((p, q) => p[0] - q[0])
    const foot = Z + 0.25
    const flat = (s0: number, s1: number, t0: number, t1: number) => {
      if (!hi) { rect(metal, tf, s0, s1, t0, t1, 0); return }
      rect(metal, tf, s0, s1, t0, t1, -0.06)
      const k = Math.max(1, Math.round((t1 - t0) / 1.2)), g = 0.07
      for (let i = 0; i < k; i++) bar(metal, tf, s0 + (s0 ? g : 0), s1 - (s1 < W ? g : 0), t0 + ((t1 - t0) * i) / k + (i ? g / 2 : 0), t0 + ((t1 - t0) * (i + 1)) / k - (i < k - 1 ? g / 2 : 0), -0.06, 0, (i || t0 > foot + 0.01 ? '' : 'b') + (i < k - 1 || t1 < U - 0.01 ? '' : 't'))
    }
    // plain under the plaza, where the ground covers it
    if (hi) { bar(metal, tf, 0, a, 0, foot, -0.1, 0, 'lrb'); bar(metal, tf, b, W, 0, foot, -0.1, 0, 'lrb'); bar(metal, tf, a, b, 0, foot, -0.06, 0, 'lrb') } else rect(metal, tf, 0, W, 0, foot, 0)
    flat(0, a, foot, U); flat(b, W, foot, U)
    let t = foot
    for (const [p, q] of slots) {
      if (p > t + 0.01) flat(a, b, t, p)
      t = q
      const c = n > 0 ? b - 1.3 : a // the shutter
      if (!hi) { rect(dark, tf, c, c + 1.3, p, q, 0); rect(win, tf, n > 0 ? a : a + 1.3, n > 0 ? c : b, p, q, 0); continue }
      pocket(dark, tf, a, b, p, q, -0.06, 0.24, win) // from behind the panels, whose joints are open beside it
      bar(dark, tf, c, c + 1.3, p, q, -0.3, -0.12, n > 0 ? 'btr' : 'btl')
      if (hi) for (let i = 1; i < 3; i++) { const s = (n > 0 ? a : a + 1.3) + (4.1 * i) / 3; bar(dark, tf, s - 0.05, s + 0.05, p, q, -0.3, -0.18, 'bt') }
    }
    flat(a, b, t, U)
    // the jambs of the recess the strip stands in
    const jamb = n > 0 ? wall(S.strip, G, XT, G) : wall(XT, -G, S.strip, -G)
    rect(metal, jamb, 0, XT - S.strip, 0, U, 0)

    // the underside, with its sunk lights
    const y0 = n > 0 ? G : -Y, lights = [-7.9, -2.6, 5.6, 16.3, 29.8].map((x): R4 => n > 0 ? [x - 0.6, x + 0.6, -(Y - 4), -(Y - 9.4)] : [x - 0.6, x + 0.6, Y - 9.4, Y - 4])
    tile(metal, DOWN, [XT - (hi ? 0.07 : 0), X1, -(y0 + W), -y0], -U, lights)
    for (const [p, q, r, s] of lights) if (hi) pocket(dark, DOWN, p, q, r, s, -U, 0.35, dark); else rect(dark, DOWN, p, q, r, s, -U)
  }

  // ---- the strips: under the arm, both ends of the opening, the Rhine-side recess
  const up = hi || nord ? GT : E - 0.3 // the cornice covers what is above; the low glass meets the roof
  const over = nord ? 0.06 : 0 // its bars run on into the jambs
  strip(wall(S.strip, -G - over, S.strip, G + over), 2 * (G + over), Z + 3.4, up)
  { // the entrance at its foot
    const f = wall(S.strip, -G, S.strip, G)
    rect(dark, f, 0, 2 * G, 0, Z + 0.15, 0)
    rect(dark, f, 0, 2 * G, Z + 3, Z + 3.4, 0)
    rect(win, f, 0, 2 * G, Z + 0.15, Z + 3, hi ? -0.1 : 0)
    for (const s of [0.15, 2.2, 3.4, 4.6, 6.65]) bar(dark, f, s - 0.09, s + 0.09, Z + 0.15, Z + 3, hi ? -0.1 : 0, hi ? 0.05 : 0.08, 'bt')
    bar(dark, f, 1.9, 4.9, Z + 3.02, Z + 3.24, 0, 1.6) // canopy
  }
  strip(wall(XH, G, XH, -G), 2 * G, U, up)
  strip(wall(XB, -G, XB, G), 2 * G, U, up)

  // ---- the harbour-side stair behind clear glass, up to the top of the set-back storey
  {
    const back = -28.6, t = P - 0.55, f = wall(XN, G, XN, -G)
    rect(win, wall(back, G, back, -G), 0, 2 * G, 0, t, 0)
    rect(metal, wall(back, -G, XN, -G), 0, back - XN, 0, t, 0); rect(metal, wall(XN, G, back, G), 0, back - XN, 0, t, 0)
    glass.quad(pt(f, 0, Z, -0.05), pt(f, 2 * G, Z, -0.05), pt(f, 2 * G, t, -0.05), pt(f, 0, t, -0.05))
    rect(dark, f, 0, 2 * G, 0, Z, 0); rect(dark, DOWN, XN, back, -G, G, -t); rect(dark, UP, XN, back, -G, G, Z)
    const n = Math.round((t - Z) / (hi ? H / 3 : nord ? 2 * H : H))
    for (let i = 0; i <= n; i++) { const z = Z + ((t - Z - 0.12) * i) / n; bar(dark, f, 0, 2 * G, z, z + 0.12, -0.12, 0.05, 'lr', hi ? 'k' : '') }
    for (const s of hi ? [0.08, G, 2 * G - 0.08] : [0.12, 2 * G - 0.12]) bar(dark, f, s - 0.08, s + 0.08, Z, t, -0.12, 0.1, 'bt', 'k')
    if (hi) stairs(XN + 0.35, back - 0.15, G - 0.2, Z, H, Math.floor((t - Z - 1) / H))
    else for (let z = Z + H; z < t - 1; z += H) box(metal, XN + 0.35, back - 0.15, -G + 0.2, G - 0.2, z - 0.35, z, 'e')
  }

  // ---- the glass stair and lift tower under the arm
  {
    const x0 = XH + 0.1, x1 = XB, y = G, o: [number, number][] = [[x0, -y], [x1, -y], [x1, y], [x0, y]]
    ring(dark, o, -0.6, 0.15, 0, Z + 0.1)
    rect(dark, UP, x0, x1, -y, y, Z)
    for (const [a, b] of [[o[0], o[1]], [o[1], o[2]], [o[2], o[3]], [o[3], o[0]]]) { const f = wall(...a, ...b), l = Math.hypot(b[0] - a[0], b[1] - a[1]); glass.quad(pt(f, 0, Z, -0.08), pt(f, l, Z, -0.08), pt(f, l, U, -0.08), pt(f, 0, U, -0.08)) }
    for (const [x, sx] of [[x0, 1], [x1, -1]]) for (const s of [1, -1]) box(dark, Math.min(x, x + sx * 0.22), Math.max(x, x + sx * 0.22), Math.min(s * y, s * (y - 0.22)), Math.max(s * y, s * (y - 0.22)), Z, U, 'bt')
    const n = Math.round((U - Z) / (hi ? 1.2 : nord ? 7 : 3.6))
    for (let i = 1; i <= n; i++) { const z = Z + ((U - Z) * i) / n; ring(dark, o, -0.14, 0.12, z - (hi ? 0.11 : 0.2), i < n ? z - 0.02 : hi ? z + 0.06 : z) }
    rect(metal, DOWN, x0, x1, -y, y, -U)
    box(metal, 16.6, 20.4, -1.9, 1.9, Z, U, 'bt') // lift shaft
    const st = Math.floor((U - Z) / H)
    if (hi) {
      stairs(12.1, 15.1, y - 0.35, Z, H, st)
      for (let i = 1; i <= st; i++) { const z = Z + i * H; if (z < U - 0.5) box(metal, 15.1, 16.6, -y + 0.35, y - 0.35, z - 0.25, z, 'e') }
      for (const s of [-1, 1]) for (const x of [21.6]) box(metal, x - 0.2, x + 0.2, s * 2.5 - 0.2, s * 2.5 + 0.2, Z, U, 'bt')
      const f = wall(x0, -y, x1, -y) // the door on the south side
      bar(dark, f, 6.2, 7.8, Z, Z + 2.6, -0.14, 0.14); bar(win, f, 6.4, 7.6, Z + 0.1, Z + 2.4, 0.14, 0.21)
    } else for (let i = 1; i <= st; i += 1) { const z = Z + i * H; if (z < U - 0.5) box(metal, 12.1, 16.6, -y + 0.4, y - 0.4, z - 0.3, z, 'e') }
  }

  // ================ roofs
  const outline: [number, number][] = [[X0, -Y], [X1, -Y], [X1, -G], [XB, -G], [XB, G], [X1, G], [X1, Y], [X0, Y], [X0, G], [XN, G], [XN, -G], [X0, -G]]
  const hole: [number, number][] = [[S.strip, -G], [S.strip, G], [XH, G], [XH, -G]]
  const flat = E - 0.3
  for (const y of [-1, 1]) rect(roof, UP, X0, X1, y > 0 ? G : -Y, y > 0 ? Y : -G, flat)
  rect(roof, UP, -28.6, S.strip, -G, G, flat); rect(roof, UP, XH, XB, -G, G, flat)
  ring(dark, outline, -0.55, nord ? 0.06 : -0.06, GT, E, 9)
  if (nord) ring(dark, hole, -0.4, 0.05, GT, E)
  else ring(dark, hole, -0.4, -0.06, GT, E)

  // ---- the set-back storey
  const [w0, w1, wy] = S.pent, [h0, h1, hy] = S.well
  const bump = nord // its middle reaches out to the stair
  const pent: [number, number][] = bump ? [[w0, -wy], [w1, -wy], [w1, wy], [w0, wy], [w0, 4.5], [XN, 4.5], [XN, -4.5], [w0, -4.5]] : [[XN, -wy], [w1, -wy], [w1, wy], [XN, wy]]
  const well: [number, number][] = [[h0, -hy], [h0, hy], [h1, hy], [h1, -hy]]
  const base = flat - 0.02, cop = nord ? P - 1.25 : P - 0.35
  pent.forEach((a, i) => {
    const b = pent[(i + 1) % pent.length], f = wall(...a, ...b), l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (f.n[0] < -0.5 && Math.min(a[1], b[1]) < 0 && Math.max(a[1], b[1]) > 0) { // the stair's glass comes up through it
      const m = a[1]
      const pane = nord ? alt : dark
      const c = nord ? 0.1 : 0
      rect(pane, f, c, m - G, base, P, 0); rect(pane, f, m + G, l - c, base, P, 0); rect(pane, f, m - G, m + G, P - 0.55, P, 0)
      return
    }
    if (nord) {
      const inner = (q: [number, number]) => (q[0] === w0 && Math.abs(q[1]) === 4.5 ? -0.12 : 0.1) // panes run on into the inner corners
      rect(win, f, inner(a), l - inner(b), base, cop, -0.1)
      const n = Math.max(1, Math.round(l / (hi ? 1.6 : 6.4)))
      for (let k = 0; k <= n; k++) { const s = Math.min(l - 0.07, Math.max(0.07, (l * k) / n)); bar(dark, f, s - 0.07, s + 0.07, base, cop, -0.1, -0.01, 'bt') }
      return
    }
    // sheet metal; on Kranhaus Süd the corner to the Rhine and the north is glazed
    const g: [number, number] | null = S.kind !== 'sued' ? null : f.n[0] > 0.5 ? [l - 6.6, l] : f.n[1] > 0.5 ? [0, 9.5] : null
    if (g) {
      rect(dark, f, 0, g[0], base, cop, 0); rect(dark, f, g[1], l, base, cop, 0)
      const e0 = g[0] === 0 ? 0.1 : g[0], e1 = g[1] === l ? l - 0.1 : g[1]
      rect(win, f, e0, e1, base, cop, -0.1)
      const n = Math.round((g[1] - g[0]) / (hi ? 1.35 : 3.2))
      for (let k = 0; k <= n; k++) { const s = Math.min(g[1] - 0.06, Math.max(g[0] + 0.06, g[0] + ((g[1] - g[0]) * k) / n)); bar(metal, f, s - 0.06, s + 0.06, base, cop, -0.1, -0.02, 'bt') }
    } else rect(dark, f, 0, l, base, cop, 0)
    if (hi) { const n = Math.round(l / 5.4); for (let k = 1; k < n; k++) { const s = (l * k) / n; if (!g || s < g[0] - 0.3 || s > g[1] + 0.3) bar(dark, f, s - 0.12, s + 0.12, base, cop, 0, 0.07, 'bt') } }
  })
  well.forEach((a, i) => { const b = well[(i + 1) % 4], f = wall(...b, ...a); void f; const k = wall(...a, ...b); rect(dark, k, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), nord ? E - 0.3 : base, P, 0) })
  ring(dark, pent, -0.5, nord ? 0.12 : 0.08, cop, P)
  ring(dark, well, -0.4, 0.05, P - 0.3, P + 0.02)
  if (h1 < XH) rect(dark, DOWN, h1, XH, -G, G, -(E - 0.3)) // where the storey reaches over the opening
  const rz = P - 0.12, pw = bump ? w0 : XN
  rect(roof, UP, pw, h0, -wy, wy, rz); rect(roof, UP, h1, w1, -wy, wy, rz); rect(roof, UP, h0, h1, hy, wy, rz); rect(roof, UP, h0, h1, -wy, -hy, rz)
  if (bump) rect(roof, UP, XN, w0, -4.5, 4.5, rz)

  // ---- roof plant
  for (const [x, y, a, b, h, m] of S.plant) {
    if (!hi && a * b * h < 3) continue
    box(m === 'd' ? dark : metal, x - a, x + a, y - b, y + b, rz - 0.02, rz + h, 'b')
    if (m === 'g' && hi) box(alt, x - a + 0.15, x + a - 0.15, y - b + 0.15, y + b - 0.15, rz + h - 0.01, rz + h + 0.12, 'b')
  }
  for (const [x, y, r, h] of S.vents) {
    const n = hi ? 12 : 6, c = (z: number) => Array.from({ length: n }, (_, i): V3 => [x + r * Math.cos((i * 2 * Math.PI) / n), y + r * Math.sin((i * 2 * Math.PI) / n), z])
    metal.loft([c(rz - 0.02), c(rz + h)]); metal.cap(c(rz + h), true)
  }

  // ---- railings on the terrace
  const rail = (o: [number, number][], h: number, d: number, pane: boolean, open = false) => {
    o.forEach((a, i) => {
      if (open && i === o.length - 1) return
      const b = o[(i + 1) % o.length], f = wall(...a, ...b), l = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (pane) glass.quad(pt(f, 0, E, -d), pt(f, l, E, -d), pt(f, l, E + h, -d), pt(f, 0, E + h, -d))
      if (!hi) return
      bar(metal, f, 0, l, E + h - 0.04, E + h + 0.03, -d - 0.15, -d + 0.07, '', 'k')
      const n = Math.max(1, Math.round(l / 2.7))
      for (let k = 0; k < n; k++) bar(metal, f, 0.45 + (l * k) / n, 0.51 + (l * k) / n, E - 0.05, E + h - 0.04, -d - 0.14, -d - 0.07, 'bt', 'k')
    })
  }
  if (nord) rail(grow(outline, -0.25), 0.95, 0, true)
  else if (mitte) { if (hi) rail(grow(outline, -0.3), 0.55, 0, false) }
  else {
    rail([[X1 - 0.3, G + 0.3], [X1 - 0.3, Y - 0.3], [14, Y - 0.3]], 1.1, 0, true, true)
    rail([[XB + 0.1, G + 0.3], [X1 - 0.3, G + 0.3]], 1.1, 0, true, true)
    if (hi) rail([[14, Y - 0.3], [X0 + 0.3, Y - 0.3], [X0 + 0.3, G + 0.3]], 0.4, 0, false, true)
    if (hi) rail([[X0 + 0.3, -G - 0.3], [X0 + 0.3, -Y + 0.3], [X1 - 0.3, -Y + 0.3], [X1 - 0.3, -G - 0.3], [XB + 0.1, -G - 0.3]], 0.4, 0, false, true)
  }

  // Everything stands LIFT higher; what starts at y = 0 only grows a plain foot.
  for (const p of [metal, dark, win, alt, glass, roof]) for (let i = 1; i < p.pos.length; i += 3) if (Math.abs(p.pos[i]) > 1e-6) p.pos[i] += S.lift

  // Night: lamps on the plaza light the underside and, faintly, the metal of the tower below it.
  const flood = ([, , y]: V3, n: V3, z = y - S.lift) => (z > U + 0.6 || z < -0.1 ? 0 : n[2] < -0.5 && z > U - 0.1 ? 0.5 : n[0] > 0.5 ? 0.12 + 0.2 * (z / U) : 0.1)
  return [
    { part: metal, material: { ...finish('pale-metal', nord ? 0xdfe1e0 : mitte ? 0xe6e8e7 : 0xeaebe8, 0.6), floodlight: flood } },
    { part: dark, material: finish('dark-metal', nord ? 0x695f5d : mitte ? 0x4d5560 : 0x4a4f57, 0.7) },
    { part: win, material: windowVariant(1, nord ? 0x64748a : mitte ? 0x567796 : 0x587687) },
    { part: alt, material: nord ? finish('cream-spandrel', 0xe6dfd2) : windowVariant(2, mitte ? 0xb8c2c9 : 0xa9c4d0) },
    { part: glass, material: { name: 'glass', color: nord ? 0x8fb0b0 : 0x93b7c4, roughness: 0.2, opacity: 0.32, doubleSided: true } },
    { part: roof, material: finish('gravel-roof', nord ? 0xb7a698 : mitte ? 0xa6a5a2 : 0x8b8d90) },
  ]
}

/** Builds and writes models/<id>.glb and models/<id>.detail.glb. */
export async function write(id: string, S: Spec) {
  for (const [hi, file, maxTris, maxBytes] of [[false, `${id}.glb`, 5000, 238e3], [true, `${id}.detail.glb`, 36000, 1.43e6]] as const) {
    const parts = build(S, hi).filter((p) => p.part.triangles > 0), size = () => writeGlb(S.title, parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes)) // OPEN=1: a quick look without the last step
    const glb = size()
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
