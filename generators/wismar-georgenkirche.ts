/**
 * St.-Georgen-Kirche, Wismar: the huge brick Gothic church, a war ruin
 * rebuilt 1990-2010, with a viewing platform on its unfinished west tower
 * since 2014 (dates from the batch lead's assignment). Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/wismar-georgenkirche.ts
 *
 * writes models/wismar-georgenkirche.glb (low) and .detail.glb (detail).
 *
 * Frame: x east along the nave, y north, z up, metres; bearing 357.9 (the
 * long walls of the OSM outline run at 87.8-88.5 degrees true). Origin: the
 * centroid of the OSM outline, 11.46054 E, 53.89068 N. y = 0 is the lowest
 * ground, at the north-west corner of the tower (DOM level 3.9 in the grid
 * used); the ground rises about 4 m to the choir. Elevation 0.
 *
 * Features
 * 1. The huge transept, as high as the nave (ridge 46 m over y = 0), four
 *    octagonal corner turrets with bell-cast copper spires and gilt balls.
 * 2. The north front: great window, white lozenge field, twin wheels and
 *    stepped gable; the south front: the same wheels and gable over two
 *    white friezes, roundels and half-moons beside the window.
 * 3. The broad unfinished west block: tower stump with white frieze, slotted
 *    parapet, platform pavilion, two steep tiled chamber roofs whose slopes
 *    shape the west wall.
 * 4. The low tiled choir with its niche gable, white roundel and twin
 *    lancets, flying buttresses, zigzag friezes.
 * 5. The openwork-crowned chapel and the gabled chapel at the north-east.
 * Secondary: ridge turret east of the crossing, nave east gable with white
 * lancets, white roundel rows on the transept, aisle lancet pairs, portals,
 * dormers. Detail only: mullions, window frames and sills, string courses,
 * frieze dentils, crow-steps, turret slits, open lantern, vanes, choir cross.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: outline way/193120840, parts
 *   way/688118794-688118801, 688211311-688211318, 688827225. Plan only. OSM
 *   height tags are rough, and it tags the tiled west chamber roofs copper
 *   and the copper nave roof tiled; photos and orthophoto show the reverse.
 * - (c) GeoBasis-DE/M-V, DOM1 surface model and DGM bare earth, 1 m,
 *   https://www.geodaten-mv.de/dienste/dom_wcs , .../dgm_wcs ; digital
 *   orthophoto (2024), https://www.geodaten-mv.de/dienste/adv_dop .
 * - Photos (https://commons.wikimedia.org/wiki/File:<name>), opened and used:
 *   "Wismar-St-Georgen-01.jpg", "-02.jpg", "-03.jpg", "-05.jpg", Störfix,
 *     2021, CC BY-SA 3.0 de
 *   "St George church in Wismar (1).jpg" to "(10).jpg", Krzysztof Golik,
 *     2023, CC BY-SA 4.0
 *   "Wismar Marienkirche Panorama Georgenkirche.jpg", Mussklprozz, 2024,
 *     CC BY-SA 4.0
 *   "Wismar-2026-09-msu-1-9292.jpg", "Wismar-2026-09-msu-1-9306.jpg",
 *     Matthias Süßen, 2026, CC BY-SA 4.0
 *   "Wismar, Blick vom Hafen auf den Ort. 4.JPG" (north front) and "Wismar,
 *     St. Georgen, Grundriss.JPG" (posted plan), Siegfried von Brilon, 2013,
 *     CC BY-SA 3.0
 *   "Wismar Georgenkirche vom Hafen.jpg", Assenmacher, cut Ulamm, 2015,
 *     CC BY-SA 4.0
 *   "Georgenkirche2.jpg", "Georgenkirche3.jpg", "Georgenkirche5.jpg",
 *     "Georgenkirche6.jpg", Ahkazemi58, 2019, CC BY-SA 4.0
 *   "Georgenkirche Wismar 2021 001.jpg", "... 002.jpg", Don-kun, 2021,
 *     CC BY-SA 4.0
 *   "2012.02.25.111926 St. Georgen Wismar.jpg" (south front),
 *     "2012.02.25.111434 ...", "2012.02.25.112811 ...", "2012.02.25.114218
 *     ...", Hermann Luyken, 2012, CC0
 *   "WismarGeorgenkirche2.jpg", LigaDue, 2019, CC BY-SA 4.0
 *
 * Measured: plan (OSM); ridges, eaves, platform, pavilion (DOM). Estimated
 * from photos scaled on those: spires, balls and vanes, gable and parapet
 * tops, windows, friezes, chapel crown. Colours: sampled from the photos,
 * pulled to the palette. Nothing is taken from a published drawing.
 *
 * Simplified: the real white eave friezes are finer; the ornament of the
 * gables and the openwork chapel crown is closed, not pierced; the brown
 * glazed doors share the copper material.
 * Doubts: the north wall of the north-west chamber (east bay) and the
 * south choir annex are only partly visible, their openings approximate;
 * the platform floor is pale paving in the orthophoto, brick here (six
 * materials); no night photo was found, so only the windows glow.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Plan (OSM, in the model frame) and heights (DOM minus 3.9 m) ==========
const CY = -0.6, HW = 6.5 // the nave's axis, its half width (the transept's too)
const CX = 5.3 // the transept's axis
const EAVE = 36.6, RIDGE = 46.2, SLOPE = (RIDGE - EAVE) / HW
const NAVE_W = -22.7, NAVE_E = 19.9
const TR_N = 27.9, TR_S = -29.1
const AISLE_N = 21.2, AISLE_S = -22.5, A_OUT = 20.8, A_IN = 28.4
const TW = -38.2, TN = 7.7, TS = -8.3, PLAT = 36.4, PARAPET = 38.6
const CH_E = 40.15, CH_EAVE = 27.8, CH_RIDGE = 37.3
const OCT = 1.62 // the corner turrets: circumradius

function build(detail: boolean) {
  const brick = new Part(), metal = new Part(), tile = new Part()
  const white = new Part(), win = new Part(), gold = new Part()
  const AN = detail ? 6 : 3 // segments per half of a pointed arch

  // ----- solids --------------------------------------------------------------
  /** A planar convex polygon wound to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) part.tri(pts[0], pts[i], pts[i + 1])
  }
  const area2 = (p: XY[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  /** Ear clipping, for outlines with shoulders or arches. */
  function ears(p0: XY[]): [XY, XY, XY][] {
    const p = area2(p0) < 0 ? [...p0].reverse() : [...p0], out: [XY, XY, XY][] = []
    const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (p.length > 3) {
      let cut = false
      for (let i = 0; i < p.length; i++) {
        const a = p[(i + p.length - 1) % p.length], b = p[i], c = p[(i + 1) % p.length]
        if (cr(a, b, c) <= 1e-9) continue
        if (p.some((q) => q !== a && q !== b && q !== c && cr(a, b, q) >= -1e-9 && cr(b, c, q) >= -1e-9 && cr(c, a, q) >= -1e-9)) continue
        out.push([a, b, c]); p.splice(i, 1); cut = true; break
      }
      if (!cut) { p.splice(0, 1) }
    }
    out.push([p[0], p[1], p[2]])
    return out
  }
  /** A closed prism: an outline in the plane across `axis`, run from lo to hi. x: (y,z); y: (x,z); z: (x,y). */
  function ext(part: Part, outline: XY[], axis: 'x' | 'y' | 'z', lo: number, hi: number, skip: 'lo' | 'hi' | null = null) {
    const p = area2(outline) < 0 ? [...outline].reverse() : outline
    const at = (q: XY, v: number): V3 => (axis === 'x' ? [v, q[0], q[1]] : axis === 'y' ? [q[0], v, q[1]] : [q[0], q[1], v])
    const dir = (q: XY, v: number): V3 => at(q, v)
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length]
      poly(part, [at(a, lo), at(b, lo), at(b, hi), at(a, hi)], dir([b[1] - a[1], a[0] - b[0]], 0))
    })
    for (const t of ears(p)) {
      if (skip !== 'lo') poly(part, t.map((q) => at(q, lo)), dir([0, 0], -1))
      if (skip !== 'hi') poly(part, t.map((q) => at(q, hi)), dir([0, 0], 1))
    }
  }
  const box = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) =>
    ext(part, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 'z', z0, z1)
  /** A closed body of revolution with n flat sides: [radius, height] from the bottom up. */
  function spin(part: Part, cx: number, cy: number, prof: XY[], n = 8, phase = Math.PI / 8) {
    const ring = ([r, z]: XY): V3[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(phase + 2 * Math.PI * i / n), cy + r * Math.sin(phase + 2 * Math.PI * i / n), z])
    for (let k = 0; k < prof.length - 1; k++) {
      const a = ring(prof[k]), b = ring(prof[k + 1])
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        if (prof[k][0] > 1e-6) part.tri(a[i], a[j], b[j])
        if (prof[k + 1][0] > 1e-6) part.tri(a[i], b[j], b[i])
      }
    }
    if (prof[0][0] > 1e-6) part.cap(ring(prof[0]), false)
    if (prof[prof.length - 1][0] > 1e-6) part.cap(ring(prof[prof.length - 1]), true)
  }

  // ----- walls ---------------------------------------------------------------
  /** A wall plane: w is the world coordinate along it (x or y), h height, d out of it. */
  function face(side: 'N' | 'S' | 'E' | 'W', at: number) {
    const sg = side === 'N' || side === 'E' ? 1 : -1, ns = side === 'N' || side === 'S'
    const P = (w: number, h: number, d = 0): V3 => (ns ? [w, at + sg * d, h] : [at + sg * d, w, h])
    const N: V3 = ns ? [0, sg, 0] : [sg, 0, 0], T: V3 = ns ? [1, 0, 0] : [0, 1, 0], mT: V3 = [-T[0], -T[1], 0]
    const quad = (part: Part, w0: number, w1: number, h0: number, h1: number, d = 0.07) =>
      poly(part, [P(w0, h0, d), P(w1, h0, d), P(w1, h1, d), P(w0, h1, d)], N)
    const head = (c: number, w: number, apex: number, d: number, n = AN, rise = 0.866): V3[] => {
      // An equilateral pointed arch (or flatter/steeper by `rise`): real arcs on the jambs.
      const R = (w / 2) * (1 + (2 * rise) ** 2) / 2, spring = apex - w * rise, pts: V3[] = []
      for (let i = 0; i <= 2 * n; i++) {
        const t = i <= n ? i / n : (2 * n - i) / n, top = Math.atan2(w * rise, R - w / 2)
        const a = top * t, x = (w / 2 - R) + R * Math.cos(a)
        pts.push(P(c + (i <= n ? -x : x), spring + R * Math.sin(a), d))
      }
      return pts
    }
    const lancet = (part: Part, c: number, w: number, h0: number, apex: number, d = 0.07, n = AN) =>
      poly(part, [P(c + w / 2, h0, d), P(c - w / 2, h0, d), ...head(c, w, apex, d, n)], N)
    const disc = (part: Part, c: number, h: number, r: number, d = 0.07, n = detail ? 16 : 10) =>
      poly(part, Array.from({ length: n }, (_, i) => P(c + r * Math.cos(2 * Math.PI * i / n), h + r * Math.sin(2 * Math.PI * i / n), d)), N)
    const half = (part: Part, c: number, h: number, r: number, d = 0.07) =>
      poly(part, Array.from({ length: 7 }, (_, i) => P(c + r * Math.cos(Math.PI * i / 6), h + r * 0.75 * Math.sin(Math.PI * i / 6), d)), N)
    /** A block on the wall; its back is against the wall. */
    const block = (part: Part, w0: number, w1: number, h0: number, h1: number, d: number, ends = true) => {
      poly(part, [P(w0, h0, d), P(w1, h0, d), P(w1, h1, d), P(w0, h1, d)], N)
      if (ends) {
        poly(part, [P(w0, h0), P(w0, h0, d), P(w0, h1, d), P(w0, h1)], mT)
        poly(part, [P(w1, h0), P(w1, h0, d), P(w1, h1, d), P(w1, h1)], T)
      }
      poly(part, [P(w0, h1), P(w1, h1), P(w1, h1, d), P(w0, h1, d)], [0, 0, 1])
      poly(part, [P(w0, h0), P(w1, h0), P(w1, h0, d), P(w0, h0, d)], [0, 0, -1])
    }
    /** A band round a pointed arch from d0 to d1 out, with its jambs. */
    const surround = (part: Part, c: number, w: number, h0: number, apex: number, t: number, d: number) => {
      const o = [P(c - w / 2 - t, h0, d), ...head(c, w + 2 * t, apex + t * 1.3, d), P(c + w / 2 + t, h0, d)]
      const i = [P(c - w / 2, h0, d), ...head(c, w, apex, d), P(c + w / 2, h0, d)]
      const back = (p: V3): V3 => [p[0] - N[0] * d, p[1] - N[1] * d, p[2]]
      const mid = P(c, (h0 + apex) / 2, 0)
      for (let k = 0; k < o.length - 1; k++) {
        poly(part, [o[k], o[k + 1], i[k + 1], i[k]], N)
        const outw: V3 = [(o[k][0] + o[k + 1][0]) / 2 - mid[0], (o[k][1] + o[k + 1][1]) / 2 - mid[1], Math.max(0, (o[k][2] + o[k + 1][2]) / 2 - (apex - w))]
        poly(part, [o[k], o[k + 1], back(o[k + 1]), back(o[k])], k === 0 || k === o.length - 2 ? [outw[0], outw[1], 0] : outw)
        poly(part, [i[k], i[k + 1], back(i[k + 1]), back(i[k])], [-outw[0], -outw[1], k === 0 || k === o.length - 2 ? 0 : -outw[2]])
      }
    }
    /** A glazed lancet. Detail: a moulded brick frame, brick mullions, a dark glazed sill. */
    const window = (c: number, w: number, h0: number, apex: number, lights = 2, tracery = false) => {
      lancet(win, c, w, h0, apex)
      const bars = detail || tracery, bw = detail ? 0.17 : 0.28
      if (bars) {
        const spring = apex - w * 0.866
        for (let k = 1; k < lights; k++) {
          const off = (k / lights - 0.5) * w, up = lights === 2 ? w * 0.62 : w * 0.5 * (1 - Math.abs(off) / w)
          block(brick, c + off - bw / 2, c + off + bw / 2, h0, spring + up, detail ? 0.17 : 0.2)
        }
      }
      if (detail) {
        surround(brick, c, w, h0, apex, 0.28, 0.24)
        block(metal, c - w / 2 - 0.3, c + w / 2 + 0.3, h0 - 0.5, h0, 0.32)
      }
    }
    /** A row of small white panels: the frieze under an eave. */
    const dentils = (w0: number, w1: number, h0: number, h1: number, pitch = 0.75, d = 0.07) => {
      const n = Math.round((w1 - w0) / pitch), p = (w1 - w0) / n
      for (let k = 0; k < n; k++) quad(white, w0 + p * (k + 0.18), w0 + p * (k + 0.82), h0, h1, d)
    }
    /** The choir's white frieze with its dark zigzag of crossed arches. */
    const zigzag = (w0: number, w1: number, h0: number, h1: number) => {
      quad(white, w0, w1, h0, h1, 0.07)
      if (!detail) return
      const n = Math.max(2, Math.round((w1 - w0) / 0.9)), p = (w1 - w0) / n, b = 0.13
      for (let k = 0; k < n; k++) for (const [a, e] of [[0, 1], [1, 0]]) {
        const x0 = w0 + p * (k + a * 0.5 + 0), x1 = w0 + p * (k + 0.5 + (e ? 0 : 0.5))
        const z0 = a ? h1 : h0, z1 = a ? h0 : h1
        poly(brick, [P(x0, z0, 0.14), P(x0 + b, z0, 0.14), P(x1, z1, 0.14), P(x1 - b, z1, 0.14)], N)
      }
    }
    /** A stepped buttress. */
    const buttress = (w0: number, w1: number, D: number, h: number) => {
      const o: XY[] = [[-0.2, 0], [D, 0], [D, h * 0.6], [D * 0.62, h * 0.6 + D * 0.5], [D * 0.62, h - D * 0.7], [0, h], [-0.2, h]]
      const prof = o.map(([d, z]): XY => [at + sg * d, z])
      ext(brick, prof, ns ? 'x' : 'y', w0, w1)
    }
    const course = (w0: number, w1: number, h: number) => { if (detail) block(metal, w0, w1, h, h + 0.35, 0.14) }
    /** A door: stepped brick reveals with dark glazed orders, the bronze leaves in the middle. */
    const portal = (c: number, w: number, h0: number, apex: number, orders: number) => {
      const step = detail ? 0.42 : 0.7
      let d = 0.07
      const n = detail ? orders * 2 : orders
      for (let k = n; k >= 1; k--) {
        lancet(k % 2 ? brick : metal, c, w + 2 * step * k * (detail ? 0.6 : 1), h0, apex + step * k * (detail ? 0.6 : 1), d)
        d += 0.07
      }
      lancet(metal, c, w, h0, apex, d)
      if (detail) quad(win, c - w / 2 + 0.3, c + w / 2 - 0.3, apex - w * 1.15, apex - w * 0.72, d + 0.07)
    }
    return { P, N, quad, lancet, disc, half, block, surround, window, dentils, zigzag, buttress, course, portal, head }
  }

  /** A gabled body with its roof: along x or y, centre c, half width hw. The roof is a closed shell over it. */
  function gabled(axis: 'x' | 'y', c: number, hw: number, lo: number, hi: number, eave: number, ridge: number, roof: Part, over = 0.4) {
    const s = (ridge - eave) / hw, t = 0.45
    ext(brick, [[c - hw, 0], [c + hw, 0], [c + hw, eave], [c, ridge], [c - hw, eave]], axis, lo, hi)
    const e = hw + over, z = eave - s * over
    for (const g of [-1, 1]) ext(roof, [[c, ridge], [c, ridge + t], [c + g * e, z + t], [c + g * e, z]], axis, lo, hi)
  }
  /** A lean-to along x: from the outer wall yo up to the inner wall yi. */
  function leanTo(x0: number, x1: number, yo: number, yi: number, zo: number, zi: number, roof: Part, over = 0.35, base = 0) {
    const g = Math.sign(yi - yo), s = (zi - zo) / Math.abs(yi - yo)
    ext(brick, [[yo, base], [yi, base], [yi, zi], [yo, zo]], 'x', x0, x1)
    ext(roof, [[yi + g * 0.1, zi + s * 0.1], [yi + g * 0.1, zi + s * 0.1 + 0.4], [yo - g * over, zo - s * over + 0.4], [yo - g * over, zo - s * over]], 'x', x0, x1)
  }

  // ===== Nave, transept and the high bay east of the crossing ================
  gabled('x', CY, HW, NAVE_W + 0.3, NAVE_E - 0.3, EAVE, RIDGE, metal)
  gabled('y', CX, HW, TR_S + 0.3, TR_N - 0.3, EAVE, RIDGE, metal)
  // The west gable over the tower, with its shoulders.
  const gableLine = (c: number, hw: number, foot: number, step: number, apex: number, knob: number): XY[] => {
    const r = (z: number) => hw * (1 - (z - step) / (apex - step)) // half width on the rake
    const out: XY[] = [[hw, foot], [hw, step], [r(step + 0.1), step + 0.1], [knob, apex - knob * (apex - step) / hw], [knob, apex + 0.9]]
    return [...out.map(([x, z]): XY => [c + x, z]), ...out.reverse().map(([x, z]): XY => [c - x, z])]
  }
  ext(brick, gableLine(CY, HW + 0.6, EAVE - 2, EAVE + 0.7, RIDGE + 0.9, 0.6), 'x', NAVE_W, NAVE_W + 0.8)
  // The east gable: two rows of white lancets, a stepped rake and a crenellated crown.
  ext(brick, gableLine(CY, HW + 0.6, EAVE - 2, EAVE + 0.7, RIDGE + 0.9, 0.75), 'x', NAVE_E - 0.8, NAVE_E)
  const gE = face('E', NAVE_E)
  for (const [o, h] of [[-3.8, 39.2], [-1.95, 39.9], [0, 39.9], [1.95, 39.9], [3.8, 39.2]]) gE.lancet(white, CY + o, 1.15, 37.0, h)
  for (const [o, h] of [[-1.75, 43.6], [0, 45.3], [1.75, 43.6]]) gE.lancet(white, CY + o, 1.05, 40.9, h)
  gE.block(brick, CY - 5.0, CY + 5.0, 36.2, 36.5, 0.15)
  if (detail) {
    gE.block(brick, CY - 4.1, CY + 4.1, 40.3, 40.6, 0.15)
    for (const g of [-1, 1]) {
      for (let k = 0; k < 8; k++) { const z = 37.8 + k * 1.08, r = (HW + 0.45) * (1 - (z - EAVE - 0.7) / (RIDGE + 0.5 - EAVE)); box(brick, NAVE_E - 0.6, NAVE_E - 0.15, CY + g * r - 0.2, CY + g * r + 0.2, z - 0.5, z + 0.45) }
      gE.disc(white, CY + g * 3.1, 41.6, 0.32)
      box(brick, NAVE_E - 0.7, NAVE_E - 0.1, CY + g * 0.55 - 0.18, CY + g * 0.55 + 0.18, 48, 48.9)
      // The glazed corner buttress stumps over the choir roof.
      gE.buttress(CY + g * 6.1 - 0.6, CY + g * 6.1 + 0.6, 1.0, 35.5)
    }
  }
  // Clerestory windows and pilasters.
  for (const [side, y] of [['N', CY + HW], ['S', CY - HW]] as ['N' | 'S', number][]) {
    const f = face(side, y)
    for (const x of [-18.9, -11.8, -4.8, 15.8]) f.window(x, 2.2, 29.4, 34.9, 3)
    for (const x of [-15.3, -8.3]) f.block(brick, x - 0.6, x + 0.6, 26, 36, 0.5)
    if (detail) { f.dentils(-22, -1.6, 35.35, 35.85); f.dentils(12.3, 19.5, 35.35, 35.85) }
  }

  // The transept's long sides: lancets and the white roundels under the eaves.
  // Offsets run from the nave wall outwards.
  const arms: { side: 'E' | 'W'; g: 1 | -1; lights: [number, number][]; blind: number[]; discs: number[]; moons: number[] }[] = [
    { side: 'W', g: -1, lights: [[4.7, 34.9], [18.2, 32.9]], blind: [12.6], discs: [8.2, 10.8, 13.7, 16.4, 19.2], moons: [8.2, 10.8, 15.9] },
    { side: 'W', g: 1, lights: [[4.8, 33.0], [12.0, 33.0], [17.6, 33.0]], blind: [], discs: [2.3, 7.4, 10, 12.6, 15.2, 17.8], moons: [] },
    { side: 'E', g: -1, lights: [[4.2, 33.0], [11.2, 33.0], [17.6, 33.0]], blind: [], discs: [7.0, 9.6, 12.2, 14.8, 17.4], moons: [7.7, 14.4] },
    { side: 'E', g: 1, lights: [[4.4, 33.0], [12.4, 33.0], [17.4, 33.0]], blind: [], discs: [1.8, 7.0, 9.6, 12.2, 14.8, 17.6], moons: [] },
  ]
  for (const a of arms) {
    const f = face(a.side, a.side === 'E' ? CX + HW : CX - HW), y0 = a.g > 0 ? CY + HW : CY - HW, y = (o: number) => y0 + a.g * o
    for (const [o, apex] of a.lights) f.window(y(o), 2.0, 28.4, apex, 3)
    for (const o of a.blind) if (detail) { f.surround(brick, y(o), 2.3, 25.8, 32.8, 0.3, 0.2) }
    for (const o of a.discs) { f.disc(white, y(o), 34.45, 0.72); if (detail) ringOn(f, y(o), 34.45, 0.72, 0.98, 0.16) }
    if (detail) {
      for (const o of a.moons) f.half(white, y(o), 32.5, 0.72)
      const [p, q] = [y(0.3), y(19.0)]
      f.dentils(Math.min(p, q), Math.max(p, q), 35.55, 35.95)
      // The tall blind panel under the last window, down to the aisle.
      f.surround(brick, y(17.8), 2.0, 4.5 + (a.side === 'E' ? 1 : 0), 27.4, 0.25, 0.14)
    }
  }
  function ringOn(f: ReturnType<typeof face>, c: number, h: number, r0: number, r1: number, d: number, part: Part = brick, n = 16) {
    for (let i = 0; i < n; i++) {
      const u = 2 * Math.PI * i / n, v = 2 * Math.PI * (i + 1) / n
      const q = (r: number, a: number, e: number) => f.P(c + r * Math.cos(a), h + r * Math.sin(a), e)
      poly(part, [q(r0, u, d), q(r1, u, d), q(r1, v, d), q(r0, v, d)], f.N)
      const m = (u + v) / 2, T = f.P(1, 0), O = f.P(0, 0), out: V3 = [(T[0] - O[0]) * Math.cos(m), (T[1] - O[1]) * Math.cos(m), Math.sin(m)]
      poly(part, [q(r1, u, 0), q(r1, v, 0), q(r1, v, d), q(r1, u, d)], out)
      poly(part, [q(r0, u, 0), q(r0, v, 0), q(r0, v, d), q(r0, u, d)], [-out[0], -out[1], -out[2]])
    }
  }

  // ----- The transept's two fronts between their octagonal turrets -----------
  for (const north of [true, false]) {
    const y = north ? TR_N : TR_S, f = face(north ? 'N' : 'S', y), g = north ? 1 : -1
    const foot = north ? 40.6 : 39.6, apex = north ? 47.4 : 47.2
    const half: XY[] = [[6.4, 0], [6.4, foot], [5.2, foot], [5.2, foot + 1.4], [4.5, foot + 1.4], [4.5, foot + 0.5], [2.9, 43.5], [2.9, 44.8], [2.3, 44.8], [2.3, 44.3], [0.5, apex - 0.6], [0.5, apex + 0.8]]
    const line: XY[] = [...half.map(([x, z]): XY => [CX + x, z]), ...[...half].reverse().map(([x, z]): XY => [CX - x, z])]
    ext(brick, line, 'y', Math.min(y, y - g * 0.9), Math.max(y, y - g * 0.9))
    // The great window.
    if (north) f.window(CX, 4.3, 13.4, 34.4, 4, true)
    else f.window(CX, 4.1, 13.9, 34.0, 4, true)
    if (detail) for (let z = 17; z < 30; z += 3.2) for (let k = 0; k < 4; k++) { const w = north ? 4.3 : 4.1, l = CX - w / 2 + k * w / 4; f.block(brick, l + 0.1, l + w / 4 - 0.1, z, z + 0.12, 0.15) }
    // Portal, at the ground of its side.
    f.portal(CX, 2.5, north ? 2.2 : 2.3, north ? 7.4 : 7.6, 2)
    if (detail) { f.block(brick, CX - 2.6, CX + 2.6, 0, north ? 2.0 : 2.25, 0.9); f.course(CX - 4.9, CX + 4.9, 12.3); f.course(CX - 4.9, CX - 2.6, 20.3); f.course(CX + 2.6, CX + 4.9, 20.3) }
    // The twin wheels: white petals, dark spokes.
    const zc = north ? 42.0 : 40.7, r = 1.28
    for (const s of [-1, 1]) {
      const c = CX + s * 1.5
      f.disc(metal, c, zc, r + 0.14, 0.07, detail ? 24 : 12)
      const n = detail ? 12 : 8
      for (let k = 0; k < n; k++) {
        const a = 2 * Math.PI * (k + 0.5) / n, h = Math.PI / n * 0.8
        const q = (rr: number, b: number) => f.P(c + rr * Math.cos(b), zc + rr * Math.sin(b), 0.14)
        poly(white, [q(0.28, a - h * 0.7), q(r, a - h * 0.86), q(r * 1.02, a), q(r, a + h * 0.86), q(0.28, a + h * 0.7)], f.N)
      }
      f.disc(white, CX + s * (north ? 4.0 : 3.7), north ? 34.1 : 33.7, north ? 0.62 : 0.78)
      if (!north) f.half(white, CX + s * 3.7, 31.7, 0.78)
    }
    if (north) {
      // The white lozenge field, the little door in its middle.
      for (const s of [-1, 1]) {
        const [w0, w1] = s < 0 ? [CX - 4.9, CX - 0.75] : [CX + 0.75, CX + 4.9]
        f.quad(white, w0, w1, 36.8, 39.6)
        const n = 3, p = (w1 - w0) / n, b = detail ? 0.14 : 0.2
        for (let k = 0; k < n; k++) for (const up of [0, 1]) {
          const x0 = w0 + p * k, x1 = x0 + p, [za, zb] = up ? [36.8, 39.6] : [39.6, 36.8], d = 0.14 + up * 0.07
          poly(brick, [f.P(x0, za, d), f.P(x0 + b, za, d), f.P(x1, zb, d), f.P(x1 - b, zb, d)], f.N)
        }
      }
      f.lancet(metal, CX, 0.75, 36.9, 39.0)
      detail ? f.dentils(CX - 4.9, CX + 4.9, 39.95, 40.4, 0.6) : f.quad(white, CX - 4.9, CX + 4.9, 39.95, 40.35)
      f.disc(white, CX, 45.9, 0.72)
    } else {
      for (const z of [35.6, 38.2]) detail ? f.dentils(CX - 4.9, CX + 4.9, z, z + 0.5, 0.7) : f.quad(white, CX - 4.9, CX + 4.9, z, z + 0.4)
      f.lancet(metal, CX, 0.75, 38.7, 40.2, 0.21)
    }
    // The dark glazed ornament over the wheels, its row of little white arches.
    const zo = north ? 43.65 : 42.5
    f.quad(metal, CX - 1.75, CX + 1.75, zo, zo + 0.4)
    for (let k = 0; k < (detail ? 6 : 0); k++) f.lancet(white, CX - 1.6 + (k + 0.5) * 3.2 / 6, 0.34, zo + 0.5, zo + 1.1, 0.07, 3)
    if (!detail) f.quad(white, CX - 1.6, CX + 1.6, zo + 0.5, zo + 1.0)
    if (!north) { f.quad(metal, CX - 1.2, CX + 1.2, zo + 1.4, zo + 2.1); if (detail) f.quad(metal, CX - 0.8, CX + 0.8, zo + 2.6, zo + 3.1) }
    // The turrets and their bell-cast copper spires.
    for (const x of [CX - HW - 0.05, CX + HW + 0.05]) {
      spin(brick, x, y, [[OCT + 0.12, 0], [OCT + 0.12, 20.3], [OCT, 20.4], [OCT, 40.6]])
      spin(metal, x, y, [[OCT + 0.1, 20.2], [OCT + 0.3, 20.3], [OCT + 0.3, 20.7], [OCT + 0.02, 20.9]])
      if (detail) for (const z of [4.6, 12.3]) spin(metal, x, y, [[OCT + 0.14, z], [OCT + 0.3, z + 0.1], [OCT + 0.3, z + 0.35], [OCT + 0.14, z + 0.6]])
      spin(white, x, y, [[OCT - 0.1, 35.65], [OCT + 0.1, 35.65], [OCT + 0.1, 36.1], [OCT - 0.1, 36.1]])
      spin(metal, x, y, detail
        ? [[OCT + 0.1, 40.45], [OCT + 0.4, 40.6], [OCT + 0.4, 40.75], [1.45, 41.6], [1.08, 42.8], [0.82, 44.4], [0.5, 48.2], [0.09, 53.4]]
        : [[OCT + 0.1, 40.45], [OCT + 0.4, 40.7], [1.4, 41.8], [0.86, 44.2], [0.12, 53.4]])
      spin(gold, x, y, [[0.05, 53.2], [0.42, 53.7], [0.42, 54.0], [0.05, 54.5]], detail ? 8 : 6)
      if (detail) { box(gold, x - 0.06, x + 0.06, y - 0.06, y + 0.06, 54.3, 56); box(gold, x - 0.5, x + 0.5, y - 0.05, y + 0.05, 55.3, 55.8) }
      if (detail) { const fx = face(x < CX ? 'W' : 'E', x < CX ? x - OCT * 0.924 : x + OCT * 0.924); for (const z of [23.5, 27, 30.5, 34, 38]) fx.quad(metal, y - 0.17, y + 0.17, z, z + 0.9); for (const z of [23.5, 27, 30.5, 38]) face(north ? 'N' : 'S', y + g * OCT * 0.924).quad(metal, x - 0.17, x + 0.17, z, z + 0.9) }
    }
  }

  // ===== The ridge turret, over the bay east of the crossing =================
  {
    const x = 11.8, y = CY, r = 1.28
    spin(metal, x, y, [[r, 43], [r, 46.5], [r + 0.35, 46.8], [r + 0.35, 47.1], [r, 47.2]])
    if (detail) {
      for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; spin(metal, x + 1.12 * Math.cos(a), y + 1.12 * Math.sin(a), [[0.19, 47.1], [0.17, 51.6], [0, 52.4]], 4, a) }
      spin(metal, x, y, [[0.45, 47.1], [0.45, 50]], 6)
      for (let k = 0; k < 8; k++) {
        // A gablet over each opening.
        const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a), q = (d: number, t: number, z: number): V3 => [x + d * c - t * s, y + d * s + t * c, z]
        const A = q(1.4, -0.56, 49.6), B = q(1.4, 0.56, 49.6), C = q(1.4, 0, 51.8), I = q(0.4, -0.56, 49.6), J = q(0.4, 0.56, 49.6), K = q(0.4, 0, 51.8)
        poly(metal, [A, B, C], [c, s, 0]); poly(metal, [A, C, K, I], [s, -c, 0.4]); poly(metal, [B, C, K, J], [-s, c, 0.4]); poly(metal, [A, B, J, I], [0, 0, -1])
        spin(gold, x + 1.12 * Math.cos(a + Math.PI / 8), y + 1.12 * Math.sin(a + Math.PI / 8), [[0, 52.25], [0.17, 52.45], [0, 52.65]], 4)
      }
    } else spin(metal, x, y, [[r - 0.2, 47.1], [r - 0.2, 49.6], [r + 0.25, 49.8], [0.8, 52]])
    spin(metal, x, y, [[1.2, 49.5], [0.8, 52], [0.1, 59.4]])
    spin(gold, x, y, [[0.05, 59.2], [0.42, 59.7], [0.42, 60.0], [0.05, 60.5]], detail ? 8 : 6)
    if (detail) { box(gold, x - 0.06, x + 0.06, y - 0.06, y + 0.06, 60.3, 62); box(gold, x - 0.6, x + 0.6, y - 0.05, y + 0.05, 61.2, 61.8) }
  }

  // ===== Aisles under their copper lean-tos ==================================
  for (const [yo, yi, side] of [[AISLE_N, CY + HW - 0.2, 'N'], [AISLE_S, CY - HW + 0.2, 'S']] as [number, number, 'N' | 'S'][]) {
    leanTo(NAVE_W, CX - HW + 0.3, yo, yi, A_OUT, A_IN, metal)
    leanTo(CX + HW - 0.3, NAVE_E + 0.3, yo, yi, A_OUT, A_IN, metal)
    const f = face(side, yo)
    for (const c of [-19.1, -12.0, -4.9, 15.9]) for (const o of [-1.4, 1.4]) {
      f.window(c + o, 1.75, 5.4, 18.7, 3)
      if (detail) moon(f, c + o, 1.75, 18.7)
    }
    if (detail) { f.dentils(-22.4, -1.6, 19.75, 20.15, 0.5); f.dentils(13.6, 19.8, 19.75, 20.15, 0.5) }
    f.course(-22.6, -1.4, 4.1)
  }
  /** The whitewashed soffit that shows as a crescent over the aisle lancets. */
  function moon(f: ReturnType<typeof face>, c: number, w: number, apex: number) {
    const a = f.head(c, w, apex, 0.3), b = f.head(c, w, apex - 0.34, 0.3)
    for (let k = AN; k < 2 * AN; k++) poly(white, [a[k], a[k + 1], b[k + 1], b[k]], f.N)
    for (let k = 0; k < AN; k++) poly(white, [a[k], a[k + 1], b[k + 1], b[k]], f.N)
  }
  face('E', NAVE_E + 0.3).window(-19.4, 2.3, 5.6, 17.6, 3)

  // ===== The west tower stump ================================================
  box(brick, TW, NAVE_W + 0.2, TS, TN, 0, PLAT)
  const T = 0.9
  const merlons: XY[] = [[0, 0.27], [0.42, 0.6], [0.74, 1]]
  for (const side of ['N', 'S', 'W'] as const) {
    const [a, b] = side === 'W' ? [TS, TN] : [TW, NAVE_W + 0.2], L = b - a
    const put = (u: number, v: number, z0: number, z1: number, t0 = 0, t1 = T) => {
      if (side === 'W') box(brick, TW + t0, TW + t1, u, v, z0, z1)
      else if (side === 'N') box(brick, u, v, TN - t1, TN - t0, z0, z1)
      else box(brick, u, v, TS + t0, TS + t1, z0, z1)
    }
    // The corner merlons belong to the west side; the long sides start behind them.
    const s0 = side === 'W' ? a : a + T
    put(s0, b, PLAT - 0.1, 36.95)
    merlons.forEach(([p, q]) => put(Math.max(s0, a + p * L), a + q * L, 36.9, PARAPET))
    if (detail) for (const m of [0.27 + 0.05, 0.27 + 0.1, 0.6 + 0.047, 0.6 + 0.093]) put(a + m * L - 0.16, a + m * L + 0.16, 36.9, PARAPET - 0.15, 0.1, 0.8)
    const f = face(side, side === 'W' ? TW : side === 'N' ? TN : TS)
    f.block(white, a, b, 35.05, 35.55, 0.1)
    if (detail) {
      f.block(metal, a, b, 35.6, 35.8, 0.18)
      const n = Math.round(L / 0.62)
      for (let k = 0; k < n; k++) f.lancet(brick, a + (k + 0.5) * L / n, 0.26, 35.05, 35.5, 0.17, 2)
    }
  }
  box(brick, NAVE_W - 0.7, NAVE_W + 0.2, TS + T, TN - T, PLAT - 0.1, 37.4)
  // The viewing platform's glazed pavilion.
  box(metal, -33.9, -26.8, -5.0, 4.9, PLAT - 0.1, 40.7)
  box(white, -34.15, -26.55, -5.25, 5.15, 40.7, 40.95)
  for (const [side, at, a, b] of [['W', -33.9, -5, 4.9], ['E', -26.8, -5, 4.9], ['S', -5, -33.9, -26.8]] as ['W' | 'E' | 'N' | 'S', number, number, number][]) {
    const f = face(side, at), n = detail ? 6 : 3, p = (b - a) / n
    for (let k = 0; k < n; k++) f.quad(win, a + p * k + 0.18, a + p * (k + 1) - 0.18, PLAT + 0.5, 40.4)
  }
  // The flanking chambers under steep tiled lean-tos; their west walls run up with the roof.
  leanTo(TW + 0.6, NAVE_W - 0.4, 18.1, TN - 0.2, 20.2, 30.8, tile)
  leanTo(TW + 0.6, NAVE_W - 0.4, -19.3, TS + 0.2, 20.2, 30.8, tile)
  for (const [yo, yi] of [[18.1, TN - 0.1], [-19.3, TS + 0.1]]) for (const [x0, x1] of [[TW, TW + 0.7], [NAVE_W - 0.45, NAVE_W + 0.1]])
    ext(brick, [[yo, 0], [yi, 0], [yi, 31.7], [yo, 21.0]], 'x', x0, x1)
  const W = face('W', TW), wN = face('N', 18.1), wS = face('S', -19.3)
  W.lancet(metal, 0, 2.2, 27.6, 33.6)
  W.window(0, 2.6, 10.4, 16.8, 3)
  W.window(12.6, 3.0, 4.6, 17.6, 4)
  W.window(-13.4, 3.0, 4.6, 17.6, 4)
  W.portal(0, 1.9, 0.6, 5.0, 1)
  if (detail) { W.surround(brick, 0, 2.2, 27.6, 33.6, 0.3, 0.2); W.surround(brick, 0, 3.8, 8.6, 25.0, 0.3, 0.16); W.course(-17.8, -2.0, 3.6); W.course(2.0, 16.4, 3.6) }
  wN.window(-34.4, 2.3, 6.6, 18.0, 3)
  wN.portal(-34.4, 1.5, 0.6, 4.4, 1)
  for (const x of [-33.9, -26.9]) wS.window(x, 2.3, 4.9, 18.2, 3)
  if (detail) { wS.dentils(-36.7, -23.1, 19.1, 19.6, 0.6); wN.dentils(-36.7, -26.4, 19.1, 19.6, 0.6) }
  W.buttress(16.5, 17.9, 1.5, 19.5); W.buttress(-19.3, -17.9, 1.5, 19.5)
  for (const [a, b] of [[-38.1, -36.8], [-31.1, -29.8]]) wN.buttress(a, b, 1.8, 19)
  for (const [a, b] of [[-38.0, -36.7], [-30.7, -29.4]]) wS.buttress(a, b, 1.7, 19)
  box(brick, -26.3, NAVE_W - 0.1, 17.5, 19.3, 0, 19.2)

  // ===== The choir ===========================================================
  gabled('x', CY, HW, NAVE_E - 0.4, CH_E - 0.4, CH_EAVE, CH_RIDGE, tile)
  ext(brick, gableLine(CY, HW + 0.6, 0, CH_EAVE + 1.4, CH_RIDGE + 0.8, 0.55), 'x', CH_E - 0.7, CH_E)
  {
    const f = face('E', CH_E)
    for (const o of [-1.75, 1.75]) f.window(CY + o, 2.5, 6.4, 22.4, 3, true)
    f.disc(white, CY, 24.3, 1.4, 0.07, detail ? 20 : 12)
    if (detail) ringOn(f, CY, 24.3, 1.4, 1.75, 0.18)
    f.zigzag(CY - 5.0, CY + 5.0, 27.3, 28.2)
    f.block(metal, CY - 6.2, CY + 6.2, 28.5, 28.8, 0.16)
    // Six blind lancets climbing with the gable, two roundels over them.
    for (const g of [-1, 1]) {
      for (const [o, h] of [[0.95, 34.2], [2.65, 33.2], [4.35, 31.2]]) {
        f.lancet(tile, CY + g * o, 1.0, 29.2, h)
        if (detail) f.surround(brick, CY + g * o, 1.0, 29.2, h, 0.16, 0.2)
      }
      f.disc(white, CY + g * 0.95, 35.1, 0.4)
    }
    // The twin buttresses.
    f.buttress(3.6, 5.2, 1.7, 26.5); f.buttress(-6.5, -4.9, 1.7, 26.5)
    f.course(-12, -6.6, 5.4); f.course(5.3, 16.9, 5.4)
    if (detail) { box(gold, CH_E - 0.45, CH_E - 0.31, CY - 0.07, CY + 0.07, 39.0, 41.2); box(gold, CH_E - 0.44, CH_E - 0.32, CY - 0.6, CY + 0.6, 40.1, 40.3) }
  }
  for (const [side, y, g] of [['N', CY + HW, 1], ['S', CY - HW, -1]] as ['N' | 'S', number, 1 | -1][]) {
    const f = face(side, y)
    for (const x of [23.2, 29.4, 35.8]) f.window(x, 2.5, 21.0, 26.2, 3)
    // Shed dormers on the tiles.
    for (const x of [25, 30, 35]) {
      const s = (CH_RIDGE - CH_EAVE) / HW, at = (d: number) => CH_RIDGE + 0.45 - s * d
      const p = (d: number): number => CY + g * d
      ext(tile, [[p(5.6), at(5.6) - 0.3], [p(5.6), at(5.6) + 0.75], [p(3.4), at(3.4) + 0.12], [p(3.4), at(3.4) - 0.3]], 'x', x - 0.9, x + 0.9)
      face(side, p(5.6)).quad(metal, x - 0.75, x + 0.75, at(5.6) + 0.05, at(5.6) + 0.6)
    }
  }
  // South aisle, its low annex by the transept, the north aisle.
  leanTo(NAVE_E, CH_E - 0.5, -12.4, CY - HW + 0.2, 16.0, 20.0, metal)
  ext(brick, [[-12.4, 0], [-7, 0], [-7, 20.9], [-12.4, 16.9]], 'x', CH_E - 0.6, CH_E - 0.1)
  leanTo(NAVE_E - 0.1, 26.4, -16.4, -12.3, 13.4, 15.3, metal)
  leanTo(NAVE_E + 0.15, CH_E - 0.5, 10.9, CY + HW - 0.2, 17.9, 20.6, metal, 0.5)
  ext(brick, [[10.8, 0], [5.8, 0], [5.8, 21.4], [10.8, 18.6]], 'x', CH_E - 0.6, CH_E - 0.1)
  {
    const s = face('S', -12.4), an = face('S', -16.4), e = face('E', CH_E - 0.1), ae = face('E', 26.4)
    s.window(28.6, 2.2, 7.9, 13.6, 2)
    s.portal(28.6, 1.3, 3.7, 6.4, 1)
    if (detail) s.surround(brick, 35.6, 3.2, 3.6, 13.0, 0.35, 0.18)
    s.zigzag(26.6, 30.7, 14.4, 15.2); s.zigzag(33.1, 38.2, 14.4, 15.2)
    an.window(23.2, 2.4, 5.8, 11.8, 3)
    if (!detail) ae.lancet(win, -14.6, 1.1, 6, 11) ; else ae.window(-14.6, 1.1, 6, 11, 1)
    e.window(-9.8, 2.1, 5.9, 13.0, 2); e.zigzag(-12.2, -7.7, 13.9, 14.8)
    e.window(8.0, 2.1, 5.9, 13.0, 2); e.zigzag(6.5, 10.6, 13.9, 14.8)
  }
  // Flying buttresses: a pier at the aisle wall, a half arch to the clerestory.
  const flyer = (x0: number, x1: number, g: 1 | -1, pier0: number, pier1: number, zTop: number, base: number) => {
    const yi = CY + g * (HW - 0.1), y0 = CY + g * pier0, y1 = CY + g * pier1 // pier from y0 (inner) to y1 (outer)
    ext(brick, [[y0, 0], [y1, 0], [y1, base], [y1 - g * 0.35, base + 0.8], [y1 - g * 0.35, zTop - 0.6], [y0, zTop]], 'x', x0, x1)
    const n = detail ? 8 : 4, span = Math.abs(y0 - yi)
    // A quarter arch: it springs upright from the pier and flattens against the clerestory.
    const low: XY[] = Array.from({ length: n + 1 }, (_, i): XY => { const a = (Math.PI / 2) * i / n; return [y0 - g * span * (1 - Math.cos(a)), zTop - 2.4 + 3.7 * Math.sin(a)] })
    const inset = 0.12
    ext(brick, [...low, [yi, zTop + 3.6], [y0, zTop - 0.05]], 'x', x0 + inset, x1 - inset)
    ext(metal, [[yi - g * 0.1, zTop + 3.55], [yi - g * 0.1, zTop + 3.8], [y0 + g * 0.1, zTop + 0.15], [y0 + g * 0.1, zTop - 0.1]], 'x', x0 - 0.1, x1 + 0.1)
  }
  for (const [a, b] of [[25.1, 26.25], [31.2, 32.6], [38.5, 39.95]]) flyer(a, b, -1, 11.9, 14.1, 20.6, 9.5)
  for (const [a, b] of [[27.1, 28.15], [32.2, 33.4], [38.6, 39.95]]) flyer(a, b, 1, 10.4, 11.6, 20.6, 9.5)

  // ===== North-east: the tracery chapel, the link, the gabled chapel =========
  {
    const x0 = 31.7, x1 = 40.2, y1 = 17.2, yb = 10.9, C = 15.2
    box(brick, x0, x1, yb - 0.6, y1, 0, C)
    ext(metal, [[x0 - 0.2, yb - 0.6], [x1 + 0.2, yb - 0.6], [x1 + 0.2, y1 + 0.2], [x0 - 0.2, y1 + 0.2]], 'z', C, C + 0.4)
    box(metal, x0 + 0.7, x1 - 0.7, yb - 0.5, y1 - 0.7, C + 0.3, 17.6)
    const N = face('N', y1), E = face('E', x1)
    for (const x of [34.3, 37.6]) N.window(x, 2.1, 7.4, 13.8, 3)
    N.lancet(white, 33.3, 2.0, 3.2, 6.6, 0.07); N.lancet(metal, 33.3, 1.4, 3.2, 6.2, 0.14)
    E.window(14.2, 2.1, 6.5, 13.6, 3)
    N.course(34.6, x1, 5.4)
    // The crown: white blind panels under openwork gablets, pinnacles between them.
    const crown = (f: ReturnType<typeof face>, axis: 'x' | 'y', a: number, b: number, n: number, at: number) => {
      const p = (b - a) / n
      for (let k = 0; k < n; k++) {
        const l = a + p * k + 0.2, r = a + p * (k + 1) - 0.2, m = (l + r) / 2
        // The gablet wall, closed, 0.35 m thick, set 0.15 m back.
        ext(brick, [[l, C + 0.3], [r, C + 0.3], [r, 18.7], [m, 21.0], [l, 18.7]], axis === 'x' ? 'y' : 'x', at - 0.5, at - 0.15)
        const fr = face(axis === 'x' ? 'N' : 'E', at - 0.15), hw = (r - l) / 2 - 0.28
        for (const s of [-1, 1]) fr.lancet(white, m + s * hw * 0.53, hw * 0.82, C + 0.6, 18.3)
        fr.lancet(metal, m, 1.2, 18.5, 20.1)
        if (detail) { fr.surround(brick, m, hw * 1.9, C + 0.6, 19.2, 0.16, 0.3); fr.disc(brick, m, 19.2, 0.22, 0.14, 8) }
      }
    }
    crown(N, 'x', x0 + 0.2, x1 - 0.2, 3, y1)
    crown(E, 'y', yb, y1 - 0.2, 2, x1)
    const pr = detail ? 0.4 : 0.5 // pinnacles: half the diagonal
    const pins: XY[] = []
    for (let k = 0; k <= 3; k++) pins.push([x0 + 0.3 + (x1 - x0 - 0.6) * k / 3, y1 - 0.3])
    pins.push([x1 - 0.3, (yb + y1) / 2], [x1 - 0.3, yb])
    for (const [x, y] of pins) {
      spin(brick, x, y, [[pr, C + 0.3], [pr, 21.0]], 4, Math.PI / 4)
      spin(metal, x, y, [[pr + 0.1, 20.95], [pr + 0.1, 21.1], [0, 22.5]], 4, Math.PI / 4)
    }
    // A buttress at the corner, the link with its two segmental windows.
    N.buttress(x1 - 1.1, x1 - 0.1, 0.9, 12.5)
    leanTo(26.7, x0 + 0.2, 16.9, yb - 0.2, 11.4, 14.6, metal, 0.2)
    const l = face('N', 16.9)
    for (const z of [3.9, 7.6]) detail ? l.window(29.4, 1.8, z, z + 2.7, 3) : l.lancet(win, 29.4, 1.8, z, z + 2.7)
    // The two-storey chapel, its gable to the street.
    const cx = 23.45, hw = 3.55
    gabled('y', cx, hw, 9, 20.8, 22.6, 27.4, tile, 0.3)
    ext(brick, gableLine(cx, hw + 0.2, 0, 23.2, 28.0, 0.45), 'y', 20.55, 21.1)
    const n = face('N', 21.1), e = face('E', cx + hw)
    for (const o of [-1.35, 1.35]) { n.window(cx + o, 1.8, 10.2, 19.6, 2); n.window(cx + o, 1.7, 5.4, 8.6, 2) }
    n.lancet(white, cx, 1.15, 23.1, 26.4)
    for (const g of [-1, 1]) n.lancet(white, cx + g * 1.6, 0.95, 23.1, 24.8)
    n.block(white, cx - hw + 0.2, cx + hw - 0.2, 22.2, 22.5, 0.1)
    e.window(19.0, 1.9, 10.2, 19.4, 2); e.window(19.0, 1.9, 5.2, 8.4, 2)
    n.buttress(cx + hw - 1.0, cx + hw - 0.1, 0.8, 20.5)
    n.course(cx - hw + 0.4, cx + hw - 1.1, 9.0)
    const q = (27.4 - 22.6) / hw
    ext(tile, [[cx + 2.6, 27.8 - q * 2.6 - 0.2], [cx + 2.6, 27.8 - q * 2.6 + 0.9], [cx + 1.0, 27.8 - q * 1.0 + 0.1], [cx + 1.0, 27.8 - q - 0.3]], 'y', 17.2, 19.0)
    face('E', cx + 2.6).quad(win, 17.4, 18.8, 27.8 - q * 2.6 + 0.1, 27.8 - q * 2.6 + 0.75)
  }

  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: brick, material: finish('wismar-brick', 0xa87461) },
    { part: metal, material: finish('dark-copper', 0x756d6a) },
    { part: tile, material: finish('clay-tile', 0xb8674e) },
    { part: white, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: gold, material: finish('gilt', 0xd9b45a, 0.5) },
  ]
  return parts
}

if (import.meta.main) {
  const id = 'wismar-georgenkirche'
  await Bun.write(`models/${id}.glb`, writeGlb(id, build(false)))
  await Bun.write(`models/${id}.detail.glb`, writeGlb(id, build(true)))
}
