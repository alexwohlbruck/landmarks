/**
 * St. Nikolai, Wismar: the brick Gothic basilica of the sailors and
 * fishermen, begun 1381, its tower finished 1487, part of the UNESCO site
 * "Historic Centres of Stralsund and Wismar": original procedural geometry,
 * CC0-1.0. bun generators/wismar-nikolaikirche.ts
 * Writes models/wismar-nikolaikirche.glb (Low) and
 * models/wismar-nikolaikirche.detail.glb (High).
 *
 * Model frame: x along the church's axis to the east, y north, z up, metres;
 * bearing 357 (the axis runs 3.0 degrees north of east, from the long walls
 * of OSM way/44440156). Origin = that outline's centroid, 11.465659 E,
 * 53.895593 N. y = 0 is the ground at the south-west corner (3.1 m a.s.l.).
 *
 * What makes it St. Nikolai, and how each is drawn
 * 1. The steep basilica: a nave roof 48 m up on a clerestory of seven tall
 *    windows a side, over broad lean-to aisles at 19-28 m.
 * 2. The flying buttresses: seven a side and four round the apse, each an
 *    arch from the clerestory to a pier standing out of the aisle roof.
 * 3. The west tower, 64 m, with two belfry storeys and, since the storm of
 *    1703 threw down the spire, a low saddle roof lying across the axis:
 *    white gables under a dark brick lattice, rosettes on the south, rings
 *    and two wheels on the north, a ball on each end of the ridge.
 * 4. The south transept's show gable of glazed brick: two rows of figures,
 *    white cross friezes, the twelve-spoked blind rosette with its sun, five
 *    pinnacles; four tall lancets and the stepped portal below.
 * 5. The west front: side halls with half gables of five white blind
 *    niches, stepped buttresses, octagonal stair turrets.
 * 6. The ambulatory: three flat-faced chapels with deep double recesses
 *    between them, and the portal bay on the south-east.
 * 7. The north transept's twin gables, the low chapel beside it, and the
 *    brown metal ridge turret of 1890 over the choir.
 *
 * Sources
 * - Outline and building parts: OpenStreetMap, way/44440156 and its 24 parts.
 * - Heights and plan positions: © GeoBasis-DE/M-V, DOM1 surface model and DGM
 *   (https://www.geodaten-mv.de/dienste/dom_wcs, .../dgm_wcs), and digital
 *   orthophoto (https://www.geodaten-mv.de/dienste/adv_dop).
 * - Published: German Wikipedia, "Nikolaikirche (Wismar)": tower 64 m, total
 *   length 85 m, greatest width 58 m, nave vault 37 m.
 * Photos (Wikimedia Commons):
 * - Wismar-St-Nikolai-02.jpg, Störfix, CC BY-SA 3.0 de (whole building from the Georgenkirche, SSW): https://commons.wikimedia.org/?curid=110601945
 * - Wismar Marienkirche Panorama Nikolaikirche zoom.jpg, Mussklprozz, CC BY-SA 4.0 (whole building from the Marienkirche tower, SSW): https://commons.wikimedia.org/?curid=152417586
 * - St. Nikolai Wismar 2026a.jpg, Whgler, CC BY 4.0 (west front): https://commons.wikimedia.org/?curid=190867898
 * - St. Nikolai Wismar 2026c.jpg, Whgler, CC BY 4.0 (whole building, SW): https://commons.wikimedia.org/?curid=190960127
 * - St. Nikolai Wismar 2026d.jpg, Whgler, CC BY 4.0 (choir, transept, brown tower roof, SE): https://commons.wikimedia.org/?curid=190960128
 * - St Nicholas church in Wismar (1).jpg, Krzysztof Golik, CC BY-SA 4.0 (choir and transept, SE): https://commons.wikimedia.org/?curid=137074918
 * - Wismar-2026-09-msu-1-8386.jpg, Matthias Süßen, CC BY-SA 4.0 (choir, SE): https://commons.wikimedia.org/?curid=198851036
 * - Wismar, St. Nikolai, Außenansicht 2.JPG, Siegfried von Brilon, CC BY-SA 3.0 (ambulatory, E): https://commons.wikimedia.org/?curid=29158579
 * - St Nicholas church in Wismar (28).jpg, Krzysztof Golik, CC BY-SA 4.0 (tower and turret, SW): https://commons.wikimedia.org/?curid=137074921
 * - Wismar, St.-Nikolai-Kirche (01).jpg, Puusterke, CC BY-SA 4.0 (south elevation): https://commons.wikimedia.org/?curid=62717217
 * - Wismar, St.-Nikolai-Kirche (02).jpg, Puusterke, CC BY-SA 4.0 (south transept, frontal): https://commons.wikimedia.org/?curid=62717200
 * - Wismar, Südgiebel der Nikolaikirche.jpg, Rolf Kranz, CC BY-SA 4.0 (show gable, frontal): https://commons.wikimedia.org/?curid=153191324
 * - Wismar Nikolai Turm + Querhaus v S917.JPG, Ulamm, CC BY-SA 4.0 (tower and gable): https://commons.wikimedia.org/?curid=72750346
 * - Wismar Nikolaiturm v SW927.JPG, Ulamm, CC BY-SA 4.0 (tower, belfry openings, gable lattice): https://commons.wikimedia.org/?curid=72750497
 * - Wismar Nikolaiturm unt SW-Ecke928.JPG, Ulamm, CC BY-SA 4.0 (frieze and corner stones): https://commons.wikimedia.org/?curid=72750456
 * - St. Nicolai in Wismar.jpg, JoachimKohler-HB, CC BY-SA 4.0 (north side, floodlit): https://commons.wikimedia.org/?curid=70886644
 * - Wismar-2026-09-msu-1-9157.jpg, Matthias Süßen, CC BY-SA 4.0 (south-west side, floodlit): https://commons.wikimedia.org/?curid=198852391
 * - Nikolaikirche Wismar 2021 002.jpg, Don-kun, CC BY-SA 4.0 (south transept portal): https://commons.wikimedia.org/?curid=110596469
 * - Nikolaikirche Wismar 2021 004.jpg, Don-kun, CC BY-SA 4.0 (south-east portal): https://commons.wikimedia.org/?curid=110596478
 *
 * Measured (surface model, above y = 0): tower eaves 55.5 and ridge 63.9;
 * nave ridge 48.2, eaves 38.2; aisles 19.0 to 27.8; side halls 18.7 to 31.7;
 * ambulatory eaves 20; south transept ridge 32; north transept ridges 25.3;
 * flying buttresses 32.6 falling to 26.8; turrets 23; and in plan the
 * tower's, transepts' and buttresses' places.
 *
 * The plan departs from OSM where the surface model and the orthophoto agree
 * against it: the west front lies 3 m further east than the outline's
 * (x -35.6, not -38.7), the buttress axes are 6.53 m apart, not 7.17, and
 * the transepts sit 0.6-1 m off. The model's 84.5 m over the buttresses
 * matches the published 85 m; the outline would give 87.7.
 *
 * Estimated from photos: windows (sills, heads, widths), friezes, gable
 * ornament, portals, the ridge turret (tip 58.9), the recesses' depth (from
 * OSM), buttress set-offs. Colours are sampled from the photos and lifted.
 * The tower's roof was verdigris until about 2021 and is brown copper in the
 * photos of 2023-2026. The glass is a dark leaded grey, a little darker than
 * the palette's window.
 *
 * Simplified: the figure friezes are blocks, about two thirds of the real
 * count; the friezes' crosses likewise. The gilt sun and the gilt balls are
 * drawn white and brown (six materials). One of each lower belfry pair is
 * walled up, as on the three sides in the photos.
 *
 * Night: photos of 2018 and 2026 show the tower floodlit, strongest on the
 * north, with the north gables, the nave's north flank and the west gables;
 * the rest faint. The great windows are unlit in those photos; they glow
 * here by STYLE.md's rule for arched windows and clerestories. The belfry
 * openings stay dark.
 *
 * Doubts: no photo shows the north wall below the eaves (houses and shade
 * hide it); its windows repeat the south aisle's, and the north chapel's and
 * transept's are assumed. The tower's east face above the nave roof is seen
 * only in part.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Plan and heights (metres above the lowest ground) =====================
const WEST = -35.6, TE = -21.4, AE = 26.1 // west front, tower's east face, the aisles' east end
const AY = 21.15, EAVE_A = 19.0, SL_A = 0.6 // the aisles: half width, eave, roof slope
const EAVE_W = 18.7, SL_W = 0.93 // the steeper side halls beside the tower
const NY = 6.6, RIDGE = 48.2, EAVE_N = 38.2, SL_N = 1.5 // the nave
const TX = -28.5, TH = 7.1, T_EAVE = 55.5, T_RIDGE = 63.9 // the tower
const SX0 = -10.1, SX1 = 3.8, SXM = -3.15, SY = -28.9, S_EAVE = 20.4, S_RIDGE = 32.0 // the south transept
const NX0 = -9.8, NX1 = 5.0, NYF = 28.3, N_EAVE = 20.4, N_RIDGE = 25.3 // the north transept
const FLY = [-15.7, -9.2, -2.65, 3.9, 10.4, 17.0, 23.5] // the flying buttresses' axes
/** The apse (3/8 of an octagon) and the ambulatory's eave corners, south side; mirrored north. */
const APSE: XY[] = [[30.9, -NY], [34.8, -2.8]]
const AMB: XY[] = [[AE, -20.25], [32.2, -18.2], [38.05, -14.45], [41.85, -9.6], [44.4, -2.95]]
/** The bottoms of the recesses between the ambulatory's chapels. */
const NOTCH: XY[] = [[34.0, -14.6], [41.0, -5.8]]
const EAVE_AMB = 20.0, TOP_AMB = 28.1

const aisleH = (y: number) => EAVE_A + SL_A * (AY - Math.abs(y))
const wingH = (y: number) => EAVE_W + SL_W * (AY - Math.abs(y))

function build(detail: boolean) {
  const brick = new Part()
  const tile = new Part()
  const dark = new Part()  // brown copper, black-glazed brick, doors, louvres
  const glaze = new Part() // the gable's field of green-black glazed brick
  const white = new Part() // limewashed blind niches and friezes
  const win = new Part()

  // ===== Primitives ==========================================================
  /** A convex planar polygon, wound to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
      if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) > 1e-5) part.tri(a, b, c)
    }
  }
  /** A roof slab: the polygon on top, its edges dropped by `t`, and its underside. */
  function slab(part: Part, top: V3[], t = 0.3) {
    let area = 0
    top.forEach((a, i) => { const b = top[(i + 1) % top.length]; area += a[0] * b[1] - b[0] * a[1] })
    const q = area < 0 ? [...top].reverse() : top
    const low = q.map(([x, y, h]): V3 => [x, y, h - t])
    poly(part, q, [0, 0, 1])
    poly(part, low, [0, 0, -1])
    q.forEach((a, i) => {
      const j = (i + 1) % q.length, b = q[j]
      poly(part, [low[i], low[j], b, a], [b[1] - a[1], a[0] - b[0], 0])
    })
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const ngon = (cx: number, cy: number, r: number, n: number, phase = 0): XY[] =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos(phase + 2 * Math.PI * i / n), cy + r * Math.sin(phase + 2 * Math.PI * i / n)] as XY)
  function prism(part: Part, ring: XY[], h0: number, h1: number, bottom = false, top = true) {
    part.loft([ring.map(([x, y]): V3 => [x, y, h0]), ring.map(([x, y]): V3 => [x, y, h1])])
    if (top) poly(part, ring.map(([x, y]): V3 => [x, y, h1]), [0, 0, 1])
    if (bottom) poly(part, ring.map(([x, y]): V3 => [x, y, h0]), [0, 0, -1])
  }
  function cone(part: Part, ring: XY[], c: XY, h0: number, h1: number) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], h0], [b[0], b[1], h0], [c[0], c[1], h1]], [b[1] - a[1], a[0] - b[0], 0.3])
    })
    poly(part, ring.map(([x, y]): V3 => [x, y, h0]), [0, 0, -1])
  }
  /** A slim brick pinnacle with a glazed cap. */
  function pinnacle(x: number, y: number, r: number, h0: number, h1: number, tip: number) {
    const n = detail ? 8 : 5
    prism(brick, ngon(x, y, r, n, Math.PI / n), h0, h1, false, false)
    cone(dark, ngon(x, y, r * 1.2, n, Math.PI / n), [x, y], h1, tip)
  }

  /** A wall's frame: s along it, left to right seen from outside, d out of it. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const N: V3 = [o[0], o[1], 0]
    const shape = (part: Part, pts: [number, number][], d: number) => poly(part, pts.map(([s, h]) => P(s, h, d)), N)
    const wall = (part: Part, h0: number, h1: number, s0 = 0, s1 = L) => shape(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], 0)
    const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.06) =>
      shape(part, [[s - w / 2, h0], [s + w / 2, h0], [s + w / 2, h1], [s - w / 2, h1]], d)
    /** The arch line of an equilateral pointed head, left to right. */
    const arch = (s: number, w: number, spring: number, n: number): [number, number][] =>
      Array.from({ length: 2 * n + 1 }, (_, i) => {
        const k = i <= n ? i / n : (2 * n - i) / n, ang = k * Math.PI / 3 // the apex at acos(1/2) of radius w
        const x = w / 2 - w * Math.cos(ang), h = spring + w * Math.sin(ang)
        return [i <= n ? s + x : s - x, h] as [number, number]
      })
    const lancet = (part: Part, s: number, w: number, h0: number, apex: number, d = 0.06, n = detail ? 4 : 2) => {
      const spring = apex - w * 0.866
      shape(part, [[s - w / 2, h0], [s + w / 2, h0], ...arch(s, w, spring, n).reverse()], d)
    }
    /** A raised pointed band around an opening, `r` wide, standing `d` out with its reveals. */
    const frame = (part: Part, s: number, w: number, h0: number, apex: number, r: number, d: number, n = detail ? 4 : 2, d0 = 0) => {
      const spring = apex - w * 0.866
      const I: [number, number][] = [[s - w / 2, h0], ...arch(s, w, spring, n), [s + w / 2, h0]]
      const O: [number, number][] = [[s - w / 2 - r, h0], ...arch(s, w + 2 * r, spring, n), [s + w / 2 + r, h0]]
      for (let k = 0; k < I.length - 1; k++) {
        shape(part, [I[k], I[k + 1], O[k + 1], O[k]], d)
        const side = (p: [number, number], q: [number, number], flip: number) => {
          const e: V3 = [t[0] * (q[1] - p[1]) * flip, t[1] * (q[1] - p[1]) * flip, -(q[0] - p[0]) * flip]
          poly(part, [P(p[0], p[1], d0), P(q[0], q[1], d0), P(q[0], q[1], d), P(p[0], p[1], d)], e)
        }
        side(I[k], I[k + 1], 1)
        side(O[k], O[k + 1], -1)
      }
      for (const g of [-1, 1]) {
        const p = s + g * w / 2, q = p + g * r
        poly(part, [P(p, h0, d0), P(q, h0, d0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
      }
    }
    /** A block standing out of the wall, closed on every side but the wall's. */
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, d0 = 0) => {
      const p = s - w / 2, q = s + w / 2
      quad(part, s, w, h0, h1, d)
      poly(part, [P(p, h0, d0), P(p, h0, d), P(p, h1, d), P(p, h1, d0)], [-t[0], -t[1], 0])
      poly(part, [P(q, h0, d0), P(q, h0, d), P(q, h1, d), P(q, h1, d0)], [t[0], t[1], 0])
      poly(part, [P(p, h1, d0), P(q, h1, d0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
      if (h0 > 0.01) poly(part, [P(p, h0, d0), P(q, h0, d0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
    }
    const disc = (part: Part, s: number, h: number, r: number, d = 0.06, n = detail ? 16 : 8) =>
      shape(part, Array.from({ length: n }, (_, i) => [s + r * Math.cos(2 * Math.PI * i / n), h + r * Math.sin(2 * Math.PI * i / n)] as [number, number]), d)
    const ring = (part: Part, s: number, h: number, r0: number, r1: number, d: number, n = detail ? 16 : 8) => {
      for (let i = 0; i < n; i++) {
        const u = 2 * Math.PI * i / n, v = 2 * Math.PI * (i + 1) / n
        const at = (r: number, a: number): [number, number] => [s + r * Math.cos(a), h + r * Math.sin(a)]
        shape(part, [at(r0, u), at(r1, u), at(r1, v), at(r0, v)], d)
      }
    }
    /** A straight bar between two points of the wall. */
    const bar = (part: Part, p: [number, number], q: [number, number], w: number, d: number) => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), x = -(q[1] - p[1]) / l * w / 2, y = (q[0] - p[0]) / l * w / 2
      shape(part, [[p[0] - x, p[1] - y], [q[0] - x, q[1] - y], [q[0] + x, q[1] + y], [p[0] + x, p[1] + y]], d)
    }
    /** A buttress in set-offs [top, projection], each with a glazed weathering. */
    const buttress = (s: number, w: number, steps: [number, number][]) => {
      let h0 = 0
      const p = s - w / 2, q = s + w / 2
      steps.forEach(([h, d], i) => {
        const d1 = steps[i + 1]?.[1] ?? 0, rise = Math.min(1.5, (d - d1) * 1.3)
        quad(brick, s, w, h0, h, d)
        for (const [e, g] of [[p, -1], [q, 1]] as [number, number][]) {
          poly(brick, [P(e, h0, 0), P(e, h0, d), P(e, h, d), P(e, h, 0)], [t[0] * g, t[1] * g, 0])
          poly(brick, [P(e, h, d1), P(e, h, d), P(e, h + rise, d1)], [t[0] * g, t[1] * g, 0])
        }
        poly(detail ? dark : brick, [P(p, h, d), P(q, h, d), P(q, h + rise, d1), P(p, h + rise, d1)], [o[0], o[1], 1])
        h0 = h
      })
    }
    /** A tall church window; the detail model adds the moulded reveal, brick mullions and the sill. */
    const window = (s: number, w: number, h0: number, apex: number, lights = 3, transoms = 3) => {
      lancet(win, s, w, h0, apex, 0.06)
      if (!detail) return
      frame(brick, s, w, h0, apex, 0.24, 0.3)
      for (let k = 1; k < lights; k++) {
        const x = -w / 2 + w * k / lights
        const top = apex - w * 0.866 + w * Math.sin(Math.acos((w / 2 + Math.abs(x)) / w)) // where the bar meets the arch
        block(brick, s + x, 0.15, h0, top - 0.04, 0.2, 0.06)
      }
      for (let k = 1; k <= transoms; k++) {
        const h = h0 + (apex - w - h0) * k / (transoms + 0.4)
        quad(dark, s, w, h - 0.05, h + 0.05, 0.13)
      }
      poly(dark, [P(s - w / 2 - 0.3, h0 - 0.7, 0.45), P(s + w / 2 + 0.3, h0 - 0.7, 0.45), P(s + w / 2 + 0.3, h0, 0.07), P(s - w / 2 - 0.3, h0, 0.07)], [o[0], o[1], 1])
      poly(brick, [P(s - w / 2 - 0.3, h0 - 0.7, 0.45), P(s + w / 2 + 0.3, h0 - 0.7, 0.45), P(s + w / 2 + 0.3, h0 - 0.7, 0), P(s - w / 2 - 0.3, h0 - 0.7, 0)], [0, 0, -1])
      for (const g of [-1, 1]) poly(dark, [P(s + g * (w / 2 + 0.3), h0 - 0.7, 0.45), P(s + g * (w / 2 + 0.3), h0 - 0.7, 0), P(s + g * (w / 2 + 0.3), h0, 0), P(s + g * (w / 2 + 0.3), h0, 0.07)], [t[0] * g, t[1] * g, 0])
    }
    /** A frieze of small white pointed cells between black-glazed bars. */
    const frieze = (s0: number, s1: number, h0: number, h1: number) => {
      const w = s1 - s0
      if (!detail) {
        quad(white, (s0 + s1) / 2, w, h0, h1 - 0.3, 0.07)
        quad(dark, (s0 + s1) / 2, w, h1 - 0.3, h1, 0.07)
        return
      }
      block(dark, (s0 + s1) / 2, w, h0, h1, 0.12)
      const n = Math.round(w / 0.66), p = w / n
      for (let k = 0; k < n; k++) lancet(white, s0 + p * (k + 0.5), p * 0.66, h0 + 0.02, h1 - 0.16, 0.19, 1)
    }
    /** A stepped brick portal with its dark leaves and white carved tympanum. */
    const portal = (s: number, w: number, apex: number, rings: number, h0 = 0) => {
      if (h0) block(brick, s, w + 0.72 * rings + 0.4, 0, h0, 0.95) // steps up to the ground here
      lancet(dark, s, w, h0, apex, 0.07)
      const spring = apex - w * 0.866
      if (detail) {
        shape(white, [[s - w * 0.3, spring + 0.25], [s + w * 0.3, spring + 0.25], [s + w * 0.22, spring + w * 0.45], [s, spring + w * 0.66], [s - w * 0.22, spring + w * 0.45]], 0.14)
        quad(white, s, w, spring - 0.1, spring + 0.08, 0.14)
        for (const g of [-1, 1]) quad(white, s + g * w * 0.25, w * 0.2, h0 + (spring - h0) * 0.35, h0 + (spring - h0) * 0.8, 0.14)
        for (let k = 0; k < rings; k++) frame(k % 2 ? dark : brick, s, w + 0.72 * k, h0, apex + 0.866 * 0.72 * k, 0.36, 0.2 + 0.16 * k)
      } else {
        shape(white, [[s - w * 0.4, spring + 0.1], [s + w * 0.4, spring + 0.1], [s, spring + w * 0.7]], 0.14)
        frame(brick, s, w, h0, apex, 0.36 * rings, 0.5)
      }
    }
    /** A string course of black-glazed brick. */
    const course = (s0: number, s1: number, h: number) => { if (detail) block(dark, (s0 + s1) / 2, s1 - s0, h, h + 0.22, 0.12) }
    return { L, t, o, P, N, shape, wall, quad, arch, lancet, frame, block, disc, ring, bar, buttress, window, frieze, portal, course }
  }
  type Face = ReturnType<typeof face>
  /** Both sides of the axis: -1 the south, +1 the north. A wall seen from outside, west to east on the south. */
  const sideFace = (g: number, x0: number, x1: number, y: number): Face => g < 0 ? face([x0, -y], [x1, -y]) : face([x1, y], [x0, y])
  const along = (g: number, x0: number, x1: number, x: number) => g < 0 ? x - x0 : x1 - x

  // ===== The aisles, and the taller side halls beside the tower ==============
  for (const g of [-1, 1]) {
    const S = sideFace(g, WEST, AE, AY), at = (x: number) => along(g, WEST, AE, x)
    S.wall(brick, 0, EAVE_A)
    // The aisles' lean-to roof, from the side hall to the ambulatory.
    slab(tile, [[TE - 0.1, g * (AY + 0.4), aisleH(AY + 0.4)], [AE, g * (AY + 0.4), aisleH(AY + 0.4)], [AE, g * (NY - 0.2), aisleH(NY - 0.2)], [TE - 0.1, g * (NY - 0.2), aisleH(NY - 0.2)]])
    // The east end of the aisle roof, over the ambulatory's lower corner.
    poly(brick, [[AE, g * AY, 0], [AE, g * 19, 0], [AE, g * 19, aisleH(19) - 0.2], [AE, g * AY, aisleH(AY) - 0.2]], [1, 0, 0])
    // The side hall's steeper roof and the wall it shows above the aisle's.
    slab(tile, [[WEST + 0.5, g * (AY + 0.35), wingH(AY + 0.35)], [TE + 0.2, g * (AY + 0.35), wingH(AY + 0.35)], [TE + 0.2, g * (TH - 0.2), wingH(TH - 0.2)], [WEST + 0.5, g * (TH - 0.2), wingH(TH - 0.2)]])
    poly(brick, [[TE + 0.08, g * AY, 18], [TE + 0.08, g * NY, 18], [TE + 0.08, g * NY, wingH(NY) - 0.2], [TE + 0.08, g * AY, wingH(AY) - 0.2]], [1, 0, 0])

    // Windows in pairs, one pair to a bay; the side hall has a blind arch and a pair.
    const pairs = g < 0 ? [-25.6, -18.5, -12.9, 7.4, 13.7, 20.3] : [-25.6, -18.5, -12.9, 7.9, 13.7]
    for (const x of pairs) for (const d of [-1.15, 1.15]) S.window(at(x + d), 1.75, 4.2, 17.4, 3, 4)
    if (detail) {
      S.frame(brick, at(-30.7), 2.2, 4.2, 17.2, 0.25, 0.2)
      for (const [x0, x1] of g < 0 ? [[-32.6, SX0], [SX1, 25.2]] : [[-32.6, NX0], [NX1, 17]]) {
        const [s0, s1] = [at(x0), at(x1)].sort((p, q) => p - q)
        S.course(s0, s1, 2.9)
      }
    }
    // The pier where the aisle meets the ambulatory.
    S.buttress(at(25.3), 1.5, [[18.2, 0.9]])

    // ----- The west front of the side hall -----
    const W = g < 0 ? face([WEST, -TH], [WEST, -AY]) : face([WEST, AY], [WEST, TH])
    const wy = (y: number) => g < 0 ? y - TH : AY - y // y = distance from the axis
    W.shape(brick, [[wy(AY), 0], [wy(TH), 0], [wy(TH), wingH(TH) + 0.35], [wy(AY), wingH(AY) + 0.35]], 0)
    // The coping behind the gable slope.
    poly(brick, [[WEST, g * AY, wingH(AY) + 0.35], [WEST + 0.6, g * AY, wingH(AY) + 0.35], [WEST + 0.6, g * TH, wingH(TH) + 0.35], [WEST, g * TH, wingH(TH) + 0.35]], [0, 0, 1])
    poly(brick, [[WEST + 0.6, g * AY, wingH(AY) - 0.4], [WEST + 0.6, g * TH, wingH(TH) - 0.4], [WEST + 0.6, g * TH, wingH(TH) + 0.35], [WEST + 0.6, g * AY, wingH(AY) + 0.35]], [1, 0, 0])
    poly(brick, [[WEST, g * AY, wingH(AY) - 1], [WEST + 0.6, g * AY, wingH(AY) - 1], [WEST + 0.6, g * AY, wingH(AY) + 0.35], [WEST, g * AY, wingH(AY) + 0.35]], [0, g, 0])
    for (let k = 0; k < 5; k++) {
      const y = 8.05 + 1.65 * k
      W.lancet(white, wy(y), 0.95, 19.9, wingH(y) - 1.15, 0.07)
      if (detail) {
        W.frame(brick, wy(y), 0.95, 19.9, wingH(y) - 1.15, 0.16, 0.2)
        W.disc(dark, wy(y), wingH(y) - 1.62, 0.22, 0.14, 8)
        W.block(dark, wy(y), 1.2, 19.65, 19.9, 0.25)
      }
    }
    const [f0, f1] = [wy(TH + 0.3), wy(AY - 0.4)].sort((p, q) => p - q)
    W.frieze(f0, f1, 18.1, 18.9)
    W.window(wy(13), 2.3, 4.2, 16.4, 3, 4)
    W.buttress(wy(20.0), 1.5, [[6, 2.2], [12, 1.6], [17, 0.9]])
    W.frame(brick, wy(10.4), 1.7, 4.2, 15.6, 0.25, 0.25)
    W.frame(brick, wy(17.2), 2.3, 4.2, 15.8, 0.25, 0.25)
    if (detail) {
      W.course(...[wy(TH + 0.3), wy(19.1)].sort((p, q) => p - q) as [number, number], 2.9)
      // Crockets up the gable's slope.
      for (let k = 0; k < 13; k++) {
        const y = 8 + k
        prism(brick, rect(WEST - 0.06, WEST + 0.34, g * y - 0.14, g * y + 0.14), wingH(y) + 0.3, wingH(y) + 0.75)
      }
    }
    // ----- The corner stair turret -----
    const c: XY = [WEST + 1.1, g * (AY + 1.35)], T = ngon(c[0], c[1], 1.65, 8, Math.PI / 8)
    prism(brick, T, 0, 20.4, false, false)
    cone(tile, ngon(c[0], c[1], 1.95, 8, Math.PI / 8), c, 20.4, 23.1)
    T.forEach((a, i) => {
      const f = face(a, T[(i + 1) % 8])
      if (f.o[1] * g < -0.5) return // hidden in the aisle
      f.frieze(0.06, f.L - 0.06, 19.0, 19.8)
      f.course(0, f.L, 2.9); f.course(0, f.L, 8.2); f.course(0, f.L, 14.2)
    })
    if (g < 0) { const f = face(T[5], T[6]); f.lancet(dark, f.L / 2, 1.0, 0, 2.6, 0.07) }
  }

  // ===== The west tower ======================================================
  const TW = [TX - TH, TX + TH]
  const square: XY[] = rect(TW[0], TW[1], -TH, TH)
  prism(brick, square, 0, T_EAVE, false, false)
  const faces: Record<'s' | 'e' | 'n' | 'w', Face> = {
    s: face(square[0], square[1]), e: face(square[1], square[2]), n: face(square[2], square[3]), w: face(square[3], square[0]),
  }
  for (const [k, f] of Object.entries(faces)) {
    // Three friezes: above the side halls' roofs, between the belfry storeys, under the eaves.
    for (const [h, part] of [[33.0, 0], [44.0, 1], [54.2, 2]] as [number, number][]) {
      if (k === 'e' && part === 0) continue
      f.frieze(0.5, f.L - 0.5, h, h + 0.9)
    }
    // Two storeys of paired belfry openings, each two lights under a white head.
    for (const [h0, apex, low] of [[34.7, 43.0, 1], [45.6, 53.6, 0]] as [number, number, number][]) for (const g of [-1, 1]) {
      const s = f.L / 2 + g * 2.35, w = 2.5, spring = apex - w * 0.866
      if (k === 'e' && low) continue // behind the nave roof's ridge
      // On each visible face one of the lower pair is walled up and limewashed.
      const blind = low === 1 && ((k === 's' && g > 0) || (k === 'w' && g < 0) || (k === 'n' && g < 0))
      const pane = blind ? white : dark
      for (const d of [-0.62, 0.62]) f.lancet(pane, s + d, 0.95, h0, spring + 0.75, 0.14)
      f.shape(white, f.arch(s, w, spring, detail ? 4 : 2), 0.07)
      if (detail) {
        f.frame(brick, s, w, h0, apex, 0.22, 0.3)
        f.block(brick, s, 0.3, h0, spring + 0.3, 0.28)
        f.disc(dark, s, spring + 1.25, 0.25, 0.14, 8)
        f.block(dark, s, w + 0.5, h0 - 0.35, h0, 0.35)
      }
    }
    // Limestone blocks in the corners.
    if (detail && k !== 'e') for (let i = 0; i < 7; i++) for (const e of [0, 1]) {
      const w = i % 2 ? 1.25 : 0.7, h = 35 + i * 1.25
      f.quad(white, e ? f.L - w / 2 : w / 2, w, h, h + 0.4, 0.06)
    }
  }
  // The west front: two stepped buttresses, portal, window, blind arch, upper window.
  const TWF = faces.w, mid = TWF.L / 2
  for (const g of [-1, 1]) TWF.buttress(mid + g * 6.1, 1.9, detail
    ? [[4.6, 2.9], [11, 2.5], [16, 2.0], [21, 1.5], [26.5, 1.0], [31, 0.6]]
    : [[5, 2.9], [14, 2.3], [22, 1.6], [31, 0.8]])
  TWF.window(mid, 2.6, 6.2, 14.2, 4, 3)
  TWF.lancet(dark, mid, 1.9, 22.2, 26.6, 0.07)
  TWF.lancet(tile, mid, 1.9, 0, 4.4, 0.07) // light oak leaves
  TWF.frame(brick, mid, 1.9, 0, 4.4, 0.5, 0.35)
  TWF.frame(brick, mid, 2.6, 15.0, 20.4, 0.25, 0.25)
  if (detail) {
    TWF.frame(brick, mid, 1.9, 22.2, 26.6, 0.2, 0.25)
    TWF.block(brick, mid, 0.14, 22.2, 26.4, 0.16, 0.07)
    TWF.course(mid - 5, mid - 1.6, 2.9); TWF.course(mid + 1.6, mid + 5, 2.9)
  }
  // The saddle roof of 1703's end: brown copper, the ridge north to south, balls on its ends.
  const roofT = (x: number) => T_RIDGE - (T_RIDGE - T_EAVE) / TH * Math.abs(x - TX)
  for (const g of [-1, 1]) {
    const x = TX + g * (TH + 0.35)
    slab(dark, [[TX, -TH - 0.2, T_RIDGE + 0.15], [TX, TH + 0.2, T_RIDGE + 0.15], [x, TH + 0.2, roofT(x) + 0.15], [x, -TH - 0.2, roofT(x) + 0.15]], 0.3)
    const b: XY = [TX, g * (TH - 0.7)]
    prism(dark, ngon(b[0], b[1], 0.14, 4), T_RIDGE - 0.1, T_RIDGE + 1.7, false, false)
    const R = 0.42, m = detail ? 8 : 5
    dark.loft([[0.1, -1], [0.8, -0.6], [0.8, 0.6], [0.1, 1]].map(([r, h]) => ngon(b[0], b[1], r * R * 1.2, m).map(([x1, y1]): V3 => [x1, y1, T_RIDGE + 2 + h * R])))
  }
  // The gables: white fields under a dark lattice. Rosettes at its knots on the south, rings and two wheels on the north.
  for (const g of [-1, 1]) {
    const f = g < 0 ? faces.s : faces.n, c = f.L / 2
    f.shape(white, [[0, T_EAVE], [f.L, T_EAVE], [c, T_RIDGE]], 0)
    const K = (T_RIDGE - T_EAVE) / TH, B = 57.2, slope = 2.06, p = 1.65, bw = detail ? 0.2 : 0.24
    const inside = (x: number) => T_RIDGE - K * Math.abs(x) - 0.22
    for (const e of [-1, 1]) for (let i = -3; i <= 3; i++) {
      const x0 = (i + 0.5) * p * -1 + 0 // a knot of the lower row
      const X = (h: number) => x0 + e * (h - B) / slope
      let lo = T_EAVE + 0.1, hi = lo
      while (lo < T_RIDGE && inside(X(lo)) < lo) lo += 0.05
      hi = lo
      while (hi < T_RIDGE && inside(X(hi)) > hi) hi += 0.05
      if (hi - lo > 1) f.bar(dark, [c + X(lo), lo], [c + X(hi - 0.05), hi - 0.05], bw, e < 0 ? 0.07 : 0.14)
    }
    const row = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]
    if (g < 0) {
      for (const i of row) f.disc(dark, c + i * p, B, 0.5, 0.21, detail ? 12 : 6)
      for (const i of detail ? [-1.5, -0.5, 0.5, 1.5] : [-1, 1]) f.disc(dark, c + i * (detail ? p * 0.97 : p * 0.6), B + p * slope, 0.48, 0.21, detail ? 12 : 6)
      if (detail) for (const i of row) f.disc(brick, c + i * p, B, 0.16, 0.28, 6)
    } else {
      for (const i of row) {
        f.disc(white, c + i * p, B, 0.3, 0.21, detail ? 12 : 6)
        f.ring(dark, c + i * p, B, 0.3, 0.5, 0.21, detail ? 12 : 6)
      }
      for (const e of [-1, 1]) {
        const x = c + e * 1.6, h = 60.1, n = detail ? 10 : 6
        f.disc(white, x, h, 1.12, 0.21, detail ? 16 : 10)
        f.ring(dark, x, h, 1.12, 1.35, 0.21, detail ? 16 : 10)
        for (let k = 0; k < n; k++) {
          const a = 2 * Math.PI * k / n
          f.bar(dark, [x + 0.3 * Math.cos(a), h + 0.3 * Math.sin(a)], [x + 1.15 * Math.cos(a), h + 1.15 * Math.sin(a)], 0.14, 0.28)
        }
        f.disc(dark, x, h, 0.34, 0.35, detail ? 10 : 6)
      }
    }
  }

  // ===== The nave ============================================================
  const navePts: XY[] = [[TE - 0.3, -NY], ...APSE, ...APSE.map(([x, y]): XY => [x, -y]).reverse(), [TE - 0.3, NY]]
  for (let i = 0; i < navePts.length - 1; i++) face(navePts[i], navePts[i + 1]).wall(brick, 18, EAVE_N)
  {
    // Roof: two slopes and the apse's three hips meeting at the ridge's east end.
    const o = 0.35, e = EAVE_N - SL_N * o, top: V3 = [30.0, 0, RIDGE], w: V3 = [TE - 0.3, 0, RIDGE]
    const c = [30.9 + 0.41 * o, NY + o], d = [34.8 + o, 2.8 + 0.41 * o]
    for (const g of [-1, 1]) {
      slab(tile, [[TE - 0.3, g * (NY + o), e], [c[0], g * c[1], e], top, w], 0.35)
      slab(tile, [[c[0], g * c[1], e], [d[0], g * d[1], e], top], 0.35)
    }
    slab(tile, [[d[0], -d[1], e], [d[0], d[1], e], top], 0.35)
  }
  for (const g of [-1, 1]) {
    const f = sideFace(g, TE, 30.9, NY), at = (x: number) => along(g, TE, 30.9, x)
    for (let k = 0; k < 7; k++) f.window(at(k < 6 ? (FLY[k] + FLY[k + 1]) / 2 : 27.2), 2.5, 29.6, 37.0, 3, 3)
    for (const x of FLY) f.block(brick, at(x), 1.0, 26, EAVE_N - 1.1, 0.45)
    f.block(brick, at(30.4), 0.9, 26, EAVE_N - 1.1, 0.45)
    if (detail) f.frame(brick, at(-18.6), 3.0, 28.6, 36.6, 0.25, 0.2) // the blind bay beside the tower
  }
  for (let i = 1; i <= 3; i++) {
    const f = face(navePts[i], navePts[i + 1])
    f.window(f.L / 2, 2.5, 28.8, 37.0, 3, 3)
    for (const s of [0.4, f.L - 0.4]) f.block(brick, s, 0.7, 26, EAVE_N - 1.1, 0.45)
  }
  {
    // The ridge turret: brown metal, an open octagonal stage under a needle.
    const c: XY = [26.8, 0], R = 0.95, n = detail ? 8 : 6
    prism(dark, ngon(c[0], c[1], R, n, Math.PI / n), RIDGE - 1.5, 50.6, false, false)
    prism(dark, ngon(c[0], c[1], R * (detail ? 0.5 : 0.85), n, Math.PI / n), 50.5, 53.0, false, false)
    if (detail) {
      prism(dark, ngon(c[0], c[1], R * 1.12, n, Math.PI / n), 50.5, 50.75, true)
      for (const p of ngon(c[0], c[1], R * 0.86, 8, Math.PI / 8)) prism(dark, ngon(p[0], p[1], 0.15, 4, Math.PI / 4), 50.7, 53, false, false)
      for (const p of ngon(c[0], c[1], R * 1.25, 8, Math.PI / 8)) cone(dark, ngon(p[0], p[1], 0.16, 4), p, 52.7, 54.2)
      prism(dark, ngon(c[0], c[1], 0.09, 4), 58.2, 60.6)
      prism(dark, rect(c[0] - 0.45, c[0] + 0.45, -0.05, 0.05), 59.5, 59.65, true)
      prism(dark, rect(c[0] - 0.4, c[0] + 0.35, -0.05, 0.05), 60.3, 60.7, true)
    }
    cone(dark, ngon(c[0], c[1], R * 1.1, n, Math.PI / n), c, 52.9, 58.9)
  }

  // ===== Flying buttresses ===================================================
  /** From the clerestory at `a` outward along `dir` for `L` to the pier's outer face. */
  function flyer(a: XY, dir: XY, L: number, topA: number, slope: number, base: number, deep = 3.0, spring = 23.6) {
    const w = 1.1, n = detail ? 8 : 4, t: XY = [-dir[1], dir[0]], pier = L - deep
    const top = (s: number) => topA - slope * s
    const under = (s: number) => spring + (topA - 1.7 - spring) * Math.sqrt(Math.max(0, 1 - (s / pier) ** 2))
    const P = (s: number, h: number, e: number): V3 => [a[0] + dir[0] * s + t[0] * e * w / 2, a[1] + dir[1] * s + t[1] * e * w / 2, h]
    // Stations crowd toward the pier, where the arch is steep.
    const st = Array.from({ length: n + 1 }, (_, i) => pier * Math.sin(Math.PI / 2 * i / n))
    for (const e of [-1, 1]) {
      const N: V3 = [t[0] * e, t[1] * e, 0]
      for (let i = 0; i < n; i++) poly(brick, [P(st[i], under(st[i]), e), P(st[i + 1], under(st[i + 1]), e), P(st[i + 1], top(st[i + 1]), e), P(st[i], top(st[i]), e)], N)
      poly(brick, [P(pier, base, e), P(L, base, e), P(L, top(L), e), P(pier, top(pier), e)], N)
    }
    for (let i = 0; i < n; i++) poly(brick, [P(st[i], under(st[i]), -1), P(st[i], under(st[i]), 1), P(st[i + 1], under(st[i + 1]), 1), P(st[i + 1], under(st[i + 1]), -1)], [-dir[0], -dir[1], -1])
    poly(brick, [P(pier, base, -1), P(pier, base, 1), P(pier, spring, 1), P(pier, spring, -1)], [-dir[0], -dir[1], 0])
    poly(brick, [P(L, base, -1), P(L, base, 1), P(L, top(L), 1), P(L, top(L), -1)], [dir[0], dir[1], 0])
    poly(brick, [P(0, top(0), -1), P(0, top(0), 1), P(L, top(L), 1), P(L, top(L), -1)], [0, 0, 1])
  }
  for (const g of [-1, 1]) {
    for (const x of FLY) {
      // On the south the middle three land on the transept's roof and north wall.
      flyer([x, g * (NY - 0.2)], [0, g], 10.9, 32.6, 0.54, 20.5)
    }
    const u = Math.atan2(14.3 - NY, 5.2), v = Math.atan2(3, 8)
    flyer([30.8, g * (NY - 0.1)], [Math.cos(u), g * Math.sin(u)], 10.6, 33.6, 0.36, 20, 2.4, 25.8)
    flyer([34.6, g * 2.75], [Math.cos(v), g * Math.sin(v)], 9.0, 33.6, 0.4, 20, 2.3, 25.8)
  }

  // ===== The ambulatory ======================================================
  for (const g of [-1, 1]) {
    const m = ([x, y]: XY): XY => [x, -g * y] // the tables are the south side's
    const o = 0.4, f = (a: XY, b: XY) => g < 0 ? face(m(a), m(b)) : face(m(b), m(a))
    // Roof facets from the eave's corners to the apse and the last nave bay.
    const E = AMB.map((p, i): V3 => {
      const r = Math.hypot(p[0] - 26, p[1]), q = m(p)
      return i === 0 ? [AE - 0.1, q[1] + g * o, EAVE_AMB - 0.15] : [p[0] + o * (p[0] - 26) / r, q[1] * (1 + o / r), EAVE_AMB - 0.15]
    })
    const I: V3[] = [[AE - 0.1, g * (NY - 0.2), TOP_AMB], [30.8, g * (NY - 0.2), TOP_AMB], [34.6, g * 2.7, TOP_AMB]]
    for (const t of [[E[0], E[1], I[1]], [E[0], I[1], I[0]], [E[1], E[2], I[1]], [E[2], E[3], I[2]], [E[2], I[2], I[1]], [E[3], E[4], I[2]]]) slab(tile, t)
    if (g < 0) slab(tile, [[E[4][0], E[4][1], E[4][2]], [E[4][0], -E[4][1], E[4][2]], [I[2][0], -I[2][1], TOP_AMB], I[2]])

    // The portal bay, and the diagonal chapel's broad face.
    const A = f(AMB[0], AMB[1]), C = f(AMB[2], AMB[3])
    A.wall(brick, 0, EAVE_AMB)
    C.wall(brick, 0, EAVE_AMB)
    const as = g < 0 ? 3.3 : A.L - 3.3
    if (g < 0) { A.window(as, 2.0, 9.5, 17.6, 3, 2); A.portal(as, 2.1, 6.0, detail ? 4 : 3, 1.15) } else A.window(as, 2.0, 5, 17.6, 3, 3)
    C.window(C.L / 2, 2.7, 4.6, 17.4, 4, 4)
    C.course(0.8, C.L - 0.8, 2.9)
    // Between the chapels: deep recesses behind a pair of arches and a middle pier.
    for (const [i, M] of [[1, NOTCH[0]], [3, NOTCH[1]]] as [number, XY][]) {
      const p = AMB[i], q = AMB[i + 1], D = f(p, q), L = D.L, hA = 18.0, w = L / 2 - 1.5
      for (const b of [f(p, M), f(M, q)]) {
        b.wall(brick, 0, EAVE_AMB)
        b.window(b.L * 0.5, 1.35, 4.6, 16.2, 2, 3)
      }
      // The arcade wall flush with the chapels, closed above by the roof.
      const arcs = [L / 4 + 0.1, L * 3 / 4 - 0.1].map((s) => D.arch(s, w, hA - 1.0 - w * 0.45, detail ? 4 : 2).map(([x, h]): [number, number] => [x, hA - 1.0 - w * 0.45 + (h - hA + 1.0 + w * 0.45) * 0.75]))
      const line: [number, number][] = [[0, arcs[0][0][1]], ...arcs[0], ...arcs[1], [L, arcs[1][0][1]]]
      for (let k = 0; k < line.length - 1; k++) {
        const a = line[k], b = line[k + 1]
        if (b[0] - a[0] < 1e-6) continue
        D.shape(brick, [a, b, [b[0], EAVE_AMB], [a[0], EAVE_AMB]], 0)
        // The arches' undersides run back to the recess's walls.
        poly(brick, [D.P(a[0], a[1], 0), D.P(b[0], b[1], 0), D.P(b[0], b[1], -2.6), D.P(a[0], a[1], -2.6)], [0, 0, -1])
      }
      // The middle pier, from the recess's corner to the arcade.
      const mp = D.P(L / 2, 0, 0.0), c = m(M), ln = Math.hypot(mp[0] - c[0], mp[1] - c[1]), dir: XY = [(mp[0] - c[0]) / ln, (mp[1] - c[1]) / ln]
      const pw = 1.05, n: XY = [-dir[1] * pw / 2, dir[0] * pw / 2], out = 0.55
      const ringP: XY[] = [[c[0] - dir[0] * 0.3 - n[0], c[1] - dir[1] * 0.3 - n[1]], [mp[0] + dir[0] * out - n[0], mp[1] + dir[1] * out - n[1]], [mp[0] + dir[0] * out + n[0], mp[1] + dir[1] * out + n[1]], [c[0] - dir[0] * 0.3 + n[0], c[1] - dir[1] * 0.3 + n[1]]]
      prism(brick, ringP.reverse().reverse(), 0, 18.6)
    }
    // Buttresses at the corners, radial, running up to the eaves.
    for (let i = 1; i < 5; i++) {
      const p = m(AMB[i]), prev = m(AMB[i - 1]), next = i < 4 ? m(AMB[i + 1]) : [p[0], -p[1]] as XY
      const tx = next[0] - prev[0], ty = next[1] - prev[1], tl = Math.hypot(tx, ty), k = g < 0 ? 1 : -1
      const t: XY = [tx / tl * k, ty / tl * k]
      const b = face([p[0] - t[0] * 2, p[1] - t[1] * 2], [p[0] + t[0] * 2, p[1] + t[1] * 2])
      // The frame starts inside the wall, so the pier stands 1.3 m out of the corner.
      const shift = -0.6, bb = face([p[0] - t[0] * 2 + b.o[0] * shift, p[1] - t[1] * 2 + b.o[1] * shift], [p[0] + t[0] * 2 + b.o[0] * shift, p[1] + t[1] * 2 + b.o[1] * shift])
      bb.buttress(2, 1.45, [[3.4, 2.0], [13.6, 1.75], [18.3, 1.45]])
      if (detail) { bb.block(dark, 2, 1.6, 13.3, 13.6, 1.85); bb.block(dark, 2, 1.6, 3.1, 3.4, 2.1) }
    }
  }
  {
    const Z = face(AMB[4], [AMB[4][0], -AMB[4][1]])
    Z.wall(brick, 0, EAVE_AMB)
    Z.window(Z.L / 2, 2.7, 4.6, 17.4, 4, 4)
    Z.course(0.8, Z.L - 0.8, 2.9)
  }
  {
    // The low chapel on the north aisle, under the aisle's roof run on.
    const x0 = 17.0, x1 = 23.8, y = 24.0, h = 18.0
    const ring: XY[] = [[x1, AY - 0.3], [x1, y], [x0, y], [x0, AY - 0.3]]
    for (let i = 0; i < 3; i++) {
      const a = ring[i], b = ring[i + 1], H = (p: XY) => h + 0.35 * (y - p[1])
      poly(brick, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], H(b)], [a[0], a[1], H(a)]], [b[1] - a[1], a[0] - b[0], 0])
    }
    slab(tile, [[x0 - 0.2, AY - 0.4, h + 0.35 * (y - AY + 0.4) + 0.3], [x1 + 0.2, AY - 0.4, h + 0.35 * (y - AY + 0.4) + 0.3], [x1 + 0.2, y + 0.35, h + 0.18], [x0 - 0.2, y + 0.35, h + 0.18]])
    const f = face(ring[1], ring[2])
    for (const d of [-1.15, 1.15]) f.window(f.L / 2 + d, 1.75, 4.2, 16.2, 3, 4)
  }

  // ===== The south transept and its show gable ===============================
  {
    const y1 = -14.4, K = (S_RIDGE - S_EAVE) / (SX1 - SXM), o = 0.4
    face([SX0, y1], [SX0, SY]).wall(brick, 0, S_EAVE)
    face([SX1, SY], [SX1, y1]).wall(brick, 0, S_EAVE)
    poly(brick, [[SX0, y1, 18], [SX1, y1, 18], [SX1, y1, S_EAVE], [SXM, y1, S_RIDGE - 0.1], [SX0, y1, S_EAVE]], [0, 1, 0])
    for (const g of [-1, 1]) {
      const hw = SX1 - SXM + o
      slab(tile, [[SXM, SY + 0.55, S_RIDGE], [SXM, y1 + 0.2, S_RIDGE], [SXM + g * hw, y1 + 0.2, S_RIDGE - K * hw], [SXM + g * hw, SY + 0.55, S_RIDGE - K * hw]])
    }
    const f = face([SX0, SY], [SX1, SY]), c = SXM - SX0, AP = 33.1, B0 = 20.9
    const half = (h: number) => c * (AP - h) / (AP - B0) // the gable's half width at h
    f.wall(brick, 0, B0)
    // The gable: a thin glazed wall standing above the roof, its brick verge, its back.
    f.shape(glaze, [[0, B0], [2 * c, B0], [c, AP]], 0)
    poly(brick, [f.P(0, B0 - 1.4, -0.6), f.P(2 * c, B0 - 1.4, -0.6), f.P(2 * c, B0, -0.6), f.P(c, AP, -0.6), f.P(0, B0, -0.6)], [0, 1, 0])
    for (const g of [-1, 1]) {
      const e = g < 0 ? 0 : 2 * c
      poly(brick, [f.P(e, B0, 0), f.P(c, AP, 0), f.P(c, AP, -0.6), f.P(e, B0, -0.6)], [g, 0, 1])
      poly(brick, [f.P(e, B0 - 1.4, 0), f.P(e, B0, 0), f.P(e, B0, -0.6), f.P(e, B0 - 1.4, -0.6)], [g, 0, 0])
      // The brick verge.
      const v = 0.28 // wide, level
      f.shape(brick, [[e, B0], [c, AP], [c, AP - v * (AP - B0) / c], [e - g * v, B0]], 0.1)
      if (detail) for (let k = 1; k < 13; k++) {
        const h = B0 + (AP - B0) * k / 13
        const s = c + g * half(h)
        f.block(brick, s + g * 0.08, 0.3, h - 0.12, h + 0.16, 0.12, -0.5)
      }
    }
    // Two white friezes of crosses below the figures, the cornice between.
    const band = (hw: number, h0: number, h1: number, d = 0.07) => {
      f.quad(white, c, hw * 2, h0, h1, d)
      if (!detail) return
      const n = Math.round(hw * 2 / 0.6), p = hw * 2 / n, hm = (h0 + h1) / 2
      for (let k = 0; k < n; k++) {
        const s = c - hw + p * (k + 0.5)
        f.quad(dark, s, 0.11, h0, h1, d + 0.07)
        f.quad(dark, s, 0.34, hm - 0.06, hm + 0.06, d + 0.14)
      }
    }
    band(c - 0.15, 19.95, 20.45)
    if (detail) { f.block(dark, c, 2 * c + 0.3, 20.62, 20.9, 0.28) } else f.quad(dark, c, 2 * c, 20.62, 20.9, 0.07)
    f.quad(brick, c, half(21.45) * 2 - 0.7, 20.98, 21.42, 0.07)
    band(half(21.95) - 0.5, 21.5, 21.95)
    band(half(23.85) - 0.75, 23.45, 23.85)
    band(half(25.8) - 0.75, 25.4, 25.8)
    /** Rows of glazed figures under canopies. */
    const figures = (s0: number, s1: number, h0: number, h1: number) => {
      if (!detail) { f.quad(dark, (s0 + s1) / 2, s1 - s0, h0, h1, 0.07); return }
      const n = Math.round((s1 - s0) / 0.46), p = (s1 - s0) / n
      for (let k = 0; k < n; k++) {
        const s = s0 + p * (k + 0.5)
        if (k % 2) f.block(dark, s, p * 0.8, h0 + 0.12, h1 - 0.05, 0.24)
        else f.block(dark, s, p * 0.62, h0, h1, 0.13)
      }
    }
    for (const [h0, h1] of [[22.25, 23.25], [24.15, 25.2]]) figures(c - half(h1) + 0.8, c + half(h1) - 0.8, h0, h1)
    if (detail) for (const h of [21.98, 23.9, 25.87]) f.quad(dark, c, (half(h + 0.2) - 0.6) * 2, h + 0.03, h + 0.2, 0.07)
    figures(c - 0.5, c + 0.5, 30.98, 31.55)
    // The rosette: twelve petals of white plaster between glazed spokes round a sun.
    const rs = 28.65, seg = detail ? 24 : 14
    f.ring(brick, c, rs, 1.95, 2.28, 0.14, seg)
    f.disc(white, c, rs, 1.95, 0.14, seg)
    for (let k = 0; k < 12; k++) {
      const a = 2 * Math.PI * k / 12, b = a + Math.PI / 12
      f.bar(dark, [c + 0.4 * Math.cos(a), rs + 0.4 * Math.sin(a)], [c + 1.5 * Math.cos(a), rs + 1.5 * Math.sin(a)], detail ? 0.15 : 0.2, 0.21)
      if (detail) {
        // The pointed petal heads, two strokes each.
        const at = (r: number, q: number): [number, number] => [c + r * Math.cos(q), rs + r * Math.sin(q)]
        f.bar(dark, at(1.42, a), at(1.72, b - 0.09), 0.12, 0.28)
        f.bar(dark, at(1.72, b + 0.09), at(1.42, a + Math.PI / 6), 0.12, 0.28)
      }
    }
    if (detail) f.ring(dark, c, rs, 1.8, 1.95, 0.21, seg)
    f.ring(dark, c, rs, 0.34, 0.52, 0.35, detail ? 12 : 8)
    f.disc(white, c, rs, 0.34, 0.35, detail ? 12 : 8)
    // White niches beside the rosette, at its foot and at the tip.
    for (const g of [-1, 1]) {
      f.lancet(white, c + g * 2.45, 0.44, 27.1, 28.05, 0.07, 2)
      if (detail) {
        figures(c + g * 2.35 - 0.72, c + g * 2.35 + 0.72, 26.1, 27.05)
        for (const h of [22.5, 23.5, 24.55, 25.5]) f.lancet(white, c + g * (half(h) - 0.95), 0.42, h - 0.1, h + 0.42, 0.07 + 0.14, 2)
      }
    }
    f.lancet(white, c, 0.42, 31.8, 32.35 - 0.05, 0.14, 2)
    // Five pinnacles: the gable's foot, its shoulders, its tip.
    pinnacle(SXM, SY + 0.2, 0.36, AP - 0.7, AP + 0.9, AP + 1.8)
    for (const g of [-1, 1]) {
      pinnacle(SXM + g * c, SY + 0.2, 0.38, 19, 23.0, 24.2)
      pinnacle(SXM + g * 4.0, SY + 0.2, 0.36, 24, 28.6, 29.8)
    }
    // Below: four tall lancets in two pairs, traceried roundels, the portal under the western pair.
    for (const g of [-1, 1]) {
      const sill = g < 0 ? 9.6 : 4.6
      f.window(c + g * 2.25, 1.85, sill, 18.2, 3, g < 0 ? 2 : 4)
      f.window(c + g * 4.65, 1.85, sill, 18.2, 3, g < 0 ? 2 : 4)
      f.disc(white, c + g * 3.45, 18.75, 0.5, 0.07, detail ? 12 : 8)
      if (detail) { f.ring(dark, c + g * 3.45, 18.75, 0.5, 0.64, 0.14, 12); f.ring(dark, c + g * 3.45, 18.75, 0.16, 0.26, 0.14, 8) }
    }
    f.portal(c - 3.35, 2.1, 5.6, detail ? 4 : 3)
    f.buttress(c, 1.35, [[10.2, 1.8], [17.6, 1.2]])
    f.course(c + 0.7, 2 * c - 0.6, 2.9)
    // Diagonal corner buttresses.
    for (const g of [-1, 1]) {
      const x = g < 0 ? SX0 : SX1, r = Math.SQRT1_2, n: XY = [g * r, -r], t: XY = [-n[1], n[0]]
      const a: XY = [x - n[0] * 0.5 - t[0], SY - n[1] * 0.5 - t[1]]
      face(a, [a[0] + t[0] * 2, a[1] + t[1] * 2]).buttress(1, 1.4, [[3.2, 2.6], [9.8, 2.3], [16.2, 1.7]])
    }
    // The side walls: a broad blind arch; on the east eaves a row of brick posts.
    const We = face([SX0, -AY], [SX0, SY]), Ea = face([SX1, SY], [SX1, -AY])
    for (const w of [We, Ea]) w.frame(brick, w.L / 2, 4.4, 4.0, 18.2, 0.3, 0.25)
    if (detail) {
      Ea.frieze(0.8, Ea.L - 0.3, 19.2, 19.9)
      for (let k = 0; k < 7; k++) prism(brick, rect(SX1 + 0.02, SX1 + 0.34, SY + 1.5 + k * 0.95, SY + 1.84 + k * 0.95), 19.9, 21.9, true)
    }
  }

  // ===== The north transept: two gables ======================================
  {
    const xm = (NX0 + NX1) / 2, hw = (NX1 - NX0) / 4, K = (N_RIDGE - N_EAVE) / hw
    const back = (h: number) => AY - (h - EAVE_A) / SL_A - 0.35 // where the aisle roof reaches h
    face([NX1, 14], [NX1, NYF]).wall(brick, 0, N_EAVE)
    face([NX0, NYF], [NX0, 14]).wall(brick, 0, N_EAVE)
    const f = face([NX1, NYF], [NX0, NYF])
    f.wall(brick, 0, N_EAVE)
    f.buttress(f.L / 2, 1.3, [[10, 1.4], [17.4, 0.9]])
    f.frieze(0.4, f.L - 0.4, 19.1, 19.9)
    for (const g of [-1, 1]) {
      const x = xm + g * hw, c = NX1 - x // along the front, from its east end
      for (const e of [-1, 1]) {
        const ov = e * g > 0 ? 0.35 : 0, h = N_RIDGE - K * (hw + ov)
        slab(tile, [[x, NYF - 0.55, N_RIDGE], [x, back(N_RIDGE), N_RIDGE], [x + e * (hw + ov), back(h), h], [x + e * (hw + ov), NYF - 0.55, h]], 0.25)
      }
      // The gable wall: shoulders, a steep stepped head, a square knob.
      const G: [number, number][] = [[c - hw, N_EAVE], [c + hw, N_EAVE], [c + hw, 22.4], [c + 2.75, 22.4], [c, 26.2], [c - 2.75, 22.4], [c - hw, 22.4]]
      for (const [d, N] of [[0, 1], [-0.6, -1]] as [number, number][]) {
        poly(brick, [G[0], G[1], G[2], G[6]].map(([s, h]) => f.P(s, d ? h + (h < 21 ? -1 : 0) : h, d)), [0, N, 0])
        poly(brick, [G[3], G[4], G[5]].map(([s, h]) => f.P(s, h, d)), [0, N, 0])
      }
      for (let i = 1; i < 6; i++) {
        const a = G[i], b = G[i + 1]
        poly(brick, [f.P(a[0], a[1], 0), f.P(b[0], b[1], 0), f.P(b[0], b[1], -0.6), f.P(a[0], a[1], -0.6)], [-(b[1] - a[1]), 0, i === 1 ? 0.01 : 1])
      }
      for (const e of [-1, 1]) poly(brick, [f.P(c + e * hw, N_EAVE - 1, 0), f.P(c + e * hw, 22.4, 0), f.P(c + e * hw, 22.4, -0.6), f.P(c + e * hw, N_EAVE - 1, -0.6)], [-e, 0, 0])
      prism(brick, rect(x - 0.4, x + 0.4, NYF - 0.65, NYF + 0.08), 25.4, 26.8, true)
      if (detail) for (const e of [-1, 1]) for (let k = 0; k < 7; k++) {
        const u = (k + 0.5) / 7, s = c + e * 2.75 * (1 - u), h = 22.4 + 3.8 * u
        f.block(brick, s + e * 0.05, 0.28, h - 0.15, h + 0.22, 0.1, -0.5)
      }
      // White twin lancets: tall in the middle, short beside it, a small rosette over each.
      for (const [ds, h0, h1, rh] of [[0, 20.5, 23.9, 24.55], [-2.05, 20.5, 21.6, 22.0], [2.05, 20.5, 21.6, 22.0]] as [number, number, number, number][]) {
        for (const d of [-0.3, 0.3]) f.lancet(white, c + ds + d, 0.42, h0, h1, 0.07)
        if (detail) f.disc(dark, c + ds, rh, 0.28, 0.07, 8)
      }
      for (const e of [-1, 1]) pinnacle(x + e * (hw - 0.45), NYF - 0.25, 0.42, 20.4, 24.6, 25.9)
      // The windows below (no photo shows them: the aisles' pairs repeated).
      for (const d of [-1.0, 1.0]) f.window(c + d, 1.6, 4.6, 17.6, 3, 4)
      if (detail) {
        const X = g < 0 ? NX0 - 0.28 : NX1 - 0.04
        for (let k = 0; k < 6; k++) prism(brick, rect(X, X + 0.32, NYF - 1.9 - k * 0.95, NYF - 1.56 - k * 0.95), 19.6, 21.5, true)
      }
    }
    for (const g of [-1, 1]) {
      const x = g < 0 ? NX0 : NX1, r = Math.SQRT1_2, n: XY = [g * r, r], t: XY = [-n[1], n[0]]
      const a: XY = [x - n[0] * 0.5 - t[0], NYF - n[1] * 0.5 - t[1]]
      face(a, [a[0] + t[0] * 2, a[1] + t[1] * 2]).buttress(1, 1.2, [[10, 1.5], [16.5, 1.1]])
    }
  }

  return { brick, tile, dark, glaze, white, win }
}

// ===== Materials and night ==================================================
/**
 * Floodlighting as the night photos show it: the tower on all sides, the north
 * gables and the nave's north flank from the Frische Grube's side streets, the
 * west front more softly, the show gable and the choir faintly.
 */
const flood = (p: V3, n: V3) => {
  if (n[2] > 0.85) return 0
  const tower = p[0] < TE + 0.5 && Math.abs(p[1]) < TH + 0.6 && p[2] > 30
  if (tower) return n[2] > 0.5 ? 0.15 : 0.9
  if (p[0] < WEST + 0.8) return p[2] > 17 ? 0.75 : 0.5
  if (p[1] > 20 && p[0] > NX0 - 1 && p[0] < NX1 + 1 && p[2] > 18) return 0.9
  if (p[1] > 1 && p[2] > 19) return n[1] > 0.3 ? 0.85 : 0.5
  if (p[1] < SY + 0.5 && p[2] > 19) return 0.5
  return 0.15
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: Array<{ part: Part; material: MaterialSpec }> = [
      { part: m.brick, material: { ...finish('nikolai-brick', 0xa87461), floodlight: flood } },
      // The tiles take no floodlight: lit by the walls' rules the slopes came out as a patchwork of
      // orange and maroon. The north night photo lights the nave roof only in patches between the
      // tower's shadows, which a model can't show, so the roofs stay one even dark red.
      { part: m.tile, material: finish('nikolai-tile', 0xc87058) },
      { part: m.dark, material: { ...finish('nikolai-copper-brown', 0x544846, 0.7), floodlight: (p, n) => 0.5 * flood(p, n) } },
      { part: m.glaze, material: { ...finish('nikolai-glazed-brick', 0x737770, 0.6), floodlight: flood } },
      { part: m.white, material: { ...finish('nikolai-limewash', 0xf3ece0), floodlight: flood } },
      { part: m.win, material: { ...PALETTE.window, color: 0x5b6a76 } },
    ]
    const name = detail ? 'wismar-nikolaikirche.detail' : 'wismar-nikolaikirche'
    const glb = writeGlb('wismar-nikolaikirche', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
