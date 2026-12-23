/**
 * Mecklenburgisches Staatstheater Schwerin, Alter Garten 2: the court
 * theatre of 1883-86 by Georg Daniel, a neo-Renaissance block in apricot
 * render with a pedimented giant portico on the Alter Garten, a curved
 * slate mansard with iron cresting over the front block, four domed corner
 * pavilions, a tall stage house with four slender domed towers, an east
 * carriage porch, and behind it the modern rehearsal hall that OSM draws
 * in the same outline. Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-staatstheater.ts
 * Writes models/schwerin-staatstheater.glb (Low) and
 * models/schwerin-staatstheater.detail.glb (High).
 *
 * This file also exports the small facade kit (`makeKit`, `writeModel`)
 * that generators/schwerin-staatliches-museum.ts builds with; its own build
 * runs only under `import.meta.main`.
 *
 * Frame: x east, y north, z up, metres, turned to bearing 1.6 (the OSM
 * edges of the theatre run at 0.5-2.3 deg; the rehearsal hall at 7 deg is
 * drawn turned in this frame). Origin = area centroid of OSM way/92331883,
 * 11.4172269 E, 53.6271551 N. The historic building is symmetric about
 * x = XA = -1.1; everything symmetric is authored in u = x - XA.
 *
 * What makes it the Staatstheater, and how each is drawn
 * 1. The south front on the Alter Garten: a projecting porch of three round
 *    arches (one more on each side) with a balcony and balustrade on top;
 *    above it six giant columns (a pair, two singles, a pair), the
 *    entablature and a broad pediment with a sculpture group on the apex
 *    and griffins on the corners. The arches are open: the porch has a
 *    ceiling and the three doors stand at its back.
 * 2. The front block either side: rusticated ground floor, arched windows
 *    with pediment hoods on the main floor, square attic panels with an
 *    oculus, pilaster strips at the bay edges, the main cornice and a
 *    balustrade with urn posts.
 * 3. The curved (bell) slate mansard over the front block, with oculus
 *    dormers, a flat top with a glass skylight and the ornate iron
 *    cresting round it.
 * 4. Four domed corner pavilions (front and rear corners of the wings) and
 *    the stage house behind the auditorium with its mansard, the flat
 *    dark box on top and four slender square towers with domes and finials,
 *    the highest points of the building.
 * 5. The auditorium roof between front block and stage house (a steep
 *    slate face with three oculus dormers each side, a low ridge), the
 *    lower side wings, the cross wing with the east carriage porch (three
 *    arches, a balustrade on top), the rear apse, the link and the plain
 *    modern rehearsal hall at the north end.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/92331883 (the outline,
 *   building=public, height=12, 1886, which also takes in the rehearsal hall
 *   to the north) and its building:part ways 209963956, 209963957,
 *   209970961-209971003, 209971227, 209971350, 251674940 (plan of the
 *   front block, porch, wings, pavilions, stage house, towers, apse, link
 *   and hall). OSM's heights (12-25 m) are far below the measured ones and
 *   were not used; OSM puts the giant columns about 4 m behind where the
 *   photos and the orthophoto show them (in front of the block face, on
 *   the balcony) and the stage towers about 2 m off the surface model's
 *   peaks; the measured positions were used.
 * - (c) GeoBasis-DE/M-V: DOM1 1 m surface model and DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs and .../dgm_wcs) for every
 *   height below; 20 cm orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop)
 *   for the mansard plateau and skylight, the pediment's projection and the
 *   roof colours.
 * - Map terrain: Mapterhorn via tools/terrain.ts (see Ground).
 * - Published: https://de.wikipedia.org/wiki/Mecklenburgisches_Staatstheater
 *   (built 1883-86 to designs by Georg Daniel after the fire of 1882).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Staatstheater Schwerin im Winter", KulturkompassMV, CC BY 4.0 (south, frontal; heights and bays)
 *     https://commons.wikimedia.org/wiki/File:Staatstheater_Schwerin_im_Winter.jpg
 *   "Großes Haus (Mecklenburgisches Staatstheater Schwerin)", Андрей Романенко, CC BY-SA 4.0 (south-east)
 *     https://commons.wikimedia.org/wiki/File:Gro%C3%9Fes_Haus_(Mecklenburgisches_Staatstheater_Schwerin).jpg
 *   "Mecklenburgisches Staatstheater in Schwerin (1)", "(2)", "(3)", Krzysztof Golik, CC BY-SA 4.0 (2023: south over the lake; south; porch close)
 *     https://commons.wikimedia.org/wiki/File:Mecklenburgisches_Staatstheater_in_Schwerin_(2).jpg
 *     https://commons.wikimedia.org/wiki/File:Mecklenburgisches_Staatstheater_in_Schwerin_(3).jpg
 *   "Staatstheater Schwerin-Mecklenburg Vorpommern-P1040826", Akyeras, CC BY-SA 4.0 (south-east, east side)
 *     https://commons.wikimedia.org/wiki/File:Staatstheater_Schwerin-Mecklenburg_Vorpommern-P1040826.jpg
 *   "Staatstheater Schwerin", FrankBothe, CC BY-SA 4.0 (south-west, west side, towers)
 *     https://commons.wikimedia.org/wiki/File:Staatstheater_Schwerin.jpg
 *   "Schwerin Mecklenburgisches Staatstheater Schwerin ...", Roger Veringmeier, CC BY-SA 4.0 (south, far)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Mecklenburgisches_Staatstheater_Schwerin_Mecklenburg_State_Theatre_Mecklenburg_Staatstheater.jpg
 *   "2012.02.26.121249 ...", "2012.02.26.121656 ...", "2012.02.26.121228 ...", Hermann Luyken, CC0 (west: towers, auditorium roof, pavilion domes)
 *     https://commons.wikimedia.org/wiki/File:2012.02.26.121656_Mecklenburgisches_Staatstheater_Schwerin.jpg
 *   "2012.02.26.122733 Dom Mecklenburgisches Staatstheater Schwerin", Hermann Luyken, CC0 (south-west)
 *   "DE Schwerin Castle Teatre view", Digr, CC BY 3.0 (2007, before the repaint)
 * - Look-only: the Ralf Roletschek photos in the Commons category (GFDL 1.2
 *   only), not relied on.
 *
 * Measured / published / estimated (model z; y = 0 is 0.3 m under the
 * lowest map ground under the plan, about 39.46 m; DOM heights above
 * 39.25 m less 0.2)
 * - Plan: OSM, symmetrised about XA (the two halves differ by up to 1 m);
 *   towers and columns from the DOM and photos as above.
 * - Heights from the DOM: block cornice 19.8 and
 *   balustrade 21.0, porch balcony 9.0 and its balustrade 10.1, pediment apex 25.1, mansard plateau 28.4 with the
 *   skylight and cresting to 30.0, auditorium terrace 21.4 / steep face to
 *   25.4 / ridge 26.5, side wings 17.3, cross wing 19.8 (+ balustrade),
 *   pavilion domes to 26.2 and finials to 28.1, stage house eaves 28.4 and
 *   plateau 32.1, its top box 35.2, tower domes to 36.8 and finials to
 *   38.4, rear strip 19.1, apse 14.8, link 14.1 (sides 10.8), hall 15.6
 *   with two strips at 18.9, east porch roof 8.1.
 * - Facade heights from the frontal photo (scaled by the porch's OSM width
 *   18.8 m and checked against the DOM): ground-floor windows 3.0-4.8 m
 *   above the street, main-floor arched windows 8.5-11.1, attic panels
 *   13.3-14.9, giant columns 7.9-17.9 (model 9.0-19.0), entablature to
 *   model 20.85. Column axes at u = +-2.1, +-6.65, +-7.75 and the pediment
 *   (18.4 m) scaled from the frontal and the far south photo (OSM's column
 *   spacing is about 1.5 m wider). One window axis on each side face of the
 *   front block, as the south-east photos show.
 * - Estimated: the column diameter (1.0 m), the arcade spans (2.9 m), the
 *   bays of the side faces, the stage house windows (seen only far off),
 *   the cross wing's east loggia (photo from the south-east only).
 * - Invented / plain: the rehearsal hall and the link (no evidence photo;
 *   drawn as plain boxes from OSM, DOM and the orthophoto; the link stands
 *   on a 4.5 m passage as OSM tags it), the west and north faces' bays
 *   (no photo; regular bays like the east side).
 * - Colours from the sunlit 2021-23 photos: apricot render 0xe2b695 with
 *   lighter trim, grey sandstone columns and sculpture, dark blue-grey
 *   slate. The building was white before the repaint (2007 photo).
 * - Ground: the map terrain is near flat here (1.0-1.4 m over y = 0 along
 *   the front, lowest at the east side). Doors, steps and arch springings
 *   are built from G = 1.1 (the front street on the map terrain); the
 *   plinth runs plain down to y = 0. Elevation 0.
 * - Night: windows glow; the porch doors are `entrance`. No floodlight in
 *   the evidence.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type XY = [number, number]

// ===== Geometry helpers (shared with schwerin-staatliches-museum) ===========
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
export const ringArea = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
export const orient = (r: XY[], ccw: boolean) => ((ringArea(r) > 0) === ccw ? r : [...r].reverse())
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < 0 && d3 * d4 < 0
}
/** Ear clipping, holes joined by bridge edges (outer counter-clockwise, holes clockwise). */
export function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const all = [ring, ...holes]
  for (const h0 of holes) {
    const h = orient(h0, false)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j]
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of all.concat([h])) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if (segX(a, b, c, e)) ok = false
      }
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  }
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 50000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if (p === a || p === b || p === c) continue
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx.map((i) => ring[i]))
  return tris
}
/** Each edge of a ring moved out by o (out = right of the direction of travel) and mitred. */
export function offset(ring: XY[], o: number): XY[] {
  const n = ring.length
  const offs = ring.map((a, i) => {
    const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    return [[a[0] + nn[0] * o, a[1] + nn[1] * o], [b[0] + nn[0] * o, b[1] + nn[1] * o]] as [XY, XY]
  })
  return offs.map((e, i) => {
    const f = offs[(i + n - 1) % n]
    const [p1, p2] = f, [p3, p4] = e
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    if (Math.abs(d) < 1e-9) return p3
    const tt = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
    return [p1[0] + tt * (p2[0] - p1[0]), p1[1] + tt * (p2[1] - p1[1])] as XY
  })
}
export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A convex polygon, wound to face `out`. */
export function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a, i) => {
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

/** A wall frame from a to b: s runs along it, d out of it (to the right of travel), h up. */
export function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  return { a, b, L, t, o, P, N }
}
export type Face = ReturnType<typeof face>
/** A face centred on c, facing dir (unit, in plan), `half` wide each way. */
export function faceAt(c: XY, dir: XY, half: number) {
  const t: XY = [-dir[1], dir[0]]
  return face([c[0] - t[0] * half, c[1] - t[1] * half], [c[0] + t[0] * half, c[1] + t[1] * half])
}
/** Balustrades on chosen edges of a counter-clockwise ring (outer side out). */
export function balRing(K: { balustrade: (part: Part, a: XY, b: XY, z: number, h: number, t?: number, post?: number) => void }, part: Part, ring: XY[], edges: number[], z: number, h: number, t = 0.32, post = 3.0) {
  const r = orient(ring, true)
  for (const i of edges) K.balustrade(part, r[i], r[(i + 1) % r.length], z, h, t, post)
}

/**
 * The facade kit. Everything takes the Part to draw into; `detail` says
 * whether this is the High LOD.
 */
export function makeKit(detail: boolean) {
  const ARC = detail ? 8 : 6

  /** A simple (possibly concave) polygon given in a face's (s, h) plane at depth d, facing out (+1) or in (-1). */
  function fpoly(part: Part, F: Face, pts0: XY[], d: number, side = 1) {
    const pts = pts0.filter((p, i) => { const q = pts0[(i + pts0.length - 1) % pts0.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 })
    for (const t of triangulate(pts)) poly(part, t.map(([s, h]) => F.P(s, h, d)), [F.N[0] * side, F.N[1] * side, 0])
  }
  /** A flat cap over any simple ring with holes, at height z. */
  function cap(part: Part, outer: XY[], holes: XY[][], z: number, up = true) {
    for (const t of triangulate(outer, holes)) poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
  }
  /** Walls along a ring (counter-clockwise) from z0 to z1, facing out. */
  function walls(part: Part, ring: XY[], z0: number, z1: number) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
    })
  }
  /** A closed prism over a ring. */
  function prism(part: Part, ring0: XY[], z0: number, z1: number, o: { top?: Part | null; bottom?: boolean } = {}) {
    const ring = orient(ring0, true)
    walls(part, ring, z0, z1)
    const tp = o.top === undefined ? part : o.top
    if (tp) cap(tp, ring, [], z1, true)
    if (o.bottom) cap(part, ring, [], z0, false)
  }
  /** A band round a ring from offset o0 to o1 (out of the wall), z0 to z1: front, top, underside. */
  function band(part: Part, ring0: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean } = {}) {
    const ring = orient(ring0, true)
    const A = offset(ring, o0), B = offset(ring, o1), n = ring.length
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = ring[i], b = ring[j]
      const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
      poly(part, [[B[i][0], B[i][1], z0], [B[j][0], B[j][1], z0], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], out)
      const tp = opts.top === undefined ? part : opts.top
      if (tp) poly(tp, [[A[i][0], A[i][1], z1], [A[j][0], A[j][1], z1], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], [0, 0, 1])
      if (opts.bottom !== false) poly(part, [[A[i][0], A[i][1], z0], [A[j][0], A[j][1], z0], [B[j][0], B[j][1], z0], [B[i][0], B[i][1], z0]], [0, 0, -1])
    }
  }
  /** A box in a face's frame: s0..s1 along, h0..h1 up, d0..d1 out. `skip` drops faces: f(ront) k(back) l r t b. */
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
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
    // south face frame: s = x, d = -y
    fbox(part, face([x0, y0], [x1, y0]), 0, x1 - x0, z0, z1, -(y1 - y0), 0, skip.replace(/[nsew]/g, (c) => ({ s: 'f', n: 'k', w: 'l', e: 'r' })[c] as string))
  }
  /** A box between two plan points a-b, w wide (centred on the line). */
  function obox(part: Part, a: XY, b: XY, w: number, z0: number, z1: number, skip = '') {
    const F = face(a, b)
    fbox(part, F, 0, F.L, z0, z1, -w / 2, w / 2, skip)
  }
  /** A surface of revolution: profile [r, z] from bottom to top; capped where the radius doesn't close. */
  function lathe(part: Part, cx: number, cy: number, prof: [number, number][], n: number, opts: { bottom?: boolean; ph?: number } = {}) {
    const ph = opts.ph ?? Math.PI / n
    const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(ph + (2 * Math.PI * i) / n), cy + r * Math.sin(ph + (2 * Math.PI * i) / n), z])
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
      const A = ring(r0, z0), B = ring(r1, z1)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        const mid: V3 = [(A[i][0] + A[j][0] + B[i][0] + B[j][0]) / 4 - cx, (A[i][1] + A[j][1] + B[i][1] + B[j][1]) / 4 - cy, 0]
        const dz = z1 - z0, dr = r1 - r0
        const out: V3 = [mid[0] * dz, mid[1] * dz, -dr * Math.hypot(mid[0], mid[1])]
        if (r0 < 1e-6) poly(part, [A[i], B[j], B[i]], out)
        else if (r1 < 1e-6) poly(part, [A[i], A[j], B[i]], out)
        else poly(part, [A[i], A[j], B[j], B[i]], out)
      }
    }
    const top = prof[prof.length - 1]
    if (top[0] > 1e-6) poly(part, ring(top[0], top[1]), [0, 0, 1])
    if (opts.bottom && prof[0][0] > 1e-6) poly(part, ring(prof[0][0], prof[0][1]), [0, 0, -1])
  }
  const cyl = (part: Part, cx: number, cy: number, r0: number, r1: number, z0: number, z1: number, n: number) => lathe(part, cx, cy, [[r0, z0], [r1, z1]], n)

  /** A window panel on a face (rect), proud by d. */
  const pane = (part: Part, F: Face, s: number, w: number, h0: number, h1: number, d = 0.06) =>
    poly(part, [F.P(s - w / 2, h0, d), F.P(s + w / 2, h0, d), F.P(s + w / 2, h1, d), F.P(s - w / 2, h1, d)], F.N)
  /** A round-headed panel: jambs to `spring`, a semicircle over them. */
  function archPane(part: Part, F: Face, s: number, w: number, h0: number, spring: number, d = 0.06, n = detail ? ARC : 4) {
    const pts: V3[] = [F.P(s - w / 2, h0, d), F.P(s + w / 2, h0, d)]
    for (let i = 0; i <= n; i++) pts.push(F.P(s + (w / 2) * Math.cos((Math.PI * i) / n), spring + (w / 2) * Math.sin((Math.PI * i) / n), d))
    poly(part, pts, F.N)
  }
  /** A round panel. */
  function disc(part: Part, F: Face, s: number, h: number, r: number, d = 0.06, n = ARC + 4) {
    poly(part, Array.from({ length: n }, (_, i) => F.P(s + r * Math.cos((2 * Math.PI * i) / n), h + r * Math.sin((2 * Math.PI * i) / n), d)), F.N)
  }
  /** A ring moulding round a round panel (detail), from radius r0 to r1, d proud; `reveal` adds its inner side. */
  function discRing(part: Part, F: Face, s: number, h: number, r0: number, r1: number, d: number, n = ARC + 4, reveal = false) {
    for (let i = 0; i < n; i++) {
      const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
      const p = (r: number, a: number, dd: number) => F.P(s + r * Math.cos(a), h + r * Math.sin(a), dd)
      poly(part, [p(r0, a0, d), p(r1, a0, d), p(r1, a1, d), p(r0, a1, d)], F.N)
      const m: V3 = [Math.cos((a0 + a1) / 2) * F.t[0], Math.cos((a0 + a1) / 2) * F.t[1], Math.sin((a0 + a1) / 2)]
      poly(part, [p(r1, a0, 0), p(r1, a1, 0), p(r1, a1, d), p(r1, a0, d)], m)
      if (reveal) poly(part, [p(r0, a0, 0), p(r0, a1, 0), p(r0, a1, d), p(r0, a0, d)], [-m[0], -m[1], -m[2]])
    }
  }
  /** An archivolt band round a round head (w the opening), R wide, d proud. */
  function archBand(part: Part, F: Face, s: number, w: number, spring: number, R: number, d: number, n = ARC) {
    const at = (r: number, i: number, dd: number) => F.P(s + r * Math.cos((Math.PI * i) / n), spring + r * Math.sin((Math.PI * i) / n), dd)
    for (let i = 0; i < n; i++) {
      poly(part, [at(w / 2, i, d), at(w / 2 + R, i, d), at(w / 2 + R, i + 1, d), at(w / 2, i + 1, d)], F.N)
      const m = (Math.PI * (i + 0.5)) / n
      poly(part, [at(w / 2 + R, i, 0), at(w / 2 + R, i + 1, 0), at(w / 2 + R, i + 1, d), at(w / 2 + R, i, d)], [Math.cos(m) * F.t[0], Math.cos(m) * F.t[1], Math.sin(m)])
      poly(part, [at(w / 2, i, 0), at(w / 2, i + 1, 0), at(w / 2, i + 1, d), at(w / 2, i, d)], [-Math.cos(m) * F.t[0], -Math.cos(m) * F.t[1], -Math.sin(m)])
    }
    // the band's feet
    for (const g of [-1, 1]) {
      const s0 = s + g * (w / 2), s1 = s + g * (w / 2 + R)
      poly(part, [F.P(Math.min(s0, s1), spring, 0), F.P(Math.max(s0, s1), spring, 0), F.P(Math.max(s0, s1), spring, d), F.P(Math.min(s0, s1), spring, d)], [0, 0, -1])
    }
  }
  /** A triangular pediment hood over a window: a ledge and a gable, d proud. */
  function hood(part: Part, F: Face, s: number, w: number, h0: number, rise: number, d: number) {
    fbox(part, F, s - w / 2, s + w / 2, h0, h0 + 0.18, 0, d, 'k')
    const z = h0 + 0.18, P = F.P
    poly(part, [P(s - w / 2, z, d), P(s + w / 2, z, d), P(s, z + rise, d)], F.N)
    poly(part, [P(s - w / 2, z, 0), P(s, z + rise, 0), P(s, z + rise, d), P(s - w / 2, z, d)], [-F.t[0] * rise, -F.t[1] * rise, w / 2])
    poly(part, [P(s + w / 2, z, 0), P(s + w / 2, z, d), P(s, z + rise, d), P(s, z + rise, 0)], [F.t[0] * rise, F.t[1] * rise, w / 2])
  }
  /**
   * A solid arch head over an opening: the block from the springing zs to z1,
   * W wide, with a semicircular soffit of span w cut from below; from depth
   * d0 to d1 (out of the face).
   */
  function archHead(part: Part, F: Face, s: number, w: number, W: number, zs: number, z1: number, d0: number, d1: number, n = ARC) {
    const r = w / 2
    const pts: XY[] = [[s - W / 2, zs], [s - r, zs]]
    for (let i = n - 1; i >= 1; i--) pts.push([s + r * Math.cos((Math.PI * i) / n), zs + r * Math.sin((Math.PI * i) / n)])
    pts.push([s + r, zs], [s + W / 2, zs], [s + W / 2, z1], [s - W / 2, z1])
    fpoly(part, F, pts, d1, 1)
    fpoly(part, F, pts, d0, -1)
    // the soffit, facing down and into the opening
    for (let i = 0; i < n; i++) {
      const a0 = (Math.PI * i) / n, a1 = (Math.PI * (i + 1)) / n, am = (a0 + a1) / 2
      const p = (a: number, d: number) => F.P(s + r * Math.cos(a), zs + r * Math.sin(a), d)
      poly(part, [p(a0, d0), p(a1, d0), p(a1, d1), p(a0, d1)], [-Math.cos(am) * F.t[0], -Math.cos(am) * F.t[1], -Math.sin(am)])
    }
    // ends and top, the two shoulders' undersides
    poly(part, [F.P(s - W / 2, z1, d0), F.P(s + W / 2, z1, d0), F.P(s + W / 2, z1, d1), F.P(s - W / 2, z1, d1)], [0, 0, 1])
    if (W > w + 0.01) {
      poly(part, [F.P(s - W / 2, zs, d0), F.P(s - W / 2, zs, d1), F.P(s - W / 2, z1, d1), F.P(s - W / 2, z1, d0)], [-F.t[0], -F.t[1], 0])
      poly(part, [F.P(s + W / 2, zs, d0), F.P(s + W / 2, zs, d1), F.P(s + W / 2, z1, d1), F.P(s + W / 2, z1, d0)], [F.t[0], F.t[1], 0])
    }
    if (W > w + 0.01) for (const [p, q] of [[s - W / 2, s - r], [s + r, s + W / 2]]) poly(part, [F.P(p, zs, d0), F.P(q, zs, d0), F.P(q, zs, d1), F.P(p, zs, d1)], [0, 0, -1])
  }
  /**
   * A balustrade along a-b on its outer side (the face's +d), h tall from z,
   * t thick: a solid parapet in the Low model; plinth, balusters, a rail
   * and posts every `post` metres in the High one.
   */
  function balustrade(part: Part, a: XY, b: XY, z: number, h: number, t = 0.32, post = 3.0, ends = true) {
    const F = face(a, b), L = F.L
    if (!detail) {
      fbox(part, F, 0, L, z, z + h, -t, 0)
      return
    }
    fbox(part, F, 0, L, z, z + 0.18, -t, 0) // plinth
    fbox(part, F, 0, L, z + h - 0.16, z + h, -t - 0.04, 0.04) // rail
    const np = Math.max(1, Math.round(L / post))
    const posts: number[] = []
    for (let k = 0; k <= np; k++) if (ends || (k > 0 && k < np)) posts.push((L * k) / np)
    for (const p of posts) fbox(part, F, Math.max(0, p - 0.25), Math.min(L, p + 0.25), z + 0.18, z + h - 0.16, -t - 0.03, 0.03, 'tb')
    for (let k = 0; k < np; k++) {
      const s0 = (L * k) / np + 0.3, s1 = (L * (k + 1)) / np - 0.3, m = Math.max(1, Math.round((s1 - s0) / 0.34))
      for (let i = 0; i < m; i++) {
        const c = s0 + ((i + 0.5) * (s1 - s0)) / m
        fbox(part, F, c - 0.065, c + 0.065, z + 0.18, z + h - 0.16, -t / 2 - 0.065, -t / 2 + 0.065, 'tb')
      }
    }
  }
  /** A light iron railing along a-b: posts every `step` and a top rail (a thin parapet in the Low model). */
  function railing(part: Part, a: XY, b: XY, z: number, h: number, step = 1.5) {
    const F = face(a, b), L = F.L
    if (!detail) {
      fbox(part, F, 0, L, z + h - 0.12, z + h, -0.1, 0)
      return
    }
    fbox(part, F, 0, L, z + h - 0.08, z + h, -0.08, 0)
    fbox(part, F, 0, L, z + 0.15, z + 0.22, -0.06, -0.02)
    const n = Math.max(1, Math.round(L / step))
    for (let k = 0; k <= n; k++) {
      const c = Math.min(Math.max((L * k) / n, 0.04), L - 0.04)
      fbox(part, F, c - 0.04, c + 0.04, z, z + h - 0.08, -0.08, 0, 't')
    }
  }
  /** An urn on a post top (High only). */
  function urn(part: Part, x: number, y: number, z: number, s = 1) {
    lathe(part, x, y, [[0.2 * s, z], [0.16 * s, z + 0.12 * s], [0.3 * s, z + 0.35 * s], [0.26 * s, z + 0.6 * s], [0.12 * s, z + 0.72 * s], [0.16 * s, z + 0.8 * s], [0.0, z + 1.0 * s]], 8, { bottom: true })
  }
  /** A column: base, tapering shaft and capital. kind 'ionic' | 'corinthian' | 'tuscan'. */
  function column(part: Part, cx: number, cy: number, r: number, z0: number, z1: number, kind: 'ionic' | 'corinthian' | 'tuscan' = 'ionic', capPart: Part = part) {
    const n = detail ? 12 : 8
    if (!detail) {
      box(part, cx - r * 1.3, cx + r * 1.3, cy - r * 1.3, cy + r * 1.3, z0, z0 + 0.35)
      cyl(part, cx, cy, r, r * 0.88, z0 + 0.35, z1 - 0.45, n)
      box(capPart, cx - r * 1.25, cx + r * 1.25, cy - r * 1.25, cy + r * 1.25, z1 - 0.45, z1)
      return
    }
    box(part, cx - r * 1.35, cx + r * 1.35, cy - r * 1.35, cy + r * 1.35, z0, z0 + 0.22)
    lathe(part, cx, cy, [[r * 1.22, z0 + 0.22], [r * 1.2, z0 + 0.34], [r * 1.05, z0 + 0.42], [r * 1.12, z0 + 0.52], [r, z0 + 0.6]], n)
    const capH = kind === 'corinthian' ? r * 2.2 : r * 1.1
    const zs = z1 - capH
    cyl(part, cx, cy, r, r * 0.86, z0 + 0.6, zs - 0.12, n)
    lathe(part, cx, cy, [[r * 0.92, zs - 0.12], [r * 0.95, zs], [r * 0.86, zs + 0.0001]], n, { bottom: true })
    if (kind === 'ionic') {
      lathe(capPart, cx, cy, [[r * 0.86, zs], [r * 1.05, zs + capH * 0.35], [r * 0.9, zs + capH * 0.55]], n)
      // the volutes: a cushion across the front, its scrolls as discs on the sides
      box(capPart, cx - r * 1.32, cx + r * 1.32, cy - r * 0.85, cy + r * 0.85, zs + capH * 0.3, zs + capH * 0.8)
      for (const [a, b] of [[[cx - r * 1.32, cy - r * 0.85], [cx + r * 1.32, cy - r * 0.85]], [[cx + r * 1.32, cy + r * 0.85], [cx - r * 1.32, cy + r * 0.85]]] as [XY, XY][]) {
        const F = face(a, b)
        for (const s of [r * 0.36, F.L - r * 0.36]) disc(capPart, F, s, zs + capH * 0.55, r * 0.36, 0.05, 10)
      }
      box(capPart, cx - r * 1.3, cx + r * 1.3, cy - r * 1.3, cy + r * 1.3, zs + capH * 0.8, z1)
    } else if (kind === 'corinthian') {
      lathe(capPart, cx, cy, [[r * 0.86, zs], [r * 1.0, zs + capH * 0.45], [r * 1.25, zs + capH * 0.85], [r * 0.9, zs + capH * 0.86]], n)
      box(capPart, cx - r * 1.35, cx + r * 1.35, cy - r * 1.35, cy + r * 1.35, zs + capH * 0.85, z1)
    } else {
      lathe(capPart, cx, cy, [[r * 0.86, zs], [r * 1.1, zs + capH * 0.5], [r * 0.9, zs + capH * 0.51]], n)
      box(capPart, cx - r * 1.2, cx + r * 1.2, cy - r * 1.2, cy + r * 1.2, zs + capH * 0.5, z1)
    }
  }
  /** A rough ellipsoid lump (sculpture masses). */
  function lump(part: Part, x: number, y: number, z: number, rx: number, ry: number, rz: number, n = detail ? 8 : 6) {
    const prof: [number, number][] = []
    const m = detail ? 5 : 3
    for (let i = 0; i <= m; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / m
      prof.push([Math.cos(a), z + rz * Math.sin(a)])
    }
    // lathe at unit radius, then stretch x/y
    const tmp = new Part()
    lathe(tmp, 0, 0, prof.map(([r, zz]): [number, number] => [Math.max(r, 0), zz]), n)
    for (let i = 0; i < tmp.pos.length; i += 9) {
      const v = (k: number): V3 => [x + tmp.pos[i + k * 3] * rx, y - tmp.pos[i + k * 3 + 2] * ry, tmp.pos[i + k * 3 + 1]]
      part.tri(v(0), v(1), v(2))
    }
  }
  /** A limb or drapery fold: a tapering tube between two points. */
  function limb(part: Part, a: V3, b: V3, r0: number, r1: number, n = detail ? 6 : 4) {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2])
    const w: V3 = [d[0] / l, d[1] / l, d[2] / l]
    const up: V3 = Math.abs(w[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    let u: V3 = [w[1] * up[2] - w[2] * up[1], w[2] * up[0] - w[0] * up[2], w[0] * up[1] - w[1] * up[0]]
    const ul = Math.hypot(...u); u = [u[0] / ul, u[1] / ul, u[2] / ul]
    const v: V3 = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
    const ring = (c: V3, r: number) => Array.from({ length: n }, (_, i) => {
      const t = (2 * Math.PI * i) / n
      return [c[0] + r * (Math.cos(t) * u[0] + Math.sin(t) * v[0]), c[1] + r * (Math.cos(t) * u[1] + Math.sin(t) * v[1]), c[2] + r * (Math.cos(t) * u[2] + Math.sin(t) * v[2])] as V3
    })
    const A = ring(a, r0), B = ring(b, r1)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const m: V3 = [(A[i][0] + A[j][0]) / 2 - a[0], (A[i][1] + A[j][1]) / 2 - a[1], (A[i][2] + A[j][2]) / 2 - a[2]]
      poly(part, [A[i], A[j], B[j], B[i]], m)
    }
    poly(part, B, w)
    poly(part, A, [-w[0], -w[1], -w[2]])
  }
  /**
   * A roof lofted over a rectangle: from the eave rect at z0 to a plateau
   * inset by (w, e, s, n) at z0 + H, along the profile f(t) (0..1 inset ->
   * 0..1 rise); top capped flat with `top` (or left open).
   */
  function loftRoof(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, H: number, ins: { w: number; e: number; s: number; n: number }, f: (t: number) => number, steps: number, top: Part | null = part) {
    const rings: V3[][] = []
    for (let k = 0; k <= steps; k++) {
      const t = k / steps, g = f(t)
      rings.push([[x0 + ins.w * t, y0 + ins.s * t, z0 + H * g], [x1 - ins.e * t, y0 + ins.s * t, z0 + H * g], [x1 - ins.e * t, y1 - ins.n * t, z0 + H * g], [x0 + ins.w * t, y1 - ins.n * t, z0 + H * g]])
    }
    for (let k = 0; k < steps; k++) for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, A = rings[k], B = rings[k + 1]
      const mid: V3 = [(A[i][0] + A[j][0]) / 2 - (x0 + x1) / 2, (A[i][1] + A[j][1]) / 2 - (y0 + y1) / 2, 0]
      const o: V3 = [i === 1 ? 1 : i === 3 ? -1 : 0, i === 0 ? -1 : i === 2 ? 1 : 0, 0.3]
      poly(part, [A[i], A[j], B[j], B[i]], [o[0] + mid[0] * 0, o[1], o[2]])
    }
    if (top) poly(top, rings[steps], [0, 0, 1])
    return rings[steps]
  }
  return { ARC, railing, fpoly, cap, walls, prism, band, fbox, box, obox, lathe, cyl, pane, archPane, disc, discRing, archBand, hood, archHead, balustrade, urn, column, lump, limb, loftRoof }
}
export type Kit = ReturnType<typeof makeKit>

/** Move every vertex of the parts by dx east. */
export function shiftX(parts: Part[], dx: number) {
  for (const p of parts) for (let i = 0; i < p.pos.length; i += 3) p.pos[i] += dx
}

/** Write a GLB, dropping empty parts, and print the budget line. */
export function writeModel(path: string, name: string, parts: Array<{ part: Part; material: MaterialSpec }>) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const glb = writeGlb(name, used)
  require('node:fs').writeFileSync(path, glb)
  const tris = used.reduce((s, p) => s + p.part.triangles, 0)
  console.log(`${path}: ${tris} triangles, ${(glb.length / 1024).toFixed(0)} KB, ${used.length} materials`)
}

// ===== The theatre ===========================================================
const XA = -1.1 // the historic building's axis (model x)
const G = 1.1 // the front street on the map terrain (model z)

// Heights (model z)
const BAL = 9.0 // porch balcony floor (G + 7.9)
const BAL_T = 10.1 // porch balustrade top
const COL0 = BAL, COL1 = 19.0 // giant columns
const ENT1 = 20.85 // portico entablature top = pediment base
const PED = 25.1 // pediment apex
const COR0 = 18.4, COR1 = 19.8 // main cornice of the front block
const BALU = 21.0 // its balustrade top
const MAN = 28.4 // mansard plateau
const AUD = 21.4, AUD_F = 25.4, AUD_R = 26.5 // auditorium terrace, steep face top, ridge
const WING = 17.3 // side wings
const CROSS = 19.8 // cross wing, pavilions, links
const ST_E = 28.4, ST_P = 32.1, ST_B = 35.2 // stage house eaves, plateau, top box
const TW_C = 32.9 // tower shaft cornice top

// Plan (u = x - XA, y)
const PORCH = { u: 9.4, y0: -62.05, y1: -58.0 }
const BLOCK = { u: 15.8, y0: -58.0, y1: -40.8 }
const COLS = [-7.75, -6.65, -2.1, 2.1, 6.65, 7.75]
const COL_Y = -59.55, COL_R = 0.5
const PAV = { u0: 19.3, u1: 25.1 } // pavilions' u range (both sides mirrored)
const PAV_F = { y0: -41.05, y1: -35.25 }, PAV_R = { y0: 3.8, y1: 9.5 }
const WING_U = 23.1, CROSS_U = 25.5, CROSS_Y = { y0: -21.8, y1: -9.7 }
const AUD_U = 15.5, AUD_Y = { y0: -40.8, y1: -14.6 }
const STAGE = { u: 16.0, y0: -14.6, y1: 6.4 }
const TOWER = { u0: 11.9, u1: 16.0, ys: [[-14.6, -10.5], [2.3, 6.4]] as [number, number][] }

export function buildTheatre(detail: boolean) {
  const K = makeKit(detail)
  const wall = new Part(), trim = new Part(), stone = new Part(), roof = new Part(), win = new Part(), door = new Part()
  const { fbox, box, prism, band, pane, archPane, disc, archBand, hood, archHead, balustrade, urn, column, lump, limb, lathe, cyl, loftRoof, fpoly } = K
  const both = (f: (g: number) => void) => { f(-1); f(1) }
  let last = 0
  const mark = (label: string) => {
    const n = wall.triangles + trim.triangles + stone.triangles + roof.triangles + win.triangles + door.triangles
    if (process.env.PROFILE) console.log(`${detail ? 'D' : 'L'} ${label}: ${n - last}`)
    last = n
  }

  // ---- window kinds by storey (heights over the street G) ------------------
  /** Ground floor rectangular window with a small hood. */
  const gfRect = (F: Face, s: number, w = 1.3) => {
    pane(win, F, s, w, G + 1.9, G + 3.7)
    if (detail) {
      fbox(trim, F, s - w / 2 - 0.2, s + w / 2 + 0.2, G + 1.7, G + 1.9, 0, 0.16, 'k')
      hood(trim, F, s, w + 0.6, G + 3.85, 0.45, 0.18)
    } else fbox(trim, F, s - w / 2 - 0.25, s + w / 2 + 0.25, G + 3.85, G + 4.15, 0, 0.14, 'k')
  }
  /** Ground floor round-headed window. */
  const gfArch = (F: Face, s: number, w = 1.3) => {
    if (detail) archPane(win, F, s, w, G + 1.6, G + 3.9)
    else pane(win, F, s, w, G + 1.6, G + 4.4)
    if (detail) archBand(trim, F, s, w, G + 3.9, 0.2, 0.12)
  }
  /** Main floor: arched window in an aedicule with a pediment hood. */
  const pnArch = (F: Face, s: number, w = 1.4) => {
    archPane(win, F, s, w, G + 7.5, G + 9.9)
    if (detail) {
      archBand(trim, F, s, w, G + 9.9, 0.16, 0.1)
      fbox(trim, F, s - w / 2 - 0.45, s + w / 2 + 0.45, G + 7.25, G + 7.5, 0, 0.18, 'k')
      both((g) => fbox(trim, F, s + g * (w / 2 + 0.38) - 0.13, s + g * (w / 2 + 0.38) + 0.13, G + 7.5, G + 10.75, 0, 0.12, 'k'))
      hood(trim, F, s, w + 1.2, G + 10.85, 0.6, 0.22)
    } else fbox(trim, F, s - w / 2 - 0.4, s + w / 2 + 0.4, G + 10.85, G + 11.1, 0, 0.16, 'kb')
  }
  /** Attic: square panel with an oculus. */
  const atOculus = (F: Face, s: number) => {
    disc(win, F, s, G + 13.8, 0.42, 0.06)
    if (detail) {
      fbox(trim, F, s - 0.8, s + 0.8, G + 12.95, G + 13.1, 0, 0.1, 'k')
      fbox(trim, F, s - 0.8, s + 0.8, G + 14.5, G + 14.65, 0, 0.1, 'k')
      both((g) => fbox(trim, F, s + g * 0.72 - 0.08, s + g * 0.72 + 0.08, G + 13.1, G + 14.5, 0, 0.1, 'k'))
      K.discRing(trim, F, s, G + 13.8, 0.42, 0.56, 0.08)
    }
  }
  /** Attic: small rectangular window. */
  const atRect = (F: Face, s: number, w = 1.1) => {
    pane(win, F, s, w, G + 12.9, G + 14.4)
    if (detail) fbox(trim, F, s - w / 2 - 0.15, s + w / 2 + 0.15, G + 12.7, G + 12.9, 0, 0.12, 'k')
  }
  /** A pilaster strip on a face from h0 to h1 (bold in both models, capital in the High one). */
  const pilaster = (F: Face, s: number, w: number, h0: number, h1: number, d = 0.22) => {
    fbox(trim, F, s - w / 2, s + w / 2, h0, h1, 0, d, 'k')
    if (detail) fbox(trim, F, s - w / 2 - 0.1, s + w / 2 + 0.1, h1 - 0.5, h1, 0, d + 0.1, 'k')
  }
  /** Rustication: horizontal raised bands over the ground floor (High only), cut at openings. */
  const rustic = (F: Face, s0: number, s1: number, h0: number, h1: number, cuts: [number, number, number][] = []) => {
    if (!detail) return
    for (let h = h0 + 0.55; h < h1 - 0.2; h += 0.68) {
      let x = s0
      const cs = cuts.filter(([, , top]) => h < top + 0.2).map(([s, w]): [number, number] => [s - w / 2 - 0.25, s + w / 2 + 0.25]).sort((p, q) => p[0] - q[0])
      for (const [p, q] of [...cs, [s1, s1] as [number, number]]) {
        if (p - x > 0.3) fbox(trim, F, x, Math.min(p, s1), h, h + 0.1, 0, 0.07, '')
        x = Math.max(x, q)
      }
    }
  }

  mark('before Front block')
  // ===== Front block =====
  const B = BLOCK
  {
    const ring = rect(-B.u, B.u, B.y0, B.y1)
    prism(wall, ring, 0, COR0, { top: null })
    // plinth and the string course at the balcony level
    if (detail) band(wall, ring, -0.3, 0.14, 0, G + 0.7, { bottom: false })
    band(trim, ring, -0.3, 0.2, G + 6.7, G + 7.25)
    // the main cornice: frieze, corona; the roof deck behind the balustrade
    band(trim, ring, -0.3, 0.12, COR0 - 1.2, COR0)
    band(trim, ring, -0.3, 0.55, COR0, COR1)
    K.cap(roof, offset(orient(ring, true), -0.3), [], COR1)
    // balustrade on the cornice (posts with urns at the corners and bay edges)
    // ring corners from the south-west, counter-clockwise: edges 0 south, 1 east, 3 west
    balRing(K, trim, rect(-B.u + 0.55, B.u - 0.55, B.y0 + 0.55, B.y1 - 0.2), [0, 1, 3], COR1, BALU - COR1, 0.34, 2.8)
    // corner posts
    for (const [x, y] of [[-B.u + 0.4, B.y0 + 0.4], [B.u - 0.4, B.y0 + 0.4]] as XY[]) {
      box(trim, x - 0.35, x + 0.35, y - 0.35, y + 0.35, COR1, BALU + 0.15)
      if (detail) urn(stone, x, y, BALU + 0.15, 1.2)
    }
    if (detail) for (const x of [-9.4, 9.4]) urn(stone, x, B.y0 + 0.4, BALU, 1.1)

    // south face side bays
    const S = face([-B.u, B.y0], [B.u, B.y0]) // s = u + B.u
    both((g) => {
      const c = g * 12.6 + B.u
      gfRect(S, c)
      pnArch(S, c)
      atOculus(S, c)
      for (const p of [c - 2.25, c + 2.25]) pilaster(S, p, 0.95, G + 7.25, COR0 - 1.2)
      rustic(S, c - 3.2, c + 3.2, G + 0.7, G + 6.7, [[c, 1.3, G + 4.2]])
    })
    // the central section behind the columns: 3 bays of paired windows
    for (const u of [-4.35, 0, 4.35]) {
      const c = u + B.u
      for (const g of [-1, 1]) {
        pane(win, S, c + g * 0.6, 0.78, G + 9.3, G + 10.8)
        pane(win, S, c + g * 0.6, 0.78, G + 12.9, G + 14.8)
      }
      if (detail) {
        fbox(trim, S, c - 1.25, c + 1.25, G + 9.1, G + 9.3, 0, 0.14, 'k')
        fbox(trim, S, c - 1.3, c + 1.3, G + 12.7, G + 12.9, 0, 0.14, 'k')
        both((g) => fbox(trim, S, c + g * 1.18 - 0.12, c + g * 1.18 + 0.12, G + 12.9, G + 14.8, 0, 0.12, 'k'))
        hood(trim, S, c, 2.8, G + 14.95, 0.6, 0.2)
        K.discRing(trim, S, c, G + 11.75, 0.0, 0.48, 0.16)
      } else hood(trim, S, c, 2.6, G + 14.95, 0.5, 0.14)
    }
    // the three doors at the back of the porch
    for (const u of [-4.6, 0, 4.6]) {
      const c = u + B.u
      pane(door, S, c, 1.9, G + 0.35, G + 3.6, 0.06)
      archPane(win, S, c, 1.9, G + 3.6, G + 3.75, 0.06)
    }
    // the east and west faces of the block: 3 bays
    both((g) => {
      const F = g > 0 ? face([B.u, B.y0], [B.u, B.y1]) : face([-B.u, B.y1], [-B.u, B.y0])
      const at = (y: number) => (g > 0 ? y - B.y0 : B.y1 - y)
      // one window axis between broad rusticated strips (photo from the south-east)
      const c = at(-48.6)
      gfRect(F, c)
      pnArch(F, c)
      atOculus(F, c)
      for (const y of [-57.4, -51.6, -45.6, -41.4]) pilaster(F, at(y), 1.2, G + 7.25, COR0 - 1.2)
      rustic(F, 0, B.y1 - B.y0, G + 0.7, G + 6.7, [[c, 1.3, G + 4.2]])
    })
    // front corner pilasters
    both((g) => pilaster(S, g > 0 ? 2 * B.u - 0.55 : 0.55, 1.1, G + 7.25, COR0 - 1.2))
  }

  mark('before The porch: open arcade, balcony, balustrade')
  // ===== The porch: open arcade, balcony, balustrade =====
  {
    const P = PORCH, T = 0.9 // wall thickness
    const F = face([-P.u, P.y0], [P.u, P.y0]) // front, s = u + P.u
    const zs = G + 4.9, top = BAL - 1.15
    const arches = [-4.6, 0, 4.6], aw = 2.9
    // piers between and outside the arches
    const edges = [0, ...arches.flatMap((a) => [a - aw / 2 + P.u, a + aw / 2 + P.u]), 2 * P.u]
    for (let i = 0; i < edges.length; i += 2) fbox(wall, F, edges[i], edges[i + 1], 0, top, -T, 0)
    for (const a of arches) archHead(wall, F, a + P.u, aw, aw, zs, top, -T, 0)
    // side walls with one arch each
    both((g) => {
      const Fs = g > 0 ? face([P.u, P.y0], [P.u, P.y1]) : face([-P.u, P.y1], [-P.u, P.y0])
      const L = P.y1 - P.y0, c = L / 2, w = 2.2
      fbox(wall, Fs, 0, c - w / 2, 0, top, -T, 0)
      fbox(wall, Fs, c + w / 2, L, 0, top, -T, 0)
      archHead(wall, Fs, c, w, w, zs - 0.3, top, -T, 0)
      if (detail) {
        archBand(trim, Fs, c, w, zs - 0.3, 0.22, 0.1)
        rustic(Fs, 0.2, L - 0.1, G + 0.5, zs - 0.4, [[c, w, zs]])
      }
    })
    // the entablature band round the porch top and the balcony slab
    const ring = rect(-P.u, P.u, P.y0, P.y1)
    box(wall, -P.u, P.u, P.y0, P.y1, top, BAL - 0.35, 'n')
    band(trim, [[-P.u, P.y1], [-P.u, P.y0], [P.u, P.y0], [P.u, P.y1]].reverse() as XY[], 0, 0.08, top + 0.05, top + 0.3)
    box(trim, -P.u - 0.25, P.u + 0.25, P.y0 - 0.25, P.y1, BAL - 0.35, BAL, 'n')
    // the porch floor (two steps up from the street) and the ceiling
    box(wall, -P.u + T, P.u - T, P.y0, P.y1, 0, G + 0.35, 'n')
    if (detail) for (const a of arches) for (let k = 0; k < 2; k++) box(wall, a - aw / 2, a + aw / 2, P.y0 - 0.35 * (k + 1), P.y0 - 0.35 * k, 0, G + 0.35 - 0.17 * (k + 1) + 0.17, '')
    // pilaster pairs and the niches and oculi on the corner piers
    for (const g of [-1, 1]) {
      const c = g * 8.15 + P.u
      if (detail) {
        archPane(win, F, c, 0.7, G + 1.2, G + 3.3, 0.06)
        K.discRing(trim, F, c, G + 5.6, 0.0, 0.42, 0.1)
      }
      if (detail) for (const p of [g * 2.3 + P.u, g * 6.9 + P.u]) pilaster(F, p, 0.55, 0.3, top, 0.18)
      pilaster(F, g * (P.u - 0.3) + P.u, 0.55, 0.3, top, 0.18)
    }
    for (const a of arches) if (detail) archBand(trim, F, a + P.u, aw, zs, 0.22, 0.1)
    // balustrade along the three open sides
    balRing(K, trim, rect(-P.u - 0.25, P.u + 0.25, P.y0 - 0.25, P.y1), [0, 1, 3], BAL, BAL_T - BAL, 0.3, 2.4)
    void ring
  }

  mark('before Giant columns, entablature, pediment')
  // ===== Giant columns, entablature, pediment =====
  {
    for (const u of COLS) column(stone, u, COL_Y, COL_R, COL0, COL1, 'ionic')
    const y0 = -60.45, half = 9.2
    // architrave + frieze + cornice
    box(trim, -half + 0.2, half - 0.2, y0, B.y0, COL1, ENT1 - 0.55)
    box(trim, -half, half, y0 - 0.35, B.y0, ENT1 - 0.55, ENT1)
    if (detail) for (let k = -13; k <= 13; k++) box(trim, k * 0.66 - 0.1, k * 0.66 + 0.1, y0 - 0.33, y0, ENT1 - 0.75, ENT1 - 0.55, 'n')
    // the pediment: tympanum (set back), raking cornices, slate roof behind
    const F = face([-half, y0 - 0.35], [half, y0 - 0.35]) // s = u + half, d = out (south)
    const sl = (PED - ENT1) / half, D = 7.3, P = F.P
    fpoly(wall, F, [[0.7, ENT1], [2 * half - 0.7, ENT1], [half, PED - 0.6]], -0.45)
    for (const g of [-1, 1]) {
      const s0 = g < 0 ? 0 : 2 * half, si = g < 0 ? 0.75 : 2 * half - 0.75
      // the raking cornice's front
      fpoly(trim, F, g < 0 ? [[0, ENT1], [0.75, ENT1], [half, PED - 0.6], [half, PED]] : [[2 * half, ENT1], [half, PED], [half, PED - 0.6], [2 * half - 0.75, ENT1]], 0)
      // its soffit back to the tympanum
      poly(trim, [P(si, ENT1, 0), P(half, PED - 0.6, 0), P(half, PED - 0.6, -0.45), P(si, ENT1, -0.45)], [-g * sl * F.t[0], -g * sl * F.t[1], -1])
      // the slate slope from the front edge back into the mansard
      poly(roof, [P(s0, ENT1, 0), P(half, PED, 0), P(half, PED, -D), P(s0, ENT1, -D)], [g * sl * F.t[0], g * sl * F.t[1], 1])
    }
    // the wedge's underside behind the entablature, and its back gable inside the mansard
    poly(trim, [[-half, B.y0, ENT1], [half, B.y0, ENT1], [half, y0 - 0.35 + D, ENT1], [-half, y0 - 0.35 + D, ENT1]], [0, 0, -1])
    poly(roof, [[-half, y0 - 0.35 + D, ENT1], [half, y0 - 0.35 + D, ENT1], [0, y0 - 0.35 + D, PED]], [0, 1, 0])
    // Sculpture: the apex group and the corner griffins
    const Fy = y0 - 0.1
    box(trim, -0.9, 0.9, Fy - 0.2, Fy + 1.2, PED - 0.3, PED + 0.5)
    both((g) => box(trim, g * half - 0.55 - g * 0.3, g * half + 0.55 - g * 0.3, Fy - 0.2, Fy + 0.9, ENT1, ENT1 + 0.45))
    if (detail) {
      // apex: a seated figure with a lyre between two putti, as bold masses
      lump(stone, 0, Fy + 0.5, PED + 1.2, 0.55, 0.45, 0.7)
      lump(stone, 0, Fy + 0.5, PED + 2.15, 0.26, 0.26, 0.3)
      limb(stone, [0, Fy + 0.4, PED + 1.4], [0.55, Fy + 0.3, PED + 2.3], 0.12, 0.08)
      lump(stone, 0.7, Fy + 0.3, PED + 2.4, 0.3, 0.12, 0.4)
      both((g) => { lump(stone, g * 0.85, Fy + 0.55, PED + 0.95, 0.3, 0.3, 0.45); lump(stone, g * 0.85, Fy + 0.55, PED + 1.55, 0.18, 0.18, 0.2) })
      // griffins: a crouching body, a raised wing, a head
      both((g) => {
        const x = g * (half - 0.3)
        lump(stone, x, Fy + 0.35, ENT1 + 0.95, 0.35, 0.6, 0.45)
        limb(stone, [x, Fy + 0.5, ENT1 + 1.2], [x - g * 0.1, Fy + 0.9, ENT1 + 1.95], 0.25, 0.08)
        lump(stone, x, Fy - 0.05, ENT1 + 1.4, 0.2, 0.22, 0.25)
      })
    } else {
      box(stone, -0.55, 0.55, Fy + 0.1, Fy + 0.9, PED + 0.5, PED + 2.2)
      both((g) => box(stone, g * (half - 0.3) - 0.3, g * (half - 0.3) + 0.3, Fy, Fy + 0.8, ENT1 + 0.45, ENT1 + 1.5))
    }
  }

  mark('before The curved mansard over the front block')
  // ===== The curved mansard over the front block =====
  {
    const x0 = -B.u + 0.35, x1 = B.u - 0.35, y0 = B.y0 + 0.35, y1 = B.y1 - 0.1
    const par = (t: number) => 1 - Math.pow(1 - t, 2.5)
    const top = loftRoof(roof, x0, x1, y0, y1, COR1 - 0.05, MAN - COR1 + 0.05, { w: 7.4, e: 7.4, s: 6.2, n: 1.2 }, par, detail ? 7 : 4, null)
    // the plateau: deck, skylight, cresting
    const [p0, , p2] = top
    K.cap(roof, rect(p0[0], p2[0], p0[1], p2[1]), [rect(p0[0] + 1.0, p2[0] - 1.0, p0[1] + 1.0, p2[1] - 1.0)], MAN)
    // the plateau's projecting cornice
    band(roof, rect(p0[0], p2[0], p0[1], p2[1]), 0, 0.45, MAN - 0.3, MAN)
    // the glazed skylight: a low hipped glass roof (drawn in stone grey)
    loftRoof(stone, p0[0] + 1.0, p2[0] - 1.0, p0[1] + 1.0, p2[1] - 1.0, MAN, 0.9, { w: 2.0, e: 2.0, s: 2.0, n: 2.0 }, (t) => t, 1)
    // iron cresting round the plateau
    const cr: XY[] = rect(p0[0] + 0.15, p2[0] - 0.15, p0[1] + 0.15, p2[1] - 0.15)
    for (let i = 0; i < 4; i++) {
      const a = cr[i], b = cr[(i + 1) % 4], F = face(a, b)
      if (!detail) {
        fbox(roof, F, 0, F.L, MAN, MAN + 1.5, -0.12, 0)
        continue
      }
      fbox(roof, F, 0, F.L, MAN, MAN + 0.12, -0.14, 0)
      fbox(roof, F, 0, F.L, MAN + 1.35, MAN + 1.47, -0.14, 0)
      fbox(roof, F, 0, F.L, MAN + 0.68, MAN + 0.78, -0.12, -0.02)
      const n = Math.round(F.L / 0.9)
      for (let k = 0; k <= n; k++) {
        const s = (F.L * k) / n
        fbox(roof, F, Math.max(0, s - 0.06), Math.min(F.L, s + 0.06), MAN + 0.12, MAN + 1.35, -0.13, -0.01, 'tb')
        if (k % 2 === 0) lathe(roof, F.P(s, 0, -0.07)[0], F.P(s, 0, -0.07)[1], [[0.09, MAN + 1.47], [0.12, MAN + 1.62], [0, MAN + 1.85]], 6)
      }
    }
    // the cresting's centre piece over the pediment
    if (detail) box(roof, -0.6, 0.6, p0[1] + 0.05, p0[1] + 0.3, MAN + 1.47, MAN + 2.3)
    // oculus dormers: two on the front, one on each side
    const dormer = (cx: number, cy: number, dir: XY) => {
      const F = faceAt([cx, cy], dir, 0.85)
      const z0 = 23.4, z1 = 25.3, n = detail ? 6 : 3
      fbox(roof, F, 0, 1.7, z0, z1, -3.0, 0, 'k')
      if (!detail) disc(trim, F, 0.85, (z0 + z1) / 2 - 0.05, 0.6, 0.065, 8)
      disc(win, F, 0.85, (z0 + z1) / 2 - 0.05, 0.42, detail ? 0.06 : 0.13)
      if (detail) K.discRing(trim, F, 0.85, (z0 + z1) / 2 - 0.05, 0.42, 0.62, 0.1)
      // a round hood over the box
      const arc: XY[] = []
      for (let i = 0; i <= n; i++) arc.push([0.85 - 0.95 * Math.cos((Math.PI * i) / n), z1 + 0.5 * Math.sin((Math.PI * i) / n)])
      for (let i = 0; i < n; i++) {
        const m = (Math.PI * (i + 0.5)) / n
        poly(roof, [F.P(arc[i][0], arc[i][1], 0.15), F.P(arc[i + 1][0], arc[i + 1][1], 0.15), F.P(arc[i + 1][0], arc[i + 1][1], -3.0), F.P(arc[i][0], arc[i][1], -3.0)], [-Math.cos(m) * F.t[0], -Math.cos(m) * F.t[1], Math.sin(m)])
      }
      fpoly(roof, F, arc, 0.15)
      fbox(roof, F, -0.1, 1.8, z1 - 0.12, z1, -3.0, 0.15, 'kt')
    }
    for (const u of [-10.9, 10.9]) dormer(u, -56.6, [0, -1])
    dormer(-14.15, -49.2, [-1, 0])
    dormer(14.15, -49.2, [1, 0])
  }

  mark('before Auditorium')
  // ===== Auditorium =====
  {
    const A = AUD_Y
    prism(wall, rect(-AUD_U, AUD_U, A.y0, A.y1), 0, AUD - 0.6, { top: null })
    band(trim, rect(-AUD_U, AUD_U, A.y0, A.y1), -0.3, 0.3, AUD - 0.6, AUD, { top: null })
    // cross section: terrace, steep face with dormers, low ridge
    const sec: XY[] = [[-AUD_U - 0.3, AUD], [-10.9, AUD], [-9.2, AUD_F], [0, AUD_R], [9.2, AUD_F], [10.9, AUD], [AUD_U + 0.3, AUD]]
    const yA = A.y0 - 0.3, yB = A.y1 + 0.3
    for (let i = 0; i < sec.length - 1; i++) {
      const [ua, za] = sec[i], [ub, zb] = sec[i + 1]
      poly(roof, [[ua, yA, za], [ub, yA, zb], [ub, yB, zb], [ua, yB, za]], [-(zb - za), 0, ub - ua])
    }
    for (const [y, g] of [[yA, -1], [yB, 1]] as [number, number][]) poly(roof, [[-10.9, y, AUD], [10.9, y, AUD], [9.2, y, AUD_F], [0, y, AUD_R], [-9.2, y, AUD_F]], [0, g, 0])
    both((g) => {
      for (const y of [-35.5, -27.6, -19.7]) {
        // an oculus dormer on the steep face
        const F = g > 0 ? face([10.2, y + 0.8], [10.2, y - 0.8]) : face([-10.2, y - 0.8], [-10.2, y + 0.8])
        fbox(roof, F, 0, 1.6, AUD + 0.5, AUD_F - 0.6, -1.5, 0.2)
        if (!detail) disc(trim, F, 0.8, AUD + 1.85, 0.55, 0.265, 8)
        disc(win, F, 0.8, AUD + 1.85, 0.38, detail ? 0.26 : 0.33)
        if (detail) K.discRing(trim, F, 0.8, AUD + 1.85, 0.38, 0.55, 0.3)
        fbox(roof, F, -0.1, 1.7, AUD_F - 0.6, AUD_F - 0.35, -1.5, 0.35)
      }
      // a low railing on the terrace edge
      K.railing(roof, g > 0 ? [AUD_U + 0.25, A.y0 + 0.3] : [-AUD_U - 0.25, A.y1 - 0.3], g > 0 ? [AUD_U + 0.25, A.y1 - 0.3] : [-AUD_U - 0.25, A.y0 + 0.3], AUD, 0.9)
    })
  }

  mark('before Wings, links and pavilions')
  // ===== Wings, links and pavilions =====
  const pavilion = (u0: number, u1: number, y0: number, y1: number) => {
    const ring = rect(u0, u1, y0, y1), cx = (u0 + u1) / 2, cy = (y0 + y1) / 2, hw = (u1 - u0) / 2
    prism(wall, ring, 0, CROSS - 1.4, { top: null })
    if (detail) band(wall, ring, -0.3, 0.14, 0, G + 0.7, { bottom: false })
    band(trim, ring, -0.3, 0.2, G + 6.7, G + 7.25)
    band(trim, ring, -0.3, 0.1, CROSS - 2.6, CROSS - 1.4)
    band(trim, ring, -0.3, 0.5, CROSS - 1.4, CROSS)
    // attic with corner posts, then the dome
    prism(wall, offset(orient(ring, true), -0.3), CROSS, CROSS + 1.0, { top: roof })
    if (detail) for (const [x, y] of ring) { box(trim, x - 0.3 + Math.sign(cx - x) * 0.3, x + 0.3 + Math.sign(cx - x) * 0.3, y - 0.3 + Math.sign(cy - y) * 0.3, y + 0.3 + Math.sign(cy - y) * 0.3, CROSS, CROSS + 1.25); urn(stone, x + Math.sign(cx - x) * 0.3, y + Math.sign(cy - y) * 0.3, CROSS + 1.25, 1.0) }
    const zb = CROSS + 1.0, r = hw - 0.25, n = detail ? 16 : 8
    lathe(roof, cx, cy, detail
      ? [[r + 0.15, zb], [r - 0.55, zb + 1.1], [r - 0.6, zb + 1.3], [r - 0.6, zb + 1.9], [(r - 0.6) * 0.86, zb + 3.2], [(r - 0.6) * 0.5, zb + 4.3], [0.35, zb + 4.75], [0.35, zb + 5.0]]
      : [[r + 0.15, zb], [r - 0.6, zb + 1.3], [r - 0.6, zb + 1.9], [(r - 0.6) * 0.7, zb + 3.9], [0.35, zb + 5.0]], n, { bottom: true })
    // finial: ball and spike
    lathe(roof, cx, cy, detail ? [[0.2, zb + 5.0], [0.3, zb + 5.4], [0.3, zb + 5.7], [0.06, zb + 6.0], [0.0, zb + 6.9]] : [[0.3, zb + 5.0], [0.3, zb + 5.7], [0.0, zb + 6.9]], detail ? 8 : 6)
    // dome lucarnes (High)
    if (detail) for (const dir of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
      const F = faceAt([cx + dir[0] * (r - 0.55), cy + dir[1] * (r - 0.55)], dir, 0.45)
      fbox(roof, F, 0, 0.9, zb + 1.3, zb + 2.3, -0.8, 0, 'k')
      disc(win, F, 0.45, zb + 1.8, 0.26, 0.06, 10)
    }
    return { ring, cx, cy }
  }
  both((g) => {
    const m = (a: number, b: number): [number, number] => (g > 0 ? [a, b] : [-b, -a])
    // front pavilion and the link to the front block
    const [pu0, pu1] = m(PAV.u0, PAV.u1)
    pavilion(pu0, pu1, PAV_F.y0, PAV_F.y1)
    const [lu0, lu1] = m(B.u, PAV.u0)
    const link = rect(lu0, lu1, -40.8, PAV_F.y1)
    prism(wall, link, 0, CROSS - 1.4, { top: null })
    band(trim, link, -0.3, 0.45, CROSS - 1.4, CROSS - 0.05)
    K.cap(roof, offset(orient(link, true), -0.3), [], CROSS - 0.05)
    balustrade(trim, [lu0 + 0.05, -40.8 - 0.0], [lu1 - 0.05, -40.8], CROSS - 0.05, 1.0, 0.3, 2.0)
    // side wing behind the pavilions
    const [wu0, wu1] = m(AUD_U - 0.2, WING_U)
    const wingA = rect(wu0, wu1, PAV_F.y1, CROSS_Y.y0)
    prism(wall, wingA, 0, WING - 0.8, { top: null })
    band(trim, wingA, -0.3, 0.4, WING - 0.8, WING)
    K.cap(roof, offset(orient(wingA, true), -0.3), [], WING)
    // cross wing
    const [cu0, cu1] = m(AUD_U - 0.2, CROSS_U)
    const cw = rect(cu0, cu1, CROSS_Y.y0, CROSS_Y.y1)
    prism(wall, cw, 0, CROSS - 1.4, { top: null })
    band(trim, cw, -0.3, 0.12, CROSS - 2.6, CROSS - 1.4)
    band(trim, cw, -0.3, 0.5, CROSS - 1.4, CROSS)
    K.cap(roof, offset(orient(cw, true), -0.3), [], CROSS)
    const xo = g * CROSS_U
    balustrade(trim, g > 0 ? [xo - 0.2, CROSS_Y.y0] : [xo + 0.2, CROSS_Y.y1], g > 0 ? [xo - 0.2, CROSS_Y.y1] : [xo + 0.2, CROSS_Y.y0], CROSS, 1.0, 0.3, 3.0)
    // rear side wing
    const wingB = rect(wu0, wu1, CROSS_Y.y1, PAV_R.y0)
    prism(wall, wingB, 0, WING - 0.8, { top: null })
    band(trim, wingB, -0.3, 0.4, WING - 0.8, WING)
    K.cap(roof, offset(orient(wingB, true), -0.3), [], WING)
    // rear pavilion and the piece between it and the stage house
    const [ru0, ru1] = m(18.1, 24.9)
    pavilion(ru0, ru1, PAV_R.y0, PAV_R.y1)
    const [bu0, bu1] = m(STAGE.u - 0.2, 18.1)
    const back = rect(bu0, bu1, PAV_R.y0, PAV_R.y1)
    prism(wall, back, 0, 14.6, { top: null })
    band(trim, back, -0.3, 0.3, 14.0, 14.7)
    K.cap(roof, offset(orient(back, true), -0.3), [], 14.7)

    // windows on the outer faces (u = g * WING_U etc.)
    const outer = (y0: number, y1: number, u: number) => (g > 0 ? face([u, y0], [u, y1]) : face([-u, y1], [-u, y0]))
    const at = (F: Face, y: number) => (g > 0 ? y - F.a[1] : F.a[1] - y)
    {
      const F = outer(PAV_F.y0, PAV_F.y1, PAV.u1)
      const c = at(F, (PAV_F.y0 + PAV_F.y1) / 2)
      gfArch(F, c); pnArch(F, c); atRect(F, c)
      for (const p of [0.5, F.L - 0.5]) pilaster(F, p, 0.9, G + 7.25, CROSS - 2.6)
      rustic(F, 0, F.L, G + 0.7, G + 6.7, [[c, 1.3, G + 4.4]])
      // the pavilion's front face too
      const Fs = g > 0 ? face([PAV.u0, PAV_F.y0], [PAV.u1, PAV_F.y0]) : face([-PAV.u1, PAV_F.y0], [-PAV.u0, PAV_F.y0])
      gfArch(Fs, Fs.L / 2); pnArch(Fs, Fs.L / 2); atRect(Fs, Fs.L / 2)
      for (const p of [0.5, Fs.L - 0.5]) pilaster(Fs, p, 0.9, G + 7.25, CROSS - 2.6)
      rustic(Fs, 0, Fs.L, G + 0.7, G + 6.7, [[Fs.L / 2, 1.3, G + 4.4]])
      // the link's front face
      const Fl = g > 0 ? face([B.u, -40.8], [PAV.u0, -40.8]) : face([-PAV.u0, -40.8], [-B.u, -40.8])
      gfArch(Fl, Fl.L / 2, 1.2); pnArch(Fl, Fl.L / 2, 1.2); atRect(Fl, Fl.L / 2)
      rustic(Fl, 0, Fl.L, G + 0.7, G + 6.7, [[Fl.L / 2, 1.2, G + 4.4]])
      fbox(trim, Fl, 0, Fl.L, G + 6.7, G + 7.25, 0, 0.2, 'k')
    }
    {
      const F = outer(PAV_F.y1, CROSS_Y.y0, WING_U)
      for (const y of [-31.6, -25.4]) { const c = at(F, y); gfArch(F, c); pnArch(F, c); atRect(F, c) }
      rustic(F, 0, F.L, G + 0.7, G + 6.7, [-31.6, -25.4].map((y): [number, number, number] => [at(F, y), 1.3, G + 4.4]))
    }
    {
      const F = outer(CROSS_Y.y0, CROSS_Y.y1, CROSS_U)
      if (g > 0) {
        // the east loggia: four columns before the main floor, windows between
        const c = F.L / 2
        for (const k of [-3, -1, 1, 3]) {
          const p = F.P(c + k * 1.45, 0, 0.42)
          column(stone, p[0], p[1], 0.34, G + 7.25, CROSS - 2.6, 'ionic')
        }
        for (const k of [-2, 0, 2]) archPane(win, F, c + k * 1.45, 1.0, G + 7.6, G + 10.4)
        fbox(trim, F, c - 5.0, c + 5.0, CROSS - 2.6, CROSS - 2.0, 0, 0.8, 'k')
        if (detail) for (const k of [-2, 0, 2]) pane(win, F, c + k * 1.45, 0.9, G + 12.6, G + 14.2)
      } else {
        for (const y of [-19.0, -15.75, -12.5]) { const c = at(F, y); gfArch(F, c); pnArch(F, c); atRect(F, c) }
      }
      for (const p of [0.6, F.L - 0.6]) pilaster(F, p, 1.0, G + 7.25, CROSS - 2.6)
    }
    {
      const F = outer(CROSS_Y.y1, PAV_R.y0, WING_U)
      for (const y of [-6.3, -0.4]) { const c = at(F, y); gfArch(F, c); pnArch(F, c); atRect(F, c) }
      const Fp = outer(PAV_R.y0, PAV_R.y1, 24.9)
      const c = Fp.L / 2
      gfArch(Fp, c); pnArch(Fp, c); atRect(Fp, c)
      for (const p of [0.5, Fp.L - 0.5]) pilaster(Fp, p, 0.9, G + 7.25, CROSS - 2.6)
      // the rear pavilion's back face
      const Fn = g > 0 ? face([24.9, PAV_R.y1], [18.1, PAV_R.y1]) : face([-18.1, PAV_R.y1], [-24.9, PAV_R.y1])
      gfArch(Fn, Fn.L / 2); pnArch(Fn, Fn.L / 2); atRect(Fn, Fn.L / 2)
    }
  })

  mark('before East carriage porch')
  // ===== East carriage porch =====
  {
    const u0 = CROSS_U, u1 = 30.1, y0 = -21.5, y1 = -9.4, top = 8.1, T = 0.8, zs = G + 3.4
    const F = face([u1, y0], [u1, y1]) // east face, s = y - y0
    const L = y1 - y0, spans = [L / 2 - 3.65, L / 2, L / 2 + 3.65], w = 2.6
    const ed = [0, ...spans.flatMap((c) => [c - w / 2, c + w / 2]), L]
    for (let i = 0; i < ed.length; i += 2) fbox(wall, F, ed[i], ed[i + 1], 0, top - 0.9, -T, 0)
    for (const c of spans) archHead(wall, F, c, w, w, zs, top - 0.9, -T, 0)
    for (const [a, b] of [[[u1, y0], [u0, y0]], [[u0, y1], [u1, y1]]] as [XY, XY][]) {
      const Fs = face(a, b), c = Fs.L / 2, ww = 2.2
      fbox(wall, Fs, 0, c - ww / 2, 0, top - 0.9, -T, 0)
      fbox(wall, Fs, c + ww / 2, Fs.L, 0, top - 0.9, -T, 0)
      archHead(wall, Fs, c, ww, ww, zs - 0.4, top - 0.9, -T, 0)
    }
    box(wall, u0, u1, y0, y1, top - 0.9, top - 0.3)
    box(trim, u0, u1 + 0.25, y0 - 0.25, y1 + 0.25, top - 0.3, top)
    // half columns on the piers
    for (let i = 0; i < ed.length; i += 2) {
      const s = (ed[i] + ed[i + 1]) / 2, p = F.P(s, 0, 0.15)
      if (detail) column(stone, p[0], p[1], 0.34, 0.3, top - 0.8, 'tuscan')
      else cyl(stone, p[0], p[1], 0.4, 0.36, 0.3, top - 0.8, 8)
    }
    balustrade(trim, [u1 + 0.25, y0 - 0.25], [u1 + 0.25, y1 + 0.25], top, 1.0, 0.3, 3.0)
    balustrade(trim, [u0, y0 - 0.25], [u1 + 0.25, y0 - 0.25], top, 1.0, 0.3, 2.4)
    balustrade(trim, [u1 + 0.25, y1 + 0.25], [u0, y1 + 0.25], top, 1.0, 0.3, 2.4)
    box(wall, u0, u1 - T, y0 + T, y1 - T, 0, G - 0.2)
    pane(door, face([u0, y0], [u0, y1]), L / 2, 2.4, G - 0.2 + 0.05, G + 3.0, -0.06 + 0.12)
  }

  mark('before Stage house and towers')
  // ===== Stage house and towers =====
  {
    const S = STAGE
    const ring = rect(-S.u, S.u, S.y0, S.y1)
    prism(wall, ring, 0, ST_E - 1.0, { top: null })
    band(trim, ring, -0.3, 0.12, ST_E - 2.0, ST_E - 1.0)
    band(trim, ring, -0.3, 0.5, ST_E - 1.0, ST_E)
    loftRoof(roof, -S.u + 0.3, S.u - 0.3, S.y0 + 0.3, S.y1 - 0.3, ST_E - 0.05, ST_P - ST_E + 0.05, { w: 2.6, e: 2.6, s: 2.4, n: 2.4 }, (t) => t, 1)
    // the dark box on top
    loftRoof(roof, -7.2, 7.2, -8.6, 0.6, ST_P, ST_B - ST_P, { w: 0.5, e: 0.5, s: 0.5, n: 0.5 }, (t) => t * 0.2 + (t > 0 ? 0.8 : 0), 1)
    // side faces: pilasters and three arched windows above the wings
    both((g) => {
      const F = g > 0 ? face([S.u, S.y0], [S.u, S.y1]) : face([-S.u, S.y1], [-S.u, S.y0])
      const at = (y: number) => (g > 0 ? y - S.y0 : S.y1 - y)
      for (const y of [-8.2, -4.1, 0.0]) {
        archPane(win, F, at(y), 1.5, 21.0, 24.6)
        if (detail) archBand(trim, F, at(y), 1.5, 24.6, 0.18, 0.1)
      }
      if (detail) for (const y of [-10.2, -6.15, -2.05, 2.0]) pilaster(F, at(y), 0.8, CROSS, ST_E - 2.0, 0.18)
    })
    // rear face over the strip: four arched windows
    {
      const F = face([S.u, S.y1], [-S.u, S.y1])
      for (const u of [-6.3, -2.1, 2.1, 6.3]) { archPane(win, F, u + S.u, 1.4, 21.4, 24.8); if (detail) archBand(trim, F, u + S.u, 1.4, 24.8, 0.18, 0.1) }
      for (const u of [-10.2, 10.2]) archPane(win, F, u + S.u, 1.4, 21.4, 24.8)
    }
    // towers
    for (const [ty0, ty1] of TOWER.ys) both((g) => {
      const u0 = g > 0 ? TOWER.u0 : -TOWER.u1, u1 = g > 0 ? TOWER.u1 : -TOWER.u0
      const tr = rect(u0, u1, ty0, ty1), cx = (u0 + u1) / 2, cy = (ty0 + ty1) / 2
      prism(wall, tr, 0, TW_C - 0.9, { top: null })
      if (detail) band(trim, tr, -0.3, 0.1, TW_C - 1.6, TW_C - 0.9)
      band(trim, tr, -0.3, 0.42, TW_C - 0.9, TW_C)
      prism(wall, offset(orient(tr, true), -0.3), TW_C, TW_C + 0.6, { top: roof })
      // corner pilasters and an arched opening on each face (above the stage eaves)
      const r4 = orient(tr, true)
      for (let i = 0; i < 4; i++) {
        const F = face(r4[i], r4[(i + 1) % 4])
        if (detail) for (const p of [0.35, F.L - 0.35]) fbox(trim, F, p - 0.35, p + 0.35, ST_E, TW_C - 1.6, 0, 0.16, 'bk')
        archPane(win, F, F.L / 2, 1.1, ST_E + 0.3, TW_C - 2.6)
        if (detail) {
          archBand(trim, F, F.L / 2, 1.1, TW_C - 2.6, 0.16, 0.1)
          disc(win, F, F.L / 2, ST_E - 2.5, 0.4)
        }
      }
      const zb = TW_C + 0.6, n = detail ? 16 : 8
      lathe(roof, cx, cy, detail
        ? [[1.95, zb], [1.55, zb + 0.7], [1.55, zb + 1.2], [1.35, zb + 2.3], [0.85, zb + 3.1], [0.25, zb + 3.5], [0.25, zb + 3.7]]
        : [[1.95, zb], [1.55, zb + 0.9], [1.4, zb + 2.3], [0.25, zb + 3.7]], n, { bottom: true })
      lathe(roof, cx, cy, detail ? [[0.14, zb + 3.7], [0.24, zb + 4.0], [0.24, zb + 4.2], [0.05, zb + 4.4], [0, zb + 5.5]] : [[0.24, zb + 3.7], [0.24, zb + 4.2], [0, zb + 5.5]], detail ? 8 : 6)
      if (detail) for (const dir of [[1, 0], [-1, 0], [0, 1], [0, -1]] as XY[]) {
        const F = faceAt([cx + dir[0] * 1.15, cy + dir[1] * 1.15], dir, 0.35)
        fbox(roof, F, 0, 0.7, zb + 1.0, zb + 1.8, -0.6, 0.25, 'k')
        disc(win, F, 0.35, zb + 1.4, 0.2, 0.31, 10)
      }
    })
  }

  mark('before Rear: strip, apse, link (rehearsal hall below)')
  // ===== Rear: strip, apse, link (rehearsal hall below) =====
  {
    // the strip behind the stage house
    const strip = rect(-8.6, 8.6, STAGE.y1 - 0.2, 10.5)
    prism(wall, strip, 0, 19.1 - 0.6, { top: null })
    band(trim, strip, -0.3, 0.35, 18.5, 19.1)
    K.cap(roof, offset(orient(strip, true), -0.3), [], 19.1)
    // the apse: a half-octagon on the north, 14.8 high
    const apse: XY[] = [[-12.6, 9.5], [12.6, 9.5], [11.9, 12.4], [9.4, 15.0], [5.6, 16.5], [-5.6, 16.5], [-9.4, 15.0], [-11.9, 12.4]]
    prism(wall, apse, 0, 14.2, { top: null })
    band(trim, apse, -0.3, 0.3, 14.2, 14.8)
    K.cap(roof, offset(orient(apse, true), -0.3), [], 14.8)
    const ap = orient(apse, true)
    for (let i = 1; i < ap.length; i++) {
      const F = face(ap[i], ap[(i + 1) % ap.length])
      if (F.L < 3 || F.o[1] < 0.2) continue
      archPane(win, F, F.L / 2, 1.3, G + 6.0, G + 9.2)
      pane(win, F, F.L / 2, 1.2, G + 1.8, G + 3.6)
    }
  }

  mark('before Rehearsal hall and link (modern; turned 5.4 deg in this frame)')
  // ===== Rehearsal hall and link (modern; turned 5.4 deg in this frame) =====
  const hallParts = () => {
    // model x here; drawn after the shift below with XA added back
    const hall: XY[] = [[-18.39, 29.38], [-8.52, 28.33], [7.63, 27.07], [17.98, 26.0], [21.53, 63.49], [-14.75, 66.91]]
    const ring = orient(hall.map(([x, y]): XY => [x - XA, y]), true)
    prism(trim, ring, 0, 15.0, { top: null })
    band(stone, ring, -0.3, 0.1, 15.0, 15.6)
    K.cap(stone, offset(ring, -0.3), [], 15.6)
    // the raised parts (the DOM's 18.9 m): a strip inside each long side and a block at the south-east
    const raised = [
      [[-16.9, 29.5], [-12.2, 29.0], [-9.6, 66.6], [-14.3, 67.0]],
      [[5.8, 28.3], [12.6, 27.6], [16.9, 27.1], [18.4, 64.0], [14.1, 64.4], [12.88, 34.5], [6.5, 35.1]],
    ].map((r) => orient(r.map(([x, y]): XY => [x - XA, y]), true))
    for (const s of raised) {
      prism(trim, s, 15.6, 18.4, { top: null })
      band(stone, s, -0.2, 0.06, 18.4, 18.9)
      K.cap(stone, offset(s, -0.2), [], 18.9)
    }
    // the link over its passage (4.5 m clear), 14.1 high in the middle
    const lk = orient([[-8.52 - XA, 28.33 + 0.4], [7.63 - XA, 27.07 + 0.4], [6.79 - XA, 16.2], [-9.0 - XA, 16.2]], true)
    prism(wall, lk, 4.5, 10.8, { top: null, bottom: true })
    K.cap(roof, lk, [], 10.8)
    const mid = orient([[-4.9, 27.6], [6.6, 26.7], [6.6, 16.4], [-4.9, 16.4]].map(([x, y]): XY => [x - XA, y]), true)
    prism(wall, mid, 10.8, 13.6, { top: null })
    band(trim, mid, -0.2, 0.2, 13.5, 14.1)
    K.cap(roof, offset(mid, -0.2), [], 14.1)
  }
  hallParts()
  mark('hall')

  const parts = [wall, trim, stone, roof, win, door]
  shiftX(parts, XA)
  return { wall, trim, stone, roof, win, door }
}

if (import.meta.main) {
  const RENDER = finish('render-apricot', 0xe8c29f)
  const TRIM = finish('render-trim', 0xf3d8bb)
  const STONE = finish('sandstone-grey', 0xcfc6b4)
  const SLATE = finish('slate', 0x6e7f90)
  const DOOR: MaterialSpec = { name: 'entrance', color: 0x7a5a44, roughness: 0.8 }
  for (const detail of [false, true]) {
    const m = buildTheatre(detail)
    writeModel(`models/schwerin-staatstheater${detail ? '.detail' : ''}.glb`, 'schwerin-staatstheater', [
      { part: m.wall, material: RENDER },
      { part: m.trim, material: TRIM },
      { part: m.stone, material: STONE },
      { part: m.roof, material: SLATE },
      { part: m.win, material: PALETTE.window },
      { part: m.door, material: DOOR },
    ])
  }
}
