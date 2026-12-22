/**
 * Hoesch-Museum, Dortmund, Eberhardstraße 12: the gatehouse ("Portierhaus") of
 *   the Westfalenhütte steelworks, about 1913, by Steinbach & Lutter. A low
 *   hall with rusticated piers, round-arched bays and a pedimented middle, a
 *   three-storey gabled block with the entrance, and the arch of the works
 *   gate. Low and detail models. Uses the drawing kit exported by
 *   dortmund-opernhaus.ts.
 *
 * Frame while drawing: x across the hall to the east (court side), y along it
 *   to the north, z up, metres; bearing 13. Origin 7.48083 E 51.52963 N.
 *   Heights are given above sea level and lowered by DATUM.
 *
 * Which building: OSM's museum node 12144775680 (Eberhardstraße 12) stands in
 *   way/53753988, tagged with house number 14, and the photos of the museum's
 *   entrance and sign show that building. relation/15331665 ("ThyssenKrupp
 *   Hauptverwaltung") carries number 12 but is the steelworks' head office next
 *   door. Between them stands only the works gate, an unroofed arched wall
 *   0.9 m thick, not in OSM. It is drawn with the gatehouse, up to the
 *   pier right of the big arch, and ends 1 m short of the head office. The small
 *   side gate between that pier and the head office's brick wall is left out,
 *   so that the model stays clear of the neighbour. So only way/53753988 is
 *   modelled. The steel bungalow L141 (way/1313121095), the garage, the head
 *   office and a white container in the court are other things, left out.
 *
 * Sources
 *
 * - OpenStreetMap, ODbL: way/53753988, node 12144775680.
 *
 * - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *   orthophoto, LoD2 solids. https://www.opengeodata.nrw.de/produkte/geobasis/
 *
 * - Wikimedia Commons photos:
 *
 *   Hoesch-Museum.jpg — Kassander der Minoer, CC BY-SA 3.0, 2006-06-18 (court side)
 *     https://commons.wikimedia.org/wiki/File:Hoesch-Museum.jpg
 *   Hoesch-Museum Baugrundsetzung.jpg — Johannes Reimer, CC BY 4.0, 2025-04-04 (west side)
 *     https://commons.wikimedia.org/wiki/File:Hoesch-Museum_Baugrundsetzung.jpg
 *   Hoesch-Museum Eingangsschild.jpg — Johannes Reimer, CC BY 4.0, 2025-04-04 (sign and front)
 *     https://commons.wikimedia.org/wiki/File:Hoesch-Museum_Eingangsschild.jpg
 *
 * - Date and architects: city of Dortmund's pages on the museum (they give
 *   1912/13 to 1914), https://www.dortmund.de/themen/freizeit-und-kultur/museen-und-kunst/hoesch-museum/
 *
 * Look-only sources, which shaped nothing: Mbdortmund's photos of March 2008
 *   (GFDL 1.2), Hoesch-Museum-IMG 1014 to 1034. "Hoesch Museum Dortmund.JPG"
 *   (2008) and "Hoesch-Museum Eingang Verwaltungsgebäude.jpg" show the head
 *   office and were not used.
 *
 * Measured: plan (orthophoto, LoD2 and OSM, which lie within 0.8 m; the hall's
 *   west wall follows the orthophoto's eaves), all roof
 *   planes, hips and valleys, eaves 80.9, 86.7 and 88.0 m, ridges 83.3, 84.3
 *   and 92.05 m, rooflights, sign, gate wall.
 *
 * Read off the 2006 photo, with the camera solved from the outline (5 px):
 *   arches of the front (springing 78.4 m), pairs of windows of the upper
 *   floors, string courses, round gable window, doorways, gate arch, piers,
 *   four bays south of the pediment. From the 2025 photos: the sign's
 *   lettering, the west side with its gable, three narrow bays under it, one
 *   window and three blind bays south of it, windows north of it.
 *
 * Estimated: depths of niches and mouldings; the bays between pediment and
 *   front: four on each side at the spacing of the others (three show on the
 *   west, two on the court side); widths in the pediment bays.
 *
 * Not in any usable photo: the south end of the hall, drawn with three blind
 *   bays like those round the corner on the west; the north, west and
 *   east sides of the tall block, where the front's window pairs are carried on
 *   (none in the east side's ground floor); the back of the gate wall.
 *
 * Night: no night photo; windows follow the catalog's default, nothing is
 *   floodlit.
 *
 * Ground: y = 0 is the lowest map terrain under the building (75.1 m). The
 *   court lies at 75.3 m; on the west the map's terrain stands at 75.7 m.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, block, box, face, lettering, panel, poly, reveal, wall, type Face, type Rect, type XY } from './dortmund-opernhaus'
import { Pen, strokes } from './lettering'
import { writeFileSync } from 'node:fs'

// ===== Heights: metres above sea level, turned into model heights ===========
const DATUM = 75.1
const Z = (asl: number) => asl - DATUM
const EAVE = Z(80.9), RIDGE = Z(83.3), PED = Z(84.3) // hall, its middle
const HI = Z(88), WING = Z(86.7), TOP = Z(92.05) // tall block, its west wing
const COURT = Z(75.3), SPRING = Z(78.4), SILL = Z(76.9)

// ===== Plan ===================================================================
const O = 0.3 // eaves overhang of the hall
const HX0 = -7.5, HX1 = 6.1, PX = 8.1, HY0 = -31.25, PY0 = -16.6, PY1 = -6.2, FY = 7.05, PM = (PY0 + PY1) / 2, RX = 1.9
const hallP: XY[] = [[HX0, HY0], [HX1, HY0], [HX1, PY0], [PX, PY0], [PX, PY1], [HX1, PY1], [HX1, FY], [HX0, FY]]
const BX0 = 1.05, BX1 = 13.3, BY1 = 25.6, WX0 = -6.2, WY1 = 24.3, BM = 7.18, WM = 15.65, Q = 0.3
const tallP: XY[] = [[WX0, FY], [BX1, FY], [BX1, BY1], [BX0, BY1], [BX0, WY1], [WX0, WY1]]

type Bay = { c: number; w: number; blind?: boolean; crown?: number }

export function build(D: boolean) {
  const plaster = new Part(), dress = new Part(), roof = new Part(), rust = new Part(), win = new Part(), iron = new Part()
  const edge = (p: XY[], i: number) => face(p[i], p[(i + 1) % p.length])
  const SEG = D ? 12 : 8
  /** Height of an arch over s: a half circle, or flatter with a smaller rise. */
  const arc = (c: number, hw: number, spring: number, rise: number) => (s: number) => spring + rise * Math.sqrt(Math.max(0, 1 - ((s - c) / hw) ** 2))
  const steps = (c: number, hw: number) => Array.from({ length: SEG + 1 }, (_: unknown, i: number) => c - hw * Math.cos((Math.PI * i) / SEG))

  /** The wall left over between an arch and the rectangle round it. */
  const spandrel = (p: Part, F: Face, c: number, hw: number, spring: number, rise: number, d: number) => {
    const z = arc(c, hw, spring, rise), ss = steps(c, hw), crown = spring + rise
    for (let i = 0; i < SEG; i++) { const a = ss[i], b = ss[i + 1]; poly(p, [F.P(a, z(a), d), F.P(b, z(b), d), F.P(b, crown, d), F.P(a, crown, d)], [F.n[0], F.n[1], 0]) }
  }
  /** Jambs and soffit of an arched opening between two depths. */
  const jambs = (p: Part, F: Face, c: number, hw: number, z0: number, spring: number, rise: number, d0: number, d1: number) => {
    const z = arc(c, hw, spring, rise), ss = steps(c, hw)
    for (const [s, o] of [[c - hw, 1], [c + hw, -1]]) poly(p, [F.P(s, z0, d0), F.P(s, z0, d1), F.P(s, spring, d1), F.P(s, spring, d0)], [F.t[0] * o, F.t[1] * o, 0])
    for (let i = 0; i < SEG; i++) { const a = ss[i], b = ss[i + 1], m = (a + b) / 2 - c; poly(p, [F.P(a, z(a), d0), F.P(b, z(b), d0), F.P(b, z(b), d1), F.P(a, z(a), d1)], [(-m * F.t[0]) / hw, (-m * F.t[1]) / hw, -Math.max(0.02, Math.sqrt(Math.max(0, 1 - (m / hw) ** 2)))]) }
  }
  /** Raised band round the head of an arch. */
  const band = (F: Face, c: number, hw: number, spring: number, rise: number, w: number, d: number) => {
    const at = (i: number, r: number, k: number): V3 => { const g = (Math.PI * i) / SEG; return F.P(c - (hw + r) * Math.cos(g), spring + (rise + r) * Math.sin(g), k) }
    for (let i = 0; i < SEG; i++) {
      const g = (Math.PI * (i + 0.5)) / SEG, u: V3 = [-Math.cos(g) * F.t[0], -Math.cos(g) * F.t[1], Math.sin(g)]
      poly(dress, [at(i, 0, d), at(i + 1, 0, d), at(i + 1, w, d), at(i, w, d)], [F.n[0], F.n[1], 0])
      poly(dress, [at(i, w, 0), at(i + 1, w, 0), at(i + 1, w, d), at(i, w, d)], u)
      poly(dress, [at(i, 0, 0), at(i + 1, 0, 0), at(i + 1, 0, d), at(i, 0, d)], [-u[0], -u[1], -u[2]])
    }
    for (const i of [0, SEG]) poly(dress, [at(i, 0, 0), at(i, w, 0), at(i, w, d), at(i, 0, d)], [0, 0, -1])
  }
  /** Flat window: pane, white bars. */
  const pane = (F: Face, r: Rect, dep: number, sBars: number[], zBars: number[]) => {
    panel(win, F, r, -dep); reveal(plaster, F, r, -dep, 0)
    const f = D ? 0.07 : 0.11, d1 = -dep + 0.07
    if (D) {
      box(plaster, F, r.s0, r.s1, r.z0, r.z0 + f, -dep, d1, 'lrb'); box(plaster, F, r.s0, r.s1, r.z1 - f, r.z1, -dep, d1, 'lrt')
      box(plaster, F, r.s0, r.s0 + f, r.z0 + f, r.z1 - f, -dep, d1, 'ltb'); box(plaster, F, r.s1 - f, r.s1, r.z0 + f, r.z1 - f, -dep, d1, 'rtb')
    }
    const e = D ? f : 0
    for (const z of zBars) box(plaster, F, r.s0 + e, r.s1 - e, z - f / 2, z + f / 2, -dep, d1, 'lr')
    const zs = [r.z0 + e, ...zBars.flatMap((z: number) => [z - f / 2, z + f / 2]), r.z1 - e]
    for (const s of sBars) for (let i = 0; i < zs.length; i += 2) box(plaster, F, s - f / 2, s + f / 2, zs[i], zs[i + 1], -dep, d1, 'tb')
  }
  /** Rusticated pier from z0 up to its capital under the cornice. */
  const pier = (F: Face, s0: number, s1: number, z0: number, z1: number, d = 0.16) => {
    const base = Z(76.05), cap = z1 - 0.62
    box(dress, F, s0 - 0.05, s1 + 0.05, z0, base, 0, d + 0.07, 'b')
    if (!D) box(dress, F, s0, s1, base, z1, 0, d, 'tb')
    else {
      const n = 8, h = (cap - base) / n, g = 0.06
      box(dress, F, s0 + 0.05, s1 - 0.05, base, cap, 0, d - 0.06, 'tb')
      for (let i = 0; i < n; i++) box(dress, F, s0, s1, base + i * h + (i ? g / 2 : 0), base + (i + 1) * h - (i < n - 1 ? g / 2 : 0), 0, d, i ? '' : 'b')
      box(dress, F, s0, s1, cap + 0.2, z1, 0, d, 'tb')
    }
    box(dress, F, s0 - 0.06, s1 + 0.06, cap, cap + 0.2, 0, d + 0.09)
  }
  /** A wall of round-arched bays: niches down to the ground with a window over a sill, or blind. */
  const arcade = (F: Face, z1: number, bays: Bay[], piers: [number, number][], foot = Z(75.6), dep = 0.42) => {
    const at = bays.map((b: Bay) => (b.blind ? 0.42 : dep))
    const hole = bays.map((b: Bay): Rect => ({ s0: b.c - b.w / 2, s1: b.c + b.w / 2, z0: 0, z1: (b.crown ?? SPRING + b.w / 2) }))
    wall(plaster, F, 0, F.L, 0, z1, hole)
    bays.forEach((b: Bay, i: number) => {
      const DEP = at[i]
      const hw = b.w / 2, h = hole[i], sp = h.z1 - hw, z = arc(b.c, hw, sp, hw)
      spandrel(plaster, F, b.c, hw, sp, hw, 0); jambs(plaster, F, b.c, hw, 0, sp, hw, -DEP, 0)
      if (D) band(F, b.c, hw, sp, hw, b.w > 2 ? 0.26 : 0.16, 0.07)
      if (b.w > 2 && D) for (const [a, k] of [[h.s0, 'l'], [h.s1 - 0.07, 'r']] as [number, string][]) box(dress, F, a, a + 0.07, sp - 0.2, sp, -DEP + 0.14, 0.07, k + 'K')
      if (b.blind) { panel(plaster, F, h, -DEP); box(dress, F, h.s0, h.s1, SILL - 0.18, SILL, -DEP, D ? -0.2 : -0.26, 'lr'); return }
      panel(plaster, F, { ...h, z1: SILL }, -DEP); panel(win, F, { ...h, z0: SILL }, -DEP)
      box(dress, F, h.s0, h.s1, SILL - 0.18, SILL, -DEP, 0.05, 'lr')
      if (D) for (const [a, k] of [[h.s0 - 0.05, 'r'], [h.s1, 'l']] as [number, string][]) box(dress, F, a, a + 0.05, SILL - 0.18, SILL, 0, 0.05, k)
      // glazing bars
      const f = D ? 0.07 : 0.13, d1 = -DEP + 0.08, big = b.w > 2, tr = sp - (big ? 0.05 : 0.25)
      box(plaster, F, h.s0, h.s1, tr - f, tr + f, -DEP, d1 + 0.02, 'lr')
      if (D) { box(plaster, F, h.s0, h.s1, SILL, SILL + 0.09, -DEP, d1, 'lrb'); for (const s of [h.s0, h.s1 - 0.08]) box(plaster, F, s, s + 0.08, SILL + 0.09, tr - f, -DEP, d1, s === h.s0 ? 'ltb' : 'rtb') }
      const n = D ? (big ? 4 : 3) : 2
      const cols = Array.from({ length: n - 1 }, (_: unknown, k: number) => h.s0 + (b.w * (k + 1)) / n)
      const q = D ? 0.035 : 0.055, lo = D ? SILL + 0.09 : SILL
      cols.forEach((s: number) => {
        const v = D && big && Math.abs(s - b.c) < 0.01 ? 0.055 : q
        box(plaster, F, s - v, s + v, lo, tr - f, -DEP, d1, 'tb'); box(plaster, F, s - v, s + v, tr + f, z(Math.abs(s - v - b.c) > Math.abs(s + v - b.c) ? s - v : s + v) + 0.02, -DEP, d1, 'tb')
      })
      if (D) for (const [z0, half] of [[lo + (tr - f - lo) / 3, hw], [lo + ((tr - f - lo) * 2) / 3, hw], [tr + f + (h.z1 - tr - f) * 0.48, 0]]) {
        const hw2 = half || hw * Math.sqrt(1 - ((z0 + 0.03 - sp) / hw) ** 2)
        box(plaster, F, b.c - hw2 + (half ? 0.08 : 0), b.c + hw2 - (half ? 0.08 : 0), z0 - 0.025, z0 + 0.025, -DEP, d1 - 0.02, 'lr')
      }
    })
    for (const [a, b] of piers) pier(F, a, b, 0, z1)
    if (!D) return
    // plinth between the piers
    const cuts = [0, ...bays.flatMap((_: Bay, i: number) => [hole[i].s0, hole[i].s1]), F.L]
    for (let i = 0; i < cuts.length; i += 2) if (cuts[i + 1] - cuts[i] > 0.05) box(dress, F, cuts[i], cuts[i + 1], 0, foot, 0, 0.06, 'b')
    hole.forEach((h: Rect, i: number) => box(dress, F, h.s0, h.s1, 0, foot, -at[i], -at[i] + 0.08, 'lrb'))
  }
  /** Moulding round an outline: each step is [z0, z1, out]. */
  const mitre = (p: XY[], i: number, d: number): XY => {
    const n = p.length, a = p[(i + n - 1) % n], b = p[i], f = face(a, b), g = face(b, p[(i + 1) % n]), k = f.t[0] * g.t[1] - f.t[1] * g.t[0]
    const u: XY = [b[0] + f.n[0] * d, b[1] + f.n[1] * d], v: XY = [b[0] + g.n[0] * d, b[1] + g.n[1] * d], s = ((v[0] - u[0]) * g.t[1] - (v[1] - u[1]) * g.t[0]) / k
    return [u[0] + f.t[0] * s, u[1] + f.t[1] * s]
  }
  const course = (part: Part, p: XY[], st: [number, number, number][], skip: number[] = [], lid = true) => {
    p.forEach((_: XY, i: number) => {
      if (skip.includes(i)) return
      const F = edge(p, i), n = p.length
      // square ends where the next side is left out, mitred corners elsewhere
      const P = (k: number, d: number, z: number): V3 => {
        if (skip.includes(k === i ? (i + n - 1) % n : (i + 1) % n)) return F.P(k === i ? 0 : F.L, z, d)
        const m = mitre(p, k % n, d); return [m[0], m[1], z]
      }
      st.forEach(([z0, z1, d]: [number, number, number], k: number) => {
        const under = k ? st[k - 1][2] : 0
        poly(part, [P(i, d, z0), P(i + 1, d, z0), P(i + 1, d, z1), P(i, d, z1)], [F.n[0], F.n[1], 0])
        poly(part, [P(i, d, z0), P(i + 1, d, z0), P(i + 1, under, z0), P(i, under, z0)], [0, 0, -1])
        if (k === st.length - 1 && lid) poly(part, [P(i, d, z1), P(i + 1, d, z1), P(i + 1, 0, z1), P(i, 0, z1)], [0, 0, 1])
      })
      // ends where the next side is left out
      for (const [a, nb, o] of [[i, (i + p.length - 1) % p.length, -1], [i + 1, (i + 1) % p.length, 1]]) if (skip.includes(nb)) for (const [z0, z1, d] of st) poly(part, [P(a, 0, z0), P(a, d, z0), P(a, d, z1), P(a, 0, z1)], [F.t[0] * o, F.t[1] * o, 0])
    })
  }
  /** Sloping cornice of a gable from (s, z) to (s, z) of the roof edge; the roof covers its top. */
  const rake = (F: Face, a: [number, number], b: [number, number], d: number, h: number) => {
    // every strip starts on the ledge of the cornice, so none lies in the cornice's own face
    const n: V3 = [F.n[0], F.n[1], 0], [lo, hi] = a[1] < b[1] ? [a, b] : [b, a], z = lo[1] - 0.02, k = (hi[0] - lo[0]) / (hi[1] - lo[1])
    const strip = (part: Part, h0: number, h1: number, q: number) => poly(part, [F.P(lo[0] + k * (h1 - 0.02), z, q), F.P(hi[0], hi[1] - h1, q), F.P(hi[0], hi[1] - h0, q), F.P(lo[0] + k * Math.max(0, h0 - 0.02), z, q)], n)
    const under = (h1: number, q: number) => poly(dress, [F.P(lo[0] + k * (h1 - 0.02), z, q), F.P(hi[0], hi[1] - h1, q), F.P(hi[0], hi[1] - h1, 0), F.P(lo[0] + k * (h1 - 0.02), z, 0)], [0, 0, -1])
    strip(roof, 0, 0.1, d); strip(dress, 0.1, h, d); under(h, d)
    if (D) { strip(dress, h, h + 0.17, d * 0.45); under(h + 0.17, d * 0.45) }
  }

  // ===== Hall: arcades ======================================================
  const W = 2.35
  arcade(edge(hallP, 0), EAVE, [2.45, 6.8, 11.15].map((c: number): Bay => ({ c, w: W, blind: true })), [[0.07, 1.05], [4.18, 5.07], [8.53, 9.42], [12.55, 13.53]], Z(75.95))
  const court: Bay[] = [2.4, 5.9, 9.4, 12.75].map((c: number): Bay => ({ c, w: W }))
  arcade(edge(hallP, 1), EAVE, court, [[0.07, 1.05], [3.75, 4.55], [7.25, 8.05], [10.7, 11.5], [14.1, 14.6]])
  arcade(edge(hallP, 2), EAVE, [], [[0.95, 1.93]])
  const slim: Bay[] = [2.35, 5.2, 8.05].map((c: number): Bay => ({ c, w: 1.35, crown: Z(79.5) }))
  const slimP: [number, number][] = [[0.07, 1.1], [3.35, 4.2], [6.2, 7.05], [9.3, 10.33]]
  arcade(edge(hallP, 3), EAVE, slim, slimP)
  arcade(edge(hallP, 4), EAVE, [], [[0.07, 1.05]])
  {
    const F = edge(hallP, 5)
    arcade(F, EAVE, [1.95, 5.25, 8.55, 11.8].map((c: number): Bay => ({ c, w: W })), [[0.05, 0.6], [3.2, 4], [6.5, 7.3], [9.75, 10.55]])
    // west side in one: from the tall block south
    const V = edge(hallP, 7), L = V.L, m = L - (PM - HY0) // middle of the pediment
    const s = (y: number) => FY - y
    arcade(V, EAVE, [
      ...[1.75, 5.1, 8.45, 11.75].map((c: number): Bay => ({ c, w: W })), ...[-2.85, 0, 2.85].map((k: number): Bay => ({ c: m + k, w: 1.35, crown: Z(79.5) })),
      { c: s(-18.95), w: W }, ...[-22.4, -25.85, -29.15].map((y: number): Bay => ({ c: s(y), w: W, blind: true })),
    ], [[3, 3.8], [6.35, 7.15], [9.7, 10.5], [m - 5.08, m - 4.15], [m - 1.85, m - 1], [m + 1, m + 1.85], [m + 4.15, m + 5.08], [s(-20.25), s(-21.05)], [s(-23.7), s(-24.5)], [s(-27.1), s(-27.9)], [L - 0.95, L - 0.07]], Z(75.95), 0.22)
  }
  // the hall is wider than the block it runs against
  poly(plaster, [[WX0, FY, 0], [HX0, FY, 0], [HX0, FY, EAVE + ((RIDGE - EAVE) * O) / (RX - HX0 + O)], [WX0, FY, EAVE + ((RIDGE - EAVE) * (WX0 - HX0 + O)) / (RX - HX0 + O)]], [0, 1, 0])
  course(dress, hallP, [[Z(80.42), Z(80.58), 0.2], [Z(80.58), EAVE, O]], [6], false)
  // pediments
  const zp = (y: number) => PED - ((PED - EAVE) * Math.abs(y - PM)) / (PY1 + O - PM)
  for (const [x, o] of [[PX, 1], [HX0, -1]]) {
    const F = o > 0 ? face([PX, PY0], [PX, PY1]) : face([HX0, PY1], [HX0, PY0]), H = F.L / 2
    poly(plaster, [[x, PY0, EAVE], [x, PY1, EAVE], [x, PY1, zp(PY1)], [x, PM, PED], [x, PY0, zp(PY0)]], [o, 0, 0])
    poly(dress, [F.P(-O, EAVE, 0), F.P(F.L + O, EAVE, 0), F.P(F.L + O, EAVE, O), F.P(-O, EAVE, O)], [0, 0, 1])
    rake(F, [-O, EAVE + 0.02], [H, PED], O, 0.34); rake(F, [H, PED], [F.L + O, EAVE + 0.02], O, 0.34)
    // blind oval
    const oval = (a: number, b: number, d: number): V3[] => Array.from({ length: 12 }, (_: unknown, i: number) => F.P(H + a * Math.cos((Math.PI * i) / 6), Z(82.15) + b * Math.sin((Math.PI * i) / 6), d))
    if (D) { const u = oval(0.36, 0.62, 0.08), v = oval(0.36, 0.62, 0), q = oval(0.24, 0.5, 0.08), r = oval(0.24, 0.5, 0); for (let i = 0; i < 12; i++) { const j = (i + 1) % 12, g = (Math.PI * (i + 0.5)) / 6, k: V3 = [F.t[0] * Math.cos(g), F.t[1] * Math.cos(g), Math.sin(g)]; poly(dress, [u[i], u[j], q[j], q[i]], [o, 0, 0]); poly(dress, [v[i], v[j], u[j], u[i]], k); poly(dress, [r[i], r[j], q[j], q[i]], [-k[0], -k[1], -k[2]]) } }
  }

  // ===== Hall: roofs ========================================================
  {
    const x0 = HX0 - O, x1 = HX1 + O, y0 = HY0 - O, p0 = PY0 - O, p1 = PY1 + O, e = EAVE, px = PX + O, RY = -27.2, RW = -3.7
    const off = ((PED - RIDGE) / (PED - EAVE)) * (p1 - PM), v0: V3 = [RX, PM - off, RIDGE], v1: V3 = [RX, PM + off, RIDGE]
    const up = (x: number, y: number): V3 => [x, y, 1]
    poly(roof, [[x0, y0, e], [x1, y0, e], [RX, RY, RIDGE], [RW, RY, RIDGE]], up(0, -0.5)); poly(roof, [[x0, y0, e], [RW, RY, RIDGE], [x0, -22.95, e]], up(-0.5, 0)); poly(roof, [[x0, -22.95, e], [RW, RY, RIDGE], [RX, RY, RIDGE]], up(0, 0.5))
    poly(roof, [[x0, -22.95, e], [RX, RY, RIDGE], v0, [x0, p0, e]], up(-0.2, 0)); poly(roof, [[x1, y0, e], [x1, p0, e], v0, [RX, RY, RIDGE]], up(0.5, 0))
    poly(roof, [[x0, p1, e], v1, [RX, FY, RIDGE], [x0, FY, e]], up(-0.2, 0)); poly(roof, [[x1, p1, e], [x1, FY, e], [RX, FY, RIDGE], v1], up(0.5, 0))
    for (const [y, v, n] of [[p0, v0, -0.6], [p1, v1, 0.6]] as [number, V3, number][]) poly(roof, [[RX, PM, PED], [x0, PM, PED], [x0, y, e], v, [x1, y, e], [px, y, e], [px, PM, PED]], up(0, n))
    if (D) {
      const w = 0.2, hip = (a: V3, b: V3) => bar(roof, a, b, w)
      hip([x0 + 0.05, y0 + 0.05, e + 0.02], [RW, RY, RIDGE]); hip([RW, RY, RIDGE], [RX, RY, RIDGE]); hip([x1 - 0.05, y0 + 0.05, e + 0.02], [RX, RY, RIDGE]); hip([RX, RY, RIDGE], [RX, v0[1] - 0.05, RIDGE]); hip([RX, v1[1] + 0.05, RIDGE], [RX, FY - 0.02, RIDGE]); hip([x0, PM, PED], [px, PM, PED])
      // gutters and rainwater pipes
      for (const [a, b] of [[[x1, y0 + 0.05], [x1, p0 - 0.02]], [[x1, p1 + 0.02], [x1, FY - 0.35]], [[x0, FY - 0.35], [x0, p1 + 0.05]], [[x0, p0 - 0.05], [x0, y0 + 0.05]], [[x0 + 0.05, y0], [x1 - 0.05, y0]]] as XY[][]) box(dress, face(a, b), 0, Math.hypot(b[0] - a[0], b[1] - a[1]), e - 0.12, e + 0.04, 0, 0.12, 'K')
      for (const [x, y] of [[PX + 0.33, PY0 + 0.35], [HX0 - 0.33, PY0 - 0.0], [HX0 - 0.33, PY1 + 0.0]]) bar(plaster, [x, y, 0], [x, y, EAVE - 0.1], 0.13)
    }
    // rooflights on the west slope
    const zw = (x: number) => e + ((RIDGE - e) * (x - x0)) / (RX - x0)
    for (const [x, y] of [[0.3, -1.6], [0.4, -20.3], [0.4, -25.2]]) block(plaster, x - 0.65, x + 0.65, y - 0.7, y + 0.7, zw(x - 0.65) - 0.05, zw(x + 0.65) + 0.28, 'b')
    block(plaster, -1.8, -0.55, -10.85, -9.7, zp(-9.7) - 0.05, zp(-10.85) + 0.25, 'b')
    if (D) for (const y of [-26, -21.5, -17.3, 0.8, 5]) block(iron, 3.75, 3.95, y - 0.1, y + 0.1, Z(81.9), Z(82.6), 'b')
  }

  // ===== Tall block: front ==================================================
  const S = edge(tallP, 0), at = (x: number) => x - WX0
  const PAIR = [-0.71, 0.71], F1: [number, number] = [Z(81.8), Z(83.25)], F2: [number, number] = [Z(85.4), Z(86.68)], GF: [number, number] = [Z(77), Z(78.7)]
  const pairs = (cs: number[], fl: [number, number][]): Rect[] => cs.flatMap((c: number) => fl.flatMap(([z0, z1]: [number, number]) => PAIR.map((k: number): Rect => ({ s0: c + k - 0.51, s1: c + k + 0.51, z0, z1 }))))
  const cross = (F: Face, rs: Rect[]) => rs.forEach((r: Rect) => pane(F, r, 0.2, [(r.s0 + r.s1) / 2], D ? [r.z0 + (r.z1 - r.z0) * 0.62, r.z0 + (r.z1 - r.z0) * 0.3] : []))
  const front = [3.52, BM, 10.84].map(at)
  const A1 = { c: at(7.2), hw: 1.15 }, A2 = { c: at(10.85), hw: 1.2 }
  const wingWin = pairs([at(-4.5), at(-1.1)], [F2])
  const fw = pairs(front, [F1, F2]), arches = [A1, A2].map((a: { c: number; hw: number }): Rect => ({ s0: a.c - a.hw, s1: a.c + a.hw, z0: 0, z1: SPRING + a.hw }))
  wall(plaster, S, 0, S.L, 0, WING, [...fw, ...arches, ...wingWin]); cross(S, fw); cross(S, wingWin)
  panel(plaster, S, { s0: at(BX0), s1: S.L, z0: WING, z1: HI }, 0)
  for (const a of [A1, A2]) {
    const F = S, z = arc(a.c, a.hw, SPRING, a.hw)
    spandrel(plaster, F, a.c, a.hw, SPRING, a.hw, 0); jambs(plaster, F, a.c, a.hw, 0, SPRING, a.hw, -0.4, 0)
    panel(win, F, { s0: a.c - a.hw, s1: a.c + a.hw, z0: 0, z1: SPRING + a.hw }, -0.4)
    box(iron, F, a.c - a.hw, a.c + a.hw, SPRING - 0.07, SPRING + 0.07, -0.4, -0.3, 'lr'); box(dress, F, a.c - a.hw, a.c + a.hw, 0, Z(75.75), -0.4, -0.3, 'lrb')
    if (D) { band(F, a.c, a.hw, SPRING, a.hw, 0.26, 0.07); for (const s of [a.c - a.hw / 3, a.c + a.hw / 3]) { box(iron, F, s - 0.03, s + 0.03, Z(75.75), SPRING - 0.07, -0.4, -0.32, 'tb'); box(iron, F, s - 0.03, s + 0.03, SPRING + 0.07, z(s + (s > a.c ? 0.03 : -0.03)) + 0.02, -0.4, -0.32, 'tb') } }
  }
  const C1: [number, number, number][] = [[Z(80.5), Z(80.68), 0.15], [Z(80.68), Z(81.02), Q]], C2: [number, number, number][] = [[Z(83.75), Z(83.92), 0.14], [Z(83.92), Z(84.22), 0.28]]
  pier(S, at(8.62), at(9.42), 0, Z(80.5)); pier(S, at(12.35), at(13.2), 0, Z(80.5))
  // broad flat piers of the upper floors
  const lesenes = (F: Face, xs: [number, number][], z0: number, z1: number) => { for (const [a, b] of xs) box(dress, F, a, b, z0, z1, 0, 0.08, 'tb') }
  const LX: [number, number][] = [[1.1, 1.95], [4.98, 5.72], [8.64, 9.38], [12.4, 13.25]].map(([a, b]: number[]): [number, number] => [at(a), at(b)])
  lesenes(S, LX, C1[1][1], C2[0][0]); lesenes(S, LX, C2[1][1], Z(87.35))
  course(dress, tallP, C1); course(dress, tallP, C2)
  if (D) { course(dress, tallP, [[Z(81.62), Z(81.76), 0.13]]); course(dress, tallP, [[Z(85.2), Z(85.34), 0.13]]) }

  // ===== Tall block: other sides ============================================
  const E = edge(tallP, 1), N = edge(tallP, 2), NS = edge(tallP, 3), NW = edge(tallP, 4), WW = edge(tallP, 5)
  const ew = pairs([3.6, E.L / 2, E.L - 3.6], [F1, F2]); wall(plaster, E, 0, E.L, 0, HI, ew); cross(E, ew)
  lesenes(E, [[0.05, 0.9], [E.L - 0.9, E.L - 0.05]], 0, C1[0][0]); lesenes(E, [[0.05, 0.9], [E.L - 0.9, E.L - 0.05]], C1[1][1], C2[0][0]); lesenes(E, [[0.05, 0.9], [E.L - 0.9, E.L - 0.05]], C2[1][1], Z(87.35))
  const nw = pairs([BX1 - 10.84, BX1 - BM, BX1 - 3.52], [GF, F1, F2]); wall(plaster, N, 0, N.L, 0, HI, nw); cross(N, nw)
  panel(plaster, NS, { s0: 0, s1: NS.L, z0: 0, z1: HI }, 0)
  const ww = pairs([2.2, 5.6], [GF, F1, F2]); wall(plaster, NW, 0, NW.L, 0, WING, ww); cross(NW, ww)
  const we = pairs([3.4, WW.L / 2, WW.L - 3.4], [GF, F1, F2]); wall(plaster, WW, 0, WW.L, 0, WING, we); cross(WW, we)
  // the block's west wall over the wing's roof
  const zs = (y: number) => TOP - ((TOP - WING) * Math.abs(y - WM)) / (y < WM ? WM - (FY - Q) : WY1 + Q - WM)
  const yS = WM - ((TOP - HI) / (TOP - WING)) * (WM - FY + Q), yN = WM + ((TOP - HI) / (TOP - WING)) * (WY1 + Q - WM)
  poly(plaster, [[BX0, FY, WING - 0.1], [BX0, yS + 0.3, HI], [BX0, FY, HI]], [-1, 0, 0]); poly(plaster, [[BX0, yN - 0.3, HI], [BX0, WY1, WING - 0.1], [BX0, WY1, HI]], [-1, 0, 0])

  // ===== Tall block: cornices, gables, roofs ================================
  const main: XY[] = [[BX0, FY], [BX1, FY], [BX1, BY1], [BX0, BY1]], wing: XY[] = [[WX0, FY], [BX0, FY], [BX0, WY1], [WX0, WY1]]
  const cornice = (h: number): [number, number, number][] => [[h - 0.62, h - 0.4, 0.14], [h - 0.4, h, Q]]
  course(dress, main, cornice(HI), [3], false); course(dress, wing, cornice(WING), [1], false)
  const x0 = BX0 - Q, x1 = BX1 + Q, y0 = FY - Q, y1 = BY1 + Q, w0 = WX0 - Q, w1 = WY1 + Q
  for (const [F, y, o] of [[face([BX0, FY], [BX1, FY]), FY, -1], [face([BX1, BY1], [BX0, BY1]), BY1, 1]] as [Face, number, number][]) {
    const zr = (x: number) => TOP - ((TOP - HI) * Math.abs(x - BM)) / (BX1 + Q - BM), cs = o < 0 ? BM - BX0 : BX1 - BM
    const oc: V3[] = [], K = 12, ring = (r: number, d: number): V3[] => Array.from({ length: K }, (_: unknown, i: number) => F.P(cs + r * Math.cos((2 * Math.PI * i) / K), Z(89.2) + r * Math.sin((2 * Math.PI * i) / K), d))
    void oc
    poly(plaster, [[BX0, y, HI], [BX1, y, HI], [BX1, y, zr(BX1)], [BM, y, TOP], [BX0, y, zr(BX0)]], [0, o, 0])
    // closed ledge on the cornice, sloping cornices
    poly(dress, [F.P(-Q, HI, 0), F.P(F.L + Q, HI, 0), F.P(F.L + Q, HI, Q), F.P(-Q, HI, Q)], [0, 0, 1])
    rake(F, [-Q, HI + 0.02], [cs, TOP], Q, 0.4); rake(F, [cs, TOP], [F.L + Q, HI + 0.02], Q, 0.4)
    // round window
    const a = ring(0.56, 0.1), b = ring(0.56, 0), c = ring(0.4, 0.1), e = ring(0.4, 0.06)
    for (let i = 0; i < K; i++) { const j = (i + 1) % K, g = (2 * Math.PI * (i + 0.5)) / K, k: V3 = [F.t[0] * Math.cos(g), F.t[1] * Math.cos(g), Math.sin(g)]; poly(dress, [a[i], a[j], c[j], c[i]], [0, o, 0]); poly(dress, [b[i], b[j], a[j], a[i]], k); poly(dress, [e[i], e[j], c[j], c[i]], [-k[0], -k[1], -k[2]]) }
    poly(win, e, [0, o, 0])
  }
  {
    // west gable of the wing
    const F = face([WX0, WY1], [WX0, FY]), sm = WY1 - WM
    poly(plaster, [[WX0, FY, WING], [WX0, WY1, WING], [WX0, WY1, zs(WY1)], [WX0, WM, TOP], [WX0, FY, zs(FY)]], [-1, 0, 0])
    poly(dress, [F.P(-Q, WING, 0), F.P(F.L + Q, WING, 0), F.P(F.L + Q, WING, Q), F.P(-Q, WING, Q)], [0, 0, 1])
    rake(F, [-Q, WING + 0.02], [sm, TOP], Q, 0.4); rake(F, [sm, TOP], [F.L + Q, WING + 0.02], Q, 0.4)
  }
  poly(roof, [[x1, y0, HI], [x1, y1, HI], [BM, y1, TOP], [BM, y0, TOP]], [0.6, 0, 1])
  const J: V3 = [BM, WM, TOP], PS: V3 = [x0, yS, HI], PN: V3 = [x0, yN, HI]
  poly(roof, [[x0, y0, HI], PS, J, [BM, y0, TOP]], [-0.6, 0, 1]); poly(roof, [PN, [x0, y1, HI], [BM, y1, TOP], J], [-0.6, 0, 1])
  poly(roof, [[w0, y0, WING], [BX0, y0, WING], [BX0, yS, HI], J, [w0, WM, TOP]], [0, -0.6, 1]); poly(roof, [[w0, w1, WING], [w0, WM, TOP], J, [BX0, yN, HI], [BX0, w1, WING]], [0, 0.6, 1])
  // underside and edge of the eaves that run over the wing
  for (const [a, b] of [[y0, yS + 0.3], [yN - 0.3, y1]]) { box(dress, face([x0, b], [x0, a]), 0, b - a, HI - 0.4, HI, -Q, 0, 't') }
  if (D) {
    bar(roof, [BM, y0, TOP], [BM, y1, TOP], 0.22); bar(roof, [w0, WM, TOP], [BM - 0.1, WM, TOP], 0.22)
    for (const [a, b, h] of [[[x1, y0 + 0.05], [x1, y1 - 0.05], HI], [[w0 + 0.05, y0], [x0 - 0.05, y0], WING], [[x0 - 0.05, w1], [w0 + 0.05, w1], WING]] as [XY, XY, number][]) box(dress, face(a, b), 0, Math.hypot(b[0] - a[0], b[1] - a[1]), h - 0.12, h + 0.04, 0, 0.12, 'K')
    const zx = (x: number) => TOP - ((TOP - HI) * (x - BM)) / (x1 - BM)
    for (const y of [12.2, 20.5]) block(iron, 10.35, 11, y - 0.35, y + 0.35, zx(11) - 0.05, zx(10.35) + 0.12, 'b')
    for (const y of [10, 21.4]) block(iron, -1.7, -1.05, y - 0.35, y + 0.35, Math.min(zs(y - 0.35), zs(y + 0.35)) - 0.05, Math.max(zs(y - 0.35), zs(y + 0.35)) + 0.12, 'b')
  }

  // ===== Glass porch and the steel sign =====================================
  {
    const a = 9.75, b = 11.95, c = 4.75, t = Z(78.3), P: Face[] = [face([a, c], [b, c]), face([b, c], [b, FY]), face([a, FY], [a, c])], f = D ? 0.07 : 0.11
    P.forEach((F: Face, i: number) => {
      panel(win, F, { s0: 0, s1: F.L, z0: 0, z1: t }, 0)
      box(dress, F, 0, F.L, t - 0.22, t, 0, 0.07); box(dress, F, 0, f * 2, 0, t - 0.22, 0, 0.07, 'tb'); box(dress, F, F.L - f * 2, F.L, 0, t - 0.22, 0, 0.07, 'tb')
      if (i === 0) { box(dress, F, F.L / 2 - f / 2, F.L / 2 + f / 2, 0, t - 0.22, 0, 0.07, 'tb'); if (D) for (const s of [F.L / 2 - 0.17, F.L / 2 + 0.17]) box(iron, F, s - 0.025, s + 0.025, COURT + 0.5, COURT + 1.9, 0.02, 0.1, 'K') }
      else if (D) box(dress, F, F.L / 2 - 0.03, F.L / 2 + 0.03, 0, t - 0.22, 0, 0.07, 'tb')
    })
    poly(win, [[a, c, t], [b, c, t], [b, FY, t], [a, FY, t]], [0, 0, 1])
    block(rust, 9.35, 9.65, 1.25, 4.45, 0, Z(78.25), 'b')
    if (D) {
      const F = face([9.65, 1.25], [9.65, 4.45])
      // cut through the plate, so dark on the rust (2025 photo)
      const k = 1.9 / 5.71, o = { cap: 0.34, stroke: 0.1, depth: 0.07 }, z = Z(77.25), c = 0.45 + 3.97 * k, pen = new Pen()
      lettering(iron, F, 'HOES', { ...o, s0: 0.45, z, width: 3.65 * k }); lettering(iron, F, 'H', { ...o, s0: c + 1.04 * k, z, width: 0.7 * k })
      // the kit has no C: a bowl open to the right
      for (let i = 0; i <= 10; i++) { const g = (Math.PI * (0.25 + (1.5 * i) / 10)), q: [number, number] = [0.41 + 0.41 * Math.cos(g), 0.5 + 0.5 * Math.sin(g)]; if (i) pen.lineTo(q); else pen.moveTo(q) }
      strokes(iron, pen.paths, { width: o.stroke, depth: o.depth, place: (u: number, v: number, w: number): V3 => F.P(c + u * k, z + v * o.cap, w) })
      lettering(iron, F, 'MUSEUM', { ...o, s0: 0.45, z: Z(76.75), width: 1.9 })
    }
  }

  // ===== The works gate: an arched wall =====================================
  {
    const x0 = BX1, x2 = 21.6, yF = 7.2, yB = 8.1, T = yB - yF, zt = Z(80.55), top = Z(81)
    const F = face([x0, yF], [x2, yF]), B = face([x2, yB], [x0, yB]), L = F.L, s = (x: number) => x - x0
    const g = { c: s(18), hw: 2.4, sp: Z(78.3), rise: 1.42 }, door: Rect = { s0: s(13.5), s1: s(14.4), z0: 0, z1: Z(78.38) }, arch: Rect = { s0: g.c - g.hw, s1: g.c + g.hw, z0: 0, z1: g.sp + g.rise }
    const flip = (r: Rect): Rect => ({ ...r, s0: L - r.s1, s1: L - r.s0 })
    wall(plaster, F, 0, L, 0, zt, [door, arch]); wall(plaster, B, 0, L, 0, zt, [flip(door), flip(arch)])
    spandrel(plaster, F, g.c, g.hw, g.sp, g.rise, 0); spandrel(plaster, B, L - g.c, g.hw, g.sp, g.rise, 0); jambs(plaster, F, g.c, g.hw, 0, g.sp, g.rise, -T, 0)
    for (const [q, o] of [[door.s0, 1], [door.s1, -1]]) poly(plaster, [F.P(q, 0, -T), F.P(q, 0, 0), F.P(q, door.z1, 0), F.P(q, door.z1, -T)], [o, 0, 0])
    poly(plaster, [F.P(door.s0, door.z1, -T), F.P(door.s1, door.z1, -T), F.P(door.s1, door.z1, 0), F.P(door.s0, door.z1, 0)], [0, 0, -1])
    poly(plaster, [[x2, yF, 0], [x2, yB, 0], [x2, yB, zt], [x2, yF, zt]], [1, 0, 0])
    block(dress, x0 + 0.31, x2 + 0.15, yF - 0.15, yB + 0.15, zt, top)
    for (const [a, b] of [[14.5, 15.45], [20.55, 21.5]]) pier(F, s(a), s(b), 0, zt)
    if (D) {
      band(F, g.c, g.hw, g.sp, g.rise, 0.26, 0.07)
      for (const [a, k] of [[arch.s0, 'l'], [arch.s1 - 0.08, 'r']] as [number, string][]) box(dress, F, a, a + 0.08, g.sp - 0.2, g.sp, -T, 0.07, k)
      // iron gate, two leaves
      const G = face([15.6, 7.65], [20.4, 7.65]), z0 = Z(75.55), z1 = Z(77.15)
      for (const z of [z0, z0 + 0.45, z1 - 0.2]) box(iron, G, 0, G.L, z, z + 0.06, -0.03, 0.03, 'lrK')
      for (let i = 0; i <= 24; i++) { const q = 0.03 + ((G.L - 0.06) * i) / 24, w = i % 12 ? 0.018 : 0.04; for (const [a, b] of [[i % 12 ? z0 + 0.06 : 0, z0 + 0.45], [z0 + 0.51, z1 - 0.2], [z1 - 0.14, z1 + (i % 12 ? 0 : 0.1)]]) box(iron, G, q - w, q + w, a, b, -w, w, 'K') }
    }
  }
  return { plaster, dress, roof, rust, win, iron }
}

export function specs(D: boolean): { part: Part; material: MaterialSpec }[] {
  const P = build(D)
  return [
    { part: P.plaster, material: finish('hoesch-museum-plaster', 0xf1eee4) },
    { part: P.dress, material: finish('hoesch-museum-dressing', 0xd6cebd) },
    { part: P.roof, material: finish('hoesch-museum-tiles', 0x746c69) },
    { part: P.rust, material: finish('hoesch-museum-corten', 0xb0603c) },
    { part: P.win, material: PALETTE.window },
    { part: P.iron, material: finish('hoesch-museum-iron', 0x4a4f57) },
  ]
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const file = `models/dortmund-hoesch-museum${D ? '.detail' : ''}.glb`, s = specs(D)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-hoesch-museum', s, { license: 'CC0-1.0' }))
    console.log(file, s.reduce((n: number, p: { part: Part }) => n + p.part.triangles, 0), 'triangles', s.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
