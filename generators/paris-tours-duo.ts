/**
 * Tours Duo, Paris 13e — original procedural geometry, CC0-1.0.
 * bun generators/paris-tours-duo.ts   (writes paris-tour-duo-1 and paris-tour-duo-2)
 *
 * Jean Nouvel / Ateliers Jean Nouvel, 2021-2022: two towers by the rail
 * tracks of Austerlitz at the Ivry boundary that lean away from each other:
 * Duo 1 (180 m, 39 storeys) and Duo 2 (122 m, 27 storeys), mirror glass
 * with a pale printed pattern, planted terraces, and on Duo 2 a hotel and
 * rooftop restaurant under a dark cantilevered roof.
 *
 * Two models, one per tower: OSM maps them as two separate outlines with an
 * 8-14 m gap and no podium between them, and no licensed photo shows a link
 * above ground, so they stand apart (STYLE: one building per model).
 *
 * Which is which: OSM tags both ways "Tour Duo 1" with 39 levels. The
 * south-east one (way/1130750788, 2,782 m²) is Duo 1: the photo from the
 * avenue Georges Gosnat in Ivry (south-east, looking up the tracks) shows the
 * 180 m tower in front, hiding the shorter one behind it; and it is the
 * larger plan. The north-west one (way/942459281, 1,895 m²) is Duo 2.
 *
 * Frame (both): BEARING 43.5, +x is compass 133.5, the line from Duo 2's
 * centroid to Duo 1's, so each leans along x away from the other; +y is
 * compass 43.5; z up, metres. Each origin is its own outline's centroid.
 * y = 0 is the lowest ground under each plan; elevation 0. The site sits on
 * the edge of the slab over the tracks: Mapterhorn runs from ~1 m (east of
 * Duo 1) to ~12 m (the slab) under the plans, so the walls run to y = 0 and
 * sink into the slab on the high side.
 *
 * Evidence
 * - OSM way/1130750788 and way/942459281 (building=office, height 180,
 *   architect Jean Nouvel, wikidata Q3533060), plans used as given (tiny
 *   rounded corners simplified).
 * - Published (Wikipedia FR "Tours Duo"): Duo 1 180 m / 39 storeys, Duo 2
 *   122 m / 27 storeys, completed 2021-2022; leaning towers, planted
 *   terraces, hotel and rooftop bar in Duo 2.
 * - Commons photos, in ~/landmarks-scratch/paris/work/paris-tours-duo/photos/:
 *   - "ToursDuo.jpg", Boubloub, CC BY-SA 4.0 (boubloub.jpg): both towers in
 *     daylight: Duo 1's blue-grey mirror glass with pale horizontal bands
 *     and its canted top block; Duo 2's lighter glass, stepped planted
 *     ledges, the dark overhanging roof plate.
 *   - "Vue sur la tour Jean Nouvelle (Paris 13) et l'incinérateur d'Ivry
 *     depuis l'avenue Georges Gosnat (Ivry-sur-Seine).jpg", Mama citta 94,
 *     CC BY 4.0 (ivry.jpg): Duo 1 from the south-east, its kink at about
 *     three quarters of the height and the top block canted back.
 *   - "Tours Duo.jpg", Wozart, CC BY-SA 4.0 (wozart.jpg): both towers in
 *     silhouette at dusk: the leans, Duo 1's overhanging top block, Duo 2's
 *     cantilevered roof.
 *
 * Massing (second pass, after review): the OSM outlines are kept as each
 * tower's base (Duo 1's lobby to 10.5 m, clear of the slab under its north-west end, Duo 2's podium to 15 m); the shafts
 * above are taken from the photos, scaled from the published heights.
 * - Duo 1 (boubloub.jpg 4.1 px/m, ivry.jpg 3.7 px/m): the long face is
 *   ~69 m at the foot and tapers on its Duo 2 (-x) side to ~59 m at the
 *   kink; seen end-on from Ivry the shaft leans ~10 m to the south-west
 *   (-y) up to the kink at ~128 m (122 and 133 m in the two photos). The top
 *   block (128-180 m) overhangs the shaft by ~6 m on the -y side and is
 *   canted back towards +y by ~23 m over its height; its top is a sharp
 *   sloping plane, 180 m on the -y side down to ~160 m on the +y side
 *   (ivry.jpg), and it narrows along x (16 m on the -x side, 4 m on +x,
 *   boubloub.jpg, 10 m on the -x side, 2 m on +x). Two pale floor lines on
 *   the shaft.
 * - Duo 2 (boubloub.jpg 5.4 px/m; wozart.jpg): the tower stands on the -x
 *   (north-west) part of its podium, ~58 m long at the foot; the side facing
 *   Duo 1 (+x) steps back in three big steps (at ~69, 88 and 101 m, 7, 6
 *   and 2 m) with planted ledges, so the tower leans away from Duo 1; the
 *   -x end and the first ~16 m of the long faces are clad in bronze-brown
 *   panels; the glass carries bold wavy bands; the glazed restaurant
 *   floors (101-118 m) sit under the dark roof plate (118-122 m), which
 *   overhangs ~5 m on the -x side and ~4 m on +x (wozart.jpg).
 * Estimated: all of the above are photo-scaled; the plan depth (y) of both
 * shafts follows the OSM outlines; the bronze cladding is drawn on both
 * long faces and the -x end (only the south-west face is photographed).
 *
 * Night: offices glow (`window*`); lobbies are `entrance`.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { save } from './dc-white-house'

type XY = [number, number]
const BEARING = 43.5

const DUO1: XY[] = [[33.3, 26.9], [29.6, 26.6], [0.6, 24.4], [-1.5, 19.2], [-22.1, 15.0], [-23.7, 16.0], [-24.9, 14.4], [-28.6, 13.7], [-43.5, -19.7], [28.0, -21.7], [28.3, -10.7], [30.9, -10.8]]
const DUO2: XY[] = [[32.8, 17.3], [32.8, 18.2], [31.7, 19.0], [30.3, 18.2], [28.5, 18.9], [28.9, 20.8], [-1.4, 13.9], [-33.5, 6.5], [-41.0, -13.6], [-14.3, -14.3], [15.4, -15.1], [16.5, -16.4], [18.0, -15.1], [26.3, -15.3], [34.2, 16.7]]

const area = (p: XY[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (p: XY[]) => (area(p) > 0 ? p : [...p].reverse())
function earcut(p: XY[]): [number, number, number][] {
  const idx = p.map((_, i) => i), out: [number, number, number][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k - 1 + idx.length) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const a = p[i0], b = p[i1], c = p[i2]
      if (cr(a, b, c) <= 1e-9) continue
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && cr(a, b, p[j]) >= 0 && cr(b, c, p[j]) >= 0 && cr(c, a, p[j]) >= 0)) continue
      out.push([i0, i1, i2]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) idx.splice(0, 1)
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

type Ring = V3[]
const R = (pts: XY[], z: number): Ring => pts.map(([x, y]) => [x, y, z])
/** Expand a ring away from its centroid by d metres (for bands). */
function grow(r: Ring, d: number): Ring {
  const cx = r.reduce((a, p) => a + p[0], 0) / r.length, cy = r.reduce((a, p) => a + p[1], 0) / r.length
  return r.map(([x, y, z]) => { const l = Math.hypot(x - cx, y - cy) || 1; return [x + ((x - cx) / l) * d, y + ((y - cy) / l) * d, z] })
}
const lerpRing = (a: Ring, b: Ring, z: number): Ring => {
  const t = (z - a[0][2]) / (b[0][2] - a[0][2])
  return a.map((p, i) => [p[0] + (b[i][0] - p[0]) * t, p[1] + (b[i][1] - p[1]) * t, z])
}
/** Cap any simple ring (planar or not) with ear clipping in plan. */
function capRing(p: Part, r: Ring, up = true) {
  const plan = r.map(([x, y]) => [x, y] as XY)
  const flip = area(plan) < 0
  for (const [i, j, k] of earcut(flip ? [...plan].reverse() : plan)) {
    const I = flip ? r.length - 1 - i : i, J = flip ? r.length - 1 - j : j, K = flip ? r.length - 1 - k : k
    if (up) p.tri(r[I], r[J], r[K]); else p.tri(r[I], r[K], r[J])
  }
}
/** A bold band round a shaft between two rings, standing out d. */
function band(p: Part, a: Ring, b: Ring, z: number, h: number, d: number) {
  const lo = grow(lerpRing(a, b, z), d), hi = grow(lerpRing(a, b, z + h), d)
  p.loft([lo, hi]); capRing(p, hi, true); capRing(p, lo, false)
}
/** The OSM outline as a base block, with its top cap in `top`. */
function base(walls: Part, top: Part, plan: XY[], h: number) {
  const c = ccw(plan)
  walls.loft([R(c, 0), R(c, h)])
  capRing(top, R(c, h), true)
}

// ===========================================================================
// Duo 1: a tapering, leaning shaft to the kink at 128 m, then the canted top
// block with its sharp sloping top.
async function duo1() {
  const glassP = new Part(), top = new Part(), bands = new Part(), roofTop = new Part(), lobby = new Part(), podTop = new Part()
  base(lobby, podTop, DUO1, 10.5) // above the slab where it rises under the -x end
  const K = 128
  const foot = R([[-42, -19.5], [28, -21.5], [31, 25], [-26, 14.5]], 0)
  const kink = R([[-32, -29.5], [28, -31.5], [31, 15], [-16, 4.5]], K)
  glassP.loft([foot, kink])
  band(bands, foot, kink, 45, 1.4, 0.45)
  band(bands, foot, kink, 88, 1.4, 0.45)
  // the top block: overhangs -y at its foot, canted back towards +y
  const b0 = R([[-32, -35.5], [28, -37.5], [31, 16], [-16, 5.5]], K)
  // (its two horizontal edges are parallel, so the sloping top is one plane)
  const b1: Ring = [[-10, -12.5, 180], [26, -14.3, 180], [28, 22, 159.5], [-8, 23.8, 159.5]]
  top.loft([b0, b1])
  capRing(bands, b0, false) // the soffit of the overhang (and the shaft's top)
  capRing(roofTop, b1, true) // the sloping glass top
  await save('paris-tour-duo-1', 'Tour Duo 1', [
    { part: glassP, material: windowVariant(2, 0xa6bacb) },
    { part: top, material: windowVariant(3, 0xbccbd7) },
    { part: bands, material: finish('duo-pattern', 0xdfe5e8) },
    { part: roofTop, material: PALETTE.glass },
    { part: lobby, material: { ...PALETTE.entrance, color: 0x8d9aa4 } },
    { part: podTop, material: PALETTE.roof },
  ], { bearing: BEARING, elevation: 0, anchor: [48.8247451, 2.3831296], height: 180 })
}

// ===========================================================================
// Duo 2: the podium, the bronze end, the glass body stepping back from Duo 1
// with planted ledges, the glazed top floors and the dark roof plate.
async function duo2() {
  const glassP = new Part(), bronze = new Part(), bands = new Part(), green = new Part(), lobby = new Part(), plate = new Part()
  // podium: the OSM outline to 15 m, a lobby band and a pale band, planted on top
  const pod = ccw(DUO2)
  lobby.loft([R(pod, 0), R(pod, 15)])
  bands.loft([grow(R(pod, 9.5), 0.4), grow(R(pod, 11), 0.4)])
  capRing(bands, grow(R(pod, 11), 0.4), true); capRing(bands, grow(R(pod, 9.5), 0.4), false)
  capRing(green, R(pod, 15), true)
  // the tower's plan between x0 and x1 (its +y side follows the outline)
  const yTop = (x: number) => (x >= -1.4 ? 13.9 + ((x + 1.4) * 6.9) / 30.3 : 6.5 + ((x + 33.5) * 7.4) / 32.1)
  const yBot = (x: number) => -13.6 - ((x + 41) * 1.4) / 58
  const plan = (x0: number, x1: number, inset = 0): XY[] => {
    const pts: XY[] = x0 <= -40 ? [[-41 + inset, -13.6 + inset]] : [[x0 + inset, yBot(x0) + inset]]
    pts.push([x1 - inset, yBot(x1) + inset], [x1 - inset, yTop(x1) - inset])
    if (x1 > -1.4 && x0 < -1.4) pts.push([-1.4, yTop(-1.4) - inset])
    if (x0 <= -40) pts.push([-33.5 + inset, 6.5 - inset]); else pts.push([x0 + inset, yTop(x0) - inset])
    return pts
  }
  const XB = -25 // the bronze end runs to here
  const TIERS: [number, number, number][] = [[0, 69, 17], [69, 88, 9.6], [88, 101, 4]]
  for (const [z0, z1, x1] of TIERS) {
    const g = plan(XB, x1)
    glassP.loft([R(g, Math.max(z0, 15)), R(g, z1)])
    capRing(green, R(g, z1), true) // the planted ledge
  }
  const br = plan(-41, XB)
  bronze.loft([R(br, 15), R(br, 101)])
  capRing(bronze, R(br, 101), true)
  // the wavy glass: a few bold stepped bands
  const g1 = plan(XB, 17)
  ;[[27, 0.5], [40, 0.9], [53, 0.5], [78, 0.9]].forEach(([z, d]) => {
    const g = z < 69 ? g1 : plan(XB, 9.6)
    band(bands, R(g, z), R(g, z + 1), z, 1.4, d)
  })
  // the glazed top floors, set back, and the roof plate
  const t = plan(-39, 2, 1.5)
  glassP.loft([R(t, 101), R(t, 118)])
  const pl = plan(-41, 2).map(([x, y]) => [x < -20 ? x - 5 : x + 4, y < 0 ? y - 3 : y + 3] as XY)
  const p0 = R(pl, 118), p1 = R(pl, 122)
  plate.loft([p0, p1]); capRing(plate, p1, true); capRing(plate, p0, false)
  await save('paris-tour-duo-2', 'Tour Duo 2', [
    { part: glassP, material: windowVariant(2, 0xb4c1ca) },
    { part: bronze, material: finish('duo-bronze', 0xa38a6c) },
    { part: bands, material: finish('duo-pattern', 0xdfe5e8) },
    { part: green, material: finish('duo-planting', 0x8ea377) },
    { part: lobby, material: { ...PALETTE.entrance, color: 0x8d9aa4 } },
    { part: plate, material: finish('duo-roof-plate', 0x55595e) },
  ], { bearing: BEARING, elevation: 0, anchor: [48.8252236, 2.3823699], height: 122 })
}

if (import.meta.main) {
  await duo1()
  await duo2()
}
