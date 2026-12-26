/**
 * AT&T Stadium (Cowboys Stadium), Arlington, Texas (2009, HKS) — procedural,
 * CC0-1.0.
 * bun generators/dal-att-stadium.ts
 *
 * What makes it AT&T Stadium: the two huge steel box arches that run the
 * length of the building over the retractable roof and come down outside
 * each end onto concrete feet; the low white dome, with the raised plateau
 * of the two retractable panels riding on the arches; the glass end walls
 * (the end-zone doors) under a curved fascia, with the arch legs standing in
 * front of them between the projecting corner blocks; and the dark glass
 * wall that leans outward all round the long sides, with a glazed band set
 * back above it under the roof's eave.
 *
 * Frame: built in a frame turned to bearing 339°, so +x runs along the long
 * axis (69°, towards the north-east end zone) and +y across it (339°). The
 * axis is the line through the four OSM arch-foot buildings (way/126704934,
 * 126704935, 126704936, 126705089), whose pairs both run at 69.0°; their
 * middle lands within 1 m of the outline's centroid. The anchor is the area
 * centroid of OSM way/47086748 (the stadium outline), -97.092837 32.747842.
 *
 * Ground: the field is below grade, so y = 0 is the field and the street
 * outside is at z = 15 (S below). Catalog `elevation` is -9.5, not -15: the
 * map measures from the lowest drawn ground under the model, which is not
 * the street but the slope at the north-west corner (168.8 m), and the
 * drawn ground has no pit. With -9.5 the drawn street meets the walls at
 * about z = 15 at the ends and on the south-east side. The depth: published
 * "the field sits 50 feet below street level" (Walter P Moore, the
 * structural engineer, walterpmoore.com project page; the geotechnical
 * write-up at geoprac.net gives about 54 ft; Wikipedia gives an average
 * excavation of 54 ft). The walls run straight down from the street to
 * the field, out of sight below ground.
 *
 * Heights and plan, measured from USGS 3DEP lidar TX_Pecos_Dallas_B3_2018
 * (2018 flight; the stadium dates from 2009), 1 m grid, read in this frame
 * with tools/lidar_frame.py. Street level is taken as 11.0 m above the
 * grid's ground_min (the plazas and car parks all round read 10-11 m); all
 * heights below are above the street:
 * - the leaning side wall's top: a flat ring at 30.6 m with a 32.1 m lip,
 *   its outline 122 m off the axis at mid-length, 103.5 m at x = ±100,
 *   80.5 m at ±135, and corner blocks reaching x = ±158 beside the end
 *   walls (traced every 5 m; the points in WALL_TOP);
 * - the roof: an elliptic paraboloid, z = 78.9 - 0.001682 x² - 0.002373 y²,
 *   fitted to 12 lidar points to within 1 m; its eave an ellipse 160 by
 *   116.5 m, cut off by the end walls at x = ±143.5, which the lidar shows
 *   as a sheer drop from 44.5 m at the axis;
 * - the retractable panels: a plateau |x| ≤ 65, |y| ≤ 45 (as OSM
 *   way/126702663), 83.3 m at the crown and 77 m at its ends;
 * - the arches: centred 41.2 m either side of the axis (OSM's arch-leg
 *   footprints, 4.4 m wide), their top a circle through the lidar points on
 *   the legs, centre 218.8 m below the street, radius 296.4 m, so 77.6 m at
 *   the crown (under the panels) and meeting the street at x = ±200; the
 *   lidar shows the legs to within 1 m of that circle from x = 140 to 195.
 *   Over the roof the arches are nearly flush with it; they are drawn 1.5 m
 *   proud so they read.
 * - the arch feet: concrete wedges about 7 m high (lidar) on OSM's footprints
 *   at x = 182-200.
 *
 * Published (cited): arches 1,225 ft long and 292 ft above the field, a
 * box truss 35 ft deep by 17 ft wide (bdcnetwork.com "Cowboys stadium soars
 * in Arlington"; walterpmoore.com); end-zone doors 180 ft wide by 120 ft
 * high in five leaves of 38 ft (bdcnetwork.com; AIA "AIArchitect" 2009);
 * the canted glass wall 86 ft high, sloping outward at 14°; a translucent
 * fabric roof whose opening is 410 by 256 ft (walterpmoore.com). The lidar
 * puts the arch top about 93 m above the field against a published 89 m
 * (292 ft); the lidar is kept, since it is what the map's street sees.
 *
 * Estimated from the photos: the wall's lean taken as the published 14°
 * over the lidar's 30.6 m (7.6 m); the end walls leaning out 3.5 m over
 * their height; the eave fascia 2.5 m and the eave 2 m proud of the set-back
 * glazed band; the end-wall fascia 3 m; the door posts and door head.
 *
 * Photos (Wikimedia Commons), compared against the renders:
 * - "Arlington June 2020 2/3/4 (AT&T Stadium).jpg", Michael Barera,
 *   CC BY-SA 4.0: the south-west end zone from the park, arch legs in front
 *   of the doors, the leaning side wall and the corner blocks;
 * - "Richard Greene Linear Park June 2020 27 (AT&T Stadium).jpg", Michael
 *   Barera, CC BY-SA 4.0: from the south, the end and the long south-east
 *   side, the roof plateau and the set-back glazed band;
 * - "AT&T Stadium, home of the Dallas Cowboys ... LCCN2015630685.tif" and
 *   "Cowboys Stadium, a domed stadium with a retractable roof ...
 *   LCCN2013650777.tif", Carol M. Highsmith, public domain: the north-east
 *   end and the long side across the lake;
 * - "Cowboys stadium outside view.JPG", Mahanga, CC BY 3.0: an end;
 * - "Dallas Stadium Support.JPG", M.Fitzsimmons, CC BY-SA 3.0: an arch leg
 *   close up, its open box truss and the concrete wedge it lands on;
 * - "Cowboys Stadium 2.jpg", bobbyh_80, CC BY 2.0: dusk, the lit end wall;
 * - "Cowboys-Stadium-Night.jpg", Alienevil, CC BY-SA 3.0: night, the side
 *   wall and the band above it lit, the roof dark.
 * - Plan: USGS NAIP orthophoto (public domain).
 *
 * Left out: the AT&T globes and lettering on the roof and over the doors,
 * the video board inside, the stands (under the roof), the plazas, flags and
 * the Cowboys star. The arches' truss webbing is drawn only on the legs.
 *
 * Doubts: only one licensed photo shows part of the north-west side
 * (LCCN2013650777, from the north-east end); the low draws it as the mirror
 * of the south-east, as the lidar shows it is; the end walls' lean is
 * estimated; the 15 m field depth is the published round figure.
 * Terrain: at elevation -9.5 `bun tools/terrain.ts check` prints ok for the
 * low and the detail model. At -15 the building stood 5.5 m too low. Every
 * leg member stops where its underside meets the street. Street level measured
 * on the same lidar's ground grid: 172.5-173.5 m at the four feet, 173.9-
 * 174.0 m on the end and south-east plazas (S = 173.87 m here), 170-172 m
 * on the north-west side, which falls away; the map drapes the street-level
 * parts over those differences. The field itself can't be measured (the
 * roof was closed for the flight), so its depth stays the published 50 ft.
 *
 * Detail model (models/dal-att-stadium.detail.glb, from zoom 16): the same
 * frame, anchor, street level, wall outline, roof surface and panels, one
 * step finer. No bowl: the roof is drawn closed, as in the dated photos of
 * 2018, June 2020, September 2022 and December 2025 (open in October 2022),
 * and the glass stays opaque in the low model's colours.
 * Measured on the 2018 lidar: the eave (about 7 m out over the glazed band,
 * where the low has 2 m) and the roof's corner tips out to x = 152 (low:
 * 143.5); the stone-coloured slabs on the long sides (x -65..-33 on the
 * south-east, 44..77 on the north-west) and the open slots beside them; the
 * entrance canopies (7.8 m and 11.2 m high; the north-west one is cut off
 * at y = 122 to keep the model's bounds); the place, length and 1.3 m
 * relief of the roof lettering; the globes at x = +-101.
 * Drawn from photos: end wall posts, beam and mullions, fins on the leaning
 * wall, ribs and louvres of the glazed band, the dark rail on the roof, the
 * panel tracks with snow fins, the legs' trusses, pins and concrete feet.
 * Lettering, each seen legibly:
 * - "AT&T STADIUM" over the north-east doors: "Arlington June 2020 4 (AT&T
 *   Stadium).jpg", 27 June 2020;
 * - the same over the south-west doors: Highsmith LCCN2015630685,
 *   1 September 2014;
 * - "AT&T STADIUM" on the roof's long sides: "AT&T Stadium Aerial.jpeg",
 *   5 March 2018 (one side); both sides also read in the NAIP orthophoto
 *   (its date was not looked up) and as relief in the 2018 lidar;
 * - the striped globes on the roof: the June 2020 photos.
 * No star was found on the building itself in the photos viewed (only on
 * flags), so none is drawn; no seat lettering either.
 * Estimated: spacing of fins, mullions, ribs, piers and door leaves; the
 * slots' floors, canopy columns, mast heights, seams. The plain plinth on
 * the north-west, where the drawn ground falls away, is drawn, not seen.
 * Left out: the plaza's screen frames and glass dome, flags, paving, the
 * Texas history frieze (position not known), temporary banners.
 * Detail photos besides those above: "Outside North End Zone
 * (10143490583).jpg", Arthur LeBon, CC BY-SA 2.0, 2013; "ATT Stadium
 * Parking.jpg", Murphpics, CC BY-SA 4.0, 2022.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'

type XY = [number, number]

const S = 15 // the street, above the field (y = 0)

const roof = new Part(), panel = new Part(), steel = new Part()
const glass = new Part(), endGlass = new Part()
const skirt = roof // the walls below the street, out of sight on the map

// ---------------------------------------------------------------- helpers

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => {
  const l = Math.hypot(...a) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}
/** A planar polygon (convex, or fan-safe from its first corner), wound to face `hint`. */
function face(p: Part, P: V3[], hint: V3, normals?: V3[]) {
  let n: V3 = [0, 0, 0]
  for (let i = 1; i < P.length - 1; i++) {
    const c = cross(sub(P[i], P[0]), sub(P[i + 1], P[0]))
    n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]]
  }
  const flip = dot(n, hint) < 0
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[0], b = P[i], c = P[i + 1]
    if (Math.hypot(...cross(sub(b, a), sub(c, a))) < 1e-7) continue
    const na = normals && [normals[0], normals[i], normals[i + 1]]
    if (flip) p.tri(a, c, b, undefined, undefined, undefined, na && [na[0], na[2], na[1]])
    else p.tri(a, b, c, undefined, undefined, undefined, na)
  }
}
/** A tube through successive 4-corner sections, closed at both ends. */
function tube(p: Part, secs: V3[][], caps = true) {
  const centre = (s: V3[]): V3 => [0, 1, 2].map((k) => s.reduce((t, q) => t + q[k], 0) / s.length) as V3
  for (let k = 0; k < secs.length - 1; k++) {
    const a = secs[k], b = secs[k + 1], c = centre([...a, ...b])
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      const q = [a[i], a[j], b[j], b[i]]
      face(p, q, sub(centre(q), c))
    }
  }
  if (caps) {
    const f = secs[0], l = secs[secs.length - 1]
    face(p, f, sub(centre(f), centre(secs[1])))
    face(p, l, sub(centre(l), centre(secs[secs.length - 2])))
  }
}
/** Ear-clipping triangulation of a simple polygon in plan, at height z, facing up. */
function capPolygon(p: Part, poly: XY[], z: number) {
  const area = poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  const idx = poly.map((_, i) => i)
  if (area < 0) idx.reverse()
  const crs = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const inside = (q: XY, a: XY, b: XY, c: XY) => crs(a, b, q) >= 0 && crs(b, c, q) >= 0 && crs(c, a, q) >= 0
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
      const a = poly[ia], b = poly[ib], c = poly[ic]
      if (crs(a, b, c) <= 1e-9) continue
      if (idx.some((k) => k !== ia && k !== ib && k !== ic && inside(poly[k], a, b, c))) continue
      p.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z])
      idx.splice(i, 1)
      cut = true
      break
    }
    if (!cut) break
  }
  if (idx.length === 3) {
    const [a, b, c] = idx.map((k) => poly[k])
    p.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z])
  }
}
/** Catmull-Rom through points, `per` samples per span. */
function spline(pts: XY[], per: number): XY[] {
  const out: XY[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])])
    }
  }
  out.push(pts[pts.length - 1])
  return out
}

// ---------------------------------------------------------------- the forms

/** The roof's surface, above the field (lidar fit). */
const roofZ = (x: number, y: number) => S + 78.9 - 0.001682 * x * x - 0.002373 * y * y
const roofN = (x: number, y: number): V3 => unit([2 * 0.001682 * x, 2 * 0.002373 * y, 1])
const EA = 160, EB = 116.5 // the eave ellipse
const XE = 143.5 // the end walls' top
const T0 = Math.acos(XE / EA) // the eave's parameter where it meets an end wall
const YE = EB * Math.sin(T0) // 51.5: the end walls' half-width at the eave
const eave = (t: number): XY => [EA * Math.cos(t), EB * Math.sin(t)]
const WALL_H = 30.6, LIP = 1.5
const LEAN = WALL_H * Math.tan((14 * Math.PI) / 180)

// The leaning wall's top (lidar), one quarter from the axis to the corner
// block's tip, and the lean's weight at each point (the blocks' end faces
// stand upright).
const WALL_TOP: [number, number, number][] = [
  [0, 122, 1], [20, 121.5, 1], [40, 120.5, 1], [60, 117, 1], [80, 111.5, 1], [100, 103.5, 1],
  [120, 92.5, 1], [135, 80.5, 1], [146, 70, 1], [150, 65, 0.8], [154, 60, 0.5], [158, 54, 0], [158, 47, 0],
]

// --- The leaning glass wall, the lip and the flat ring behind it, per side.
for (const sy of [1, -1]) {
  // The arc from the +x corner block round to the -x one.
  const q = WALL_TOP.map(([x, y]) => [x, y] as XY)
  const sm = spline(q.slice(0, 10), 3).concat(q.slice(10)) // smooth the long side, keep the block's corners
  const w = (i: number) => {
    // weights along `sm`: 1 until the block, then from WALL_TOP
    const p = sm[i]
    const j = WALL_TOP.findIndex(([x, y]) => Math.abs(x - p[0]) < 1e-6 && Math.abs(y - p[1]) < 1e-6)
    return j >= 0 ? WALL_TOP[j][2] : 1
  }
  const quarter = sm.map((p, i) => ({ p, w: w(i) }))
  const arc = [...quarter.slice().reverse(), ...quarter.slice(1).map(({ p, w }) => ({ p: [-p[0], p[1]] as XY, w }))]
  // arc runs +x tip → axis → -x tip; mirror for the -y side
  const top: XY[] = arc.map(({ p }) => [p[0], sy * p[1]])
  const wt = arc.map(({ w }) => w)
  const n = top.length
  const nrm = (i: number): XY => {
    const a = top[Math.max(0, i - 1)], b = top[Math.min(n - 1, i + 1)]
    let d: XY = [b[0] - a[0], b[1] - a[1]]
    const l = Math.hypot(...d)
    d = [d[0] / l, d[1] / l]
    let o: XY = [d[1], -d[0]]
    if (o[0] * top[i][0] + o[1] * top[i][1] < 0) o = [-o[0], -o[1]]
    return o
  }
  const base: XY[] = top.map((p, i) => { const o = nrm(i); return [p[0] - o[0] * LEAN * wt[i], p[1] - o[1] * LEAN * wt[i]] })
  for (let i = 0; i < n - 1; i++) {
    const out: V3 = [...nrm(i), 0] as V3
    const b0 = base[i], b1 = base[i + 1], t0 = top[i], t1 = top[i + 1]
    face(glass, [[b0[0], b0[1], S], [b1[0], b1[1], S], [t1[0], t1[1], S + WALL_H], [t0[0], t0[1], S + WALL_H]], out)
    face(steel, [[t0[0], t0[1], S + WALL_H], [t1[0], t1[1], S + WALL_H], [t1[0], t1[1], S + WALL_H + LIP], [t0[0], t0[1], S + WALL_H + LIP]], out)
    face(skirt, [[b0[0], b0[1], 0], [b1[0], b1[1], 0], [b1[0], b1[1], S], [b0[0], b0[1], S]], out)
    // two pale floor lines across the glass, as the photos show its bands
    for (const f of [0.36, 0.68]) {
      const g = f + 0.9 / WALL_H, o = 0.15
      const at = (b: XY, t: XY, s: number, k: number): V3 => {
        const nn = nrm(k)
        return [b[0] + (t[0] - b[0]) * s + nn[0] * o, b[1] + (t[1] - b[1]) * s + nn[1] * o, S + WALL_H * s]
      }
      face(steel, [at(b0, t0, f, i), at(b1, t1, f, i + 1), at(b1, t1, g, i + 1), at(b0, t0, g, i)], out)
    }
  }
  // The corner blocks' inner faces, towards the arch legs, at |y| = 47.
  for (const sx of [1, -1]) {
    const tip = top[sx > 0 ? 0 : n - 1]
    face(glass, [[sx * (XE - 3.5), tip[1], 0], [tip[0], tip[1], 0], [tip[0], tip[1], S + WALL_H + LIP], [sx * (XE - 3.5), tip[1], S + WALL_H + LIP]], [0, -sy, 0])
  }
  // The flat ring on top, closed across behind the end walls.
  capPolygon(roof, [...top, [-(XE - 3.5), sy * 47], [XE - 3.5, sy * 47]], S + WALL_H + LIP)
}

// --- The set-back glazed band under the eave, its soffit and fascia, and the roof.
const NA = 36 // eave samples per side
const FASCIA = 2.5, SET = 2
{
  for (const sy of [1, -1]) {
    const ts = Array.from({ length: NA + 1 }, (_, k) => T0 + ((Math.PI - 2 * T0) * k) / NA)
    const E = ts.map((t) => { const [x, y] = eave(t); return [x, sy * y] as XY })
    const nE = ts.map((t) => { const v = unit([Math.cos(t) / EA, (sy * Math.sin(t)) / EB, 0]); return [v[0], v[1]] as XY })
    const C = E.map((p, k) => [p[0] - nE[k][0] * SET, p[1] - nE[k][1] * SET] as XY)
    // pin the band's ends to the end walls
    C[0] = [XE - 0.3, C[0][1]]
    C[NA] = [-(XE - 0.3), C[NA][1]]
    for (let k = 0; k < NA; k++) {
      const out: V3 = [(nE[k][0] + nE[k + 1][0]) / 2, (nE[k][1] + nE[k + 1][1]) / 2, 0]
      const z0 = roofZ(...E[k]), z1 = roofZ(...E[k + 1])
      const lo = S + WALL_H + LIP
      face(glass, [[C[k][0], C[k][1], lo], [C[k + 1][0], C[k + 1][1], lo], [C[k + 1][0], C[k + 1][1], z1 - FASCIA], [C[k][0], C[k][1], z0 - FASCIA]], out)
      face(roof, [[E[k][0], E[k][1], z0 - FASCIA], [E[k + 1][0], E[k + 1][1], z1 - FASCIA], [E[k + 1][0], E[k + 1][1], z1], [E[k][0], E[k][1], z0]], out)
      face(roof, [[C[k][0], C[k][1], z0 - FASCIA], [C[k + 1][0], C[k + 1][1], z1 - FASCIA], [E[k + 1][0], E[k + 1][1], z1 - FASCIA], [E[k][0], E[k][1], z0 - FASCIA]], [0, 0, -1])
    }
  }
  // The roof: rings scaled from its outline (the eave's two arcs and the
  // two straight ends), smooth-shaded from the paraboloid's gradient.
  const ring: XY[] = []
  for (let k = 0; k < NA; k++) { const [x, y] = eave(T0 + ((Math.PI - 2 * T0) * k) / NA); ring.push([x, y]) }
  const NE = 8
  for (let k = 0; k < NE; k++) ring.push([-XE, YE - (2 * YE * k) / NE])
  for (let k = 0; k < NA; k++) { const [x, y] = eave(T0 + ((Math.PI - 2 * T0) * k) / NA); ring.push([-x, -y]) }
  for (let k = 0; k < NE; k++) ring.push([XE, -YE + (2 * YE * k) / NE])
  const us = [1, 0.93, 0.84, 0.73, 0.6, 0.45, 0.28, 0.12]
  const P = (u: number, i: number): V3 => { const [x, y] = ring[i % ring.length]; return [x * u, y * u, roofZ(x * u, y * u)] }
  const N = (p: V3) => roofN(p[0], p[1])
  const m = ring.length
  for (let r = 0; r < us.length - 1; r++)
    for (let i = 0; i < m; i++) {
      const a = P(us[r], i), b = P(us[r], i + 1), c = P(us[r + 1], i + 1), d = P(us[r + 1], i)
      face(roof, [a, b, c], [0, 0, 1], [N(a), N(b), N(c)])
      face(roof, [a, c, d], [0, 0, 1], [N(a), N(c), N(d)])
    }
  const top: V3 = [0, 0, roofZ(0, 0)]
  for (let i = 0; i < m; i++) { const a = P(us[us.length - 1], i), b = P(us[us.length - 1], i + 1); face(roof, [a, b, top], [0, 0, 1], [N(a), N(b), [0, 0, 1]]) }
}

// --- The end walls: glass from the field to the roof's edge, leaning out,
// under a white fascia, with the five door leaves' posts and the door head.
const END_LEAN = 3.5, DOOR_H = 36.6, DOOR_W = 29
for (const sx of [1, -1]) {
  const xAt = (z: number) => sx * (XE - END_LEAN * (1 - Math.max(0, z - S) / (roofZ(XE, 0) - S)))
  const NS = 12
  for (let k = 0; k < NS; k++) {
    const y0 = -YE + (2 * YE * k) / NS, y1 = -YE + (2 * YE * (k + 1)) / NS
    const z0 = roofZ(XE, y0) - 3, z1 = roofZ(XE, y1) - 3
    face(endGlass, [[xAt(S), y0, S], [xAt(S), y1, S], [xAt(z1), y1, z1], [xAt(z0), y0, z0]], [sx, 0, 0])
    face(skirt, [[xAt(S), y0, 0], [xAt(S), y1, 0], [xAt(S), y1, S], [xAt(S), y0, S]], [sx, 0, 0])
    // fascia, 3 m, a little proud
    const f = (z: number) => xAt(z) + sx * 0.5
    face(roof, [[f(z0), y0, z0], [f(z1), y1, z1], [f(z1 + 3), y1, z1 + 3], [f(z0 + 3), y0, z0 + 3]], [sx, 0, 0])
    face(roof, [[f(z0), y0, z0], [xAt(z0), y0, z0], [xAt(z1), y1, z1], [f(z1), y1, z1]], [0, 0, -1])
  }
  // posts and door head, proud of the glass
  const post = (y: number, wdt: number, z0: number, z1: number) => {
    const d = 0.6
    const s0 = [[-wdt / 2, 0], [wdt / 2, 0], [wdt / 2, d], [-wdt / 2, d]] as XY[]
    const sec = (z: number) => s0.map(([a, o]) => [xAt(z) + sx * o, y + a, z] as V3)
    tube(steel, [sec(z0), sec(z1)])
  }
  for (const y of [-DOOR_W, -DOOR_W * 0.6, -DOOR_W * 0.2, DOOR_W * 0.2, DOOR_W * 0.6, DOOR_W]) post(y, Math.abs(y) === DOOR_W ? 2.2 : 1.2, S, S + DOOR_H)
  for (const y of [-YE + 1.5, YE - 1.5]) post(y, 2.5, S, roofZ(XE, YE) - 3)
  {
    const d = 0.7, z0 = S + DOOR_H, z1 = S + DOOR_H + 2.4
    const sec = (y: number) => [[xAt(z0), y, z0], [xAt(z1), y, z1], [xAt(z1) + sx * d, y, z1], [xAt(z0) + sx * d, y, z0]] as V3[]
    tube(steel, [sec(-DOOR_W - 1.1), sec(DOOR_W + 1.1)])
    // a transom halfway up the doors
    const zm = S + DOOR_H / 2, sec2 = (y: number) => [[xAt(zm), y, zm], [xAt(zm + 1), y, zm + 1], [xAt(zm + 1) + sx * 0.5, y, zm + 1], [xAt(zm) + sx * 0.5, y, zm]] as V3[]
    tube(steel, [sec2(-DOOR_W), sec2(DOOR_W)])
  }
}

// --- The retractable panels: a plateau over the opening, on the arches.
{
  const X = 65, Y = 45, nx = 10, ny = 6
  const pz = (x: number, y: number) => S + 83.3 - 0.0015 * x * x - 0.0022 * y * y
  const pn = (x: number, y: number): V3 => unit([0.003 * x, 0.0044 * y, 1])
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++) {
      const x0 = -X + (2 * X * i) / nx, x1 = -X + (2 * X * (i + 1)) / nx
      const y0 = -Y + (2 * Y * j) / ny, y1 = -Y + (2 * Y * (j + 1)) / ny
      const c: V3[] = [[x0, y0, pz(x0, y0)], [x1, y0, pz(x1, y0)], [x1, y1, pz(x1, y1)], [x0, y1, pz(x0, y1)]]
      const ns = c.map((p) => pn(p[0], p[1]))
      face(panel, [c[0], c[1], c[2]], [0, 0, 1], [ns[0], ns[1], ns[2]])
      face(panel, [c[0], c[2], c[3]], [0, 0, 1], [ns[0], ns[2], ns[3]])
    }
  // the sides, down into the dome
  const side = (a: XY, b: XY, out: V3, n: number) => {
    for (let k = 0; k < n; k++) {
      const p = (s: number): XY => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]
      const p0 = p(k / n), p1 = p((k + 1) / n)
      face(panel, [[p0[0], p0[1], roofZ(...p0) - 1], [p1[0], p1[1], roofZ(...p1) - 1], [p1[0], p1[1], pz(...p1)], [p0[0], p0[1], pz(...p0)]], out)
    }
  }
  side([X, -Y], [X, Y], [1, 0, 0], ny)
  side([-X, Y], [-X, -Y], [-1, 0, 0], ny)
  side([X, Y], [-X, Y], [0, 1, 0], nx)
  side([-X, -Y], [X, -Y], [0, -1, 0], nx)
}

// --- The arches. The top of each is a circle (lidar): centre 218.8 m below
// the street, radius 296.4 m; the box is 10.7 m deep (35 ft) and drawn 6.5 m
// wide on the legs (17 ft is 5.2 m) and 8 m over the roof, where the truss
// and its catwalks read as a broad raised band: widened to read on a phone.
const AY = 41.2, AW = 6.5, AD = 10.7, AWR = 8, PROUD = 2.5
const RC = -218.8 + S, RR = 296.4
const archTop = (x: number) => RC + Math.sqrt(RR * RR - x * x)
for (const sy of [1, -1]) {
  const yc = sy * AY
  const yl = yc - AW / 2, yr = yc + AW / 2
  // Over the roof, from under the panels to the end wall: a box riding
  // proud of the dome.
  for (const side of [-1, 1]) {
    const run = [60, 72, 86, 100, 114, 126, 136, XE].map((x) => side * x).sort((a, b) => a - b)
    const yl = yc - AWR / 2, yr = yc + AWR / 2
    const secs = run.map((x) => {
      const zt = Math.max(archTop(x), roofZ(x, yc) + PROUD)
      const zb = Math.min(roofZ(x, yl), roofZ(x, yr)) - 1
      return [[x, yl, zb], [x, yr, zb], [x, yr, zt], [x, yl, zt]] as V3[]
    })
    tube(steel, secs)
  }
  // The legs, outside the end walls: an open box truss, a top and a bottom
  // chord with diagonals between, down into the feet.
  for (const sx of [1, -1]) {
    const f0 = Math.asin((XE - 1) / RR)
    const at = (f: number, r: number, y: number): V3 => [sx * r * Math.sin(f), y, RC + r * Math.cos(f)]
    // Every member stops where its underside meets the street: nothing of
    // the legs is drawn below the street (they end in the concrete feet).
    const fEnd = (r: number) => Math.acos((S - RC) / r)
    const chord = (r0: number, r1: number) => {
      const f1 = fEnd(r0)
      const n = 8
      const secs: V3[][] = []
      for (let k = 0; k <= n; k++) {
        const f = f0 + ((f1 - f0) * k) / n
        secs.push([at(f, r0, yl), at(f, r0, yr), at(f, r1, yr), at(f, r1, yl)])
      }
      tube(steel, secs)
    }
    const CH = 3
    chord(RR - CH, RR) // top chord
    chord(RR - AD, RR - AD + CH) // bottom chord
    // diagonals, a Warren pattern, as plates across the box
    const nd = 8, f1 = fEnd(RR - AD + CH - 0.2) - 1.6 / RR // the diagonals stop where the bottom chord does
    for (let k = 0; k < nd; k++) {
      const fa = f0 + ((f1 - f0) * k) / nd, fb = f0 + ((f1 - f0) * (k + 1)) / nd
      const [fTop, fBot] = k % 2 ? [fa, fb] : [fb, fa]
      const t = 1.6 / RR // half the plate's thickness, as an angle
      const rT = RR - CH + 0.2, rB = RR - AD + CH - 0.2
      const secA = [at(fTop - t, rT, yl), at(fTop - t, rT, yr), at(fTop + t, rT, yr), at(fTop + t, rT, yl)]
      const secB = [at(fBot - t, rB, yl), at(fBot - t, rB, yr), at(fBot + t, rB, yr), at(fBot + t, rB, yl)]
      tube(steel, [secA, secB])
    }
    // The foot: a concrete wedge on OSM's footprint, peaked at 7 m.
    const x0 = sx * 182, x1 = sx * 201, xr = sx * 192, H = 7.5, e = 1
    const y0 = yc - 4.3, y1 = yc + 4.3
    const pts = (y: number): V3[] => [[x0, y, S - 2], [x0, y, S + e], [xr, y, S + H], [x1, y, S + e], [x1, y, S - 2]]
    const L = pts(y0), R = pts(y1)
    face(steel, L, [0, -1, 0])
    face(steel, R, [0, 1, 0])
    for (let k = 0; k < 4; k++) {
      const q = [L[k], L[k + 1], R[k + 1], R[k]]
      const mid: V3 = [(q[0][0] + q[1][0]) / 2, 0, (q[0][2] + q[1][2]) / 2]
      face(steel, q, sub(mid, [xr, 0, S + 2]))
    }
  }
}


// ---------------------------------------------------------------- the detail model
// The same frame, street level, wall outline, roof surface and panels as
// above, one step finer. See "Detail model" in the header for the evidence.

/** Block letters with slab serifs, cap height 1, as convex pieces that do not overlap (traced from the end-wall sign). */
const box4 = (a: number, b: number, c: number, d: number): XY[] => [[a, b], [c, b], [c, d], [a, d]]
const GLYPH: Record<string, { w: number; p: XY[][] }> = {
  A: { w: 0.84, p: [
    box4(0, 0, 0.36, 0.15), box4(0.48, 0, 0.84, 0.15),
    [[0.1, 0.15], [0.29, 0.15], [0.42, 0.78], [0.263, 0.78]], [[0.55, 0.15], [0.74, 0.15], [0.577, 0.78], [0.42, 0.78]],
    [[0.263, 0.78], [0.577, 0.78], [0.52, 1], [0.32, 1]], [[0.323, 0.31], [0.517, 0.31], [0.486, 0.46], [0.354, 0.46]],
  ] },
  T: { w: 0.8, p: [box4(0, 0.82, 0.8, 1), box4(0, 0.64, 0.14, 0.82), box4(0.66, 0.64, 0.8, 0.82), box4(0.3, 0.15, 0.5, 0.82), box4(0.16, 0, 0.64, 0.15)] },
  '&': { w: 0.82, p: [
    [[0.12, 0.84], [0.56, 0.84], [0.56, 0.9], [0.46, 1], [0.22, 1], [0.12, 0.9]],
    box4(0.12, 0.6, 0.29, 0.84), box4(0.4, 0.66, 0.56, 0.84),
    [[0, 0.48], [0.44, 0.48], [0.4, 0.6], [0.12, 0.6], [0, 0.54]],
    box4(0, 0.15, 0.19, 0.48), [[0, 0.15], [0, 0.11], [0.11, 0], [0.48, 0], [0.58, 0.15]],
    [[0.42, 0.15], [0.6, 0.15], [0.68, 0.36], [0.5, 0.36]], box4(0.48, 0.36, 0.82, 0.5), [[0.52, 0], [0.82, 0], [0.82, 0.13], [0.6, 0.13]],
  ] },
  S: { w: 0.66, p: [
    [[0, 0.82], [0.66, 0.82], [0.66, 0.88], [0.54, 1], [0.12, 1], [0, 0.88]], box4(0.48, 0.66, 0.66, 0.82), box4(0, 0.58, 0.19, 0.82),
    [[0, 0.58], [0.12, 0.42], [0.66, 0.42], [0.54, 0.58]], box4(0.47, 0.18, 0.66, 0.42),
    [[0, 0.18], [0, 0.12], [0.12, 0], [0.54, 0], [0.66, 0.12], [0.66, 0.18]], box4(0, 0.18, 0.18, 0.34),
  ] },
  D: { w: 0.76, p: [
    [[0, 0.82], [0.76, 0.82], [0.76, 0.86], [0.61, 1], [0, 1]], [[0, 0], [0.61, 0], [0.76, 0.14], [0.76, 0.18], [0, 0.18]],
    box4(0.1, 0.18, 0.3, 0.82), box4(0.56, 0.18, 0.76, 0.82),
  ] },
  I: { w: 0.44, p: [box4(0, 0.84, 0.44, 1), box4(0.12, 0.16, 0.32, 0.84), box4(0, 0, 0.44, 0.16)] },
  U: { w: 0.84, p: [
    box4(0, 0.85, 0.36, 1), box4(0.48, 0.85, 0.84, 1), box4(0.08, 0.18, 0.28, 0.85), box4(0.56, 0.18, 0.76, 0.85),
    [[0.08, 0.18], [0.08, 0.13], [0.21, 0], [0.63, 0], [0.76, 0.13], [0.76, 0.18]],
  ] },
  M: { w: 1.02, p: [
    box4(0, 0, 0.36, 0.15), box4(0.66, 0, 1.02, 0.15), box4(0, 0.85, 0.27, 1), box4(0.75, 0.85, 1.02, 1),
    box4(0.08, 0.15, 0.27, 0.85), box4(0.75, 0.15, 0.94, 0.85),
    [[0.27, 0.68], [0.51, 0.25], [0.51, 0.57], [0.27, 1]], [[0.51, 0.25], [0.75, 0.68], [0.75, 1], [0.51, 0.57]],
  ] },
}
/** The word as placed pieces: total width `width` for cap height `cap`, from u = 0, v = 0. */
function wordPieces(text: string, cap: number, width: number): XY[][] {
  const letters = [...text], gap = 0.07, space = 0.42
  const total = letters.reduce((s, c, i) => s + (c === ' ' ? space : GLYPH[c].w + (i ? gap : 0)), 0)
  const k = width / total
  let u = 0
  const out: XY[][] = []
  letters.forEach((c, i) => {
    if (c === ' ') { u += space; return }
    if (i) u += gap
    for (const q of GLYPH[c].p) out.push(q.map(([a, b]) => [(u + a) * k, b * cap] as XY))
    u += GLYPH[c].w
  })
  return out
}

export function buildDetail() {
  const roof = new Part(), panel = new Part(), steel = new Part(), glass = new Part(), endGlass = new Part(), dark = new Part()
  const lerpP = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  const centre = (s: V3[]): V3 => [0, 1, 2].map((k) => s.reduce((t, q) => t + q[k], 0) / s.length) as V3
  /** A prism between two congruent polygons: `front` faces away from `back`. */
  const prism = (f: Part, side: Part, back: V3[], front: V3[], closeBack = false) => {
    const c = centre([...back, ...front]), out = sub(centre(front), centre(back))
    face(f, front, out)
    if (closeBack) face(side, back, sub([0, 0, 0], out))
    for (let i = 0; i < back.length; i++) {
      const j = (i + 1) % back.length, q = [back[i], back[j], front[j], front[i]]
      face(side, q, sub(centre(q), c))
    }
  }
  /** A square bar between two points, its section spanned by `u` and `v` half-widths. */
  const bar = (p: Part, a: V3, b: V3, u: V3, v: V3, caps = true) => {
    const sec = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [0, 1, 2].map((k) => c[k] + u[k] * s + v[k] * t) as V3)
    tube(p, [sec(a), sec(b)], caps)
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) =>
    tube(p, [[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]])
  /** A raised strip along a plan path on a surface, from 0.3 m under it to `h` over it. */
  const strip = (p: Part, path: XY[], wdt: number, h: number, surf: (x: number, y: number) => number) => {
    const secs = path.map((q, i) => {
      const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)]
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), o: V3 = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, 0], w = wdt / 2
      const L: XY = [q[0] + o[0] * w, q[1] + o[1] * w], R: XY = [q[0] - o[0] * w, q[1] - o[1] * w], zl = surf(...L), zr = surf(...R)
      return { o, c: [[L[0], L[1], zl - 0.3], [R[0], R[1], zr - 0.3], [R[0], R[1], zr + h], [L[0], L[1], zl + h]] as V3[] }
    })
    // smooth normals, so neighbouring pieces share vertices; no underside, it is inside the roof
    const up: V3 = [0, 0, 1], neg = (v: V3): V3 => [-v[0], -v[1], 0]
    for (let k = 0; k < secs.length - 1; k++) {
      const a = secs[k], b = secs[k + 1], O = neg(a.o), Q = neg(b.o)
      face(p, [a.c[3], b.c[3], b.c[2], a.c[2]], up, [up, up, up, up])
      face(p, [a.c[0], b.c[0], b.c[3], a.c[3]], a.o, [a.o, b.o, b.o, a.o])
      face(p, [a.c[1], b.c[1], b.c[2], a.c[2]], O, [O, Q, Q, O])
    }
    const f = secs[0], g = secs[secs.length - 1]
    face(p, f.c, sub(f.c[0], secs[1].c[0]))
    face(p, g.c, sub(g.c[0], secs[secs.length - 2].c[0]))
  }

  // ---- The outline of the leaning wall's top, as in the low model with fewer samples.
  const knots = WALL_TOP.map(([x, y]) => [x, y] as XY)
  const smooth = spline(knots.slice(0, 10), 2).concat(knots.slice(10))
  const quarter = smooth.map((p) => {
    const j = WALL_TOP.findIndex(([x, y]) => Math.abs(x - p[0]) < 1e-6 && Math.abs(y - p[1]) < 1e-6)
    return { p, w: j >= 0 ? WALL_TOP[j][2] : 1 }
  })
  const arc = [...quarter.slice().reverse(), ...quarter.slice(1).map(({ p, w }) => ({ p: [-p[0], p[1]] as XY, w }))]
  const nA = arc.length
  const topY = (x: number) => {
    const ax = Math.abs(x)
    for (let i = 0; i < quarter.length - 1; i++) {
      const a = quarter[i].p, b = quarter[i + 1].p
      if (ax >= a[0] && ax <= b[0] && b[0] > a[0]) return a[1] + ((b[1] - a[1]) * (ax - a[0])) / (b[0] - a[0])
    }
    return 47
  }
  const ZG = S + 4.4, ZT = S + WALL_H, ZP = ZT + LIP
  const XW = 140 // the end walls' plane
  for (const sy of [1, -1]) {
    const top: XY[] = arc.map(({ p }) => [p[0], sy * p[1]])
    const nr = (i: number): XY => {
      const a = top[Math.max(0, i - 1)], b = top[Math.min(nA - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      let o: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
      if (o[0] * top[i][0] + o[1] * top[i][1] < 0) o = [-o[0], -o[1]]
      return o
    }
    const N = top.map((_, i) => nr(i))
    /** A point on the leaning wall at height z, `o` metres out of its face. */
    const at = (i: number, z: number, o = 0): V3 => {
      const d = o - LEAN * arc[i].w * (1 - (z - S) / WALL_H)
      return [top[i][0] + N[i][0] * d, top[i][1] + N[i][1] * d, z]
    }
    /** The set-back ground floor's wall line; `o` metres out of it. */
    const gnd = (i: number, z: number, o = 0): V3 => {
      const d = o - LEAN * arc[i].w - 1.1
      return [top[i][0] + N[i][0] * d, top[i][1] + N[i][1] * d, z]
    }
    /** How far the plinth stands out as a ledge: only on the north-west side, where the drawn ground falls away. */
    const led = (i: number) => (sy > 0 && top[i][0] > -25 ? 0.7 : 0)
    const fins = [0.215, 0.29, 0.365, 0.44, 0.515, 0.59, 0.665, 0.74, 0.815, 0.89, 0.955].map((f) => S + f * WALL_H)
    for (let i = 0; i < nA - 1; i++) {
      const j = i + 1, out: V3 = [N[i][0] + N[j][0], N[i][1] + N[j][1], 0]
      // smooth along the curve (flat at the corner blocks' tips), so neighbours share vertices
      const soft = Math.abs(top[i][0]) < 151 && Math.abs(top[j][0]) < 151
      const ni: V3 = soft ? [N[i][0], N[i][1], 0] : unit(out), nj: V3 = soft ? [N[j][0], N[j][1], 0] : unit(out)
      const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]
      /** A quad with corners at samples i, j, j, i. */
      const curved = (p: Part, q: V3[]) => face(p, q, out, [ni, nj, nj, ni])
      const flat = (p: Part, q: V3[], d: V3) => face(p, q, d, [d, d, d, d])
      // where the lean changes the wall is twisted, so it is cut into rows at the fins and stays behind them
      const rows = arc[i].w === arc[j].w ? [ZG, ZT] : [ZG, ...fins, ZT]
      for (let k = 0; k < rows.length - 1; k++) curved(glass, [at(i, rows[k]), at(j, rows[k]), at(j, rows[k + 1]), at(i, rows[k + 1])])
      // the projecting fins at the panel joints
      for (const z of fins) {
        const a = [at(i, z, 0.4), at(j, z, 0.4), at(j, z + 0.32, 0.4), at(i, z + 0.32, 0.4)]
        curved(steel, a)
        flat(steel, [at(i, z + 0.32), at(j, z + 0.32), a[2], a[3]], UP)
        flat(steel, [at(i, z), at(j, z), a[1], a[0]], DN)
        for (const e of [0, nA - 1]) if (e === i || e === j) flat(steel, [at(e, z), at(e, z, 0.4), at(e, z + 0.32, 0.4), at(e, z + 0.32)], [0, -sy, 0])
      }
      // the parapet, a solid lip
      const lip = (k: number): V3[] => [at(k, ZT, -0.6), at(k, ZT, 0), [at(k, ZT, 0)[0], at(k, ZT, 0)[1], ZP], [at(k, ZT, -0.6)[0], at(k, ZT, -0.6)[1], ZP]]
      const l0 = lip(i), l1 = lip(j)
      curved(steel, [l0[1], l1[1], l1[2], l0[2]])
      flat(steel, [l0[3], l1[3], l1[2], l0[2]], UP)
      face(steel, [l0[0], l1[0], l1[3], l0[3]], [-out[0], -out[1], 0])
      // the ground floor: soffit, glazing, head band and the plinth below the street
      flat(dark, [at(i, ZG), at(j, ZG), gnd(j, ZG), gnd(i, ZG)], DN)
      curved(glass, [gnd(i, S - 0.15), gnd(j, S - 0.15), gnd(j, ZG), gnd(i, ZG)])
      if (led(i) + led(j) > 0) flat(roof, [gnd(i, S - 0.15), gnd(j, S - 0.15), gnd(j, S - 0.15, led(j)), gnd(i, S - 0.15, led(i))], UP)
      curved(roof, [gnd(i, 0, led(i)), gnd(j, 0, led(j)), gnd(j, S - 0.15, led(j)), gnd(i, S - 0.15, led(i))])
      const hb = [gnd(i, S + 3.1, 0.15), gnd(j, S + 3.1, 0.15), gnd(j, S + 3.45, 0.15), gnd(i, S + 3.45, 0.15)]
      curved(steel, hb)
      flat(steel, [gnd(i, S + 3.45), gnd(j, S + 3.45), hb[2], hb[3]], UP)
      flat(steel, [gnd(i, S + 3.1), gnd(j, S + 3.1), hb[1], hb[0]], DN)
    }
    // mullions up the glass and piers on the ground floor, at the samples at least 4.5 m apart
    let lastPier: XY = [999, 999]
    for (let i = 0; i < nA; i++) {
      const t: V3 = [-N[i][1], N[i][0], 0]
      const sec = (f: (k: number, z: number, o?: number) => V3, z: number, w: number, d: number) => {
        const a = f(i, z, -0.1), b = f(i, z, d)
        return [[a[0] - t[0] * w, a[1] - t[1] * w, z], [a[0] + t[0] * w, a[1] + t[1] * w, z], [b[0] + t[0] * w, b[1] + t[1] * w, z], [b[0] - t[0] * w, b[1] - t[1] * w, z]] as V3[]
      }
      if (i > 0 && i < nA - 1 && Math.hypot(top[i][0] - lastPier[0], top[i][1] - lastPier[1]) > 4.5) {
        lastPier = top[i]
        tube(steel, [sec(at, ZG, 0.16, 0.22), sec(at, ZT - 0.08, 0.16, 0.22)], false)
        face(steel, sec(at, ZT - 0.08, 0.16, 0.22), [0, 0, 1])
        tube(steel, [sec(gnd, S - 0.6, 0.4, 0.35), sec(gnd, ZG, 0.4, 0.35)], false)
        face(steel, sec(gnd, S - 0.6, 0.4, 0.35), [0, 0, -1])
        // joints on the plinth, seen where the ground falls away
        const f0 = gnd(i, 0, 0.6), f1 = gnd(i, 0, 0.85)
        const s2 = (z: number): V3[] => [[f0[0] - t[0] * 0.3, f0[1] - t[1] * 0.3, z], [f0[0] + t[0] * 0.3, f0[1] + t[1] * 0.3, z], [f1[0] + t[0] * 0.3, f1[1] + t[1] * 0.3, z], [f1[0] - t[0] * 0.3, f1[1] - t[1] * 0.3, z]]
        if (led(i) > 0) tube(roof, [s2(0), s2(S - 0.4)])
      }
    }
    // the flat ring behind the parapet
    capPolygon(roof, [...top, [-XW, sy * 47], [XW, sy * 47]], ZT)
    // the corner blocks' inner faces towards the arch legs
    for (const sx of [1, -1]) {
      const y = sy * 47, k = sx > 0 ? 0 : nA - 1, g = gnd(k, S)[0], tip = top[k][0], X0 = sx * XW
      const f = (p: Part, a: number, b: number, z0: number, z1: number) => face(p, [[a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1]], [0, -sy, 0])
      f(glass, X0, tip, ZG, ZT)
      f(glass, X0, g, S - 0.15, ZG)
      f(roof, X0, g + sx * led(k), 0, S - 0.15)
      const wy = (a: number, b: number) => [Math.min(y - sy * a, y - sy * b), Math.max(y - sy * a, y - sy * b)] as XY
      const wx = (a: number, b: number) => [Math.min(sx * a, sx * b), Math.max(sx * a, sx * b)] as XY
      // the parapet's return
      box(steel, ...wx(XW, 157.92), ...wy(-0.6, 0.08), ZT - 0.2, ZP)
      if (sy > 0) box(steel, ...wx(144, 151.5), ...wy(-0.1, 0.7), S + 4.4, S + 26.5) // the stone slab on the north-west blocks
      for (let z = S + 4.5; z < ZT - 1; z += 4.35) for (const [a, b] of sy > 0 ? [[140.4, 144], [151.5, 157.9]] : [[140.4, 157.9]]) box(steel, ...wx(a, b), ...wy(-0.05, 0.2), z, z + 0.5)
      for (const x of sy > 0 ? [142.2, 154.6] : [144, 148.6, 153.2]) box(steel, ...wx(x - 0.18, x + 0.18), ...wy(-0.05, 0.3), S - 0.5, ZT - 0.1)
    }

    // ---- The leaning stone slab on each long side, the open slot beside it and the entrance canopy.
    // Each is placed on its own side by the lidar; the two sides differ.
    const onSide = (x: number, z: number, o: number): V3 => [x, sy * Math.min(o > 1.5 ? 122 : 121.6, topY(x) + o - LEAN * (1 - (z - S) / WALL_H)), z]
    const leanBox = (p: Part, xs: number[], z0: number, z1: number, o0: number, o1: number) =>
      tube(p, xs.map((x) => [onSide(x, z0, o0), onSide(x, z1, o0), onSide(x, z1, o1), onSide(x, z0, o1)]))
    const [s0, s1] = sy > 0 ? [44, 77] : [-65, -33]
    leanBox(steel, [s0, (s0 + s1) / 2, s1], S + 3.4, S + 35.4, 0.7, 2.1)
    leanBox(dark, [(s0 + s1) / 2 - 0.12, (s0 + s1) / 2 + 0.12], S + 3.6, S + 33, 1.6, 2.22)
    const [n0, n1] = sy > 0 ? [77.3, 85] : [-32.7, -24]
    leanBox(dark, [n0, (n0 + n1) / 2, n1], ZG + 0.3, ZT - 0.3, -0.6, 0.55)
    for (const z of [6.5, 12.5, 18.5, 24.5]) leanBox(steel, [n0 + 0.3, (n0 + n1) / 2, n1 - 0.3], S + z, S + z + 1.1, 0.2, 1.3)
    const [c0, c1, cz] = sy > 0 ? [-62, 91, 11.15] : [-27, 52, 7.8]
    const nc = sy > 0 ? 12 : 6
    tube(roof, Array.from({ length: nc + 1 }, (_, k) => {
      const x = c0 + ((c1 - c0) * k) / nc, yi = topY(x) - LEAN - 0.4, yo = Math.min(122, topY(x) + (sy > 0 ? 6 : 2.5))
      return [[x, sy * yi, S + cz - 1.3], [x, sy * yo, S + cz - 0.45], [x, sy * yo, S + cz], [x, sy * yi, S + cz]] as V3[]
    }))
    for (let k = 0; k < nc; k++) {
      const x = c0 + ((c1 - c0) * (k + 0.5)) / nc, yo = Math.min(122, topY(x) + (sy > 0 ? 6 : 2.5)) - 1.6
      box(steel, x - 0.4, x + 0.4, Math.min(sy * yo, sy * (yo + 0.8)), Math.max(sy * yo, sy * (yo + 0.8)), 1, S + cz - 0.7)
    }
    // doors under the canopies: leaves between posts, under the head band
    for (let i = 0; i < nA - 1; i++) {
      const xm = (top[i][0] + top[i + 1][0]) / 2
      if (xm < c0 || xm > c1) continue
      for (const f of [0.2, 0.4, 0.6, 0.8]) {
        const a = lerpP(gnd(i, S - 0.5), gnd(i + 1, S - 0.5), f), o: V3 = [N[i][0], N[i][1], 0]
        bar(steel, [a[0] + o[0] * 0.05, a[1] + o[1] * 0.05, S - 0.5], [a[0] + o[0] * 0.05, a[1] + o[1] * 0.05, S + 3.1], [-o[1] * 0.11, o[0] * 0.11, 0], [o[0] * 0.12, o[1] * 0.12, 0], false)
      }
    }
  }

  // ---- The roof's edge, its soffit, the glazed drum and the end walls: one closed ring.
  // Corner tips traced from the lidar; between them the eave runs outside the low model's ellipse by up to 4 m.
  type Edge = { p: XY; d: XY; nose: number; drop: number; end: boolean }
  const side: XY[] = [[152, 53.5], [151.5, 56], ...spline([[148, 59], [140, 64.8], [130, 73.3], [118, 82], [100, 92.9], [80, 101], [60, 107.7], [40, 112.9], [20, 116.3], [0, 117.6]], 2)]
  const DK = 0.94
  const q1: Edge[] = [
    ...[0, 9.7, 19.4, 29.1, 38.8].map((y) => ({ p: [XE, y] as XY, d: [XW, (y * 47) / 48.5] as XY, nose: 3, drop: 0, end: true })),
    { p: [XE, 48.5], d: [XW, 47], nose: 3, drop: 0, end: true },
    ...side.map((p, i) => ({ p, d: [p[0] * DK, p[1] * DK] as XY, nose: 1.3, drop: Math.min(1.2, 0.6 + i * 0.1), end: false })),
  ]
  const q2 = q1.slice(0, -1).reverse().map((e) => ({ ...e, p: [-e.p[0], e.p[1]] as XY, d: [-e.d[0], e.d[1]] as XY }))
  const half = [...q1, ...q2.slice(0, -1)]
  const ring: Edge[] = [...half, ...half.map((e) => ({ ...e, p: [-e.p[0], -e.p[1]] as XY, d: [-e.d[0], -e.d[1]] as XY }))]
  // `half` runs from (XE, 0) round to just before (-XE, 0)
  const m = ring.length
  const zE = (e: Edge) => roofZ(...e.p)
  const zD = (e: Edge) => (e.end ? zE(e) - e.nose : Math.max(ZT, zE(e) - e.nose - e.drop))
  for (let i = 0; i < m; i++) {
    const a = ring[i], b = ring[(i + 1) % m]
    const dx = b.p[0] - a.p[0], dy = b.p[1] - a.p[1], out: V3 = [dy, -dx, 0]
    const at3 = (q: XY, z: number): V3 => [q[0], q[1], z]
    face(roof, [at3(a.p, zE(a) - a.nose), at3(b.p, zE(b) - b.nose), at3(b.p, zE(b)), at3(a.p, zE(a))], out) // the nose
    face(roof, [at3(a.p, zE(a) - a.nose), at3(b.p, zE(b) - b.nose), at3(b.d, zD(b)), at3(a.d, zD(a))], [0, 0, -1]) // the soffit
    const dout: V3 = [b.d[1] - a.d[1], -(b.d[0] - a.d[0]), 0], l = Math.hypot(...dout), o: XY = [dout[0] / l, dout[1] / l]
    if (a.end && b.end) {
      face(endGlass, [at3(a.d, S), at3(b.d, S), at3(b.d, zD(b)), at3(a.d, zD(a))], dout)
      face(roof, [at3(a.d, 0), at3(b.d, 0), at3(b.d, S), at3(a.d, S)], dout)
      continue
    }
    if (zD(a) <= ZT + 1e-6 && zD(b) <= ZT + 1e-6) continue
    face(glass, [at3(a.d, ZT), at3(b.d, ZT), at3(b.d, zD(b)), at3(a.d, zD(a))], dout)
    if (Math.min(zD(a), zD(b)) < ZT + 1) continue
    // the drum's white base with its louvres, and the ribs of its glazing
    const off = (q: XY, z: number, h: number): V3 => [q[0] + o[0] * h, q[1] + o[1] * h, z]
    const zb = (e: Edge) => Math.min(ZT + 3.4, zD(e))
    face(roof, [off(a.d, ZT, 0.15), off(b.d, ZT, 0.15), off(b.d, zb(b), 0.15), off(a.d, zb(a), 0.15)], dout)
    face(roof, [off(a.d, zb(a), 0), off(b.d, zb(b), 0), off(b.d, zb(b), 0.15), off(a.d, zb(a), 0.15)], [0, 0, 1])
    if (zb(a) >= ZT + 3 && zb(b) >= ZT + 3 && i % 2) {
      const A = off(a.d, 0, 0.23), B = off(b.d, 0, 0.23), p = lerpP(A, B, 0.15), q = lerpP(A, B, 0.85)
      face(dark, [[p[0], p[1], ZT + 1.7], [q[0], q[1], ZT + 1.7], [q[0], q[1], ZT + 2.8], [p[0], p[1], ZT + 2.8]], dout)
    }
    for (const f of [0, 0.25, 0.5, 0.75]) {
      const c: XY = [a.d[0] + (b.d[0] - a.d[0]) * f, a.d[1] + (b.d[1] - a.d[1]) * f], zt = zD(a) + (zD(b) - zD(a)) * f
      if (zt < ZT + 4) continue
      const w = f ? 0.14 : 0.45, dpt = f ? 0.29 : 0.36
      bar(roof, off(c, ZT - 0.1, dpt / 2), off(c, zt + 0.05, dpt / 2), [-o[1] * w, o[0] * w, 0], [o[0] * dpt / 2, o[1] * dpt / 2, 0], false)
    }
  }
  // the roof's skin: rings scaled from the edge; the outer 4 m is the smooth metal margin
  const us = [1, 0.965, 0.9, 0.82, 0.72, 0.6, 0.46, 0.3, 0.14]
  const RP = (u: number, i: number): V3 => { const [x, y] = ring[i % m].p; return [x * u, y * u, roofZ(x * u, y * u)] }
  const RN = (p: V3) => roofN(p[0], p[1])
  for (let r = 0; r < us.length - 1; r++)
    for (let i = 0; i < m; i++) {
      const a = RP(us[r], i), b = RP(us[r], i + 1), c = RP(us[r + 1], i + 1), d = RP(us[r + 1], i), p = r ? roof : panel
      face(p, [a, b, c], [0, 0, 1], [RN(a), RN(b), RN(c)])
      face(p, [a, c, d], [0, 0, 1], [RN(a), RN(c), RN(d)])
    }
  const crown: V3 = [0, 0, roofZ(0, 0)]
  for (let i = 0; i < m; i++) { const a = RP(us[us.length - 1], i), b = RP(us[us.length - 1], i + 1); face(roof, [a, b, crown], [0, 0, 1], [RN(a), RN(b), [0, 0, 1]]) }

  // ---- On the roof.
  const across = (x: number, y0: number, y1: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, k) => [x, y0 + ((y1 - y0) * k) / n] as XY)
  // the dark rail inside the edge: parallel to it, straight across mid-length, out to the corner tips
  {
    const s: XY[] = side.filter(([x]) => x > 62 && x < 147).map(([x, y]) => [x * 0.935, y * 0.94] as XY)
    const quarterLine: XY[] = [[134, 0], [134, 15], [134, 30], [134, 44], [139.5, 51], ...s, [57, 101.6], [38, 102], [19, 102], [0, 102]]
    for (const sx of [1, -1]) for (const sy of [1, -1]) strip(dark, quarterLine.map(([x, y]) => [sx * x, sy * y] as XY), 0.45, 0.4, roofZ)
  }
  // seams across the fixed roof, a hair prouder and brighter than the skin
  for (const sx of [1, -1]) for (const x of [78, 91, 104, 117]) strip(panel, across(sx * x, -38, 38, 6), 0.4, 0.14, roofZ)
  for (const sy of [1, -1]) for (const x of [-117, -104, -91, -78, -65, 65, 78, 91, 104, 117]) {
    const lim = Math.abs(x) > 66 ? 92 - (Math.abs(x) - 65) * 0.42 : 98
    strip(panel, across(x, sy * 47, sy * lim, 5), 0.4, 0.14, roofZ)
  }
  // the tracks the panels run on, with the snow fins on their inner side
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    const line = (y: number): XY[] => [64.5, 74, 84, 94, 104, 114, 123].map((x) => [sx * x, sy * y] as XY)
    strip(dark, line(AY), 2.3, 0.35, roofZ)
    for (const y of [AY - 1.5, AY + 1.5]) strip(steel, line(y), 0.6, 1.1, roofZ)
    for (let k = 0; k < 14; k++) strip(steel, across(sx * (76 + k * 3.1), sy * 34.9, sy * 38.6, 1), 0.35, 0.6, roofZ)
    const z = roofZ(124.5, AY)
    box(panel, Math.min(sx * 123.4, sx * 125.6), Math.max(sx * 123.4, sx * 125.6), sy * AY - 1.6, sy * AY + 1.6, z - 1, z + 2)
  }
  // lightning masts: one near each corner, a pair beside the crown
  for (const [x, y, h] of [[127, 48.5, 12], [127, -48.5, 12], [-127, 48.5, 12], [-127, -48.5, 12], [-3.5, 49.5, 10], [5, 49.5, 10]]) {
    const z = roofZ(x, y)
    box(steel, x - 0.6, x + 0.6, y - 0.6, y + 0.6, z - 0.4, z + 0.9)
    box(steel, x - 0.16, x + 0.16, y - 0.16, y + 0.16, z + 0.8, z + h)
  }
  // "AT&T STADIUM" on both long slopes, 117 m long and 14 m tall, each reading from its own side
  for (const sy of [1, -1])
    for (const q of wordPieces('AT&T STADIUM', 14, 116.8)) {
      const pt = (h: number) => q.map(([u, v]): V3 => { const x = -sy * (u - 58.3), y = sy * (83 - v); return [x, y, roofZ(x, y) + h] })
      prism(steel, dark, pt(-0.3), pt(1.3))
    }
  // the globes: a disc of six curved bars on each end slope
  for (const sx of [1, -1]) {
    const R = 13.8, cx = 101, tilt = (12 * Math.PI) / 180, bend = 0.2
    for (const [e0, e1] of [[-0.98, -0.72], [-0.6, -0.36], [-0.25, 0.02], [0.12, 0.38], [0.48, 0.7], [0.79, 0.99]]) {
      const cols: [XY, XY][] = []
      const at2 = (t: number): XY => {
        const c = Math.sqrt(Math.max(0, 1 - t * t))
        return [Math.max(-c, e0 - bend * t * t), Math.min(c, e1 - bend * t * t)]
      }
      // the range of t where the bar has width
      let t1 = 0
      while (t1 < 0.995 && at2(t1 + 0.005)[1] - at2(t1 + 0.005)[0] > 0.04) t1 += 0.005
      for (let k = 0; k <= 12; k++) {
        const t = -t1 + (2 * t1 * k) / 12, [a, b] = at2(t)
        const w = (s: number): XY => { const c = Math.cos(tilt), d = Math.sin(tilt); return [sx * (cx + R * (s * c - t * d)), sx * R * (t * c + s * d)] }
        cols.push([w(a), w(b)])
      }
      const up = ([x, y]: XY, h: number): V3 => [x, y, roofZ(x, y) + h]
      for (let k = 0; k < cols.length - 1; k++) {
        const [a, b] = cols[k], [d, c] = cols[k + 1], mid = centre([up(a, 0), up(b, 0), up(c, 0), up(d, 0)])
        face(panel, [up(a, 0.8), up(b, 0.8), up(c, 0.8), up(d, 0.8)], [0, 0, 1])
        for (const [p, q] of [[a, d], [b, c]] as [XY, XY][]) { const f = [up(p, -0.3), up(q, -0.3), up(q, 0.8), up(p, 0.8)], n = sub(centre(f), mid); face(steel, f, [n[0], n[1], 0]) }
      }
      for (const k of [0, cols.length - 1]) { const [a, b] = cols[k], o = cols[k ? k - 1 : 1], f = [up(a, -0.3), up(b, -0.3), up(b, 0.8), up(a, 0.8)]; face(dark, f, sub(centre(f), up(o[0], 0))) }
    }
  }

  // ---- The two retractable panels, closed, meeting at mid-length.
  {
    const X = 65, Y = 45, pz = (x: number, y: number) => S + 83.3 - 0.0015 * x * x - 0.0022 * y * y
    const pn = (x: number, y: number): V3 => unit([0.003 * x, 0.0044 * y, 1])
    const CH = 2.2 // the bevel round the panels' upper edge
    const nx = 12, ny = 8, X1 = X - CH, Y1 = Y - CH
    const P = (i: number, j: number): V3 => { const x = -X1 + (2 * X1 * i) / nx, y = -Y1 + (2 * Y1 * j) / ny; return [x, y, pz(x, y)] }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const c = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], ns = c.map((p) => pn(p[0], p[1]))
      face(panel, [c[0], c[1], c[2]], [0, 0, 1], [ns[0], ns[1], ns[2]])
      face(panel, [c[0], c[2], c[3]], [0, 0, 1], [ns[0], ns[2], ns[3]])
    }
    // bevel, wall and the dark gap over the fixed roof, round the rim
    const rim: { a: V3; o: V3; n: V3 }[] = []
    const add = (i: number, j: number, n: V3) => { const a = P(i, j), s = X / X1, t = Y / Y1; rim.push({ a, o: [a[0] * s, a[1] * t, pz(a[0] * s, a[1] * t) - 1.4], n }) }
    for (let i = 0; i < nx; i++) add(i, 0, [0, -1, 0])
    for (let j = 0; j < ny; j++) add(nx, j, [1, 0, 0])
    for (let i = nx; i > 0; i--) add(i, ny, [0, 1, 0])
    for (let j = ny; j > 0; j--) add(0, j, [-1, 0, 0])
    for (let k = 0; k < rim.length; k++) {
      const p = rim[k], q = rim[(k + 1) % rim.length], n = p.n
      face(panel, [p.a, q.a, q.o, p.o], [n[0], n[1], 1])
      const w = (r: V3, h: number, ins = 0): V3 => [r[0] - Math.sign(r[0]) * ins, r[1] - Math.sign(r[1]) * ins, roofZ(r[0], r[1]) + h]
      face(roof, [w(p.o, 1.2), w(q.o, 1.2), q.o, p.o], n)
      face(roof, [w(p.o, 1.2), w(q.o, 1.2), w(q.o, 1.2, 0.8), w(p.o, 1.2, 0.8)], [0, 0, -1])
      face(dark, [w(p.o, -1, 0.8), w(q.o, -1, 0.8), w(q.o, 1.2, 0.8), w(p.o, 1.2, 0.8)], n)
    }
    // the fabric's ribs, and the gutter where the two panels meet
    for (const sx of [1, -1]) for (let k = 1; k <= 9; k++) strip(roof, across(sx * (k * 6.2 + 1), -Y1 + 0.4, Y1 - 0.4, 6), 0.7, 0.3, pz)
    strip(dark, across(0, -Y1, Y1, 8), 2.2, 0.16, pz)
    for (const x of [-1.6, 1.6]) strip(roof, across(x, -Y1, Y1, 8), 0.9, 0.8, pz)
    // the bogie openings where the tracks run in
    for (const sx of [1, -1]) for (const sy of [1, -1]) { const z = roofZ(X, AY); box(dark, Math.min(sx * (X - 1), sx * (X + 0.25)), Math.max(sx * (X - 1), sx * (X + 0.25)), sy * AY - 1.9, sy * AY + 1.9, z + 0.4, z + 3.2) }
  }

  // ---- The end walls' framing: five door leaves between posts, the beam over them, the glazed lens and the sign.
  for (const sx of [1, -1]) {
    const ZH = S + 35.6, ZL = S + 37.4
    const zt = (y: number) => roofZ(XE, (y * 48.5) / 47) - 3 // the visor's underside at the wall
    const fx = (d: number) => sx * (XW + d)
    const b3 = (p: Part, y0: number, y1: number, z0: number, z1: number, d: number, back = -0.1) => box(p, Math.min(fx(back), fx(d)), Math.max(fx(back), fx(d)), y0, y1, z0, z1)
    // a glazing bar on the wall: its front and two long sides (its back and ends are against the glass and the frames)
    const rib = (y0: number, y1: number, z0: number, z1: number, d: number) => {
      const X = fx(d), Q = fx(0), f: V3 = [sx, 0, 0], up = y1 - y0 < z1 - z0
      face(steel, [[X, y0, z0], [X, y1, z0], [X, y1, z1], [X, y0, z1]], f)
      for (const s of [0, 1]) {
        if (up) { const y = s ? y1 : y0; face(steel, [[Q, y, z0], [X, y, z0], [X, y, z1], [Q, y, z1]], [0, s ? 1 : -1, 0]) }
        else { const z = s ? z1 : z0; face(steel, [[Q, y0, z], [X, y0, z], [X, y1, z], [Q, y1, z]], [0, 0, s ? 1 : -1]) }
      }
    }
    for (const y of [-29, -17.4, -5.8, 5.8, 17.4, 29]) b3(steel, y - 0.65, y + 0.65, S - 1, ZH, 1.2)
    for (const y of [-37.2, 37.2]) b3(steel, y - 1, y + 1, S - 1, ZH, 1.2)
    for (const y of [-46.4, 46.4]) b3(steel, y - 0.55, y + 0.55, S - 1, zt(46.9), 0.5)
    // the beam, ending where the visor comes down to it
    b3(roof, -43, 43, ZH, ZL, 1.8)
    // mullions and transoms of the doors and of the side bays
    const bays: [number, number][] = [[-45.85, -38.2], [-36.2, -29.65], [-28.35, -18.05], [-16.75, -6.45], [-5.15, 5.15], [6.45, 16.75], [18.05, 28.35], [29.65, 36.2], [38.2, 45.85]]
    for (const [y0, y1] of bays) {
      const n = y1 - y0 > 9 ? 5 : 3
      for (let k = 1; k < n; k++) { const y = y0 + ((y1 - y0) * k) / n; rib(y - 0.09, y + 0.09, S - 0.5, ZH + 0.1, 0.22) }
      for (let k = 0; k < 9; k++) { const z = S + 3.1 + k * 3.9; if (z < ZH) rib(y0 - 0.1, y1 + 0.1, z, z + (k ? 0.2 : 0.45), k ? 0.15 : 0.5) }
    }
    // the lens over the beam
    for (let y = -40; y <= 40; y += 4) if (zt(y) - ZL > 0.5) rib(y - 0.09, y + 0.09, ZL - 0.1, zt(y) + 0.05, 0.22)
    rib(-31, 31, ZL + 1.75, ZL + 1.93, 0.15)
    // "AT&T STADIUM" standing on the beam
    const wd = 33
    for (const q of wordPieces('AT&T STADIUM', 3.9, wd)) {
      const pt = (d: number) => q.map(([u, v]): V3 => [fx(d), sx * (u - wd / 2), ZL + 0.02 + v])
      prism(panel, steel, pt(0.9), pt(1.6), true)
    }
  }

  // ---- The arch legs: four chords, laced on all four faces, broken at the foot onto a pin.
  const LOWER = 0.8 // the lidar's legs lie this much under the low model's circle
  const TOPX = [143, 146.5, 151, 157, 163, 168.5, 173, 176.5], BOTX = [139, 143.5, 148.5, 153.5, 158.5, 163.5, 168.5, 174]
  for (const sy of [1, -1]) for (const sx of [1, -1]) {
    const hw = 2.7, c = 0.55
    const zTop = (x: number) => archTop(x) - LOWER, zBot = (x: number) => RC + Math.sqrt((RR - AD) ** 2 - x * x) - LOWER
    const T = (k: number, s: number): V3 => [sx * TOPX[k], sy * AY + s * hw, zTop(TOPX[k])]
    const B = (k: number, s: number): V3 => [sx * BOTX[k], sy * AY + s * hw, zBot(BOTX[k]) + 0.6]
    const pin = (s: number): V3 => [sx * 186.5, sy * AY + s * 1.7, S + 7]
    const chord = (pts: V3[], w: number) => {
      const secs = pts.map((p, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = unit(sub(b, a)), n = unit([-d[2], 0, d[0]])
        return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [p[0] + n[0] * w * v, p[1] + u * w, p[2] + n[2] * w * v] as V3)
      })
      tube(steel, secs)
    }
    const last = TOPX.length - 1
    for (const s of [1, -1]) {
      chord([...TOPX.map((_, k) => T(k, s)), pin(s)], c)
      chord([...BOTX.map((_, k) => B(k, s)), [pin(s)[0], pin(s)[1], S + 5.2]], c)
      const web = (a: V3, b: V3, w: number) => { const d = unit(sub(b, a)); bar(steel, a, b, [-d[2] * w, 0, d[0] * w], [0, w, 0], false) }
      for (let k = 0; k <= last; k++) {
        if (k) web(T(k, s), B(k, s), 0.3)
        if (k < last) { web(T(k, s), B(k + 1, s), 0.38); web(B(k, s), T(k + 1, s), 0.26) }
      }
      web(T(last, s), [sx * 181, sy * AY + s * 2.2, S + 5.4], 0.3)
      web(B(last, s), [sx * 181.5, sy * AY + s * 2.2, S + 13], 0.38)
    }
    // the rungs and zigzag between the two trusses, above and below
    for (const F of [T, B]) for (let k = 0; k <= last; k++) {
      bar(steel, F(k, -1), F(k, 1), [0.3, 0, 0], [0, 0, 0.3], false)
      if (k < last) { const a = F(k, k % 2 ? 1 : -1), b = F(k + 1, k % 2 ? -1 : 1), d = unit([b[0] - a[0], b[1] - a[1], 0]); bar(steel, a, b, [-d[1] * 0.22, d[0] * 0.22, 0], [0, 0, 0.22], false) }
    }
    // the pin and its plates, and the concrete foot: a wedge rising to a peak behind them
    box(steel, Math.min(sx * 185.3, sx * 189), Math.max(sx * 185.3, sx * 189), sy * AY - 2.6, sy * AY + 2.6, S + 3.6, S + 8.2)
    const prof: XY[] = [[180.5, S - 5], [180.5, S + 0.8], [187.5, S + 4.6], [194.6, S + 7.6], [201, S + 0.8], [201, S - 5]]
    const y0 = sy * AY - 4.3, y1 = sy * AY + 4.3
    prism(roof, roof, prof.map(([x, z]) => [sx * x, y0, z] as V3), prof.map(([x, z]) => [sx * x, y1, z] as V3), true)
  }
  return { roof, panel, steel, glass, endGlass, dark }
}

// ---------------------------------------------------------------- materials and output
// From the daylight photos: the roof and fascias a cool white; the panels a
// touch brighter; the arches, door frames and the wall's lip silver-grey
// painted steel; the leaning side wall and the band above it blue-grey
// glass (lit at night); the end walls paler glass, showing the lit bowl
// through it at night.
const parts = [
  { part: roof, material: finish('att-roof', 0xe4e7e9) },
  { part: panel, material: finish('att-roof-panel', 0xf2f3f2) },
  {
    part: steel,
    material: {
      ...finish('att-arch-steel', 0xaab4bd),
      // the arch legs are floodlit at night (night photo); nothing else on this material
      floodlight: (p: V3) => (Math.abs(p[0]) > 145 && Math.abs(Math.abs(p[1]) - AY) < 6 ? 0.8 : 0),
    },
  },
  { part: glass, material: { ...PALETTE.window, color: 0x76899a } },
  { part: endGlass, material: windowVariant(2, 0x8ea4b6) },
]
const out = parts
const triangles = out.reduce((s, { part }) => s + part.triangles, 0)
for (const { part, material } of out) console.log(material.name.padEnd(18), part.triangles)
if (triangles > 6500) throw new Error(`Triangle budget exceeded: ${triangles}`)
if (import.meta.main) {
const glb = writeGlb('AT&T Stadium', out, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the field below the way/47086748 centroid; bearing 339',
  bearing: 339, elevation: -15, osm: 'way/47086748',
})
if (glb.length > 250000) throw new Error(`File budget exceeded: ${glb.length}`)
const file = new URL('../models/dal-att-stadium.glb', import.meta.url).pathname
await Bun.write(file, glb)
console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)

{
  const d = buildDetail()
  const dParts = [
    { part: d.roof, material: parts[0].material },
    { part: d.panel, material: parts[1].material },
    { part: d.steel, material: { ...finish('att-arch-steel', 0xaab4bd), floodlight: (p: V3) => (Math.abs(p[0]) > 141 && Math.abs(Math.abs(p[1]) - AY) < 6 ? 0.8 : 0) } },
    { part: d.glass, material: parts[3].material },
    { part: d.endGlass, material: parts[4].material },
    { part: d.dark, material: finish('att-dark', 0x59636c) },
  ]
  const n = dParts.reduce((s, { part }) => s + part.triangles, 0)
  for (const { part, material } of dParts) console.log('detail', material.name.padEnd(18), part.triangles)
  if (n > 40000) throw new Error(`Detail triangle budget exceeded: ${n}`)
  const g = writeGlb('AT&T Stadium', dParts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the field below the way/47086748 centroid; bearing 339',
    bearing: 339, elevation: -9.5, osm: 'way/47086748',
  })
  if (g.length > 1.46e6) throw new Error(`Detail file budget exceeded: ${g.length}`)
  const f = new URL('../models/dal-att-stadium.detail.glb', import.meta.url).pathname
  await Bun.write(f, g)
  console.log(`${f}: ${n} triangles, ${g.length} bytes`)
}
}
