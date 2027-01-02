/**
 * The Fillmore Charlotte and The Underground (Mill #2 of the AvidXchange
 * Music Factory) — procedural, CC0-1.0.
 * bun generators/fillmore-charlotte.ts
 *
 * Mill #2 of the John B. Ross and Company Mill is the west arm of the
 * complex, about 170 m long up Hamilton Street from NC Music Factory
 * Boulevard. The Fillmore (2009, about 2,000 people) and The Underground
 * (2016, 750) are venues inside it, each with its own front on the Hamilton
 * Street side across the tour-bus lot; neither is a separate building.
 *
 * From south to north, as the ground falls ~7 m:
 * - the c.1920 mill: a long red-brick block under a near-flat roof behind a
 *   coped parapet, rows of tall segmental-arched windows between brick piers,
 *   one storey on the boulevard and over a raised basement further north; a
 *   flat projection at its south-west corner;
 * - the one-storey projections on the Hamilton Street side, The
 *   Underground's front with its marquee;
 * - the c.1946 section with The Fillmore's front: a long low brick wall of
 *   steel windows over one-storey roofs, a ramp between them up to red double
 *   doors, a dark metal canopy carrying THE FILLMORE in white letters, and over
 *   the roof the corrugated silver metal volume of the hall;
 * - the plain c.1960 hall at the north end, and beside it, by the lawn, the
 *   silver metal tower with the AvidXchange Music Factory logo.
 *
 * Lettering: STYLE.md letters famous signs only; the owner asked for the
 * buildings' own signs here, so THE FILLMORE and the tower's logo are drawn. Both
 * are floodlit (`_FLOODLIGHT`): the letters are lit marquee letters and a
 * floodlight stands at the tower's foot in the photo; no open night photo shows
 * either. The sponsor's panel over the Fillmore's doors is left black, and The
 * Underground's marquee blank, as no open photo shows its sign. The tower's logo
 * is as photographed in 2018; AvidXchange has since redrawn its logo, and no
 * later open photo shows whether the tower was repainted.
 *
 * Evidence:
 *  - Lidar (USGS 3DEP NC Phase 4 Mecklenburg 2016, 1 m) for every height: the
 *    c.1920 mill at 221.9–222.3 m NAVD88 (a 0.4 m gable, drawn flat), its
 *    south-west projection ~222 m, The Underground's projections ~218.4 m,
 *    the c.1946 section's deck ~218.4 m, its parapet ~219 m, with the silver volume at ~221.7 m (south
 *    part) and ~220.2 m (north part), the roofs in front of it ~214.45 m, the
 *    ramp between them 212.9-213.9 m at 75.6-80.5 m up the arm, the Fillmore's
 *    canopy 218.0 m at 77-81.5 m, the metal tower 221.0 m and 4.5 m wide between
 *    its hoods, the north hall ~214.6 m; ground from the lidar's
 *    ground returns (courtyard ~217 m, Hamilton Street 213–216 m, north end
 *    ~209.5 m).
 *  - NC OneMap orthophoto, latest (NC OneMap terms: free and unrestricted use):
 *    white roofs, the canopy's plan (5.3 x 1.9 m) and place.
 *  - AvidxChange_Music_Factory_logo.jpg (HangingCurve, CC BY-SA 4.0, 2018),
 *    https://commons.wikimedia.org/wiki/File:AvidxChange_Music_Factory_logo.jpg:
 *    the tower's north face, rectified on the logo's square; the brick base, the
 *    hoods and the floodlight.
 *  - "CLTblog.com tour of NC Music Factory - The Fillmore" (James Willamor,
 *    CC BY-SA 2.0), https://www.flickr.com/photos/81464596@N00/3619695717: the
 *    letters' depth and the canopy's sloping underside.
 *  - Photos: FillmoreCharlotte.jpg (HangingCurve, CC BY-SA 4.0, Wikimedia
 *    Commons, 2018: the Fillmore front — brick, tall windows, red doors, dark
 *    canopy and white letters, the coped parapet, the silver volume behind);
 *    Southern_Asbestos_Company_Mills.jpg (James Willamor, CC BY-SA 3.0, 2007
 *    aerial: the long brick mill with two rows of windows on its east face, the
 *    silver metal volume, the low north hall); Greenville,_Charlotte,_NC,_USA_-
 *    _panoramio.jpg (James Willamor, CC BY-SA 3.0, 2009, from the amphitheatre:
 *    the east face, its windows and coping, the silver volume); Mapillary
 *    street panoramas on Hamilton Street (2022, CC BY-SA 4.0): the Fillmore
 *    sign facing the lot, The Underground's marquee on the projection nearer
 *    the street.
 *  - OSM: way/414800516 outlines both mills and the bridge between them; this
 *    model covers its west arm and `music-factory-mill` the rest, so both are
 *    placed at the same minzoom. (OSM puts The Fillmore's name on way/957549179,
 *    Mill #1; the photos put its door here.)
 *
 * Corrected in the 2026 sign rework: the Fillmore's front stood 10 m too far
 * south; a 6 m block at 98-105 m that lidar shows to be two vent pipes is gone;
 * the metal tower was 6.8 m wide and metal to the ground.
 *
 * Estimated: window counts and sizes away from the Fillmore's front; The
 * Underground's marquee; the logo's scale (4.0 m, from the tower's width). Map frame: x east, y north, z up; bearing 0.
 */
import { Part, type V3 } from './mesh'
import { Pen, strokes, type Pt } from './lettering'
import { shape, type Face } from './venue-kit'
import { PALETTE, finish } from './palette'
import { BRICK, DOORS, GREY, SILVER, plant, MILL2, MILL2_EAST, axes, build, centroid, clean, flatZ, ground, inside, quad, softBox, earcut, tri, write, lowest, solid, type Built, type Mats, type XY, type Zone } from './music-factory-mill'

// THE FILLMORE's centre-lines, traced from FillmoreCharlotte.jpg (2576 px wide,
// square-on): pixels from the left end and up from the canopy. 108 px is a
// cap height; the canopy, 5.3 m wide in lidar and the orthophoto, is 600 px.
const PX = 5.3 / 600, WEIGHT = 17
function fillmore(n: number): Pt[][] {
  const p = new Pen(), T = 99.5, M = 53, B = 8.5
  const stem = (x: number) => p.moveTo([x, 0]).lineTo([x, 108])
  const bar = (x0: number, x1: number, y: number) => p.moveTo([x0, y]).lineTo([x1, y])
  bar(0, 40, T); p.moveTo([19, 0]).lineTo([19, T])                     // T
  stem(53); stem(80); bar(53, 80, M)                                   // H
  stem(106); bar(106, 133, T); bar(106, 132, M); bar(106, 133, B)      // E
  stem(163); bar(163, 191, T); bar(163, 191, M)                        // F
  stem(210)                                                            // I
  stem(235); bar(235, 265, B)                                          // L
  stem(284); bar(284, 315, B)                                          // L
  stem(332); stem(376)                                                 // M
  p.moveTo([335, 104]).lineTo([354, 42]).lineTo([373, 104])
  p.moveTo([399, 25]).lineTo([399, 83]).arc([414, 83], -Math.PI, 2 * n) // O
    .lineTo([429, 25]).arc([414, 25], -Math.PI, 2 * n)
  stem(464); p.moveTo([464, T]).lineTo([476, T]).arc([476, 76.5], -Math.PI, 2 * n).lineTo([464, 53.5]) // R
  p.moveTo([474, 53]).quadTo([493, 50], [493, 34], n).lineTo([493, 0])
  stem(516); bar(516, 542, T); bar(516, 541, M); bar(516, 542, B)      // E
  return p.paths
}

// The AvidXchange tower's lettering, traced from AvidxChange_Music_Factory
// _logo.jpg rectified on the logo's square: 1 is the square's side, (0, 0) its
// lower left corner.
function musicFactory(n: number): { bold: Pt[][]; medium: Pt[][]; small: Pt[][] } {
  const b = new Pen(), f = new Pen(), s = new Pen()
  b.moveTo([0.117, -0.42]).lineTo([0.117, -0.262]).cubicTo([0.17, -0.245], [0.22, -0.25], [0.22, -0.31], n).lineTo([0.22, -0.42])
  b.moveTo([0.207, -0.262]).cubicTo([0.26, -0.24], [0.32, -0.25], [0.32, -0.32], n).lineTo([0.32, -0.42])
  b.moveTo([0.392, -0.238]).lineTo([0.392, -0.34]).cubicTo([0.392, -0.42], [0.44, -0.41], [0.503, -0.402], n).lineTo([0.503, -0.238])
  b.moveTo([0.665, -0.262]).cubicTo([0.6, -0.25], [0.565, -0.255], [0.57, -0.285], n)
    .cubicTo([0.575, -0.325], [0.66, -0.325], [0.655, -0.375], n).cubicTo([0.65, -0.41], [0.6, -0.41], [0.548, -0.398], n)
  b.moveTo([0.72, -0.24]).lineTo([0.72, -0.422])
  b.moveTo([0.9, -0.262]).cubicTo([0.82, -0.24], [0.785, -0.27], [0.785, -0.33], n).cubicTo([0.785, -0.4], [0.83, -0.415], [0.905, -0.402], n)
  f.moveTo([0.185, -0.467]).cubicTo([0.13, -0.465], [0.115, -0.475], [0.115, -0.52], n).lineTo([0.115, -0.667])
  f.moveTo([0.115, -0.532]).lineTo([0.185, -0.532])
  f.moveTo([0.198, -0.535]).cubicTo([0.25, -0.53], [0.282, -0.53], [0.282, -0.57], n).lineTo([0.282, -0.65])
    .cubicTo([0.24, -0.655], [0.198, -0.66], [0.197, -0.62], n).cubicTo([0.197, -0.58], [0.23, -0.585], [0.282, -0.585], n)
  f.moveTo([0.42, -0.535]).cubicTo([0.35, -0.53], [0.328, -0.55], [0.328, -0.59], n).cubicTo([0.328, -0.645], [0.36, -0.655], [0.423, -0.65], n)
  f.moveTo([0.451, -0.478]).lineTo([0.451, -0.62]).cubicTo([0.452, -0.65], [0.47, -0.655], [0.5, -0.652], n)
  f.moveTo([0.451, -0.532]).lineTo([0.52, -0.532])
  f.circle([0.598, -0.592], 0.052, 0.058, 4 * n)
  f.moveTo([0.695, -0.667]).lineTo([0.695, -0.55]).cubicTo([0.71, -0.53], [0.74, -0.533], [0.765, -0.533], n)
  f.moveTo([0.787, -0.522]).lineTo([0.845, -0.635])
  f.moveTo([0.897, -0.522]).lineTo([0.85, -0.65]).cubicTo([0.83, -0.7], [0.81, -0.703], [0.776, -0.702], n)
  // avidxchange: x-height 0.075, stroke 0.02.
  const a = (x: number) => s.moveTo([x, -0.12]).cubicTo([x + 0.03, -0.118], [x + 0.046, -0.12], [x + 0.046, -0.14], n).lineTo([x + 0.046, -0.177])
    .cubicTo([x + 0.02, -0.178], [x, -0.182], [x, -0.163], n).cubicTo([x, -0.145], [x + 0.02, -0.147], [x + 0.046, -0.147], n)
  const bowl = (x: number) => s.moveTo([x + 0.047, -0.121]).cubicTo([x + 0.015, -0.118], [x, -0.122], [x, -0.148], n).cubicTo([x, -0.18], [x + 0.02, -0.178], [x + 0.047, -0.175], n)
  const arch = (x: number, top: number) => s.moveTo([x, -0.185]).lineTo([x, top]).moveTo([x, -0.122]).cubicTo([x + 0.03, -0.118], [x + 0.045, -0.12], [x + 0.045, -0.142], n).lineTo([x + 0.045, -0.185])
  a(0.112); s.moveTo([0.172, -0.11]).lineTo([0.202, -0.178]).lineTo([0.232, -0.11])
  s.moveTo([0.262, -0.11]).lineTo([0.262, -0.185]).moveTo([0.262, -0.08]).lineTo([0.262, -0.1])
  bowl(0.292); s.moveTo([0.34, -0.07]).lineTo([0.34, -0.185])
  s.moveTo([0.37, -0.11]).lineTo([0.425, -0.185]).moveTo([0.425, -0.11]).lineTo([0.37, -0.185])
  bowl(0.452); arch(0.52, -0.07); a(0.596); arch(0.675, -0.11)
  bowl(0.752); s.moveTo([0.8, -0.115]).lineTo([0.8, -0.185]).cubicTo([0.8, -0.215], [0.78, -0.212], [0.752, -0.21], n)
  s.moveTo([0.83, -0.15]).lineTo([0.878, -0.15]).cubicTo([0.88, -0.118], [0.83, -0.105], [0.83, -0.15], 2 * n).cubicTo([0.83, -0.182], [0.85, -0.178], [0.88, -0.175], n)
  return { bold: b.paths, medium: f.paths, small: s.paths }
}

export function buildFillmore(detail = false): Built {
  const wall = new Part(), roof = new Part(), win = new Part(), silver = new Part(), blue = new Part(), green = new Part()
  // The doors are red in the detail model; in the low one they share the
  // windows' material, which also glows, so that it keeps to six.
  const doors = detail ? new Part() : win
  // Dark metal copings and white membrane roofs (photos; orthophoto).
  const m: Mats = { wall, roof, eave: roof, win, deck: silver }
  const ax = axes(25.5), P = MILL2
  /** A point in the arm's frame: s up the street, t across it (east +). */
  const at = (s: number, t: number) => ax.at(s, t)

  // The two fronts, placed first so the window bays leave room for them.
  const FILL_S = 78.6, FILL_T = -89.4
  DOORS.push({ p: at(FILL_S, FILL_T), r: 3.1 })
  const UNDERGROUND_DOOR: [XY, XY, number] = [[-103.2, 68.9], [-91.3, 94.6], 0.62]
  {
    const [A, B, f] = UNDERGROUND_DOOR
    DOORS.push({ p: [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f], r: 2.6 })
  }

  const zones: Zone[] = []
  const add = (z: Zone) => { if (z.poly.length >= 3) zones.push(z) }
  // The c.1920 mill: tall segmental-arched windows between brick piers, two
  // rows where the ground falls away.
  add({ poly: ax.band(P, -45, 60, -88.5, 1e4), z: flatZ(222.3), rows: [[218.2, 220.9], [214.4, 216.7]], pitch: 3.9, winW: 2.1, piers: true })
  // Its flat south-west projection: steel windows, one row.
  add({ poly: ax.band(P, -45, -21.5, -1e4, -88.5), z: flatZ(222.0), rows: [[218.0, 220.6]], pitch: 4.5, square: true })
  // The one-storey projections on Hamilton Street: The Underground.
  add({ poly: ax.band(P, -21.5, 60, -1e4, -88.5), z: flatZ(218.4), rows: [[215.0, 217.4]], pitch: 6.0, winW: 2.2, square: true })
  // The c.1946 section: The Fillmore's long front of steel windows (2.6 m
  // apart, 1.2 by 1.7 m in the 2018 photo), and its east face to the lawn.
  add({ poly: ax.band(P, 60, 101.4, FILL_T, -75), z: flatZ(219.0), rows: [[215.1, 216.8]], pitch: 2.6, winW: 1.25, square: true })
  add({ poly: ax.band(P, 60, 101.4, -75, 1e4), z: flatZ(219.0), rows: [[215.4, 218.0]], pitch: 3.3, winW: 2.0, square: true })
  // The c.1960 hall at the north end: low, plain brick between pilasters.
  add({ poly: ax.band(P, 101.4, 200), z: flatZ(214.6), rows: [[211.0, 213.6]], pitch: 7.0, winW: 1.4, square: true, piers: true, infill: (o, row, i) => i % 3 !== 1 })
  build(zones, m, [MILL2_EAST])
  plant(roof, [[-30, 120, 214.6, 25.5], [-20, 132, 214.6, 25.5], [-58, 60, 222.3, 25.5], [-50, 48, 222.3, 25.5], [-66, 30, 222.3, 25.5], [-44, 78, 222.3, 25.5]])

  // One-storey roofs either side of the Fillmore's ramp, which climbs between
  // them from the lot to the doors (lidar: roofs 214.45 m, ramp 212.9-213.9).
  const R0 = 75.6, R1 = 80.5, RAMP = (t: number) => 213.9 - Math.max(0, -91.5 - t) * 0.06
  for (const T of [ax.band(P, 60, R0, -1e4, FILL_T), ax.band(P, R1, 101.4, -1e4, FILL_T)]) {
    const Z = 214.45
    for (let i = 0; i < T.length; i++) {
      const A = T[i], B = T[(i + 1) % T.length], z = Math.min(ground(A), ground(B)) - 2
      if (Math.abs(ax.t(A) - FILL_T) < 0.1 && Math.abs(ax.t(B) - FILL_T) < 0.1) continue // against the front
      quad(wall, [A[0], A[1], z], [B[0], B[1], z], [B[0], B[1], Z], [A[0], A[1], Z], [B[1] - A[1], A[0] - B[0], 0])
    }
    for (const [i, j, k] of earcut(T)) tri(silver, [T[i][0], T[i][1], Z], [T[j][0], T[j][1], Z], [T[k][0], T[k][1], Z], [0, 0, 1])
  }
  {
    const q = (s: number, t: number, z = RAMP(t)): V3 => [...at(s, t), z]
    quad(roof, q(R0, -91.5), q(R0, FILL_T), q(R1, FILL_T), q(R1, -91.5), [0, 0, 1])
    quad(roof, q(R0, -108), q(R0, -91.5), q(R1, -91.5), q(R1, -108), [0, 0, 1])
    // Its open sides and foot, down into the ground.
    quad(wall, q(R0, -108), q(R0, -99.4), q(R0, -99.4, 210), q(R0, -108, 210), [-ax.u[0], -ax.u[1], 0])
    quad(wall, q(R0, -108), q(R1, -108), q(R1, -108, 210), q(R0, -108, 210), [-ax.r[0], -ax.r[1], 0])
  }

  // The silver metal volume over the c.1946 section: taller at its south end
  // (lidar), seen over the parapet from Hamilton Street and the Fillmore door.
  const box = (s0: number, s1: number, t0: number, t1: number): XY[] => clean([at(s0, t0), at(s1, t0), at(s1, t1), at(s0, t1)])
  softBox(silver, box(62, 73.5, -80, -63), 217.6, 221.7, 0.3)
  softBox(silver, box(73.5, 98, -80, -63), 217.6, 220.2, 0.3)
  // On the hall's east side, by the amphitheatre lawn: a taller brick block
  // and, on the same brick base, the silver metal tower (lidar 217.8 m and
  // 221 m) with its louvre hoods. They stand just east of the OSM outline.
  softBox(wall, box(112.8, 119, -57.2, -48.8), 209, 217.5, 0.25, roof)
  softBox(roof, box(112.65, 119.15, -57.35, -48.65), 217.3, 217.8, 0.15)
  const TW = -54.25, TE = -49.75, TN = 131.6
  solid(wall, box(119, TN + 0.05, TW - 0.05, TE + 0.05), 208, 213.4, roof)
  softBox(silver, box(119, TN, TW, TE), 213.4, 221.0, 0.15)
  /** A hood on the tower: silver outside, dark louvres below. */
  const hood = (s0: number, s1: number, t0: number, t1: number, z0: number, z1: number) => {
    const c = box(s0, s1, t0, t1)
    solid(silver, c, z0, z1)
    quad(roof, [...c[0], z0], [...c[1], z0], [...c[2], z0], [...c[3], z0], [0, 0, -1])
  }
  hood(120, 130.6, TE, TE + 0.9, 219.4, 220.65)
  hood(TN, TN + 0.6, TW + 0.2, TE - 0.2, 220.4, 220.9)

  // The complex's sign on the tower's north end: the AvidXchange X on its blue
  // square, and "avidxchange music factory" in grey on the silver.
  {
    const W = 4, H = 3.9, Z0 = 216.45
    const face: Face = (u, v, w) => [...at(TN + w, TW + 0.25 + (1 - u) * W), Z0 + v * H]
    const n = detail ? 4 : 1, r = 0.19, c = 1 - r, field: Pt[] = []
    for (const [cu, cv, a0] of [[c, r, -90], [c, c, 0], [r, c, 90], [r, r, 180]])
      for (let k = 0; k <= n; k++) { const a = (a0 + 90 * k / n) * Math.PI / 180; field.push([cu + r * Math.cos(a), cv + r * Math.sin(a)]) }
    shape(blue, face, field, 0.04)
    // The white chevron pair, one arm over the other, and the green arms.
    shape(silver, face, [[0.17, 0.17], [0.37, 0.17], [0.595, 0.5], [0.365, 0.833], [0.168, 0.833], [0.395, 0.5]], 0.07)
    shape(green, face, [[0.5, 0.648], [0.6, 0.51], [0.82, 0.83], [0.625, 0.83]], 0.07)
    shape(green, face, [[0.5, 0.352], [0.63, 0.168], [0.83, 0.168], [0.6, 0.49]], 0.07)
    const text = musicFactory(detail ? 4 : 2), opt = { depth: 0.03, place: face, flat: true }
    strokes(roof, text.bold, { ...opt, width: 0.043 })
    strokes(roof, text.medium, { ...opt, width: 0.036 })
    if (detail) strokes(roof, text.small, { ...opt, width: 0.02 })
  }

  /**
   * A front on wall A→B at fraction f: doors `doorW` wide and `doorH` tall
   * from `sill`, and a flat dark canopy `w` wide projecting `D`, carrying a
   * white letter board `board` tall set back on its top.
   */
  function marquee(A: XY, B: XY, f: number, w: number, sill: number, doorW: number, doorH: number, D: number, board: number, out?: XY) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]
    // Outward is whichever side of the wall is outside the building.
    const mid: XY = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]
    const o: XY = out ?? (inside(P, [mid[0] + u[1], mid[1] - u[0]]) ? [-u[1], u[0]] : [u[1], -u[0]])
    const pt = (s: number, d: number, z: number): V3 => [A[0] + u[0] * s + o[0] * d, A[1] + u[1] * s + o[1] * d, z]
    const c = L * f, n: V3 = [o[0], o[1], 0]
    // Red doors, lit at night as the entrance.
    quad(doors, pt(c - doorW / 2, 0.06, sill), pt(c + doorW / 2, 0.06, sill), pt(c + doorW / 2, 0.06, sill + doorH), pt(c - doorW / 2, 0.06, sill + doorH), n)
    const slab = (d0: number, d1: number, a: number, b: number, za: number, zb: number, face: Part, rest: Part) => {
      quad(face, pt(a, d1, za), pt(b, d1, za), pt(b, d1, zb), pt(a, d1, zb), n)
      quad(rest, pt(a, d0, za), pt(a, d0, zb), pt(a, d1, zb), pt(a, d1, za), [-u[0], -u[1], 0])
      quad(rest, pt(b, d0, za), pt(b, d1, za), pt(b, d1, zb), pt(b, d0, zb), [u[0], u[1], 0])
      quad(rest, pt(a, d0, zb), pt(b, d0, zb), pt(b, d1, zb), pt(a, d1, zb), [0, 0, 1])
      quad(rest, pt(a, d0, za), pt(a, d1, za), pt(b, d1, za), pt(b, d0, za), [0, 0, -1])
    }
    // The canopy, its front a little deeper than its sides, and the board.
    const z0 = sill + doorH + 0.3
    slab(0.06, D, c - w / 2, c + w / 2, z0, z0 + 0.9, roof, roof)
    slab(D * 0.45, D * 0.45 + 0.3, c - w / 2 + 0.2, c + w / 2 - 0.2, z0 + 0.9, z0 + 0.9 + board, silver, silver)
  }
  // The Fillmore's front at the head of its ramp: red double doors under a
  // black panel, a dark metal canopy whose underside slopes up to a pale lip,
  // and on the lip THE FILLMORE, white-faced channel letters 0.95 m tall.
  {
    const face: Face = (u, v, w) => [...at(FILL_S + 2.65 - u, FILL_T - w), v]
    const Q = (p: Part, a: V3, c: V3, d: V3, e: V3, n: V3) => quad(p, face(...a), face(...c), face(...d), face(...e), [face(...n)[0] - face(0, 0, 0)[0], face(...n)[1] - face(0, 0, 0)[1], n[1]])
    const W = 5.3, D = 1.9, LIP = 218.0, BACK = 217.05, SILL = 213.9
    Q(doors, [0.7, SILL, 0.05], [4.6, SILL, 0.05], [4.6, SILL + 2.2, 0.05], [0.7, SILL + 2.2, 0.05], [0, 0, 1])
    Q(roof, [0.7, SILL + 2.2, 0.05], [4.6, SILL + 2.2, 0.05], [4.6, BACK + 0.1, 0.05], [0.7, BACK + 0.1, 0.05], [0, 0, 1])
    if (detail) for (const x of [1.67, 2.65, 3.62]) Q(roof, [x - 0.03, SILL, 0.08], [x + 0.03, SILL, 0.08], [x + 0.03, SILL + 2.2, 0.08], [x - 0.03, SILL + 2.2, 0.08], [0, 0, 1])
    Q(roof, [0, LIP, 0], [W, LIP, 0], [W, LIP, D], [0, LIP, D], [0, 1, 0])
    Q(roof, [0, BACK, 0], [W, BACK, 0], [W, LIP - 0.12, D], [0, LIP - 0.12, D], [0, -1, 0.5])
    Q(silver, [0, LIP - 0.12, D], [W, LIP - 0.12, D], [W, LIP, D], [0, LIP, D], [0, 0, 1])
    for (const [x, n] of [[0, -1], [W, 1]]) {
      const o = [face(n, 0, 0)[0] - face(0, 0, 0)[0], face(n, 0, 0)[1] - face(0, 0, 0)[1], 0] as V3
      quad(roof, face(x, BACK, 0), face(x, LIP, 0), face(x, LIP, D), face(x, LIP - 0.12, D), o)
    }
    const place: Face = (u, v, w) => face(0.27 + u * PX, LIP + v * PX, D - 0.3 + w)
    const paths = fillmore(detail ? 3 : 2)
    if (detail) strokes(roof, paths, { width: WEIGHT + 9, depth: 0.2, place, back: true })
    strokes(silver, paths, { width: WEIGHT, depth: detail ? 0.22 : 0.2, place, flat: true })
    // From behind, over the parapet, the low letters still need a back.
    if (!detail) strokes(roof, paths, { width: WEIGHT, depth: 0.1, place: (u, v, w) => place(u, v, 0.2 - w), flat: true })
  }
  // The Underground's smaller marquee on the west projection.
  marquee(...UNDERGROUND_DOOR, 4.6, ground([-96.8, 82.8]) + 0.2, 2.4, 2.4, 1.6, 0.6)

  const anchor = centroid(MILL2), base = lowest(clean(MILL2))
  // Lit after dark: THE FILLMORE's letters, and the tower's sign, which has a
  // floodlight at its foot. `p` is in the model's frame.
  const lit = (p: V3, n: V3) => {
    const q: XY = [p[0] + anchor[0], p[1] + anchor[1]], s = ax.s(q), t = ax.t(q), z = p[2] + base
    if (z > 218.02 && z < 219.1 && Math.abs(s - FILL_S) < 2.6 && t < FILL_T - 1.5 && t > FILL_T - 2) return 1
    return s > 131.5 && n[0] * ax.u[0] + n[1] * ax.u[1] > 0.9 && z > 213.3 ? 0.75 - 0.05 * (z - 213.4) : 0
  }
  return {
    id: 'fillmore-charlotte', name: 'The Fillmore Charlotte', anchor, base, height: 222.3 - base,
    parts: [
      { part: wall, material: BRICK },
      { part: roof, material: GREY },
      { part: win, material: PALETTE.window },
      { part: silver, material: { ...SILVER, floodlight: lit } },
      { part: blue, material: { ...finish('avidxchange-blue', 0x2f5fa0), floodlight: lit } },
      { part: green, material: { ...finish('avidxchange-green', 0x6cb44a), floodlight: lit } },
      // The Fillmore's red doors are its front: lit at night as the entrance.
      ...(detail ? [{ part: doors, material: { ...PALETTE.entrance, color: 0xc4473e } }] : []),
    ],
  }
}

if (import.meta.main) {
  await write(buildFillmore())
  DOORS.length = 0
  await write(buildFillmore(true), 9000, true)
}
