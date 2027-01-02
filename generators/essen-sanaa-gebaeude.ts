/**
 * SANAA-Gebäude, Essen (Zollverein School of Management and Design, 2006;
 * Kazuyo Sejima and Ryue Nishizawa / SANAA): a near-cube of bare concrete
 * with square windows of four sizes scattered over all four faces and three
 * large openings in its flat roof.
 *
 * Frame: x = along bearing 126, y = along bearing 36, z up, origin at the
 * centroid of OSM way/35573631 on the ground. Bearing 36 (OSM edges 35.98-36.02).
 * Faces, named by where they look: NE (36), SE (126, main door), SW (216), NW (306).
 *
 * Sources
 * - OSM way/35573631 (outline 34.82 x 34.82 m, no height), footway 249645180
 *   (ends at the SE door, which fixes the faces), ODbL.
 * - Geobasis NRW, dl-de/zero-2-0, https://www.opengeodata.nrw.de/produkte/geobasis/
 *   DOM (1 m surface), DGM, DOP orthophoto, LoD2 (35.0 m sides, 34.2 m high).
 * - Published: 35 x 35 x 34 m, https://www.metalocus.es/en/news/zollverein-school-management-and-design-sanaa
 *   and https://de.wikipedia.org/wiki/SANAA-Geb%C3%A4ude (132 windows in four sizes, top
 *   storey with three roof openings, glazed courtyards in the storey under it).
 * - Photos (Wikimedia Commons):
 *   "SANAA-Gebäude-Morgenlicht-2026-01-2", Tuxyso, CC BY-SA 4.0 (2026, NE face, frontal)
 *     https://commons.wikimedia.org/wiki/File:SANAA-Geb%C3%A4ude-Morgenlicht-2026-01-2.jpg
 *   "SANAA-Gebäude-Morgenlicht-2026-02", Tuxyso, CC BY-SA 4.0 (2026, the same face)
 *     https://commons.wikimedia.org/wiki/File:SANAA-Geb%C3%A4ude-Morgenlicht-2026-02.jpg
 *   "SANAA-Gebäude-Morgenlicht-2026-01", Tuxyso, CC BY-SA 4.0 (2026, east corner)
 *     https://commons.wikimedia.org/wiki/File:SANAA-Geb%C3%A4ude-Morgenlicht-2026-01.jpg
 *   "Zeche Zollverein SANAA", Till Niermann, CC BY 3.0 (2010, south corner: SE and SW faces)
 *     https://commons.wikimedia.org/wiki/File:Zeche_Zollverein_SANAA.jpg
 *   "Zeche Zollverein - Sanaa-Gebäude", Guido Radig, CC BY 3.0 (2011, NW face, frontal; HDR, not used for colour)
 *     https://commons.wikimedia.org/wiki/File:Zeche_Zollverein_-_Sanaa-Geb%C3%A4ude.jpg
 *   "Sanaa Cube - panoramio", Willi Heidelbach, CC BY-SA 3.0 (west corner: NW and SW faces)
 *     https://commons.wikimedia.org/wiki/File:Sanaa_Cube_-_panoramio.jpg
 *   "SANAA-essen-025", Myriam Thyes, CC BY-SA 3.0 (2014, NW face in its setting)
 *     https://commons.wikimedia.org/wiki/File:SANAA-essen-025.jpg
 *   "Sanaa-essen-Zollverein-School-of-Management-and-Design-220409-03", Hpschaefer http://www.reserv-art.de,
 *     CC BY-SA 3.0 (2009, east corner close up: reveals, frames)
 *     https://commons.wikimedia.org/wiki/File:Sanaa-essen-Zollverein-School-of-Management-and-Design-220409-03.jpg
 *   "Betong huset Essen - panoramio (1)", lespilles, CC BY 3.0 (interior at night)
 *     https://commons.wikimedia.org/wiki/File:Betong_huset_Essen_-_panoramio_(1).jpg
 *
 * Measured
 * - Every opening on every face. Each photo was rectified by homography to the
 *   35 x 34 m face and the squares fitted to its edges: NE (41 openings), NW (40)
 *   and SE (35) to about 0.1 m; SW (23) from two oblique photos, about 0.3 m
 *   sideways. None is invented. 139 in all, 10 of them down to the ground; the
 *   published 132 seems to leave out doors.
 * - Sides of the four square sizes: 2.8, 2.3, 1.8 and 1.3 m.
 * - Roof 34.0 m, terrace floors 26.2 m, courtyard floors 22.1 m above the ground
 *   (DOM less DGM, both flat to 0.1 m); the plan of the roof openings and
 *   courtyards from the orthophoto, 0.1 m; the rim round each opening lies
 *   0.15 m lower than the roof (DOM).
 * Estimated
 * - Glass 0.28 m behind the wall face (walls published as 25 to 30 cm).
 * - The walls of the roof openings: no photo, drawn as plain concrete. The
 *   courtyards' glass walls are published, not seen. The south courtyard of
 *   the west opening may run on under the roof; it is cut at the opening's edge.
 * - Night: no night photo of the outside was found. Windows glow; the top
 *   row (sill over 26 m) belongs to the open roof terrace, several of its
 *   openings show sky through them, so it is `glass` and stays dark.
 *
 * Datum: all measured heights are above the real ground, G = 0.3 m above
 * y = 0 (the map's lowest terrain). The site is flat to 0.1 m.
 * Edges are left sharp: the razor-edged cube is the building's identity.
 * Not drawn: joints and tie holes of the formwork (hairlines), curtains (differ
 * from photo to photo), vinyl lettering in three windows, dark patches on
 * the roof level with it (use unknown), the free-standing stele by the SE door.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
const G = 0.3 // real ground
const H = 17.5 // half side
const TOP = 34.0, TERRACE = 26.2, COURT = 22.1, RIM = 33.85
const SET = 0.28 // glass behind the wall face

// ===== Openings: [left edge, sill, size, head if not square], metres on the
// face seen from outside, from its left corner and the real ground ============
const SIZE = { L: 2.8, M: 2.3, S: 1.8, X: 1.3 }
type Win = [number, number, keyof typeof SIZE, number?]
const NE: Win[] = [
  [27.95, 30.8, 'M'], [1.2, 29.15, 'L'], [7.6, 27.1, 'S'], [24.3, 27.1, 'S'], [31, 27, 'L'],
  [14.05, 22.8, 'S'], [19.15, 22.8, 'S'], [29.45, 22.75, 'S'], [3.5, 22.55, 'M'], [24.05, 22.55, 'M'],
  [24.3, 18.9, 'S'], [9.05, 17.35, 'L'], [14.55, 17.35, 'X'], [1.15, 17.3, 'L'], [31.55, 17.3, 'L'],
  [27.95, 16.35, 'L'], [5.45, 16.3, 'L'], [13.35, 13.55, 'X'], [5.7, 13.05, 'S'], [28.45, 12.55, 'M'],
  [8.3, 12.4, 'L'], [26.35, 11.4, 'X'], [0.6, 11.3, 'L'], [31.55, 11.3, 'L'], [15.9, 10.8, 'S'],
  [11.85, 10.3, 'M'], [4.2, 9.2, 'L'], [8.3, 9.2, 'M'], [32.05, 8.55, 'S'], [15.45, 7.7, 'M'],
  [0.65, 6.65, 'L'], [9.1, 6.65, 'S'], [18.45, 6.05, 'S'], [4.75, 5.6, 'L'], [11.85, 5.6, 'L'],
  [0.65, 1.3, 'L'], [8.4, 1.3, 'L'], [13.45, 1.3, 'S'], [4.2, 0, 'L', 2.95], [17.55, 0, 'M', 2.4],
  [28.85, 0, 'L', 2.95],
]
const SE: Win[] = [
  [18.15, 30.75, 'M'], [14.6, 29.1, 'L'], [22.75, 29.1, 'S'], [4.3, 27, 'L'], [19.7, 27, 'M'],
  [30.6, 26.95, 'M'], [3.35, 22.5, 'M'], [13.75, 22.5, 'M'], [24.1, 22.4, 'M'], [29.25, 22.4, 'M'],
  [24.5, 18.65, 'S'], [3.25, 17.3, 'L'], [31.15, 17.2, 'L'], [18.45, 16.25, 'L'], [27.6, 16.15, 'L'],
  [25, 12.9, 'S'], [31.65, 12.2, 'L'], [8.35, 11.95, 'L'], [20.1, 11.1, 'M'], [28.1, 11.1, 'L'],
  [24, 9.5, 'M'], [32.15, 8.9, 'M'], [20.9, 7.45, 'M'], [27.5, 7.4, 'L'], [17.4, 5.8, 'S'], [24, 5.8, 'L'],
  [3.2, 5.45, 'L'], [31, 5.3, 'L'], [3.65, 1.1, 'S'], [8.3, 1.05, 'L'], [19.4, 1, 'S'], [23.9, 0.95, 'L'],
  [31.6, 0.9, 'L'], [13.45, 0, 'L', 2.75], [28.05, 0, 'L', 2.75],
]
const SW: Win[] = [
  [3.75, 27.65, 'M'], [1.25, 27.05, 'S'], [14.1, 22.75, 'S'], [3.6, 22.5, 'M'], [8.7, 22.5, 'M'],
  [8.5, 17.3, 'L'], [23.9, 17.3, 'L'], [2, 16.35, 'L'], [4.85, 12.4, 'L'], [12.1, 11.3, 'S'],
  [1.25, 11.25, 'L'], [8.45, 10.2, 'M'], [4.85, 9.1, 'M'], [0.75, 6.5, 'L'], [8.5, 6.5, 'L'],
  [29.5, 6.35, 'S'], [12.1, 6, 'M'], [4.85, 5.5, 'L'], [0.85, 1.05, 'L'], [9.4, 1.05, 'L'], [24.2, 1, 'M'],
  [4.5, 0, 'L', 2.75], [14.1, 0, 'M', 2.2],
]
const NW: Win[] = [
  [28, 29.2, 'S'], [4.75, 29.05, 'S'], [8.35, 27.05, 'X'], [31, 27.05, 'L'], [1.15, 26.95, 'L'],
  [13.95, 22.8, 'S'], [19.15, 22.8, 'S'], [29.2, 22.55, 'M'], [3.45, 22.5, 'M'], [8.3, 18.8, 'S'],
  [25.95, 17.3, 'X'], [28.05, 17.3, 'L'], [12.55, 17.25, 'X'], [0.5, 17.2, 'L'], [19.7, 16.3, 'L'],
  [31.6, 16.3, 'L'], [4.15, 16.2, 'L'], [7.8, 13.5, 'X'], [24.4, 13, 'S'], [31.05, 12.9, 'M'],
  [0.5, 12.3, 'L'], [27.5, 11.3, 'L'], [21.85, 11.25, 'X'], [4.6, 11.2, 'M'], [24.4, 9.6, 'M'],
  [31.6, 9.15, 'L'], [1, 8.75, 'L'], [4.6, 7.55, 'S'], [20.8, 6.5, 'M'], [27.5, 6.5, 'L'], [14.2, 5.9, 'X'],
  [23.9, 5.5, 'L'], [31.05, 5.5, 'L'], [1.05, 5.45, 'M'], [31.6, 1.1, 'L'], [19.7, 1.05, 'L'],
  [23.9, 1.05, 'L'], [8.5, 0, 'M', 2.1], [13.5, 0, 'L', 2.8], [28, 0, 'L', 2.85],
]
/** Double doors (their left edge): a middle post and light leaf frames. */
const DOORS: Record<string, number[]> = { NE: [17.55], SE: [13.45], SW: [14.1], NW: [8.5, 13.5] }

type Face = { id: string; wins: Win[]; P: (u: number, z: number, d?: number) => V3 }
const FACES: Face[] = [
  { id: 'NE', wins: NE, P: (u, z, d = 0) => [H - u, H + d, z] },
  { id: 'SE', wins: SE, P: (u, z, d = 0) => [H + d, u - H, z] },
  { id: 'SW', wins: SW, P: (u, z, d = 0) => [u - H, -H - d, z] },
  { id: 'NW', wins: NW, P: (u, z, d = 0) => [-H - d, H - u, z] },
]

// ===== Roof plan: x from the NW face, y from the NE face (orthophoto) =======
type Box = [number, number, number, number] // x0, x1, y0, y1
/** Roof openings, each with its courtyards; `free` sides of a courtyard have a kerb. */
const VOIDS: { at: Box; courts: { at: Box; free: string }[] }[] = [
  { at: [12.5, 27.8, 2.2, 12.5], courts: [{ at: [22.8, 27.8, 2.2, 7.3], free: 'wb' }] },
  { at: [2.2, 15.4, 15.0, 27.7], courts: [{ at: [2.2, 7.2, 22.7, 27.7], free: 'et' }, { at: [12.4, 15.4, 22.7, 27.7], free: 'wt' }] },
  { at: [22.7, 32.9, 24.8, 32.8], courts: [{ at: [22.7, 27.7, 28.0, 32.8], free: 'et' }] },
]
/** Grey covers let into the roof. */
const COVERS: Box[] = [[2.6, 4.15, 7.9, 11.8], [25.75, 27.25, 18.2, 22.1], [18.55, 19.75, 29.2, 32.1]]

// ===== Triangulation (from batch/schwerin's schwerin-rathaus.ts) ============
const area = (r: XY[]) => r.reduce((a, p, i) => a + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0)
const orient = (r: XY[], ccw: boolean) => (area(r) > 0 === ccw ? r : [...r].reverse())
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < -1e-12 && d3 * d4 < -1e-12
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h) => orient(h, false)).sort((a, b) => Math.max(...b.map((p) => p[0])) - Math.max(...a.map((p) => p[0])))
  hs.forEach((h, hi) => {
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
      {
        // the bridge must leave b into the polygon's interior wedge (matters where b is a bridge's duplicate)
        const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
        const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
        if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      }
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      // drop a degenerate (collinear) vertex, or give up loudly
      const k = idx.findIndex((_, k2) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error(`triangulate: stuck with ${JSON.stringify(idx.map((i) => ring[i].map((v) => +v.toFixed(3))))}`)
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i) => ring[i]))
  return tris
}

const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]

function build(detail: boolean) {
  const wall = new Part(), window = new Part(), glass = new Part(), roof = new Part(), frame = new Part()

  // ----- the four faces -----
  for (const { id, wins, P } of FACES) {
    const holes = wins.map(([u, z, s, head]) => rect(u, u + SIZE[s], z + G, (head ?? z + SIZE[s]) + G))
    for (const t of triangulate(rect(0, 2 * H, 0, TOP + G), holes)) wall.tri(P(...t[0]), P(...t[1]), P(...t[2]))
    /** A bar in front of the glass, its back on the glass. */
    const bar = (u0: number, u1: number, z0: number, z1: number, d: number) => {
      const c = rect(u0, u1, z0, z1)
      frame.quad(P(...c[0], d), P(...c[1], d), P(...c[2], d), P(...c[3], d))
      for (let i = 0; i < 4; i++) {
        const a = c[i], b = c[(i + 1) % 4]
        frame.quad(P(...a, -SET), P(...b, -SET), P(...b, d), P(...a, d))
      }
    }
    wins.forEach(([u, z], k) => {
      const c = holes[k], [u0, z0] = c[0], [u1, z1] = c[2]
      for (let i = 0; i < 4; i++) {
        const a = c[i], b = c[(i + 1) % 4]
        wall.quad(P(...a), P(...b), P(...b, -SET), P(...a, -SET)) // reveal, facing into the opening
      }
      const pane = z > TERRACE ? glass : window
      pane.quad(P(...c[0], -SET), P(...c[1], -SET), P(...c[2], -SET), P(...c[3], -SET))
      const door = z === 0 && DOORS[id].includes(u)
      if (detail) {
        // a ring of frame round the pane
        const w = door ? 0.1 : 0.07, d = -SET + 0.07, q = rect(u0 + w, u1 - w, z0 + w, z1 - w)
        for (let i = 0; i < 4; i++) {
          const j = (i + 1) % 4
          frame.quad(P(...c[i], d), P(...c[j], d), P(...q[j], d), P(...q[i], d))
          frame.quad(P(...q[i], d), P(...q[j], d), P(...q[j], -SET), P(...q[i], -SET))
        }
      }
      if (door) {
        const m = (u0 + u1) / 2, w = detail ? 0.09 : 0.11, e = detail ? 0.1 : 0
        bar(m - w, m + w, z0 + e, z1 - e, -SET + 0.07)
        if (detail) for (const s of [-1, 1]) bar(m + s * 0.24 - 0.03, m + s * 0.24 + 0.03, z0 + 0.8, z0 + 1.6, -SET + 0.12) // pulls
      }
    })
  }

  // ----- the roof and its openings -----
  const X = (x: number) => x - H, Y = (y: number) => H - y
  const ring = ([x0, x1, y0, y1]: Box): XY[] => rect(X(x0), X(x1), Y(y1), Y(y0)) // counter-clockwise from above
  const flat = (part: Part, outer: XY[], holes: XY[][], z: number) => {
    for (const t of triangulate(outer, holes)) part.tri([...t[0], z + G], [...t[1], z + G], [...t[2], z + G])
  }
  /** Walls that look into a shaft; `skip` leaves out sides (0 = south edge, 1 = east, 2 = north, 3 = west). */
  const shaft = (part: Part, b: Box, z0: number, z1: number) => {
    const r = ring(b)
    for (let i = 0; i < 4; i++) {
      const p = r[i], q = r[(i + 1) % 4]
      part.quad([...q, z0 + G], [...p, z0 + G], [...p, z1 + G], [...q, z1 + G])
    }
  }
  const grow = ([x0, x1, y0, y1]: Box, d: number): Box => [x0 - d, x1 + d, y0 - d, y1 + d]
  flat(wall, rect(-H, H, -H, H), VOIDS.map((v) => ring(detail ? grow(v.at, 0.7) : v.at)), TOP)
  for (const { at, courts } of VOIDS) {
    if (detail) {
      shaft(wall, grow(at, 0.7), RIM, TOP)
      flat(wall, ring(grow(at, 0.7)), [ring(at)], RIM)
    }
    // The floor is the opening less its courtyards, which all sit in its corners.
    const [x0, x1, y0, y1] = at
    const top = courts[0].free.includes('b') // the courtyard is at the NE side
    const out: XY[] = []
    const add = (x: number, y: number) => out.push([X(x), Y(y)])
    if (top) {
      const [cx0, , , cy1] = courts[0].at
      add(x0, y0); add(cx0, y0); add(cx0, cy1); add(x1, cy1); add(x1, y1); add(x0, y1)
    } else {
      const west = courts.find((c) => c.free.includes('e'))!.at, east = courts.find((c) => c.free.includes('w'))?.at
      add(x0, y0); add(x1, y0)
      if (east) { add(x1, east[2]); add(east[0], east[2]); add(east[0], y1) } else add(x1, y1)
      add(west[1], y1); add(west[1], west[2]); add(x0, west[2])
    }
    flat(roof, out, [], TERRACE)
    // The opening's walls, with the corners of the courtyards on them.
    const o = orient(out, true)
    const cuts = new Set(o.map((p) => p.join()))
    const r = ring(at)
    for (let i = 0; i < 4; i++) {
      const p = r[i], q = r[(i + 1) % 4]
      const on = [...cuts].map((s) => s.split(',').map(Number) as XY)
        .filter((c) => onSeg(c, p, q)).sort((a, b) => Math.hypot(a[0] - p[0], a[1] - p[1]) - Math.hypot(b[0] - p[0], b[1] - p[1]))
      const top2 = (detail ? RIM : TOP) + G, foot = [p, ...on, q]
      // a fan from the top edge, so no corner meets the middle of an edge
      for (let k = 0; k < foot.length - 1; k++) wall.tri([...foot[k + 1], TERRACE + G], [...foot[k], TERRACE + G], [...p, top2])
      wall.tri([...q, TERRACE + G], [...p, top2], [...q, top2])
    }
    for (const c of courts) {
      shaft(window, c.at, COURT, TERRACE)
      flat(roof, ring(c.at), [], COURT)
      {
        // an L of kerb along the two free sides, 0.3 wide and 0.35 high
        const [a, b, y2, y3] = c.at, w = 0.3, z = TERRACE + 0.35
        const e = c.free.includes('e'), t = c.free.includes('t')
        const xi = e ? b : a, xo = e ? b + w : a - w, xf = e ? a : b
        const yi = t ? y2 : y3, yo = t ? y2 - w : y3 + w, yf = t ? y3 : y2
        const L = orient([[xf, yi], [xi, yi], [xi, yf], [xo, yf], [xo, yo], [xf, yo]].map(([x, y]) => [X(x), Y(y)] as XY), true)
        flat(wall, L, [], z)
        L.forEach((p, i) => {
          const q = L[(i + 1) % L.length]
          wall.quad([...p, TERRACE + G], [...q, TERRACE + G], [...q, z + G], [...p, z + G])
        })
      }
    }
  }
  if (detail) for (const b of COVERS) {
    const r = ring(b), z = TOP + 0.1
    flat(roof, r, [], z)
    r.forEach((p, i) => {
      const q = r[(i + 1) % 4]
      roof.quad([...p, TOP + G], [...q, TOP + G], [...q, z + G], [...p, z + G])
    })
  }
  return { wall, window, glass, roof, frame }
}

const ID = 'essen-sanaa-gebaeude'
const CONCRETE = finish('concrete-pale', 0xe6ded3)
const FRAME = finish('frame-grey', 0xa9adad)
for (const detail of [false, true]) {
  const m = build(detail)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.wall, material: CONCRETE },
    { part: m.window, material: PALETTE.window },
    { part: m.glass, material: { ...PALETTE.glass, color: PALETTE.window.color } }, // same pane by day, dark at night
    { part: m.roof, material: PALETTE.roof },
    { part: m.frame, material: FRAME },
  ]
  const tris = parts.reduce((a, p) => a + p.part.triangles, 0), size = writeGlb(ID, parts).length
  closeUp(parts, detail ? roomFor(tris, 40000, size, 1_500_000) : roomFor(tris, 5000, size, 250_000))
  const glb = writeGlb(ID, parts), file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, tris, '->', parts.reduce((a, p) => a + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
}
