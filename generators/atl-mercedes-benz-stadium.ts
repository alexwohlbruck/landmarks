/**
 * Mercedes-Benz Stadium, Atlanta (opened 2017, HOK with tvsdesign, Goode Van
 * Slyke, Stanley Beaman & Sears): original procedural geometry, CC0-1.0.
 * bun generators/atl-mercedes-benz-stadium.ts writes the low model and the
 * detail model (from zoom 16). Both share one shell and one set of tables.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Origin = centroid of
 * OSM way/536744534 (-84.400848, 33.755415). y = 0 is the street level round
 * the building: the lidar's lowest ground (303.56 m) + 6.3 m.
 *
 * Recognisable by: eight inverted metal triangles standing on their tips with
 * glass triangles between them; on the east side the triangle is the clear
 * "window to the city"; a glazed colonnade under them; eight sloping roof
 * planes, each stepping past its neighbour in a pinwheel; and the eight white
 * ETFE petals on a drum. The roof is drawn CLOSED, as in the 2018 lidar, the
 * 2017 aerial and most photos; the orthophoto shows it open.
 *
 * Measured
 * - USGS 3DEP lidar GA_Statewide_B2_2018 (flown 2018, roof closed), 0.5 m
 *   grid: the eight roof planes (fitted), eave corners, step lines, the
 *   plateau at 80 m, the petals' outline (seams at r 57-66 m, lobes at
 *   61-76 m) and heights (94.6 m in the middle, 94 m at the seams, 85.3 m at
 *   the lobes' edge), the cushions' ridges (eleven a petal, parallel to its
 *   axis, about 0.35-0.55 m), the rails on the plateau, the small truss over
 *   the centre, the plaza level on the east (about 7 m). Halves averaged:
 *   they agree within about 1 m under a turn of 180 degrees.
 * - OSM way/536744534 (building=stadium): in plan its corners are the tips of
 *   the inverted triangles. No building:part inside it.
 * - Cameras fitted to the lidar's roof corners for three photos: "Mercedes
 *   Benz Stadium time lapse capture 2017-08-13.jpg" (Atlanta Falcons, CC BY
 *   3.0, aerial from the south-east), "Mercedes-Benz Stadium, July 2018.jpg"
 *   (Thomson200, CC0, 2018-07-15, from the north-east) and "Mercedes-Benz
 *   Stadium, December 2024.jpg" (BullDawg2021, CC BY 4.0, 2024-12-18, from
 *   the north-west). They give the tips' height, 18.6 m, for six of the eight
 *   (sides 0-3, 6 and 7). The tips of sides 4 and 5 (south-west and west) are
 *   DERIVED from OSM's corners and the lidar, not measured. From the same
 *   fits: the window's ribs and rails, the panel bays, the glass posts and
 *   columns (measured under one side, the spacing used on all), the star's
 *   size and place, the name's place and size, two of the lightning masts.
 * - USGS NAIP orthophoto (public domain; the service gives no date for this
 *   tile), 0.29 m/px, roof open: roof colours, seams, the dashed dark ring at
 *   about 44 m, the roof lettering.
 *
 * Signs, each only where it is seen
 * - The star, south-east side: the 2017-08-13 aerial; "View of Mercedes-Benz
 *   Stadium from Centennial Olympic Park Drive.jpg" and "Mercedes-Benz
 *   Stadium, Atlanta, Georgia, United States.jpg" (Gatorfan252525, CC BY-SA
 *   4.0, 2021-07-26). Ring 19.4 m across.
 * - The star, north-west side: the photo of 2024-12-18; "Mercedes-Benz
 *   Stadium (24574216017).jpg" (elisfkc, CC BY-SA 2.0, 2018-01-01).
 * - "Mercedes-Benz / STADIUM", north-east side: the photo of 2018-07-15;
 *   "Mercedes-Benz Stadium exterior 2026.jpg" (BullDawg2021, CC BY 4.0,
 *   2026-12-05, after the World Cup, at night). "Mercedes-Benz Stadium exterior
 *   December 2026.jpg" (same author and day) shows it partly behind a tower.
 * - "Mercedes-Benz" flat on the roof, along the plateau's south-east and
 *   north-west edges: the orthophoto (undated).
 * - The south-west side has a sign too, but the orthophoto shows only relief
 *   that cannot be read, so it is left out. None was seen on the others.
 * The letters are drawn stroke by stroke after the photos; no font is used.
 * The low model has the two stars and no lettering.
 *
 * Estimated or simplified: the metal's level joints are drawn every 2.2 m
 * (about half that in the photos); fine ribs in the window (1.6 m) and in the
 * glass (2.2 m); the colonnade's glazing bars; the slots in the base wall and
 * their spacing (photos show tall windows and dark openings there); the doors'
 * canopy on the east plaza; joints and louvres on the step walls; the membrane
 * seams; the drum's joints and doors; the base wall's top on the north, west
 * and south (13.4 m). Cushions 0.6 m high, a little bolder than the lidar.
 *
 * Interior: not modelled. The roof is closed and the glass is drawn opaque,
 * so neither the bowl, the seats nor the halo board can be seen; no lettering
 * in the seats was looked for on that account.
 * Left out: the falcon sculpture, pedestrian bridges, plazas and stairs, light
 * towers, billboards, gate names, temporary adverts, the other masts.
 *
 * Elevation 0. Night: the glass is `window*`; the name on the north-east side
 * is lit white in reality (2026-12-05) but not here.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'

type XY = [number, number]
type Tri = [V3, V3, V3]

// ---------------------------------------------------------------- helpers
const ANCHOR = { lng: -84.400848, lat: 33.755415 }
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => add(a, sub(b, a), t)
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
/** A convex face (a fan from its first corner), turned to look towards `want`. */
function face(p: Part, pts: V3[], want: V3) {
  for (let i = 1; i < pts.length - 1; i++) {
    const n = cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))
    if (Math.hypot(...n) < 1e-6) continue
    if (dot(n, want) >= 0) p.tri(pts[0], pts[i], pts[i + 1])
    else p.tri(pts[0], pts[i + 1], pts[i])
  }
}
/** A closed convex prism: the polygon `base` (facing -axis) pushed along `axis`. */
function prism(p: Part, base: V3[], axis: V3, bottom = true) {
  const top = base.map((q) => add(q, axis)), c = base.reduce((s, q) => add(s, q, 1 / base.length), [0, 0, 0] as V3)
  face(p, top, axis)
  if (bottom) face(p, base, [-axis[0], -axis[1], -axis[2]])
  base.forEach((q, i) => {
    const r = base[(i + 1) % base.length], m = mix(q, r, 0.5)
    face(p, [q, r, top[(i + 1) % base.length], top[i]], sub(m, c))
  })
}
/** A bar from a to b on a surface with normal n: `w` wide, from h0 to h1 off the surface. */
function bar(p: Part, a: V3, b: V3, n: V3, w: number, h0: number, h1: number, bottom = true) {
  const s = unit(cross(sub(b, a), n)), q = (c: V3, k: number): V3 => add(add(c, s, (k * w) / 2), n, h0)
  if (Math.hypot(...sub(b, a)) < 0.05) return
  prism(p, [q(a, -1), q(b, -1), q(b, 1), q(a, 1)], [n[0] * (h1 - h0), n[1] * (h1 - h0), n[2] * (h1 - h0)], bottom)
}
/** A thin joint or glazing line: a bar without its underside and ends. */
function strip(p: Part, a: V3, b: V3, n: V3, w: number, h: number) {
  if (Math.hypot(...sub(b, a)) < 0.3) return
  const s = unit(cross(sub(b, a), n)), q = (c: V3, k: number, z: number): V3 => add(add(c, s, (k * w) / 2), n, z)
  face(p, [q(a, -1, h), q(b, -1, h), q(b, 1, h), q(a, 1, h)], n)
  for (const k of [-1, 1]) face(p, [q(a, k, -0.05), q(b, k, -0.05), q(b, k, h), q(a, k, h)], [s[0] * k, s[1] * k, s[2] * k])
}
/** Where the plane dir·x = c cuts a triangle. */
function cut(t: Tri, dir: V3, c: number): [V3, V3] | null {
  const out: V3[] = []
  for (let i = 0; i < 3; i++) {
    const a = t[i], b = t[(i + 1) % 3], da = dot(a, dir) - c, db = dot(b, dir) - c
    if (da * db < 0) out.push(mix(a, b, da / (da - db)))
  }
  return out.length === 2 ? [out[0], out[1]] : null
}

// ---------------------------------------------------------------- measured tables, shared by the low and the detail model
// Side i runs clockwise from corner i to corner i + 1; side 0 faces the
// north-east, side 1 the east. Sides 4-7 are sides 0-3 turned by 180 degrees
// (the lidar shows the two halves within about 1 m of each other).
const turn = <T extends number[]>(l: T[]): T[] => [...l, ...l.map((p) => [-p[0], -p[1], ...p.slice(2)] as T)]
/** The roof planes z = a x + b y + c, fitted to the lidar. */
const PLANE = turn<[number, number, number]>([[-0.1516, -0.4029, 115.1], [-0.4886, -0.1678, 133.2], [-0.349, 0.1625, 112.45], [-0.1728, 0.4889, 123.1]])
const onPlane = (i: number, p: XY): V3 => { const [a, b, c] = PLANE[(i + 8) % 8]; return [p[0], p[1], a * p[0] + b * p[1] + c] }
const PLATEAU = 80 // the flat roof round the drum
const HI = turn<XY>([[43.3, 126.9], [132, 65.8], [142.6, -28.5], [77, -107.7]]).map((p, i) => onPlane(i - 1, p)) // corner i, the high end of side i - 1
const LO = turn<XY>([[45.5, 121.6], [129.6, 62.5], [138, -31.2], [74.5, -105.7]]).map((p, i) => onPlane(i, p)) // corner i, the low end of side i
const KINK_XY = turn<XY>([[54.5, 107.4], [122.6, 40.2], [122.5, -39], [46, -101]])
const KINK = KINK_XY.map((p) => at(p, PLATEAU)) // the step wall's kink, at the plateau's edge
const KINK_LO = KINK_XY.map((p, i) => onPlane(i, p))
const INNER = turn<XY>([[64.6, 62.8], [103.5, 18.2], [68.6, -52.6], [11, -84.8]]).map((p) => at(p, PLATEAU)) // where the step wall runs out
/** The tips of the eight inverted triangles: OSM's corners in plan, 18.6 m up. */
const TIP = turn<XY>([[95.58, 108.9], [150.35, 25.6], [122.7, -72.2], [20.35, -127.8]]).map((p) => at(p, 18.6))
/** On the edge from tip i - 1 up to the high corner i: where the glass begins and ends. */
const GLASS_LO = TIP.map((_, i) => mix(TIP[(i + 7) % 8], HI[i], 0.29))
const GLASS_HI = TIP.map((_, i) => mix(TIP[(i + 7) % 8], HI[i], 0.9))
const CITY = 1 // the window to the city, on the east side
const STARS = [2, 6] // the south-east and north-west sides
/** The closed roof's outline, traced on the lidar: a seam, then the lobe's two corners, for each petal. */
const Z_SEAM = 94, Z_LOBE = 85.3, Z_MID = 94.6
const RIM = turn<XY>([[15, 55.2], [37.5, 57.9], [51.9, 49.4], [56.2, 33.8], [71.4, 25], [75.6, 6.9], [65.6, -8.1], [67.5, -26.2], [57.5, -39.4], [35.2, -45], [23, -60.6], [5.6, -65]])
const RIM3 = RIM.map((p, k) => at(p, k % 3 ? Z_LOBE : Z_SEAM))
/** The base: its top at each corner; the plaza level on the two east corners. */
const BASE_TOP = [13.4, 7, 7, 13.4, 13.4, 13.4, 13.4, 13.4]
const scaled = (p: V3, k: number, z: number): V3 => [p[0] * k, p[1] * k, z]
const out2 = (p: V3): V3 => unit([p[0], p[1], 0])

type Kit = { silver: Part; roof: Part; dark: Part; etfe: Part; glass: Part; city: Part }
const kit = (): Kit => ({ silver: new Part(), roof: new Part(), dark: new Part(), etfe: new Part(), glass: new Part(), city: new Part() })
const materials = (k: Kit) => [
  { part: k.silver, material: finish('mbs-silver', 0xc9ccd0, 0.6) },
  { part: k.roof, material: finish('mbs-roof', 0xd2cec5, 0.8) },
  { part: k.dark, material: finish('mbs-dark', 0x5f656d, 0.6) },
  { part: k.etfe, material: finish('mbs-etfe', 0xf3f5f6, 0.5) },
  { part: k.glass, material: windowVariant(2, 0x707e8b) },
  { part: k.city, material: windowVariant(3, 0x5d84b9) },
]
/** The shell's triangles: what the detail's joints and bars are laid on. */
const metal = (i: number): Tri => [TIP[i], LO[i], HI[(i + 1) % 8]]
const pane = (i: number): Tri[] => [[TIP[i], LO[i], GLASS_HI[i]], [TIP[i], GLASS_HI[i], GLASS_LO[i]]]
const outward = (t: Tri): V3 => { const n = unit(cross(sub(t[1], t[0]), sub(t[2], t[0]))); return n[0] * t[0][0] + n[1] * t[0][1] > 0 ? n : [-n[0], -n[1], -n[2]] }

// ---------------------------------------------------------------- the shell, the same in both models
const IN = 0.962 // the colonnade's glazing stands about 5.5 m in
function shell(k: Kit) {
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8, h = (i + 7) % 8
    // the sloping roof plane and the step wall up to its neighbour
    face(k.roof, [LO[i], HI[j], KINK[j], INNER[i], KINK_LO[i]], [0, 0, 1])
    const s: V3 = sub(KINK[i], INNER[i]), w: V3 = [s[1], -s[0], 0], c = sub(LO[j], KINK[i]), want: V3 = dot(w, c) > 0 ? w : [-w[0], -w[1], 0]
    face(k.dark, [INNER[i], KINK_LO[i], KINK[i]], want)
    const o = out2(LO[i]), want2 = add(want, o, 10)
    face(k.dark, [KINK[i], KINK_LO[i], LO[i]], want2)
    face(k.dark, [KINK[i], LO[i], GLASS_HI[i]], want2)
    face(k.dark, [KINK[i], GLASS_HI[i], HI[i]], want2)
    // the inverted triangle, and the glass between it and the last one
    face(i === CITY ? k.city : k.silver, [LO[i], TIP[i], GLASS_LO[j], GLASS_HI[j], HI[j]], outward(metal(i)))
    for (const t of pane(i)) face(k.glass, t, outward(t))
    // under the shell: soffit, glazing, deck and base wall, from tip h to tip i
    const z = BASE_TOP[i], a = TIP[h], q = GLASS_LO[i], b = TIP[i]
    const ai = scaled(a, IN, a[2]), qi = scaled(q, IN, q[2]), bi = scaled(b, IN, b[2]), n: V3 = add(out2(a), out2(b))
    face(k.dark, [a, q, qi, ai], [0, 0, -1])
    face(k.dark, [q, b, bi, qi], [0, 0, -1])
    face(k.glass, [scaled(a, IN, z), scaled(q, IN, z), qi, ai], n)
    face(k.glass, [scaled(q, IN, z), scaled(b, IN, z), bi, qi], n)
    const D = 0.992
    face(k.roof, [scaled(a, D, z), scaled(b, D, z), scaled(b, IN, z), scaled(q, IN, z), scaled(a, IN, z)], [0, 0, 1])
    face(k.silver, [scaled(a, D, 0), scaled(b, D, 0), scaled(b, D, z), scaled(a, D, z)], n)
    // the plateau, and the end of a base that is higher than the next one
    face(k.roof, [[0, 0, PLATEAU], KINK[i], INNER[i]], [0, 0, 1])
    face(k.roof, [[0, 0, PLATEAU], INNER[i], KINK[j]], [0, 0, 1])
    const zn = BASE_TOP[j]
    if (zn !== z) {
      const lo = Math.min(z, zn), hi = Math.max(z, zn), side = zn < z ? sub(TIP[j], b) : sub(a, b)
      face(k.silver, [scaled(b, D, lo), scaled(b, IN, lo), scaled(b, IN, hi), scaled(b, D, hi)], side)
    }
  }
  // the drum's walls, from the plateau up to the petals' edge
  RIM3.forEach((p, r) => { const q = RIM3[(r + 1) % 24]; face(k.dark, [at([p[0], p[1]], PLATEAU), at([q[0], q[1]], PLATEAU), q, p], add(out2(p), out2(q))) })
}

/** The three-pointed star in its ring, on side i, standing on the metal. */
const STAR_AT: Record<number, V3> = { 2: [115.45, -67.8, 46.2], 6: [-116.1, 66.9, 46.1] }
const STAR_R = 9.7
function star(k: Kit, i: number, seg: number) {
  const t = metal(i), n = outward(t), foot = STAR_AT[i], c = add(foot, n, -dot(sub(foot, t[0]), n))
  const right = unit(cross([0, 0, 1], n)), up = cross(n, right)
  const P = (r: number, a: number, h: number): V3 => add(add(add(c, right, r * Math.sin(a)), up, r * Math.cos(a)), n, h)
  const ring = (p: Part, r0: number, r1: number, h0: number, h1: number) => {
    for (let s = 0; s < seg; s++) {
      const a = (2 * Math.PI * s) / seg, b = (2 * Math.PI * (s + 1)) / seg, m = (a + b) / 2, o = sub(P(1, m, 0), c)
      face(p, [P(r0, a, h1), P(r1, a, h1), P(r1, b, h1), P(r0, b, h1)], n)
      face(p, [P(r1, a, h0), P(r1, b, h0), P(r1, b, h1), P(r1, a, h1)], o)
      face(p, [P(r0, a, h0), P(r0, b, h0), P(r0, b, h1), P(r0, a, h1)], [-o[0], -o[1], -o[2]])
    }
  }
  ring(k.dark, STAR_R - 1.05, STAR_R, -0.1, 0.9)
  ring(k.etfe, STAR_R - 0.85, STAR_R - 0.25, 0.85, 1.05)
  // each arm a ridge, one flank light and one dark
  for (let m = 0; m < 3; m++) {
    const a = (m * 2 * Math.PI) / 3, tip = P(STAR_R - 0.9, a, 0.55), l = P(1.4, a - Math.PI / 3, 0.55), r = P(1.4, a + Math.PI / 3, 0.55), top = P(0, 0, 1.5)
    face(k.etfe, [top, tip, l], n)
    face(k.dark, [top, tip, r], n)
    const g = (q: V3) => add(q, n, -0.65)
    face(k.dark, [l, tip, g(tip), g(l)], sub(l, P(0, 0, 0.55)))
    face(k.dark, [r, tip, g(tip), g(r)], sub(r, P(0, 0, 0.55)))
  }
}

/** The triangles' edges, the colonnade's sill and columns; `s` is measured from tip i back towards tip i - 1. */
const COLUMN_S = Array.from({ length: 8 }, (_, m) => 10.9 + 13.35 * m)
/** Height of the shell's lower edge over the chord between two tips, at share t from tip i. */
function lowerEdge(i: number, s: number): V3 {
  const a = TIP[i], b = TIP[(i + 7) % 8], q = GLASS_LO[i], u = unit(sub(b, a)), sq = dot(sub(q, a), u), sb = dot(sub(b, a), u)
  return s < sq ? mix(a, q, s / sq) : mix(q, b, (s - sq) / (sb - sq))
}
function colonnade(k: Kit) {
  for (let i = 0; i < 8; i++) {
    const n = outward(pane(i)[1])
    bar(k.silver, TIP[i], GLASS_LO[i], n, 1.1, -0.5, 0.25)
    { const t = metal(i), m = outward(t); for (const e of [t[1], t[2]]) bar(k.silver, t[0], e, m, 0.9, -0.5, 0.42) } // the raised edges of the inverted triangle
    const a = TIP[i], b = TIP[(i + 7) % 8], u = unit(sub(b, a)), o = unit(cross(u, [0, 0, 1])), out: V3 = dot(o, a) > 0 ? o : [-o[0], -o[1], 0]
    for (const s of COLUMN_S) {
      if (s > dot(sub(b, a), u) - 5) continue // the east and west chords are shorter
      const top = lowerEdge(i, s), z = BASE_TOP[i], c = add(a, u, s), ring = (h: number, w: number, d: number, inn: number): V3[] => {
        const m = at([c[0] - out[0] * inn, c[1] - out[1] * inn], h)
        return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(add(m, u, (x * w) / 2), out, (y * d) / 2))
      }
      // slim at the foot, deeper at the head, where it meets the soffit
      const lo = ring(z - 0.1, 0.9, 1.1, 2.4), hi = ring(top[2] + 0.1, 1.1, 2, 2.4)
      for (let m = 0; m < 4; m++) { const r = (m + 1) % 4; face(k.roof, [lo[m], lo[r], hi[r], hi[m]], sub(mix(lo[m], lo[r], 0.5), mix(lo[0], lo[2], 0.5))) }
    }
  }
}

// ---------------------------------------------------------------- the low model
export function buildLow() {
  const k = kit()
  shell(k)
  colonnade(k)
  for (let q = 0; q < 8; q++) {
    const [a, b, c, d] = [0, 1, 2, 3].map((m) => RIM3[(q * 3 + m) % 24]), mid: V3 = [0, 0, Z_MID]
    face(k.etfe, [mid, a, d], [0, 0, 1])
    face(k.etfe, [a, b, c, d], [0, 0, 1])
    // the dark seam between two petals
    bar(k.dark, mix(mid, a, 0.05), a, [0, 0, 1], 0.9, -0.2, 0.2, false)
  }
  for (const i of STARS) star(k, i, 16)
  // four pale transoms across the window to the city, for its panel grid
  const t = metal(CITY), n = outward(t), e = unit(sub(t[1], t[2])), v = cross(n, e), dn: V3 = v[2] < 0 ? v : [-v[0], -v[1], -v[2]]
  for (const r of [10.4, 20.8, 31.2]) { const s = cut(t, dn, dot(t[2], dn) + r); if (s) bar(k.silver, s[0], s[1], n, 0.7, -0.1, 0.12, false) }
  return materials(k)
}

// ---------------------------------------------------------------- the detail model
// Letters as strokes on a unit cap height: straight stems and hairlines as
// quads, bowls as arcs that swell from thin to thick (the maker's roman).
const HAIR = 0.055, STEM = 0.15
const q4 = (a: number, b: number, c: number, d: number): XY[] => [[a, b], [c, b], [c, d], [a, d]]
const slant = (x0: number, y0: number, x1: number, y1: number, w: number): XY[] => [[x0 - w / 2, y0], [x0 + w / 2, y0], [x1 + w / 2, y1], [x1 - w / 2, y1]]
/** An arc of an ellipse from a0 to a1 (degrees, 0 = right, counter-clockwise), thick at the sides. */
const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 8, thick = STEM): XY[][] => {
  const P = (a: number, k: number): XY => {
    const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180), w = HAIR + (thick - HAIR) * c * c
    return [cx + (rx - k * w) * c, cy + (ry - k * (HAIR + 0.01)) * s]
  }
  return Array.from({ length: n }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n; return [P(a, 0), P(b, 0), P(b, 1), P(a, 1)] })
}
const serif = (x: number, y: number, w = 0.3) => q4(x - w / 2, y, x + w / 2, y + HAIR)
const XH = 0.68 // the small letters' height
const GLYPH: Record<string, { w: number; p: XY[][] }> = {
  M: { w: 1.12, p: [serif(0.14, 0), serif(0.96, 0, 0.32), q4(0.1, 0, 0.17, 1), q4(0.88, 0, 1.03, 1), slant(0.55, 0, 0.17, 1, 0.17), slant(0.55, 0, 0.93, 1, HAIR), q4(0, 1 - HAIR, 0.17, 1), q4(0.93, 1 - HAIR, 1.12, 1)] },
  B: { w: 0.78, p: [q4(0.1, 0, 0.25, 1), q4(0, 0, 0.42, HAIR), q4(0, 1 - HAIR, 0.42, 1), q4(0.25, 0.5, 0.42, 0.5 + HAIR), ...arc(0.4, 0.765, 0.29, 0.235, -90, 90), ...arc(0.4, 0.275, 0.36, 0.275, -90, 90)] },
  e: { w: 0.6, p: [...arc(0.29, XH / 2, 0.27, XH / 2, 8, 320, 13), q4(0.12, 0.36, 0.53, 0.36 + HAIR)] },
  c: { w: 0.55, p: [...arc(0.29, XH / 2, 0.27, XH / 2, 45, 318, 11)] },
  d: { w: 0.66, p: [...arc(0.28, XH / 2, 0.26, XH / 2, 40, 320, 11), q4(0.44, 0, 0.58, 1), q4(0.34, 1 - HAIR, 0.44, 1), q4(0.58, 0, 0.67, HAIR)] },
  r: { w: 0.48, p: [q4(0.1, 0, 0.24, XH), serif(0.17, 0), q4(0, XH - HAIR, 0.1, XH), slant(0.24, 0.45, 0.36, XH - 0.02, 0.07), q4(0.32, XH - 0.17, 0.46, XH)] },
  s: { w: 0.5, p: [...arc(0.24, 0.5, 0.18, 0.18, 30, 200, 6, 0.1), slant(0.38, 0.18, 0.1, 0.5, 0.15), ...arc(0.24, 0.18, 0.2, 0.18, -160, 20, 6, 0.1)] },
  n: { w: 0.7, p: [q4(0.1, 0, 0.24, XH), q4(0, XH - HAIR, 0.1, XH), serif(0.17, 0), serif(0.55, 0), q4(0.48, 0, 0.62, 0.45), ...arc(0.4, 0.44, 0.22, 0.24, 0, 130, 6, 0.14)] },
  z: { w: 0.55, p: [q4(0.03, XH - 0.07, 0.5, XH), q4(0.03, 0, 0.5, 0.07), slant(0.12, 0.07, 0.42, XH - 0.07, 0.15), q4(0.03, XH - 0.2, 0.08, XH - 0.07), q4(0.45, 0.07, 0.5, 0.2)] },
  '-': { w: 0.38, p: [q4(0.05, 0.28, 0.32, 0.37)] },
  S: { w: 0.62, p: [...arc(0.3, 0.74, 0.24, 0.26, 25, 205, 7, 0.13), slant(0.47, 0.27, 0.13, 0.72, 0.18), ...arc(0.3, 0.27, 0.26, 0.27, -160, 20, 7, 0.13), q4(0.49, 0.72, 0.54, 0.95), q4(0.04, 0.06, 0.09, 0.28)] },
  T: { w: 0.76, p: [q4(0.02, 1 - 0.07, 0.74, 1), q4(0.3, 0, 0.46, 0.93), serif(0.38, 0, 0.34), q4(0.02, 0.74, 0.08, 0.93), q4(0.68, 0.74, 0.74, 0.93)] },
  A: { w: 0.82, p: [slant(0.13, 0, 0.39, 1, 0.07), slant(0.68, 0, 0.42, 1, 0.18), q4(0.22, 0.32, 0.6, 0.38), serif(0.13, 0, 0.26), serif(0.68, 0, 0.32)] },
  D: { w: 0.82, p: [q4(0.1, 0, 0.26, 1), q4(0, 0, 0.36, HAIR), q4(0, 1 - HAIR, 0.36, 1), ...arc(0.34, 0.5, 0.43, 0.5, -90, 90, 10, 0.16)] },
  I: { w: 0.4, p: [q4(0.12, 0, 0.28, 1), serif(0.2, 0, 0.36), serif(0.2, 1 - HAIR, 0.36)] },
  U: { w: 0.84, p: [q4(0.1, 0.32, 0.26, 1), q4(0.64, 0.32, 0.7, 1), serif(0.18, 1 - HAIR, 0.34), serif(0.67, 1 - HAIR, 0.26), ...arc(0.4, 0.32, 0.3, 0.32, 180, 360, 9, 0.13)] },
}
/** Raised lettering: `o` the left end of the baseline, `r` along it, `u` up, `n` out; fitted to `width`. */
function lettering(p: Part, text: string, o: V3, r: V3, u: V3, n: V3, cap: number, width: number, h: number, track: number, sink = 0.1) {
  const natural = [...text].reduce((s, c) => s + GLYPH[c].w + track, -track), sx = width / natural
  let x = 0
  for (const c of text) {
    for (const poly of GLYPH[c].p) prism(p, poly.map(([a, b]) => add(add(add(o, r, (x + a) * sx), u, b * cap), n, -sink)), [n[0] * (h + sink), n[1] * (h + sink), n[2] * (h + sink)], false)
    x += GLYPH[c].w + track
  }
}

/** One petal: eleven air cushions over the flat part and the drooping lobe, and its white edge beams. */
function petal(k: Kit, q: number) {
  const [A, B, C, D] = [0, 1, 2, 3].map((m) => RIM[(q * 3 + m) % 24]), len2 = Math.hypot(D[0] - A[0], D[1] - A[1])
  const u: XY = [(D[0] - A[0]) / len2, (D[1] - A[1]) / len2], v: XY = [-u[1], u[0]], sg = v[0] * (B[0] - A[0]) + v[1] * (B[1] - A[1]) > 0 ? 1 : -1
  const V: XY = [v[0] * sg, v[1] * sg]
  const uv = (p: XY): XY => [(p[0] - A[0]) * u[0] + (p[1] - A[1]) * u[1], (p[0] - A[0]) * V[0] + (p[1] - A[1]) * V[1]]
  const xy = (s: number, t: number): XY => [A[0] + u[0] * s + V[0] * t, A[1] + u[1] * s + V[1] * t]
  const O = uv([0, 0]), b = uv(B), c = uv(C), drop = (Z_SEAM - Z_LOBE) / ((b[1] + c[1]) / 2)
  // where the ridge line s = const leaves the petal: inwards on a seam, outwards on the lobe's edge
  const inner = (s: number) => (s < O[0] ? (O[1] * s) / O[0] : (O[1] * (len2 - s)) / (len2 - O[0]))
  const outer = (s: number) => (s < b[0] ? (b[1] * s) / b[0] : s > c[0] ? (c[1] * (len2 - s)) / (len2 - c[0]) : b[1] + ((c[1] - b[1]) * (s - b[0])) / (c[0] - b[0]))
  const N = 11, M = 4, puff = (f: number) => 0.6 * Math.sin(Math.PI * f)
  const pt = (s: number, t: number, f: number): V3 => at(xy(s, t), (t > 0 ? Z_SEAM - drop * t : Z_SEAM + ((Z_MID - Z_SEAM) * t) / O[1]) + puff(f))
  for (let i = 0; i < N; i++) for (let m = 0; m < M; m++) {
    const f0 = m / M, f1 = (m + 1) / M, s0 = (len2 * (i + f0)) / N, s1 = (len2 * (i + f1)) / N
    face(k.etfe, [pt(s0, inner(s0), f0), pt(s1, inner(s1), f1), pt(s1, 0, f1), pt(s0, 0, f0)], [0, 0, 1])
    face(k.etfe, [pt(s0, 0, f0), pt(s1, 0, f1), pt(s1, outer(s1), f1), pt(s0, outer(s0), f0)], [0, 0, 1])
  }
  // the dark dashes that make a ring about 44 m from the middle; a second row on two petals
  for (const R of q === 0 || q === 4 ? [44, 39.5] : [44]) for (let i = 0; i < N; i++) {
    const s = (len2 * (i + 0.5)) / N, t = O[1] + Math.sqrt(Math.max(0, R * R - (s - O[0]) ** 2))
    if (t > -1.5 || t < inner(s) + 2.5) continue
    const g = pt(s, t, 0.5), rad = out2(g), tan: V3 = [-rad[1], rad[0], 0]
    prism(k.dark, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(add(add(g, tan, x * 1.25), rad, y * 0.5), [0, 0, 1], -0.5)), [0, 0, 0.62], false)
  }
  const p = [A, B, C, D].map((_, m) => RIM3[(q * 3 + m) % 24])
  for (let m = 0; m < 3; m++) bar(k.etfe, p[m], p[m + 1], unit([0, 0, 1]), 1.3, -0.55, 0.72)
  // the seam beam with its dark joint
  bar(k.etfe, [0, 0, Z_MID], p[0], [0, 0, 1], 1.5, -0.3, 0.72, false)
  bar(k.dark, mix([0, 0, Z_MID], p[0], 0.06), mix([0, 0, Z_MID], p[0], 0.97), [0, 0, 1], 0.35, 0.6, 0.82, false)
}

/** Lines on a set of triangles where dir·x = c0 + m·step, as raised strips. */
function lines(p: Part, tris: Tri[], dir: V3, values: number[], w: number, h: number) {
  for (const t of tris) { const n = outward(t); for (const c of values) { const s = cut(t, dir, c); if (s) { if (h < 0.2) strip(p, s[0], s[1], n, w, h); else bar(p, s[0], s[1], n, w, -0.08, h) } } }
}
const steps = (from: number, to: number, d: number) => Array.from({ length: Math.max(0, Math.floor((to - from) / d) + 1) }, (_, i) => from + d * i)

export function buildDetail() {
  const k = kit()
  shell(k)
  colonnade(k)
  for (let q = 0; q < 8; q++) petal(k, q)
  // the hub, and the light truss that stands over it to the north-north-west (lidar)
  prism(k.silver, Array.from({ length: 12 }, (_, m) => [3.4 * Math.cos((m * Math.PI) / 6), 3.4 * Math.sin((m * Math.PI) / 6), Z_MID - 0.5] as V3), [0, 0, 1.4], false)
  {
    const d = unit([-1.9, 10, 0]), s: V3 = [d[1], -d[0], 0], P = (t: number, x: number, z: number): V3 => add(add([0, 0, z], d, t), s, x)
    const zt = (t: number) => 95.4 + 2.6 * Math.sin((Math.PI * Math.min(1, Math.max(0, t / 11))))
    for (const x of [-1.2, 1.2]) for (let m = 0; m < 6; m++) {
      const t0 = (11 * m) / 6, t1 = (11 * (m + 1)) / 6
      bar(k.silver, P(t0, x, zt(t0)), P(t1, x, zt(t1)), s, 0.22, -0.11, 0.11)
      bar(k.silver, P(t0, x, 95.1), P(t1, x, zt(t1)), s, 0.16, -0.08, 0.08)
    }
    for (let m = 1; m < 6; m++) { const t = (11 * m) / 6; bar(k.silver, P(t, -1.2, zt(t)), P(t, 1.2, zt(t)), d, 0.18, -0.09, 0.09) }
  }
  // the drum: panel joints, the pier at each seam, a door in every other lobe
  RIM3.forEach((p, r) => {
    const q = RIM3[(r + 1) % 24], n = unit(add(out2(p), out2(q))), w = unit(sub(at([q[0], q[1]], 0), at([p[0], p[1]], 0))), o0: V3 = [w[1], -w[0], 0], o = dot(o0, n) > 0 ? o0 : ([-o0[0], -o0[1], 0] as V3)
    for (let m = 1; m < 5; m++) { const g = mix(p, q, m / 5); bar(k.silver, at([g[0], g[1]], PLATEAU), add(g, [0, 0, 1], -0.5), o, 0.1, -0.05, 0.1, false) }
    if (r % 3 === 0) bar(k.dark, at([p[0], p[1]], PLATEAU), at([p[0], p[1]], Z_SEAM + 0.9), out2(p), 1.7, -0.6, 0.7)
    if (r % 6 === 1) { const g = mix(p, q, 0.3); bar(k.glass, at([g[0], g[1]], PLATEAU), at([g[0], g[1]], PLATEAU + 2.3), o, 1.6, -0.05, 0.12, false) }
  })
  // the rails the petals slide out on, on the plateau (lidar)
  for (const [ax, ay, bx, by, w, h] of turn<number[]>([
    [68, 28.7, 60, 80, 1, 1], [58.7, 32.5, 51.2, 68.7, 1.2, 1], [56.2, 38.7, 44.5, 88.2, 0.5, 0.4],
    [69.2, -22, 107.5, 25.4, 1, 1], [67.1, -9.2, 94.2, 22.9, 1.2, 1], [76.2, 6.7, 104.2, 40.4, 0.5, 0.4],
    [50, -53.7, 93.3, -44.6, 1, 1], [50, -44.6, 82.9, -37.5, 1.2, 1], [58.3, -39.2, 101.7, -30.4, 0.5, 0.4],
    [-24, -61.6, 22.5, -87.5, 1, 1], [-15, -56.4, 22.5, -76.7, 1.2, 1], [-2, -63, 41.2, -83.2, 0.5, 0.4],
  ]).map((l, m) => (m < 12 ? l : [l[0], l[1], -l[2], -l[3], -l[4], -l[5]]))) bar(k.silver, [ax, ay, PLATEAU], [bx, by, PLATEAU], [0, 0, 1], Math.abs(w), -0.05, Math.abs(h), false)

  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8, t = metal(i), n = outward(t), e = unit(sub(t[1], t[2])), v0 = cross(n, e), v: V3 = v0[2] < 0 ? v0 : [-v0[0], -v0[1], -v0[2]]
    const s0 = dot(t[2], e), d0 = dot(t[2], v), wide = dot(sub(t[1], t[2]), e), deep = dot(sub(t[0], t[2]), v)
    if (i === CITY) {
      // the window's frame: broad ribs down it, thin rails across (measured in the 2017 aerial), a second rail along its south edge
      const RIBS = [17.9, 33, 48, 60.8, 70.6, 82.8]
      lines(k.silver, [t], e, RIBS.map((s) => s0 + s), 0.95, 0.35)
      lines(k.silver, [t], v, steps(5.4, deep - 1.5, 5.15).map((d) => d0 + d), 0.4, 0.22)
      const m0 = mix(t[2], t[1], 0.033), m1 = mix(t[0], t[1], 0.06)
      bar(k.silver, m0, m1, n, 0.45, -0.08, 0.3, false)
      lines(k.etfe, [t], e, steps(1.6, wide - 1, 1.6).filter((s) => RIBS.every((c) => Math.abs(c - s) > 0.7)).map((s) => s0 + s), 0.12, 0.09)
    } else {
      // the metal's joints: 10.9 m bays, courses drawn every 2.2 m (the real ones are about half that)
      lines(k.dark, [t], e, steps(5.5, wide - 1, 10.85).map((s) => s0 + s), 0.08, 0.07)
      lines(k.dark, [t], v, steps(2.2, deep - 1, 2.2).map((d) => d0 + d), 0.035, 0.065)
      lines(k.dark, [t], v, [d0 + deep - 7], 0.35, 0.08) // the broad joint above the tip
    }
    // the roof's margin and gutter
    bar(k.roof, LO[i], HI[j], unit([-PLANE[i][0], -PLANE[i][1], 1]), 0.9, -0.5, 0.35)
    {
      const up = unit([-PLANE[i][0], -PLANE[i][1], 1] as V3), back = unit(cross(up, unit(sub(HI[j], LO[i])))), inn: V3 = dot(back, LO[i]) < 0 ? back : [-back[0], -back[1], -back[2]]
      const g0 = add(mix(LO[i], HI[j], 0.12), inn, 3), g1 = add(mix(LO[i], HI[j], 0.94), inn, 3)
      bar(k.dark, g0, g1, up, 0.5, -0.05, 0.2, false)
      // seams of the roof membrane
      for (const f of [0.2, 0.35, 0.5, 0.65, 0.8]) { const a = add(mix(LO[i], HI[j], f), inn, 3.6), b = add(mix(INNER[i], KINK[j], (f - 0.12) / 0.8), inn, -0.6); bar(k.roof, a, b, up, 0.25, -0.05, 0.1, false) }
    }
    // the step wall: eave fascia, wide joints, thin courses, the louvre under the eave
    bar(k.dark, INNER[i], KINK[i], [0, 0, 1], 1, -0.7, 0.3)
    bar(k.dark, KINK[i], HI[i], unit([-PLANE[(i + 7) % 8][0], -PLANE[(i + 7) % 8][1], 1]), 1, -0.7, 0.45)
    const wall: Tri = [INNER[i], KINK_LO[i], KINK[i]], along = unit(sub(KINK[i], INNER[i])), wn0: V3 = [along[1], -along[0], 0], wn = dot(wn0, sub(LO[i], KINK[i])) > 0 ? wn0 : ([-wn0[0], -wn0[1], 0] as V3)
    const course = (c: V3, dir: V3, w: number, h: number) => { const s = cut(wall, dir, dot(c, dir)); if (s) { if (dir[2] === 1) bar(k.silver, s[0], s[1], wn, w, -0.05, h); else strip(k.silver, s[0], s[1], wn, w, h) } }
    for (const f of [0.3, 0.55, 0.8]) course(mix(INNER[i], KINK[i], f), along, 0.2, 0.12)
    for (const z of [74, 71, 68, 65]) course([0, 0, z], [0, 0, 1], 0.07, 0.08)
    const l0 = mix(INNER[i], KINK[i], 0.42), l1 = mix(INNER[i], KINK[i], 0.92)
    for (const z of [78.6, 78.1, 77.6]) bar(k.silver, at([l0[0], l0[1]], z), at([l1[0], l1[1]], z), wn, 0.22, -0.05, 0.14, false)

    // the glass between the triangles: posts over the columns, level rails 7.6 m apart
    const a = TIP[i], b = TIP[(i + 7) % 8], u = unit(sub(b, a)), g = pane(i)
    lines(k.silver, g, u, COLUMN_S.filter((s) => s < dot(sub(b, a), u) - 5).map((s) => dot(a, u) + s), 0.38, 0.3)
    lines(k.silver, g, [0, 0, 1], [28.2, 35.8, 43.4, 51, 58.6], 0.3, 0.22)
    lines(k.dark, g, u, steps(2.2, 112, 2.2).filter((s) => COLUMN_S.every((c) => Math.abs(c - s) > 0.7)).map((s) => dot(a, u) + s), 0.09, 0.08)
    // the colonnade's glazing bars, doors behind the east plaza, slots in the base
    const z = BASE_TOP[i], ai = scaled(a, IN, 0), qi = scaled(GLASS_LO[i], IN, 0), bi = scaled(b, IN, 0)
    for (const [p, q, zp, zq] of [[ai, qi, a[2], GLASS_LO[i][2]], [qi, bi, GLASS_LO[i][2], b[2]]] as [V3, V3, number, number][]) {
      const l = Math.hypot(...sub(q, p)), w = unit(sub(q, p)), o0: V3 = [w[1], -w[0], 0], o = dot(o0, p) > 0 ? o0 : ([-o0[0], -o0[1], 0] as V3), nb = Math.round(l / 3.3)
      const quad: Tri[] = [[[p[0], p[1], z], [q[0], q[1], z], [q[0], q[1], zq]], [[p[0], p[1], z], [q[0], q[1], zq], [p[0], p[1], zp]]]
      const put = (dir: V3, c: number, wd: number, h: number) => { for (const t of quad) { const s = cut(t, dir, c); if (s) strip(k.silver, s[0], s[1], o, wd, h) } }
      for (let m = 1; m < nb; m++) put(w, dot(p, w) + (l * m) / nb, 0.16, 0.14)
      for (let h = z + 2.9; h < Math.max(zp, zq); h += 2.9) put([0, 0, 1], h, 0.12, 0.1)
      if (z < 10) {
        // a canopy over the doors
        const c0 = add(mix(p, q, 0.06), o, 1.1), c1 = add(mix(p, q, 0.94), o, 1.1)
        bar(k.dark, at([c0[0], c0[1]], z + 2.95), at([c1[0], c1[1]], z + 2.95), [0, 0, 1], 2.4, 0, 0.6)
        for (let m = 0; m < nb; m++) { const d = mix(p, q, (m + 0.5) / nb); bar(k.silver, at([d[0], d[1]], z), at([d[0], d[1]], z + 2.9), o, 0.14, -0.05, 0.14, false) }
      }
    }
    const D = 0.992, pa = scaled(a, D, 0), pb = scaled(b, D, 0), pw = unit(sub(pb, pa)), po0: V3 = [pw[1], -pw[0], 0], po = dot(po0, pa) > 0 ? po0 : ([-po0[0], -po0[1], 0] as V3), pl = Math.hypot(...sub(pb, pa))
    for (const h of z > 10 ? [2.4, 9.4, 11.6] : [2.4]) bar(k.dark, at([pa[0], pa[1]], h), at([pb[0], pb[1]], h), po, 0.12, -0.05, 0.07, false)
    if (z > 10) for (let m = 0; m < 24; m++) {
      const c = add(pa, pw, (pl * (m + 0.5)) / 24)
      bar(m % 3 === 1 ? k.glass : k.dark, at([c[0], c[1]], 3.4), at([c[0], c[1]], 8.4), po, m % 3 === 1 ? 2 : 1.5, -0.05, 0.08, false)
    }
    bar(k.silver, at([pa[0], pa[1]], z), at([pb[0], pb[1]], z), [0, 0, 1], 0.5, -0.1, 0.35)
    if (z < 10) for (const h of [0.75, 1.1]) bar(k.silver, at([pa[0], pa[1]], z + h), at([pb[0], pb[1]], z + h), [0, 0, 1], 0.09, -0.05, 0.05)
    if (z < 10) for (let m = 0; m <= 24; m++) { const c = mix(pa, pb, m / 24); bar(k.silver, at([c[0], c[1]], z + 0.2), at([c[0], c[1]], z + 1.12), po, 0.09, -0.05, 0.05, false) }
  }
  for (const i of STARS) star(k, i, 48)
  // the name on the north-east side, measured in the photo of July 2018
  {
    const t = metal(0), n = outward(t), e = unit(sub(t[1], t[2])), v0 = cross(n, e), up: V3 = v0[2] > 0 ? v0 : [-v0[0], -v0[1], -v0[2]]
    const P = (s: number, d: number) => add(add(t[2], e, s), up, -d)
    for (const [text, s, d, cap, w, track] of [['Mercedes-Benz', 39.1, 18.2, 4.3, 33.4, 0.05], ['STADIUM', 46.3, 21.6, 2, 18.9, 0.5]] as [string, number, number, number, number, number][]) {
      lettering(k.dark, text, add(P(s, d), n, 0), e, up, n, cap, w, 0.8, track)
      lettering(k.etfe, text, add(P(s, d), n, 0.8), e, up, n, cap, w, 0.15, track, 0)
    }
  }
  // "Mercedes-Benz" flat on the roof, along the plateau's south-east and north-west edges (orthophoto)
  for (const i of STARS) {
    const a = KINK[(i + 1) % 8], b = INNER[i], r = unit(sub(b, a)), up0: V3 = [-r[1], r[0], 0], up = dot(up0, a) < 0 ? up0 : ([r[1], -r[0], 0] as V3)
    lettering(k.silver, 'Mercedes-Benz', add(add(a, r, 2.6), up, 1.6), r, up, [0, 0, 1], 4.4, 47.5, 0.3, 0.05)
  }
  // the lightning masts that stand clear in the 2017 aerial
  for (const [x, y, h] of MASTS) prism(k.silver, [[-0.22, -0.22], [0.22, -0.22], [0.22, 0.22], [-0.22, 0.22]].map(([p, q]) => [x + p, y + q, PLATEAU - 0.1] as V3), [0, 0, h], false)
  return materials(k)
}
const MASTS: [number, number, number][] = [[90.6, -33.2, 19.7], [43, 100, 20.5]]

// ---------------------------------------------------------------- write
if (import.meta.main) {
  const save = async (file: string, parts: ReturnType<typeof buildLow>, tris: number, bytes: number) => {
    const n = parts.reduce((s, { part }) => s + part.triangles, 0)
    console.log(parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
    if (n > tris) throw new Error(`Triangle budget exceeded: ${n}`)
    const glb = writeGlb('Mercedes-Benz Stadium', parts, {
      license: 'CC0-1.0', bearing: 0, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: 98,
      frame: 'Y up, -Z north, +X east, metres; origin at the OSM centroid on the street level',
      replaces: ['way/536744534'],
    })
    if (glb.length > bytes) throw new Error(`File budget exceeded: ${glb.length}`)
    const path = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(path, glb)
    console.log(`${path}: ${n} triangles, ${glb.length} bytes`)
  }
  await save('atl-mercedes-benz-stadium.glb', buildLow(), 6500, 250000)
  await save('atl-mercedes-benz-stadium.detail.glb', buildDetail(), 40000, 1.46e6)
}
