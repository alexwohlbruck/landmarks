/**
 * Semperoper, Dresden: Gottfried and Manfred Semper's second opera house (1871-1878, rebuilt 1977-1985), and
 * the facade kit the batch's other sandstone buildings import (`makeKit`; this file's build runs only as main).
 *
 *   bun generators/dresden-semperoper.ts
 *
 * Frame: +x along the front (NE), +y to the rear (NW), z up, metres. Origin at the outline's centroid,
 * bearing 327.3; y = 0 is the lowest ground, at the rear. The drawn terrain reaches 2.4 along the front, so the
 * door sills stand at 2.65 with two steps showing.
 *
 * Features, in order of identity:
 *  - the curved two-storey front, five bays either side of the portal: rusticated arches below, arched windows
 *    between coupled columns above, window balustrades, modillion cornice and roof balustrade
 *  - the exedra: portal arch, balcony, coupled columns, the great niche with its mosaic conch (three red roundels
 *    in stone rings on dark green), attic, terrace, obelisks and the bronze panther quadriga
 *  - the drum over the auditorium with its square louvred openings, dark flanks and antefixes
 *  - corner blocks with statue niches; loggias over the open, vaulted carriage porches, eight bronze figures each
 *  - the stage house: boarded openings, pediments front and rear, two lyres, four griffins
 *  - the rear wings: pale blind niches in two storeys on a browner rusticated wall, pilasters between the upper bays,
 *    grilled and basement windows, a rusticated corner bay; the rear block's five niches, medallion frieze, sculpture
 *  - green copper on drum, stage and rear; grey-brown on the front ring; pale stone terraces on the porches
 * Low draws openings as flat panels, parapets for balustrades, plain masses for figures. High cuts them, and adds
 * rustication, voussoirs, balusters, modillions, column bases and capitals, mouldings and the mosaic's ribs.
 *
 * Sources. Plan: OpenStreetMap way 242305584 and its parts (ODbL). Heights: GeoSN DOM1 and DGM1, checked with LoD2,
 * and the DOP20 orthophoto for the roofs (GeoSN, dl-de/by-2-0). Photos (Wikimedia Commons):
 *  https://commons.wikimedia.org/wiki/File:2017-06-02_Semperoper,_Dresden_1.jpg (also _2, _3), Maksym Kozlenko, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:01067_Dresden,_Semperoper_2023-06-10.jpg, Hangman'sDeath, CC0
 *  https://commons.wikimedia.org/wiki/File:Luftaufnahme_Semperoper_mit_Theaterplatz.jpg, RealPixelStreet, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Luftbild_Dresden_Semperoper_Theaterplatz_Reiterdenkmal_K%C3%B6nig_Johannes_Elbe_Foto_2008_Wolfgang_Pehlemann_Wiesbaden_IMG_0383.jpg, Wolfgang Pehlemann, CC BY-SA 3.0 de
 *  https://commons.wikimedia.org/wiki/File:20121008600DR_Dresden_Blick_v_Hausmannsturm_z_Semperoper_04.jpg (also _02), Jörg Blobelt, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:20070121115DR_Dresden_Semperoper_Exedra.jpg, Jörg Blobelt, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:20070217130DR_Dresden_Blick_%C3%BCber_die_Elbe_zur_Semperoper.jpg, Jörg Blobelt, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:13-10-25-landtag-sachsen-blick-vom-dach-RalfR-28.jpg, Ralf Roletschek, CC BY 3.0
 *  https://commons.wikimedia.org/wiki/File:Dresden_-_Zwingerteich_Park_-_Semperoper_1871-1878_by_Gottfried_%26_Manfred_Semper_-_Rebuilt_after_full_destruction_(13-14_Februari_1945)_1977-1985_03.jpg, Txllxt TxllxT, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:DD-Semperoper-Anbau-pano.jpg, Kolossos, CC BY-SA 3.0
 *  https://commons.wikimedia.org/wiki/File:Germany-04152_-_Semperoper_Detail_(29713142934).jpg, Dennis G. Jarvis, CC BY-SA 2.0
 *  https://commons.wikimedia.org/wiki/File:20220602.Night_in_Dresden.-016.jpg, Bybbisch94, Christian Gebhardt, CC BY-SA 4.0 (night)
 *
 * Measured (DOM, OSM): plan, eaves, ridges, terrace, porch roofs. Scaled from photos: storey heights, openings,
 * columns, mouldings, sculpture. Estimated: the rear below about 11 m, which the Funktionsgebaeude hides (plain
 * rustication, one niche per wing end), and the basement windows' height, set to clear the drawn ground. The porch's
 * inner wall and vault use the dark bronze tone for the deep shade the photos show. Simplified: 1.3 m courses for the real 0.6 m ones, fewer and wider balusters and
 * modillions, no relief carving, no lamps on the steps. LoD2's drum eaves and stage ridge disagree with the DOM and
 * were not used. Left out: the glazed corridors (ways 242305581, 242305582) from the rear to the separate modern
 * Funktionsgebaeude, and Semper Zwei beyond it.
 *
 * Night: the night photo shows the front, the drum and the exedra brightly lit, the drum's flank and
 * the stage gable dimly, and the arched windows glowing. The loggias, the rear wings and the rear are in no night
 * photo and stay unlit. Louvres, boarded openings, doors and blind niches are not windows and stay dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type XY = [number, number]

// ===== Shared kit: plan geometry =============================================
export const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
export const ringArea = (r: XY[]) => r.reduce((s: number, p: XY, i: number) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
export const orient = (r: XY[], ccw: boolean) => ((ringArea(r) > 0) === ccw ? r : [...r].reverse())
export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
function segX(a: XY, b: XY, c: XY, d: XY) {
  return crossP(c, d, a) * crossP(c, d, b) < 0 && crossP(a, b, c) * crossP(a, b, d) < 0
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  if (Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
/** Ear clipping of a simple ring with holes; throws instead of leaving a gap. */
export function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h: XY[]) => orient(h, false)).sort((a: XY[], b: XY[]) => Math.max(...b.map((p: XY) => p[0])) - Math.max(...a.map((p: XY) => p[0])))
  hs.forEach((h: XY[], hi: number) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
      const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
      if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('triangulate: no bridge to a hole')
    const [i, j] = best
    ring = [...ring.slice(0, j + 1), ...h.slice(i), ...h.slice(0, i), h[i], ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_: XY, i: number) => i), tris: XY[][] = []
  const same = (p: XY, q: XY) => p[0] === q[0] && p[1] === q[1]
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      if (idx.some((m: number) => { const p = ring[m]; return !same(p, a) && !same(p, b) && !same(p, c) && (inTri(p, a, b, c) || onSeg(p, c, a)) })) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      const k = idx.findIndex((_: number, m: number) => Math.abs(crossP(ring[idx[(m + idx.length - 1) % idx.length]], ring[idx[m]], ring[idx[(m + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error(`triangulate: stuck with ${JSON.stringify(idx.map((i: number) => ring[i].map((v: number) => +v.toFixed(3))))}`)
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i: number) => ring[i]))
  return tris
}
/** A plan line moved `o` to the right of travel (outward for a counter-clockwise ring), corners mitred. */
export function offsetLine(line: XY[], o: number, closed = false): XY[] {
  const n = line.length
  const nrm = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  return line.map((p: XY, i: number): XY => {
    const has0 = closed || i > 0, has1 = closed || i < n - 1
    const n0 = has0 ? nrm(line[(i + n - 1) % n], p) : nrm(p, line[i + 1])
    const n1 = has1 ? nrm(p, line[(i + 1) % n]) : n0
    const k = 1 + n0[0] * n1[0] + n0[1] * n1[1]
    return [p[0] + (o * (n0[0] + n1[0])) / k, p[1] + (o * (n0[1] + n1[1])) / k]
  })
}

// ===== Shared kit: faces =====================================================
/** A flat polygon (convex), wound to face `out`. */
export function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a: V3, i: number) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-8) part.tri(a, b, c)
  }
}
/** A wall frame from a to b: P(s, h, d) = s along it, h up, d out of it (to the right of travel); N its outward normal. */
export function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  return { a, b, L, t, o, P, N }
}
export type Face = ReturnType<typeof face>
/** Openings in a face's (s, h) plane. */
export const rectShape = (s: number, w: number, h0: number, h1: number): XY[] => [[s - w / 2, h0], [s + w / 2, h0], [s + w / 2, h1], [s - w / 2, h1]]
export function archShape(s: number, w: number, h0: number, spring: number, n = 8): XY[] {
  const p: XY[] = [[s - w / 2, h0], [s + w / 2, h0]]
  for (let i = 0; i <= n; i++) p.push([s + (w / 2) * Math.cos((Math.PI * i) / n), spring + (w / 2) * Math.sin((Math.PI * i) / n)])
  return p
}
export const discShape = (s: number, h: number, r: number, n = 12): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [s + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), h + r * Math.sin((2 * Math.PI * (i + 0.5)) / n)])
/** An opening for `wall`: cut `depth` into the wall, closed at its back by `back` (null leaves it open). `cut` cuts it in the Low model too; `flat: false` leaves it out of the Low model. */
export type Open = { shape: XY[]; depth?: number; back?: Part | null; reveal?: Part; cut?: boolean; flat?: boolean }

/**
 * The facade kit. The High defaults (1.3 m courses, 0.85 m baluster pitch, 8-sided columns, `n` changes them) are coarse, set by this
 * opera's budget: pass finer values where there is room. Every helper takes the Part (material) to draw into; `detail` = the High LOD.
 */
export function makeKit(detail: boolean) {
  const ARC = detail ? 8 : 4

  /** A simple polygon (concave allowed, holes allowed) in a face's (s, h) plane at depth d, facing out (+1) or in (-1). */
  function fpoly(part: Part, F: Face, pts0: XY[], d = 0, side = 1, holes: XY[][] = []) {
    const pts = pts0.filter((p: XY, i: number) => { const q = pts0[(i + pts0.length - 1) % pts0.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 })
    for (const t of triangulate(pts, holes)) poly(part, t.map(([s, h]: XY) => F.P(s, h, d)), [F.N[0] * side, F.N[1] * side, 0])
  }
  /** The sides of an opening from depth d1 (front) back to d0, facing into it. */
  function reveal(part: Part, F: Face, shape: XY[], d0: number, d1: number) {
    const r = orient(shape, true)
    r.forEach((p: XY, i: number) => {
      const q = r[(i + 1) % r.length], ds = q[0] - p[0], dh = q[1] - p[1]
      poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [-dh * F.t[0], -dh * F.t[1], ds])
    })
  }
  /** A wall face `outer` with openings: real holes with reveals and a back panel (High), or flat panels 6 cm proud (Low). */
  function wall(part: Part, F: Face, outer: XY[], opens: Open[] = [], d = 0) {
    const cut = opens.filter((o: Open) => detail || o.cut)
    fpoly(part, F, outer, d, 1, cut.map((o: Open) => o.shape))
    for (const o of opens) {
      if (cut.includes(o)) {
        const dep = o.depth ?? 0.4
        reveal(o.reveal ?? part, F, o.shape, d - dep, d)
        if (o.back !== null) fpoly(o.back ?? part, F, o.shape, d - dep)
      } else if (o.flat !== false && o.back && o.back !== part) fpoly(o.back, F, o.shape, d + 0.06)
    }
  }
  /** A flat cap over a simple ring (holes allowed) at height z. */
  function cap(part: Part, outer: XY[], z: number, up = true, holes: XY[][] = []) {
    for (const t of triangulate(outer, holes)) poly(part, t.map(([x, y]: XY): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
  }
  /** A closed prism over a ring; `top` null leaves it open. */
  function prism(part: Part, ring0: XY[], z0: number, z1: number, o: { top?: Part | null; bottom?: boolean } = {}) {
    const r = orient(ring0, true)
    r.forEach((a: XY, i: number) => { const F = face(a, r[(i + 1) % r.length]); poly(part, [F.P(0, z0), F.P(F.L, z0), F.P(F.L, z1), F.P(0, z1)], F.N) })
    if (o.top !== null) cap(o.top ?? part, r, z1)
    if (o.bottom) cap(part, r, z0, false)
  }
  /** A box in a face's frame: s0..s1 along, h0..h1 up, d0..d1 out. `skip` drops sides: f(ront) k(back) l r t b. */
  function fbox(part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = '') {
    const P = F.P, N = F.N, T: V3 = [F.t[0], F.t[1], 0]
    if (!skip.includes('f')) poly(part, [P(s0, h0, d1), P(s1, h0, d1), P(s1, h1, d1), P(s0, h1, d1)], N)
    if (!skip.includes('k')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h1, d0), P(s0, h1, d0)], [-N[0], -N[1], 0])
    if (!skip.includes('l')) poly(part, [P(s0, h0, d0), P(s0, h0, d1), P(s0, h1, d1), P(s0, h1, d0)], [-T[0], -T[1], 0])
    if (!skip.includes('r')) poly(part, [P(s1, h0, d0), P(s1, h0, d1), P(s1, h1, d1), P(s1, h1, d0)], T)
    if (!skip.includes('t')) poly(part, [P(s0, h1, d0), P(s1, h1, d0), P(s1, h1, d1), P(s0, h1, d1)], [0, 0, 1])
    if (!skip.includes('b')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h0, d1), P(s0, h0, d1)], [0, 0, -1])
  }
  /** An axis-aligned box. */
  const box = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => fbox(part, face([x0, y0], [x1, y0]), 0, x1 - x0, z0, z1, y0 - y1, 0, skip)
  /** Any (s, h) polygon extruded from depth d0 to d1 (gable copings, brackets, chevrons). */
  function extrude(part: Part, F: Face, pts: XY[], d0: number, d1: number, o: { back?: boolean } = {}) {
    fpoly(part, F, pts, d1)
    if (o.back !== false) fpoly(part, F, pts, d0, -1)
    const r = orient(pts, true)
    r.forEach((p: XY, i: number) => {
      const q = r[(i + 1) % r.length], ds = q[0] - p[0], dh = q[1] - p[1]
      poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [dh * F.t[0], dh * F.t[1], -ds])
    })
  }
  /**
   * A moulding (cornice, string course, plinth, parapet) swept along a plan line, corners mitred. `prof` is
   * [d out, z] from the underside at the wall, round the front, to the top at the wall. `top` takes the
   * flat upper faces (a copper cover). `ends: false` leaves the ends of an open line uncapped;
   * `back` adds the profile's points against the wall to those caps when `prof` skips hidden faces.
   */
  function run(part: Part, line: XY[], prof: XY[], o: { closed?: boolean; top?: Part; ends?: boolean; back?: XY[] } = {}) {
    const lines = prof.map(([d]: XY) => offsetLine(line, d, o.closed)), n = line.length
    for (let k = 0; k < prof.length - 1; k++) {
      const [d0, z0] = prof[k], [d1, z1] = prof[k + 1], flat = o.top && d1 < d0 && Math.abs(z1 - z0) < (d0 - d1) * 0.6
      for (let i = 0; i < (o.closed ? n : n - 1); i++) {
        const j = (i + 1) % n, F = face(line[i], line[j]), A = lines[k], B = lines[k + 1]
        poly(flat ? (o.top as Part) : part, [[...A[i], z0], [...A[j], z0], [...B[j], z1], [...B[i], z1]] as V3[], [F.N[0] * (z1 - z0), F.N[1] * (z1 - z0), -(d1 - d0)])
      }
    }
    if (!o.closed && o.ends !== false) for (const e of [0, n - 1]) {
      const F = e ? face(line[n - 2], line[n - 1]) : face(line[0], line[1])
      for (const t of triangulate([...prof, ...(o.back ?? [])])) poly(part, t.map(([d, z]: XY) => F.P(e ? F.L : 0, z, d)), [F.t[0] * (e ? 1 : -1), F.t[1] * (e ? 1 : -1), 0])
    }
  }
  /** Small blocks along a line under a cornice (modillions, dentils), High only. */
  function brackets(part: Part, line: XY[], z0: number, z1: number, d0: number, d1: number, pitch = 0.75, w = 0.3) {
    if (!detail) return
    for (let i = 0; i < line.length - 1; i++) {
      const F = face(line[i], line[i + 1]), n = Math.max(1, Math.round(F.L / pitch))
      for (let k = 0; k < n; k++) { const s = ((k + 0.5) * F.L) / n; fbox(part, F, s - w / 2, s + w / 2, z0, z1, d0, d1, 'kt') }
    }
  }
  /** A surface of revolution: profile [r, z] bottom to top, smooth-shaded round the axis, closed at the top. */
  function lathe(part: Part, cx: number, cy: number, prof: XY[], n: number, o: { bottom?: boolean; ph?: number; top?: boolean; sx?: number; sy?: number; rot?: number } = {}) {
    const ph = o.ph ?? Math.PI / n, sx = o.sx ?? 1, sy = o.sy ?? 1, cr = Math.cos(o.rot ?? 0), sr = Math.sin(o.rot ?? 0)
    const at = (r: number, z: number, i: number): V3 => {
      const a = ph + (2 * Math.PI * i) / n, x = r * Math.cos(a) * sx, y = r * Math.sin(a) * sy
      return [cx + x * cr - y * sr, cy + x * sr + y * cr, z]
    }
    const nr = (dr: number, dz: number, i: number): V3 => {
      const a = ph + (2 * Math.PI * i) / n, x = (dz * Math.cos(a)) / sx, y = (dz * Math.sin(a)) / sy
      const v = [x * cr - y * sr, x * sr + y * cr, -dr], l = Math.hypot(v[0], v[1], v[2]) || 1
      return [v[0] / l, v[1] / l, v[2] / l]
    }
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], dr = r1 - r0, dz = z1 - z0
      for (let i = 0; i < n; i++) {
        const a = at(r0, z0, i), b = at(r0, z0, i + 1), c = at(r1, z1, i + 1), d = at(r1, z1, i), ni = nr(dr, dz, i), nj = nr(dr, dz, i + 1)
        if (r0 > 1e-6) part.tri(a, b, r1 > 1e-6 ? c : d, undefined, undefined, undefined, [ni, nj, r1 > 1e-6 ? nj : ni])
        if (r1 > 1e-6) part.tri(a, c, d, undefined, undefined, undefined, [ni, nj, ni])
      }
    }
    const [rt, zt] = prof[prof.length - 1], [rb, zb] = prof[0]
    const ring = (r: number, z: number) => Array.from({ length: n }, (_: unknown, i: number) => at(r, z, i))
    if (rt > 1e-6 && o.top !== false) poly(part, ring(rt, zt), [0, 0, 1])
    if (rb > 1e-6 && o.bottom) poly(part, ring(rb, zb), [0, 0, -1])
  }
  /** A column or half column: base, tapering shaft, bell capital and abacus. Its foot at z0, top at z1; `n` sides. */
  function column(part: Part, cx: number, cy: number, r: number, z0: number, z1: number, o: { cap?: Part; rot?: number; capH?: number; n?: number } = {}) {
    const n = o.n ?? (detail ? 8 : 5), cp = o.cap ?? part, ch = o.capH ?? r * 2.2, rot = o.rot ?? 0
    const slab = (p: Part, h: number, a: number, b: number, bottom = true) => {
      const c = Math.cos(rot) * h, s = Math.sin(rot) * h
      prism(p, [[cx - c + s, cy - s - c], [cx + c + s, cy + s - c], [cx + c - s, cy + s + c], [cx - c - s, cy - s + c]], a, b, { bottom })
    }
    if (!detail) {
      lathe(part, cx, cy, [[r * 1.05, z0], [r * 0.95, z1]], n, { top: false, ph: rot })
      return
    }
    slab(part, r * 1.35, z0, z0 + r * 0.5, false)
    lathe(part, cx, cy, [[r * 1.12, z0 + r * 0.5], [r * 0.86, z1 - ch]], n, { top: false })
    lathe(cp, cx, cy, [[r * 0.86, z1 - ch], [r * 1.32, z1 - r * 0.3]], n, { top: false })
    slab(cp, r * 1.32, z1 - r * 0.3, z1)
  }
  /** A pilaster strip on a face, centred on s: base block, shaft, capital. */
  function pilaster(part: Part, F: Face, s: number, w: number, z0: number, z1: number, d: number, skip = 'ktb') {
    fbox(part, F, s - w / 2, s + w / 2, z0, z1, 0, d, skip)
    if (!detail) return
    fbox(part, F, s - w / 2 - 0.07, s + w / 2 + 0.07, z0, z0 + 0.35, 0, d + 0.08, 'k')
    fbox(part, F, s - w / 2 - 0.08, s + w / 2 + 0.08, z1 - 0.55, z1, 0, d + 0.1, 'k')
  }
  /** Rusticated masonry on s0..s1: courses standing d proud with a joint between (High); one flat strip (Low, if `low`). `soft` shares each block's corners between its faces: under half the bytes, gentler joints. */
  function rustic(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, o: { course?: number; d?: number; joint?: number; low?: boolean; base?: number; soft?: boolean } = {}) {
    const course = o.course ?? 1.3, d = o.d ?? 0.12, b = o.base ?? 0
    if (!detail) { if (o.low) fbox(part, F, s0, s1, z0, z1, b, b + d, 'ktb'); return }
    const n = Math.max(1, Math.round((z1 - z0) / course)), c = (z1 - z0) / n, j = o.joint ?? 0.18
    for (let k = 0; k < n; k++) {
      const h0 = z0 + k * c + j / 2, h1 = z0 + (k + 1) * c - j / 2
      if (!o.soft) { fbox(part, F, s0, s1, h0, h1, b, b + d, 'k'); continue }
      const at: Array<[number, number, number, number]> = [[s0, h0, -1, -1], [s1, h0, 1, -1], [s1, h1, 1, 1], [s0, h1, -1, 1]], q = Math.SQRT1_2
      const f = at.map(([s, h]: number[]) => F.P(s, h, b + d)), w = at.map(([s, h]: number[]) => F.P(s, h, b)), nw = at.map(([, , t, u]: number[]): V3 => [t * q * F.t[0], t * q * F.t[1], u * q])
      const tri = (a: V3, na: V3, e: V3, ne: V3, g: V3, ng: V3) => part.tri(a, e, g, undefined, undefined, undefined, [na, ne, ng])
      tri(f[0], F.N, f[1], F.N, f[2], F.N); tri(f[0], F.N, f[2], F.N, f[3], F.N)
      for (let i = 0; i < 4; i++) { const m = (i + 1) % 4; tri(w[i], nw[i], w[m], nw[m], f[m], F.N); tri(w[i], nw[i], f[m], F.N, f[i], F.N) }
    }
  }
  /** An archivolt: a flat band round a semicircular head (w = the opening), R wide, d proud. `gap` > 0 breaks it into voussoirs. */
  function archBand(part: Part, F: Face, s: number, w: number, spring: number, R: number, d: number, o: { n?: number; gap?: number } = {}) {
    const n = o.n ?? ARC, g = ((o.gap ?? 0) * Math.PI) / n
    const at = (r: number, a: number, dd: number) => F.P(s + r * Math.cos(a), spring + r * Math.sin(a), dd)
    const T = (c: number, z: number): V3 => [c * F.t[0], c * F.t[1], z]
    for (let i = 0; i < n; i++) {
      const a0 = (Math.PI * i) / n + g / 2, a1 = (Math.PI * (i + 1)) / n - g / 2, m = (a0 + a1) / 2, r0 = w / 2, r1 = w / 2 + R
      poly(part, [at(r0, a0, d), at(r1, a0, d), at(r1, a1, d), at(r0, a1, d)], F.N)
      poly(part, [at(r1, a0, 0), at(r1, a1, 0), at(r1, a1, d), at(r1, a0, d)], T(Math.cos(m), Math.sin(m)))
      poly(part, [at(r0, a0, 0), at(r0, a1, 0), at(r0, a1, d), at(r0, a0, d)], T(-Math.cos(m), -Math.sin(m)))
      if (g > 0 || i === 0) poly(part, [at(r0, a0, 0), at(r1, a0, 0), at(r1, a0, d), at(r0, a0, d)], T(Math.sin(a0), -Math.cos(a0)))
      if (g > 0 || i === n - 1) poly(part, [at(r0, a1, 0), at(r1, a1, 0), at(r1, a1, d), at(r0, a1, d)], T(-Math.sin(a1), Math.cos(a1)))
    }
  }
  /** A pediment over a window or door: ledge and gable ('tri') or segment ('seg'). */
  function hood(part: Part, F: Face, s: number, w: number, z: number, rise: number, d: number, kind: 'tri' | 'seg' = 'tri') {
    const pts: XY[] = [[s - w / 2, z], [s + w / 2, z], [s + w / 2, z + 0.18]]
    if (kind === 'tri') pts.push([s, z + 0.18 + rise])
    else for (let i = 1; i < 6; i++) { const u = 1 - i / 3; pts.push([s + (u * w) / 2, z + 0.18 + rise * (1 - u * u)]) }
    pts.push([s - w / 2, z + 0.18])
    extrude(part, F, pts, 0, d, { back: false })
  }
  /** A balustrade along a plan line, `h` tall, its middle on the line: a solid parapet (Low) or plinth, balusters, posts and rail (High). */
  function balustrade(part: Part, line: XY[], z: number, h: number, o: { t?: number; post?: number; closed?: boolean; postW?: number; pitch?: number; top?: Part } = {}) {
    const t = o.t ?? 0.36, pw = o.postW ?? 0.6
    if (!detail) { run(part, line, [[t / 2, z], [t / 2, z + h], [-t / 2, z + h], [-t / 2, z]], { closed: o.closed, top: o.top }); return }
    const bar = (z0: number, z1: number, e: number) => run(part, line, [...(z0 > z ? [[-t / 2 - e, z0]] : []), [t / 2 + e, z0], [t / 2 + e, z1], [-t / 2 - e, z1], [-t / 2 - e, z0]] as XY[], { closed: o.closed, top: o.top })
    bar(z, z + 0.2, 0.02); bar(z + h - 0.18, z + h, 0.05)
    const n = line.length
    for (let i = 0; i < (o.closed ? n : n - 1); i++) {
      const F = face(line[i], line[(i + 1) % n]), np = Math.max(1, Math.round(F.L / (o.post ?? 3.2)))
      for (let k = 0; k <= np && pw > 0; k++) { const c = (F.L * k) / np; fbox(part, F, Math.max(0, c - pw / 2), Math.min(F.L, c + pw / 2), z + 0.2, z + h - 0.18, -t / 2, t / 2, 'tb') }
      for (let k = 0; k < np; k++) {
        const s0 = (F.L * k) / np + pw / 2, s1 = (F.L * (k + 1)) / np - pw / 2, m = Math.max(1, Math.round((s1 - s0) / (o.pitch ?? 0.85)))
        for (let q = 0; q < m; q++) { const c = s0 + ((q + 0.5) * (s1 - s0)) / m; const p = F.P(c, 0); lathe(part, p[0], p[1], [[0.18, z + 0.2], [0.18, z + h - 0.18]], 4, { top: false }) } // smooth-shaded, so its corners share vertices
      }
    }
  }
  /** An ellipsoid lump (sculpture masses). */
  function lump(part: Part, x: number, y: number, z: number, rx: number, ry: number, rz: number, rot = 0, n = detail ? 6 : 5, m = 3) {
    lathe(part, x, y, Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const a = -Math.PI / 2 + (Math.PI * i) / m; return [i % m ? Math.cos(a) : 0, z + rz * Math.sin(a)] }), n, { sx: rx, sy: ry, rot })
  }
  /** A limb: a tapering tube between two points. */
  function limb(part: Part, a: V3, b: V3, r0: number, r1: number, n = detail ? 4 : 3) {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]), w: V3 = [d[0] / l, d[1] / l, d[2] / l]
    const up: V3 = Math.abs(w[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    let u: V3 = [w[1] * up[2] - w[2] * up[1], w[2] * up[0] - w[0] * up[2], w[0] * up[1] - w[1] * up[0]]
    const ul = Math.hypot(u[0], u[1], u[2]); u = [u[0] / ul, u[1] / ul, u[2] / ul]
    const v: V3 = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
    const dir = (i: number): V3 => { const t = (2 * Math.PI * i) / n, c = Math.cos(t), s = Math.sin(t); return [c * u[0] + s * v[0], c * u[1] + s * v[1], c * u[2] + s * v[2]] }
    const at = (c: V3, r: number, i: number): V3 => { const q = dir(i); return [c[0] + r * q[0], c[1] + r * q[1], c[2] + r * q[2]] }
    for (let i = 0; i < n; i++) {
      const p = dir(i), q = dir(i + 1)
      part.tri(at(a, r0, i), at(a, r0, i + 1), at(b, r1, i + 1), undefined, undefined, undefined, [p, q, q])
      part.tri(at(a, r0, i), at(b, r1, i + 1), at(b, r1, i), undefined, undefined, undefined, [p, q, p])
    }
    const R = (c: V3, r: number) => Array.from({ length: n }, (_: unknown, i: number) => at(c, r, i))
    poly(part, R(b, r1), w); poly(part, R(a, r0), [-w[0], -w[1], -w[2]])
  }
  /** A draped standing or seated figure h tall at (x, y, z), facing plan angle `dir` (radians, 0 = +x), as posed masses. */
  function statue(part: Part, x: number, y: number, z: number, h: number, dir: number, o: { pose?: 'stand' | 'raise' | 'seat'; side?: 1 | -1 } = {}) {
    const fx = Math.cos(dir), fy = Math.sin(dir), k = o.side ?? 1, seat = o.pose === 'seat'
    // local frame: f forward, r to the figure's side k, up; unit = h
    const at = (f: number, r: number, u: number): V3 => [x + (fx * f - fy * r * k) * h, y + (fy * f + fx * r * k) * h, z + u * h]
    const lp = (f: number, r: number, u: number, a: number, b: number, c: number) => { const p = at(f, r, u); lump(part, p[0], p[1], p[2], a * h, b * h, c * h, dir) }
    if (!detail) {
      const p: XY[] = seat ? [[0.3, 0], [0.24, 0.46], [0.1, 0.86], [0, 1]] : [[0.15, 0], [0.17, 0.72], [0, 1]]
      lathe(part, x, y, p.map(([q, t]: XY): XY => [q * h, z + t * h]), seat ? 5 : 4, { rot: dir, bottom: seat })
      return
    }
    if (seat) {
      const s0 = at(-0.05, 0, 0); lathe(part, s0[0], s0[1], [[0.3 * h, z], [0.24 * h, z + 0.44 * h]], 8, { sx: 1.1, sy: 1, rot: dir })
      limb(part, at(0, 0.12, 0.44), at(0.27, 0.13, 0.42), 0.1 * h, 0.09 * h); limb(part, at(0, -0.12, 0.44), at(0.27, -0.12, 0.42), 0.1 * h, 0.09 * h)
      limb(part, at(0.27, 0.13, 0.46), at(0.3, 0.13, 0.02), 0.1 * h, 0.08 * h); limb(part, at(0.27, -0.12, 0.46), at(0.24, -0.12, 0.02), 0.1 * h, 0.08 * h)
      lp(-0.02, 0, 0.62, 0.13, 0.17, 0.22)
    } else {
      lathe(part, x, y, [[0.16 * h, z], [0.13 * h, z + 0.32 * h], [0.15 * h, z + 0.6 * h]], 6, { rot: dir, sx: 0.85, sy: 1.05 })
      lp(0, 0, 0.7, 0.1, 0.14, 0.15)
    }
    lp(0.015, 0, 0.91, 0.06, 0.055, 0.09)
    if (o.pose === 'raise') { limb(part, at(0, 0.07, 0.74), at(0.1, 0.24, 1.06), 0.05 * h, 0.035 * h, 4) }
    else { limb(part, at(0, 0.11, 0.77), at(0.12, 0.13, 0.54), 0.05 * h, 0.035 * h, 4) }
    limb(part, at(0, -0.11, 0.77), at(0.03, -0.19, 0.45), 0.05 * h, 0.035 * h, 4)
  }
  /** An urn, vase or cone finial from a profile scaled to height h. */
  function finial(part: Part, x: number, y: number, z: number, h: number, kind: 'urn' | 'obelisk' | 'ball' = 'urn') {
    const P: Record<string, XY[]> = {
      urn: [[0.2, 0], [0.12, 0.15], [0.3, 0.4], [0.27, 0.62], [0.13, 0.74], [0.17, 0.82], [0, 1]],
      obelisk: [[0.2, 0], [0.2, 0.12], [0.14, 0.2], [0.15, 0.5], [0.09, 0.82], [0.12, 0.88], [0, 1]],
      ball: [[0.18, 0], [0.12, 0.3], [0.3, 0.55], [0.28, 0.8], [0, 1]],
    }
    const prof = detail ? P[kind] : [P[kind][0], P[kind][3], P[kind][P[kind].length - 1]]
    lathe(part, x, y, prof.map(([r, t]: XY): XY => [r * h, z + t * h]), detail ? 6 : 4)
  }
  /** A roof over a rectangle from the eaves at z0 to a plateau or ridge inset by ins, along f (inset 0..1 -> rise 0..1): hipped (linear f, insets meeting) or mansard/bell. Returns the top ring. */
  function loftRoof(part: Part, r: { x0: number; x1: number; y0: number; y1: number }, z0: number, H: number, ins: { w: number; e: number; s: number; n: number }, f: (t: number) => number = (t: number) => t, steps = 1, top: Part | null = part) {
    const ring = (t: number): V3[] => { const z = z0 + H * f(t); return [[r.x0 + ins.w * t, r.y0 + ins.s * t, z], [r.x1 - ins.e * t, r.y0 + ins.s * t, z], [r.x1 - ins.e * t, r.y1 - ins.n * t, z], [r.x0 + ins.w * t, r.y1 - ins.n * t, z]] }
    const out: V3[] = [[0, -1, 0.3], [1, 0, 0.3], [0, 1, 0.3], [-1, 0, 0.3]]
    for (let k = 0; k < steps; k++) for (let i = 0; i < 4; i++) { const A = ring(k / steps), B = ring((k + 1) / steps), j = (i + 1) % 4; poly(part, [A[i], A[j], B[j], B[i]], out[i]) }
    if (top) poly(top, ring(1), [0, 0, 1])
    return ring(1)
  }
  /** A dormer on a face F (F = the dormer's front plane, which must stand clear of the roof surface at z0 or the roof hides its window), w wide from z0, eaves z1, its body running `len` back into the roof; head 'gable' or 'round'. */
  function dormer(wallP: Part, roofP: Part, winP: Part, F: Face, s: number, w: number, z0: number, z1: number, len: number, head: 'gable' | 'round' = 'gable') {
    const n = head === 'gable' ? 2 : detail ? 8 : 4, top: XY[] = []
    for (let i = 0; i <= n; i++) top.push(head === 'gable' ? ([[s + w / 2, z1], [s, z1 + w * 0.42], [s - w / 2, z1]] as XY[])[i] : [s + (w / 2) * Math.cos((Math.PI * i) / n), z1 + (w / 2) * Math.sin((Math.PI * i) / n)])
    const ww = w * 0.55, win = head === 'gable' ? rectShape(s, ww, z0 + 0.35, z1 - 0.1) : archShape(s, ww, z0 + 0.35, z1, detail ? 8 : 4)
    wall(wallP, F, [[s - w / 2, z0], [s + w / 2, z0], ...top], [{ shape: win, depth: 0.25, back: winP }])
    for (const g of [-1, 1]) poly(wallP, [F.P(s + (g * w) / 2, z0, 0), F.P(s + (g * w) / 2, z1, 0), F.P(s + (g * w) / 2, z1, -len), F.P(s + (g * w) / 2, z0, -len)], [g * F.t[0], g * F.t[1], 0])
    const e = 1 + 0.24 / w, up = top.map(([a, h]: XY): XY => [s + (a - s) * e, h + 0.12]), ring: XY[] = [...up, ...[...top].reverse()]
    extrude(roofP, F, ring, -len, 0.14, { back: false })
  }
  return { detail, ARC, fpoly, reveal, wall, cap, prism, fbox, box, extrude, run, brackets, lathe, column, pilaster, rustic, archBand, hood, balustrade, lump, limb, statue, finial, loftRoof, dormer }
}
export type Kit = ReturnType<typeof makeKit>

/** Write a GLB (Z-up parts in map-frame metres), dropping empty parts, and print the budget line. */
export function writeModel(path: string, name: string, parts: Array<{ part: Part; material: MaterialSpec }>) {
  const used = parts.filter((p: { part: Part }) => p.part.triangles > 0), glb = writeGlb(name, used)
  require('node:fs').writeFileSync(path, glb)
  console.log(`${path}: ${used.reduce((s: number, p: { part: Part }) => s + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB, ${used.length} materials`)
}

/** The batch's shared sandstone, copper and slate tones, sampled from sunlit photos and lifted a little for the map. */
export const DRESDEN = { sandstone: 0xd8c4a0, weathered: 0xa08c70, patina: 0x9cbaa6 }

// ===== The opera house =======================================================
// Heights (model z; y = 0 is 109.8 m a.s.l., so z = DOM height over 109.25 less 0.55)
const ST = 2.65 // floor at the top of the front steps
const BAND = [10.2, 10.9] // string course between the storeys = porch roof and balcony
const CAP = 16.9 // top of the capitals
const COR = [17.95, 18.6] // main cornice
const BAL = 19.75 // its balustrade
const DR = { foot: 19.0, cor: 26.2, top: 27.0, ridge: 30.5 } // the drum over the auditorium
const SG = { cor: 34.7, eave: 35.5, ridge: 40.9, apex: 41.5 } // stage house
const RB = { cor: 23.3, top: 24.6, ridge: 26.0 } // rear block
const TER = 23.1 // the exedra's terrace
// Plan
const XF = 32.7, YF = -29.6 // corner blocks
const XW = 32.45, YW = 34.4 // rear side wings
const YL = -1.1 // where loggia and rear wings meet
const FC: XY = [0, -5.6], FR = 33.78 // the front's arc
const DC: XY = [0, -11.3], DRR = 22.7, DX = 19.4 // the drum's arc and its straight sides
const SX = 16.3, SY0 = -2.0, SY1 = 26.4 // stage house
const RX = 16.0, RY = 42.9 // rear block
const rad = (d: number) => (d * Math.PI) / 180
const onArc = (c: XY, r: number, deg: number): XY => [c[0] + r * Math.sin(rad(deg)), c[1] - r * Math.cos(rad(deg))]

export function buildSemperoper(detail: boolean) {
  const K = makeKit(detail)
  const { ARC, fpoly, wall, cap, prism, fbox, box, extrude, run, brackets, lathe, column, pilaster, rustic, archBand, hood, balustrade, lump, limb, statue, finial } = K
  const S = new Part(), W = new Part(), P = new Part(), GL = new Part(), R = new Part(), B = new Part()
  const mir = (l: XY[]): XY[] => l.map(([x, y]: XY): XY => [-x, y]).reverse()

  // ---- the front's plan line, west to east: corner block, five bays, portal, five bays, corner block
  const J = [7.5, 15.55, 22.65, 29.75, 36.85].map((d: number) => onArc(FC, FR, d)); J.push([23.9, YF])
  const right = J, left = mir(J)
  const cornice: XY[] = [[0, COR[0]], [0.35, COR[0] + 0.12], [0.8, COR[1] - 0.22], [0.8, COR[1]], [0, COR[1] + 0.02]]
  const cor = (d: number): XY[] => (detail ? cornice : [[0, COR[0]], [0.75, COR[1] - 0.2], [0.75, COR[1]], [0, COR[1]]] as XY[]).map(([a, z]: XY, i: number, l: XY[]): XY => [i === l.length - 1 ? -0.05 : a + d, z])
  const band = (d: number): XY[] => detail ? [[d - 0.3, BAND[0]], [d + 0.12, BAND[0] + 0.1], [d + 0.3, BAND[1] - 0.2], [d + 0.3, BAND[1]], [d - 0.3, BAND[1]]] : [[d - 0.3, BAND[0]], [d + 0.3, BAND[0] + 0.15], [d + 0.3, BAND[1]], [d - 0.3, BAND[1]]]

  // ---- one bay of the curved front (facet a-b, window centred at sw, column pairs at the joints)
  function frontBay(a: XY, b: XY, sw: number, first: 'l' | 'r' | '') {
    const F = face(a, b), L = F.L
    // ground floor: rusticated piers, an arched doorway with its fanlight
    const spr = 7.2, w = 1.95
    wall(W, F, [[0, 0], [L, 0], [L, BAND[0]], [0, BAND[0]]], [{ shape: archShape(sw, w, ST, spr, ARC), depth: 0.55, back: GL }])
    const dd = detail ? -0.55 + 0.08 : 0.12
    if (detail) { fbox(R, F, sw - w / 2, sw + w / 2, ST, 5.75, dd - 0.08, dd, 'klrb'); fbox(S, F, sw - w / 2, sw + w / 2, 5.75, 6.15, dd - 0.08, dd + 0.12, 'klr') } // door and transom
    else { fpoly(R, F, rectShape(sw, w, ST, 5.7), 0.12); fpoly(S, F, rectShape(sw, w, 5.7, 6.2), 0.18) }
    if (detail) {
      fpoly(R, F, rectShape(sw, 0.12, 6.15, spr + w / 2 - 0.02), -0.47)
      fpoly(S, F, rectShape(sw, 0.1, ST, 5.7), dd + 0.05)
      archBand(W, F, sw, w, spr, 0.62, 0.2, { n: 7, gap: 0.1 })
      const wi = w / 2 + 0.13
      for (const [s0, s1] of [[first === 'l' ? 0.9 : 0.02, sw - wi], [sw + wi, first === 'r' ? L - 0.9 : L - 0.02]]) rustic(W, F, s0, s1, 2.8, spr + 0.1, { d: 0.15 })
      for (const [s0, s1] of [[first === 'l' ? 0.9 : 0.02, sw - 1.75], [sw + 1.75, first === 'r' ? L - 0.9 : L - 0.02]]) rustic(W, F, s0, s1, spr + 0.1, 9.7, { d: 0.15 })
      fbox(S, F, sw - 0.25, sw + 0.25, spr + 0.85, spr + 1.75, 0, 0.32, 'k') // the mask on the keystone
    }
    // main floor: the arched window between the column pairs
    const u = 1.85, sp = 14.85
    wall(W, F, [[0, BAND[0]], [L, BAND[0]], [L, COR[0]], [0, COR[0]]], [{ shape: archShape(sw, u, 11.95, sp, ARC), depth: 0.55, back: GL }])
    if (detail) {
      fpoly(R, F, rectShape(sw, u, 14.55, 14.8), -0.44)
      fpoly(R, F, rectShape(sw, 0.15, 11.95, 14.55), -0.47)
      for (const g of [-1, 1]) fpoly(R, F, rectShape(sw + g * (u / 2 - 0.08), 0.16, 11.95, 14.55), -0.47)
      archBand(S, F, sw, u, sp, 0.42, 0.14, { n: 6 })
      for (const g of [-1, 1]) fbox(S, F, sw + g * (u / 2 + 0.21) - 0.21, sw + g * (u / 2 + 0.21) + 0.21, 12.2, sp, 0, 0.12, 'kb')
      fbox(S, F, sw - 0.17, sw + 0.17, sp + 0.75, sp + 1.5, 0, 0.26, 'k')
      balustrade(S, [F.P(sw - 1.12, 0, 0.42), F.P(sw + 1.12, 0, 0.42)].map((p: V3): XY => [p[0], p[1]]), BAND[1], 1.0, { t: 0.26, post: 9, postW: 0 })
    }
  }
  /** A column pair of the main floor on its pedestal, at plan point c, facing dir (unit), axes at +-e. */
  function pair(c: XY, dir: XY, e: number, z0 = BAND[1], out = 0.42, r = 0.32) {
    const t: XY = [-dir[1], dir[0]], F = face([c[0] - t[0] * 2, c[1] - t[1] * 2], [c[0] + t[0] * 2, c[1] + t[1] * 2])
    fbox(S, F, 2 - e - 0.45, 2 + e + 0.45, z0, z0 + 1.55, -0.2, out + 0.42, detail ? 'k' : 'kb')
    if (detail) fbox(S, F, 2 - e - 0.52, 2 + e + 0.52, z0 + 1.4, z0 + 1.55 + 0.03, -0.2, out + 0.5, 'k')
    for (const g of [-e, e]) { const p = F.P(2 + g, 0, out); column(S, p[0], p[1], r, z0 + 1.55, CAP, { rot: Math.atan2(t[1], t[0]) }) }
  }
  for (const side of [1, -1]) {
    const V = side > 0 ? right : left
    for (let i = 0; i < 5; i++) {
      const k = side > 0 ? i : 4 - i, a = V[i], b = V[i + 1], F = face(a, b)
      const mid = onArc(FC, FR, side * (12 + 7.1 * k)), sw = (mid[0] - a[0]) * F.t[0] + (mid[1] - a[1]) * F.t[1]
      frontBay(a, b, sw, k === 0 ? (side > 0 ? 'l' : 'r') : '')
    }
    for (let k = 0; k < 5; k++) {
      const deg = 15.55 + 7.1 * k - (k === 4 ? 0.35 : 0), c = onArc(FC, k === 4 ? FR - 0.05 : FR - 0.02, side * deg)
      pair(c, [Math.sin(rad(side * deg)), -Math.cos(rad(side * deg))], 0.52)
    }
    // mouldings along the arc, carried a little way in front of the corner block
    const arc: XY[] = side > 0 ? [...right, [24.9, YF]] : [[-24.9, YF], ...left]
    run(S, arc, band(0.45), {})
    run(S, arc, [[0, CAP], [0.78, CAP], [0.78, COR[0]]], { back: [[0, COR[0]]] })
    run(S, arc, cor(0.78), { top: P })
    brackets(S, arc, COR[0] + 0.1, COR[0] + 0.4, 0.78, 1.35, 1.6, 0.5)
    balustrade(S, offsetLine(arc, 0.55), COR[1], BAL - COR[1], { post: 4.2, postW: 1.2, pitch: 1.15 })
    // steps with their lamp plinths
    for (const [d, z] of detail ? [[1.1, ST], [1.6, ST - 0.13]] : [[1.6, ST]]) run(W, side > 0 ? right : left, [[d, 0], [d, z], [0, z]], { back: [[0, 0]] })
  }

  // ---- corner blocks, loggias, porches (drawn for the east side, mirrored)
  for (const side of [1, -1]) {
    const m = (p: XY): XY => [side * p[0], p[1]]
    const fa = (a: XY, b: XY) => (side > 0 ? face(a, b) : face(m(b), m(a))) // same outside, either side
    const ln = (l: XY[]): XY[] => (side > 0 ? l : mir(l))
    // front of the corner block
    {
      const F = fa([23.9, YF], [XF, YF]), L = F.L, c = side > 0 ? 28.6 - 23.9 : XF - 28.6
      const nich = (z0: number, sp: number, w: number, d: number): Open => ({ shape: archShape(c, w, z0, sp, ARC), depth: d, back: S, reveal: S })
      wall(W, F, [[0, 0], [L, 0], [L, BAND[0]], [0, BAND[0]]], [nich(4.6, 7.0, 1.7, 0.85)])
      wall(W, F, [[0, BAND[0]], [L, BAND[0]], [L, COR[0]], [0, COR[0]]], [{ ...nich(12.2, 14.6, 1.15, 0.7), back: S }])
      const p1 = F.P(c, 0, detail ? -0.1 : 0.25), p2 = F.P(c, 0, detail ? -0.3 : 0.2), look = -Math.PI / 2
      statue(S, p1[0], p1[1], 4.6, 2.3, look, { pose: 'seat' }); statue(S, p2[0], p2[1], 12.3, 2.0, look)
      if (detail) for (const q of [c - 3.3, c - 1.75, c + 1.75, c + 3.3]) pilaster(S, F, q, 0.8, BAND[1], CAP, 0.18)
      else for (const q of [c - 2.6, c + 2.6]) fpoly(S, F, rectShape(q, 1.7, BAND[1], CAP), 0.08)
      if (detail) {
        rustic(W, F, 0.75, c - 1.05, 2.8, 9.7, { d: 0.15 }); rustic(W, F, c + 1.05, L, 2.8, 9.7, { d: 0.15 })
        archBand(W, F, c, 1.7, 7.0, 0.55, 0.2, { n: 7, gap: 0.1 }); archBand(S, F, c, 1.15, 14.6, 0.3, 0.16)
        fbox(S, F, c - 1.0, c + 1.0, 4.2, 4.6, 0, 0.6, 'k'); fbox(S, F, c - 0.8, c + 0.8, 11.9, 12.2, 0, 0.35, 'k')
      }
    }
    // its flank and the loggia wall over the porch
    const Fs = fa([XF, YF], [XF, YL]), sOf = (y: number) => (side > 0 ? y - YF : YL - y)
    const wy = [-20.1, -13.7, -7.3], pr = [-23.3, -16.9, -10.5, -4.1]
    wall(W, Fs, [[0, 0], [Fs.L, 0], [Fs.L, BAND[0]], [0, BAND[0]]])
    wall(W, Fs, [[0, BAND[0]], [Fs.L, BAND[0]], [Fs.L, COR[0]], [0, COR[0]]], wy.map((y: number): Open => ({ shape: archShape(sOf(y), 2.2, 11.0, 14.6, ARC), depth: 0.5, back: GL })))
    if (detail) {
      for (const y of wy) {
        archBand(S, Fs, sOf(y), 2.2, 14.6, 0.42, 0.14)
        fpoly(R, Fs, rectShape(sOf(y), 2.2, 14.3, 14.55), -0.4); fpoly(R, Fs, rectShape(sOf(y), 0.16, 11.0, 14.3), -0.42)
      }
      const q0 = sOf(YF), q1 = sOf(-26.3), a = Math.min(q0, q1), b = Math.max(q0, q1)
      rustic(W, Fs, a, b, 2.8, 9.7, { d: 0.15 })
      for (const y of [YF + 0.55, -26.7]) pilaster(S, Fs, sOf(y), 0.8, BAND[1], CAP, 0.18)
    }
    // entablature of the corner block and the loggia, breaking forward over each column pair
    const e: XY[] = [[23.9, YF], [XF, YF], [XF, YL]]
    run(S, ln(e), [[0, CAP], [0.3, CAP], [0.3, COR[0]]], { back: [[0, COR[0]]] })
    run(S, ln(e), cor(0.3), { top: P })
    brackets(S, ln(e), COR[0] + 0.1, COR[0] + 0.4, 0.3, 0.87, 2.0, 0.6)
    run(S, ln([[23.9, YF], [XF, YF], [XF, -26.3]]), band(0.1), {})
    balustrade(S, ln([[24.4, YF - 0.05], [XF + 0.05, YF - 0.05], [XF + 0.05, YL]]), COR[1], BAL - COR[1], { post: 4.4, postW: 1.2, pitch: 1.15 })
    for (const y of pr) {
      const q = m([XF, y])
      pair([q[0], q[1]], [side, 0], 0.62, BAND[1], 1.45, 0.36)
      const x0 = XF + 0.2, x1 = XF + 2.05, r: XY[] = side > 0 ? rect(x0, x1, y - 1.15, y + 1.15) : rect(-x1, -x0, y - 1.15, y + 1.15)
      if (!detail) prism(S, side > 0 ? rect(x0, x1 + 0.12, y - 1.27, y + 1.27) : rect(-x1 - 0.12, -x0, y - 1.27, y + 1.27), CAP, COR[1] + 0.06, { top: P, bottom: true })
      else prism(S, r, CAP, COR[0], { bottom: true, top: null })
      const l: XY[] = ln([[x0, y - 1.15], [x1, y - 1.15], [x1, y + 1.15], [x0, y + 1.15]])
      const rc: XY[] = [[0, COR[0]], [0.4, COR[1] - 0.2], [0.4, COR[1] + 0.06], [0, COR[1] + 0.06]]
      if (detail) { run(S, l, rc); cap(P, r, COR[1] + 0.06) }
      for (const g of [-0.62, 0.62]) {
        const cx = side * (XF + 1.45), cy = y + g
        if (g > 0) box(B, cx - 0.4, cx + 0.4, y - 1.0, y + 1.0, COR[1] + 0.06, COR[1] + 0.5, 'b')
        statue(B, cx, cy, COR[1] + 0.5, 2.1, side > 0 ? 0 : Math.PI, { side: g > 0 ? 1 : -1, pose: g > 0 ? 'raise' : 'stand' })
      }
    }
    // the carriage porch: a vaulted drive open at both ends and on its long side
    const X0 = 34.2, X1 = 40.8, Y0 = -26.2, Y1 = -1.3, TW = 1.5, zs = 7.1, cl = 9.6
    const Fo = fa([X1, Y0], [X1, Y1]), Fi = fa([X1 - TW, Y1], [X1 - TW, Y0])
    const so = (y: number) => (side > 0 ? y - Y0 : Y1 - y), si = (y: number) => (side > 0 ? Y1 - y : y - Y0)
    const sa = [-20.1, -13.75, -7.4], arch = (s: number, w: number) => archShape(s, w, 0, zs + (3.76 - w) / 2, ARC)
    // cut arches down to y = 0 as notches in the wall polygon
    const notched = (L: number, z: number, cs: number[], w: number): XY[] => {
      const p: XY[] = [[0, 0]]
      for (const s of [...cs].sort((a: number, b: number) => a - b)) { const q = arch(s, w); p.push(q[0], ...q.slice(2).reverse(), q[1]) }
      const uniq = p.filter((v: XY, i: number) => !i || Math.hypot(v[0] - p[i - 1][0], v[1] - p[i - 1][1]) > 1e-6)
      return [...uniq, [L, 0], [L, z], [0, z]]
    }
    const jambs = (F: Face, s: number, w: number, t: number) => { // reveals without a floor
      const q = arch(s, w)
      for (let i = 1; i < q.length; i++) {
        const a = q[i], b = q[(i + 1) % q.length], ds = b[0] - a[0], dh = b[1] - a[1]
        if (Math.hypot(ds, dh) < 1e-6) continue
        poly(S, [F.P(a[0], a[1], -t), F.P(b[0], b[1], -t), F.P(b[0], b[1], 0), F.P(a[0], a[1], 0)], [-dh * F.t[0], -dh * F.t[1], ds])
      }
    }
    fpoly(W, Fo, notched(Fo.L, BAND[0], sa.map(so), 2.9)); fpoly(B, Fi, notched(Fi.L, cl, sa.map(si), 2.9))
    for (const y of sa) jambs(Fo, so(y), 2.9, TW)
    const ex = (35.2 + 38.95) / 2, ew = 3.76
    for (const [y, dir] of [[Y0, 1], [Y1, -1]]) {
      const F = dir > 0 ? fa([XF, y], [X1, y]) : fa([X1, y], [XF, y])
      const sx = (x: number) => ((dir > 0) === (side > 0) ? x - XF : X1 - x)
      fpoly(W, F, notched(F.L, BAND[0] + 0.1, [sx(ex)], ew)); jambs(F, sx(ex), ew, 1.0)
      const Fb = dir > 0 ? fa([X1 - TW, y + 1.0], [X0, y + 1.0]) : fa([X0, y - 1.0], [X1 - TW, y - 1.0])
      const sb = (x: number) => ((dir > 0) === (side > 0) ? X1 - TW - x : x - X0), q = arch(sb(ex), ew)
      // inside, over the end arch (the drive is hardly wider than the arch)
      const lo = Fb.L, pts: XY[] = [[0, 0], q[0], ...q.slice(3).reverse(), [q[1][0], zs], q[1], [lo, 0], [lo, cl], [0, cl]]
      fpoly(B, Fb, pts.filter((v: XY, i: number) => !i || Math.hypot(v[0] - pts[i - 1][0], v[1] - pts[i - 1][1]) > 1e-6))
      if (detail) {
        archBand(W, F, sx(ex), ew, zs, 0.7, 0.2, { n: 7, gap: 0.1 })
        const a0 = sx(39.05), a1 = sx(X1); rustic(W, F, Math.min(a0, a1), Math.max(a0, a1), 2.4, 9.7, { d: 0.26, joint: 0.3, soft: true })
        const b0 = sx(XF + 0.35), b1 = sx(35.1); rustic(W, F, Math.min(b0, b1), Math.max(b0, b1), 2.4, 9.7, { d: 0.26, joint: 0.3, soft: true })
      }
    }
    // the drive's inner wall and ceiling, dark as the deep shade they lie in; the jambs are pale stone
    { const F = fa([X0, Y0 + 1], [X0, Y1 - 1]); fpoly(B, F, [[0, 0], [F.L, 0], [F.L, cl], [0, cl]]) }
    cap(B, side > 0 ? rect(X0, X1 - TW, Y0 + 1, Y1 - 1) : rect(-(X1 - TW), -X0, Y0 + 1, Y1 - 1), cl, false)
    if (detail) {
      for (const y of sa) archBand(W, Fo, so(y), 2.9, zs + 0.43, 0.6, 0.2, { n: 7, gap: 0.1 })
      for (const y of [-23.35, -16.9, -10.6, -4.2]) rustic(W, Fo, so(y) - 1.5, so(y) + 1.5, 2.4, 9.7, { d: 0.26, joint: 0.3, soft: true })
    }
    const pl = ln([[XF, Y0], [X1, Y0], [X1, Y1], [XF, Y1]])
    run(S, pl, band(0.1)); cap(S, side > 0 ? rect(XF, X1 + 0.3, Y0 - 0.3, Y1 + 0.3) : rect(-X1 - 0.3, -XF, Y0 - 0.3, Y1 + 0.3), BAND[1] + 0.06)
    balustrade(S, offsetLine(pl, -0.1), BAND[1], 1.15, { post: 3.6, postW: 0.7, pitch: 1.2, top: P })
  }

  // ---- rear side wings
  for (const side of [1, -1]) {
    const F = side > 0 ? face([XW, YL], [XW, YW]) : face([-XW, YW], [-XW, YL]), so = (y: number) => (side > 0 ? y - YL : YW - y)
    const bays = Array.from({ length: 7 }, (_: unknown, i: number) => 5.25 + 3.41 * i), ops: Open[] = [], attic: Open[] = [], FR0 = 16.2
    for (const y of [...bays, 30.7]) {
      const s = so(y), blind = y === 30.7
      ops.push({ shape: rectShape(s, 1.25, 3.9, 5.8), depth: 0.35, back: blind ? S : GL }, { shape: archShape(s, 1.45, 6.75, 8.15, detail ? 4 : 3), depth: 0.35, back: S })
      if (detail) ops.push({ shape: rectShape(s, 1.45, 11.05, 12.45), depth: 0.3, back: S })
      ops.push({ shape: archShape(s, 1.45, detail ? 13.1 : 11.3, 14.6, detail ? 4 : 3), depth: 0.35, back: S })
      if (!blind) ops.push({ shape: rectShape(s, 1.1, 2.5, 3.25), depth: 0.35, back: GL })
      if (!blind) attic.push({ shape: rectShape(s, 1.0, 16.5, 17.3), depth: 0.3, back: R, flat: false })
      else ops.push({ shape: rectShape(s, 1.0, 16.5, 17.3), depth: 0.3, back: R, flat: false })
    }
    // the wall in the browner tone, so its pale niches and pilasters stand out; a pale frieze over the seven bays
    const b0 = Math.min(so(3.15), so(27.85)), b1 = Math.max(so(3.15), so(27.85))
    wall(W, F, [[0, 0], [F.L, 0], [F.L, COR[0]], [b1, COR[0]], [b1, FR0], [b0, FR0], [b0, COR[0]], [0, COR[0]]], ops)
    wall(S, F, [[b0, FR0], [b1, FR0], [b1, COR[0]], [b0, COR[0]]], attic)
    for (let i = 0; i <= 7; i++) {
      const p = so(3.55 + 3.41 * i)
      if (!detail) { fpoly(S, F, rectShape(p, 0.75, BAND[1], FR0), 0.06); continue }
      fbox(S, F, p - 0.36, p + 0.36, BAND[1], FR0 + 0.05, 0, 0.3, 'kb')
      rustic(W, F, p - (i ? 0.95 : 0.4), p + (i < 7 ? 0.95 : 0.4), 2.95, 9.9, { d: 0.26, joint: 0.3, soft: true })
    }
    if (detail) {
      for (const y of bays) archBand(S, F, so(y), 1.45, 14.6, 0.24, 0.12, { n: 4 })
      for (const y of [28.9, 32.8]) { rustic(W, F, so(y) - 0.95, so(y) + 0.95, 0.9, 9.9, { d: 0.26, joint: 0.3, soft: true }); rustic(W, F, so(y) - 0.95, so(y) + 0.95, 11.1, 17.7, { d: 0.26, joint: 0.3, soft: true }) }
    }
    poly(W, [[side * XW, YL, 0], [side * XF, YL, 0], [side * XF, YL, COR[0] + 0.45], [side * XW, YL, COR[0] + 0.45]], [0, 1, 0]) // the step back from the loggia wall, up into the cornice
    if (detail) poly(S, [[side * (XF - 0.02), YL, COR[0] - 0.05], [side * (XF + 0.35), YL, COR[0] - 0.05], [side * (XF + 0.35), YL, COR[0] + 0.45], [side * (XF - 0.02), YL, COR[0] + 0.45]], [0, 1, 0]) // the chink over the end of the loggia's beam
    // the rear end of the wing
    const E0 = side > 0 ? face([XW, YW], [RX, YW]) : face([-RX, YW], [-XW, YW]), c = side > 0 ? XW - 27.1 : 27.1 - RX
    const lv = side > 0 ? c + 8.6 : c - 8.6
    wall(W, E0, [[0, 0], [E0.L, 0], [E0.L, COR[0]], [0, COR[0]]], [
      { shape: archShape(c, 1.6, detail ? 13.0 : 11.3, 14.8, detail ? 4 : 3), depth: 0.35, back: S }, ...(detail ? [{ shape: rectShape(c, 1.6, 11.05, 12.4), depth: 0.3, back: S }] : []),
      ...(detail ? [{ shape: archShape(c, 1.6, 6.75, 8.15, 4), depth: 0.35, back: S }] : []), { shape: rectShape(lv, 2.8, 16.6, 17.4), depth: 0.3, back: R, flat: false }])
    for (const [a, b] of [[0.05, c - 1.05], [c + 1.05, E0.L - 0.05]]) rustic(W, E0, a, b, 0.9, 9.9, { d: 0.2, joint: 0.3, soft: true })
    for (const g of detail ? [-2.75, -1.6, 1.6, 2.75] : [-2.2, 2.2]) if (detail) fbox(S, E0, c + g - 0.33, c + g + 0.33, BAND[1], COR[0], 0, 0.25, 'ktb'); else fpoly(S, E0, rectShape(c + g, 1.5, BAND[1], COR[0]), 0.06)
    const l: XY[] = side > 0 ? [[XW, YL], [XW, YW], [RX, YW]] : [[-RX, YW], [-XW, YW], [-XW, YL]]
    run(S, l, band(0.05)); run(S, l, cor(0), { top: P })
    run(S, l, [[0, COR[1]], [0.05, COR[1]], [0.05, 19.3], [-0.5, 19.3], [-0.5, COR[1]]], { top: P })
  }

  // ---- drum over the auditorium
  {
    const V: XY[] = [[-DX, -0.9], [-DX, -23.4]]
    for (let i = -6.5; i <= 6.5; i++) V.push(onArc(DC, DRR, i * 8.3))
    V.push([DX, -23.4], [DX, -0.9])
    const zc = DR.cor
    V.slice(0, -1).forEach((a: XY, i: number) => {
      const F = face(a, V[i + 1]), L = F.L, flank = i === 0 || i === V.length - 2, corner = i === 1 || i === V.length - 3
      const ss = flank ? [L * 0.22, L * 0.5, L * 0.78] : corner ? [] : [L / 2]
      wall(corner || flank ? W : S, F, [[0, DR.foot], [L, DR.foot], [L, zc], [0, zc]], ss.map((s: number): Open => ({ shape: rectShape(s, flank ? 1.7 : 1.3, 23.6, 25.4), depth: 0.4, back: R })))
      if (detail) for (const s of ss) {
        const w = flank ? 1.7 : 1.3
        for (const g of [-1, 1]) fbox(S, F, s + g * (w / 2 + 0.14) - 0.14, s + g * (w / 2 + 0.14) + 0.14, 23.6, 25.4, 0, 0.12, 'ktb')
        fbox(S, F, s - w / 2 - 0.28, s + w / 2 + 0.28, 25.4, 25.68, 0, 0.12, 'k'); fbox(S, F, s - w / 2 - 0.35, s + w / 2 + 0.35, 23.3, 23.6, 0, 0.2, 'k')
        if (!flank) for (const g of [-0.45, 0.45]) fpoly(R, F, rectShape(s + g, 0.4, 21.75, 22.2), 0.06)
        else for (const h of [20.6]) fbox(S, F, s - 1.2, s + 1.2, h, h + 1.6, 0, 0.1, 'k')
      }
      const piers = flank && detail ? [0.45, L * 0.36, L * 0.36, L * 0.64, L * 0.64, L - 0.45] : []
      piers.forEach((s: number, k: number) => { const q = flank && k > 0 && k < 5 ? s + (k % 2 ? -0.75 : 0.75) : s; fbox(S, F, q - 0.4, q + 0.4, DR.foot, zc + 0.24, 0, 0.3, 'ktb') })
    })
    for (let i = -5.5; i <= 5.5; i++) { // piers and antefixes at the bay joints
      const c = onArc(DC, DRR, i * 8.3), t = rad(i * 8.3), F = faceAt(c, [Math.sin(t), -Math.cos(t)], 1)
      fbox(S, F, 0.6, 1.4, DR.foot, zc + 0.26, -0.1, 0.32, 'ktb')
      if (detail) { fbox(S, F, 0.52, 1.48, 25.35, 25.75, -0.1, 0.42, 'k') }
    }
    const ante = (x: number, y: number) => {
      if (!detail) { lathe(B, x, y, [[0.45, DR.top - 0.05], [0.45, DR.top + 0.7], [0, DR.top + 1.3]], 4); return }
      lathe(S, x, y, [[0.48, DR.top - 0.05], [0.48, DR.top + 0.5]], 4); lathe(B, x, y, [[0.34, DR.top + 0.5], [0.4, DR.top + 0.95], [0, DR.top + 1.4]], 4)
    }
    for (let i = -5.5; i <= 5.5; i++) { const c = onArc(DC, DRR + 0.25, i * 8.3); if (detail || Math.abs(i) > 0.6) ante(c[0], c[1]) }
    for (const g of [-1, 1]) for (const y of detail ? [-22.6, -16.0, -14.5, -9.8, -8.3, -2.2] : [-22.6, -15.2, -9.0, -2.2]) ante(g * (DX + 0.2), y)
    if (detail) run(S, V, [[0, 22.8], [0.42, 22.8], [0.42, 23.05], [0, 23.05]])
    run(S, V, detail ? [[0, zc], [0.95, DR.top - 0.25], [0.95, DR.top], [-0.4, DR.top + 0.08]] : [[0, zc], [0.95, DR.top - 0.1], [-0.4, DR.top + 0.08]], { top: P })
    brackets(S, V.slice(1, -1), zc + 0.1, zc + 0.45, 0, 0.8, 1.65, 0.55)
    // its copper roof: a fan round the front end, a gabled back
    const e = offsetLine(V, -0.4), z = DR.top + 0.08, A: V3 = [0, -20.9, DR.ridge], Z: V3 = [0, -0.9, DR.ridge], n = e.length
    for (let i = 1; i < n - 2; i++) poly(P, [[...e[i], z], [...e[i + 1], z], A] as V3[], [0, 0, 1])
    poly(P, [[...e[0], z], [...e[1], z], A, Z] as V3[], [-1, 0, 2]); poly(P, [[...e[n - 2], z], [...e[n - 1], z], Z, A] as V3[], [1, 0, 2])
    poly(S, [[V[0][0], -0.9, DR.foot], [V[n - 1][0], -0.9, DR.foot], [V[n - 1][0], -0.9, z - 0.024], [e[n - 1][0], -0.9, z], Z, [e[0][0], -0.9, z], [V[0][0], -0.9, z - 0.024]], [0, 1, 0]) // follows the cornice top, then the roof
    // hatches at the stage wall
    for (const g of [-1, 1]) if (detail) { const F = face([g * 7 - 1.6, -5.2], [g * 7 + 1.6, -5.2]); const zz = DR.ridge - (Math.abs(g * 7) * (DR.ridge - z)) / 19; extrude(P, F, [[0, zz - 0.8], [3.2, zz - 0.8], [3.2, zz + 0.75], [0, zz + 0.75]], -3, 0) }
  }

  // ---- roofs of the front ring and the rear wings
  {
    const zo = COR[1] + 0.02, zi = 20.0, zs = 20.5
    const inner: XY[] = [[-DX, -0.9], [-DX, -23.4]]
    for (let i = -6.5; i <= 6.5; i++) inner.push(onArc(DC, DRR, i * 8.3))
    inner.push([DX, -23.4], [DX, -0.9])
    const outL: XY[] = offsetLine([[-XF, YL], [-XF, YF], ...left.slice(0, 6), ...right, [XF, YF], [XF, YL]], 0)
    // zip the two lines by angle about a common centre
    const ang = (p: XY) => Math.atan2(p[0], -(p[1] + 6)), zin = (p: XY) => (Math.abs(p[0]) > 19 ? zs : zi)
    let i = 0, j = 0
    while (i < outL.length - 1 || j < inner.length - 1) {
      const adv = j >= inner.length - 1 || (i < outL.length - 1 && ang(outL[i + 1]) <= ang(inner[j + 1]))
      const o0: V3 = [...outL[i], zo] as V3, n0: V3 = [...inner[j], zin(inner[j])] as V3
      if (adv) { i++; poly(R, [o0, [...outL[i], zo] as V3, n0], [0, 0, 1]) } else { j++; poly(R, [o0, [...inner[j], zin(inner[j])] as V3, n0], [0, 0, 1]) }
    }
    for (const g of [-1, 1]) {
      const X = (x: number, y: number, z: number): V3 => [g * x, y, z], ed = XW - 0.5, r = 28.2, zr = 21.0, ze = 19.24
      poly(P, [X(ed, YL, ze), X(ed, YW - 0.5, ze), X(SX - 0.3, r, zr), X(SX - 0.3, YL, zr)], [g, 0, 6])
      poly(P, [X(ed, YW - 0.5, ze), X(SX - 0.3, YW - 0.5, ze), X(SX - 0.3, r, zr)], [0, 1, 6])
      poly(P, [X(ed, YL, ze), X(SX - 0.3, YL, zr), X(SX - 0.3, YL, 18.6), X(ed, YL, 18.6)], [0, -1, 0])
      if (detail) for (const [x, y] of [[23.5, 12.5], [24.5, 5.5], [27, 3]]) box(P, g * x - 0.9, g * x + 0.9, y - 1.2, y + 1.2, 19.4, zr - ((x - SX) / 16) * 1.75 + 0.45, 'b')
    }
  }

  // ---- stage house
  {
    const ring = rect(-SX, SX, SY0, SY1), wins = (L: number, n: number, pitch: number) => Array.from({ length: n }, (_: unknown, i: number) => L / 2 + (i - (n - 1) / 2) * pitch)
    ring.forEach((a: XY, i: number) => {
      const F = face(a, ring[(i + 1) % 4]), end = i % 2 === 0, L = F.L, cs = end ? wins(L, 7, 3.66) : wins(L, 6, 3.55)
      wall(end ? S : W, F, [[0, 18.6], [L, 18.6], [L, SG.cor], [0, SG.cor]], cs.map((s: number): Open => ({ shape: rectShape(s, 2.35, 31.1, 33.4), depth: 0.4, back: R })))
      for (const s of [1.2, L - 1.2]) { fbox(W, F, s - 1.2, s + 1.2, 18.6, SG.cor, 0, 0.3, 'ktb') }
      if (detail) {
        fbox(S, F, 2.4, L - 2.4, 30.6, 30.95, 0, 0.25, 'k')
        const p0 = cs[0] - (cs[1] - cs[0]) / 2
        for (let k = 0; k <= cs.length; k++) fbox(S, F, p0 + k * (cs[1] - cs[0]) - 0.35, p0 + k * (cs[1] - cs[0]) + 0.35, 30.95, SG.cor, 0, 0.18, 'ktb')
      }
    })
    run(S, ring, detail ? [[0, SG.cor - 0.3], [0.3, SG.cor], [1.0, SG.eave - 0.3], [1.0, SG.eave], [0, SG.eave]] : [[0, SG.cor], [1.0, SG.eave - 0.25], [1.0, SG.eave], [0, SG.eave]], { closed: true, top: P })
    for (const k of [0, 2]) brackets(S, [ring[k], ring[k + 1]], SG.cor + 0.05, SG.cor + 0.4, 0, 0.75, 2.6, 0.8)
    // the gables: tympanum wall and raking cornice, front and rear
    const h = SX + 1.0, ze = SG.eave, za = SG.apex, sl = (za - ze) / h
    for (const [a, b] of [[[-SX, SY0], [SX, SY0]], [[SX, SY1], [-SX, SY1]]] as [XY, XY][]) {
      const F = face(a, b), c = SX
      fpoly(S, F, [[c - SX, ze], [c + SX, ze], [c, za - 0.3]])
      const th = 0.95, chev: XY[] = [[c - h, ze], [c - h + th / sl, ze], [c, za - th], [c + h - th / sl, ze], [c + h, ze], [c, za]]
      extrude(S, F, chev, -0.9, 0.95)
      extrude(P, F, [[c - h - 0.05, ze + 0.02], [c - h + 0.6, ze + 0.08], [c, za - 0.12], [c + h - 0.6, ze + 0.08], [c + h + 0.05, ze + 0.02], [c + h + 0.05, ze + 0.14], [c, za + 0.16], [c - h - 0.05, ze + 0.14]], -0.95, 1.02)
    }
    // copper roof between them, just under the copings
    for (const g of [-1, 1]) poly(P, [[g * h, SY0 + 0.9, ze + (detail ? 0.02 : -0.03)], [g * h, SY1 - 0.9, ze + (detail ? 0.02 : -0.03)], [0, SY1 - 0.9, SG.ridge], [0, SY0 + 0.9, SG.ridge]], [g, 0, 2])
    // acroteria: a lyre on each gable, a griffin on each corner
    for (const y of [SY0 + 0.05, SY1 - 0.05]) {
      box(S, -0.85, 0.85, y - 0.75, y + 0.75, za - 0.6, za + 0.75, 'b')
      const z0 = za + 0.75, F = face([-1.2, y - 0.2], [1.2, y - 0.2])
      box(B, -0.7, 0.7, y - 0.4, y + 0.4, z0, z0 + 0.45, 'b')
      const k = detail ? [[0.35, 0.4], [0.85, 0.95], [0.95, 1.5], [0.6, 2.1], [0.72, 2.7]] : [[0.5, 0.4], [0.9, 2.6]]
      for (const g of [-1, 1]) for (let i = 0; i < k.length - 1; i++) limb(B, [g * k[i][0], y, z0 + k[i][1]], [g * k[i + 1][0], y, z0 + k[i + 1][1]], 0.2, 0.17, detail ? 5 : 4)
      fbox(B, F, 0.4, 2.0, z0 + 2.45, z0 + 2.7, -0.35, -0.05)
      if (detail) for (const s of [-0.28, 0, 0.28]) limb(B, [s, y, z0 + 0.4], [s, y, z0 + 2.5], 0.05, 0.05, 4)
      lump(B, 0, y, z0 + 3.1, 0.4, 0.22, 0.42, 0, detail ? 6 : 4, detail ? 3 : 2)
      if (detail) for (let i = 0; i < 7; i++) { const a = (Math.PI * i) / 6; limb(B, [0.3 * Math.cos(a), y, z0 + 3.1 + 0.3 * Math.sin(a)], [0.75 * Math.cos(a), y, z0 + 3.1 + 0.75 * Math.sin(a)], 0.08, 0.03, 4) }
    }
    for (const gx of [-1, 1]) for (const y of [SY0 + 0.3, SY1 - 0.3]) {
      const x = gx * (SX - 0.4), z0 = ze + 1.15
      box(S, x - 1.0, x + 1.0, y - 0.7, y + 0.7, ze - 0.1, z0, 'b')
      const at = (f: number, r: number, u: number): V3 => [x + gx * f, y + r, z0 + u] // facing outward
      limb(B, at(-0.75, 0, 0.75), at(0.5, 0, 0.95), 0.33, 0.36); lump(B, ...at(0.95, 0, 1.65), 0.32, 0.24, 0.3, 0, detail ? 6 : 4, detail ? 3 : 2); limb(B, at(0.5, 0, 0.95), at(0.9, 0, 1.6), 0.32, 0.2)
      for (const [f, q] of [[0.55, 0.22], [0.75, -0.22], [-0.7, 0.22], [-0.55, -0.22]]) if (detail || q > 0) limb(B, at(f, detail ? q : 0, 0.85), at(f + 0.12, detail ? q : 0, 0), detail ? 0.14 : 0.2, 0.1, detail ? 4 : 3)
      for (const q of detail ? [-0.3, 0.3] : [0]) extrude(B, face([x - gx * 0.9, y + q - 0.05], [x + gx * 0.5, y + q - 0.05]), [[1.15, 1.0], [0.7, 1.0], [-0.1, 1.9], [0.25, 2.15], [0.85, 1.9]].map(([s, u]: number[]): XY => [s, z0 + u]), -0.05, 0.05)
      if (detail) limb(B, at(-0.75, 0, 0.8), at(-1.2, 0, 1.35), 0.09, 0.06, 4)
    }
  }

  // ---- rear block
  {
    const ring: XY[] = [[RX, SY1], [RX, RY], [-RX, RY], [-RX, SY1]]
    for (let i = 0; i < 3; i++) {
      const F = face(ring[i], ring[i + 1]), L = F.L, rear = i === 1, c = L / 2, ops: Open[] = []
      if (rear) {
        for (let k = -2; k <= 2; k++) ops.push({ shape: archShape(c + k * 4.95, 2.1, k % 2 || !k || !detail ? 12.0 : 13.6, 16.0, detail ? 5 : 3), depth: 0.35, back: S })
        for (const k of [-2, 2]) { if (detail) ops.push({ shape: rectShape(c + k * 4.95, 1.9, 11.7, 13.0), depth: 0.3, back: S }); for (const g of [-0.62, 0.62]) ops.push({ shape: rectShape(c + k * 5.0 + g, 0.95, 20.5, 22.2), depth: 0.25, back: S }) }
        for (const k of [-1, 0, 1]) for (const g of [-1, 0, 1]) ops.push({ shape: rectShape(c + k * 5.0 + g * 1.05, 0.8, 20.5, 22.2), depth: 0.35, back: GL })
      }
      wall(W, F, [[0, 0], [L, 0], [L, RB.cor], [0, RB.cor]], ops)
      if (!rear) for (const [h0, h1] of [[0.9, 10.8], [11.7, 18.3], [19.2, RB.cor - 0.3]]) rustic(W, F, 0, L, h0, h1, { course: 1.65, d: 0.2, joint: 0.3, soft: true })
      if (rear) {
        for (const q of [1.0, L - 1.0]) { fbox(W, F, q - 1.0, q + 1.0, 0, RB.cor, 0, 0.25, 'ktb'); if (detail) rustic(W, F, q - 1, q + 1, 0.8, 18.4, { d: 0.12, base: 0.25, soft: true }) }
        for (let k = -2.5; k <= 2.5; k++) if (detail) for (const g of [-0.5, 0.5]) fbox(S, F, c + k * 4.95 + g - 0.3, c + k * 4.95 + g + 0.3, 11.45, 18.55, 0, 0.25, 'ktb'); else fpoly(S, F, rectShape(c + k * 4.95, 1.5, 11.4, 18.5), 0.06)
        for (let k = -2.5; k <= 2.5; k++) { fpoly(S, F, discShape(c + k * 5.0, 21.35, 0.62, detail ? 10 : 4), 0.06) }
        if (detail) for (let k = -2; k <= 2; k++) archBand(S, F, c + k * 4.95, 2.1, 16.0, 0.3, 0.14, { n: 6 })
      }
    }
    run(S, ring, [[0, 18.5], [0.35, 18.6], [0.35, 19.0], [0, 19.0]]); run(S, ring, [[0, 11.0], [0.42, 11.1], [0.42, 11.5], [0, 11.5]])
    run(S, ring, detail ? [[0, RB.cor - 0.25], [0.3, RB.cor], [0.85, RB.cor + 0.35], [0.85, RB.cor + 0.6], [0, RB.cor + 0.62]] : [[0, RB.cor], [0.85, RB.cor + 0.4], [0.85, RB.cor + 0.6], [0, RB.cor + 0.6]], { top: P })
    run(S, ring, [[0, RB.cor + 0.6], [0.02, RB.cor + 0.6], [0.02, RB.top], [-0.7, RB.top], [-0.7, RB.cor + 0.6]])
    const e = RX - 0.7, y1 = RY - 0.7, zz = RB.top - 0.1, r = RB.ridge
    poly(P, [[e, SY1, zz], [e, y1, zz], [8, SY1 + 3, r], [8, SY1, r]], [1, 0, 6]); poly(P, [[-e, SY1, zz], [-e, y1, zz], [-8, SY1 + 3, r], [-8, SY1, r]], [-1, 0, 6])
    poly(P, [[e, y1, zz], [-e, y1, zz], [-8, SY1 + 3, r], [8, SY1 + 3, r]], [0, 1, 6]); poly(P, [[-8, SY1, r], [8, SY1, r], [8, SY1 + 3, r], [-8, SY1 + 3, r]], [0, 0, 1])
    // the sculpture group: two reclining figures either side of a cartouche, and four finials
    const y = RY - 0.35
    box(S, -3.6, 3.6, y - 0.55, y + 0.45, RB.top - 0.05, RB.top + 0.55, 'b')
    const z0 = RB.top + 0.55
    lump(B, 0, y, z0 + 0.9, 0.7, 0.4, 0.95)
    for (const g of [-1, 1]) {
      limb(B, [g * 1.1, y, z0 + 0.45], [g * 2.7, y, z0 + 0.4], 0.45, 0.3); limb(B, [g * 2.5, y, z0 + 0.35], [g * 3.3, y, z0 + 0.1], 0.22, 0.12)
      limb(B, [g * 1.2, y, z0 + 0.45], [g * 1.35, y, z0 + 1.6], 0.42, 0.34); lump(B, g * 1.4, y, z0 + 2.05, 0.26, 0.26, 0.32)
      limb(B, [g * 1.5, y, z0 + 1.5], [g * 2.1, y - 0.1, z0 + 0.8], 0.16, 0.12, 4)
      for (const x of [8.0, 13.0]) { if (detail) box(S, g * x - 0.6, g * x + 0.6, y - 0.5, y + 0.4, RB.top - 0.05, RB.top + 0.35, 'b'); finial(B, g * x, y, RB.top + (detail ? 0.35 : -0.02), detail ? 1.25 : 1.6, 'ball') }
    }
  }

  // ---- the exedra: portal arch, balcony, niche with its conch, attic, terrace and the panther quadriga
  {
    const HW = 4.95, YP = -43.9, YB = -38.6, NR = 3.05, sprN = COR[1], y1 = -45.3
    const F = face([-HW, YP], [HW, YP]), c = HW, N = detail ? 14 : 6
    // ground storey: the deep arch with the door at its back
    const LH = 5.3, FL = face([-LH, YP - 0.5], [LH, YP - 0.5])
    wall(S, FL, [[0, 0], [2 * LH, 0], [2 * LH, BAND[0]], [0, BAND[0]]], [{ shape: archShape(LH, 4.1, ST, 6.85, N), depth: 3.6, back: S, cut: true }])
    for (const g of [-1, 1]) { const q = g < 0 ? face([-LH, YB], [-LH, YP - 0.5]) : face([LH, YP - 0.5], [LH, YB]); wall(S, q, [[0, 0], [q.L, 0], [q.L, BAND[0]], [0, BAND[0]]]) }
    const Fd = face([-LH, YP + 3.1], [LH, YP + 3.1])
    fbox(R, Fd, LH - 1.0, LH + 1.0, ST, 6.0, 0, 0.1, 'kb')
    if (detail) { for (const g of [-1, 1]) fbox(S, Fd, LH + g * 1.2 - 0.2, LH + g * 1.2 + 0.2, ST, 6.0, 0, 0.22, 'kb'); hood(S, Fd, LH, 3.0, 6.0, 0.75, 0.35); archBand(S, FL, LH, 4.1, 6.85, 0.5, 0.14); fbox(S, FL, LH - 0.28, LH + 0.28, 8.75, 9.8, 0, 0.35, 'k') }
    for (const [d, z] of detail ? [[0, ST], [0.5, ST - 0.13]] : [[0.4, ST]]) box(W, -2.0 - d * 0.2, 2.0 + d * 0.2, -46.0 - d, YP - 0.5, 0, z, 'b')
    const cols = [3.3, 4.7]
    for (const g of [-1, 1]) {
      box(S, g > 0 ? 2.35 : -5.75, g > 0 ? 5.75 : -2.35, -45.4, YP - 0.4, 0, ST + 0.5, 'b')
      box(B, g * 4.0 - 0.75, g * 4.0 + 0.75, -46.6, -45.3, 0, ST + 1.75, 'b')
      statue(S, g * 4.0, -45.9, ST + 1.75, 2.5, -Math.PI / 2, { pose: 'seat', side: g > 0 ? 1 : -1 })
      for (const x of [2.75, 5.0]) column(S, g * x, -44.9, 0.37, ST + 0.5, BAND[0] - 0.25, { capH: 0.55 })
      box(S, g * 5.75 - 0.52, g * 5.75 + 0.52, -44.12, -43.08, 0, ST + 0.5, 'b'); column(S, g * 5.75, -43.6, 0.37, ST + 0.5, BAND[0] - 0.25, { capH: 0.55 })
    }
    // the slab between the storeys, breaking forward over the columns
    const br: XY[] = [[-6.0, YB], [-6.0, y1], [-2.3, y1], [-2.3, y1 + 0.5], [2.3, y1 + 0.5], [2.3, y1], [6.0, y1], [6.0, YB]]
    prism(S, br, BAND[0] - 0.25, BAND[1] - 0.15, { bottom: true, top: null }); run(S, br, [[0, BAND[1] - 0.45], [0.35, BAND[1] - 0.3], [0.35, BAND[1]], [0, BAND[1]]]); cap(S, br, BAND[1])
    balustrade(S, offsetLine(br.slice(1, 7), -0.05), BAND[1], 1.05, { t: 0.3, post: 3.8, postW: 0.7 })
    // main storey and attic: the front with the great niche
    const aw = archShape(c, 2 * NR, BAND[1], sprN, N), notch: XY[] = [[0, BAND[1]], aw[0], ...aw.slice(2).reverse(), aw[1], [2 * HW, BAND[1]], [2 * HW, TER - 0.8], [0, TER - 0.8]]
    fpoly(S, F, notch.filter((v: XY, i: number) => !i || Math.hypot(v[0] - notch[i - 1][0], v[1] - notch[i - 1][1]) > 1e-6))
    const back: XY[] = [[HW, YP], [HW, YB], [-HW, YB], [-HW, YP]]
    for (let i = 0; i < 3; i++) { const q = face(back[i], back[i + 1]); fpoly(S, q, [[0, BAND[1]], [q.L, BAND[1]], [q.L, TER - 0.8], [0, TER - 0.8]]) }
    const nic = (r: number): XY[] => Array.from({ length: N + 1 }, (_: unknown, i: number): XY => { const a = Math.PI - (Math.PI * i) / N; return [r * Math.cos(a), YP + r * Math.sin(a)] })
    const arc = nic(NR)
    for (let i = 0; i < N; i++) { const q = face(arc[i], arc[i + 1]); fpoly(S, q, [[0, BAND[1]], [q.L, BAND[1]], [q.L, sprN], [0, sprN]]) }
    const sph = (a: number, f: number, r: number): V3 => [r * Math.cos(f) * Math.cos(a), YP + r * Math.cos(f) * Math.sin(a), sprN + r * Math.sin(f)]
    const M = N / 2
    for (let i = 0; i < N; i++) for (let k = 0; k < M; k++) {
      const a0 = Math.PI - (Math.PI * i) / N, a1 = Math.PI - (Math.PI * (i + 1)) / N, f0 = (Math.PI * k) / N, f1 = (Math.PI * (k + 1)) / N, a = (a0 + a1) / 2, f = (f0 + f1) / 2
      const n: V3 = [-Math.cos(f) * Math.cos(a), -Math.cos(f) * Math.sin(a), -Math.sin(f)]
      const q = [sph(a0, f0, NR), sph(a1, f0, NR), sph(a1, f1, NR), sph(a0, f1, NR)]
      poly(B, k === M - 1 ? q.slice(0, 3) : q, n)
    }
    // mosaic: three roundels in stone rings, stone ribs between them
    const spot = (a: number, f: number, rr: number, dep: number, ro: number, part: Part, r0 = 0) => {
      const n = detail ? 12 : 6, C = sph(a, f, NR - dep), u: V3 = [-Math.sin(a), Math.cos(a), 0], v: V3 = [-Math.sin(f) * Math.cos(a), -Math.sin(f) * Math.sin(a), Math.cos(f)], nn: V3 = [-Math.cos(f) * Math.cos(a), -Math.cos(f) * Math.sin(a), -Math.sin(f)]
      // points on the sphere's chordal cap, pushed in so the flat disc clears the vault
      const at = (r: number, i: number): V3 => { const t = (2 * Math.PI * i) / n; return [0, 1, 2].map((k: number) => C[k] + r * (Math.cos(t) * u[k] + Math.sin(t) * v[k])) as V3 }
      if (r0 <= 0) poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(rr, i)), nn)
      else for (let i = 0; i < n; i++) {
        poly(part, [at(r0, i), at(ro, i), at(ro, i + 1), at(r0, i + 1)], nn)
        const o = (q: V3): V3 => [q[0] - nn[0] * 0.3, q[1] - nn[1] * 0.3, q[2] - nn[2] * 0.3], t = (2 * Math.PI * (i + 0.5)) / n, w = [0, 1, 2].map((k: number) => Math.cos(t) * u[k] + Math.sin(t) * v[k]) as V3
        poly(part, [at(ro, i), at(ro, i + 1), o(at(ro, i + 1)), o(at(ro, i))], w)
      }
    }
    for (const a of detail ? [90, 35, 145] : [90]) { const f = a === 90 ? 26 : 34, r = a === 90 ? 1.02 : 0.9; spot(rad(a), rad(f), r, 0.32, 0, R); if (detail) spot(rad(a), rad(f), r, 0.32, r + 0.16, S, r) }
    if (detail) for (const [p, q] of [[[82, 1], [50, 50]], [[98, 1], [130, 50]], [[57, 1], [72, 58]], [[123, 1], [108, 58]], [[20, 60], [90, 58]], [[160, 60], [90, 58]]]) {
      for (let i = 0; i < 3; i++) { const L = (t: number) => sph(rad(p[0] + (q[0] - p[0]) * t), rad(p[1] + (q[1] - p[1]) * t), NR - 0.05); limb(S, L(i / 3), L((i + 1) / 3), 0.08, 0.08, 4) }
    }
    if (detail) {
      run(S, arc, [[0, 16.9], [0.12, 16.9], [0.12, 17.7], [0.3, 18.1], [0.3, 18.45], [0, 18.45]], { ends: false })
      archBand(S, F, c, 2 * NR, sprN, 0.5, 0.18, { n: 11 }); fbox(S, F, c - 0.35, c + 0.35, sprN + NR - 0.25, TER - 0.85, 0, 0.35, 'k')
      run(W, arc, [[0, 15.9], [0.06, 15.9], [0.06, 16.6], [0, 16.6]], { ends: false })
    }
    // the balcony door with its segmental pediment, two red roundels and panels beside it
    const Fb = face([-1.4, YP + NR - 0.42], [1.4, YP + NR - 0.42])
    fbox(S, Fb, 0.35, 2.45, BAND[1], 14.6, -0.4, 0, 'kb'); fbox(R, Fb, 0.75, 2.05, BAND[1], 14.1, 0, 0.07, 'kb')
    if (detail) {
      extrude(S, Fb, [[0.1, 14.6], [2.7, 14.6], [2.7, 14.85], [2.15, 15.4], [1.4, 15.62], [0.65, 15.4], [0.1, 14.85]], -0.4, 0.25)
      lump(S, 1.4 - 1.4, YP + NR - 0.75, 15.95, 0.4, 0.2, 0.55)
      for (const a of [38, 142]) { const v = face([NR * Math.cos(rad(a + 14)), YP + NR * Math.sin(rad(a + 14))], [NR * Math.cos(rad(a - 14)), YP + NR * Math.sin(rad(a - 14))]); extrude(R, v, discShape(v.L / 2, 15.0, 0.42, 10), -0.2, 0.08, { back: false }); extrude(W, v, rectShape(v.L / 2, 1.0, 11.3, 14.2), -0.2, 0.08, { back: false }) }
    }
    // giant column groups, their entablature blocks and the bronze pairs on them
    for (const g of [-1, 1]) {
      for (const x of cols) { box(S, g * x - 0.5, g * x + 0.5, -45.1, YP, BAND[1], BAND[1] + 1.1, 'b'); column(S, g * x, -44.65, 0.36, BAND[1] + 1.1, CAP) }
      box(S, g > 0 ? HW : -6.0, g > 0 ? 6.0 : -HW, -44.1, -43.1, BAND[1], BAND[1] + 1.1, 'b'); column(S, g * 5.5, -43.6, 0.36, BAND[1] + 1.1, CAP)
      if (detail) { rustic(W, F, c + g * 4.0 - 0.32, c + g * 4.0 + 0.32, BAND[1] + 1.2, CAP - 0.1, { d: 0.18 }) }
      const l: XY[] = g > 0 ? [[2.9, YP], [2.9, -45.1], [5.95, -45.1], [5.95, -42.9], [HW - 0.1, -42.9]] : [[-HW + 0.1, -42.9], [-5.95, -42.9], [-5.95, -45.1], [-2.9, -45.1], [-2.9, YP]]
      prism(S, l, CAP, COR[0], { bottom: true, top: null })
      run(S, l, [[0, COR[0]], [0.4, COR[1] - 0.22], [0.4, COR[1] + 0.08], [0, COR[1] + 0.08]]); cap(P, l, COR[1] + 0.08)
      for (const [x, y, d] of [[3.95, -44.5, -90], [5.35, -43.9, g > 0 ? -50 : -130]]) { box(S, g * x - 0.42, g * x + 0.42, y - 0.42, y + 0.42, COR[1] + 0.08, COR[1] + 0.75, 'b'); statue(B, g * x, y, COR[1] + 0.75, 2.3, rad(d), { side: g > 0 ? 1 : -1 }) }
      if (detail) rustic(W, F, c + g * 4.25 - 0.65, c + g * 4.25 + 0.65, COR[1] + 0.2, TER - 1.0, { d: 0.12 })
    }
    // attic cornice and terrace
    const al: XY[] = [[-HW, YB], [-HW, YP], [HW, YP], [HW, YB]]
    run(S, al, detail ? [[0, TER - 0.8], [0.15, TER - 0.75], [0.8, TER - 0.25], [0.8, TER], [-0.3, TER + 0.02]] : [[0, TER - 0.8], [0.8, TER - 0.25], [0.8, TER], [-0.3, TER + 0.02]], { closed: true, top: P })
    brackets(S, [...al, al[0]], TER - 0.72, TER - 0.35, 0, 0.6, 1.4, 0.5)
    cap(P, offsetLine(al, -0.3, true), TER + 0.02)
    balustrade(S, offsetLine(al, 0.1, true), TER, 1.05, { closed: true, post: 5, postW: 0.6, pitch: 1.15 })
    for (const g of [-1, 1]) for (const y of [YP + 0.15, YB - 0.1]) if (y < -42 || detail) { box(S, g * 4.65 - 0.5, g * 4.65 + 0.5, y - 0.5, y + 0.5, TER, TER + 1.35, 'b'); finial(S, g * 4.65, y, TER + 1.35, 2.3, 'obelisk') }
    quadriga(0, -41.4, TER)
  }

  /** Dionysus and Ariadne in the chariot drawn by four panthers, on its round pedestal, facing the square. */
  function quadriga(x: number, y: number, z: number) {
    const b = z + 3.1
    lathe(W, x, y, detail ? [[2.5, z], [2.5, z + 0.35], [2.2, z + 0.6], [2.15, z + 2.4], [2.45, z + 2.75], [2.45, b]] : [[2.4, z], [2.15, z + 0.5], [2.15, z + 2.4], [2.45, b]], detail ? 16 : 7)
    // the group is drawn at life size and a half, then enlarged about its base to the height the DOM shows
    const sc = (p: V3): V3 => [x + (p[0] - x) * 1.1, y + (p[1] - y) * 1.1, b + (p[2] - b) * 1.1]
    const Q = { tri: (a: V3, c: V3, d: V3, u?: undefined, v?: undefined, w?: undefined, n?: [V3, V3, V3]) => B.tri(sc(a), sc(c), sc(d), u, v, w, n) } as unknown as Part
    // panthers abreast, rearing outward from the middle
    for (const [px, tn, up] of [[-1.55, -0.28, 0.12], [-0.55, -0.08, 0.32], [0.55, 0.08, 0.3], [1.55, 0.28, 0.1]]) {
      const at = (f: number, r: number, u: number): V3 => { const c = Math.cos(tn), s = Math.sin(tn); return [x + px + f * s + r * c, y - 0.35 - f * c + r * s, b + u] }
      limb(Q, at(-0.35, 0, 0.95), at(1.15, 0, 1.25 + up), 0.36, 0.42); limb(Q, at(1.1, 0, 1.3 + up), at(1.6, 0, 1.95 + up), 0.34, 0.24)
      lump(Q, ...at(1.85, 0, 2.1 + up), 0.24, 0.42, 0.26, tn)
      if (detail) {
        lump(Q, ...at(2.18, 0, 1.98 + up), 0.13, 0.17, 0.12, tn); for (const q of [-0.16, 0.16]) limb(Q, at(1.75, q, 2.25 + up), at(1.7, q * 1.2, 2.48 + up), 0.08, 0.03, 4)
        limb(Q, at(-0.4, 0, 1.0), at(-0.85, 0.15, 0.45), 0.09, 0.06, 4)
      }
      for (const q of [-0.22, 0.22]) {
        if (detail) limb(Q, at(-0.2, q, 0.95), at(-0.35, q, 0), 0.2, 0.11, 4); else if (q > 0) limb(Q, at(-0.2, 0, 0.95), at(-0.35, 0, 0), 0.32, 0.18, 3)
        const lift = q * px > 0 // the outer foreleg paws the air
        if (lift) { limb(Q, at(1.1, q, 1.2 + up), at(1.7, q, 0.85 + up), 0.17, 0.12, 4); if (detail) limb(Q, at(1.7, q, 0.85 + up), at(1.75, q, 0.35 + up), 0.12, 0.09, 4) } else limb(Q, at(1.1, q, 1.2 + up), at(1.2, q, 0), 0.18, 0.1, detail ? 4 : 3)
      }
    }
    // chariot, wheels, the two figures
    lathe(Q, x, y + 0.75, [[0.75, b + 0.5], [0.95, b + 0.7], [1.05, b + 1.9]], detail ? 10 : 6, { bottom: true, sy: 0.8 })
    if (detail) limb(Q, [x, y + 0.4, b + 0.6], [x, y - 1.3, b + 1.0], 0.12, 0.09, 4)
    for (const g of [-1, 1]) {
      const r = 0.95, w = face([x + g * 1.25, y + 1.0 - g * 2], [x + g * 1.25, y + 1.0 + g * 2])
      if (!detail) { extrude(Q, w, discShape(2, b + r, r, 6), -0.14, 0.02); continue }
      const n = 8, ring = (rr: number) => discShape(2, b + r, rr, n), O = ring(r), I = ring(r - 0.2)
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; extrude(Q, w, [O[i], O[j], I[j], I[i]], -0.12, 0.04) }
      for (let i = 0; i < 4; i++) { const a = (Math.PI * i) / 4; const cs = Math.cos(a) * (r - 0.15), sn = Math.sin(a) * (r - 0.15); limb(Q, w.P(2 - cs, b + r - sn, -0.04), w.P(2 + cs, b + r + sn, -0.04), 0.06, 0.06, 4) }
      limb(Q, [x, y + 1.0, b + r], w.P(2, b + r, 0.12), 0.14, 0.14)
    }
    box(Q, x - 0.8, x + 0.8, y + 0.2, y + 1.35, b, b + 0.55, 'b')
    statue(Q, x - 0.42, y + 0.6, b + 1.45, 3.0, -Math.PI / 2, { pose: 'raise', side: -1 })
    statue(Q, x + 0.5, y + 0.85, b + 1.45, 2.8, -Math.PI / 2 + 0.3, { pose: 'raise', side: 1 })
    if (detail) { // the thyrsus and Ariadne's blown veil
      limb(Q, [x - 1.1, y + 0.4, b + 2.6], [x - 1.2, y + 0.2, b + 5.6], 0.06, 0.05, 4); lump(Q, x - 1.21, y + 0.2, b + 5.75, 0.16, 0.16, 0.24)
      for (const [p, q] of [[[1.1, 0.8, 4.4], [1.55, 1.05, 4.9]], [[1.55, 1.05, 4.9], [2.0, 1.2, 4.55]], [[2.0, 1.2, 4.55], [2.2, 1.3, 3.8]]]) limb(Q, [x + p[0], y + p[1], b + p[2]], [x + q[0], y + q[1], b + q[2]], 0.16, 0.12)
    }
  }
  return { S, W, P, GL, R, B }
}
/** A face centred on c, facing dir (unit, in plan), `half` wide each way. */
export function faceAt(c: XY, dir: XY, half: number) {
  const t: XY = [-dir[1], dir[0]]
  return face([c[0] - t[0] * half, c[1] - t[1] * half], [c[0] + t[0] * half, c[1] + t[1] * half])
}

export const BATCH = {
  sandstone: finish('sandstone', DRESDEN.sandstone), weathered: finish('sandstone-weathered', DRESDEN.weathered), patina: finish('copper-patina', DRESDEN.patina),
}
/** The night photo's floodlighting: full on the front, exedra and drum, dim on the drum's flanks and the stage gable, none on roofs, loggias, porch sides, rear wings or rear. */
const flood = (k: number) => (p: V3, n: V3) => {
  if (n[2] > 0.5) return 0
  if (p[1] > YL - 1.2) return p[1] < SY0 + 1 && p[2] > DR.top && n[1] < -0.3 ? 0.3 * k : 0
  if (Math.abs(p[0]) > XF - 0.1 && p[1] > -26.25) return 0
  return p[2] > DR.foot && Math.abs(p[0]) > 18 && p[1] > -24 && Math.abs(n[0]) > 0.7 ? 0.4 * k : k
}
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = buildSemperoper(detail)
    writeModel(`models/dresden-semperoper${detail ? '.detail' : ''}.glb`, 'dresden-semperoper', [
      { part: m.S, material: { ...BATCH.sandstone, floodlight: flood(1) } },
      { part: m.W, material: { ...BATCH.weathered, floodlight: flood(0.9) } },
      { part: m.P, material: BATCH.patina },
      { part: m.GL, material: PALETTE.window },
      { part: m.R, material: finish('copper-brown', 0x7a706e) },
      { part: m.B, material: finish('bronze', 0x59605a) },
    ])
  }
}
