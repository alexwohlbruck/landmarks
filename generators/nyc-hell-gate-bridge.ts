/**
 * Hell Gate Bridge (1917; Gustav Lindenthal, towers by Henry Hornbostel) —
 * procedural, CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-hell-gate-bridge.ts
 *
 * The arch span and its two stone towers. The rest of the crossing is three
 * more models that meet this one's deck at the towers' outer faces and use
 * the kit exported here:
 * - nyc-hell-gate-bridge-queens-viaduct: Astoria, the Queens tower south;
 * - nyc-hell-gate-bridge-wards-island-viaduct: Wards Island and the four
 *   Little Hell Gate spans;
 * - nyc-hell-gate-bridge-bronx-viaduct: Randalls Island, the Bronx Kill
 *   spans and the Bronx.
 * One model can't hold the 4.9 km: the four low models come to about 17,000
 * triangles and 800 KB, against 6,500 and 250 KB for one. They divide where
 * OSM's three man_made=bridge outlines do, the northern one again in two at
 * the pylon between Little Hell Gate and Randalls Island.
 *
 * Map frame: x across the bridge, y along it (toward Wards Island), z up,
 * metres; origin at the middle of the span. Placed at bearing 314.79°, the
 * line between the towers' tops in the lidar.
 *
 * Placement, corrected 31 December 2026. The survey is cast in the map's own mercator
 * plane (as src/roadways.ts, planFrame), which the first version got up to 5.4 m wrong at
 * the ends of the long models by taking 110,574 m to a degree of latitude. The lidar is in
 * NAD83(2011), which lies 0.4 m east and 1.0 m south of the WGS84 the map and OSM use here;
 * the anchors carry that shift (OSM's deck outline fits the lidar with 0.9 and 1.4 m).
 * So the bearing is 314.79 (it was 314.6), the anchor moved 1.0 m north and 0.4 m west, and
 * lengths along the bridge are drawn 1.00333 times those below (`STRETCH`).
 *
 * What makes it the Hell Gate Bridge: a steel through-arch whose top chord
 * rises in a long curve and flattens into the towers, while the bottom chord
 * springs from the towers' feet; the deck hung through the middle; two
 * massive granite towers, open on all four sides at the tracks under a heavy
 * cornice and an arcaded parapet; the steel a faded crimson.
 *
 * Changed in December 2026 from the first model, whose arch, tower outline and
 * colours are kept:
 * - the towers' end faces had one 9 m arch with its sill over the tracks. The
 *   photos show a great arch the tracks pass through (about 15.6 m wide,
 *   scaled from the 34.4 m top stage) and a small arch either side, so the
 *   track bed now runs through the towers;
 * - the parapet's arcade, 11 openings by 6;
 * - 23 web panels, as published, for 14, with the middle one crossed;
 * - three tracks on the deck, whose bed now falls 0.5 m to the towers as the
 *   lidar shows (it was level);
 * - the plinth stands about 6 m out of the ground on the river side, as in
 *   the photos (its ledge was at the ground);
 * - y = 0 (below).
 *
 * Heights. In this file z is metres above -1 m NAVD88, the river in the
 * lidar; `toGround` then lowers the model so that y = 0 is the lowest ground
 * its towers stand on, 4.1 m NAVD88. The first model kept y = 0 on the river,
 * but nothing in it touches the river, so its lowest point was y = 5.18. A map
 * with terrain reads the towers' feet and stands it right either way; one
 * without puts y = 0 on flat ground and had the towers 5 m up in the air.
 *
 * Sources:
 * - OSM: way/394608567 (man_made=bridge, the span's outline), towers
 *   way/1016643613 (Wards Island) and way/1016643614 (Queens),
 *   bridge:support, about 44 x 27 m at their feet.
 * - Lidar (USGS 3DEP NY_NewYorkCity, flown March–April 2014): the top chord's top, over -1 m
 *   NAVD88, 94.2 m at the crown, 89.5 at ±50 m, 75.4 at ±100, 61.7 at ±130, 58
 *   m where it meets the towers; bottom chord about 76–81 m at the crown,
 *   66–70 at ±60, at the deck near ±100 and down to about 18–22 m at ±140; the
 *   trusses 20 m apart; the track bed 44.86 m NAVD88 at mid-span and 44.36 at
 *   the towers' outer faces; tower tops 74.1 m, their top stage 34.4 m across
 *   and 21 m along, centred 165–166 m either side of mid-span.
 * - Published: arch span 977.5 ft (298 m) clear, 1,017 ft between the towers'
 *   centres; 23 panels; towers 250 ft (76 m) above the water; 135 ft (41 m)
 *   clearance; 17,000 ft (5.2 km) with the approaches (Wikipedia "Hell Gate
 *   Bridge"; HAER NY-88 and NY-121).
 * - Photos (Wikimedia Commons), all evidence:
 *   - "Hell Gate Bridge south abutment tower", the tower's arches, arcaded
 *     parapet, slits, balustrade; the viaduct's piers (HAER, Public
 *     domain):
 *     https://commons.wikimedia.org/wiki/File:Hell_Gate_Bridge_south_abutment_tower._Queens,_Queens_Co.,_NY._Sec._4207,_MP_7.29._-_Northeast_Railroad_Corridor,_Amtrak_Route_between_New_Jersey-New_York_and_New_York_HAER_NY,31-NEYO,167-14.tif
 *   - the whole arch and both towers from the air (Jet Lowe, HAER, Public
 *     domain):
 *     https://commons.wikimedia.org/wiki/File:PERSPECTIVE_VIEW_OF_HELL_GATE_BRIDGE_LOOKING_WEST_-_New_York_Connecting_Railroad,_Hell_Gate_Bridge,_Spanning_East_River,_Wards_Island_and_Astoria,_New_York,_New_York_County,_NY_HAER_NY,31-NEYO,176-1.tif
 *   - side-on from the south-west: 23 panels, the web, the middle X
 *     (Rhododendrites, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:Hell_Gate_Bridge_(84459)p.jpg
 *   - the span and both viaducts from the south-west (Rhododendrites, CC
 *     BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:Hell_Gate_Bridge_(60275p).jpg
 *   - the end face of a tower from a train: the great arch over the tracks,
 *     the two small ones (Chris Luth (Cluth), CC BY-SA 3.0):
 *     https://commons.wikimedia.org/wiki/File:HellGateApproach.JPG
 *   - the deck's edge and railing from below (TheCatalyst31, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:Triborough_Bridge_under_Hell_Gate_Bridge,_October_2025_01.jpg
 * - Fitted to the lidar: bottom chord z = 78.5 - 0.00295 y² (centreline);
 *   top chord 92.4 - 0.00188 y² out to ±120 m, then easing flat into the
 *   towers at 56.2 m.
 * - Scaled from photos: the towers' openings, slits, balustrades, cornice,
 *   parapet arcade and batter; the members' sizes (drawn a little heavy).
 * - Track bed: dark tie bands on paler ballast, three tracks and an empty
 *   fourth bay on the east side, from USGS NAIP (public domain).
 * - Colour: the steel reads a faded crimson to mauve in daylight photos,
 *   drawn at the palette's terracotta lightness; the towers' granite
 *   buff-grey (#c5b9a9 to #d4cdbb lit).
 *
 * Standing on the terrain: the towers' bases run down to the ground vertex by
 * vertex, from 2 m tables of Mapterhorn heights (the map's terrain) in this
 * frame, so the map sees them line up with its DEM and moves the bridge onto
 * it whole.
 *
 * Doubts: the catenary over the arch and the walkways' mesh panels are left
 * out or simplified; the towers' inner room is drawn plain; nothing on the
 * bridge is drawn lit, as the one dusk photo found shows it dark.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { archWall, box, beam, countParts } from './nyc-manhattan-bridge'
import { quadOut } from './nyc-george-washington-bridge'
import { band, chamferedRect, footedLoft, groundAt, stations, strip, type GroundGrid } from './bridge-kit'

// ---- Shared by the bridge's three models --------------------------------------

export const STEEL: Swatch = finish('hell-gate-red', 0xa8676b)
export const WEATHERED: Swatch = finish('weathered-steel', 0x7d6460)
export const GRANITE: Swatch = finish('granite', 0xd3cab9)
export const CONCRETE: Swatch = finish('concrete', 0xc9bca4)
export const BALLAST: Swatch = finish('ballast', 0xaaa08f)
export const TIES: Swatch = finish('ties', 0x857c73)

const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A flat convex polygon, fanned from its first corner, wound to face `hint`. */
export function poly(p: Part, pts: V3[], hint: V3) {
  let n: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < pts.length; i++) {
    const c = cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))
    n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]]
  }
  n = unit(n)
  if (dot3(n, hint) < 0) n = [-n[0], -n[1], -n[2]]
  for (let i = 1; i + 1 < pts.length; i++) {
    if (Math.hypot(...cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))) < 1e-5) continue
    p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [n, n, n])
  }
}

/** A box between two matching four-corner loops; `skip` leaves out sides, `ends` the loops themselves. */
export function block(p: Part, a: V3[], b: V3[], { ends = [true, true], skip = [] as number[] } = {}) {
  const c: V3 = [0, 1, 2].map((k) => [...a, ...b].reduce((s, q) => s + q[k], 0) / 8) as V3
  const out = (q: V3[]) => { const m: V3 = [0, 1, 2].map((k) => q.reduce((s, v) => s + v[k], 0) / 4 - c[k]) as V3; poly(p, q, m) }
  if (ends[0]) out(a)
  if (ends[1]) out(b)
  for (let i = 0; i < 4; i++) if (!skip.includes(i)) out([a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]])
}

/** A truss member: a flat strip for a low model (double-sided steel), a square bar for a detail one. */
export function member(p: Part, a: V3, b: V3, w: number, n: V3, detail: boolean) {
  if (detail) beam(p, a, b, w, w, n)
  else strip(p, a, b, w, n)
}

// ---- The arch -------------------------------------------------------------------

const STRETCH = 1.00333          // lengths below are as first measured, 0.33% short
const SPAN = 151                 // springing at the towers' inner faces, |y|
const TOWER_IN = 154             // where the top chord meets the towers
const TRUSS = 10                 // truss planes, |x|
const DECK0 = 40.3               // underside of the deck girders
/** The top of the track bed: lidar, 44.86 m NAVD88 at mid-span, 44.36 at the towers' outer faces. */
const bed = (y: number) => 45.86 - 0.5 * (y / 176) ** 2

const zb = (y: number) => 78.5 - 0.00295 * y * y
function zt(y: number) {
  const a = Math.abs(y)
  if (a <= 120) return 92.4 - 0.00188 * a * a
  // Ease from the parabola's slope at 120 m to flat at the towers.
  const h = TOWER_IN - 120, t = Math.min(1, (a - 120) / h)
  const p0 = 92.4 - 0.00188 * 120 * 120, m0 = -2 * 0.00188 * 120 * h, p1 = 56.2
  return (2 * t ** 3 - 3 * t ** 2 + 1) * p0 + (t ** 3 - 2 * t ** 2 + t) * m0 + (-2 * t ** 3 + 3 * t ** 2) * p1
}

/** A chord: a w (across) x h (deep) box section swept along z(y) in the plane x = xc. */
function chord(p: Part, xc: number, z: (y: number) => number, y0: number, y1: number, w: number, h: (y: number) => number, n: number) {
  const sec = (y: number): V3[] => {
    const d = 0.5, ty = 2 * d, tz = z(y + d) - z(y - d), l = Math.hypot(ty, tz)
    const N: [number, number] = [-tz / l, ty / l] // up-normal in the y-z plane
    const hh = h(y) / 2
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [xc + (a * w) / 2, y + b * hh * N[0], z(y) + b * hh * N[1]] as V3)
  }
  for (let i = 0; i < n; i++) {
    const ya = y0 + ((y1 - y0) * i) / n, yb = y0 + ((y1 - y0) * (i + 1)) / n
    const A = sec(ya), B = sec(yb), mid: V3 = [xc, (ya + yb) / 2, (z(ya) + z(yb)) / 2]
    for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; quadOut(p, [A[k], A[j], B[j], B[k]], mid) }
  }
}

const PANELS = 23, P0 = -147, PW = (2 * -P0) / PANELS

function arch(steel: Part, road: Part, ties: Part, detail: boolean) {
  const node = (i: number) => P0 + i * PW
  const mid = (PANELS - 1) / 2
  for (const xc of [-TRUSS, TRUSS]) {
    chord(steel, xc, zt, -TOWER_IN, TOWER_IN, 3.0, () => 3.2, detail ? 48 : 26)
    chord(steel, xc, zb, -SPAN - 3, SPAN + 3, 3.0, (y) => 4.4 + 2.2 * (y / SPAN) ** 2, detail ? 48 : 26)
    // The web: a post at every panel point, one diagonal a panel with its top
    // at the outer end, and an X in the middle panel.
    for (let i = 0; i <= PANELS; i++) {
      const y = node(i), lo = zb(y) + (Math.abs(y) > 112 ? 1 : 0)
      beam(steel, [xc, y, lo], [xc, y, zt(y) - 1.4], detail ? 1.5 : 1.7, detail ? 1.3 : 1.5, [1, 0, 0])
      // Hangers down to the deck, or posts up to it outside the arch.
      if (zb(y) > bed(y)) beam(steel, [xc, y, DECK0], [xc, y, zb(y)], detail ? 0.8 : 1.1, detail ? 0.8 : 1.1, [1, 0, 0])
    }
    for (let i = 0; i < PANELS; i++) {
      const ya = node(i), yb = node(i + 1)
      const out: [number, number][] = i < mid ? [[ya, yb]] : i > mid ? [[yb, ya]] : [[ya, yb], [yb, ya]]
      for (const [yt, yl] of out) beam(steel, [xc, yt, zt(yt) - 1.4], [xc, yl, zb(yl) + 1.4], 1.4, 1.2, [1, 0, 0])
    }
  }
  // Struts between the trusses along the top chord; in the detail model the
  // laterals' crosses, the struts of the bottom chord and the sway frames too.
  for (let i = 1; i < PANELS; i += detail ? 1 : 2) {
    const y = node(i)
    beam(steel, [-TRUSS + 1.5, y, zt(y)], [TRUSS - 1.5, y, zt(y)], 1.1, 1.1, [0, 0, 1])
  }
  if (detail) for (let i = 1; i < PANELS - 1; i++) {
    const [a, b] = [node(i), node(i + 1)]
    for (const s of [-1, 1]) beam(steel, [-8.5 * s, a, zt(a)], [8.5 * s, b, zt(b)], 0.6, 0.6, [0, 0, 1])
    if (zb(a) > 56) {
      beam(steel, [-8.5, a, zb(a)], [8.5, a, zb(a)], 0.9, 0.9, [0, 0, 1])
      for (const s of [-1, 1]) if (zb(b) > 56) beam(steel, [-8.5 * s, a, zb(a)], [8.5 * s, b, zb(b)], 0.55, 0.55, [0, 0, 1])
    }
  }

  // The deck, tower to tower: girders at its edges, the track bed between.
  const ys = stations(-SPAN, SPAN, detail ? 13 : 50)
  band(steel, -15, 15, ys, (y) => bed(y) - 0.5, () => detail ? 43.4 : DECK0, { out: true, in: true, bottom: true, ends: true })
  band(road, -15, 15, ys, (y) => bed(y) - 0.5, () => DECK0, { top: true })
  if (detail) {
    for (const x of [-14.6, -TRUSS, TRUSS, 14.6]) band(steel, x - 0.4, x + 0.4, [-SPAN, SPAN], () => 43.4, () => DECK0)
    for (let i = 0; i <= PANELS; i++) band(steel, -14.2, 14.2, [node(i) - 0.35, node(i) + 0.35], () => 43.4, () => DECK0 + 0.4)
    // Walkway railings outside the trusses: a mesh panel drawn as two rails on posts.
    for (const x of [-14.8, 14.8]) {
      for (const z of [0.25, 1.3]) band(steel, x - 0.1, x + 0.1, ys, (y) => bed(y) - 0.5 + z + 0.16, (y) => bed(y) - 0.5 + z)
      for (let i = 0; i < 2 * PANELS; i++) { const y = P0 + (i * PW) / 2; strip(steel, [x, y, bed(y) - 0.5], [x, y, bed(y) + 0.9], i % 2 ? 0.18 : 0.6, [1, 0, 0]) }
    }
  }
  // The track bed runs on through the towers to their outer faces, where the viaducts take it up.
  // (0.7 m past the Queens one, where that viaduct starts).
  const through = stations(-176.9, 176.2, detail ? 13 : 50)
  band(road, -8.4, 8.4, through, bed, (y) => bed(y) - 0.6, { top: true, out: true, in: true, ends: true })
  tracks(ties, [-6, -2, 2], through.map((y) => (t: number, z: number) => [t, y, bed(y) + z] as V3), detail)
}

/** The tracks: a dark band of ties each, with two rails in the detail model. `at` gives points across each station. */
export function tracks(ties: Part, centres: number[], at: ((t: number, z: number) => V3)[], detail: boolean, rails: Part = ties) {
  for (let i = 0; i + 1 < at.length; i++) for (const c of centres) {
    poly(ties, [at[i](c - 1.3, 0.14), at[i](c + 1.3, 0.14), at[i + 1](c + 1.3, 0.14), at[i + 1](c - 1.3, 0.14)], [0, 0, 1])
    if (detail) for (const r of [c - 0.75, c + 0.75])
      block(rails, [at[i](r - 0.08, 0.14), at[i](r + 0.08, 0.14), at[i](r + 0.08, 0.34), at[i](r - 0.08, 0.34)],
        [at[i + 1](r - 0.08, 0.14), at[i + 1](r + 0.08, 0.14), at[i + 1](r + 0.08, 0.34), at[i + 1](r - 0.08, 0.34)], { ends: [false, false], skip: [0] })
  }
}

// ---- The towers -------------------------------------------------------------------

// Mapterhorn z15 (the map's terrain) under the towers plus 1 m, metres above
// the river datum, every 2 m in this frame: rows along y, columns across x.
const QUEENS_GROUND: GroundGrid = { y0: -182, x0: -24, step: 2, z: [
  [9.94, 9.94, 10.03, 10.18, 10.28, 10.37, 10.50, 10.63, 10.72, 10.81, 10.88, 10.88, 10.88, 10.93, 10.97, 10.98, 11.01, 11.11, 11.18, 11.21, 11.25, 11.24, 11.24, 11.28, 11.42],
  [9.64, 9.60, 9.74, 9.93, 10.05, 10.20, 10.44, 10.57, 10.59, 10.66, 10.73, 10.76, 10.80, 10.89, 10.93, 10.95, 11.00, 11.05, 11.09, 11.09, 11.15, 11.14, 11.01, 11.02, 11.19],
  [9.34, 9.28, 9.45, 9.63, 9.79, 10.03, 10.26, 10.27, 10.29, 10.29, 10.33, 10.40, 10.47, 10.53, 10.57, 10.62, 10.71, 10.81, 10.99, 10.93, 10.93, 10.90, 10.79, 10.73, 10.91],
  [9.04, 8.98, 9.18, 9.37, 9.54, 9.74, 9.78, 9.83, 9.93, 9.99, 9.94, 9.97, 10.04, 10.09, 10.13, 10.22, 10.29, 10.40, 10.70, 10.83, 10.66, 10.60, 10.51, 10.48, 10.67],
  [8.72, 8.72, 8.89, 9.04, 9.20, 9.30, 9.34, 9.45, 9.59, 9.64, 9.57, 9.55, 9.60, 9.64, 9.73, 9.80, 9.85, 9.94, 10.30, 10.62, 10.61, 10.42, 10.26, 10.24, 10.39],
  [8.34, 8.35, 8.50, 8.65, 8.78, 8.87, 8.96, 9.10, 9.25, 9.31, 9.24, 9.20, 9.16, 9.24, 9.31, 9.36, 9.41, 9.50, 9.82, 10.27, 10.53, 10.38, 10.15, 10.01, 10.11],
  [7.98, 7.97, 8.12, 8.27, 8.40, 8.47, 8.61, 8.76, 8.90, 9.01, 8.93, 8.86, 8.82, 8.82, 8.87, 8.92, 9.00, 9.06, 9.32, 9.84, 10.24, 10.37, 10.09, 9.77, 9.80],
  [7.63, 7.63, 7.75, 7.87, 7.98, 8.12, 8.27, 8.41, 8.57, 8.69, 8.64, 8.54, 8.47, 8.43, 8.43, 8.49, 8.58, 8.64, 8.81, 9.30, 9.88, 10.21, 10.05, 9.47, 9.48],
  [7.25, 7.25, 7.40, 7.51, 7.63, 7.78, 7.93, 8.07, 8.25, 8.39, 8.35, 8.25, 8.15, 8.08, 8.05, 8.10, 8.15, 8.20, 8.36, 8.80, 9.35, 9.87, 9.86, 9.08, 9.00],
  [6.88, 6.89, 7.05, 7.15, 7.29, 7.44, 7.58, 7.73, 7.91, 8.06, 8.05, 7.95, 7.85, 7.76, 7.68, 7.66, 7.70, 7.75, 7.90, 8.28, 8.83, 9.40, 9.44, 8.63, 8.45],
  [6.55, 6.53, 6.66, 6.80, 6.95, 7.09, 7.24, 7.38, 7.57, 7.72, 7.73, 7.66, 7.56, 7.46, 7.36, 7.29, 7.31, 7.36, 7.44, 7.76, 8.29, 8.86, 8.77, 8.02, 7.86],
  [6.13, 6.11, 6.28, 6.46, 6.60, 6.74, 6.87, 7.06, 7.25, 7.39, 7.40, 7.33, 7.27, 7.17, 7.07, 6.97, 6.92, 6.93, 6.99, 7.24, 7.78, 8.18, 7.90, 7.31, 7.26],
  [5.73, 5.72, 5.91, 6.11, 6.26, 6.40, 6.53, 6.71, 6.91, 7.10, 7.10, 7.01, 6.93, 6.83, 6.77, 6.68, 6.58, 6.53, 6.55, 6.75, 7.22, 7.40, 7.01, 6.59, 6.66],
  [5.43, 5.41, 5.52, 5.75, 5.92, 6.02, 6.17, 6.37, 6.56, 6.74, 6.76, 6.71, 6.62, 6.52, 6.44, 6.38, 6.28, 6.18, 6.15, 6.28, 6.61, 6.60, 6.14, 5.96, 5.99],
  [5.22, 5.21, 5.28, 5.42, 5.57, 5.69, 5.87, 6.07, 6.26, 6.42, 6.46, 6.37, 6.32, 6.21, 6.12, 6.04, 5.93, 5.88, 5.79, 5.82, 5.98, 5.81, 5.58, 5.47, 5.50],
  [5.09, 5.09, 5.11, 5.17, 5.27, 5.36, 5.52, 5.72, 5.91, 6.08, 6.14, 6.06, 5.97, 5.87, 5.81, 5.73, 5.63, 5.54, 5.49, 5.45, 5.41, 5.35, 5.26, 5.21, 5.24],
  [5.00, 5.01, 5.03, 5.08, 5.14, 5.13, 5.26, 5.40, 5.56, 5.74, 5.85, 5.77, 5.67, 5.57, 5.48, 5.43, 5.36, 5.29, 5.24, 5.24, 5.24, 5.18, 5.11, 5.12, 5.13],
  [4.96, 4.96, 4.99, 5.03, 5.08, 5.13, 5.15, 5.21, 5.29, 5.45, 5.56, 5.48, 5.39, 5.28, 5.23, 5.23, 5.21, 5.19, 5.19, 5.19, 5.12, 5.07, 5.02, 5.02, 5.07],
] }
const RANDALLS_GROUND: GroundGrid = { y0: 148, x0: -24, step: 2, z: [
  [8.36, 8.29, 8.29, 8.24, 7.95, 7.71, 7.48, 7.41, 7.35, 7.27, 7.23, 7.23, 7.18, 7.13, 7.10, 7.06, 7.00, 6.95, 6.93, 6.89, 6.86, 6.87, 6.86, 6.82, 6.80],
  [8.44, 8.44, 8.41, 8.18, 7.94, 7.78, 7.68, 7.58, 7.48, 7.39, 7.35, 7.37, 7.36, 7.31, 7.30, 7.25, 7.19, 7.14, 7.05, 6.97, 6.91, 6.89, 6.97, 6.97, 6.97],
  [8.44, 8.44, 8.34, 8.17, 8.01, 7.88, 7.78, 7.68, 7.58, 7.49, 7.39, 7.51, 7.59, 7.56, 7.51, 7.46, 7.41, 7.36, 7.27, 7.02, 6.92, 6.88, 6.92, 6.99, 6.94],
  [8.44, 8.40, 8.35, 8.22, 8.07, 7.97, 7.88, 7.77, 7.67, 7.54, 7.50, 7.62, 7.79, 7.76, 7.71, 7.67, 7.62, 7.57, 7.46, 7.22, 7.02, 6.92, 6.90, 6.94, 6.89],
  [8.46, 8.45, 8.43, 8.28, 8.17, 8.07, 7.95, 7.81, 7.72, 7.62, 7.58, 7.68, 7.98, 7.98, 7.94, 7.89, 7.84, 7.79, 7.64, 7.37, 7.09, 7.00, 6.90, 6.86, 6.87],
  [8.52, 8.55, 8.52, 8.38, 8.27, 8.15, 8.01, 7.91, 7.82, 7.71, 7.68, 7.76, 8.03, 8.21, 8.17, 8.13, 8.09, 7.99, 7.83, 7.56, 7.27, 7.05, 6.91, 6.78, 6.81],
  [8.53, 8.67, 8.57, 8.46, 8.34, 8.21, 8.11, 7.99, 7.88, 7.77, 7.77, 7.86, 8.06, 8.38, 8.36, 8.32, 8.27, 8.21, 8.01, 7.75, 7.46, 7.19, 6.93, 6.74, 6.81],
  [8.57, 8.67, 8.65, 8.56, 8.44, 8.30, 8.16, 8.05, 7.95, 7.87, 7.87, 7.93, 8.09, 8.46, 8.61, 8.56, 8.51, 8.43, 8.19, 7.90, 7.61, 7.34, 7.02, 6.82, 6.86],
  [8.61, 8.70, 8.73, 8.64, 8.51, 8.36, 8.24, 8.15, 8.05, 7.97, 7.97, 8.03, 8.11, 8.53, 8.80, 8.77, 8.73, 8.63, 8.38, 8.09, 7.80, 7.53, 7.17, 6.92, 6.88],
  [8.65, 8.72, 8.74, 8.69, 8.60, 8.46, 8.34, 8.24, 8.15, 8.07, 8.09, 8.13, 8.19, 8.57, 8.93, 8.99, 8.93, 8.79, 8.57, 8.28, 7.98, 7.63, 7.25, 6.93, 6.87],
  [8.64, 8.73, 8.75, 8.74, 8.66, 8.54, 8.44, 8.34, 8.25, 8.17, 8.20, 8.23, 8.29, 8.50, 9.02, 9.20, 9.13, 8.99, 8.74, 8.45, 8.13, 7.77, 7.23, 6.90, 6.85],
  [8.63, 8.73, 8.75, 8.75, 8.72, 8.63, 8.54, 8.40, 8.30, 8.26, 8.31, 8.32, 8.38, 8.52, 9.07, 9.37, 9.35, 9.18, 8.91, 8.62, 8.34, 7.88, 7.34, 6.94, 6.87],
  [8.64, 8.73, 8.75, 8.75, 8.73, 8.68, 8.60, 8.48, 8.39, 8.36, 8.41, 8.42, 8.47, 8.55, 8.97, 9.54, 9.56, 9.37, 9.11, 8.87, 8.55, 8.04, 7.46, 6.94, 6.88],
  [8.63, 8.70, 8.75, 8.75, 8.75, 8.73, 8.67, 8.56, 8.46, 8.46, 8.50, 8.54, 8.58, 8.61, 8.95, 9.57, 9.76, 9.58, 9.35, 9.13, 8.73, 8.19, 7.56, 7.07, 6.88],
  [8.63, 8.68, 8.75, 8.75, 8.75, 8.75, 8.73, 8.61, 8.56, 8.55, 8.59, 8.64, 8.68, 8.71, 8.94, 9.51, 9.97, 9.87, 9.68, 9.47, 9.07, 8.61, 7.58, 7.10, 6.94],
  [8.63, 8.63, 8.66, 8.70, 8.72, 8.72, 8.72, 8.71, 8.62, 8.64, 8.69, 8.74, 8.78, 8.81, 8.89, 9.37, 9.62, 9.76, 9.79, 9.67, 9.42, 8.49, 7.49, 7.02, 6.93],
  [8.68, 8.63, 8.63, 8.64, 8.64, 8.63, 8.64, 8.64, 8.59, 8.57, 8.62, 8.68, 8.76, 8.81, 8.74, 8.66, 8.78, 8.93, 9.06, 9.15, 8.95, 8.35, 7.56, 7.06, 6.91],
  [8.72, 8.68, 8.64, 8.63, 8.63, 8.63, 8.59, 8.55, 8.50, 8.52, 8.61, 8.68, 8.74, 8.71, 8.63, 8.47, 8.39, 8.48, 8.57, 8.54, 8.65, 8.36, 7.75, 7.23, 6.96],
] }

const TC = 165                     // tower centres, |y|
const FLOOR = 45.2, SILL = 47, CORN0 = 66, CORN1 = 68.5, TOP = 74.1
const HX = 17.2, HY = 11.2, WALL = 3.2

/** A part's triangles turned a quarter turn about z and moved: a wall built along x becomes one along y. */
function turned(p: Part, from: Part, dx: number, dy: number) {
  const v = (i: number): V3 => [from.pos[i * 3], -from.pos[i * 3 + 2], from.pos[i * 3 + 1]]
  const n = (i: number): V3 => [from.nrm[i * 3], -from.nrm[i * 3 + 2], from.nrm[i * 3 + 1]]
  const r = ([x, y, z]: V3): V3 => [-y + dx, x + dy, z], q = ([x, y, z]: V3): V3 => [-y, x, z]
  for (let i = 0; i < from.pos.length / 3; i += 3)
    p.tri(r(v(i)), r(v(i + 1)), r(v(i + 2)), undefined, undefined, undefined, [q(n(i)), q(n(i + 1)), q(n(i + 2))])
}

/** A wall x0..x1 by y0..y1 from z0 to z1 with one round-headed opening. */
function openWall(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, xc: number, r: number, crown: number, seg: number, sill = z0) {
  const spring = crown - r
  archWall(p, p, x0, x1, y0, y1, xc, spring, r, z1, seg)
  for (const [a, b] of [[x0, xc - r], [xc + r, x1]]) box(p, a, b, y0, y1, z0, spring, { r: 0, bottom: false })
  if (sill > z0) box(p, xc - r, xc + r, y0, y1, z0, sill, { r: 0, bottom: false })
}

/** A dark round-headed panel just proud of a wall: `face` places (along, z, out). */
function recess(p: Part, face: (a: number, z: number, n: number) => V3, a: number, z0: number, z1: number, w: number, hint: V3, seg = 4) {
  const r = w / 2
  const pts = [face(a - r, z0, 0.05), face(a + r, z0, 0.05)]
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; pts.push(face(a + r * Math.cos(t), z1 - r + r * Math.sin(t), 0.05)) }
  poly(p, pts, hint)
}

function tower(stone: Part, shade: Part, s: number, detail: boolean) {
  const yc = s * TC, seg = detail ? 14 : 8
  const grid = s < 0 ? QUEENS_GROUND : RANDALLS_GROUND
  // The lowest of the points around, so a foot on a steep spot is set in rather than standing off it.
  const g = (x: number, y: number) => Math.min(...[-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => groundAt(grid, x + a, y + b))))
  // Plinth, then a battered shaft up to the tracks, from the ground under them.
  footedLoft(stone, g, [
    { plan: chamferedRect(-22, 22, yc - 13.65, yc + 13.65, 0.5), z: 'ground' },
    { plan: chamferedRect(-22, 22, yc - 13.65, yc + 13.65, 0.5), z: 11.9 },
    { plan: chamferedRect(-21.2, 21.2, yc - 13, yc + 13, 0.4), z: 11.9 },
    { plan: chamferedRect(-21.2, 21.2, yc - 13, yc + 13, 0.4), z: 13.5 },
    { plan: chamferedRect(-19.6, 19.6, yc - 12.5, yc + 12.5, 0), z: 14.3 },
    { plan: chamferedRect(-HX - 0.1, HX + 0.1, yc - HY - 0.1, yc + HY + 0.1, 0), z: FLOOR },
  ], detail ? 2.5 : 3)

  // The top stage: a room open on all four sides. The end walls have the great
  // arch over the four tracks and a small one either side for the walkways; the
  // side walls one tall arch over a balustraded sill.
  for (const e of [-1, 1]) {
    const [y0, y1] = e > 0 ? [yc + HY - WALL, yc + HY] : [yc - HY, yc - HY + WALL]
    openWall(stone, -9.2, 9.2, y0, y1, FLOOR, CORN0, 0, 7.8, 63.6, seg)
    for (const c of [-13, 13]) openWall(stone, Math.min(Math.sign(c) * 9.2, Math.sign(c) * HX), Math.max(Math.sign(c) * 9.2, Math.sign(c) * HX), y0, y1, FLOOR, CORN0, c, 1.8, 53.6, detail ? 10 : 4)
    const side = new Part()
    openWall(side, -HY + WALL, HY - WALL, -WALL / 2, WALL / 2, FLOOR, CORN0, 0, 4, 61.6, seg, SILL)
    turned(stone, side, e * (HX - WALL / 2), yc)
    box(stone, e > 0 ? HX : -HX - 0.9, e > 0 ? HX + 0.9 : -HX, yc - 4.7, yc + 4.7, SILL - 2.4, SILL + (detail ? 0 : 1), { r: 0.15 })
    if (detail) {
      // The balustrade, and the corbels under it.
      const x = e * (HX + 0.45)
      box(stone, x - 0.3, x + 0.3, yc - 4.6, yc + 4.6, SILL + 1, SILL + 1.35, { r: 0 })
      for (let k = 0; k < 9; k++) { const y = yc - 4.2 + k * 1.05; box(stone, x - 0.2, x + 0.2, y - 0.2, y + 0.2, SILL, SILL + 1, { r: 0, bottom: false }) }
      for (const dy of [-3.6, -1.2, 1.2, 3.6]) box(stone, x - 0.4, x + 0.4, yc + dy - 0.35, yc + dy + 0.35, SILL - 3.4, SILL - 2.4, { r: 0 })
      // The slits beside the openings.
      for (const dy of [-7, 7]) poly(shade, [[e * (HX + 0.05), yc + dy - 0.3, 57], [e * (HX + 0.05), yc + dy + 0.3, 57], [e * (HX + 0.05), yc + dy + 0.3, 62.5], [e * (HX + 0.05), yc + dy - 0.3, 62.5]], [e, 0, 0])
      for (const dx of [-13, 13]) { const y = yc + e * (HY + 0.05); poly(shade, [[dx - 0.3, y, 57], [dx + 0.3, y, 57], [dx + 0.3, y, 62.5], [dx - 0.3, y, 62.5]], [0, e, 0]) }
    }
  }
  // The ceiling, and the cornice.
  poly(stone, [[-HX, yc - HY, CORN0 - 0.4], [HX, yc - HY, CORN0 - 0.4], [HX, yc + HY, CORN0 - 0.4], [-HX, yc + HY, CORN0 - 0.4]], [0, 0, -1])
  box(stone, -18.4, 18.4, yc - 12.4, yc + 12.4, CORN0, CORN1, { r: 0.4, bot: 0.6, top: 0.2, bottom: true })

  // The parapet, an arcade of small round-headed openings on every side.
  const PX = 17.4, PY = 10.8, per = 2.95
  const ends = Array.from({ length: 11 }, (_, i) => (i - 5) * per), sides = Array.from({ length: 6 }, (_, i) => (i - 2.5) * per)
  if (!detail) {
    box(stone, -PX, PX, yc - PY, yc + PY, CORN1, TOP, { r: 0.3, top: 0.3, bottom: false })
    for (const e of [-1, 1]) {
      for (const a of ends) recess(shade, (u, z, n) => [u, yc + e * (PY + n), z], a, CORN1 + 1.1, TOP - 1.4, 1.7, [0, e, 0], 2)
      for (const a of sides) recess(shade, (u, z, n) => [e * (PX + n), yc + u, z], a, CORN1 + 1.1, TOP - 1.4, 1.7, [e, 0, 0], 2)
    }
  } else {
    const T = 1.1
    poly(stone, [[-PX, yc - PY, CORN1 + 0.05], [PX, yc - PY, CORN1 + 0.05], [PX, yc + PY, CORN1 + 0.05], [-PX, yc + PY, CORN1 + 0.05]], [0, 0, 1])
    const arcade = (p: Part, half: number, at: number[]) => {
      at.forEach((a, i) => openWall(p, i ? a - per / 2 : -half, i < at.length - 1 ? a + per / 2 : half, -T / 2, T / 2, CORN1, TOP - 0.7, a, 0.85, TOP - 1.4, 6, CORN1 + 1))
      box(p, -half - 0.2, half + 0.2, -T / 2 - 0.2, T / 2 + 0.2, TOP - 0.7, TOP, { r: 0.1 })
    }
    for (const e of [-1, 1]) {
      const long = new Part(), short = new Part()
      arcade(long, PX, ends)
      for (let i = 2; i < long.pos.length; i += 3) long.pos[i] -= yc + e * (PY - T / 2)
      for (const k of ['pos', 'nrm', 'uv'] as const) for (const v of long[k]) stone[k].push(v)
      arcade(short, PY - T, sides)
      turned(stone, short, e * (PX - T / 2), yc)
    }
  }
}

/** Lower a set of parts so that the lowest point of them is y = 0; returns how far. */
export function toGround(parts: { part: Part }[]): number {
  let low = Infinity
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) low = Math.min(low, part.pos[i])
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= low
  return low
}

/** Write one level of a model, checked against its budget. */
export async function save(id: string, name: string, parts: { part: Part; material: Swatch & { doubleSided?: boolean } }[], detail: boolean, extras: Record<string, unknown>) {
  const triangles = countParts(parts)
  const [most, bytes] = detail ? [40000, 1_500_000] : [6500, 250_000]
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', ...extras })
  const file = `${id}${detail ? '.detail' : ''}.glb`
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > most || glb.length > bytes) throw new Error(`${file} is over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
}

// ---- The viaducts' kit, used by the two approach models --------------------------

/** A viaduct's centre line: [station, x, y, deck height], stations in metres along the crossing from its Queens end. */
export type LinePoint = [number, number, number, number]

/**
 * A viaduct laid along its centre line. `at(s, t, z)` is the point `t` metres
 * right of the line at station `s`, at height `z`; `deck(s)` the track bed's
 * height; `ground(s, t)` the ground's.
 */
export class Viaduct {
  constructor(readonly line: LinePoint[], readonly origin: [number, number], readonly datum: number, readonly ground: (s: number, t: number) => number) {}

  private find(s: number) {
    const L = this.line
    let i = 0
    while (i < L.length - 2 && L[i + 1][0] < s) i++
    return { i, u: (s - L[i][0]) / (L[i + 1][0] - L[i][0]) }
  }

  private right(i: number): [number, number] {
    const L = this.line, a = L[Math.max(i - 1, 0)], b = L[Math.min(i + 1, L.length - 1)], l = Math.hypot(b[1] - a[1], b[2] - a[2])
    return [(b[2] - a[2]) / l, -(b[1] - a[1]) / l]
  }

  /** The unit vector to the right of the line at a station. */
  across(s: number): V3 {
    const { i, u } = this.find(s), a = this.right(i), b = this.right(i + 1), k = Math.min(Math.max(u, 0), 1)
    return unit([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 0])
  }

  /** The unit vector along the line. */
  along(s: number): V3 { const n = this.across(s); return [-n[1], n[0], 0] }

  deck(s: number) { const { i, u } = this.find(s), L = this.line; return L[i][3] + (L[i + 1][3] - L[i][3]) * u - this.datum }

  at(s: number, t: number, z: number, along = 0): V3 {
    const { i, u } = this.find(s), L = this.line, n = this.across(s)
    return [L[i][1] + (L[i + 1][1] - L[i][1]) * u + n[0] * t - n[1] * along - this.origin[0], L[i][2] + (L[i + 1][2] - L[i][2]) * u + n[1] * t + n[0] * along - this.origin[1], z]
  }

  /** Stations from s0 to s1 close enough together that straight pieces stay within `tol` of the curve. */
  cut(s0: number, s1: number, tol: number): number[] {
    const inner = this.line.map((p) => p[0]).filter((s) => s > s0 + 2 && s < s1 - 2), all = [s0, ...inner, s1]
    const keep = (a: number, b: number): number[] => {
      const A = this.at(all[a], 0, this.deck(all[a])), B = this.at(all[b], 0, this.deck(all[b])), d = sub(B, A), l = Math.hypot(...d)
      let worst = 0, k = -1
      for (let i = a + 1; i < b; i++) {
        const off = Math.hypot(...cross(sub(this.at(all[i], 0, this.deck(all[i])), A), d)) / l
        if (off > worst) { worst = off; k = i }
      }
      return worst > tol ? [...keep(a, k), ...keep(k, b)] : [all[a]]
    }
    return [...keep(0, all.length - 1), s1]
  }
}

/** The parts of a viaduct model, one a material. */
export type Kit = { steel: Part; truss: Part; stone: Part; ballast: Part; ties: Part; detail: boolean }

const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]

/**
 * A stretch of deck: its edge girders from `lip` over the track bed's own
 * height down to `depth` under it, its underside, the ballast, the tracks.
 * `left` and `right` are its edges, as offsets that may change along the way.
 */
export function deckRun(k: Kit, v: Viaduct, s0: number, s1: number, o: {
  left?: (s: number) => number; right?: (s: number) => number; depth?: number; raise?: number
  tracks?: number[]; shift?: (s: number) => number; side?: Part; walks?: [boolean, boolean]; ends?: [boolean, boolean]; ribs?: boolean
} = {}) {
  const { left = () => -8.6, right = () => 8.6, depth = 3.95, raise = 0.1, tracks: lines = [-6, -2, 2], shift = () => 0, side = k.steel, walks = [true, true], ends = [false, false], ribs = side === k.steel } = o
  const ss = v.cut(s0, s1, k.detail ? 0.08 : 0.3)
  const top = (s: number) => v.deck(s) + raise, low = (s: number) => v.deck(s) - depth
  for (let i = 0; i + 1 < ss.length; i++) {
    const [a, b] = [ss[i], ss[i + 1]], n = v.across((a + b) / 2)
    poly(k.ballast, [v.at(a, left(a), top(a)), v.at(a, right(a), top(a)), v.at(b, right(b), top(b)), v.at(b, left(b), top(b))], UP)
    for (const [e, m] of [[left, neg(n)], [right, n]] as [(s: number) => number, V3][])
      poly(side, [v.at(a, e(a), low(a)), v.at(b, e(b), low(b)), v.at(b, e(b), top(b)), v.at(a, e(a), top(a))], m)
    const under = k.detail && ribs ? 1.2 : depth
    poly(side, [v.at(a, left(a), v.deck(a) - under), v.at(a, right(a), v.deck(a) - under), v.at(b, right(b), v.deck(b) - under), v.at(b, left(b), v.deck(b) - under)], DOWN)
    if (k.detail && ribs) {
      // The plate girders under the deck: the edge ones' inner faces and flanges, and two between.
      const w = right(a) - left(a)
      const bars = w > 12 ? [0, 0.33, 0.67, 1] : [0, 1]
      for (const f of bars) {
        const c = (s: number) => left(s) + 0.3 + (right(s) - left(s) - 0.6) * f
        block(side, [v.at(a, c(a) - 0.3, low(a)), v.at(a, c(a) + 0.3, low(a)), v.at(a, c(a) + 0.3, v.deck(a) - under), v.at(a, c(a) - 0.3, v.deck(a) - under)],
          [v.at(b, c(b) - 0.3, low(b)), v.at(b, c(b) + 0.3, low(b)), v.at(b, c(b) + 0.3, v.deck(b) - under), v.at(b, c(b) - 0.3, v.deck(b) - under)], { ends: [i === 0, i === ss.length - 2], skip: [2] })
      }
    }
  }
  for (const [s, on, d] of [[s0, ends[0], -1], [s1, ends[1], 1]] as [number, boolean, number][])
    if (on) poly(side, [v.at(s, left(s), low(s)), v.at(s, right(s), low(s)), v.at(s, right(s), top(s)), v.at(s, left(s), top(s))], v.along(s).map((q) => q * d) as V3)
  if (lines.length) tracks(k.ties, lines, ss.map((s) => (t: number, z: number) => v.at(s, (left(s) + right(s)) / 2 + shift(s) + t, top(s) + z)), k.detail)
  if (!k.detail) return
  // Detail: the girders' stiffeners, and the walkways with their railings outside them.
  if (ribs) for (let s = s0 + 1.4; s < s1 - 1; s += 2.8) for (const [e, d] of [[left, -1], [right, 1]] as [(s: number) => number, number][]) {
    const f = (out: number, z: number) => v.at(s, e(s) + d * out, z), [z0, z1] = [low(s) + 0.1, v.deck(s) - 0.75]
    poly(side, [f(0, z0), f(0.3, z0), f(0.3, z1), f(0, z1)], v.along(s))
  }
  walks.forEach((on, j) => {
    if (!on) return
    const d = j ? 1 : -1, e = j ? right : left
    const sec = (s: number, t0: number, t1: number, z0: number, z1: number) => [v.at(s, e(s) + d * t0, v.deck(s) + z0), v.at(s, e(s) + d * t1, v.deck(s) + z0), v.at(s, e(s) + d * t1, v.deck(s) + z1), v.at(s, e(s) + d * t0, v.deck(s) + z1)]
    for (let i = 0; i + 1 < ss.length; i++) {
      block(k.ties, sec(ss[i], 0, 1.1, -0.7, -0.5), sec(ss[i + 1], 0, 1.1, -0.7, -0.5), { ends: [i === 0, i === ss.length - 2], skip: [3] })
      for (const z of [0, 0.55]) block(side === k.stone ? k.steel : side, sec(ss[i], 1.0, 1.12, z, z + 0.12), sec(ss[i + 1], 1.0, 1.12, z, z + 0.12), { ends: [false, false] })
    }
    for (let s = s0 + 1; s < s1; s += 4.5) strip(k.steel, v.at(s, e(s) + d * 1.06, v.deck(s) - 0.5), v.at(s, e(s) + d * 1.06, v.deck(s) + 0.6), 0.16, v.across(s))
  })
}

/** A tall concrete pier: two battered legs joined over a round-headed opening, under a cornice. `sink` sets its feet deeper; `reach` is how far round each foot its ground is read. */
export function pier(k: Kit, v: Viaduct, s: number, { half = 8.8, left = -half, right = half, open = 6, crown = 0.62, thick = 3.2, batter = 0.045, cap = 4.45, sink = 0, reach = 2.5 }: { half?: number; left?: number; right?: number; open?: number; crown?: number; thick?: number; batter?: number; cap?: number; sink?: number; reach?: number } = {}) {
  const zt = v.deck(s) - (k.detail ? cap : 4.3), seg = k.detail ? 10 : 6
  const c = (left + right) / 2, w = (right - left) / 2
  const hw = (z: number) => w + (zt - z) * batter, th = (z: number) => thick / 2 + (zt - z) * 0.034
  const foot = (t: number, d: number) => { let z = v.ground(s, c + t); for (let k = 0; k < 2; k++) z = Math.min(...[-reach, 0, reach].flatMap((q) => [-0.8 * reach, 0, 0.8 * reach].map((e) => v.ground(s + d * th(z) + q, c + Math.sign(t) * (Math.abs(t) > open ? hw(z) : open / 2) + e)))) - sink; return z }
  const base = v.ground(s, c), spring = base + (zt - base) * crown - open / 2
  const F = (t: number, d: number, z: number) => v.at(s, c + t, z, d * th(z))
  const arc = Array.from({ length: seg + 1 }, (_, i) => { const a = Math.PI - (Math.PI * i) / seg; return [(open / 2) * Math.cos(a), spring + (open / 2) * Math.sin(a)] as [number, number] })
  const mid = seg / 2, along = v.along(s), side = v.across(s)
  for (const d of [-1, 1]) {
    const n = along.map((q) => q * d) as V3
    const outer = (e: number) => { const z = foot(e * w, d); return F(e * hw(z), d, z) }, inner = (e: number) => F((e * open) / 2, d, foot((e * open) / 2, d))
    for (const e of [-1, 1]) {
      const T = F(e * w, d, zt), pts = arc.map(([t, z]) => F(t, d, z)), half1 = e < 0 ? pts.slice(0, mid + 1) : pts.slice(mid).reverse()
      poly(k.stone, [T, outer(e), inner(e), ...half1], n)
    }
    poly(k.stone, [F(-w, d, zt), F(arc[mid][0], d, arc[mid][1]), F(w, d, zt)], n)
  }
  for (const e of [-1, 1]) {
    const A = [-1, 1].map((d) => { const z = foot(e * w, d); return F(e * hw(z), d, z) })
    poly(k.stone, [A[0], A[1], F(e * w, 1, zt), F(e * w, -1, zt)], side.map((q) => q * e) as V3)
    const J = [-1, 1].map((d) => F((e * open) / 2, d, foot((e * open) / 2, d)))
    poly(k.stone, [J[0], J[1], F((e * open) / 2, 1, spring), F((e * open) / 2, -1, spring)], side.map((q) => -q * e) as V3)
  }
  for (let i = 0; i < seg; i++) {
    const [a, b] = [arc[i], arc[i + 1]], m: V3 = [-side[0] * (a[0] + b[0]), -side[1] * (a[0] + b[0]), -1]
    poly(k.stone, [F(a[0], -1, a[1]), F(a[0], 1, a[1]), F(b[0], 1, b[1]), F(b[0], -1, b[1])], m)
  }
  slab(k.stone, v, s, left - 0.55, right + 0.55, thick / 2 + 0.55, zt - 1.1, zt, k.detail)
  if (k.detail) {
    slab(k.stone, v, s, left - 0.25, right + 0.25, thick / 2 + 0.25, zt - 1.7, zt - 1.1, true)
    for (const f of [0.02, 0.34, 0.66, 0.98]) slab(k.steel, v, s, left + (right - left) * f - 0.5, left + (right - left) * f + 0.5, 1, zt, zt + 0.5, false)
  }
}

/** A crossbeam or pier across the line on the skew: its middle moves `skew` metres along for each metre across. */
export function skewed(p: Part, v: Viaduct, s: number, skew: number, t0: number, t1: number, half: number, z0: number, z1: number, bottom = true) {
  const h = half * Math.hypot(1, skew), ring = (z: number) => [[t0, -h], [t1, -h], [t1, h], [t0, h]].map(([t, a]) => v.at(s + skew * t + a, t, z))
  block(p, ring(z0), ring(z1), { ends: [bottom, true] })
}

/** An upright block across the line at a station: t0..t1, `half` metres either way along, z0..z1. */
export function slab(p: Part, v: Viaduct, s: number, t0: number, t1: number, half: number, z0: number, z1: number, bottom = true, top = true, grow = 0) {
  const ring = (z: number, g: number) => [v.at(s, t0 - g, z, -half - g), v.at(s, t1 + g, z, -half - g), v.at(s, t1 + g, z, half + g), v.at(s, t0 - g, z, half + g)]
  block(p, ring(z0, grow), ring(z1, 0), { ends: [bottom, top] })
}

/** A battered block standing on the ground at each corner, at the lowest ground within `reach` of it. */
export function footed(p: Part, v: Viaduct, s: number, t0: number, t1: number, half: number, z1: number, grow: number, top = true, reach = 2) {
  const at = (t: number, a: number, z: number) => v.at(s, t, z, a)
  const c: [number, number][] = [[t0, -half], [t1, -half], [t1, half], [t0, half]], g: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  const low = c.map(([t, a], i) => { const T = t + g[i][0] * grow, A = a + g[i][1] * grow; return at(T, A, Math.min(...[-reach, 0, reach].flatMap((x) => [-0.75 * reach, 0, 0.75 * reach].map((y) => v.ground(s + A + x, T + y))))) })
  block(p, low, c.map(([t, a]) => at(t, a, z1)), { ends: [false, top] })
}

/**
 * A wall on the ground with one round-headed opening through it. `at(u, n, z)`
 * places a point `u` along the wall and `n` through it; `foot` is the ground there.
 */
export function gate(p: Part, at: (u: number, n: number, z: number) => V3, foot: (u: number, n: number) => number, u0: number, u1: number, half: number, open: number, crown: number, top: number, seg: number) {
  const c = (u0 + u1) / 2, r = open / 2, spring = crown - r
  const o = at(c, 0, top), dir = (q: V3): V3 => [q[0] - o[0], q[1] - o[1], q[2] - o[2]]
  const U = dir(at(c + 1, 0, top)), N = dir(at(c, 1, top)), arc = Array.from({ length: seg + 1 }, (_, i) => { const a = Math.PI - (Math.PI * i) / seg; return [c + r * Math.cos(a), spring + r * Math.sin(a)] })
  for (const d of [-1, 1]) {
    const n = N.map((q) => q * d) as V3, h = d * half
    for (const [a, b] of [[u0, c - r], [c + r, u1]]) poly(p, [at(a, h, foot(a, h)), at(b, h, foot(b, h)), at(b, h, spring), at(b, h, top), at(a, h, top), at(a, h, spring)], n)
    for (let i = 0; i < seg; i++) poly(p, [at(arc[i][0], h, arc[i][1]), at(arc[i + 1][0], h, arc[i + 1][1]), at(arc[i + 1][0], h, top), at(arc[i][0], h, top)], n)
    poly(p, [at(c + d * r, -half, foot(c + d * r, -half)), at(c + d * r, half, foot(c + d * r, half)), at(c + d * r, half, spring), at(c + d * r, -half, spring)], U.map((q) => -q * d) as V3)
    const e = d < 0 ? u0 : u1
    poly(p, [at(e, -half, foot(e, -half)), at(e, half, foot(e, half)), at(e, half, top), at(e, -half, top)], U.map((q) => q * d) as V3)
  }
  for (let i = 0; i < seg; i++) {
    const m = (arc[i][0] + arc[i + 1][0]) / 2 - c
    poly(p, [at(arc[i][0], -half, arc[i][1]), at(arc[i][0], half, arc[i][1]), at(arc[i + 1][0], half, arc[i + 1][1]), at(arc[i + 1][0], -half, arc[i + 1][1])], [-U[0] * m, -U[1] * m, -Math.abs(r) / 2])
  }
}

/** A round pier on the ground, slightly battered, with a cap ring. */
export function column(p: Part, v: Viaduct, s: number, t: number, r0: number, r1: number, z1: number, cap: number, sides: number) {
  const c = v.at(s, t, 0), ring = (r: number, z: number | null) => Array.from({ length: sides }, (_, i) => {
    const a = (2 * Math.PI * i) / sides, n = v.across(s), al = v.along(s), dt = Math.cos(a) * r, da = Math.sin(a) * r
    return [c[0] + n[0] * dt + al[0] * da, c[1] + n[1] * dt + al[1] * da, z ?? v.ground(s + da, t + dt) - 0.1] as V3
  })
  const wall = (A: V3[], B: V3[]) => A.forEach((a, i) => {
    const j = (i + 1) % sides, N = (q: V3): V3 => unit([q[0] - c[0], q[1] - c[1], 0])
    p.tri(a, A[j], B[j], undefined, undefined, undefined, [N(a), N(A[j]), N(B[j])])
    p.tri(a, B[j], B[i], undefined, undefined, undefined, [N(a), N(B[j]), N(B[i])])
  })
  wall(ring(r0, null), ring(r1, z1 - cap))
  const [lo, hi] = [ring(r1 + 0.6, z1 - cap), ring(r1 + 0.6, z1)]
  poly(p, lo, DOWN); wall(lo, hi); poly(p, hi, UP)
}

/** A catenary portal in a detail model: two masts and the beam between them. */
export function portal(k: Kit, v: Viaduct, s: number, left = -9.6, right = 9.6) {
  const z = v.deck(s)
  for (const t of [left, right]) {
    beam(k.truss, v.at(s, t, z - 1), v.at(s, t, z + 7.6), 0.55, 0.55, v.along(s))
    beam(k.truss, v.at(s, t, z + 7.6), v.at(s, t, z + 11), 0.22, 0.22, v.along(s))
    beam(k.truss, v.at(s, t - 0.9, z + 9.6), v.at(s, t + 0.9, z + 9.6), 0.2, 0.2, v.along(s))
  }
  beam(k.truss, v.at(s, left, z + 7), v.at(s, right, z + 7), 0.35, 0.55, UP)
}

/** Heights read bilinearly from a table along a viaduct: rows by station, columns across from the left. */
export function groundTable(g: { s0: number; step: number; t0: number; tstep: number; z: number[][] }, datum: number) {
  return (s: number, t: number) => {
    const fs = Math.min(Math.max((s - g.s0) / g.step, 0), g.z.length - 1.0001), ft = Math.min(Math.max((t - g.t0) / g.tstep, 0), g.z[0].length - 1.0001)
    const r = Math.floor(fs), c = Math.floor(ft), a = fs - r, b = ft - c
    return (g.z[r][c] * (1 - b) + g.z[r][c + 1] * b) * (1 - a) + (g.z[r + 1][c] * (1 - b) + g.z[r + 1][c + 1] * b) * a - datum
  }
}

export const newKit = (detail: boolean): Kit => ({ steel: new Part(), truss: new Part(), stone: new Part(), ballast: new Part(), ties: new Part(), detail })
export const kitParts = (k: Kit) => [
  { part: k.steel, material: { ...STEEL, doubleSided: true } }, { part: k.truss, material: { ...WEATHERED, doubleSided: true } },
  { part: k.stone, material: CONCRETE }, { part: k.ballast, material: BALLAST }, { part: k.ties, material: TIES },
].filter((p) => p.part.triangles)

if (import.meta.main) for (const detail of [false, true]) {
  const steel = new Part(), stone = new Part(), shade = new Part(), road = new Part(), ties = new Part()
  arch(steel, road, ties, detail)
  for (const s of [-1, 1]) tower(stone, shade, s, detail)
  const parts = [
    { part: steel, material: { ...STEEL, doubleSided: detail } }, { part: stone, material: GRANITE },
    { part: shade, material: finish('granite-shade', 0x9c9384) }, { part: road, material: BALLAST }, { part: ties, material: TIES },
  ]
  // The towers' measured distance apart, in the map's plane; see the header.
  for (const { part } of parts) for (let i = 2; i < part.pos.length; i += 3) part.pos[i] *= STRETCH
  const low = toGround(parts)
  console.log(`y = 0 is ${(low - 1).toFixed(2)} m NAVD88`)
  await save('nyc-hell-gate-bridge', 'Hell Gate Bridge', parts, detail, {
    frame: 'Y up, -Z north, +X east, metres; origin at mid-span, at the lowest ground under the towers', bearing: 314.79, elevation: 0,
  })
}
