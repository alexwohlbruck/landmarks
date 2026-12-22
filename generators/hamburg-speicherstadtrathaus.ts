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
 * OSM outline way/60578548, 9.9976882 E, 53.5450351 N. In this file z = 0
 * is the street at the portal; LIFT is added at the end.
 *
 * Extent. The Rathaus is way/60578548 alone. Its east side is a party wall
 * with the warehouse Holländischer Brook 7 (way/60578507), so it is plain
 * brick with a fire wall over the roof. The slate-coned round tower with
 * balconies beside the north-east turret belongs to that warehouse: a
 * vertical joint with a downpipe parts the two brickworks, and on the
 * orthophoto the tower lies outside the Rathaus outline.
 *
 * What is drawn
 * 1. West front: four window axes and the portal axis with the curved
 *    two-storey oriel; south front: four axes with the balcony; north
 *    front: three axes and a canted gable bay; the cut south-west corner:
 *    one wide axis between two turrets. Arched ground floor with stone
 *    piers, cross windows on the first and second floors, round-arched
 *    groups on the third, cellar lights in the plinth.
 * 2. Four scrolled sandstone gables with brick fields, each a closed slab
 *    with its own roof run back into the main slope.
 * 3. Five octagonal turrets with copper bell domes, lanterns and needles.
 * 4. The copper clock tower on a slate stump, square to the cut corner,
 *    with four clocks, corner pinnacles, hood, lantern and spire.
 * 5. Closed slate roofs over the west, south and north wings, nine
 *    copper dormers, and the glass barrel vault over the courtyard, its
 *    axis parallel to the south front, glazing bars cut to the glass.
 * 6. The south-east door with its flight of steps, run down to the ground
 *    the map draws there.
 *
 * Measured and estimated
 * - Plan: OSM. Turrets, clock tower, vault, dormers and rooflights: read
 *   off the orthophoto.
 * - Heights: from seven photos whose cameras were solved together on the
 *   turret positions, then fronts rectified; good to about 0.5-1 m. Above
 *   the street: eaves 19.2, ridges 25.5-26.8, west gable 26.5, south gable
 *   29, turret tips 31.3, clock spire 43.3. The LoD2-DE service
 *   (api.hamburg.de) failed on every try, so nothing checks them.
 * - Inferred: the backs of the gables (plain brick), the rise of the glass
 *   vault, the bare east wall over the neighbour, the court side of the roofs.
 * - Ground: the map's terrain climbs from about 0 at the south-east corner
 *   to 3.7 m at the west front. LIFT puts the street line near the portal's
 *   ground, so the brick base shows on the low sides. The north front
 *   really stands in the canal, so a base below street level is right there.
 * - Left out: the HHLA lettering, wall anchors, downpipes, the flag, the
 *   carved figures (the arms on the south gable are one plain shield).
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/60578548, way/60578507.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm), Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0).
 * - Published (https://de.wikipedia.org/wiki/Speicherstadtrathaus): dates,
 *   architects, sandstone stripes, copper helms, the glass roof of 2001-02.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg, Barkassenfahrt NIK 3206", Nightflyer, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Barkassenfahrt_NIK_3206.jpg
 *   "1072 Hamburg", Spyrosdrakopoulos, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:1072_Hamburg.JPG
 *   "1069 Hamburg", Spyrosdrakopoulos, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:1069_Hamburg.JPG
 *   "Bei St. Annen 1 HHLA-Verwaltung", Pauli-Pirat, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bei_St._Annen_1_HHLA-Verwaltung.jpg
 *   "Hamburg - Speicherstadtrathaus (2019)", JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Speicherstadtrathaus_(2019).jpg
 *   "Hafenrathaus Speicherstadt 2013 10-40-35", Hansueli Krapf, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hafenrathaus_Speicherstadt_2013_10-40-35_Germany_Hamburg-HafenCity.jpg
 *   "Hamburg, Speicherstadt, Hamburger Hafen und Logistik AG -- 2016 -- 2979", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Speicherstadt,_Hamburger_Hafen_und_Logistik_AG_--_2016_--_2979.jpg
 *   "HamburgerHafenLogistikAG-pjt", Pjt56, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:HamburgerHafenLogistikAG-pjt.jpg
 *   "St. Annenbrücke und HHLA Verwaltung", Pauli-Pirat, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:St._Annenbrücke_und_HHLA_Verwaltung.jpg
 *   "Speicherstadt, 20457 Hamburg, Germany - panoramio (8)", hh oldman, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Speicherstadt,_20457_Hamburg,_Germany_-_panoramio_(8).jpg
 *   "2009-04-27 02 Speicherstadt hdr", Hansueli Krapf, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:2009-04-27_02_Speicherstadt_hdr.jpg
 *   "Hamburg - Speicherstadthaus", Fred Romero, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Speicherstadthaus.jpg
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
type SH = [number, number]

// ===== Plan (model frame) ===================================================
/** The OSM outline; the north-west corner is cut behind its turret, as the photos show. */
const NE: XY = [8.79, 16.88], G1: XY = [-9.26, 14.29], G2: XY = [-10.61, 12.9]
const A: XY = [-10.65, -11.55], C: XY = [-4.96, -15.76], D: XY = [13.09, -10.1]
const RING: XY[] = [A, C, D, NE, G1, G2]
/** How far inside the outline a point lies (negative outside). */
const depthIn = (p: XY) => Math.min(...RING.map((a, i) => {
  const b = RING[(i + 1) % RING.length]
  return ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1])
}))

// ===== Heights ==============================================================
/** The street stands this far above y = 0; walls and stairs run on down (see Ground in the header). */
const LIFT = 3.1
const BASE = -LIFT
/** Rectified photo height (street at 2.6) to metres above the street, with the 4 % the photos' scale is short. */
const Z = (h: number) => (h - 2.6) * 1.04
const SILL = Z(5.3), SPRING = Z(7.1), CORBEL = Z(9.05), F1 = Z(9.85), F3 = Z(18.0), EAVE = Z(21.1)
/** The roof ridges of the west, south and north wings and the level round the glass vault. */
const RW = 26.8, RS = 25.8, RN = 25.5, COURT = 22.5

export function build(detail: boolean) {
  const brick = new Part(), sand = new Part(), slate = new Part(), copper = new Part(), win = new Part(), glass = new Part()

  // ----- Solids --------------------------------------------------------------
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const x = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
      if (Math.hypot(x[0], x[1], x[2]) > 1e-6) part.tri(a, b, c)
    }
  }
  type Plane = { n: V3; c: number; part: Part | null }
  /** The closed convex solid inside a set of planes (n·p <= c), each face in its plane's material. */
  function hull(planes: Plane[]) {
    planes.forEach((pl, k) => {
      const l = Math.hypot(...pl.n), n: V3 = [pl.n[0] / l, pl.n[1] / l, pl.n[2] / l]
      const u: V3 = Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [-n[1] / Math.hypot(n[0], n[1]), n[0] / Math.hypot(n[0], n[1]), 0]
      const v: V3 = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]]
      const u2: V3 = [v[1] * n[2] - v[2] * n[1], v[2] * n[0] - v[0] * n[2], v[0] * n[1] - v[1] * n[0]]
      const o = pl.c / l, S = 200
      let q: V3[] = ([[-S, -S], [S, -S], [S, S], [-S, S]] as XY[]).map(([a, b]): V3 => [n[0] * o + u2[0] * a + v[0] * b, n[1] * o + u2[1] * a + v[1] * b, n[2] * o + u2[2] * a + v[2] * b])
      planes.forEach((m, j) => {
        if (j === k) return
        const f = (p: V3) => m.n[0] * p[0] + m.n[1] * p[1] + m.n[2] * p[2] - m.c
        const r: V3[] = []
        q.forEach((p, i) => {
          const t = q[(i + 1) % q.length], a = f(p), b = f(t)
          if (a <= 1e-9) r.push(p)
          if ((a < -1e-9 && b > 1e-9) || (a > 1e-9 && b < -1e-9)) { const w = a / (a - b); r.push([p[0] + (t[0] - p[0]) * w, p[1] + (t[1] - p[1]) * w, p[2] + (t[2] - p[2]) * w]) }
        })
        q = r
      })
      if (pl.part && q.length > 2) poly(pl.part, q, n)
    })
  }
  const under = (z: number, part: Part | null): Plane => ({ n: [0, 0, 1], c: z, part })
  const over = (z: number, part: Part | null): Plane => ({ n: [0, 0, -1], c: -z, part })

  /** Ear clipping for a simple polygon; triples of indices, counter-clockwise. */
  function ears(p: SH[]): [number, number, number][] {
    const area = p.reduce((k, a, i) => { const b = p[(i + 1) % p.length]; return k + a[0] * b[1] - b[0] * a[1] }, 0)
    const idx = p.map((_, i) => i); if (area < 0) idx.reverse()
    const cr = (a: SH, b: SH, c: SH) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    const out: [number, number, number][] = []
    let guard = 0
    while (idx.length > 3 && guard++ < 5000) {
      let done = false
      for (let i = 0; i < idx.length; i++) {
        const [a, b, c] = [idx[(i + idx.length - 1) % idx.length], idx[i], idx[(i + 1) % idx.length]]
        const w = cr(p[a], p[b], p[c])
        if (w < 1e-9) { if (Math.abs(w) <= 1e-9) { idx.splice(i, 1); done = true; break } continue }
        if (idx.some((k) => k !== a && k !== b && k !== c && cr(p[a], p[b], p[k]) > -1e-9 && cr(p[b], p[c], p[k]) > -1e-9 && cr(p[c], p[a], p[k]) > -1e-9)) continue
        out.push([a, b, c]); idx.splice(i, 1); done = true; break
      }
      if (!done) break
    }
    if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
    return out
  }
  function prism(part: Part, ring: XY[], z0: number, z1: number, top: Part | null = part, bottom: Part | null = null) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (top) poly(top, ring.map(([x, y]): V3 => [x, y, z1]), [0, 0, 1])
    if (bottom) poly(bottom, ring.map(([x, y]): V3 => [x, y, z0]), [0, 0, -1])
  }
  const ngon = (cx: number, cy: number, r: number, n: number, ph: number): XY[] =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos(ph + (2 * Math.PI * i) / n), cy + r * Math.sin(ph + (2 * Math.PI * i) / n)] as XY)
  /** A closed solid of revolution on an n-gon, [radius, height] from the bottom up. */
  function turned(part: Part, cx: number, cy: number, prof: SH[], n: number, ph = Math.PI / n, ends: '' | 'b' | 't' | 'bt' = 'bt') {
    part.loft(prof.map(([r, h]) => ngon(cx, cy, Math.max(r, 0.004), n, ph).map(([x, y]): V3 => [x, y, h])))
    const [a, b] = [prof[0], prof[prof.length - 1]]
    if (ends.includes('b') && a[0] > 0.03) poly(part, ngon(cx, cy, a[0], n, ph).map(([x, y]): V3 => [x, y, a[1]]), [0, 0, -1])
    if (ends.includes('t') && b[0] > 0.03) poly(part, ngon(cx, cy, b[0], n, ph).map(([x, y]): V3 => [x, y, b[1]]), [0, 0, 1])
  }
  const ball = (part: Part, p: V3, r: number) => turned(part, p[0], p[1], [[0.05, p[2] - r], [r, p[2]], [0.05, p[2] + r]], 5)

  /** A moulding along an open path of walls (outside to the right), mitred at the corners. */
  function band(part: Part, path: XY[], z0: number, z1: number, d: number, d0 = d) {
    const off = path.map((p, i): [XY, XY] => {
      const ns: XY[] = []
      for (const [a, b] of [[path[i - 1], p], [p, path[i + 1]]]) if (a && b) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); ns.push([(b[1] - a[1]) / l, (a[0] - b[0]) / l]) }
      const m: XY = ns.length === 1 ? ns[0] : [ns[0][0] + ns[1][0], ns[0][1] + ns[1][1]]
      const k = 1 / (m[0] * ns[0][0] + m[1] * ns[0][1])
      return [[p[0] + m[0] * k * d0, p[1] + m[1] * k * d0], [p[0] + m[0] * k * d, p[1] + m[1] * k * d]]
    })
    for (let i = 0; i < path.length - 1; i++) {
      const [a, b] = [path[i], path[i + 1]], [[a0, a1], [b0, b1]] = [off[i], off[i + 1]], n: XY = [b[1] - a[1], a[0] - b[0]]
      poly(part, [[a0[0], a0[1], z0], [b0[0], b0[1], z0], [b1[0], b1[1], z1], [a1[0], a1[1], z1]], [n[0], n[1], 0])
      poly(part, [[a[0], a[1], z1], [b[0], b[1], z1], [b1[0], b1[1], z1], [a1[0], a1[1], z1]], [0, 0, 1])
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b0[0], b0[1], z0], [a0[0], a0[1], z0]], [0, 0, -1])
    }
    for (const [i, j] of [[0, 1], [path.length - 1, path.length - 2]]) {
      const [p, q] = [path[i], path[j]], [e0, e1] = off[i]
      poly(part, [[p[0], p[1], z0], [e0[0], e0[1], z0], [e1[0], e1[1], z1], [p[0], p[1], z1]], [p[0] - q[0], p[1] - q[1], 0])
    }
  }

  // ----- A front: s along the wall (from a to b), h up, d out ----------------
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const xy = (s: number, d = 0): XY => { const p = P(s, 0, d); return [p[0], p[1]] }
    const N: V3 = [o[0], o[1], 0]
    /** Half-spaces for hull(): a slope from (d0, z0) to (d1, z1), the outside of depth d, a limit along s, a roof slope across s. */
    const slope = (d0: number, z0: number, d1: number, z1: number, part: Part | null): Plane => {
      let nd = z1 - z0, nz = d0 - d1
      if (nz < 0) { nd = -nd; nz = -nz }
      return { n: [o[0] * nd, o[1] * nd, nz], c: nd * (o[0] * a[0] + o[1] * a[1] + d0) + nz * z0, part }
    }
    const outer = (d: number, part: Part | null): Plane => ({ n: N, c: o[0] * a[0] + o[1] * a[1] + d, part })
    const inner = (d: number, part: Part | null): Plane => ({ n: [-o[0], -o[1], 0], c: -(o[0] * a[0] + o[1] * a[1] + d), part })
    const upTo = (s: number, part: Part | null): Plane => ({ n: [t[0], t[1], 0], c: t[0] * a[0] + t[1] * a[1] + s, part })
    const from = (s: number, part: Part | null): Plane => ({ n: [-t[0], -t[1], 0], c: -(t[0] * a[0] + t[1] * a[1] + s), part })
    const side = (s0: number, z0: number, s1: number, z1: number, part: Part | null): Plane => {
      let ns = z1 - z0, nz = s0 - s1
      if (nz < 0) { ns = -ns; nz = -nz }
      return { n: [t[0] * ns, t[1] * ns, nz], c: ns * (t[0] * a[0] + t[1] * a[1] + s0) + nz * z0, part }
    }
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number) =>
      poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], N)
    const flat = (part: Part, q: SH[], d: number) => {
      for (const [i, j, k] of ears(q)) poly(part, [P(...q[i], d), P(...q[j], d), P(...q[k], d)], N)
    }
    /** A plate with the outline q from depth d0 out to d1; `back` closes it behind. */
    const plate = (part: Part, q: SH[], d0: number, d1: number, back: Part | null = null, skip: number[] = []) => {
      flat(part, q, d1)
      if (back) for (const [i, j, k] of ears(q)) poly(back, [P(...q[i], d0), P(...q[j], d0), P(...q[k], d0)], [-N[0], -N[1], 0])
      const area = q.reduce((k, p, i) => { const r = q[(i + 1) % q.length]; return k + p[0] * r[1] - r[0] * p[1] }, 0)
      q.forEach((p, i) => {
        if (skip.includes(i)) return
        const r = q[(i + 1) % q.length], ds = (r[1] - p[1]) * Math.sign(area), dh = (p[0] - r[0]) * Math.sign(area)
        if (Math.hypot(ds, dh) > 1e-6) poly(part, [P(...p, d0), P(...r, d0), P(...r, d1), P(...p, d1)], [t[0] * ds, t[1] * ds, dh])
      })
    }
    /** A box on the wall: front, sides, top and underside. */
    const box = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, d0 = 0) => plate(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], d0, d)
    const arc = (s: number, w: number, spring: number, n: number, rise = w / 2): SH[] =>
      Array.from({ length: n + 1 }, (_, i) => [s + (w / 2) * Math.cos((Math.PI * i) / n), spring + rise * Math.sin((Math.PI * i) / n)] as SH)
    const arched = (part: Part, s: number, w: number, h0: number, spring: number, d: number, n: number, rise?: number) =>
      flat(part, [[s - w / 2, h0], [s + w / 2, h0], ...arc(s, w, spring, n, rise)], d)
    /** A stone frame round an arched opening: jambs and archivolt in one plate. */
    const surround = (s: number, w: number, R: number, h0: number, spring: number, d: number, n: number) => (detail ? (q: SH[]) => plate(sand, q, 0, d) : (q: SH[]) => flat(sand, q, d))(
      [[s + w / 2, h0], [s + w / 2 + R, h0], ...arc(s, w + 2 * R, spring, n), [s - w / 2 - R, h0], [s - w / 2, h0], ...arc(s, w, spring, n).reverse()])
    return { L, t, o, P, xy, N, slope, outer, inner, upTo, from, side, quad, flat, plate, box, arc, arched, surround }
  }
  type Face = ReturnType<typeof face>
  const fW = face(G2, A), fC = face(A, C), fS = face(C, D), fE = face(D, NE), fN = face(NE, G1), fNW = face(G1, G2)
  /** s on the west front counted from the outline's own corner, as measured. */
  const w0 = 14.1 - G2[1]
  const NA = detail ? 10 : 4

  // ===== Windows =============================================================
  type Hole = [number, number]
  /** A stone cross window: lights side by side, the middle ones taller, under a carved lintel. */
  function crossWindow(f: Face, s: number, lights: number[], z0: number, z1: number, d = 0) {
    const m = 0.16, W = lights.reduce((k, v) => k + v, 0) + m * (lights.length - 1), top = (i: number) => z1 + (lights.length > 2 && i > 0 && i < lights.length - 1 ? 0.32 : 0)
    const l = s - W / 2, H = 0.42
    const tall = lights.length > 2
    if (!detail) {
      f.quad(win, l, l + W, z0, z1 + (tall ? 0.1 : 0), d + 0.06)
      f.quad(sand, l - 0.22, l + W + 0.22, z1 + (tall ? 0.1 : 0), z1 + H + (tall ? 0.1 : 0), d + 0.06)
      return
    }
    let x = l
    const inner0 = l + lights[0], inner1 = l + W - lights[lights.length - 1]
    lights.forEach((w, i) => {
      f.quad(win, x, x + w, z0, top(i), d + 0.06)
      // The mullion on its right, the carving over the light.
      if (i < lights.length - 1) f.box(sand, x + w, x + w + m, z0, z1 + (tall ? 0.32 : 0), d + 0.14, d)
      f.box(sand, x + w * 0.22, x + w * 0.78, top(i) + 0.06, top(i) + 0.34, d + 0.17, d + 0.1)
      x += w + m
    })
    // The transom, cut by the mullions, with a quoin either side.
    const zt = z0 + (z1 - z0) * 0.6
    x = l
    lights.forEach((w) => { f.box(sand, x, x + w, zt, zt + 0.12, d + 0.12, d); x += w + m })
    for (const [a, b] of [[l - 0.22, l], [l + W, l + W + 0.22]]) f.box(sand, a, b, zt - 0.03, zt + 0.15, d + 0.06, d)
    // The lintel steps up over the taller lights.
    const q: SH[] = tall
      ? [[l - 0.22, z1], [inner0, z1], [inner0, z1 + 0.32], [inner1, z1 + 0.32], [inner1, z1], [l + W + 0.22, z1], [l + W + 0.22, z1 + H], [inner1 + 0.2, z1 + H], [inner1 + 0.2, z1 + H + 0.32], [inner0 - 0.2, z1 + H + 0.32], [inner0 - 0.2, z1 + H], [l - 0.22, z1 + H]]
      : [[l - 0.22, z1], [l + W + 0.22, z1], [l + W + 0.22, z1 + H], [l - 0.22, z1 + H]]
    f.plate(sand, q, d, d + 0.1)
    if (z0 > Z(11)) f.box(sand, l - 0.15, l + W + 0.15, z0 - 0.14, z0, d + 0.2, d)
  }
  const F1W: SH = [Z(10.0), Z(12.2)], F2W: SH = [Z(14.0), Z(16.35)]
  const TOP3 = Z(19.88)
  /** The third floor: groups of round-headed windows, the stone bands between them, a keystone over each group. */
  function thirdFloor(f: Face, groups: { s: number; lights: number[]; gap: number }[], s0: number, s1: number, d = 0) {
    const holes: Hole[] = []
    for (const g of groups) {
      const W = g.lights.reduce((k, v) => k + v, 0) + g.gap * (g.lights.length - 1)
      let x = g.s - W / 2
      for (const w of g.lights) {
        const top = TOP3 + (w > 0.9 ? 0.12 : g.lights.length > 2 ? -0.2 : 0)
        f.arched(win, x + w / 2, w, F3 + 0.12, top - w * 0.38, d + 0.12, detail ? 8 : 3, w * 0.38)
        holes.push([x, x + w])
        x += w + g.gap
      }
      if (detail) f.box(sand, g.s - 0.16, g.s + 0.16, Z(20.35), Z(20.75), d + 0.1, d)
    }
    holes.sort((a, b) => a[0] - b[0])
    let x = s0
    for (const [a, b] of [...holes, [s1, s1] as Hole]) {
      if (a - x > 0.05) f.quad(sand, x, a, F3 + 0.05, Z(18.4), d + 0.06)
      x = b
    }
    // The upper band runs behind the window heads and fills their shoulders.
    f.quad(sand, s0, s1, Z(19.45), Z(19.86), d + 0.06)
  }
  /** Ground floor arches side by side: glass, stone surrounds, the stout columns between them, iron glazing bars. */
  function arcade(f: Face, ss: number[], w: number) {
    const spring = Z(8.35) - w / 2
    ss.forEach((s, i) => {
      f.arched(win, s, w, SILL, spring, 0.06, NA)
      const R = 0.42
      f.surround(s, w, R, SILL, spring, 0.18, NA)
      if (!detail) return
      f.box(sand, s - 0.17, s + 0.17, spring + w / 2 + R - 0.12, spring + w / 2 + R + 0.25, 0.26)
      for (const k of [-1, 1]) f.box(slate, s + k * w * 0.2 - 0.03, s + k * w * 0.2 + 0.03, SILL, spring + w * 0.44, 0.1)
      f.box(slate, s - w / 2, s + w / 2, spring - 0.03, spring + 0.04, 0.12)
      if (i + 1 < ss.length && ss[i + 1] - s < 4.2) {
        const c = f.xy((s + ss[i + 1]) / 2, 0.06)
        turned(sand, c[0], c[1], [[0.46, SILL], [0.46, SILL + 0.18], [0.37, SILL + 0.28], [0.37, spring - 0.35], [0.5, spring - 0.15], [0.5, spring]], 10)
      }
    })
  }
  /** A segmental basement window at the street. */
  const cellar = (f: Face, s: number, w: number, d = 0) => f.arched(win, s, w, 0.35, 1.25, d + 0.2, detail ? 8 : 3, 0.32)

  // ===== Walls ===============================================================
  // High: a foot every 2 m, so the map reads the wall's level base as flat ground, as it does in Low (see groundContacts)
  const FEET: XY[] = !detail ? RING : RING.flatMap((a, i): XY[] => {
    const b = RING[(i + 1) % RING.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.6))
    return Array.from({ length: n }, (_, k): XY => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n])
  })
  prism(brick, FEET, BASE, EAVE, null)
  const walls: XY[] = [NE, G1, G2, A, C, D]
  // The plinth line and the arcade's sill stop at the two doorways.
  for (const path of [[NE, G1, G2, fW.xy(13.1 - w0 - 2.05)], [fW.xy(13.1 - w0 + 2.05), A, C, fS.xy(16.1)], [fS.xy(18.3), D]]) {
    band(sand, path, 0, 0.32, 0.14)
    band(sand, path, SILL - 0.17, SILL, 0.2)
  }
  band(sand, walls, F1 - 0.18, F1, 0.2)
  band(sand, walls, F3 - 0.2, F3, 0.2)
  band(sand, walls, EAVE - 0.4, EAVE - 0.12, 0.34, 0.16)
  band(copper, walls, EAVE - 0.12, EAVE + 0.1, 0.39)

  const W2 = [0.88, 0.88], W3 = [0.62, 0.86, 0.62], W4 = [0.62, 0.78, 0.78, 0.62], T3 = [0.56, 1.1, 0.56], P2 = [0.84, 0.84]
  // West: five axes, the portal and the oriel on the middle one.
  const MW = 13.1 - w0, bw = [4.8, 8.75, 17.45, 21.4].map((s) => s - w0)
  arcade(fW, bw.slice(0, 2), 2.65); arcade(fW, bw.slice(2), 2.65)
  for (const s of bw) { crossWindow(fW, s, W3, ...F1W); crossWindow(fW, s, W3, ...F2W) }
  const g3 = (s: number) => ({ s, lights: T3, gap: 0.38 })
  const fWs: [number, number] = [2.9 - w0, 23.4 - w0]
  thirdFloor(fW, [...bw, MW].map(g3), ...fWs)
  for (const s of [8.5, 17.7, 19.5]) cellar(fW, s - w0, 1.15)
  fW.arched(slate, 6.6 - w0, 1.35, 0, 1.75, 0.2, NA, 0.35)
  // South: four equal axes between the turrets.
  const MS = 8.95, bs = [-5, -5 / 3, 5 / 3, 5].map((k) => MS + k)
  arcade(fS, bs, 2.35)
  for (const s of bs) { crossWindow(fS, s, W2, ...F1W); crossWindow(fS, s, W2, ...F2W); cellar(fS, s, 2.05) }
  thirdFloor(fS, bs.map((s) => ({ s, lights: P2, gap: 0.36 })), 2.2, 15.7)
  // North: three axes, then the gable's bay.
  const bn = [5.75, 8.92, 12.1]
  arcade(fN, bn, 2.2)
  for (const s of bn) { crossWindow(fN, s, W2, ...F1W); crossWindow(fN, s, W2, ...F2W); cellar(fN, s, 1.95) }
  thirdFloor(fN, bn.map((s) => ({ s, lights: P2, gap: 0.36 })), 3.9, 13.9)
  cellar(fN, 2.35, 1.9)
  // The stone stripes of the ground floor, only on the piers by the turrets.
  for (const [f, a, b] of [[fW, 0.02, bw[0] - 1.85], [fW, bw[3] + 1.85, fW.L - 0.02], [fC, 0.02, 1.3], [fC, fC.L - 1.3, fC.L - 0.02], [fS, 0.02, bs[0] - 1.7], [fN, 13.75, 14.6], [fN, 17.6, fN.L - 0.02], [fNW, 0.02, fNW.L - 0.02]] as [Face, number, number][])
    f.quad(sand, a, b, Z(6.85), Z(7.15), 0.06)
  // The narrow wall between the north gable's bay and the turret.
  for (const [z0, z1] of [F1W, F2W]) crossWindow(fNW, 0.62, [0.62], z0, z1)

  /** A canted bay from the first floor to the eaves on a stone corbel with two brackets, over a wide arched window. */
  function bay(f: Face, s: number, w: number, c: number, p: number, lights: number[]) {
    const ring: XY[] = [f.xy(s - w / 2 - c, 0), f.xy(s - w / 2, p), f.xy(s + w / 2, p), f.xy(s + w / 2 + c, 0)]
    // Walked with the outside to the right.
    const back: XY[] = [f.xy(s + w / 2 + c, -0.3), f.xy(s - w / 2 - c, -0.3)]
    prism(brick, [...ring, ...back], CORBEL, EAVE, brick)
    const grow = (k: number): V3[] => [...ring.map((q, i): XY => { const b = f.xy([s - w / 2 - c, s - w / 2, s + w / 2, s + w / 2 + c][i], 0); return [b[0] + (q[0] - b[0]) * k, b[1] + (q[1] - b[1]) * k] }), ...back].map(([x, y]): V3 => [x, y, 0])
    const at = (k: number, z: number) => grow(k).map(([x, y]): V3 => [x, y, z])
    const rings = [at(0.25, Z(8.5)), at(1.16, Z(8.72)), at(1.16, CORBEL)]
    sand.loft(rings); sand.cap(rings[0], false); sand.cap(rings[2], true)
    band(sand, ring, F1 - 0.18, F1, 0.16)
    band(sand, ring, F3 - 0.2, F3, 0.16)
    band(sand, ring, EAVE - 0.4, EAVE - 0.12, 0.26, 0.12)
    band(copper, ring, EAVE - 0.12, EAVE + 0.06, 0.32)
    const ff = face(f.xy(s - w / 2, p), f.xy(s + w / 2, p))
    crossWindow(ff, w / 2, lights, ...F1W); crossWindow(ff, w / 2, lights, ...F2W)
    thirdFloor(ff, [{ s: w / 2, lights: [0.62, 1.15, 0.62], gap: 0.34 }], 0.02, w - 0.02)
    if (detail) for (const sg of [-1, 1]) {
      // A bracket that leans out from the wall to the corbel.
      const x = s + sg * (w / 2 - 0.15), q = [[0, Z(6.3)], [0.2, Z(6.3)], [p + 0.02, Z(8.35)], [p + 0.02, Z(8.6)], [0, Z(8.6)]]
      for (const e of [-0.2, 0.2]) poly(sand, q.map(([d, h]) => f.P(x + e, h, d)), [f.t[0] * e, f.t[1] * e, 0])
      for (const [i, n] of [[0, [0, 0, -1]], [1, [f.N[0], f.N[1], -0.3]], [2, f.N], [3, [0, 0, 1]]] as [number, V3][]) poly(sand, [f.P(x - 0.2, q[i][1], q[i][0]), f.P(x + 0.2, q[i][1], q[i][0]), f.P(x + 0.2, q[i + 1][1], q[i + 1][0]), f.P(x - 0.2, q[i + 1][1], q[i + 1][0])], n)
    }
    const spring = Z(8.1) - 1.2
    f.arched(win, s, 2.4, SILL, spring, 0.06, NA)
    f.surround(s, 2.4, 0.34, SILL, spring, 0.18, NA)
    if (detail) {
      for (const k of [-1, 1]) f.box(slate, s + k * 0.45 - 0.03, s + k * 0.45 + 0.03, SILL, spring + 1.06, 0.1)
      f.box(slate, s - 1.2, s + 1.2, spring - 0.03, spring + 0.04, 0.12)
    }
    cellar(f, s, 2.0)
  }
  const MC = fC.L / 2, MN = 16.05
  bay(fC, MC, 3.6, 0.5, 0.5, W4)
  bay(fN, MN, 3.5, 0.4, 0.45, W3.map((v) => v * 1.12))

  // ===== Portal and oriel on the west front ==================================
  /** A stone block round an arched opening, open in front, with the soffit and jambs of the opening. */
  function archedBlock(f: Face, s: number, w: number, open: number, z0: number, spring: number, top: number, d: number) {
    f.plate(sand, [[s - w / 2, z0], [s - open / 2, z0], ...f.arc(s, open, spring, NA).reverse(), [s + open / 2, z0], [s + w / 2, z0], [s + w / 2, top], [s - w / 2, top]], 0, d)
  }
  archedBlock(fW, MW, 4.2, 2.9, BASE, Z(7.35), Z(9.4), 0.62)
  {
    const f = fW, s = MW
    // The inner arch with the iron-and-glass doors in it.
    archedBlock(f, s, 2.9, 2.1, BASE, Z(6.95), Z(7.35) + 1.44, 0.3)
    f.arched(win, s, 2.1, Z(7.05), Z(6.95) + 0.12, 0.06, NA, 0.94)
    f.quad(slate, s - 1.05, s + 1.05, 0.45, Z(7.05), 0.06)
    if (detail) {
      for (const k of [-1, 1]) f.quad(win, s + k * 0.52 - 0.32, s + k * 0.52 + 0.32, 1.35, Z(6.8), 0.12)
      f.box(sand, s - 2.18, s + 2.18, Z(8.98), Z(9.12), 0.74)
      for (const k of [-1, 1]) f.box(sand, s + k * 1.77 - 0.36, s + k * 1.77 + 0.36, SPRING - 0.05, SPRING + 0.18, 0.74)
    }
    // Three steps up to the door, running on down under the street.
    for (let i = 0; i < 3; i++) hull([f.from(s - 1.45, sand), f.upTo(s + 1.45, sand), f.inner(0, null), f.outer(0.62 + 0.34 * (2 - i) + 0.02, sand), over(BASE, null), under(0.45 - 0.15 * (2 - i), sand)])
    // The oriel: a shallow curve of five lights on each of two floors.
    const half = 1.98, sag = 1.0, R = (half * half + sag * sag) / (2 * sag), an = Math.asin(half / R)
    const curve = (k: number): XY[] => Array.from({ length: 6 }, (_, i) => { const q = -an + (2 * an * i) / 5; return f.xy(s + k * R * Math.sin(q), k * (R * Math.cos(q) - (R - sag))) })
    const shut = (r: XY[]): XY[] => [...r, f.xy(s + 1.9, -0.2), f.xy(s - 1.9, -0.2)]
    const O = curve(1), Zo = Z(17.75)
    prism(sand, shut(O), Z(9.75), Zo, null)
    const foot = [shut(curve(0.72)), shut(curve(1.05)), shut(curve(1.05))].map((r, i) => r.map(([x, y]): V3 => [x, y, [Z(9.35), Z(9.6), Z(9.8)][i]]))
    sand.loft(foot); sand.cap(foot[0], false); sand.cap(foot[2], true)
    for (let i = 0; i < 5; i++) {
      const g = face(O[i], O[i + 1])
      for (const [z0, z1] of [[Z(10.0), Z(12.55)], [Z(14.05), Z(16.75)]]) {
        g.quad(win, 0.11, g.L - 0.11, z0, z1, 0.05)
        if (detail) g.quad(sand, 0.11, g.L - 0.11, z0 + (z1 - z0) * 0.6, z0 + (z1 - z0) * 0.6 + 0.12, 0.11)
      }
    }
    if (detail) { band(sand, O, Z(13.75), Z(13.95), 0.12); band(sand, O, F1 - 0.18, F1, 0.12) }
    // The parapet over it: a closed ring with the floor behind.
    const [q0, q1] = [curve(1.07), curve(0.98)]
    band(sand, q0, Z(17.55), Z(17.7), 0.1)
    for (let i = 0; i < 5; i++) {
      const [a, b, c, e] = [q0[i], q0[i + 1], q1[i + 1], q1[i]], [z0, z1] = [Z(17.55), Z(18.25)]
      const n: V3 = [b[1] - a[1], a[0] - b[0], 0]
      poly(sand, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]] as V3[], n)
      poly(sand, [[...e, z0], [...c, z0], [...c, z1], [...e, z1]] as V3[], [-n[0], -n[1], 0])
      poly(sand, [[...a, z1], [...b, z1], [...c, z1], [...e, z1]] as V3[], [0, 0, 1])
      if (detail) { const g = face(a, b); g.quad(slate, g.L * 0.2, g.L * 0.8, z0 + 0.22, z1 - 0.14, 0.06) }
    }
    poly(sand, shut(q0).map(([x, y]): V3 => [x, y, Zo]), [0, 0, 1])
    poly(sand, shut(q0).map(([x, y]): V3 => [x, y, Z(17.55)]), [0, 0, -1])
  }

  // ===== Balcony on the south front ==========================================
  {
    const f = fS, s0 = MS - 3.55, s1 = MS + 3.55, z0 = Z(13.1), z1 = Z(13.35), zt = Z(14.15), D1 = 1.25
    f.box(sand, s0, s1, z0, z1, D1)
    // The parapet: three thick walls round the floor.
    const wall = (a: XY, b: XY) => {
      const g = face(a, b)
      hull([g.from(0, sand), g.upTo(g.L, sand), g.outer(0, sand), g.inner(-0.16, sand), over(z1, null), under(zt, sand)])
      return g
    }
    const front = wall(f.xy(s0 + 0.05, D1 - 0.06), f.xy(s1 - 0.05, D1 - 0.06))
    const sides = [wall(f.xy(s0 + 0.05, 0), f.xy(s0 + 0.05, D1 - 0.22)), wall(f.xy(s1 - 0.05, D1 - 0.22), f.xy(s1 - 0.05, 0))]
    if (detail) {
      band(sand, [f.xy(s0 + 0.05, 0), f.xy(s0 + 0.05, D1 - 0.06), f.xy(s1 - 0.05, D1 - 0.06), f.xy(s1 - 0.05, 0)], zt - 0.12, zt + 0.02, 0.07)
      // The pierced panels, as dark openings in the stone.
      for (let i = 0; i < 12; i++) { const x = front.L * (i + 0.5) / 12; front.arched(slate, x, 0.34, z1 + 0.12, z1 + 0.4, 0.06, 6) }
      for (const g of sides) for (const k of [0.3, 0.7]) g.arched(slate, g.L * k, 0.3, z1 + 0.12, z1 + 0.4, 0.06, 6)
      for (const k of [0.09, 3.5, 6.91]) { const q = front.xy(k, -0.08); turned(sand, q[0], q[1], [[0.16, zt], [0.16, zt + 0.06], [0.2, zt + 0.2], [0.05, zt + 0.38]], 6) }
    }
    for (const s of [s0 + 0.25, MS, s1 - 0.25]) {
      if (!detail) { f.box(sand, s - 0.17, s + 0.17, Z(12.0), z0, 0.6); continue }
      const q = ([[0, Z(11.4)], [0.24, Z(11.4)], [0.3, Z(12.1)], [0.75, Z(12.6)], [1.05, z0], [0, z0]] as SH[]), h = 0.17
      for (const sg of [-1, 1]) for (const [i, j, k] of ears(q)) poly(sand, [f.P(s + sg * h, q[i][1], q[i][0]), f.P(s + sg * h, q[j][1], q[j][0]), f.P(s + sg * h, q[k][1], q[k][0])], [f.t[0] * sg, f.t[1] * sg, 0])
      for (const i of [0, 1, 2, 3]) poly(sand, [f.P(s - h, q[i][1], q[i][0]), f.P(s + h, q[i][1], q[i][0]), f.P(s + h, q[i + 1][1], q[i + 1][0]), f.P(s - h, q[i + 1][1], q[i + 1][0])], [f.N[0], f.N[1], -1])
    }
  }

  // ===== Roofs ===============================================================
  const E0 = EAVE - 0.05
  const hipS = fC.slope(0, E0, -4.6, RW - 0.4, slate), eW = fW.slope(0, E0, -4.25, RW, slate), eS = fS.slope(0, E0, -3.45, RS, slate), eN = fN.slope(0, E0, -3.3, RN, slate), eNW = fNW.slope(0, E0, -3.3, RN, slate)
  const eastEnd = fE.outer(-0.3, slate)
  const hidden = (p: Plane): Plane => ({ ...p })
  // Each wing is a closed two-sided roof, steep to the street, down to the glass inside.
  hull([hidden(eW), fW.slope(-4.25, RW, -5.2, COURT - 0.4, slate), fN.slope(0, E0, -6.0, RW, slate), fS.slope(0, E0, -4.9, RW - 0.6, slate), hipS, eNW, over(E0, slate)])
  hull([hidden(eS), fS.slope(-3.45, RS, -6.6, COURT, slate), eW, hipS, eastEnd, over(E0, slate)])
  hull([hidden(eN), fN.slope(-3.3, RN, -4.75, COURT, slate), eW, eNW, eastEnd, over(E0, slate)])
  // The deck round the glass, and the brick fire wall against the warehouse next door.
  hull([fW.outer(-4.6, null), fS.outer(-4.5, null), fN.outer(-3.8, null), eastEnd, over(EAVE, slate), under(COURT, slate)])
  fE.plate(brick, [[0.3, EAVE], [fE.L - 0.3, EAVE], [fE.L - 0.3, EAVE + 0.75], [fE.L - 3.5, RS + 0.45], [3.6, RS + 0.45], [0.3, EAVE + 0.75]], -0.55, 0, brick, [0])

  // The glass vault over the court: a flat barrel along the south front's direction, its west end bowed.
  {
    const V: XY[] = [[-3.95, -7.35], [11.45, -3.35], [9.05, 11.95], [-4.0, 10.35], [-5.25, 6], [-5.6, 1], [-5.15, -4]]
    const ca = Math.cos((16.4 * Math.PI) / 180), sa = Math.sin((16.4 * Math.PI) / 180)
    const u = (p: XY) => p[0] * ca + p[1] * sa, v = (p: XY) => -p[0] * sa + p[1] * ca
    const vs = V.map(v), v0 = Math.min(...vs), v1 = Math.max(...vs), vc = 1.7
    const z = (q: number) => { const k = q < vc ? (vc - q) / (vc - v0) : (q - vc) / (v1 - vc); return COURT + 0.35 + 1.95 * (1 - k * k) }
    const clip = (q: XY[], g: (p: XY) => number) => {
      const r: XY[] = []
      q.forEach((p, i) => {
        const t = q[(i + 1) % q.length], a = g(p), b = g(t)
        if (a <= 1e-9) r.push(p)
        if ((a < -1e-9 && b > 1e-9) || (a > 1e-9 && b < -1e-9)) { const w = a / (a - b); r.push([p[0] + (t[0] - p[0]) * w, p[1] + (t[1] - p[1]) * w]) }
      })
      return r
    }
    const K = detail ? 14 : 6, cuts = Array.from({ length: K + 1 }, (_, i) => v0 + ((v1 - v0) * i) / K)
    const zl = (q: number, i: number) => z(cuts[i]) + ((z(cuts[i + 1]) - z(cuts[i])) * (q - cuts[i])) / (cuts[i + 1] - cuts[i])
    /** A frame bar on the glass between two u or v lines, cut to the glass's own outline. */
    const bar = (q: XY[], i: number, up: number, part: Part) => {
      const r = clip(clip(q, (p) => cuts[i] - v(p)), (p) => v(p) - cuts[i + 1])
      if (r.length > 2) poly(part, r.map((p): V3 => [...p, zl(v(p), i) + up]), [0, 0, 1])
    }
    const cxy = (q: XY[]): XY => [q.reduce((k, p) => k + p[0], 0) / q.length, q.reduce((k, p) => k + p[1], 0) / q.length]
    const us = V.map(u), u0 = Math.min(...us), u1 = Math.max(...us)
    for (let i = 0; i < K; i++) bar(V, i, 0, glass)
    if (detail) {
      for (let k = 1; k < 12; k++) { const x = u0 + ((u1 - u0) * k) / 12; const q = clip(clip(V, (p) => x - 0.05 - u(p)), (p) => u(p) - x - 0.05); for (let i = 0; i < K; i++) bar(q, i, 0.06, sand) }
      for (let i = 1; i < K; i++) for (const [j, q] of [[i - 1, clip(V, (p) => cuts[i] - 0.05 - v(p))], [i, clip(V, (p) => v(p) - cuts[i] - 0.05)]] as [number, XY[]][]) bar(q, j, 0.11, sand)
      // The two rows of opening lights either side of the crown.
      for (const vv of [0.35, 3.05]) for (let k = 0; k < 6; k++) {
        const x = u0 + 2.4 + k * 2.1, i = cuts.findIndex((c, j) => c <= vv && vv < cuts[j + 1])
        const ring = ([[x, vv - 0.45], [x + 0.95, vv - 0.45], [x + 0.95, vv + 0.45], [x, vv + 0.45]] as XY[]).map(([a, b]): XY => [a * ca - b * sa, a * sa + b * ca])
        prism(sand, ring, zl(vv, i) - 0.2, zl(vv, i) + 0.34, sand); poly(glass, ring.map(([a, b]): V3 => [cxy(ring)[0] + (a - cxy(ring)[0]) * 0.72, cxy(ring)[1] + (b - cxy(ring)[1]) * 0.72, zl(vv, i) + 0.4]), [0, 0, 1])
      }
    }
    // The end walls of the vault and the pale kerb round it.
    V.forEach((a, k) => {
      const b = V[(k + 1) % V.length], n: V3 = [b[1] - a[1], a[0] - b[0], 0]
      const at = [0, ...cuts.map((c) => (c - v(a)) / (v(b) - v(a))).filter((q) => q > 1e-6 && q < 1 - 1e-6).sort((p, q) => p - q), 1]
      for (let i = 0; i < at.length - 1; i++) {
        const [p, q] = [at[i], at[i + 1]].map((w): XY => [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w])
        const j = Math.max(0, Math.min(K - 1, cuts.findIndex((c, m) => m < K && c <= (v(p) + v(q)) / 2 && (v(p) + v(q)) / 2 <= cuts[m + 1])))
        poly(glass, [[...p, COURT - 0.1], [...q, COURT - 0.1], [...q, zl(v(q), j)], [...p, zl(v(p), j)]] as V3[], n)
      }
    })
    band(sand, [...V, V[0]], COURT - 0.05, COURT + 0.3, 0.28)
  }

  // ===== Gables ==============================================================
  /** Half outlines, [out from the axis, rectified height], from the photos: scrolled tiers with a cornice at each step. */
  const wide: SH[] = [[3.55, 0], [3.55, 24.0], [3.5, 24.5], [3.2, 24.55], [3.0, 25.0], [2.5, 25.35], [2.42, 26.0], [2.42, 26.6], [2.1, 26.65], [1.9, 27.1], [1.42, 27.5], [1.36, 28.1], [1.36, 28.7], [1.12, 28.75], [1.02, 29.25], [0.62, 29.85], [0.18, 30.15], [0.12, 30.35]]
  const slim: SH[] = [[2.28, 0], [2.28, 23.85], [2.24, 24.35], [1.98, 24.4], [1.8, 24.85], [1.32, 25.25], [1.26, 25.9], [1.26, 26.45], [1.03, 26.5], [0.95, 27.0], [0.58, 27.6], [0.18, 27.95], [0.12, 28.15]]
  const tall: SH[] = [[2.2, 0], [2.2, 23.95], [2.16, 24.45], [1.95, 24.5], [1.8, 24.95], [1.46, 25.3], [1.42, 25.95], [1.42, 26.45], [1.22, 26.5], [1.1, 27.0], [0.98, 27.35], [0.95, 27.65], [0.95, 28.1], [0.8, 28.15], [0.72, 28.7], [0.45, 29.25], [0.16, 29.55], [0.1, 29.75]]
  type Tier = { z: number; u: number }
  function gable(f: Face, s: number, d: number, half: SH[], tiers: Tier[], apex: number, backTo: number, big: boolean) {
    const T = 0.5, q = half.filter((_, i) => detail || i < 2 || i > half.length - 2 || half[i + 1][1] - half[i][1] > 0.08 && half[i][1] - half[i - 1][1] > 0.08 && half[i][0] - half[i + 1][0] > 0.001 || half[i - 1][0] - half[i][0] > 0.3).map(([u, h]): SH => [u, h === 0 ? EAVE : Z(h)])
    const outline: SH[] = [...q.map(([u, h]): SH => [s + u, h]), ...[...q].reverse().map(([u, h]): SH => [s - u, h])]
    f.plate(sand, outline, d - T, d, brick, [outline.length - 1])
    // The brick field, stepped into the stone frame, tier by tier.
    const field = (pts: SH[]) => f.flat(brick, [...pts.map(([u, h]): SH => [s + u, Z(h)]), ...[...pts].reverse().filter(([u]) => u > 0).map(([u, h]): SH => [s - u, Z(h)])], d + 0.06)
    const b = half[0][0]
    field([[b - 0.3, 21.4], [b - 0.34, 21.8], [b - 0.55, 22.25], [b - 0.88, 22.65], [b - 0.98, 23.1]])
    const ws = big ? [-1.65, -0.55, 0.55, 1.65] : [-0.52, 0.52]
    for (const x of ws) {
      f.arched(win, s + x, 0.58, Z(21.95), Z(23.15), d + 0.12, 4, 0.2)
      if (detail) f.box(sand, s + x - 0.36, s + x + 0.36, Z(21.8), Z(21.95), d + 0.16, d)
    }
    if (big) {
      for (const sg of [-1, 1]) f.flat(brick, ([[0.9, 24.25], [1.95, 24.25], [1.5, 24.75], [0.9, 25.45]] as SH[]).map(([u, h]): SH => [s + sg * u, Z(h)]), d + 0.06)
      field([[0.62, 26.75], [0.35, 27.0], [0.0, 27.3]])
      // The arms of the free port company: one bold shield with its supporters.
      f.plate(sand, ([[0, 23.75], [0.55, 24.1], [0.88, 24.6], [0.8, 25.5], [0.62, 26.1], [0.35, 26.55], [0, 26.75], [-0.35, 26.55], [-0.62, 26.1], [-0.8, 25.5], [-0.88, 24.6], [-0.55, 24.1]] as SH[]).map(([u, h]): SH => [s + u, Z(h)]), d, d + 0.2)
      if (detail) {
        f.plate(sand, ([[0, 24.5], [0.36, 24.8], [0.36, 25.5], [-0.36, 25.5], [-0.36, 24.8]] as SH[]).map(([u, h]): SH => [s + u, Z(h)]), d + 0.2, d + 0.32)
      }
    } else field([[1.0, 24.1], [0.95, 24.35], [0.6, 24.7], [0.36, 25.0], [0.2, 25.4], [0, 25.55]])
    // The cornices that end each tier, the pilasters under them.
    for (const { z, u } of tiers) {
      const e = u + (detail ? 0.12 : 0)
      f.plate(sand, [[s - e, Z(z)], [s + e, Z(z)], [s + e, Z(z + 0.16)], [s - e, Z(z + 0.16)]], detail ? d - T - 0.08 : d, d + 0.16, sand)
    }
    if (detail) {
      const pil = big ? [2.2, 1.1, 0] : [1.05, 0]
      for (const x of pil) for (const sg of x ? [-1, 1] : [1]) f.box(sand, s + sg * x - 0.09, s + sg * x + 0.09, Z(21.35), Z(tiers[0].z), d + 0.13, d)
      for (const sg of [-1, 1]) f.box(sand, s + sg * (b - 0.14) - 0.12, s + sg * (b - 0.14) + 0.12, EAVE, Z(tiers[0].z), d + 0.1, d)
      // The pierced lights and rosettes, dark in the stone.
      const slot = (u: number, h: number) => { for (const sg of [-1, 1]) f.arched(slate, s + sg * u, 0.3, Z(h), Z(h + 0.3), d + 0.06, 4) }
      const rose = (u: number, h: number, r: number) => { for (const sg of [-1, 1]) f.flat(slate, Array.from({ length: 6 }, (_, i): SH => [s + sg * u + r * Math.cos((i * Math.PI) / 3), Z(h) + r * Math.sin((i * Math.PI) / 3)]), d + 0.06) }
      /** The pointed pair of openings under the finial. */
      const drop = (h: number) => { for (const sg of [-1, 1]) f.flat(slate, ([[0.12, 0], [0.42, 0.08], [0.36, 0.4], [0.12, 0.72]] as SH[]).map(([u, k]): SH => [s + sg * u, Z(h) + k]), d + 0.06) }
      slot(b - 0.62, 23.2)
      if (big) { slot(1.72, 25.4); slot(0.68, 27.45); rose(0.55, 28.6, 0.2); drop(29.15) }
      else { slot(0.74, 25.25); rose(0.5, 26.4, 0.18); drop(half === tall ? 28.35 : 26.95) }
      // The stone balls on the steps and the scrolls.
      half.forEach(([u, h], i) => { if (h && i + 1 < half.length && (half[i + 1][1] - h < 0.08 || i === half.length - 2)) for (const sg of [-1, 1]) ball(sand, f.P(s + sg * (u - 0.08), Z(h) + 0.14, d - T / 2), 0.17) })
      ball(sand, f.P(s, Z(half[half.length - 1][1]) + 0.14, d - T / 2), 0.2)
    }
    // The roof behind it, run back into the main slope.
    const hw = b - 0.15
    hull([f.outer(d - T + 0.12, null), f.inner(backTo, slate), f.side(s - hw, E0, s, apex, slate), f.side(s + hw, E0, s, apex, slate), over(E0, slate)])
  }
  gable(fW, MW, 0.03, slim, [{ z: 23.8, u: 2.28 }, { z: 25.85, u: 1.26 }], 23.6, -3.6, false)
  gable(fS, MS, 0.03, wide, [{ z: 23.9, u: 3.55 }, { z: 25.95, u: 2.42 }, { z: 28.05, u: 1.36 }], 25.1, -3.4, true)
  gable(fN, MN, 0.48, tall, [{ z: 23.9, u: 2.2 }, { z: 25.9, u: 1.42 }, { z: 27.6, u: 0.95 }], 24.6, -3.2, false)
  gable(fC, MC, 0.53, slim, [{ z: 23.8, u: 2.28 }, { z: 25.85, u: 1.26 }], 23.6, -2.0, false)

  // ===== Turrets =============================================================
  type Turret = { x: number; y: number; r: number; dome: number; toward: number; corbel: 'niche' | 'arch' }
  function turret({ x, y, r, dome, toward, corbel }: Turret) {
    const ph = toward + Math.PI / 8
    // A ring of moulding, closed above and below. In the low model it leans back to the narrower drum above it.
    const ring = (part: Part, z0: number, z1: number, out: number, k = 1) => turned(part, x, y, !detail ? [[r + out, z0], [r * 0.95, EAVE + 0.1]] : out > 0.1 ? [[r * k + out * 0.6, z0], [r * k + out, z0 + (z1 - z0) * 0.4], [r * k + out, z1]] : [[r * k + out, z0], [r * k + out, z1]], 8, ph, detail ? 'bt' : 'b')
    // The stone corbel that carries it over the street.
    turned(sand, x, y, corbel === 'niche'
      ? (detail ? [[0.25, Z(6.75)], [0.45, Z(7.1)], [0.62, Z(7.7)], [r * 0.86, Z(8.45)], [r + 0.1, Z(8.75)], [r + 0.1, CORBEL]] : [[0.35, Z(6.8)], [r + 0.1, Z(8.75)], [r + 0.1, CORBEL]])
      : [[r * 0.6, Z(8.35)], [r + 0.1, Z(8.75)], [r + 0.1, CORBEL]], 8, ph)
    turned(brick, x, y, [[r, CORBEL], [r, EAVE + 0.02]], 8, ph, '')
    turned(brick, x, y, [[r * 0.95, EAVE], [r * 0.95, Z(23.0)]], 8, ph, '')
    turned(sand, x, y, detail ? [[r * 0.96, Z(23.0)], [r * 0.96, Z(23.6)], [r * 0.96 + 0.16, Z(23.85)], [r * 0.96 + 0.16, Z(23.95)]] : [[r * 0.96, Z(23.0)], [r * 0.96 + 0.14, Z(23.95)]], 8, ph, '')
    ring(sand, EAVE - 0.4, EAVE - 0.06, 0.24)
    if (detail) { ring(sand, F3 - 0.2, F3, 0.14); ring(sand, F1 - 0.18, F1, 0.14); ring(sand, F3 + 0.05, Z(18.4), 0.06); ring(sand, Z(19.35), Z(19.8), 0.06) }
    if (detail) ring(sand, Z(21.75), Z(21.9), 0.1, 0.95)
    // The bell dome, the open lantern (drawn solid with dark openings), its cap and the needle.
    const zd = Z(23.95), n = detail ? 16 : 8, dp = detail ? Math.PI / 16 : ph
    const bell: SH[] = detail
      ? [[dome + 0.1, zd], [dome + 0.1, zd + 0.08], [dome, zd + 0.2], [dome * 0.99, zd + 0.65], [dome * 0.9, zd + 1.1], [dome * 0.72, zd + 1.5], [dome * 0.52, zd + 1.85], [dome * 0.38, zd + 2.2], [0.46, zd + 2.5]]
      : [[dome + 0.08, zd], [dome * 0.98, zd + 0.75], [dome * 0.42, zd + 2.0], [0.46, zd + 2.5]]
    turned(copper, x, y, bell, n, dp, detail ? 'b' : 'bt')
    const zl = zd + 2.5
    turned(copper, x, y, detail
      ? [[0.58, zl - 0.02], [0.58, zl + 0.12], [0.44, zl + 0.16], [0.44, zl + 1.0], [0.62, zl + 1.12], [0.62, zl + 1.24], [0.54, zl + 1.32], [0.52, zl + 1.7], [0.36, zl + 2.05], [0.14, zl + 2.3], [0.08, zl + 2.7], [0.16, zl + 2.8], [0.06, zl + 2.95], [0.06, zl + 4.6], [0.13, zl + 4.7], [0.04, zl + 4.8], [0.015, Z(32.7)]]
      : [[0.46, zl - 0.02], [0.44, zl + 1.0], [0.6, zl + 1.25], [0.07, zl + 2.4], [0.015, Z(32.7)]], detail ? 8 : 4, ph, detail ? 'b' : '')
    for (let k = 0; k < 8; k++) {
      const a = toward + (k * Math.PI) / 4, c: XY = [Math.cos(a), Math.sin(a)]
      const side = (rr: number) => { const ap = rr * Math.cos(Math.PI / 8), h = rr * Math.sin(Math.PI / 8); return face([x + ap * c[0] + h * c[1], y + ap * c[1] - h * c[0]], [x + ap * c[0] - h * c[1], y + ap * c[1] + h * c[0]]) }
      const fl = side(0.44)
      if (detail) fl.plate(slate, [[fl.L / 2 - 0.1, zl + 0.3], [fl.L / 2 + 0.1, zl + 0.3], ...fl.arc(fl.L / 2, 0.2, zl + 0.75, 4)], 0, 0.05)
      // Only the faces that look out over the street have windows.
      const f = side(r), g = side(r * 0.95), m = f.L / 2
      if (depthIn(f.xy(m, 0.25)) > -0.12 || depthIn(f.xy(m, 0.02)) > 0.1) continue
      const w = Math.min(0.62, f.L - 0.42)
      for (const [z0, z1] of [F1W, F2W]) {
        f.quad(win, m - w / 2, m + w / 2, z0, z1, 0.06)
        f.quad(sand, 0.02, f.L - 0.02, z1, z1 + 0.42, 0.06)
        if (detail) {
          f.box(sand, m - w / 2, m + w / 2, z0 + (z1 - z0) * 0.6, z0 + (z1 - z0) * 0.6 + 0.12, 0.12)
          f.box(sand, m - 0.2, m + 0.2, z1 + 0.06, z1 + 0.34, 0.15)
          for (const [p, q] of [[0.02, m - w / 2], [m + w / 2, f.L - 0.02]]) f.quad(sand, p, q, z0 + (z1 - z0) * 0.6 - 0.02, z0 + (z1 - z0) * 0.6 + 0.14, 0.06)
          if (z0 > Z(11)) f.box(sand, m - w / 2 - 0.1, m + w / 2 + 0.1, z0 - 0.13, z0, 0.16)
        }
      }
      if (detail) f.plate(win, [[m - w / 2, F3 + 0.12], [m + w / 2, F3 + 0.12], ...f.arc(m, w, TOP3 - 0.24, 6, 0.24)], 0, 0.12)
      else f.arched(win, m, w, F3 + 0.12, TOP3 - 0.24, 0.12, 2, 0.24)
      g.arched(win, m * 0.95, w * 0.98, Z(21.95), Z(23.05) + (detail ? 0 : 0.2), detail ? 0.08 : 0.05, detail ? 4 : 1, detail ? 0.2 : 0)
    }
  }
  const south = Math.atan2(fS.o[1], fS.o[0]), north = Math.atan2(fN.o[1], fN.o[0]), cham = Math.atan2(fC.o[1], fC.o[0])
  turret({ x: -10.35, y: 12.75, r: 1.42, dome: 1.52, toward: Math.PI, corbel: 'niche' })
  turret({ x: -10.3, y: -10.95, r: 1.34, dome: 1.44, toward: cham, corbel: 'niche' })
  turret({ x: -4.5, y: -14.9, r: 1.34, dome: 1.46, toward: cham, corbel: 'niche' })
  // The wall head beside the south-east turret, outside the fire wall.
  poly(brick, [[...D, EAVE], [...fE.xy(1.4), EAVE], [...fE.xy(1.4, -0.9), EAVE], [...fS.xy(fS.L - 0.9), EAVE]] as V3[], [0, 0, 1])
  turret({ x: 11.4, y: -10.4, r: 1.4, dome: 1.5, toward: south, corbel: 'arch' })
  turret({ x: 6.5, y: 16.25, r: 1.62, dome: 1.74, toward: north, corbel: 'arch' })
  // Under the niche corbels: a stone niche in the wall.
  for (const [f, s] of [[fW, 0.25], [fW, fW.L - 0.62], [fS, 0.75]] as [Face, number][]) {
    f.box(sand, s - 0.42 < 0 ? 0.02 : s - 0.42, s + 0.42, Z(5.3), Z(7.3), 0.1)
    const m = Math.max(s, 0.24)
    f.plate(slate, [[m - 0.2, Z(5.55)], [m + 0.2, Z(5.55)], ...f.arc(m, 0.4, Z(6.6), 4)], 0.1, 0.16)
  }
  // Under the north-east turret an arch of the arcade, under the south-east one the side entrance.
  {
    const s = 2.35, spring = Z(8.2) - 1.0
    archedBlock(fN, s, 2.95, 2.0, SILL - 0.17, spring, CORBEL - 0.05, 0.4)
    fN.arched(win, s, 2.0, SILL, spring, 0.06, NA)
    if (detail) { for (const k of [-1, 1]) fN.box(slate, s + k * 0.4 - 0.03, s + k * 0.4 + 0.03, SILL, spring + 0.86, 0.1); fN.box(slate, s - 1, s + 1, spring - 0.03, spring + 0.04, 0.12) }
  }
  {
    const f = fS, s = 17.17, spring = Z(7.35)
    archedBlock(f, s, 2.5, 1.7, BASE, spring, CORBEL - 0.05, 0.4)
    f.arched(win, s, 1.7, Z(5.45), spring, 0.06, NA)
    f.box(sand, s - 0.85, s + 0.85, Z(5.15), Z(5.45), 0.34)
    f.plate(sand, [[s - 0.62, Z(5.45)], [s + 0.62, Z(5.45)], ...f.arc(s, 1.24, Z(5.5), NA, 0.62)], 0, 0.3)
    f.box(sand, s - 0.85, s - 0.62, 0, Z(5.15), 0.24); f.box(sand, s + 0.62, s + 0.85, 0, Z(5.15), 0.24)
    // The door leaves in red-brown wood, with a glazed light in each.
    f.quad(brick, s - 0.62, s + 0.62, 0.3, Z(5.15), 0.1)
    if (detail) for (const k of [-1, 1]) f.quad(win, s + k * 0.3 - 0.17, s + k * 0.3 + 0.17, 1.2, Z(4.9), 0.16)
    // Its steps run on down to the ground the map draws here.
    const rise = 0.19, n = Math.ceil((0.3 - BASE - 0.05) / rise)
    for (let i = 0; i < n; i++) hull([f.from(s - 0.95, sand), f.upTo(s + 0.95, sand), f.inner(0.05, null), f.outer(0.75 + 0.25 * i, sand), over(BASE, null), under(0.3 - rise * i, sand)])
  }

  // ===== Dormers =============================================================
  function dormer(f: Face, s: number, w: number, front: number, z0: number, zt: number) {
    const cap = zt + 0.24
    hull([f.from(s - w / 2, copper), f.upTo(s + w / 2, copper), f.outer(front, copper), f.inner(front - 2.2, null), over(z0, copper), under(zt, copper)])
    // The hooded roof runs back into the slope.
    hull([f.side(s - w / 2 - 0.14, zt - 0.05, s, cap, copper), f.side(s + w / 2 + 0.14, zt - 0.05, s, cap, copper), f.outer(front + 0.16, copper), f.inner(front - 2.6, null), over(zt - 0.05, copper)])
    f.arched(win, s, w * 0.62, z0 + 0.32, zt - 0.4, front + 0.06, detail ? 6 : 3, 0.2)
    if (detail) f.box(copper, s - w / 2 - 0.08, s + w / 2 + 0.08, z0 + 0.12, z0 + 0.26, front + 0.12, front - 0.1)
    // The little bell with its needle.
    const c = f.xy(s, front - w * 0.4), a = Math.atan2(f.o[1], f.o[0]) + Math.PI / 4, k = w * 0.62
    const prof: SH[] = detail ? [[k * 1.05, zt + 0.02], [k * 0.98, zt + 0.28], [k * 0.7, zt + 0.6], [k * 0.3, zt + 0.88], [0.07, zt + 1.05], [0.05, zt + 1.35], [0.11, zt + 1.45], [0.03, zt + 1.55], [0.015, zt + 2.0]] : [[k * 1.02, zt + 0.02], [k * 0.7, zt + 0.6], [0.015, zt + 1.9]]
    turned(copper, c[0], c[1], prof, detail ? 8 : 4, detail ? a + Math.PI / 8 : a)
  }
  for (const s of [4.8, 8.7, 17.6, 21.4]) dormer(fW, s - w0, 1.3, -0.12, EAVE + 0.12, Z(23.2))
  for (const s of [4.05, 13.85]) dormer(fS, s, 1.08, -0.35, EAVE + 0.55, Z(23.15))
  for (const s of [5.75, 8.92, 12.1]) dormer(fN, s, 1.08, -0.35, EAVE + 0.55, Z(23.15))
  if (detail) {
    // The small triangular vents of the west roof.
    for (const s of [3.45, 6.75, 10.4, 15.8, 19.5, 22.7]) {
      const x = s - w0, d = -1.75, z0 = EAVE + 3.05
      hull([fW.side(x - 0.42, z0, x, z0 + 0.85, sand), fW.side(x + 0.42, z0, x, z0 + 0.85, sand), fW.outer(d, sand), fW.inner(d - 1.3, null), over(z0, sand)])
      fW.flat(slate, [[x - 0.2, z0 + 0.12], [x + 0.2, z0 + 0.12], [x, z0 + 0.55]], d + 0.06)
    }
    // The flat-topped rooflights of the south wing's inner slope.
    for (const [x, y] of [[-3.2, -10.2], [-1.7, -9.65], [0, -9.15], [1.85, -8.6], [4.5, -7.8], [7.45, -6.9], [8.4, -6.65]] as XY[]) {
      const g = face([x + 0.27, y], [x - 0.27, y])
      hull([g.from(0, sand), g.upTo(g.L, sand), g.outer(0.95, sand), g.inner(-0.5, sand), over(COURT + 0.3, null), under(RS - 0.75, sand)])
      g.quad(win, 0.07, g.L - 0.07, RS - 1.5, RS - 0.9, 1.01)
    }
  }
  // The needles at the ends of the west ridge.
  if (detail) for (const [x, y] of [[-6.38, 8.35], [-6.38, -7.4]] as XY[]) turned(copper, x, y, [[0.16, RW - 0.5], [0.12, RW + 0.1], [0.06, RW + 0.45], [0.15, RW + 0.6], [0.02, RW + 1.25]], 6)

  // ===== The clock tower =====================================================
  {
    // Square to the cut corner; a slate stump carries the copper stages.
    const cx = -6.85, cy = -11.95, t = fC.t, o = fC.o
    const sq = (z: number, side: number, front = side, back = side): V3[] => ([[-side, front], [side, front], [side, -back], [-side, -back]] as XY[]).map(([a, b]): V3 => [cx + t[0] * a + o[0] * b, cy + t[1] * a + o[1] * b, z])
    const stump = [sq(EAVE, 2.75, 1.75, 2.6), sq(Z(23.6), 2.28, 1.72, 2.2), sq(Z(28.9), 1.66, 1.62, 1.66)]
    slate.loft(stump); slate.cap(stump[0], false); slate.cap(stump[2], true)
    const stages: [number, number][] = [[27.15, 1.8], [27.4, 1.8], [27.6, 1.64], [27.85, 1.55], [29.65, 1.5], [29.75, 1.62], [29.95, 1.62], [30.05, 1.43], [32.1, 1.4], [32.4, 1.7], [32.62, 1.7]]
    const rings = (detail ? stages : [stages[0], stages[1], stages[3], stages[8], stages[9], stages[10]]).map(([z, k]) => sq(z, k))
    copper.loft(rings); copper.cap(rings[0], false); copper.cap(rings[rings.length - 1], true)
    const corner = sq(0, 1).map(([x, y]): XY => [x, y])
    for (let k = 0; k < 4; k++) {
      const at = (h: number): Face => { const p = corner.map(([x, y]): XY => [cx + (x - cx) * h, cy + (y - cy) * h]); return face(p[k], p[(k + 1) % 4]) }
      const f = at(1.52), g = at(1.42), m = f.L / 2, c = g.L / 2, zc = 31.3, sg = detail ? 20 : 8
      f.arched(win, m, 0.78, 28.45, 28.95, 0.12, detail ? 8 : 3)
      if (detail) {
        for (const q of [-1, 1]) f.arched(win, m + q * 0.72, 0.34, 28.45, 28.7, 0.12, 5)
        // The balcony in front of the lunette and the piers at its sides.
        f.box(copper, m - 1.12, m + 1.12, 27.8, 28.35, 0.34, -0.1)
        for (let q = 0; q < 6; q++) f.arched(slate, m - 0.85 + q * 0.34, 0.2, 27.92, 28.12, 0.4, 4)
        for (const q of [-1, 1]) { f.box(copper, m + q * 1.3 - 0.2, m + q * 1.3 + 0.2, 27.6, 29.62, 0.16); g.box(copper, c + q * 1.18 - 0.2, c + q * 1.18 + 0.2, 30.05, 32.2, 0.14) }
        const rim = (r: number): SH[] => Array.from({ length: sg }, (_, i) => [c + r * Math.cos((2 * Math.PI * i) / sg), zc + r * Math.sin((2 * Math.PI * i) / sg)])
        const [ro, ri] = [rim(0.8), rim(0.68)]
        for (let i = 0; i < sg; i++) {
          const j = (i + 1) % sg, n = [Math.cos((2 * Math.PI * (i + 0.5)) / sg), Math.sin((2 * Math.PI * (i + 0.5)) / sg)]
          poly(copper, [g.P(...ro[i], 0.18), g.P(...ro[j], 0.18), g.P(...ri[j], 0.18), g.P(...ri[i], 0.18)], g.N)
          poly(copper, [g.P(...ro[i], 0), g.P(...ro[j], 0), g.P(...ro[j], 0.18), g.P(...ro[i], 0.18)], [g.t[0] * n[0], g.t[1] * n[0], n[1]])
          poly(copper, [g.P(...ri[i], 0), g.P(...ri[j], 0), g.P(...ri[j], 0.18), g.P(...ri[i], 0.18)], [-g.t[0] * n[0], -g.t[1] * n[0], -n[1]])
        }
      }
      // The black dial with its gilt marks and hands.
      g.flat(slate, Array.from({ length: sg }, (_, i): SH => [c + 0.68 * Math.cos((2 * Math.PI * i) / sg), zc + 0.68 * Math.sin((2 * Math.PI * i) / sg)]), 0.08)
      const hand = (ang: number, r0: number, r1: number, w: number, d: number) => { const e: SH = [Math.sin(ang), Math.cos(ang)]; g.flat(sand, ([[r0, -w], [r1, -w], [r1, w], [r0, w]] as SH[]).map(([r, q]): SH => [c + e[0] * r + e[1] * q, zc + e[1] * r - e[0] * q]), d) }
      hand(2.35, -0.1, 0.52, 0.035, 0.2); hand(0.95, -0.08, 0.36, 0.05, 0.14)
      if (detail) for (let i = 0; i < 12; i++) hand((i * Math.PI) / 6, 0.47, 0.62, 0.028, 0.14)
    }
    // The bell roof, the open lantern (solid, with dark openings), the cap and the spire.
    const ph = cham + Math.PI / 8, k8 = 1 / Math.cos(Math.PI / 8)
    const hood: SH[] = detail
      ? [[1.42, 32.6], [1.38, 33.0], [1.3, 33.4], [1.08, 33.85], [0.84, 34.3], [0.68, 34.75], [0.62, 35.0], [0.76, 35.08], [0.76, 35.22], [0.6, 35.28], [0.6, 36.75], [0.8, 36.95], [0.8, 37.12], [0.68, 37.25], [0.64, 37.6], [0.46, 38.0], [0.18, 38.35], [0.12, 38.8], [0.2, 38.92], [0.08, 39.1], [0.07, 41.2], [0.15, 41.32], [0.05, 41.45], [0.015, 43.3]]
      : [[1.42, 32.6], [1.25, 33.45], [0.72, 34.6], [0.62, 35.1], [0.6, 36.75], [0.8, 37.05], [0.62, 37.65], [0.14, 38.4], [0.015, 43.3]]
    turned(copper, cx, cy, hood.map(([r, z]): SH => [r * (r > 0.3 ? k8 : 1), z]), 8, ph, '')
    for (let i = 0; i < 8; i++) {
      const a = cham + (i * Math.PI) / 4, c: XY = [Math.cos(a), Math.sin(a)], h = 0.6 * Math.tan(Math.PI / 8)
      const f = face([cx + 0.6 * c[0] + h * c[1], cy + 0.6 * c[1] - h * c[0]], [cx + 0.6 * c[0] - h * c[1], cy + 0.6 * c[1] + h * c[0]])
      if (detail || i % 2 === 0) f.arched(slate, f.L / 2, 0.3, 35.7, 36.4, 0.05, 4)
    }
    for (const [x, y] of corner) turned(copper, cx + (x - cx) * 1.36, cy + (y - cy) * 1.36, detail
      ? [[0.4, 32.58], [0.38, 32.85], [0.26, 33.2], [0.1, 33.55], [0.05, 33.8], [0.12, 33.9], [0.04, 34.0], [0.015, 35.9]] : [[0.4, 32.58], [0.24, 33.2], [0.015, 35.9]], detail ? 8 : 4, detail ? 0 : ph + Math.PI / 8, 'b')
  }

  // Stand everything on the street: the frame's y = 0 is the lowest ground the map draws.
  for (const part of [brick, sand, slate, copper, win, glass]) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return { brick, sand, slate, copper, win, glass }
}

// ===== Materials ============================================================
/** Floodlit walls and copper; faces that look up stay dark, and the light thins out towards the spire. */
const lit = (share: number) => (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : share * Math.min(1, Math.max(0, (LIFT + 46 - p[2]) / 14)))
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('speicherstadtrathaus-brick', 0xad7565), floodlight: lit(0.85) } as MaterialSpec },
      { part: m.sand, material: { ...finish('speicherstadtrathaus-sandstone', 0xd0c4ad), floodlight: lit(1) } as MaterialSpec },
      { part: m.slate, material: { ...finish('speicherstadtrathaus-slate', 0x595a60) } },
      { part: m.copper, material: { ...finish('speicherstadtrathaus-verdigris', 0x93c4ac, 0.6), floodlight: lit(0.6) } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.glass, material: { ...finish('glass', 0x6f8a94, 0.24) } },
    ]
    const name = detail ? 'hamburg-speicherstadtrathaus.detail' : 'hamburg-speicherstadtrathaus'
    const glb = writeGlb('hamburg-speicherstadtrathaus', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`, parts.map((p) => p.part.triangles).join(' '))
  }
}
