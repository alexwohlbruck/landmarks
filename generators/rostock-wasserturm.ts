/**
 * Wasserturm Rostock, Blücherstraße 43, Rostock: original procedural
 * geometry, CC0-1.0, no textures.  bun generators/rostock-wasserturm.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-wasserturm.glb, the low model;
 * - models/rostock-wasserturm.detail.glb: the zigzag and spiral glazed
 *   stripes at their real count and width, the diamond lattice of the two
 *   friezes, the green glazed string courses, the arcade's corbels, the
 *   slit windows of the shaft, the lancets' slits and the arches' roll
 *   mouldings, the turrets' rings and the big turret's lancets, the
 *   griffin on the shield, the buttress pediments, the weathervane.
 *
 * Frame: x east, y north, z up, metres; bearing 0 (the tower is round, so
 * the model keeps north up and places its turrets at their OSM azimuths).
 * Anchor lng 12.142326, lat 54.077311: the centroid of OSM way/33842736.
 *
 * One building: the city water tower of 1903, a tapering round brick shaft
 * on a low polygonal stone plinth with seven buttresses under a skirt of
 * green glazed tiles, carrying a wider heptagonal crown (the casing of the
 * 800 m3 steel tank) corbelled out on a pale pointed arcade. Seven round
 * turrets with copper spires stand at the crown's corners, one bigger and
 * taller than the rest (with the weathervane); between them the faces carry
 * tall pointed blind arches with a roundel over three lancets, under stepped
 * merlons with copper copings. Glazed (dark) bricks draw spiral stripes on
 * the lower shaft and vertical zigzags above; two diamond-lattice friezes
 * ring the shaft, the lower one broken on the street side by the city arms
 * (the upright griffin, dated 1903).
 *
 * Identity, in order: the crown of seven copper-spired turrets with the one
 * taller spire; the heptagonal crown wider than the shaft, on its pale
 * arcade; the big grey blind arches with roundels; the tapering red shaft
 * with its dark zigzags; the lattice frieze with the blue shield.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/33842736 (outline,
 *    man_made=water_tower, KVL HRO cadastre: the plinth, 9.9 m out between
 *    buttresses, buttresses to 12.2 m), parts way/233538583 (shaft, r 9.16,
 *    height 40), way/233538584-590 (turrets at r 9.0-9.4, azimuths 6, 58,
 *    108, 159, 212, 261 and 314 degrees; small ones height 46.5, roof 4.5;
 *    the big one at 261: height 49, roof 7), way/1432322171-177 (the seven
 *    stone buttresses, 4 m).
 *  - Orthophoto and surface model, © GeoBasis-DE/M-V 2024 (DOP 20 cm,
 *    WMS https://www.geodaten-mv.de/dienste/adv_dop; DOM1 and DGM, WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs and .../dgm_wcs): flown
 *    while the tower stood wrapped in scaffolding (2018-2024), so the
 *    orthophoto and most of the surface model show the scaffold's roof
 *    (about 47 m over the ground). One reading is the tower's own: the big
 *    spire pokes through the scaffold at azimuth 266, its 1 m cell 50.6 m
 *    over the bare earth there (52.8 over the box's lowest point, ground
 *    2.2). The 1 m cells under-read a spire's tip, so 50.6 is a floor for
 *    the big spire. The ground round the plinth is flat within 0.8 m.
 *  - Photos (Wikimedia Commons, licences checked with the Commons API):
 *    Artessa, "Wasserturm Rostock 2024-2.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Wasserturm_Rostock_2024-2.jpg
 *      (after the restoration, telephoto from the south-west: the crown's
 *      proportions and the turrets' size, scaled from its width; bright
 *      red brick, light patina);
 *    Artessa, "Wasserturm Rostock 2024-1.JPG", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Wasserturm_Rostock_2024-1.JPG
 *      (the restored crown, scaffold still round the shaft);
 *    An-d, "Wasserturm Rostock.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Wasserturm_Rostock.jpg
 *      (street side, from the west-north-west: the arms, the plinth's tile
 *      skirt and buttress gables);
 *    Oberlausitzerin64, "Rostock Wasserturm 1.jpg" and "... 2.jpg",
 *      CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Rostock_Wasserturm_1.jpg
 *      (the zigzags, the slit windows, the turrets' corbel cones);
 *    JohnMiIIer88, "Wasserturm, Rostock, Blücherstraße 43.jpg", CC BY-SA
 *      3.0, https://commons.wikimedia.org/wiki/File:Wasserturm,_Rostock,_Bl%C3%BCcherstra%C3%9Fe_43.jpg
 *      (from Herweghstraße: the whole crown and shaft);
 *    Uwe Barghaan, "Rostock Wasserturm.jpg", CC BY 3.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Wasserturm.jpg
 *      (the whole tower with its plinth, from the street: the vertical
 *      proportions ground - frieze - crown);
 *    Leonhard Lenz, "Rostock water tower 02.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock_water_tower_02.jpg
 *      (close view of the crown, arcade and frieze before the restoration);
 *    Dottoressa2, "Wasserturm Rostock 2021.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Wasserturm_Rostock_2021.jpg
 *      (the scaffold, to read the 2024 surface model).
 *  - Look-only: A.Savin, "Rostock asv2018-05 img58 water tower.jpg"
 *    (Free Art License, not on the evidence list): looked at, not used.
 *  - Published: de.wikipedia.org/wiki/Wasserturm_Rostock (1903, stone
 *    plinth, round tapering shaft, glazed stripes rising obliquely then in
 *    zigzags, cross-pattern frieze with the arms, round-arched arcades to
 *    the widened tank storey, seven copper-roofed turrets, six gables with
 *    pointed blind niches); Nordkurier 2024 (roof about 40 m up; the
 *    turrets' copper caps "a good 4 m" tall, set back in May 2024).
 *
 * Heights, z = 0 the ground (flat round the tower):
 *  - measured: the big spire's tip at least 50.6 m (surface model, above);
 *  - published: the crown's roof about 40 m (Nordkurier 2024); OSM's small
 *    spire tips 46.5, big spire 49 (untagged source);
 *  - from the photos: every height was first scaled from Artessa's 2024
 *    telephoto view by the crown's width (19.6 m across the turrets: OSM's
 *    turret circle, 9.0 m, plus the turrets' own radius) and carried down
 *    to the ground by Barghaan's whole-tower view, then the whole model was
 *    stretched by 3% (HS) so the big spire clears the surface model's 50.6
 *    m. After the stretch: plinth 6.2, tile skirt to 8.4; lower frieze
 *    14.8-16.3; upper frieze 27.4-28.2; arcade 29.5-31.5; crown walls to
 *    39.4 (roof inside at 38.7); merlons stepping up to 43.0 at each face's
 *    centre; turret tops 42.3, small spire tips 47.8; big turret top 43.4,
 *    its spire 51.1, the vane to 52.7; the big turret's corbel cone down to
 *    23.1; the blind arches 32.3-39.9, 3.1 m wide, with a roundel of 1.1 m
 *    radius over three lancets. Radii (not stretched): the shaft 9.3 at
 *    the skirt, 8.75 at the lower frieze, 8.1 under the upper one; the
 *    crown heptagon's apothem 8.45; the turrets on a 9.0 m circle, 0.82 m
 *    (small) and 1.18 m (big) in radius, measured against the crown's width
 *    in Artessa's photo (OSM draws them 1.05 and 1.37);
 *  - estimated: the plinth's portals (round-headed, one per face between
 *    buttresses; Barghaan shows three), the buttresses' gables, the glazed
 *    stripes (21 zigzag lines round the shaft, 1.35 m per zig, and 21
 *    spirals rising at about 57 degrees, counted on the street side and
 *    repeated; 42 of each, alternately thinner, in the detail model), the
 *    slit windows' layout away from the street side, the arcade's four
 *    arches per face (photos show four or five).
 *
 * Doubts: apart from the big spire, the surface model is no help
 * (scaffold), so the heights rest on the photos, the published 40 m roof
 * and the one spire reading; they should hold to a few percent. Wikipedia
 * counts six gables for seven faces; no photo shows which face differs, so
 * all seven are drawn alike. The arms' griffin is gold on blue: the shield
 * is blue, the griffin drawn pale. The two lattice friezes are drawn as a
 * dark glazed band (pale diamond lattice in the detail model). No night
 * photo was found on Commons or Openverse: nothing is floodlit; only the
 * plinth's portals and (detail) the shaft's slit windows glow.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { face, along } from './phl-independence-hall'
import { saveLods } from './rostock-rathaus'

type XY = [number, number]
type Layer = { part: Part; material: MaterialSpec }

const D2R = Math.PI / 180
/** A point at compass azimuth az (degrees), radius r, height z. */
const P = (az: number, r: number, z: number): V3 => [r * Math.sin(az * D2R), r * Math.cos(az * D2R), z]
const radial = (az: number): V3 => [Math.sin(az * D2R), Math.cos(az * D2R), 0]

// ------------------------------------------------------------------ the plan
const TURRET_AZ = Array.from({ length: 7 }, (_, k) => 5.3 + (k * 360) / 7) // 5, 57, 108, 160, 211, 262, 314
const BIG = 5 // the big turret, at 262 degrees
const STREET_FACE = 5 // the face between turrets 5 and 6, at 288: the arms below it
const A = 8.45 // the crown heptagon's apothem
const RV = A / Math.cos(Math.PI / 7) // its corner radius, 9.21
const RT = 9.0 // the turrets' circle (OSM 9.0-9.4)
const RT_SMALL = 0.82, RT_BIG = 1.18

// the shaft: (radius, z)
const SHAFT: XY[] = [[9.3, 7.6], [9.1, 9.6], [8.75, 15.1], [8.1, 26.6]]
const rShaft = (z: number) => {
  for (let i = 0; i + 1 < SHAFT.length; i++) {
    const [r0, z0] = SHAFT[i], [r1, z1] = SHAFT[i + 1]
    if (z <= z1 || i + 2 === SHAFT.length) return r0 + ((r1 - r0) * (z - z0)) / (z1 - z0)
  }
  return SHAFT[0][0]
}
const PLINTH = 6.0, SKIRT_TOP = 8.2
const FRIEZE_L: XY = [14.4, 15.8], FRIEZE_U: XY = [26.6, 27.4]
const ARC0 = 28.6, ARC1 = 30.6, COURSE = 0.25, WALL = 38.3
const TOP_SMALL = 41.1, TIP_SMALL = 46.4, TOP_BIG = 42.1, TIP_BIG = 49.6
/** The height stretch applied to everything at the end (see the header). */
const HS = 1.03

/**
 * A surface of revolution from a (radius, z) profile, smooth round the axis
 * and creased at every profile point (each band keeps its own normal).
 */
function lathe(p: Part, prof: XY[], seg: number, a0 = 0, cx = 0, cy = 0) {
  for (let i = 0; i + 1 < prof.length; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
    const l = Math.hypot(z1 - z0, r1 - r0) || 1, nr = (z1 - z0) / l, nz = -(r1 - r0) / l
    for (let k = 0; k < seg; k++) {
      const a = a0 + (k * 360) / seg, b = a0 + ((k + 1) * 360) / seg
      const Q = (az: number, r: number, z: number): V3 => { const q = P(az, r, z); return [q[0] + cx, q[1] + cy, z] }
      const N = (az: number): V3 => { const d = radial(az); return [d[0] * nr, d[1] * nr, nz] }
      const A0 = Q(a, r0, z0), B0 = Q(b, r0, z0), A1 = Q(a, r1, z1), B1 = Q(b, r1, z1)
      if (r0 > 1e-6) p.tri(A0, A1, B0, undefined, undefined, undefined, [N(a), N(a), N(b)])
      if (r1 > 1e-6) p.tri(B0, A1, B1, undefined, undefined, undefined, [N(b), N(a), N(b)])
    }
  }
}
/** A flat disc closing a lathe at height z. */
function disc(p: Part, r: number, z: number, seg: number, up: boolean, a0 = 0, cx = 0, cy = 0) {
  for (let k = 0; k < seg; k++) {
    const a = a0 + (k * 360) / seg, b = a0 + ((k + 1) * 360) / seg
    const q = (az: number): V3 => { const t = P(az, r, z); return [t[0] + cx, t[1] + cy, z] }
    face(p, [[cx, cy, z], q(a), q(b)], [0, 0, up ? 1 : -1])
  }
}
/** A box on wall a→b: s along it, z up, d out from it (all five visible faces). */
function boxOn(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, bottom = false) {
  const { P: W, n, u } = along(a, b)
  const N: V3 = [n[0], n[1], 0], U: V3 = [u[0], u[1], 0]
  face(p, [W(s0, z0, d1), W(s1, z0, d1), W(s1, z1, d1), W(s0, z1, d1)], N)
  face(p, [W(s0, z0, d0), W(s1, z0, d0), W(s1, z1, d0), W(s0, z1, d0)], [-N[0], -N[1], 0])
  face(p, [W(s0, z0, d0), W(s0, z0, d1), W(s0, z1, d1), W(s0, z1, d0)], [-U[0], -U[1], 0])
  face(p, [W(s1, z0, d0), W(s1, z0, d1), W(s1, z1, d1), W(s1, z1, d0)], U)
  face(p, [W(s0, z1, d0), W(s0, z1, d1), W(s1, z1, d1), W(s1, z1, d0)], [0, 0, 1])
  if (bottom) face(p, [W(s0, z0, d0), W(s0, z0, d1), W(s1, z0, d1), W(s1, z0, d0)], [0, 0, -1])
}
/** A flat polygon (s, z) on wall a→b at `out`. */
function flat(p: Part, a: XY, b: XY, pts: XY[], out: number) {
  const { P: W, n } = along(a, b)
  face(p, pts.map(([s, z]) => W(s, z, out)), [n[0], n[1], 0])
}
/** A pointed (two-centred) arch outline centred c, half-width hw, from z0, apex at `apex`. */
function pointed(c: number, hw: number, z0: number, apex: number, seg = 5, k = 2): XY[] {
  // radius k*hw from the opposite springing point; springline where the arcs meet the apex
  const R = k * hw, rise = Math.sqrt(R * R - (R - hw) * (R - hw)), zs = apex - rise
  const pts: XY[] = [[c - hw, z0], [c + hw, z0], [c + hw, zs]]
  const t1 = Math.asin(rise / R)
  for (let i = 1; i <= seg; i++) { const t = (t1 * i) / seg; pts.push([c + hw - R + R * Math.cos(t), zs + R * Math.sin(t)]) }
  for (let i = seg - 1; i >= 0; i--) { const t = (t1 * i) / seg; pts.push([c - hw + R - R * Math.cos(t), zs + R * Math.sin(t)]) }
  return pts.filter((q, i, arr) => i === 0 || Math.hypot(q[0] - arr[i - 1][0], q[1] - arr[i - 1][1]) > 1e-6)
}
/** The ring round a pointed arch (half-width hw, springline zs): t thick, concentric with its arcs. */
function pointedRing(p: Part, a: XY, b: XY, c: number, hw: number, zs: number, t: number, out: number, seg = 5) {
  const R = 2 * hw
  const side = (rr: number, sgn: number) => {
    const t1 = Math.acos(hw / rr)
    return Array.from({ length: seg + 1 }, (_, i) => { const q = (t1 * i) / seg; return [c + sgn * (-hw + rr * Math.cos(q)), zs + rr * Math.sin(q)] as XY })
  }
  for (const sgn of [1, -1]) {
    const I = side(R, sgn), O = side(R + t, sgn)
    for (let i = 0; i < seg; i++) flat(p, a, b, [I[i], O[i], O[i + 1], I[i + 1]], out)
  }
}
/** The crown's face k (between turret k and k + 1): counter-clockwise from above, so `out` is outward. */
function crownFace(k: number, apo = A): [XY, XY] {
  const rv = apo / Math.cos(Math.PI / 7)
  const a = P(TURRET_AZ[(k + 1) % 7], rv, 0), b = P(TURRET_AZ[k], rv, 0)
  return [[a[0], a[1]], [b[0], b[1]]]
}
const heptagon = (apo: number) => Array.from({ length: 7 }, (_, k) => { const q = P(TURRET_AZ[k], apo / Math.cos(Math.PI / 7), 0); return [q[0], q[1]] as XY })
/** Walls of the crown heptagon (apothem apo) from z0 to z1. */
function heptWalls(p: Part, apo: number, z0: number, z1: number) {
  for (let k = 0; k < 7; k++) {
    const [a, b] = crownFace(k, apo)
    face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]] as V3[], [...radial(TURRET_AZ[k] + 360 / 14).slice(0, 2), 0] as V3)
  }
}
function heptCap(p: Part, apo: number, z: number, up: boolean) {
  const h = heptagon(apo)
  for (let k = 0; k < 7; k++) face(p, [[0, 0, z], [...h[k], z], [...h[(k + 1) % 7], z]] as V3[], [0, 0, up ? 1 : -1])
}

/** A glazed stripe on the shaft: a ribbon through (az, z) points, half-width w in metres along the circle. */
// The glazed ribbons stand clear of the faceted brick by 5 cm or more: in the
// detail model in pieces of at most 8 degrees (a chord sags 2.5 cm) 8 cm out,
// in the low one unsplit (sag up to 4.2 cm) 10 cm out, to keep its bytes.
let STRIPE_STEP = 8, STRIPE_OUT = 0.08
function stripe(p: Part, path: [number, number][], w: number, out = STRIPE_OUT) {
  const fine: [number, number][] = [path[0]]
  for (let i = 0; i + 1 < path.length; i++) {
    const [a0, z0] = path[i], [a1, z1] = path[i + 1], k = Math.max(1, Math.ceil(Math.abs(a1 - a0) / STRIPE_STEP))
    for (let j = 1; j <= k; j++) fine.push([a0 + ((a1 - a0) * j) / k, z0 + ((z1 - z0) * j) / k])
  }
  for (let i = 0; i + 1 < fine.length; i++) {
    const [a0, z0] = fine[i], [a1, z1] = fine[i + 1]
    const r0 = rShaft(z0) + out, r1 = rShaft(z1) + out
    const d0 = (w / r0) / D2R, d1 = (w / r1) / D2R
    const n = radial((a0 + a1) / 2)
    face(p, [P(a0 - d0, r0, z0), P(a0 + d0, r0, z0), P(a1 + d1, r1, z1), P(a1 - d1, r1, z1)], n)
  }
}

function build(detail: boolean): Layer[] {
  const brick = new Part(), dark = new Part(), pale = new Part(), patina = new Part(), win = new Part(), blue = new Part()
  const SEG = detail ? 56 : 42
  STRIPE_STEP = detail ? 8 : 360
  STRIPE_OUT = detail ? 0.08 : 0.1

  // ---------------------------------------------------------------- plinth and buttresses
  {
    // the plinth: a 14-sided ring through the buttresses' edges (OSM cadastre, 9.9 m out)
    const half = 6.7
    const ring: [number, number][] = [] // [az, r]
    for (const az of TURRET_AZ) ring.push([az - half, 9.9], [az + half, 9.9])
    const pts = ring.map(([az, r]) => P(az, r, 0))
    for (let i = 0; i < pts.length; i++) {
      const j = (i + 1) % pts.length, a = pts[i], b = pts[j]
      const n: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
      face(dark, [a, b, [b[0], b[1], PLINTH], [a[0], a[1], PLINTH]], n.map((v) => -v) as V3)
      // the green tile skirt above each face, up into the shaft
      const ta = P(ring[i][0], 9.1, SKIRT_TOP), tb = P(ring[j][0], 9.1, SKIRT_TOP)
      face(patina, [[a[0], a[1], PLINTH], [b[0], b[1], PLINTH], tb, ta], [-n[0], -n[1], 1.2])
    }
    // portals: a round-headed opening in each face between buttresses (Barghaan shows three)
    for (let k = 0; k < 7; k++) {
      const azA = TURRET_AZ[k] + half, azB = TURRET_AZ[(k + 1) % 7] - half + (k === 6 ? 360 : 0)
      const pa = P(azB, 9.9, 0), pb = P(azA, 9.9, 0)
      const a: XY = [pa[0], pa[1]], b: XY = [pb[0], pb[1]], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const hw = 0.8, zs = 3.2, seg = detail ? 10 : 6
      const arch: XY[] = [[L / 2 - hw, 0.9], [L / 2 + hw, 0.9]]
      for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; arch.push([L / 2 + hw * Math.cos(t), zs + hw * Math.sin(t)]) }
      flat(win, a, b, arch, 0.04)
      if (detail) {
        // a pale stone arch ring round it
        for (let i = 0; i < seg; i++) {
          const t0 = (Math.PI * i) / seg, t1 = (Math.PI * (i + 1)) / seg
          flat(pale, a, b, [[L / 2 + hw * Math.cos(t0), zs + hw * Math.sin(t0)], [L / 2 + (hw + 0.3) * Math.cos(t0), zs + (hw + 0.3) * Math.sin(t0)], [L / 2 + (hw + 0.3) * Math.cos(t1), zs + (hw + 0.3) * Math.sin(t1)], [L / 2 + hw * Math.cos(t1), zs + hw * Math.sin(t1)]], 0.06)
        }
        // a plinth cornice
        boxOn(pale, a, b, -0.05, L + 0.05, PLINTH - 0.35, PLINTH - 0.05, -0.1, 0.12, true)
      }
    }
    // the seven buttresses, under little tiled gables
    for (const az of TURRET_AZ) {
      const w = 1.15, r0 = 9.0, r1 = 12.2
      const d = radial(az), s: V3 = [d[1], -d[0], 0]
      const Q = (r: number, t: number, z: number): V3 => [d[0] * r + s[0] * t, d[1] * r + s[1] * t, z]
      // the gable end (stone) and the tile roof, its ridge running into the skirt
      const ridge = 7.9, o = 0.15
      face(dark, [Q(r1, -w, 0), Q(r1, w, 0), Q(r1, w, PLINTH), Q(r1, -w, PLINTH)], d)
      // the sides run up under the roof (they stopped at the eave, leaving a
      // gap under the roof's slope that showed the far side's back)
      {
        // the roof's two triangles in (r, t, z), as drawn below
        const RA: V3 = [r1 + o, w + o, PLINTH - 0.1], RB: V3 = [r1 + o, 0, ridge], RC: V3 = [8.9, 0, ridge + 0.4], RD: V3 = [8.9, w + o, PLINTH + 1.0]
        const onTri = (a: V3, b: V3, c: V3, r: number, t: number) => {
          const det = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
          const u = ((r - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (t - a[1])) / det, v = ((b[0] - a[0]) * (t - a[1]) - (r - a[0]) * (b[1] - a[1])) / det
          return { inside: u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6, z: a[2] + u * (b[2] - a[2]) + v * (c[2] - a[2]) }
        }
        const roofZ = (r: number, t: number) => { const p1 = onTri(RA, RB, RC, r, t); return (p1.inside ? p1.z : onTri(RA, RC, RD, r, t).z) - 0.03 }
        const tops: number[] = []
        for (let i = 0; i <= 6; i++) tops.push(r1 + ((r0 - r1) * i) / 6)
        for (const sg of [1, -1]) {
          const pts: V3[] = [Q(r0, sg * w, 0), Q(r1, sg * w, 0), ...tops.map((r) => Q(r, sg * w, roofZ(r, w)))]
          face(dark, pts, sg > 0 ? s : [-s[0], -s[1], 0])
        }
      }
      face(dark, [Q(r1, -w, PLINTH), Q(r1, w, PLINTH), Q(r1, 0, ridge)], d)
      face(patina, [Q(r1 + o, w + o, PLINTH - 0.1), Q(r1 + o, 0, ridge), Q(8.9, 0, ridge + 0.4), Q(8.9, w + o, PLINTH + 1.0)], [s[0], s[1], 1])
      face(patina, [Q(r1 + o, -w - o, PLINTH - 0.1), Q(r1 + o, 0, ridge), Q(8.9, 0, ridge + 0.4), Q(8.9, -w - o, PLINTH + 1.0)], [-s[0], -s[1], 1])
      face(patina, [Q(r1 + o, -w - o, PLINTH - 0.1), Q(r1 + o, 0, ridge), Q(r1 + o, w + o, PLINTH - 0.1)], d)
      if (detail) {
        // the pale stone pediment with its relief roundel
        const pd: V3 = [d[0] * 0.05, d[1] * 0.05, 0]
        const add = (q: V3): V3 => [q[0] + pd[0], q[1] + pd[1], q[2]]
        face(pale, [add(Q(r1, -0.8, PLINTH + 0.2)), add(Q(r1, 0.8, PLINTH + 0.2)), add(Q(r1, 0, ridge - 0.45))], d)
        face(pale, [add(Q(r1, -w, PLINTH - 0.5)), add(Q(r1, w, PLINTH - 0.5)), add(Q(r1, w, PLINTH - 0.1)), add(Q(r1, -w, PLINTH - 0.1))], d)
      }
    }
  }

  // ---------------------------------------------------------------- the shaft
  lathe(brick, [[9.3, PLINTH + 0.6], ...SHAFT.filter(([, z]) => z < FRIEZE_L[0]), [rShaft(FRIEZE_L[0]), FRIEZE_L[0]]], SEG)
  lathe(brick, [[rShaft(FRIEZE_L[1]), FRIEZE_L[1]], [rShaft(FRIEZE_U[0]), FRIEZE_U[0]]], SEG)
  // the two lattice friezes, a little proud
  const frieze = (z0: number, z1: number, out: number) => {
    const r0 = rShaft(z0) + out, r1 = rShaft(z1) + out
    lathe(dark, [[r0 - out, z0], [r0, z0], [r1, z1], [r1 - out, z1]], SEG)
    if (detail) {
      // green glazed edge courses and the dark diamond lattice
      lathe(patina, [[r0 - 0.02, z0 - 0.14], [r0 + 0.04, z0 - 0.14], [r0 + 0.04, z0], [r0, z0]], SEG)
      lathe(patina, [[r1, z1], [r1 + 0.04, z1], [r1 + 0.04, z1 + 0.14], [r1 - 0.02, z1 + 0.14]], SEG)
      const n = Math.round((2 * Math.PI * r0) / ((z1 - z0) * 0.7)), dz = z1 - z0
      for (let i = 0; i < n; i++) {
        const a = (i * 360) / n, da = 360 / n
        for (const dir of [1, -1]) stripe(pale, [[a, z0 + 0.04], [a + (dir * da) / 2, z0 + dz / 2], [a, z1 - 0.04]].map(([az, z]) => [az, z] as [number, number]), 0.07, out + 0.02)
      }
    }
  }
  frieze(FRIEZE_L[0], FRIEZE_L[1], 0.1)
  frieze(FRIEZE_U[0], FRIEZE_U[1], 0.1)

  // the glazed stripes: spirals below the lower frieze, zigzags above it
  {
    const N = 21, w = detail ? 0.17 : 0.22, P0 = 2.7, amp = 11.5
    for (let i = 0; i < N; i++) {
      const a0 = 3 + (i * 360) / N
      // spirals, rising at about 50 degrees
      const sp: [number, number][] = []
      for (let z = SKIRT_TOP - 0.2; z <= FRIEZE_L[0] - 0.05; z += detail ? 0.6 : 1.2) sp.push([a0 + ((z - SKIRT_TOP) / rShaft(z) / D2R) * 0.62, z])
      sp.push([a0 + ((FRIEZE_L[0] - 0.05 - SKIRT_TOP) / rShaft(FRIEZE_L[0]) / D2R) * 0.62, FRIEZE_L[0] - 0.05])
      stripe(dark, sp, w)
      if (detail) {
        const sp2 = sp.map(([az, z]) => [az + 360 / N / 2, z] as [number, number])
        stripe(dark, sp2, w * 0.7)
      }
      // zigzags, each line running up the shaft
      const zz: [number, number][] = []
      const zA = FRIEZE_L[1] + 0.1, zB = FRIEZE_U[0] - 0.1
      for (let z = zA, j = 0; z < zB; z += P0 / 2, j++) zz.push([a0 + (j % 2 ? amp : 0), Math.min(z, zB)])
      const last = zz[zz.length - 1]
      if (last[1] < zB) { const t = (zB - last[1]) / (P0 / 2); zz.push([last[0] + (zz.length % 2 ? 1 : -1) * amp * t, zB]) }
      stripe(dark, zz, w * (detail ? 1 : 1.15))
      if (detail) stripe(dark, zz.map(([az, z]) => [az + 360 / N / 2, z] as [number, number]), w * 0.6)
    }
  }

  // the slit windows of the shaft (detail): two rows, staggered
  if (detail) {
    for (const [z0, z1, off] of [[10.6, 11.9, 0], [19.8, 21.1, 360 / 16], [22.6, 23.6, 0]] as [number, number, number][])
      for (let i = 0; i < 8; i++) {
        const az = 20 + off + (i * 360) / 8, r = rShaft(z0) + 0.02, r1 = rShaft(z1) + 0.02, d = (0.13 / r) / D2R
        face(win, [P(az - d, r, z0), P(az + d, r, z0), P(az + d, r1, z1), P(az - d, r1, z1)], radial(az))
      }
  }

  // the arms: a framed blue shield on the street side, breaking the lower frieze
  {
    const az = TURRET_AZ[STREET_FACE] + 360 / 14, d = radial(az), s: V3 = [d[1], -d[0], 0]
    const r = rShaft(15.3)
    const Q = (t: number, z: number, o: number): V3 => [d[0] * (r + o) + s[0] * t, d[1] * (r + o) + s[1] * t, z]
    const fw = 1.3, z0 = 13.5, z1 = 17.3
    face(dark, [Q(-fw, z0, 0.2), Q(fw, z0, 0.2), Q(fw, z1, 0.2), Q(-fw, z1, 0.2)], d)
    face(dark, [Q(-fw, z1, -0.1), Q(-fw, z1, 0.2), Q(fw, z1, 0.2), Q(fw, z1, -0.1)], [0, 0, 1])
    face(dark, [Q(-fw, z0, -0.2), Q(-fw, z0, 0.2), Q(-fw, z1, 0.2), Q(-fw, z1, -0.2)], [-s[0], -s[1], 0])
    face(dark, [Q(fw, z0, -0.2), Q(fw, z0, 0.2), Q(fw, z1, 0.2), Q(fw, z1, -0.2)], s)
    face(dark, [Q(-fw, z0, -0.2), Q(fw, z0, -0.2), Q(fw, z0, 0.2), Q(-fw, z0, 0.2)], [0, 0, -1])
    // the heater shield
    const sh: XY[] = [[-1.0, 16.9], [-1.0, 15.2]]
    const n = detail ? 8 : 4
    for (let i = 1; i < n; i++) { const t = i / n; sh.push([-1.0 * Math.cos((t * Math.PI) / 2), 15.2 - 1.3 * Math.sin((t * Math.PI) / 2)]) }
    sh.push([0, 13.85])
    for (let i = n - 1; i >= 1; i--) { const t = i / n; sh.push([1.0 * Math.cos((t * Math.PI) / 2), 15.2 - 1.3 * Math.sin((t * Math.PI) / 2)]) }
    sh.push([1.0, 15.2], [1.0, 16.9])
    face(blue, sh.map(([t, z]) => Q(t, z, 0.24)), d)
    if (detail) {
      // the upright griffin as a bold pale silhouette, the date scroll over it
      const griffin: XY[][] = [
        [[-0.3, 14.3], [0.05, 14.3], [0.25, 15.3], [0.1, 15.9], [-0.15, 15.7], [-0.2, 15.0]], // body and legs
        [[0.1, 15.9], [0.3, 16.25], [0.15, 16.45], [-0.05, 16.2]], // head
        [[0.1, 15.4], [0.75, 16.4], [0.7, 15.6], [0.2, 15.0]], // wing
        [[-0.3, 14.5], [-0.65, 14.9], [-0.6, 15.3], [-0.25, 14.9]], // tail
      ]
      for (const g of griffin) face(pale, g.map(([t, z]) => Q(t, z, 0.27)), d)
      face(pale, [Q(-0.8, 16.55, 0.27), Q(0.8, 16.55, 0.27), Q(0.8, 16.8, 0.27), Q(-0.8, 16.8, 0.27)], d)
    }
  }

  // ---------------------------------------------------------------- the transition: bands and arcade
  {
    const r0 = rShaft(FRIEZE_U[1])
    lathe(pale, [[r0, FRIEZE_U[1]], [8.35, FRIEZE_U[1]], [8.35, 28.1], [8.3, 28.1]], SEG) // stone band
    lathe(dark, [[8.3, 28.1], [8.3, ARC0]], SEG) // dark glazed band under the arcade
    // the arcade storey: the crown heptagon from ARC0, pale with dark pointed openings
    heptWalls(pale, A, ARC0, ARC1)
    heptCap(dark, A, ARC0, false)
    for (let k = 0; k < 7; k++) {
      const [a, b] = crownFace(k), L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = 4, span = L - 2 * 1.2, w = span / n
      for (let i = 0; i < n; i++) {
        const c = 1.2 + w * (i + 0.5)
        flat(dark, a, b, pointed(c, w * 0.32, ARC0 + 0.25, ARC1 - 0.35, detail ? 4 : 2), 0.03)
        if (detail) {
          // corbels under the piers between the arches
          if (i > 0) boxOn(dark, a, b, c - w / 2 - 0.16, c - w / 2 + 0.16, ARC0 - 0.55, ARC0, -0.2, 0.12, true)
          // the arches' pale rings
          pointedRing(pale, a, b, c, w * 0.32, ARC1 - 0.35 - w * 0.32 * Math.sqrt(3), w * 0.12, 0.06, 3)
        }
      }
    }
    // the green glazed course over the arcade
    heptWalls(patina, A + 0.12, ARC1, ARC1 + COURSE)
    heptCap(patina, A + 0.12, ARC1 + COURSE, true)
    heptCap(patina, A + 0.12, ARC1, false)
  }

  // ---------------------------------------------------------------- the crown
  {
    const Z0 = ARC1 + COURSE
    heptWalls(brick, A, Z0, WALL)
    heptCap(pale, A, WALL - 0.7, true) // the flat (concrete) roof inside the parapet
    for (let k = 0; k < 7; k++) {
      const [a, b] = crownFace(k), L = Math.hypot(b[0] - a[0], b[1] - a[1]), c = L / 2
      // the parapet's inner face and top, round the roof
      const { P: W, n } = along(a, b)
      face(brick, [W(0, WALL - 0.7, -0.5), W(L, WALL - 0.7, -0.5), W(L, WALL, -0.5), W(0, WALL, -0.5)], [-n[0], -n[1], 0])
      // the stepped merlons with copper copings: centre, then two steps down each side
      const merlons: [number, number, number][] = [[0, 0.7, 41.7], [1.5, 0.45, 40.4], [2.6, 0.42, 39.3]]
      for (const [m, hw, top] of merlons) for (const sg of m === 0 ? [1] : [1, -1]) {
        const s0 = c + sg * m - hw, s1 = c + sg * m + hw
        boxOn(brick, a, b, s0, s1, WALL, top, -0.5, 0)
        boxOn(patina, a, b, s0 - 0.08, s1 + 0.08, top, top + 0.22, -0.58, 0.08, true)
        if (detail && m === 0) {
          // the two slits through the centre merlon
          for (const t of [-0.2, 0.2]) flat(dark, a, b, [[c + t - 0.06, top - 1.4], [c + t + 0.06, top - 1.4], [c + t + 0.06, top - 0.4], [c + t - 0.06, top - 0.4]], 0.03)
        }
      }
      // the copings along the parapet between merlons
      boxOn(patina, a, b, 0.6, L - 0.6, WALL, WALL + 0.12, -0.55, 0.06)

      // the blind arch: a grey pointed niche, a roundel over three lancets
      const hw = 1.55, sill = 31.4, apex = 38.7
      flat(pale, a, b, pointed(c, hw, sill, apex, detail ? 8 : 5, 2), 0.03)
      // brick tracery: the roundel's ring and the bars between the lancets
      const cz = 37.0, cr = 1.12, seg = detail ? 16 : 10, bw = detail ? 0.13 : 0.17
      for (let i = 0; i < seg; i++) {
        const t0 = (2 * Math.PI * i) / seg, t1 = (2 * Math.PI * (i + 1)) / seg
        flat(brick, a, b, [[c + cr * Math.cos(t0), cz + cr * Math.sin(t0)], [c + (cr + bw) * Math.cos(t0), cz + (cr + bw) * Math.sin(t0)], [c + (cr + bw) * Math.cos(t1), cz + (cr + bw) * Math.sin(t1)], [c + cr * Math.cos(t1), cz + cr * Math.sin(t1)]], 0.06)
      }
      const lw = 0.36 // lancet half-width
      for (const lc of [-0.98, 0, 0.98]) {
        const top = lc === 0 ? 35.7 : 35.3
        // the brick between and round the lancets, as bars with pointed heads over them
        if (lc !== 0) flat(brick, a, b, [[c + lc / 2 - bw, sill], [c + lc / 2 + bw, sill], [c + lc / 2 + bw, top - 0.5], [c + lc / 2 - bw, top - 0.5]], 0.06)
        pointedRing(brick, a, b, c + lc, lw, top - lw * Math.sqrt(3), bw, 0.06, detail ? 4 : 2)
        if (detail) {
          // the slit in each lancet
          flat(win, a, b, [[c + lc - 0.08, sill + 0.6], [c + lc + 0.08, sill + 0.6], [c + lc + 0.08, top - 0.7], [c + lc - 0.08, top - 0.7]], 0.08)
        }
      }
      // a brick bar under the roundel, across the lancet heads
      flat(brick, a, b, [[c - 1.4, 35.75], [c + 1.4, 35.75], [c + 1.4, 35.75 + bw], [c - 1.4, 35.75 + bw]], 0.06)
      if (detail) {
        // the roll moulding round the arch, in dark glazed brick
        pointedRing(dark, a, b, c, hw, apex - hw * Math.sqrt(3), 0.18, 0.1, 8) // clear of the copings
        // green glazed courses across the face at the sill and at the springing
        boxOn(patina, a, b, 0.5, c - hw - 0.1, 35.0, 35.15, 0, 0.06)
        boxOn(patina, a, b, c + hw + 0.1, L - 0.5, 35.0, 35.15, 0, 0.06)
        boxOn(patina, a, b, 0.5, L - 0.5, sill - 0.2, sill, 0, 0.1)
      }
    }
  }

  // ---------------------------------------------------------------- the turrets
  for (let k = 0; k < 7; k++) {
    const big = k === BIG, az = TURRET_AZ[k], c = P(az, RT, 0), cx = c[0], cy = c[1]
    const r = big ? RT_BIG : RT_SMALL, seg = detail ? 16 : 10
    const top = big ? TOP_BIG : TOP_SMALL, tip = big ? TIP_BIG : TIP_SMALL
    const foot = big ? 24.1 : ARC0, coneTip = big ? 22.4 : 26.9
    // the corbel cone under the turret, in dark glazed brick and stone
    lathe(dark, [[0.15, coneTip], [r * 0.55, foot - (foot - coneTip) * 0.45], [r, foot]], seg, 0, cx, cy)
    disc(dark, 0.15, coneTip, seg, false, 0, cx, cy)
    // the shaft, with a cornice under the spire
    lathe(brick, [[r, foot], [r, top - 0.55], [r + 0.15, top - 0.35], [r + 0.15, top]], seg, 0, cx, cy)
    // green rings level with the crown's course and part way up
    for (const z of big ? [ARC1, 34.5, 39.0] : [ARC1, 35.0]) lathe(patina, detail ? [[r, z], [r + 0.08, z], [r + 0.08, z + 0.25], [r, z + 0.25]] : [[r + 0.08, z], [r + 0.08, z + 0.25], [r, z + 0.25]], seg, 0, cx, cy)
    if (detail) {
      // more rings, and on the big turret a stage of lancet slits under the cornice
      for (const z of big ? [26.0, 28.0, 31.5, 37.0] : [32.5, 38.5]) lathe(dark, [[r, z], [r + 0.05, z], [r + 0.05, z + 0.18], [r, z + 0.18]], seg, 0, cx, cy)
      if (big) for (let i = 0; i < 6; i++) {
        const t = (i * 360) / 6 + az, d = (0.1 / r) / D2R
        const q = (a: number, z: number): V3 => { const p = P(a, r + 0.02, z); return [p[0] + cx, p[1] + cy, z] }
        face(dark, [q(t - d, 39.5), q(t + d, 39.5), q(t + d, 41.2), q(t - d, 41.2)], radial(t))
      }
      // the corbel cone's rings
      for (const f of [0.3, 0.65]) { const z = coneTip + (foot - coneTip) * f, rr = 0.15 + (r - 0.15) * f; lathe(pale, [[rr, z], [rr + 0.07, z], [rr + 0.07, z + 0.12], [rr, z + 0.12]], seg, 0, cx, cy) }
    }
    // the copper spire: a short bell-cast foot, then a tall cone, and a ball
    const rs = r + 0.2
    lathe(patina, [[r + 0.15, top], [rs, top], [rs * 0.72, top + 0.55], [0.0, tip]], seg, 0, cx, cy)
    const ball = big ? 0.2 : 0.14, bz = tip + ball * 0.8
    lathe(patina, [[0, bz - ball], [ball, bz - ball * 0.3], [ball, bz + ball * 0.3], [0, bz + ball]], detail ? 10 : 6, 0, cx, cy)
    if (big) {
      // the vane's rod and (detail) its flag
      const w = 0.05
      for (let i = 0; i < 4; i++) {
        const t0 = 45 + i * 90, t1 = t0 + 90
        const q = (t: number, z: number, rr: number): V3 => { const p = P(t, rr, z); return [p[0] + cx, p[1] + cy, z] }
        face(dark, [q(t0, bz, w), q(t1, bz, w), q(t1, 51.2, w * 0.5), q(t0, 51.2, w * 0.5)], radial(t0 + 45))
      }
      if (detail) {
        const q = (dx: number, z: number): V3 => [cx + dx, cy, z]
        // two faces back to back, 2 cm apart (they lay in one plane)
        const qy = (dx: number, z: number, dy: number): V3 => [cx + dx, cy + dy, z]
        face(dark, [qy(0, 50.6, 0.01), qy(0.75, 50.6, 0.01), qy(0.75, 51.0, 0.01), qy(0, 51.0, 0.01)], [0, 1, 0])
        face(dark, [qy(0, 50.6, -0.01), qy(0.75, 50.6, -0.01), qy(0.75, 51.0, -0.01), qy(0, 51.0, -0.01)], [0, -1, 0])
      }
    }
  }

  // Every height above was scaled from the photos; the surface model's reading of the big spire
  // (a floor, see the header) says the whole tower stands about 3% taller. Stretch it so.
  for (const p of [brick, dark, pale, patina, win, blue]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] *= HS
  return [
    { part: brick, material: finish('wasserturm-brick', 0xa95b48) },
    { part: dark, material: finish('wasserturm-glaze', 0x5d4c4e) },
    { part: pale, material: finish('wasserturm-stone', 0xcfc9bd) },
    { part: patina, material: finish('wasserturm-copper', 0x7fb2a0) },
    { part: win, material: PALETTE.window },
    { part: blue, material: finish('wasserturm-arms', 0x4d6fa3) },
  ]
}

await saveLods('rostock-wasserturm', 'Wasserturm Rostock', build(false), build(true), {
  frame: 'x east, y north, z up; metres; bearing 0; origin on the ground at the anchor',
  anchor: [54.077311, 12.142326],
  bearing: 0,
}, 6500)
