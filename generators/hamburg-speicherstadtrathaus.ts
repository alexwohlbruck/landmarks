/**
 * Speicherstadtrathaus, Hamburg (Bei St. Annen 1): the head office of the
 * Hamburger Freihafen-Lagerhaus-Gesellschaft, today the HHLA, built
 * 1902-04 by Johannes Grotjan with Hanssen & Meerwein at the west end of
 * Block U of the Speicherstadt: original procedural geometry, CC0-1.0.
 * bun generators/hamburg-speicherstadtrathaus.ts
 * Writes models/hamburg-speicherstadtrathaus.glb (Low) and
 * models/hamburg-speicherstadtrathaus.detail.glb (High).
 *
 * Model frame: x east-ish, y along the Bei St. Annen front (bearing 350.3),
 * z up, metres; catalog bearing 350.3. Origin = the area centroid of the
 * OSM outline way/60578548, 9.9976882 E, 53.5450351 N.
 *
 * Extent. OSM maps the Rathaus as its own building (way/60578548, house
 * no. 1 of Block U); its east side is a party wall with the warehouse
 * Holländischer Brook 7 (way/60578507), which joins it above ground and
 * runs on as the rest of Block U. The model is the Rathaus alone, its east
 * wall plain brick; the neighbour stays the map's (it is taller, so it
 * hides that wall). The dark slate-coned round tower at the north-east
 * corner (photo "St. Annenbrücke und HHLA Verwaltung" and the 2016 view)
 * stands just outside the Rathaus outline on the neighbour and is left out.
 *
 * What makes it the Speicherstadtrathaus, and how each is drawn
 * 1. The chamfered south-west corner with the slim copper clock tower on
 *    the roof behind its gable (clock, hood, lantern, needle spire), and the
 *    two octagonal turrets with verdigris bell domes and spires flanking it.
 * 2. Neo-Renaissance stepped gables in brick and sandstone at the middle of
 *    the west and south fronts, at the west end of the north front, and a
 *    lower one over the corner.
 * 3. More bell-domed turrets: the north-west corner, the north-east end of
 *    the north front, the south-east corner.
 * 4. Bright red brick with grey sandstone stripes, a sandstone-framed
 *    ground floor arcade of big round-arched windows and the round-arched
 *    portal, cross windows on the first and second floors, triplets of
 *    round-arched windows on the third, the west front's two-storey oriel.
 * 5. The dark slate hipped roof with bell-roofed copper dormers round the
 *    glass-vaulted courtyard (closed 2001-02).
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline way/60578548
 *   (height 25, 7 levels) and the neighbour way/60578507.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm), Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0): the roof
 *   ring and the glass vault over the courtyard, the places of the clock
 *   tower, the five turrets and the dormers. The LoD2-DE service
 *   (api.hamburg.de) timed out on every try, so no LoD2 height was used.
 * - Published (https://de.wikipedia.org/wiki/Speicherstadtrathaus): built
 *   1902-04, Grotjan, Hanssen & Meerwein; Saxon facing brick with stripes of
 *   grey Oberkirchen sandstone; copper turret helms; courtyard glazed with a
 *   vaulted glass roof in 2001-02.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg, Barkassenfahrt NIK 3206", Nightflyer, CC BY 4.0 (south front, frontal)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Barkassenfahrt_NIK_3206.jpg
 *   "1072 Hamburg", "1069 Hamburg", Spyrosdrakopoulos, CC BY-SA 4.0 (the corner)
 *     https://commons.wikimedia.org/wiki/File:1072_Hamburg.JPG
 *     https://commons.wikimedia.org/wiki/File:1069_Hamburg.JPG
 *   "Bei St. Annen 1 HHLA-Verwaltung", Pauli-Pirat, CC BY-SA 4.0 (west front)
 *     https://commons.wikimedia.org/wiki/File:Bei_St._Annen_1_HHLA-Verwaltung.jpg
 *   "Hamburg - Speicherstadtrathaus (2019)", JoachimKohler-HB, CC BY-SA 4.0 (north front)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Speicherstadtrathaus_(2019).jpg
 *   "Hafenrathaus Speicherstadt 2013 10-40-35", "10-40-38", Hansueli Krapf, CC BY-SA 3.0 (the clock tower)
 *     https://commons.wikimedia.org/wiki/File:Hafenrathaus_Speicherstadt_2013_10-40-35_Germany_Hamburg-HafenCity.jpg
 *   "Hamburg, Speicherstadt, Hamburger Hafen und Logistik AG -- 2016 -- 2979", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Speicherstadt,_Hamburger_Hafen_und_Logistik_AG_--_2016_--_2979.jpg
 *   "HamburgerHafenLogistikAG-pjt", Pjt56, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:HamburgerHafenLogistikAG-pjt.jpg
 *
 * Measured / published / estimated
 * - Plan: OSM, checked on the orthophoto.
 * - Heights, estimated from "NIK 3206" (frontal, from the Zollkanal) at
 *   17.2 px/m, a scale that puts the gable tops at OSM's 25 m: plinth 1.0,
 *   ground floor to 6.0, eaves 16.7, roof ridge 21.5, gables 25.0, the
 *   corner gable 22.5, clock 24.2 m, clock tower tip 33.7, turret tips
 *   25-27. Cross-checked on "1072 Hamburg" (spire tip twice the eaves).
 *   The scale is the main doubt: if the eaves were 19 m (OSM's 25 as the
 *   ridge), everything above would rise by about 15 %.
 * - Bays and windows from the photos of each front; the north front's
 *   east end and the courtyard are in no usable photo.
 * - Colours from the daylight photos: bright red brick (pulled to the
 *   palette's lightness), grey-cream sandstone, dark slate, pale verdigris.
 *   The 2024 orthophoto shows the turret helms and dormers pale green today.
 * - Ground: the map's terrain here is smoothed across the canals and stands
 *   about 2.9 m higher under the west front (Bei St. Annen) than at the
 *   south-east corner; the real streets are near level. All heights above
 *   are from the west front's street; the model stands LIFT = 2.6 m higher
 *   on its walls and plinth, which run down to y = 0, so the low south and
 *   east sides show a taller brick base. Elevation 0.
 * - Night: the fronts are floodlit like the rest of the Speicherstadt; the
 *   walls and the copper carry _FLOODLIGHT up to the clock, windows glow,
 *   the glass vault stays dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Face = any

// ===== Plan (model frame, OSM) =============================================
const A: XY = [-10.65, -11.55], B: XY = [-7.69, -13.75], C: XY = [-4.96, -15.76], D: XY = [13.09, -10.1]
const NE: XY = [8.79, 16.88], F: XY = [-1.39, 15.57], G: XY = [-10.6, 14.1]
const RING: XY[] = [A, B, C, D, NE, F, G]
const inside = (p: XY) => RING.every((a, i) => { const b = RING[(i + 1) % RING.length]; return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0 })

const E = 16.7, RIDGE = 21.5, SLOPE = 1.0, GF = 6.0
/** The map's terrain under the west front stands about 2.9 m over its lowest point under the outline (the south-east corner). */
const LIFT = 2.6
const FLOORS = { g: [1.8, 4.4], f1: [7.0, 8.9], f2: [10.5, 12.4], f3: [14.0, 15.3] }

function build(detail: boolean) {
  const brick = new Part(), sand = new Part(), slate = new Part(), copper = new Part(), win = new Part(), glass = new Part()
  const seg = detail ? 16 : 8

  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
      if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-7) part.tri(a, b, c)
    }
  }
  function prism(part: Part, ring: XY[], h0: number, h1: number, top: Part | null = part, bottom = false) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], h0], [b[0], b[1], h0], [b[0], b[1], h1], [a[0], a[1], h1]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (top) poly(top, ring.map(([x, y]): V3 => [x, y, h1]), [0, 0, 1])
    if (bottom) poly(part, ring.map(([x, y]): V3 => [x, y, h0]), [0, 0, -1])
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const ngon = (cx: number, cy: number, r: number, n: number, ph = 0): XY[] =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos(ph + 2 * Math.PI * i / n), cy + r * Math.sin(ph + 2 * Math.PI * i / n)] as XY)
  /** A solid of revolution, [radius, height] from the bottom up, on an n-gon. */
  function turned(part: Part, cx: number, cy: number, prof: [number, number][], n = seg, ph = Math.PI / n) {
    part.loft(prof.map(([r, h]) => ngon(cx, cy, Math.max(r, 0.005), n, ph).map(([x, y]): V3 => [x, y, h])))
    const top = prof[prof.length - 1]
    if (top[0] > 0.01) poly(part, ngon(cx, cy, top[0], n, ph).map(([x, y]): V3 => [x, y, top[1]]), [0, 0, 1])
  }

  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const N: V3 = [o[0], o[1], 0]
    const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.05) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
    const arch = (s: number, w: number, h0: number, spring: number, d: number, n = detail ? 8 : 4): V3[] => {
      const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
      for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos(Math.PI * i / n), spring + (w / 2) * Math.sin(Math.PI * i / n), d))
      return pts
    }
    const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.08, n?: number) => poly(part, arch(s, w, h0, spring, d, n), N)
    /** An arch band (archivolt) round a round head. */
    const archBand = (part: Part, s: number, w: number, spring: number, R: number, d: number, n = detail ? 8 : 4) => {
      const o2 = arch(s, w + 2 * R, spring, spring, d, n).slice(2), i2 = arch(s, w, spring, spring, d, n).slice(2)
      for (let k = 0; k < o2.length - 1; k++) poly(part, [o2[k], o2[k + 1], i2[k + 1], i2[k]], N)
    }
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part) => {
      const [p, q] = [s - w / 2, s + w / 2]
      poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
      poly(part, [P(p, h0, 0), P(p, h0, d), P(p, h1, d), P(p, h1, 0)], [-t[0], -t[1], 0])
      poly(part, [P(q, h0, 0), P(q, h0, d), P(q, h1, d), P(q, h1, 0)], [t[0], t[1], 0])
      if (top) poly(top, [P(p, h1, 0), P(q, h1, 0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
    }
    /** A Renaissance cross window: glazing in a sandstone frame with a small pediment; mullion and transom in the detail model. */
    const cross = (s: number, w: number, h0: number, h1: number, lights = 2) => {
      quad(win, s, w, h0, h1, 0.12)
      quad(sand, s, w + 0.5, h1, h1 + 0.35, 0.1)
      if (detail) block(sand, s, w + 0.4, h0 - 0.22, h0, 0.14)
      else quad(sand, s, w + 0.4, h0 - 0.22, h0, 0.1)
      if (detail) {
        for (let i = 1; i < lights; i++) quad(sand, s - w / 2 + (w * i) / lights, 0.14, h0, h1, 0.18)
        quad(sand, s, w, h0 + (h1 - h0) * 0.68 - 0.06, h0 + (h1 - h0) * 0.68 + 0.06, 0.18)
        for (const sg of [-1, 1]) quad(sand, s + sg * (w / 2 + 0.1), 0.2, h0, h1, 0.1)
        // The pediment's scroll top, as a low stepped block.
        block(sand, s, w * 0.6, h1 + 0.35, h1 + 0.65, 0.12)
      }
    }
    /** A ground floor arcade window: a big round arch in a sandstone archivolt with imposts. */
    const arcade = (s: number, w: number, h0: number, spring: number, door = false) => {
      arched(door ? sand : win, s, w, h0, spring, 0.12)
      // The door's glazing starts over the plinth, which hid its foot.
      if (door) arched(win, s, w - 0.6, Math.max(h0, 1.0), spring, 0.18)
      // Archivolt and imposts reach over the neighbours' windows: 6 cm in front of them.
      archBand(sand, s, w, spring, 0.45, 0.18)
      for (const sg of [-1, 1]) if (detail) block(sand, s + sg * (w / 2 + 0.22), 0.44, h0, spring, 0.18, null)
      else quad(sand, s + sg * (w / 2 + 0.22), 0.44, h0, spring, 0.18)
    }
    /** Three round-arched windows of the third floor. */
    const triplet = (s: number, w: number) => {
      const lw = w / 3 - 0.18
      for (let i = -1; i <= 1; i++) {
        arched(win, s + i * (w / 3), lw, FLOORS.f3[0], FLOORS.f3[1] - lw / 2, 0.12)
        if (detail) archBand(sand, s + i * (w / 3), lw, FLOORS.f3[1] - lw / 2, 0.14, 0.11)
      }
      quad(sand, s, w + 0.2, FLOORS.f3[0] - 0.18, FLOORS.f3[0], 0.1)
    }
    return { L, t, o, P, N, quad, arch, arched, archBand, block, cross, arcade, triplet }
  }

  // ===== Body ===============================================================
  prism(brick, RING, 0, E, null)
  const fW = face(G, A), fS = face(C, D), fN1 = face(NE, F), fN2 = face(F, G), fC1 = face(A, B), fC2 = face(B, C), fE = face(D, NE)
  const streetFaces = [fW, fS, fN1, fN2, fC1, fC2]
  for (const f of streetFaces) {
    // Sandstone plinth, the string courses over each floor and the cornice.
    f.block(sand, f.L / 2, f.L, 0.2, 1.0, 0.15)
    for (const h of [GF - 0.35, 9.55, 13.15]) f.quad(sand, f.L / 2, f.L, h, h + 0.35, 0.06)
    f.block(sand, f.L / 2, f.L + 0.2, E - 0.45, E, 0.3)
    if (detail) {
      // The grey sandstone stripes in the brick, and the arcade's banding.
      for (let h = GF + 0.8; h < E - 0.8; h += 0.9) f.quad(sand, f.L / 2, f.L - 0.02, h, h + 0.16, 0.06)
      for (let h = 1.6; h < GF - 0.6; h += 0.8) f.quad(sand, f.L / 2, f.L - 0.02, h, h + 0.22, 0.06)
    }
  }
  fE.quad(brick, fE.L / 2, fE.L, E - 0.6, E, 0.02)

  /** A front's regular bays: ground floor arch, cross windows, a triplet. */
  function bays(f: Face, ss: number[], w = 2.3) {
    for (const s of ss) {
      f.arcade(s, w + 0.4, FLOORS.g[0], FLOORS.g[1])
      f.cross(s, w, FLOORS.f1[0], FLOORS.f1[1], 3)
      f.cross(s, w, FLOORS.f2[0], FLOORS.f2[1], 3)
      f.triplet(s, w + 0.3)
    }
  }
  // West front (s from north): bays either side of the portal and oriel.
  bays(fW, [4.8, 9.0, 18.0, 21.9])
  {
    const s = 13.5
    fW.arcade(s, 2.6, 0.2, FLOORS.g[1] + 0.2, true)
    // The two-storey oriel: a canted sandstone-framed bay, a balcony on top.
    const D0 = 0.9, w0 = 3.6, w1 = 2.4
    const p = (sx: number, d: number): XY => { const q = fW.P(sx, 0, d); return [q[0], q[1]] }
    const ring: XY[] = [p(s - w0 / 2, 0), p(s - w1 / 2, D0), p(s + w1 / 2, D0), p(s + w0 / 2, 0)]
    prism(brick, ring, GF, 13.0, sand)
    turned(sand, (ring[0][0] + ring[3][0]) / 2, (ring[0][1] + ring[3][1]) / 2, [[0.3, GF - 1.2], [1.6, GF]], 6)
    const fo = face(ring[1], ring[2])
    for (const [h0, h1] of [FLOORS.f1, FLOORS.f2]) fo.cross(fo.L / 2, w1 - 0.5, h0, h1, 3)
    for (const [k0, k1] of [[0, 1], [2, 3]]) {
      const fs = face(ring[k0], ring[k1])
      for (const [h0, h1] of [FLOORS.f1, FLOORS.f2]) fs.quad(win, fs.L / 2, fs.L - 0.5, h0, h1, 0.08)
    }
    for (const [k0, k1] of [[0, 1], [1, 2], [2, 3]]) {
      const fs = face(ring[k0], ring[k1])
      fs.block(sand, fs.L / 2, fs.L, 9.4, 10.0, 0.06, null)
      fs.block(sand, fs.L / 2, fs.L, 13.0, 13.8, 0.02, null)
    }
    fW.triplet(s, 2.8)
  }
  // South front (s from the corner): bays, the gable's axis with the balcony, the entrance by the turret.
  bays(fS, [3.1, 5.9, 11.7], 2.1)
  {
    const s = 8.8
    fS.arcade(s, 2.5, FLOORS.g[0], FLOORS.g[1])
    fS.cross(s, 2.1, FLOORS.f1[0], FLOORS.f1[1], 3)
    fS.cross(s, 2.1, FLOORS.f2[0], FLOORS.f2[1], 3)
    fS.triplet(s, 2.4)
    fS.block(sand, s, 3.6, 9.7, 10.15, 0.9)
    if (detail) for (let i = 0; i <= 8; i++) fS.block(sand, s - 1.75 + (3.5 * i) / 8, 0.12, 10.15, 11.0, 0.85, null)
    else fS.block(sand, s, 3.6, 10.15, 10.8, 0.9)
    fS.arcade(14.6, 2.0, 0.2, 4.6, true)
    fS.cross(14.6, 1.5, FLOORS.f1[0], FLOORS.f1[1])
    fS.cross(14.6, 1.5, FLOORS.f2[0], FLOORS.f2[1])
    fS.triplet(14.6, 1.8)
  }
  // North front: three bays east of the gable (photo 2019), the gable's corner bay at its west end.
  for (const x of [3.6, 0.9]) {
    const s = (NE[0] - x) / (NE[0] - F[0]) * fN1.L
    bays(fN1, [s], 2.0)
  }
  bays(fN2, [(F[0] - -2.0) / (F[0] - G[0]) * fN2.L, (F[0] - -6.0) / (F[0] - G[0]) * fN2.L], 2.0)
  // The corner bay: one big arch and stacked windows on each canted face.
  for (const f of [fC1, fC2]) {
    f.arcade(f.L / 2, 1.9, FLOORS.g[0], FLOORS.g[1])
    f.cross(f.L / 2, 1.6, FLOORS.f1[0], FLOORS.f1[1])
    f.cross(f.L / 2, 1.6, FLOORS.f2[0], FLOORS.f2[1])
    f.triplet(f.L / 2, 1.8)
  }

  // ===== Roof ===============================================================
  /** Hip planes of a convex ring, flat at `top`; the edges in `skip` stand as walls. Returns the inner ring at `top`. */
  function hipRoof(ring: XY[], eave: number, top: number, skip: number[]) {
    const n = ring.length
    const lines = ring.map((a, i) => {
      const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
      return (p: XY) => (skip.includes(i) ? 1e9 : (p[0] - a[0]) * nn[0] + (p[1] - a[1]) * nn[1])
    })
    const clip = (pts: XY[], f: (p: XY) => number) => {
      const res: XY[] = []
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], q = pts[(i + 1) % pts.length], fp = f(p), fq = f(q)
        if (fp <= 1e-9) res.push(p)
        if ((fp < -1e-9 && fq > 1e-9) || (fp > 1e-9 && fq < -1e-9)) { const k = fp / (fp - fq); res.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]) }
      }
      return res
    }
    const dTop = (top - eave) / SLOPE
    lines.forEach((L, i) => {
      if (skip.includes(i)) return
      let region: XY[] = [...ring]
      lines.forEach((M, j) => { if (j !== i) region = clip(region, (p) => L(p) - M(p)) })
      region = clip(region, (p) => L(p) - dTop)
      if (region.length >= 3) poly(slate, region.map((p): V3 => [p[0], p[1], eave + L(p) * SLOPE]), [0, 0, 1])
    })
    // The party wall's gable profile.
    for (const i of skip) {
      const a = ring[i], b = ring[(i + 1) % n], pts: V3[] = []
      const K = 24
      for (let k = 0; k <= K; k++) {
        const p: XY = [a[0] + (b[0] - a[0]) * k / K, a[1] + (b[1] - a[1]) * k / K]
        const d = Math.min(...lines.map((L) => L(p)))
        pts.push([p[0], p[1], Math.min(top, eave + Math.max(0, d) * SLOPE)])
      }
      const keep = pts.filter((p, k) => k === 0 || k === K || Math.abs((pts[k - 1][2] + pts[k + 1][2]) / 2 - p[2]) > 1e-3)
      poly(brick, [[b[0], b[1], eave], [a[0], a[1], eave], ...keep], [b[1] - a[1], a[0] - b[0], 0])
    }
    let inner: XY[] = [...ring]
    lines.forEach((L) => { inner = clip(inner, (p) => dTop - L(p)) })
    return inner
  }
  const O = 0.4
  const expand = (ring: XY[], o: number): XY[] => {
    // Offset every edge outward by o and intersect neighbours.
    const n = ring.length
    const offs = ring.map((a, i) => {
      const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
      return [[a[0] + nn[0] * o, a[1] + nn[1] * o], [b[0] + nn[0] * o, b[1] + nn[1] * o]] as [XY, XY]
    })
    return offs.map((e, i) => {
      const f = offs[(i + n - 1) % n]
      const [p1, p2] = f, [p3, p4] = e
      const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
      if (Math.abs(d) < 1e-6) return p3
      const tt = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
      return [p1[0] + tt * (p2[0] - p1[0]), p1[1] + tt * (p2[1] - p1[1])] as XY
    })
  }
  // The east edge (D to NE) is the party wall: no overhang, no slope.
  const roofRing = expand(RING, O).map((p, i) => (i === 3 || i === 4 ? RING[i] : p)) as XY[]
  const inner = hipRoof(roofRing, E - O * SLOPE, RIDGE, [3])
  poly(slate, roofRing.map(([x, y]): V3 => [x, y, E - O * SLOPE]), [0, 0, -1])
  // The glass vault over the courtyard, sunk 1.5 m below the ridge between inner slate walls.
  {
    const base = RIDGE - 1.5, rise = 1.4
    const cx = inner.reduce((k, p) => k + p[0], 0) / inner.length
    const cy0 = inner.reduce((k, p) => k + p[1], 0) / inner.length
    inner.forEach((a, i) => { const b = inner[(i + 1) % inner.length]; poly(slate, [[a[0], a[1], base], [b[0], b[1], base], [b[0], b[1], RIDGE], [a[0], a[1], RIDGE]], [cx - (a[0] + b[0]) / 2, cy0 - (a[1] + b[1]) / 2, 0]) })
    const xs = inner.map((p) => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), hw = (x1 - x0) / 2, xc = (x0 + x1) / 2
    const f = (x: number) => base + rise * Math.max(0, 1 - ((x - xc) / hw) ** 2)
    const K = detail ? 8 : 5
    const clipX = (pts: XY[], xa: number, xb: number) => {
      const cl = (q: XY[], g: (p: XY) => number) => {
        const res: XY[] = []
        for (let i = 0; i < q.length; i++) {
          const p = q[i], r = q[(i + 1) % q.length], fp = g(p), fr = g(r)
          if (fp <= 1e-9) res.push(p)
          if ((fp < -1e-9 && fr > 1e-9) || (fp > 1e-9 && fr < -1e-9)) { const k = fp / (fp - fr); res.push([p[0] + (r[0] - p[0]) * k, p[1] + (r[1] - p[1]) * k]) }
        }
        return res
      }
      return cl(cl(pts, (p) => xa - p[0]), (p) => p[0] - xb)
    }
    for (let k = 0; k < K; k++) {
      const xa = x0 + (2 * hw * k) / K, xb = x0 + (2 * hw * (k + 1)) / K, za = f(xa), zb = f(xb)
      const z = (x: number) => za + (zb - za) * (x - xa) / (xb - xa)
      const strip = clipX(inner, xa, xb)
      if (strip.length < 3) continue
      poly(glass, strip.map(([x, y]): V3 => [x, y, z(x)]), [0, 0, 1])
      if (detail) {
        // The vault's ribs across the span, every 2.5 m along it.
        const ys = strip.map((p) => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys)
        for (let y = y0 + 1.2; y < y1 - 0.5; y += 2.5) poly(slate, [[xa, y - 0.08, za + 0.08], [xb, y - 0.08, zb + 0.08], [xb, y + 0.08, zb + 0.08], [xa, y + 0.08, za + 0.08]], [0, 0, 1])
      }
      // End walls where the strip meets the slate ring along y.
      strip.forEach((a, i) => {
        const b = strip[(i + 1) % strip.length]
        if (Math.abs(a[0] - b[0]) < 1e-6) return
        if ([a, b].every((p) => Math.abs((NE[0] - D[0]) * (p[1] - D[1]) - (NE[1] - D[1]) * (p[0] - D[0])) < 1e-3 * Math.hypot(NE[0] - D[0], NE[1] - D[1]))) return
        poly(glass, [[a[0], a[1], base], [b[0], b[1], base], [b[0], b[1], z(b[0])], [a[0], a[1], z(a[0])]], [b[1] - a[1], a[0] - b[0], 0])
      })
    }
  }

  // ===== Gables =============================================================
  /** A stepped Renaissance gable on face f, centred at s, from the eaves to `top`, with a cross roof behind it. */
  function gable(f: Face, s: number, w: number, top: number, depth: number) {
    const h = top - E
    const steps: [number, number][] = [[0.5, 0], [0.5, 0.3], [0.37, 0.36], [0.37, 0.6], [0.25, 0.66], [0.25, 0.86], [0.12, 0.9], [0.12, 0.97], [0, 1]]
    const outline: [number, number][] = [...steps.map(([u, v]): [number, number] => [s - u * w, E + v * h]), ...steps.slice(0, -1).reverse().map(([u, v]): [number, number] => [s + u * w, E + v * h])]
    const T = 0.55
    // Front and back faces: convex pieces, as horizontal bands.
    const bands = [[0, 0.3, 0.5], [0.3, 0.6, 0.37], [0.6, 0.86, 0.25], [0.86, 0.97, 0.12]]
    for (const [v0, v1, u] of bands) {
      for (const d of [0.0, -T]) {
        const q: V3[] = [f.P(s - u * w, E + v0 * h, d), f.P(s + u * w, E + v0 * h, d), f.P(s + u * w, E + v1 * h, d), f.P(s - u * w, E + v1 * h, d)]
        poly(brick, q, d === 0 ? f.N : [-f.N[0], -f.N[1], 0])
      }
    }
    poly(sand, [f.P(s - 0.12 * w, E + 0.97 * h, 0.02), f.P(s + 0.12 * w, E + 0.97 * h, 0.02), f.P(s, top, 0.02)], f.N)
    poly(sand, [f.P(s - 0.12 * w, E + 0.97 * h, -T), f.P(s + 0.12 * w, E + 0.97 * h, -T), f.P(s, top, -T)], [-f.N[0], -f.N[1], 0])
    // The edges: step tops in sandstone (the volutes), risers in brick.
    for (let i = 0; i < outline.length - 1; i++) {
      const [s0, h0] = outline[i], [s1, h1] = outline[i + 1]
      const l = Math.hypot(s1 - s0, h1 - h0), ns = -(h1 - h0) / l, nh = (s1 - s0) / l
      const out: V3 = [f.t[0] * ns, f.t[1] * ns, nh]
      poly(nh > 0.5 ? sand : brick, [f.P(s0, h0, 0), f.P(s1, h1, 0), f.P(s1, h1, -T), f.P(s0, h0, -T)], out)
    }
    // Sandstone pinnacles on the step corners.
    for (const [u, v] of [[0.5, 0.3], [0.37, 0.6], [0.25, 0.86]]) for (const sg of [-1, 1]) {
      const p = f.P(s + sg * u * w, 0, -T / 2)
      turned(sand, p[0], p[1], [[0.22, E + v * h], [0.22, E + v * h + 0.5], [0.02, E + v * h + 1.3]], 4, Math.PI / 4)
    }
    // Windows: three in the lower stage, two above, a round one at the top.
    for (const k of [-1, 0, 1]) f.arched(win, s + k * w * 0.24, w * 0.13, E + 0.5, E + h * 0.26 - w * 0.065, 0.12)
    for (const k of [-0.5, 0.5]) f.arched(win, s + k * w * 0.24, w * 0.12, E + h * 0.38, E + h * 0.55 - w * 0.06, 0.12)
    poly(win, Array.from({ length: 8 }, (_, i) => f.P(s + 0.45 * Math.cos(Math.PI * i / 4), E + h * 0.76 + 0.45 * Math.sin(Math.PI * i / 4), 0.12)), f.N)
    if (detail) {
      for (const [v, u] of [[0.3, 0.5], [0.6, 0.37], [0.86, 0.25]]) f.quad(sand, s, 2 * u * w, E + v * h - 0.2, E + v * h, 0.07)
      for (let v = 0.08; v < 0.97; v += 0.11) {
        const u = v < 0.3 ? 0.5 : v < 0.6 ? 0.37 : v < 0.86 ? 0.25 : 0.12
        f.quad(sand, s, 2 * u * w - 0.04, E + v * h, E + v * h + 0.14, 0.06)
      }
    }
    // The cross roof behind it, back to the ridge.
    const hw = w / 2, rr = Math.min(RIDGE, E + hw * SLOPE * 1.3)
    const back = depth
    poly(slate, [f.P(s - hw - 0.2, E - 0.2, -T), f.P(s, rr, -T), f.P(s, rr, -back), f.P(s - hw - 0.2, E - 0.2, -back)], [-f.t[0] + f.N[0] * 0, -f.t[1], 1])
    poly(slate, [f.P(s + hw + 0.2, E - 0.2, -T), f.P(s + hw + 0.2, E - 0.2, -back), f.P(s, rr, -back), f.P(s, rr, -T)], [f.t[0], f.t[1], 1])
  }
  gable(fW, 13.5, 6.4, 25.0, 5.0)
  gable(fS, 8.8, 6.0, 25.0, 5.0)
  gable(fN2, (F[0] - -6.2) / (F[0] - G[0]) * fN2.L, 5.4, 25.0, 4.6)
  {
    // The corner gable over the chamfer, facing south-west.
    const fc = face(A, C)
    gable(fc, fc.L / 2, 4.4, 22.5, 3.0)
  }

  // ===== Turrets ============================================================
  /**
   * A turret: an octagonal brick shaft from a sandstone corbel, a sandstone
   * cornice, a verdigris bell dome, an open lantern, a small cap and a
   * needle spire.
   */
  function turret(cx: number, cy: number, r: number, h0: number, shaftTop: number, tip: number, corbel = true) {
    if (corbel) turned(sand, cx, cy, [[0.2, h0 - 1.4], [r * 0.8, h0 - 0.4], [r, h0]], 8)
    turned(brick, cx, cy, [[r, h0], [r, shaftTop - 0.5]], 8)
    turned(sand, cx, cy, [[r, shaftTop - 0.5], [r + 0.12, shaftTop - 0.3], [r + 0.12, shaftTop]], 8)
    const H = tip - shaftTop
    const prof: [number, number][] = detail
      ? [[r + 0.15, shaftTop], [r * 1.02, shaftTop + 0.12 * H], [r * 0.86, shaftTop + 0.22 * H], [r * 0.55, shaftTop + 0.3 * H], [r * 0.3, shaftTop + 0.34 * H],
        [r * 0.3, shaftTop + 0.46 * H], [r * 0.38, shaftTop + 0.5 * H], [r * 0.16, shaftTop + 0.58 * H], [r * 0.1, shaftTop + 0.62 * H], [0.03, tip]]
      : [[r + 0.15, shaftTop], [r * 1.05, shaftTop + 0.1 * H], [r * 0.8, shaftTop + 0.22 * H], [r * 0.3, shaftTop + 0.32 * H], [r * 0.3, shaftTop + 0.45 * H], [r * 0.12, shaftTop + 0.56 * H], [0.03, tip]]
    turned(copper, cx, cy, prof, 8)
    // Windows round the shaft, each storey.
    for (let k = 0; k < 8; k++) {
      const ang = (2 * Math.PI * k) / 8 + Math.PI / 8 + Math.PI / 8
      const R = r * Math.cos(Math.PI / 8) + 0.02, c: XY = [Math.cos(ang), Math.sin(ang)]
      const half = r * Math.sin(Math.PI / 8)
      const ff = face([cx + R * c[0] + c[1] * half, cy + R * c[1] - c[0] * half], [cx + R * c[0] - c[1] * half, cy + R * c[1] + c[0] * half])
      // Skip the faces turned into the building.
      if (inside([cx + (R + 0.3) * c[0], cy + (R + 0.3) * c[1]])) continue
      for (const [a, b] of [FLOORS.f1, FLOORS.f2, FLOORS.f3]) if (a > h0) ff.arched(win, half, half * 1.1, a, b - half * 0.55, 0.04, detail ? 6 : 3)
      if (detail) ff.arched(win, half, half * 0.6, shaftTop + 0.18 * H, shaftTop + 0.26 * H, 0.18, 3)
    }
  }
  turret(-10.3, -10.6, 1.25, GF, E + 1.4, 25.2)
  turret(-4.55, -14.85, 1.25, GF, E + 1.4, 25.2)
  turret(-10.55, 12.85, 1.7, GF, E + 1.6, 25.8)
  turret(6.2, 16.6, 1.5, GF, E + 1.2, 24.5)
  turret(11.4, -10.35, 1.4, 9.4, E + 1.6, 27.0)

  // ===== The clock tower ====================================================
  {
    const cx = -6.4, cy = -11.5, hw = 1.15
    const sq = (h: number, k = 1): V3[] => rect(cx - hw * k, cx + hw * k, cy - hw * k, cy + hw * k).map(([x, y]): V3 => [x, y, h])
    // The stage under the clock, rising from the roof, and the clock stage.
    copper.loft([sq(18.5), sq(23.0)])
    copper.loft([sq(23.0), sq(23.2, 1.08), sq(25.6, 1.08), sq(25.8, 1.15)])
    poly(copper, sq(25.8, 1.15), [0, 0, 1])
    const faces = [face([cx - hw, cy - hw], [cx + hw, cy - hw]), face([cx + hw, cy - hw], [cx + hw, cy + hw]), face([cx + hw, cy + hw], [cx - hw, cy + hw]), face([cx - hw, cy + hw], [cx - hw, cy - hw])]
    for (const f of faces) {
      f.arched(win, hw, 0.8, 21.5, 22.4, 0.06)
      // The dial, black with gilt hands, on the clock stage.
      const dd = 0.16
      poly(slate, Array.from({ length: seg }, (_, i) => f.P(hw + 0.6 * Math.cos(2 * Math.PI * i / seg), 24.25 + 0.6 * Math.sin(2 * Math.PI * i / seg), dd)), f.N)
      if (detail) {
        f.quad(sand, hw, 0.08, 24.25, 24.75, dd + 0.06); f.quad(sand, hw + 0.18, 0.36, 24.2, 24.3, dd + 0.06)
        f.block(copper, hw, 2.0 * hw, 20.9, 21.2, 0.25)
        for (let i = 0; i < 7; i++) f.block(copper, 0.4 + i * (2 * hw - 0.8) / 6, 0.08, 20.3, 20.9, 0.22, null)
      }
    }
    // Corner pinnacles of the clock stage.
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) turned(copper, cx + sx * hw * 1.12, cy + sy * hw * 1.12, [[0.18, 25.8], [0.18, 26.4], [0.02, 27.6]], 4, Math.PI / 4)
    // The hood, the open lantern, a small bell and the needle.
    const hood: [number, number][] = detail
      ? [[hw * 1.15, 25.8], [hw * 1.15, 26.2], [hw * 0.9, 26.8], [hw * 0.55, 27.3], [0.55, 27.4], [0.55, 28.7], [0.7, 28.8], [0.45, 29.3], [0.2, 29.7], [0.14, 30.2], [0.03, 33.7]]
      : [[hw * 1.15, 25.8], [hw * 1.1, 26.3], [hw * 0.6, 27.2], [0.55, 27.4], [0.55, 28.7], [0.35, 29.5], [0.03, 33.7]]
    turned(copper, cx, cy, hood, 8)
    if (detail) for (let k = 0; k < 8; k++) {
      const ang = (2 * Math.PI * k) / 8 + Math.PI / 8 * 2, R = 0.55 * Math.cos(Math.PI / 8) + 0.02, c: XY = [Math.cos(ang), Math.sin(ang)], half = 0.55 * Math.sin(Math.PI / 8)
      const ff = face([cx + R * c[0] + c[1] * half, cy + R * c[1] - c[0] * half], [cx + R * c[0] - c[1] * half, cy + R * c[1] + c[0] * half])
      ff.arched(win, half, half * 1.2, 27.6, 28.3, 0.04, 3)
    }
  }

  // ===== Dormers ============================================================
  /** A dormer on the roof over face f at s: a copper-sided box with a window, a bell roof. */
  function dormer(f: Face, s: number, w: number) {
    const set = 1.3, dep = 1.6, h0 = E + set * SLOPE - O * SLOPE, h1 = h0 + 1.6
    const ring: XY[] = [f.P(s - w / 2, 0, -set), f.P(s + w / 2, 0, -set), f.P(s + w / 2, 0, -set - dep), f.P(s - w / 2, 0, -set - dep)].map((p): XY => [p[0], p[1]])
    const ccw = ((ring[1][0] - ring[0][0]) * (ring[2][1] - ring[0][1]) - (ring[1][1] - ring[0][1]) * (ring[2][0] - ring[0][0])) > 0 ? ring : [...ring].reverse()
    prism(copper, ccw, h0 - 0.8, h1, null)
    poly(win, [f.P(s - w / 2 + 0.3, h0 + 0.15, -set + 0.06), f.P(s + w / 2 - 0.3, h0 + 0.15, -set + 0.06), f.P(s + w / 2 - 0.3, h1 - 0.25, -set + 0.06), f.P(s - w / 2 + 0.3, h1 - 0.25, -set + 0.06)], f.N)
    const c = f.P(s, 0, -set - dep / 2)
    const prof: [number, number][] = detail ? [[1.15, 0], [1.0, 0.25], [0.7, 0.55], [0.4, 0.75], [0.15, 0.9], [0.03, 1]] : [[1.12, 0], [0.75, 0.5], [0.3, 0.8], [0.03, 1]]
    const H = 1.3
    const hx = w / 2, hy = dep / 2
    copper.loft(prof.map(([k, v]) => [f.P(s - hx * k, h1 + H * v, -set - dep / 2 + hy * k), f.P(s + hx * k, h1 + H * v, -set - dep / 2 + hy * k), f.P(s + hx * k, h1 + H * v, -set - dep / 2 - hy * k), f.P(s - hx * k, h1 + H * v, -set - dep / 2 - hy * k)]).map((r) => {
      const cc = ((r[1][0] - r[0][0]) * (r[2][1] - r[0][1]) - (r[1][1] - r[0][1]) * (r[2][0] - r[0][0])) > 0
      return cc ? r : [...r].reverse()
    }))
    turned(copper, c[0], c[1], [[0.06, h1 + H - 0.05], [0.06, h1 + H + 0.9]], 4)
  }
  for (const s of [4.8, 9.0, 18.0, 21.9]) dormer(fW, s, 1.3)
  for (const s of [3.1, 5.9, 11.7, 14.6]) dormer(fS, s, 1.2)
  for (const x of [3.6, 0.9]) dormer(fN1, (NE[0] - x) / (NE[0] - F[0]) * fN1.L, 1.2)
  dormer(fN2, (F[0] - -2.0) / (F[0] - G[0]) * fN2.L, 1.2)

  // Stand everything on the street of the west front: every point above the
  // ground rises by LIFT, so the walls and the plinth run down to y = 0 on
  // the low south-east side (see Ground in the header).
  for (const part of [brick, sand, slate, copper, win, glass]) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-4) part.pos[i] += LIFT
  return { brick, sand, slate, copper, win, glass, face }
}

// ===== Materials ============================================================
const lit = (share: number) => (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[2] > 25 ? 0 : share)
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('speicherstadtrathaus-brick', 0xaf5c4a), floodlight: lit(0.85) } as MaterialSpec },
      { part: m.sand, material: { ...finish('speicherstadtrathaus-sandstone', 0xd9cfbd), floodlight: lit(1) } as MaterialSpec },
      { part: m.slate, material: { ...finish('speicherstadtrathaus-slate', 0x57585e) } },
      { part: m.copper, material: { ...finish('speicherstadtrathaus-verdigris', 0x8fbea4, 0.6), floodlight: lit(0.5) } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.glass, material: { ...finish('glass', 0x6f8a94, 0.24) } },
    ]
    const name = detail ? 'hamburg-speicherstadtrathaus.detail' : 'hamburg-speicherstadtrathaus'
    const glb = writeGlb('hamburg-speicherstadtrathaus', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
