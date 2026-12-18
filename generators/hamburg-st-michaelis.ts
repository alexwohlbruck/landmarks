/**
 * Hauptkirche St. Michaelis, "der Michel" (Ernst Georg Sonnin and Johann
 * Leonhard Prey 1751-1786; rebuilt after the fire of 1906 to the old form,
 * 1907-1912): original procedural geometry, CC0-1.0.
 * bun generators/hamburg-st-michaelis.ts
 * Writes models/hamburg-st-michaelis.glb (Low) and
 * models/hamburg-st-michaelis.detail.glb (High).
 *
 * Model frame: x along the church's axis towards the east (the choir), y to
 * the north, z up, metres. The placement's bearing (357) turns the frame 3
 * degrees anticlockwise, as the OSM outline is. Origin = the outline's
 * centroid, 9.978917 E, 53.548403 N. The plan is drawn symmetric about the
 * axis y = 0, as the church is.
 *
 * Ground. Heights in this file count from the street at the tower
 * (Englische Planke, about 19 m NN on the map's terrain). Mapterhorn under
 * the footprint runs from 18.1 m NN (the north-west) to about 20 m (the
 * east), so the street is written LIFT = 1 m above y = 0 and the walls run
 * down to y = 0; the east end sinks about 1.5 m into the map's ground, where
 * the real church stands on its plinth and terrace. Catalog elevation 0.
 *
 * What makes it the Michel, and how each is drawn
 * 1. The 132 m tower: a square brick tower with a sandstone top stage, then
 *    the dark copper-clad shaft with chamfered corners, round corner columns,
 *    flat pilasters and a stack of openings per face, its flared cornice and
 *    gallery, the clock stage with the four 8 m clock faces (gold rings and
 *    hands on dark dials), the open colonnade of eight columns (the viewing
 *    level), the drum, the ribbed dome, the spire, ball, vane and cross, all
 *    in the same near-black copper today (photos of 2025-26).
 * 2. The brick cross-shaped hall church: giant brick pilasters with
 *    sandstone capitals, tall round-headed windows in sandstone frames, a
 *    white main cornice running round every wall, chamfered corners.
 * 3. The big brown copper mansard roof: a steep lower ring with dormers and
 *    a shallower hipped upper roof, the nave's ridge higher than the
 *    transept's, a small turret with a cross on the east end of the ridge.
 * 4. The transept fronts (north and south): a great round arch holding a
 *    three-light window, the columned sandstone portal under it, and the
 *    curved sandstone gable with its lunette window above the cornice.
 * 5. The tower's west portal with St. Michael in bronze over it.
 *
 * Sources
 * - OSM way/22731336 (outline) and its building:part ways (the tower stages
 *   361774959, 362567699, 361774961, 314911907, the arms 361423181,
 *   361423190, 697355085-088), (c) OpenStreetMap contributors, ODbL: the
 *   plan. Their stage heights were checked against the photos and only
 *   partly followed (see below).
 * - LGV Hamburg orthophoto 2024 (DOP, 20 cm) and LoD2-DE building heights,
 *   Freie und Hansestadt Hamburg, Landesbetrieb Geoinformation und
 *   Vermessung (LGV), Datenlizenz Deutschland Namensnennung 2.0
 *   (dl-de/by-2-0): the roof plan, its hips and valleys and its brown
 *   colour; the tower's place (the ball at 9.97851 E, 53.54838 N); the body's
 *   laser-measured top, 51.8 m NN = 32.8 m above the street (measuredHeight
 *   32.77 m). The LoD2 model has no tower.
 * - Plan in "Hamburg. Historisch-topographische und baugeschichtliche
 *   Mittheilungen" (1868), p. 116, public domain, scale in Hamburg feet:
 *   tower 21.8 m square, church 71 m long and 54 m across the transepts.
 *   https://commons.wikimedia.org/wiki/File:116_of_%27Hamburg-_historisch-topographische_und_baugeschichtliche_Mittheilungen._Den_Mitgliedern_der_XV._Versammlung_deutscher_Architecten_und_Ingenieure_dargebracht_von_dem_Architectonischen_Vereine%27_(11084990046).jpg
 * - Published (https://de.wikipedia.org/wiki/Hauptkirche_Sankt_Michaelis):
 *   tower 132.14 m; viewing platform 83 m above the street (105.90 m minus
 *   22.46 m street level, from the building drawing); clock faces 8 m across,
 *   minute hand 4.91 m, hour hand 3.65 m; nave higher than the transept;
 *   interior 52 x 44 m, 27 m high.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg 20260815 St. Michaelis 02", NutzerAusBerlin, CC0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_St._Michaelis_02.jpg
 *   "Hamburg 20260815 St. Michaelis 01", NutzerAusBerlin, CC0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_St._Michaelis_01.jpg
 *   "Hamburg, Blick von der Elbphilharmonie zum Turm der Sankt-Michaelis-Kirche", Dguendel, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Blick_von_der_Elbphilharmonie_zum_Turm_der_Sankt-Michaelis-Kirche.jpg
 *   "Hauptkirche St. Michaelis - Hamburg 02", Llez, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hauptkirche_St._Michaelis_-_Hamburg_02.jpg
 *   "Hauptkirche St. Michaelis - Hamburg 03", Llez, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hauptkirche_St._Michaelis_-_Hamburg_03.jpg
 *   "Hamburg kosciol sw Michala 01", Andrzej Otrebski, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_kosciol_sw_Michala_01.jpg
 *   "Hamburg, St. Michaelis -- 2025 -- 2853", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_St._Michaelis_--_2025_--_2853.jpg
 *   "Hamburg - St. Michaelis - south", Freepenguin, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_St._Michaelis_-_south.jpg
 *   "Hamburg - St. Michaelis - north", Freepenguin, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_St._Michaelis_-_north.jpg
 *   "Der-Hamburger-Michel-2013-Juli", Bremerbusch, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Der-Hamburger-Michel-2013-Juli.jpg
 *   "Hamburg-Neustadt, Hamburg, Germany - panoramio (24)", hh oldman, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg-Neustadt,_Hamburg,_Germany_-_panoramio_(24).jpg
 *   "Hamburger Michel", Andre Beyer, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburger_Michel.jpg
 *   "Hamburg - Hauptkirche St. Michaelis (2)", Fred Romero, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Hauptkirche_St._Michaelis_(2).jpg
 *
 * Measured / published / estimated
 * - Tower heights: measured on "St. Michaelis 02" (a long telephoto, so
 *   heights scale evenly), scaled so the vane's top is the published
 *   132.14 m and checked against the published 83 m platform, which lands
 *   on the colonnade's floor (84 m) and against the 8 m clock faces (the
 *   same scale to within 2 percent): sandstone stage top 37 m, copper shaft
 *   37-63.3 m, cornice to 67.3 m, gallery, clock stage 67.3-82.2 m (clock
 *   centre 75.7 m), colonnade 84-95.7 m, drum to 100.6 m, dome to 108.7 m,
 *   spire to 126 m, ball 127 m. OSM's stage heights (shaft to 84 m) don't
 *   fit these photos and were not used.
 * - Tower widths: brick tower 20.4 m (OSM, and 21.8 m on the 1868 plan);
 *   shaft 16.5 m with 1.5 m chamfers, from OSM and the shaft's diagonal width
 *   on the photo; dome 12 m (photo; OSM 12.8 m).
 * - Body: plan from OSM, simplified and made symmetric. Eaves 22.3 m and the
 *   roof estimated from "St. Michaelis 01" and the Elbphilharmonie photo
 *   (roof break 27.8 m). The ridges follow LoD2 (laser-measured top 32.8 m
 *   above the ground, +-1 m): nave ridge 33.5 m, transept ridge 32.1 m
 *   above the street. The photos alone put the nave ridge 2-3 m higher;
 *   LoD2 was preferred.
 * - Estimated from photos: windows, pilasters, portals, the transept
 *   gables, the dormers, the turret on the ridge.
 * - Invented or unseen: the east end's windows (no photo shows it squarely;
 *   drawn like the arms' walls), the roof dormers' count on the east
 *   facets, the inside of the colonnade (a stair drum). Statue and portal
 *   ornament are posed masses.
 * - The spire, rod and colonnade columns are drawn about a third thicker
 *   than they are so they hold at phone sizes.
 * - Colours sampled from "Kirchturm 2025 2850" and "St. Michaelis 01/02",
 *   pulled to the palette's lightness: deep red-brown brick, cream
 *   sandstone, near-black brown copper for the whole tower top (shaft,
 *   clock stage, colonnade, dome, spire), lighter brown copper for the
 *   church roof (also the orthophoto). The colonnade capitals' green and
 *   the bronze statue's green are folded into the dark copper to keep six
 *   materials.
 * - Night: the church and tower are floodlit; walls and the tower's shaft
 *   carry _FLOODLIGHT, and the gold of the clocks glows (neon).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** Height of the street above the model's base; the walls run down to y = 0. */
const LIFT = 1
type XY = [number, number]
const Z = (h: number) => (h <= 0 ? 0 : h + LIFT)

// ===== Plan =================================================================
// Nave piece (convex): the west arm, the crossing and the east arm with its
// chamfered end. Transept piece (convex): the north and south arms.
const NAVE: XY[] = [
  [-25.6, -10.2], [-22, -17.3], [27.5, -17.3], [35, -7], [35, 7], [27.5, 17.3], [-22, 17.3], [-25.6, 10.2],
]
const TRANS: XY[] = [
  [-10, -23.5], [-6.5, -26.5], [13.5, -26.5], [17, -23.5], [17, 23.5], [13.5, 26.5], [-6.5, 26.5], [-10, 23.5],
]
const XT = -26.8, TW = 10.2 // tower centre on the axis, half width

// Heights above the street
const PLINTH = 2.0, SILL = 6.0, SPRING = 16.3, WIN = 3.2
const CORN0 = 19.6, EAVE = 22.3
const BREAK = 2.5, STEEP = 2.2, UPPER = 0.37 // mansard: steep ring 2.5 m deep, then 0.37 slope

function build(detail: boolean) {
  const brick = new Part()
  const sand = new Part()
  const copper = new Part() // the tower's dark copper, the roof, dials, doors
  const roof = new Part() // the church roof, its dormers and turret: lighter brown copper
  const patina = copper // the dome, spire, capitals and statue are the tower's dark copper today
  const win = new Part()
  const gold = new Part()
  const seg = detail ? 16 : 12

  /** A planar convex polygon (heights already in model z), facing `out`. */
  function rawPoly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const area = Math.hypot(
        (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]),
        (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]),
        (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]),
      )
      if (area > 1e-6) part.tri(a, b, c)
    }
  }
  /** The same, with street-relative heights. */
  const poly = (part: Part, pts: V3[], out: V3) => rawPoly(part, pts.map(([x, y, h]): V3 => [x, y, Z(h)]), out)

  /** A vertical prism over a convex ring (counter-clockwise), heights street-relative. */
  function prism(part: Part, ring: XY[], h0: number, h1: number, top: Part | null = part, bottom = false) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], h0], [b[0], b[1], h0], [b[0], b[1], h1], [a[0], a[1], h1]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (top) poly(top, ring.map(([x, y]): V3 => [x, y, h1]), [0, 0, 1])
    if (bottom) poly(part, ring.map(([x, y]): V3 => [x, y, h0]), [0, 0, -1])
  }
  /** A box between two corners, street-relative heights. */
  const box = (part: Part, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, top: Part | null = part) =>
    prism(part, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], h0, h1, top)

  /** Offset a convex counter-clockwise ring outward by `o`. */
  function offset(ring: XY[], o: number): XY[] {
    const n = ring.length
    return ring.map((p, i) => {
      const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n]
      const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
      const n1: XY = [e1[1], -e1[0]], n2: XY = [e2[1], -e2[0]]
      const m = norm([n1[0] + n2[0], n1[1] + n2[1]])
      const k = o / (m[0] * n1[0] + m[1] * n1[1])
      return [p[0] + m[0] * k, p[1] + m[1] * k] as XY
    })
  }
  function norm(v: XY): XY { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

  /** A square of half width `h` with corners cut by `c`, counter-clockwise. */
  const chamfered = (cx: number, cy: number, h: number, c: number): XY[] => [
    [cx - h + c, cy - h], [cx + h - c, cy - h], [cx + h, cy - h + c], [cx + h, cy + h - c],
    [cx + h - c, cy + h], [cx - h + c, cy + h], [cx - h, cy + h - c], [cx - h, cy - h + c],
  ]
  /** A circle ring, counter-clockwise. */
  const circle = (cx: number, cy: number, r: number, n = seg): XY[] =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos(2 * Math.PI * i / n), cy + r * Math.sin(2 * Math.PI * i / n)] as XY)
  /** A solid of revolution as [radius, height] steps, closed on top. */
  function turned(part: Part, cx: number, cy: number, steps: [number, number][], n = seg, top = true) {
    const rings = steps.map(([r, h]) => circle(cx, cy, Math.max(r, 0.01), n).map(([x, y]): V3 => [x, y, Z(h)]))
    part.loft(rings)
    const [r, h] = steps[steps.length - 1]
    if (top && r > 0.03) part.cap(circle(cx, cy, r, n).map(([x, y]): V3 => [x, y, Z(h)]), true)
  }

  /**
   * A wall's own frame: s runs along it, left to right seen from outside,
   * from `origin`; d is out of the wall; heights street-relative.
   */
  function face(origin: XY, out: XY) {
    const t: XY = [-out[1], out[0]]
    const P = (s: number, h: number, d = 0): V3 => [origin[0] + t[0] * s + out[0] * d, origin[1] + t[1] * s + out[1] * d, h]
    const N: V3 = [out[0], out[1], 0]
    const rect = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.05) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
    /** A round-headed shape: jambs to `spring`, then a semicircle. */
    const arch = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.05, n = detail ? 10 : 6) => {
      const r = w / 2, pts: V3[] = [P(s - r, h0, d), P(s + r, h0, d)]
      for (let i = 0; i <= n; i++) pts.push(P(s + r * Math.cos(Math.PI * i / n), spring + r * Math.sin(Math.PI * i / n), d))
      poly(part, pts, N)
    }
    /** An annulus segment (an arch's archivolt), from angle a0 to a1. */
    const ring = (part: Part, s: number, hc: number, r0: number, r1: number, d = 0.05, a0 = 0, a1 = Math.PI, n = detail ? 12 : 8) => {
      for (let i = 0; i < n; i++) {
        const u = a0 + (a1 - a0) * i / n, v = a0 + (a1 - a0) * (i + 1) / n
        poly(part, [P(s + r0 * Math.cos(u), hc + r0 * Math.sin(u), d), P(s + r1 * Math.cos(u), hc + r1 * Math.sin(u), d),
          P(s + r1 * Math.cos(v), hc + r1 * Math.sin(v), d), P(s + r0 * Math.cos(v), hc + r0 * Math.sin(v), d)], N)
      }
    }
    const disc = (part: Part, s: number, h: number, r: number, d = 0.05, n = seg) =>
      poly(part, Array.from({ length: n }, (_, i) => P(s + r * Math.cos(2 * Math.PI * i / n), h + r * Math.sin(2 * Math.PI * i / n), d)), N)
    /** A block standing out of the wall: front, sides and top. */
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, d0 = 0, topPart: Part | null = part) => {
      const [a, b] = [s - w / 2, s + w / 2]
      poly(part, [P(a, h0, d), P(b, h0, d), P(b, h1, d), P(a, h1, d)], N)
      poly(part, [P(a, h0, d0), P(a, h0, d), P(a, h1, d), P(a, h1, d0)], [-t[0], -t[1], 0])
      poly(part, [P(b, h0, d0), P(b, h0, d), P(b, h1, d), P(b, h1, d0)], [t[0], t[1], 0])
      if (topPart) poly(topPart, [P(a, h1, d0), P(b, h1, d0), P(b, h1, d), P(a, h1, d)], [0, 0, 1])
      if (h0 > 0.01) poly(part, [P(a, h0, d0), P(b, h0, d0), P(b, h0, d), P(a, h0, d)], [0, 0, -1])
    }
    /** A triangular pediment block. */
    const pediment = (part: Part, s: number, w: number, h0: number, h1: number, d: number) => {
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s, h1, d)], N)
      const up = (sg: number): V3 => [out[0] * 0 + t[0] * sg * (h1 - h0), t[1] * sg * (h1 - h0), w / 2]
      poly(part, [P(s - w / 2, h0, 0), P(s, h1, 0), P(s, h1, d), P(s - w / 2, h0, d)], up(-1))
      poly(part, [P(s + w / 2, h0, 0), P(s + w / 2, h0, d), P(s, h1, d), P(s, h1, 0)], up(1))
    }
    return { P, N, t, rect, arch, ring, disc, block, pediment }
  }
  type Face = ReturnType<typeof face>

  /** A tall round-headed church window in a sandstone frame. */
  function tallWindow(f: Face, s: number, w = WIN, h0 = SILL, spring = SPRING) {
    f.arch(sand, s, w + 0.8, h0 - 0.5, spring, 0.12)
    f.arch(win, s, w, h0, spring, 0.2)
    if (detail) {
      // Mullion and transoms, as flush sandstone bars, and a keystone.
      f.rect(sand, s, 0.16, h0, spring + w / 2 - 0.05, 0.24)
      for (const h of [h0 + (spring - h0) * 0.36, h0 + (spring - h0) * 0.72, spring]) f.rect(sand, s, w, h - 0.08, h + 0.08, 0.24)
      f.block(sand, s, 0.9, spring + w / 2 - 0.1, spring + w / 2 + 0.9, 0.3, 0.1)
      f.block(sand, s, w + 1.2, h0 - 0.7, h0 - 0.4, 0.3, 0.1) // sill
    }
  }

  // ===== The church body ===================================================
  for (const piece of [NAVE, TRANS]) {
    prism(brick, piece, 0, CORN0, null)
    prism(sand, offset(piece, 0.25), 0, PLINTH, sand)
    // The main cornice: architrave band, then the projecting cornice.
    prism(sand, offset(piece, 0.3), CORN0, CORN0 + 1.2, null)
    prism(sand, offset(piece, 0.9), CORN0 + 1.2, EAVE, roof, true)
    if (detail) prism(sand, offset(piece, 0.55), CORN0 + 0.95, CORN0 + 1.2, null, true)
  }

  // Roof: each convex piece gets a mansard by the edge-plane envelope; the
  // two pieces overlap, so the nave's and transept's roofs meet in valleys.
  type Band = { d0: number; d1: number; h0: number; h1: number }
  function envelopeRoof(part: Part, ring: XY[], bands: Band[]) {
    const n = ring.length
    const lines = ring.map((a, i) => {
      const b = ring[(i + 1) % n], e = norm([b[0] - a[0], b[1] - a[1]])
      const nn: XY = [-e[1], e[0]] // inward for a counter-clockwise ring
      return { a, nn, d: (p: XY) => (p[0] - a[0]) * nn[0] + (p[1] - a[1]) * nn[1] }
    })
    const clip = (pts: XY[], f: (p: XY) => number) => {
      const res: XY[] = []
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], q = pts[(i + 1) % pts.length], fp = f(p), fq = f(q)
        if (fp <= 1e-9) res.push(p)
        if ((fp < -1e-9 && fq > 1e-9) || (fp > 1e-9 && fq < -1e-9)) {
          const k = fp / (fp - fq)
          res.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k])
        }
      }
      return res
    }
    lines.forEach((L, i) => {
      let region: XY[] = [...ring]
      lines.forEach((M, j) => { if (j !== i) region = clip(region, (p) => L.d(p) - M.d(p)) })
      for (const B of bands) {
        let r = clip(region, (p) => B.d0 - L.d(p))
        r = clip(r, (p) => L.d(p) - B.d1)
        if (r.length < 3) continue
        const pts = r.map((p): V3 => [p[0], p[1], B.h0 + (L.d(p) - B.d0) * (B.h1 - B.h0) / (B.d1 - B.d0)])
        poly(part, pts, [0, 0, 1])
      }
    })
  }
  const roofBands = (half: number): Band[] => [
    { d0: 0, d1: BREAK, h0: EAVE, h1: EAVE + BREAK * STEEP },
    { d0: BREAK, d1: half + 1, h0: EAVE + BREAK * STEEP, h1: EAVE + BREAK * STEEP + (half + 1 - BREAK) * UPPER },
  ]
  const ROOF_NAVE = offset(NAVE, 0.6), ROOF_TRANS = offset(TRANS, 0.6)
  envelopeRoof(roof, ROOF_NAVE, roofBands(17.9))
  envelopeRoof(roof, ROOF_TRANS, roofBands(27.1))
  const BREAK_H = EAVE + BREAK * STEEP
  const RIDGE_NAVE = BREAK_H + (17.9 - BREAK) * UPPER
  // A thin sandstone lip along the mansard's break, as the photos show.
  if (detail) for (const r of [ROOF_NAVE, ROOF_TRANS]) {
    const o = offset(r, -BREAK)
    o.forEach((a, i) => {
      const b = o[(i + 1) % o.length]
      const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
      const lip: V3[] = [[a[0], a[1], BREAK_H - 0.25], [b[0], b[1], BREAK_H - 0.25], [b[0], b[1], BREAK_H + 0.05], [a[0], a[1], BREAK_H + 0.05]]
      poly(sand, lip, out)
      poly(sand, lip, [-out[0], -out[1], 0]) // its back stands above the upper roof
    })
  }

  /** A dormer on the steep roof ring, on the roof edge a->b (outer ring), at s. */
  function dormer(a: XY, b: XY, s: number, round: boolean) {
    const e = norm([b[0] - a[0], b[1] - a[1]]), out: XY = [e[1], -e[0]]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (s < 1.6 || s > L - 1.6) return
    const dIn = 0.55 // the dormer's front, in from the roof edge
    const o: XY = [a[0] - out[0] * dIn, a[1] - out[1] * dIn]
    const f = face(o, out)
    const w = 2.6, h0 = EAVE + dIn * STEEP - 0.2, h1 = h0 + 3.1, back = 3.4
    f.block(roof, s, w, h0, h1, 0, -back, null)
    // A curved hood: a segmental roof over the front, falling back to the roof.
    const n = detail ? 6 : 3
    for (let i = 0; i < n; i++) {
      const u = Math.PI * i / n, v = Math.PI * (i + 1) / n
      const pu = (k: number) => [s + (w / 2 + 0.15) * Math.cos(k), h1 + 0.7 * Math.sin(k)] as const
      const [s0, z0] = pu(u), [s1, z1] = pu(v)
      poly(roof, [f.P(s0, z0, 0.15), f.P(s1, z1, 0.15), f.P(s1, z1, -back), f.P(s0, z0, -back)], [out[0] * 0, out[1] * 0, 1])
    }
    poly(roof, Array.from({ length: n + 1 }, (_, i) => {
      const k = Math.PI * i / n
      return f.P(s + (w / 2 + 0.15) * Math.cos(k), h1 + 0.7 * Math.sin(k), 0.15)
    }), f.N)
    if (round) f.disc(win, s, h0 + 1.5, 0.75, 0.04, detail ? 12 : 8)
    else f.arch(win, s, 1.5, h0 + 0.5, h0 + 2.0, 0.04, detail ? 6 : 4)
    if (detail) {
      f.rect(sand, s - w / 2 + 0.12, 0.24, h0, h1, 0.06)
      f.rect(sand, s + w / 2 - 0.12, 0.24, h0, h1, 0.06)
    }
  }
  const dormerEdges = (ring: XY[], keep: (a: XY, b: XY) => number[]) => ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    for (const s of keep(a, b)) dormer(a, b, s, false)
  })
  // Lower ring dormers: over the window bays (from "St. Michaelis 01").
  dormerEdges(ROOF_NAVE, (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (Math.abs(a[1] - b[1]) < 0.1 && Math.abs(a[1]) > 17) {
      // Long sides: the west arm and the east arm bays, not under the transept.
      const x0 = Math.min(a[0], b[0]), dir = Math.sign(b[0] - a[0])
      return [-16, 22.3].map((x) => (dir > 0 ? x - a[0] : a[0] - x)).filter((s) => s > 0 && s < L && (x0 + 0 || true))
    }
    if (L > 10) return [L / 2] // the chamfers and the east end
    return []
  })
  dormerEdges(ROOF_TRANS, (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (Math.abs(a[1] - b[1]) < 0.1 && Math.abs(a[1]) > 26) return [L * 0.17, L * 0.83] // ends, beside the gable
    if (Math.abs(a[0] - b[0]) < 0.1) return [] // hidden sides
    return []
  })
  // Upper roof: small round dormers (detail only).
  if (detail) {
    for (const sy of [-1, 1]) for (const x of [-14, 24]) {
      const y = sy * (17.9 - BREAK - 1.2), h = BREAK_H + 1.2 * UPPER
      const f = face([x, y], [0, sy])
      f.block(roof, 0, 1.6, h - 0.3, h + 1.6, 0.0, -2.5)
      f.pediment(roof, 0, 2.0, h + 1.6, h + 2.4, 0.1)
      f.disc(win, 0, h + 0.75, 0.5, 0.04, 10)
    }
  }

  // The turret on the east end of the nave ridge, and a finial on the west.
  {
    // Where the nave's ridge ends at the east hips.
    let rx = 35
    const dmin = (x: number) => Math.min(...ROOF_NAVE.map((a, i) => {
      const b = ROOF_NAVE[(i + 1) % ROOF_NAVE.length], e = norm([b[0] - a[0], b[1] - a[1]])
      return (x - a[0]) * -e[1] + (0 - a[1]) * e[0]
    }))
    while (rx > 0 && dmin(rx) < 17.9 - 0.05) rx -= 0.05
    box(roof, rx - 1.1, rx + 1.1, -1.1, 1.1, RIDGE_NAVE - 1.5, RIDGE_NAVE + 1.2)
    turned(roof, rx, 0, [[1.25, RIDGE_NAVE + 1.2], [0.5, RIDGE_NAVE + 2.6], [0.14, RIDGE_NAVE + 7.5]], 6)
    turned(gold, rx, 0, [[0.1, RIDGE_NAVE + 7.4], [0.08, RIDGE_NAVE + 10]], 4)
    box(gold, rx - 0.06, rx + 0.06, -0.55, 0.55, RIDGE_NAVE + 9.0, RIDGE_NAVE + 9.2)
    turned(roof, -6.8, 0, [[0.4, RIDGE_NAVE - 0.3], [0.25, RIDGE_NAVE + 1.0], [0.05, RIDGE_NAVE + 2.2]], 6)
  }

  // Walls: windows, pilasters and capitals on every exposed face. Each face
  // lists its windows (s along it) and pilasters.
  type Wall = { a: XY; b: XY; win: number[]; pil: number[]; kind?: 'front' | 'corner' | 'east' }
  const north: Wall[] = [
    { a: [-22, 17.3], b: [-25.6, 10.2], win: [], pil: [0.8, 7.1], kind: 'corner' },
    { a: [-10, 17.3], b: [-22, 17.3], win: [3.25, 8.75], pil: [0.75, 6, 11.25] },
    { a: [-10, 23.5], b: [-10, 17.3], win: [3.1], pil: [0.75] },
    { a: [-6.5, 26.5], b: [-10, 23.5], win: [2.3], pil: [] },
    { a: [13.5, 26.5], b: [-6.5, 26.5], win: [3.3, 16.7], pil: [0.8, 5.4, 14.6, 19.2], kind: 'front' },
    { a: [17, 23.5], b: [13.5, 26.5], win: [2.3], pil: [] },
    { a: [17, 17.3], b: [17, 23.5], win: [3.1], pil: [5.45] },
    { a: [27.5, 17.3], b: [17, 17.3], win: [2.9, 7.6], pil: [0.75, 5.25, 9.75] },
    { a: [35, 7], b: [27.5, 17.3], win: [3.6, 9.1], pil: [0.8, 6.35, 11.9] },
  ]
  const walls: Wall[] = [
    ...north,
    ...north.map((w) => ({ ...w, a: [w.b[0], -w.b[1]] as XY, b: [w.a[0], -w.a[1]] as XY, win: w.win.map((s) => len(w) - s), pil: w.pil.map((s) => len(w) - s) })),
    { a: [35, -7], b: [35, 7], win: [3.6, 10.4], pil: [0.8, 7, 13.2], kind: 'east' },
  ]
  function len(w: Wall) { return Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]) }
  for (const w of walls) {
    const L = len(w), e = norm([w.b[0] - w.a[0], w.b[1] - w.a[1]]), out: XY = [e[1], -e[0]]
    const f = face(w.a, out)
    for (const s of w.win) tallWindow(f, s, L < 7 ? 2.6 : WIN)
    for (const s of w.pil) {
      f.block(brick, s, 1.4, detail ? PLINTH + 0.3 : PLINTH, CORN0, 0.35, 0, null)
      f.block(sand, s, 1.8, CORN0 - 1.3, CORN0, 0.55, 0) // capital
      if (detail) {
        f.block(sand, s, 1.7, PLINTH, PLINTH + 0.6, 0.5, 0) // base
        f.block(sand, s, 1.05, CORN0 - 2.0, CORN0 - 1.3, 0.45, 0, null) // volute block
      }
    }
    if (detail) {
      // Brick panels under the windows are framed by a sandstone string course.
      f.rect(sand, L / 2, L - 0.2, SILL - 0.9, SILL - 0.6, 0.08)
    }
    if (w.kind === 'corner') {
      // The diagonal stair corners beside the tower: a door, a window over it.
      const s = L / 2
      f.block(sand, s, 3.2, 0, 4.6, 0.3)
      f.arch(copper, s, 1.8, 0, 3.0, 0.35)
      tallWindow(f, s, 2.2, 7.5, 15.5)
    }
    if (w.kind === 'front') transeptFront(f, L / 2)
  }

  /** The transept front's central bay: great arch, three-light window, portal, curved gable. */
  function transeptFront(f: Face, c: number) {
    // The great arch: a sandstone archivolt framing a brick recess.
    f.ring(sand, c, 14.8, 3.75, 4.35, 0.15)
    f.rect(sand, c - 4.05, 0.6, 8.2, 14.8, 0.15)
    f.rect(sand, c + 4.05, 0.6, 8.2, 14.8, 0.15)
    // Three lights: a round-headed centre and two lower side lights.
    f.arch(sand, c, 3.3, 8.6, 13.4, 0.12)
    f.arch(win, c, 2.6, 9.0, 13.4, 0.2)
    for (const k of [-1, 1]) {
      f.rect(sand, c + k * 2.65, 1.6, 9.0, 13.9, 0.12)
      f.rect(win, c + k * 2.65, 1.1, 9.4, 13.6, 0.2)
    }
    // The portal: a projecting sandstone frontispiece with a crowning cornice.
    f.block(sand, c, 7.6, 0, 7.4, 0.7)
    f.block(sand, c, 8.4, 7.4, 8.4, 1.0)
    f.arch(copper, c, 2.6, 0.3, 4.5, 0.75)
    if (detail) {
      for (const k of [-1, 1]) for (const dx of [2.2, 3.3]) {
        f.block(sand, c + k * dx, 0.75, 0.6, 7.4, 1.05, 0.7, null) // paired columns
      }
      f.block(sand, c, 3.6, 8.4, 9.2, 0.6, 0) // cartouche
      f.ring(sand, c, 4.5, 1.3, 1.6, 0.8) // door's arch
    }
    // The curved gable above the cornice.
    const hc = 22.736, R = 5.864, W = 5.8, SIDE = 23.6
    const prof: [number, number][] = [[-W, EAVE - 0.8], [W, EAVE - 0.8]]
    const a0 = Math.asin((SIDE - hc) / R)
    const n = detail ? 12 : 8
    for (let i = 0; i <= n; i++) {
      const u = a0 + (Math.PI - 2 * a0) * i / n
      prof.push([R * Math.cos(u), hc + R * Math.sin(u)])
    }
    const front = 0.8, back = -2.2
    poly(sand, prof.map(([s, h]) => f.P(c + s, h, front)), f.N)
    for (let i = 2; i <= prof.length; i++) {
      // the edges round the profile (counter-clockwise), the last closing back to its start; the base stays open in the roof
      const [s0, h0] = prof[i - 1], [s1, h1] = prof[i % prof.length]
      const nn: V3 = [f.t[0] * (h1 - h0), f.t[1] * (h1 - h0), -(s1 - s0)]
      poly(sand, [f.P(c + s0, h0, front), f.P(c + s1, h1, front), f.P(c + s1, h1, back), f.P(c + s0, h0, back)], nn)
    }
    poly(sand, prof.map(([s, h]) => f.P(c + s, h, back)), [-f.N[0], -f.N[1], 0]) // the back, where it stands above the roof
    // Brick field and the lunette window.
    f.arch(brick, c, 9.4, EAVE - 0.2, EAVE + 1.4, front + 0.05, n)
    f.ring(sand, c, EAVE + 1.0, 2.6, 3.05, front + 0.1, 0, Math.PI, n)
    f.rect(sand, c, 6.1, EAVE - 0.2, EAVE + 1.0, front + 0.1)
    f.arch(win, c, 5.2, EAVE, EAVE + 1.0, front + 0.16, n)
  }

  // ===== The tower ==========================================================
  const T = (h: number, ring: XY[], h1: number, part = brick, top: Part | null = null) => prism(part, ring, h, h1, top)
  const sq = (half: number): XY[] => [[XT - half, -half], [XT + half, -half], [XT + half, half], [XT - half, half]]
  T(0, sq(TW + 0.25), PLINTH, sand, sand)
  T(PLINTH, sq(TW), 12.5)
  T(12.5, sq(TW + 0.25), 13.6, sand, sand)
  T(13.6, sq(TW - 0.2), 30.2)
  // Stepped brick corner pilasters.
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const x0 = XT + sx * (TW - 2.4), x1 = XT + sx * TW, y0 = sy * (TW - 2.4), y1 = sy * TW
    box(brick, Math.min(x0, x1), Math.max(x0, x1), Math.min(y0, y1), Math.max(y0, y1), 13.6, 30.2, null)
  }
  T(30.2, sq(TW + 0.45), 31.0, sand, sand)
  T(31.0, sq(TW + 0.3), 35.6, sand, null)
  T(35.6, sq(TW + 0.8), 36.3, sand, null)
  T(36.3, sq(TW + 1.4), 37.0, sand, copper)
  if (detail) T(35.3, sq(TW + 0.55), 35.6, sand, null)
  // Tower faces: west portal and window, small windows in the sandstone stage.
  const towerFaces: [XY, XY][] = [
    [[XT - TW, TW], [-1, 0]], [[XT - TW, -TW], [0, -1]], [[XT + TW, -TW], [1, 0]], [[XT + TW, TW], [0, 1]],
  ]
  towerFaces.forEach(([o, out], k) => {
    const f = face(o, out)
    const c = TW
    for (const s of [c - 5.5, c, c + 5.5]) f.rect(win, s, 1.1, 32.2, 34.0, 0.35)
    if (detail) for (const s of [c - 8.0, c - 2.8, c + 2.8, c + 8.0]) f.block(sand, s, 0.6, 31.0, 35.3, 0.45, 0.3, null) // triglyph brackets
    if (k === 0) {
      // The west portal, the tall window and St. Michael over the door.
      f.block(sand, c, 9.0, 0, 11.6, 1.4)
      f.block(sand, c, 10.0, 11.6, 12.6, 1.8)
      f.arch(win, c, 3.4, 5.2, 7.0, 1.52)
      f.arch(copper, c, 3.4, 0.3, 5.2, 1.46, 2)
      tallWindow(face([XT - TW + 0.2, TW], [-1, 0]), c, 3.4, 16.0, 23.6)
      if (detail) {
        for (const k2 of [-1, 1]) for (const dx of [2.6, 3.8]) {
          // Paired round columns on the portal.
          const P = f.P(c + k2 * dx, 0, 1.9)
          turned(sand, P[0], P[1], [[0.48, 0.6], [0.42, 1.0], [0.36, 10.4], [0.5, 11.0], [0.5, 11.6]], 10)
        }
        f.ring(sand, c, 7.0, 1.7, 2.2, 1.5)
      }
      // St. Michael: a posed bronze mass with raised wings and a spear.
      const P = f.P(c, 0, 1.2)
      const mx = P[0], my = P[1]
      if (detail) {
        turned(patina, mx, my, [[1.3, 12.6], [1.1, 13.4], [0.55, 14.2], [0.7, 15.6], [0.45, 16.6], [0.35, 16.7], [0.35, 17.2], [0.05, 17.5]], 8)
        for (const sy of [-1, 1]) poly(patina, [[mx + 0.2, my + sy * 0.4, 14.6], [mx - 0.1, my + sy * 2.2, 18.2], [mx + 0.2, my + sy * 1.9, 15.2]], [0, sy, 0])
        turned(patina, mx - 0.3, my + 0.5, [[0.06, 13.5], [0.06, 19.5]], 4)
      } else {
        turned(patina, mx, my, [[1.2, 12.6], [0.6, 14.2], [0.6, 16.2], [0.05, 17.4]], 6)
      }
    } else {
      // The plain brick faces get a blind round-headed niche frame high up.
      if (detail) f.arch(sand, c, 3.0, 18.0, 25.0, 0.1)
    }
  })

  // The copper shaft.
  const SH = 8.25, SC = 1.5 // half width and chamfer
  prism(copper, chamfered(XT, 0, SH + 0.35, SC + 0.15), 37.0, 38.5, null)
  prism(copper, chamfered(XT, 0, SH, SC), 38.5, 63.3, null)
  const octFaces = (h: number, c: number) => {
    const r = chamfered(XT, 0, h, c)
    return r.map((a, i) => {
      const b = r[(i + 1) % r.length]
      const e = norm([b[0] - a[0], b[1] - a[1]])
      return { a, L: Math.hypot(b[0] - a[0], b[1] - a[1]), out: [e[1], -e[0]] as XY }
    })
  }
  octFaces(SH, SC).forEach(({ a, L, out }, i) => {
    const f = face(a, out)
    const c = L / 2
    if (i % 2 === 0) {
      // A main face: two flat pilasters and a stack of openings between them.
      for (const k of [-1, 1]) {
        f.block(copper, c + k * 3.4, 1.9, 38.5, 62.0, 0.7, 0, null)
        f.block(copper, c + k * 3.4, 2.4, 62.0, 63.3, 0.95, 0)
      }
      // The central stack: a proud frame with an arched opening, a balcony,
      // a pedimented window and a square one.
      f.block(copper, c, 4.0, 38.5, 59.0, 0.3, 0)
      f.block(copper, c, 4.4, 38.5, 39.6, 0.6) // balcony base
      f.arch(win, c, 2.2, 39.8, 44.0, 0.36)
      f.block(copper, c, 4.2, 46.6, 47.6, 0.65) // balcony
      f.rect(win, c, 2.0, 48.3, 52.2, 0.36)
      f.pediment(copper, c, 3.8, 52.9, 54.3, 0.6)
      f.block(copper, c, 3.8, 52.4, 52.9, 0.6, 0.3, null)
      f.rect(win, c, 2.0, 55.6, 57.6, 0.36)
      if (detail) {
        f.block(copper, c, 3.6, 44.6, 45.2, 0.55) // lower balcony
        f.block(copper, c, 3.4, 58.2, 58.9, 0.5)
        for (const k of [-1, 1]) f.block(copper, c + k * 1.3, 0.35, 39.8, 57.6, 0.48, 0.3, null) // window frames
        for (const k of [-1, 1]) f.block(patina, c + k * 3.4, 2.5, 61.4, 62.0, 1.0, 0) // capitals
        for (const k of [-1, 1]) for (const h of [46.6, 39.6]) for (let j = 0; j < 5; j++) {
          const x = c + k * (0.5 + j * 0.35)
          f.block(copper, x, 0.12, h + (h > 40 ? -0.9 : 0), h + (h > 40 ? 0 : 0.9), 0.55, 0.4, null) // balusters
        }
      }
    } else {
      // A chamfer: the round corner column.
      const p = f.P(c, 0, 0.1)
      turned(copper, p[0], p[1], [[1.5, 38.5], [1.35, 39.3], [1.25, 61.6], [1.55, 62.2], [1.55, 63.3]], detail ? 12 : 8)
      if (detail) turned(patina, p[0], p[1], [[1.05, 60.9], [1.35, 61.7], [1.35, 62.2]], 12, false)
    }
  })
  // Cornice, gallery and parapet.
  prism(copper, chamfered(XT, 0, SH + 0.4, SC + 0.2), 63.3, 64.8, null)
  prism(copper, chamfered(XT, 0, SH + 0.8, SC + 0.35), 64.8, 66.2, null, true)
  prism(copper, chamfered(XT, 0, SH + 1.1, SC + 0.45), 66.2, 67.3, copper, true)
  {
    const o = chamfered(XT, 0, SH + 0.95, SC + 0.4), i = chamfered(XT, 0, SH + 0.65, SC + 0.3)
    const top = detail ? 68.5 : 68.6
    if (detail) {
      prism(copper, o, 68.25, 68.55, null); prism(copper, [...i].reverse(), 68.25, 68.55, null)
      prism(copper, o, 67.3, 67.55, null); prism(copper, [...o].reverse(), 67.3, 67.55, null)
      o.forEach((p, k) => {
        const q = o[(k + 1) % o.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.max(2, Math.round(L / 0.9))
        for (let j = 0; j < m; j++) {
          const u = (j + 0.5) / m, x = p[0] + (q[0] - p[0]) * u, y = p[1] + (q[1] - p[1]) * u
          const dx = XT - x, dy = -y, l = Math.hypot(dx, dy)
          turned(copper, x + dx / l * 0.15, y + dy / l * 0.15, [[0.13, 67.55], [0.16, 67.9], [0.1, 68.25]], 4, false)
        }
      })
      // ring top
      o.forEach((p, k) => {
        const q = o[(k + 1) % o.length], pi = i[k], qi = i[(k + 1) % i.length]
        poly(copper, [[p[0], p[1], 68.55], [q[0], q[1], 68.55], [qi[0], qi[1], 68.55], [pi[0], pi[1], 68.55]], [0, 0, 1])
      })
    } else {
      prism(copper, o, 67.3, top, null)
      prism(copper, [...i].reverse(), 67.3, top, null)
      o.forEach((p, k) => {
        const q = o[(k + 1) % o.length], pi = i[k], qi = i[(k + 1) % i.length]
        poly(copper, [[p[0], p[1], top], [q[0], q[1], top], [qi[0], qi[1], top], [pi[0], pi[1], top]], [0, 0, 1])
      })
    }
  }
  // The clock stage and its four clocks.
  const CH = 6.4, CC = 1.3, CLOCK = 75.7
  prism(copper, chamfered(XT, 0, CH, CC), 67.3, 82.2, null)
  octFaces(CH, CC).forEach(({ a, L, out }, i) => {
    const f = face(a, out)
    const c = L / 2
    if (i % 2 === 1) {
      if (detail) f.rect(copper, c, 0.9, 68.5, 81.5, 0.15)
      return
    }
    f.disc(gold, c, CLOCK, 4.0, 0.12, detail ? 24 : 16)
    f.disc(copper, c, CLOCK, 3.3, 0.18, detail ? 24 : 16)
    f.disc(gold, c, CLOCK, 0.35, 0.26, 8)
    // Hands at 10:10, minute hand 3.0 m and hour hand 2.2 m (drawn shorter than the real 4.91 and 3.65 m with their tails).
    const hand = (ang: number, l: number, w: number) => {
      const dx = Math.cos(ang), dz = Math.sin(ang), px = -dz * w / 2, pz = dx * w / 2
      poly(gold, [f.P(c + px, CLOCK + pz, 0.25), f.P(c - px, CLOCK - pz, 0.25), f.P(c + dx * l, CLOCK + dz * l, 0.25)], f.N)
      poly(gold, [f.P(c + px, CLOCK + pz, 0.25), f.P(c - px, CLOCK - pz, 0.25), f.P(c - dx * 0.6, CLOCK - dz * 0.6, 0.25)], f.N)
    }
    hand(Math.PI / 2 - (2 * Math.PI) * (10 / 60), 3.0, 0.5)
    hand(Math.PI / 2 - (2 * Math.PI) * (10.17 / 12), 2.2, 0.6)
    if (detail) {
      // Hour marks as twelve small gold blocks inside the ring.
      for (let k = 0; k < 12; k++) {
        const u = 2 * Math.PI * k / 12
        f.rect(gold, c + 2.8 * Math.cos(u), 0.35, CLOCK + 2.8 * Math.sin(u) - 0.35, CLOCK + 2.8 * Math.sin(u) + 0.35, 0.24)
      }
      f.block(copper, c, 9.0, 68.3, 68.9, 0.2, 0)
    }
  })
  prism(copper, chamfered(XT, 0, CH + 0.35, CC + 0.1), 82.2, 82.9, null)
  prism(copper, chamfered(XT, 0, CH + 0.7, CC + 0.2), 82.9, 83.5, copper, true)

  // The colonnade: eight columns round a stair drum, the viewing level.
  const CR = 6.0, COLS = 8
  turned(copper, XT, 0, [[1.6, 83.5], [1.6, 95.4]], detail ? 12 : 8, false)
  for (let k = 0; k < COLS; k++) {
    const u = 2 * Math.PI * (k + 0.5) / COLS, x = XT + CR * Math.cos(u), y = CR * Math.sin(u)
    if (detail) {
      turned(copper, x, y, [[0.62, 83.5], [0.62, 84.0], [0.48, 84.4], [0.43, 94.6]], 10, false)
      turned(patina, x, y, [[0.43, 94.6], [0.75, 95.4], [0.75, 95.7]], 10, false)
    } else {
      turned(copper, x, y, [[0.6, 83.5], [0.5, 84.2], [0.5, 94.8]], 6, false)
      turned(patina, x, y, [[0.5, 94.8], [0.8, 95.7]], 6, false)
    }
  }
  if (detail) {
    // The platform's railing between the columns.
    const ring = circle(XT, 0, CR, 32)
    prism(copper, ring, 84.6, 84.75, null)
    prism(copper, [...ring].reverse(), 84.6, 84.75, null)
    for (let k = 0; k < 16; k++) {
      const u = 2 * Math.PI * k / 16
      turned(copper, XT + CR * Math.cos(u), CR * Math.sin(u), [[0.06, 83.5], [0.06, 84.6]], 4, false)
    }
  }
  // Entablature, drum and dome.
  turned(copper, XT, 0, [[0.01, 95.7], [6.7, 95.7], [7.2, 96.5], [7.5, 97.1], [7.5, 97.4], [6.4, 97.4], [6.3, 100.2], [6.45, 100.6]], seg, false)
  const domeSteps: [number, number][] = [[6.45, 100.6], [6.05, 100.8], [6.05, 101.6], [5.75, 103.3], [5.0, 105.2], [3.75, 106.9], [2.3, 108.1], [1.7, 108.7]]
  turned(patina, XT, 0, domeSteps, detail ? 24 : 16, false)
  if (detail) {
    // Ribs on the dome and small windows in the drum.
    for (let k = 0; k < 16; k++) {
      const u = 2 * Math.PI * (k + 0.5) / 16
      const pts = domeSteps.slice(2)
      for (let j = 0; j < pts.length - 1; j++) {
        const [r0, h0] = pts[j], [r1, h1] = pts[j + 1]
        const c = Math.cos(u), s = Math.sin(u), w = 0.14
        const A: V3 = [XT + (r0 + 0.08) * c - s * w, (r0 + 0.08) * s + c * w, h0]
        const B: V3 = [XT + (r0 + 0.08) * c + s * w, (r0 + 0.08) * s - c * w, h0]
        const C: V3 = [XT + (r1 + 0.08) * c + s * w, (r1 + 0.08) * s - c * w, h1]
        const D: V3 = [XT + (r1 + 0.08) * c - s * w, (r1 + 0.08) * s + c * w, h1]
        poly(patina, [A, B, C, D], [c, s, (r0 - r1) / Math.max(h1 - h0, 0.01)])
      }
    }
    for (let k = 0; k < 8; k++) {
      const u = 2 * Math.PI * k / 8, c = Math.cos(u), s = Math.sin(u)
      const f = face([XT + 6.33 * c - s * 0.0, 6.33 * s], [c, s])
      f.rect(win, 0, 0.9, 98.2, 99.6, 0.02)
    }
  }
  // The lantern collar, spire, ball, rod, vane and cross.
  turned(copper, XT, 0, [[2.2, 108.7], [2.2, 109.4], [1.4, 109.7]], detail ? 12 : 10, false)
  turned(patina, XT, 0, [[1.4, 109.7], [1.25, 110.8], [1.5, 112.0], [1.2, 113.2], [0.75, 116.5], [0.32, 122.0], [0.15, 126.0]], detail ? 12 : 8)
  turned(gold, XT, 0, [[0.15, 126.1], [0.6, 126.5], [0.78, 127.0], [0.6, 127.5], [0.15, 127.9]], detail ? 12 : 8)
  turned(gold, XT, 0, [[0.14, 127.9], [0.11, 132.1]], 4)
  box(gold, XT - 0.08, XT + 0.08, -0.7, 0.7, 131.0, 131.25) // the cross arm
  poly(gold, [[XT, 0.15, 128.7], [XT, 2.0, 128.9], [XT, 1.7, 129.5], [XT, 2.0, 130.1], [XT, 0.15, 130.0]], [1, 0, 0]) // vane flag
  poly(gold, [[XT, 0.15, 128.7], [XT, 2.0, 128.9], [XT, 1.7, 129.5], [XT, 2.0, 130.1], [XT, 0.15, 130.0]], [-1, 0, 0])

  return { brick, sand, copper, roof, win, gold }
}

// ===== Materials ============================================================
/** The floodlighting: walls and the tower up to the clock stage; roofs stay dark. */
function floodlit(p: V3, n: V3, share: number) {
  if (n[2] > 0.55 || n[2] < -0.6) return 0
  const h = p[2] - LIFT
  const tower = Math.abs(p[0] - XT) < 12 && Math.abs(p[1]) < 12
  if (tower) return h < 37.2 ? share : h < 83.6 ? 0.75 * share : h < 101 ? 0.45 * share : 0.3 * share
  return h <= EAVE + 0.1 ? share : h < 30 ? 0.5 * share : 0
}
const mat = (swatch: { name: string; color: number; roughness?: number }, share = 0): MaterialSpec =>
  share ? { ...swatch, floodlight: (p, n) => floodlit(p, n, share) } : { ...swatch }

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: mat(finish('michel-brick', 0x9e5646), 0.9) },
      { part: m.sand, material: mat(finish('michel-sandstone', 0xe7dcc4), 1) },
      { part: m.copper, material: mat(finish('michel-copper', 0x4b423d), 0.6) },
      { part: m.roof, material: { ...finish('michel-roof', 0x7a695e) } },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.gold, material: { ...finish('neon-michel-gold', 0xe2bb55, 0.5) } },
    ]
    const name = detail ? 'hamburg-st-michaelis.detail' : 'hamburg-st-michaelis'
    const glb = writeGlb('hamburg-st-michaelis', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
