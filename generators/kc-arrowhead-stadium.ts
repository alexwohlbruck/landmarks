/**
 * GEHA Field at Arrowhead Stadium, Truman Sports Complex, Kansas City,
 * Missouri (1972, Kivett & Myers; renovated 2007-10): procedural, CC0-1.0.
 * bun generators/kc-arrowhead-stadium.ts [out.glb]
 *
 * Map frame: x right, y forward, z up, metres, turned to bearing 137.5, the
 * field's long axis (the principal axis of the lidar field floor): +y is
 * the south-east end zone, -y the north-west end zone, +x the south-west
 * sideline with the press box block, -x the north-east sideline.
 * Origin: the area centroid of OSM way/65960012 (the outer ring of
 * relation/4587811, building=stadium), -94.4840276, 39.0489163. The field
 * centre is at (-3.7, 1.0) in this frame; the generator works round it.
 *
 * Ground and elevation: y = 0 is the field. The field sits 12.5 m below
 * the parking plaza round the stadium: lidar MO_FEMANRCS_1_2020 reads the
 * turf at 256.7 m (median of first returns over the field) and the plaza
 * ring 150-165 m out at 269.25 m (268.6-271.1). The map's terrain
 * (Mapterhorn, `terrain.ts grid`) does NOT show the pit: the field isn't
 * classed as ground, so the bare earth is interpolated across the bowl at
 * plaza level. Unlike Carter-Finley the catalog elevation is therefore
 * -12.5. As at Nissan Stadium and Providence Park, the map fills the bowl
 * to the street and draws its ground there, so the lower bowl and the club
 * tier (field to 12.5 m) are the map's and are left out: nothing facing up
 * is drawn below the street; the inner club wall runs down to y = 0, out
 * of sight.
 *
 * Measured (lidar, 1 m grid, rays every 7.5 degrees from the field centre;
 * heights above the field):
 *  - field floor a rounded rectangle +-39 x +-64 m; the lower bowl's back
 *    (8 m) 66 m out at the sides, 87 m at the ends, 80 m on the diagonals;
 *  - the upper deck: its front (fascia top) at 20 m just behind that, its
 *    rim 100 m out at the sides at 40-43 m, rising to 45-47 m at the four
 *    corners (123 m out on the diagonals: the plan is a rounded square
 *    round an oval bowl) and dipping to 26-28 m over the end zones, where
 *    the upper deck is only a dozen rows: the scalloped "saddle" rim;
 *  - the buildings round the bowl, out to the OSM outline (115-131 m): at
 *    both ends an open deck at 21 m, 104-112 m out, then a crescent at 26 m;
 *    on the NE side 29.3 m with a lower middle (25.3 m); 26 m on the SW side;
 *  - the press box block on the SW rim: a curved bar 22 x 132 m, roof 55 m;
 *  - four spiral ramp towers at the corners, centres (+-103.5, +-85.5) from
 *    the field centre, outer radius 16 m, a 5 m open core, top about 12 m
 *    over the plaza;
 *  - the SE video board: an oval about 28 m wide, top 45 m, with a black
 *    speaker box on top to 52.8 m; the NW board about 48 m wide with its
 *    top at 40 m and no box (2020 flight);
 *  - two light banks over the NE stand, each 41 m long, |y| 33-75, turned in
 *    plan from x -91 to x -82, tops 52.9 m rising to 54.9 m at the corners;
 *  - the two rectangular boards beside the NW oval, |x| 33-49, top 39.7 m.
 * Published: 76,416 seats (Wikipedia "Arrowhead Stadium", OSM capacity);
 * opened 1972; the 2007-10 renovation added the press box/suite block and
 * the video boards.
 * Estimated: the club glazing band (12.5-16 m) and the fascia (16-20 m)
 * from photos a6, a7; the board heights (oval 2.5:1 from a7, a8); the
 * press box glazing bands; the rakers' spacing (one every 9 m) and form.
 *
 * Photos (evidence):
 *  a1 "Aerial view of Arrowhead Stadium 08-31-2013 crop.jpg", Ichabod, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Aerial_view_of_Arrowhead_Stadium_08-31-2013_crop.jpg
 *  a2 "Arrowhead Stadium exterior.jpg", Justin Brockie (Flickr), CC BY 2.0 (taken 2006,
 *     before the rebuild: the raked back on its brackets, now half hidden by the buildings round it)
 *     https://commons.wikimedia.org/wiki/File:Arrowhead_Stadium_exterior.jpg
 *  a4 "Arrowhead Stadium, Kansas City, Missouri, US.jpg", Ichabod, CC BY-SA 3.0 (aerial from the west)
 *     https://commons.wikimedia.org/wiki/File:Arrowhead_Stadium,_Kansas_City,_Missouri,_US.jpg
 *  a6 "Arrowhead world cup prep, May 2025.jpg", PCN02WPS, CC BY-SA 4.0 (the NE rim and light banks)
 *     https://commons.wikimedia.org/wiki/File:Arrowhead_world_cup_prep,_May_2025.jpg
 *  a7 "Arrowhead Stadium for Chiefs vs Chargers 10-22-2023 (1) (53283857054).jpg", Larry Koester, CC BY 2.0 (the SE board)
 *     https://commons.wikimedia.org/wiki/File:Arrowhead_Stadium_for_Chiefs_vs_Chargers_10-22-2023_(1)_(53283857054).jpg
 *  a8 "Arrowhead Stadium for Chiefs vs Chargers 10-22-2023 (10) (53283485226).jpg", Larry Koester, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Arrowhead_Stadium_for_Chiefs_vs_Chargers_10-22-2023_(10)_(53283485226).jpg
 *  a9 "Netherlands vs Tunisia - 2026 FIFA World Cup, Kansas City.jpg", CNC33, CC BY 4.0 (the press box from the NE)
 *     https://commons.wikimedia.org/wiki/File:Netherlands_vs_Tunisia_-_2026_FIFA_World_Cup,_Kansas_City.jpg
 *  q26 "Arrowhead Stadium (Kansas City).jpg", Quintin Soloviev, CC BY 4.0 (aerial from the north at dusk)
 *     https://commons.wikimedia.org/wiki/File:Arrowhead_Stadium_(Kansas_City).jpg
 *     EXIF date 2 Dec 2026. The picture itself only shows that it is from 2024 or later: the board on the
 *     press box carries four Super Bowl titles (IV and LIV can be read, the two after them can not).
 *  k22 "KC-135 performs flyover at Kansas City Chiefs game (7579866).jpg", Airman 1st Class Brenden Beezley,
 *     public domain, 31 Dec 2022 (aerial from the north-west)
 *     https://commons.wikimedia.org/wiki/File:KC-135_performs_flyover_at_Kansas_City_Chiefs_game_(7579866).jpg
 *  O5, O6, O8 "Arrowhead Stadium (October 27, 2019 - 5 / 6 / 8).jpg", Kj1595, CC BY-SA 4.0 (the outer walls: SE, SW, NW)
 *     https://commons.wikimedia.org/wiki/File:Arrowhead_Stadium_(October_27,_2019_-_8).jpg
 *  "Arrowhead Stadium logo.svg", The Hunt Family, vectorized by Kj1595, public domain (the wordmark's outlines)
 *     https://commons.wikimedia.org/wiki/File:Arrowhead_Stadium_logo.svg
 * Aerial: USGS NAIP (public domain): plan, ramps, roof colours.
 *
 * Colours (daylight photos, pulled to the palette): red seats (a6; the 2019
 * photos agree in hue), gold club seats, pale concrete and metal panels in one
 * tone, dark boards, slate glazing. The low model's red is the detail's
 * seats and aisles averaged.
 *
 * DETAIL MODEL (kc-arrowhead-stadium.detail.glb, zoom 16 up). The drawn
 * ground was checked again with terrain.ts: it is flat across the whole bowl
 * at the plaza's level, about 13 m over the pitch, so it hides the lower bowl,
 * its red seats, the pitch and the end zones. They are left out in both models.
 * Measured: the rim, roofs, boards, light banks, press box and ramps from the
 * lidar (the ramps' height, pitch and winding sense too); the portals by their
 * dips in the lidar, 43 of 48, the other five set between their neighbours;
 * the wordmark, the banner and the names through cameras solved on q26 (mean
 * residual 20 px of 3840) and a6 (12 px; its position comes out some 6 m low).
 * Lettering:
 *  - ARROWHEAD, red with a gold triangle, on the outer face of the NW oval
 *    (q26). It fills the panel, with no other words on it. In k22 (2022) the
 *    panel read GEHA FIELD AT ARROWHEAD; the later photo is followed.
 *  - SUPER BOWL CHAMPIONS on the red board over the press box front (q26). Its
 *    small title logos are left out: not all can be read.
 *  - 25 retired and honoured names on the upper deck's front, NE side (a6,
 *    22 May 2025), each where the photo shows it, in a plain stroke alphabet.
 *    The names cut off at a6's edges and those further round are not
 *    legible there and are left out: the board is blank.
 *  - Seats: a6 and q26 show the stands empty; there is no lettering or
 *    pattern in them, only red, and gold in the club tier.
 * Blank on purpose: the sponsors' boards; the screens; the raised panel on the
 * press box roof (GEHA FIELD in k22, not legible in q26); the back of the SE
 * oval (CHIEFS in O5, 2019, no later photo found).
 * Estimated: a drawn row stands for about two real ones; the portals' depth;
 * the club tier's rows; the SW suites' width (q26); the extent of the glass
 * fronts SE and SW (O5, O6 show one end each) and the gates under them; the
 * mullions' spacing; the boards' and the gantry's depth; plant on the roofs.
 * Not seen: the NE building's outer wall. It is drawn plain.
 * Left out: the field, the lower bowl, handrails, the panels' level joints,
 * the balconies at the press box's end (O6), gate canopies (OSM building=roof,
 * the map's), temporary adverts, flags, the rim's small lamps.
 * Night: glazing and screens glow (`window`), and the lamps (`neon-floodlight`).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { finishGlb, writeModel, lathe } from './sea-tacoma-union-station'
import { quadO, triO, box } from './nash-tennessee-state-capitol'

const FX = -3.7, FY = 1.0 // the field centre in the placement frame
const STREET = 12.5 // the plaza over the field
const N = 80 // segments round the bowl (4.5 degrees: the corners fall on samples)

const conc = new Part(), red = new Part(), dark = new Part(), win = new Part(), shade = new Part()

/** Field-centred (x, y, z) to the placement frame. */
const P = (x: number, y: number, z: number): V3 => [x + FX, y + FY, z]
/** A point at polar angle th (from +y toward +x) and radius r. */
const pol = (th: number, r: number, z: number): V3 => P(r * Math.sin(th), r * Math.cos(th), z)

/** Linear interpolation in a table of [x, y] sorted by x. */
function lut(t: [number, number][], x: number) {
  if (x <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) {
    const [x0, y0] = t[i - 1], [x1, y1] = t[i]
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
  }
  return t[t.length - 1][1]
}
/** The angle from the nearest end of the long axis, 0 (end) .. 90 (side). */
const fold = (thDeg: number) => { const a = ((thDeg % 180) + 180) % 180; return a <= 90 ? a : 180 - a }
/** A superellipse's radius along polar angle th. */
const se = (W: number, L: number, p: number, th: number) => 1 / ((Math.abs(Math.sin(th)) / W) ** p + (Math.abs(Math.cos(th)) / L) ** p) ** (1 / p)

// Rim of the upper deck (lidar): radius and height by angle from the end
const RIM_R: [number, number][] = [[0, 103], [15, 105], [22.5, 108], [30, 111], [37.5, 117], [45, 123], [48, 120.8], [52.5, 115], [60, 110.5], [66, 107], [72, 104], [78, 102.3], [84, 101], [90, 100.3]]
const RIM_H: [number, number][] = [[0, 27], [15, 28.5], [22.5, 32], [30, 34], [37.5, 39], [45, 46], [52.5, 43], [60, 40.5], [75, 40.5], [90, 41]]
// The buildings round the bowl (lidar), by compass-like angle from +y toward +x: roof height of the
// outer building, and of the deck between the rim and it (21 m at both ends; elsewhere the roof runs through)
const OUT_H: [number, number][] = [[0, 26], [41, 26], [46, 22], [55, 22], [60, 26], [122, 26], [127, 22], [133, 24.5], [139, 26], [221, 26], [226, 24], [233, 22], [239, 29.3],
  [258, 29.3], [260, 25.3], [282, 25.3], [285, 29.3], [301, 29.3], [306, 22], [314, 24.5], [319, 26], [360, 26]]
const DECK_H: [number, number][] = [[0, 21], [55, 21.5], [60, 26], [122, 26], [127, 21.5], [233, 21.5], [239, 29.3], [258, 29.3], [260, 25.3], [282, 25.3], [285, 29.3], [301, 29.3], [306, 21.5], [360, 21]]
// The inner edge of the end buildings (lidar), by angle from the end
const CRES_R: [number, number][] = [[0, 112], [6, 112], [12, 114.5], [24, 115.5], [30, 117], [36, 119.5], [42, 123]]
// The OSM outline from the field centre, every 15 degrees (0 = SE end, 90 = SW side)
const OUTLINE = [124, 123, 124, 123, 130, 130, 127, 130, 131, 124, 126, 125, 126, 125, 125, 124, 124, 117, 115, 118, 124, 122, 124, 123]
const outline = (thDeg: number) => {
  const a = (((thDeg % 360) + 360) % 360) / 15, i = Math.floor(a), f = a - i
  return OUTLINE[i % 24] * (1 - f) + OUTLINE[(i + 1) % 24] * f
}

type Ring = { th: number; R1: number; R2: number; Rc: number; R3: number; H3: number; Rs: number; R4: number; HO: number; HD: number; Ri: number }
function ringAt(deg: number): Ring {
  const th = (deg * Math.PI) / 180, phi = fold(deg), d360 = ((deg % 360) + 360) % 360
  const R1 = se(66, 87, 2.6, th) // the lower bowl's back (8 m, below the street)
  const R2 = R1 + 2 // the upper deck's fascia
  const Rc = R1 + 3.5 // the club glazing, under the overhang
  const R3 = lut(RIM_R, phi), H3 = lut(RIM_H, phi)
  const HO = lut(OUT_H, d360), HD = lut(DECK_H, d360)
  const slope = (H3 - 20) / (R3 - R2)
  // the underside runs parallel to the rake, 1 m under the rim, down to the concourse roof
  const Rs = Math.max(R2 + 6, R3 + 0.8 - (H3 - 1 - HD) / slope)
  const R4 = Math.max(outline(deg), Rs + 2)
  const Ri = HO - HD > 1 ? Math.min(Math.max(lut(CRES_R, phi), Rs + 0.5), R4 - 1) : R4 - 1 // where the deck meets the outer building
  return { th, R1, R2, Rc, R3, H3, Rs, R4, HO, HD, Ri }
}

const yellow = new Part()
const CLUB0 = STREET + 1.2, CLUB1 = 16.5, SLOT = 17.4, FRONT = 20 // the club tier under the upper deck's front

function bowl() {
  const rs = Array.from({ length: N }, (_, k) => ringAt((360 * k) / N))
  for (let k = 0; k < N; k++) {
    const A = rs[k], B = rs[(k + 1) % N]
    const am = A.th + Math.PI / N, out: V3 = [Math.sin(am), Math.cos(am), 0] // not the mean of A.th and B.th: the last segment wraps to 0
    const inn: V3 = [-out[0], -out[1], 0]
    const q = (p: Part, ra: number, za: number, rb: number, zb: number, ra2: number, za2: number, rb2: number, zb2: number, hint: V3) =>
      quadO(p, pol(A.th, ra, za), pol(B.th, rb, zb), pol(B.th, rb2, zb2), pol(A.th, ra2, za2), hint)
    // the club seats under the overhang (yellow), the club glazing behind them, the overhang's soffit
    q(yellow, A.R1 - 1.5, CLUB0, B.R1 - 1.5, CLUB0, A.R1 + 5, CLUB1, B.R1 + 5, CLUB1, [inn[0], inn[1], 2])
    q(win, A.R1 + 5, CLUB1, B.R1 + 5, CLUB1, A.R1 + 5, SLOT, B.R1 + 5, SLOT, inn)
    q(shade, A.R1 + 5, SLOT, B.R1 + 5, SLOT, A.R1, SLOT, B.R1, SLOT, [0, 0, -1])
    // the upper deck: charcoal fascia, the red rake, the rim parapet
    q(dark, A.R1, SLOT, B.R1, SLOT, A.R1, FRONT, B.R1, FRONT, inn)
    q(red, A.R1, FRONT, B.R1, FRONT, A.R3, A.H3, B.R3, B.H3, [inn[0], inn[1], 1.5])
    q(conc, A.R3, A.H3, B.R3, B.H3, A.R3, A.H3 + 1.2, B.R3, B.H3 + 1.2, inn)
    q(conc, A.R3, A.H3 + 1.2, B.R3, B.H3 + 1.2, A.R3 + 0.8, A.H3 + 1.2, B.R3 + 0.8, B.H3 + 1.2, [0, 0, 1])
    q(conc, A.R3 + 0.8, A.H3 - 1, B.R3 + 0.8, B.H3 - 1, A.R3 + 0.8, A.H3 + 1.2, B.R3 + 0.8, B.H3 + 1.2, out)
    // the rake's underside, seen from outside, down to the concourse roof
    q(conc, A.R3 + 0.8, A.H3 - 1, B.R3 + 0.8, B.H3 - 1, A.Rs, A.HD, B.Rs, B.HD, [out[0], out[1], -1])
    // the buildings round it: the deck behind the rim, the step up to the outer building, its
    // roof and its pale metal wall, with the long glass fronts north-west, south-east and south-west
    q(conc, A.Rs, A.HD, B.Rs, B.HD, A.Ri, A.HD, B.Ri, B.HD, [0, 0, 1])
    if (A.HO - A.HD > 0.01 || B.HO - B.HD > 0.01) q(conc, A.Ri, A.HD, B.Ri, B.HD, A.Ri, A.HO, B.Ri, B.HO, inn)
    q(conc, A.Ri, A.HO, B.Ri, B.HO, A.R4, A.HO, B.R4, B.HO, [0, 0, 1])
    const mid = ((k + 0.5) * 360) / N, glazed = fold(mid) < 9 || Math.abs(mid - 90) < 18
    if (glazed) {
      q(conc, A.R4, 0, B.R4, 0, A.R4, 17.5, B.R4, 17.5, out)
      q(win, A.R4, 17.5, B.R4, 17.5, A.R4, 23.6, B.R4, 23.6, out)
      q(conc, A.R4, 23.6, B.R4, 23.6, A.R4, A.HO, B.R4, B.HO, out)
    } else q(conc, A.R4, 0, B.R4, 0, A.R4, A.HO, B.R4, B.HO, out)
    // the inner wall of the club tier, down to the field (below the street: out of sight)
    q(conc, A.R1 - 1.5, 0, B.R1 - 1.5, 0, A.R1 - 1.5, CLUB0, B.R1 - 1.5, CLUB0, inn)
    // the rakers (O6): a column under the rim on the deck, spreading inward under the rake
    if (k % 2 === 0) raker(conc, A, 0.45)
  }
}

/** One raker at a ring section: a column from the deck to the rim with an arm under the rake. */
function raker(p: Part, A: Ring, w: number) {
  const th = A.th, t: V3 = [Math.cos(th), -Math.sin(th), 0], o: V3 = [Math.sin(th), Math.cos(th), 0]
  const sl = (A.H3 - 20) / (A.R3 - A.R2), sz = (r: number) => A.H3 - 1 - (A.R3 + 0.8 - r) * sl
  const f = A.R3 + 0.7, h = sz(f) - A.HD, ri = Math.max(A.Rs + 0.3, f - 9)
  if (h < 3) return
  const poly: [number, number][] = [[f, A.HD], [f - 1.4, A.HD], [f - 2, A.HD + 0.4 * h], [ri, sz(ri)], [f, sz(f)]]
  const v = (q: [number, number], s: number): V3 => { const u = pol(th, q[0], q[1]); return [u[0] + t[0] * w * s, u[1] + t[1] * w * s, u[2]] }
  for (const [a, b, c] of [[2, 3, 4], [2, 4, 0], [2, 0, 1]]) {
    triO(p, v(poly[a], 1), v(poly[b], 1), v(poly[c], 1), t)
    triO(p, v(poly[a], -1), v(poly[b], -1), v(poly[c], -1), [-t[0], -t[1], 0])
  }
  quadO(p, v(poly[0], -1), v(poly[0], 1), v(poly[4], 1), v(poly[4], -1), o)
  quadO(p, v(poly[3], -1), v(poly[3], 1), v(poly[4], 1), v(poly[4], -1), [-o[0], -o[1], 1])
  quadO(p, v(poly[0], -1), v(poly[0], 1), v(poly[1], 1), v(poly[1], -1), [0, 0, -1]) // some feet stand out over the wall
  for (const i of [1, 2]) quadO(p, v(poly[i], -1), v(poly[i], 1), v(poly[i + 1], 1), v(poly[i + 1], -1), [-o[0], -o[1], -0.5])
}

/** An axis-aligned box in field-centred coordinates. */
const fbox = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top: Part | null = p, bevel = 0) =>
  box(p, x0 + FX, y0 + FY, x1 + FX, y1 + FY, z0, z1, top, bevel)

// The press box block's outer and inner line in plan, x by y (lidar): a curved bar
const pbOut = (y: number) => lut([[-66, 116], [-55, 118.4], [-44, 120], [-22, 122], [0, 123], [22, 121.6], [44, 119], [55, 117], [66, 113.6]], y)
const pbIn = (y: number) => lut([[-78, 91], [-66, 93.6], [-55, 96], [-44, 98], [-22, 101], [0, 102], [22, 100.6], [44, 97.4], [55, 94.6], [66, 91.8], [78, 90]], y)

/** The press box and suite block on the south-west rim (2010), bent to the lidar plan. */
function pressBox() {
  const Z0 = 33, Z1 = 55, Y = [-66, -44, -22, 0, 22, 44, 66]
  const o = (y: number, z: number, d = 0) => P(pbOut(y) + d, y, z), f = (y: number, z: number, d = 0) => P(pbIn(y) - d, y, z)
  const E: V3 = [1, 0, 0], W: V3 = [-1, 0, 0]
  const band = (p: Part, at: typeof o, n: V3, i: number, z0: number, z1: number, d: number) => {
    const a = Y[i] + (i === 0 ? 4 : 0), b = Y[i + 1] - (i === 5 ? 4 : 0)
    quadO(p, at(a, z0, d), at(b, z0, d), at(b, z1, d), at(a, z1, d), n)
  }
  for (let i = 0; i + 1 < Y.length; i++) {
    const a = Y[i], b = Y[i + 1]
    quadO(conc, o(a, Z0), o(b, Z0), o(b, Z1), o(a, Z1), E)
    quadO(conc, f(a, Z0), f(b, Z0), f(b, Z1), f(a, Z1), W)
    quadO(conc, f(a, Z1), f(b, Z1), o(b, Z1), o(a, Z1), [0, 0, 1])
    quadO(conc, f(a, Z0), f(b, Z0), o(b, Z0), o(a, Z0), [0, 0, -1])
    // the recessed storeys under it
    const wall = (d: number, e: number, n: V3) => { const u = Math.max(a, -e), v = Math.min(b, e); quadO(shade, o(u, 20, d), o(v, 20, d), o(v, Z0, d), o(u, Z0, d), n) }
    wall(-3, 63, E); wall(-3.3, 62.7, W) // seen from under the stand as well
    // glazing: two window bands outside (O6), two levels to the field over a dark open storey (q26)
    band(win, o, E, i, 41.2, 44.4, 0.08); band(win, o, E, i, 47.2, 50.6, 0.08)
    band(dark, f, W, i, 41.4, 45, 0.08); band(win, f, W, i, 45.9, 49, 0.08); band(win, f, W, i, 50.1, 53, 0.08)
  }
  for (const [y, s] of [[-66, -1], [66, 1]] as const) {
    quadO(conc, f(y, Z0), o(y, Z0), o(y, Z1), f(y, Z1), [0, s, 0])
    quadO(shade, f(y - s * 3, 20, -3), o(y - s * 3, 20, -3), o(y - s * 3, Z0, -3), f(y - s * 3, Z0, -3), [0, s, 0])
    const e = y - s * 3, g = y - s * 3.3
    quadO(shade, f(g, 20, -3), o(g, 20, -3.3), o(g, Z0, -3.3), f(g, Z0, -3), [0, -s, 0])
    quadO(shade, f(e, 20, -3), f(g, 20, -3), f(g, Z0, -3), f(e, Z0, -3), W)
  }
  for (const y of [-61, -47, -33, -21, -7, 7, 21, 33, 47, 61]) { const x = pbOut(y) - 1.4; fbox(conc, x - 0.8, y - 0.8, x + 0.8, y + 0.8, STREET, Z0, null) }
  // plant on the roof
  for (const y of [-40, -12, 18, 44]) fbox(conc, 108, y - 3, 114, y + 3, Z1 - 0.1, Z1 + 2.2, conc)
}

/** The four spiral ramp towers at the corners (1972): open ramps between parapet bands. */
function ramps() {
  const S = 12, R = 16, RI = 15.1, CORE = 5
  const bands: [number, number][] = [[0, STREET + 1.2], [STREET + 3.4, STREET + 4.6], [STREET + 6.8, STREET + 8], [STREET + 10.2, STREET + 11.2]]
  const TOP = STREET + 11.2
  for (const [cx, cy] of [[104.2, -84.3], [103.2, 86.7], [-102.8, -86.3], [-103.8, 84.6]] as const) {
    const x = cx + FX, y = cy + FY
    for (const [z0, z1] of bands) {
      lathe(conc, x, y, [[R, z0], [R, z1]], S)
      if (z1 < TOP) lathe(conc, x, y, [[R, z1], [RI, z1]], S)
      if (z0 > 0) lathe(conc, x, y, [[RI, z0], [R, z0]], S)
    }
    lathe(shade, x, y, [[RI, STREET], [RI, TOP]], S)
    lathe(conc, x, y, [[R, TOP], [CORE, TOP]], S)
    lathe(shade, x, y, [[CORE, TOP], [CORE, 0]], S)
  }
}

/** An oval video board: a charcoal elliptical slab, its screen on the field side. */
function board(cx: number, cy: number, face: 1 | -1, a: number, b: number, zc: number, depth: number, shell: Part = conc) {
  const M = 20, pts: [number, number][] = []
  for (let i = 0; i < M; i++) { const t = (2 * Math.PI * i) / M; pts.push([a * Math.cos(t), b * Math.sin(t)]) }
  const y0 = cy - depth / 2, y1 = cy + depth / 2
  const at = (p: [number, number], y: number, s = 1): V3 => P(cx + p[0] * s, y, zc + p[1] * s)
  for (let i = 0; i < M; i++) {
    const p = pts[i], q = pts[(i + 1) % M], o: V3 = [(p[0] + q[0]) / a ** 2, 0, (p[1] + q[1]) / b ** 2]
    quadO(shell, at(p, y0), at(q, y0), at(q, y1), at(p, y1), o)
    triO(face > 0 ? shell : dark, at([0, 0], y0), at(p, y0), at(q, y0), [0, -1, 0])
    triO(face > 0 ? dark : shell, at([0, 0], y1), at(p, y1), at(q, y1), [0, 1, 0])
    const ys = face > 0 ? y1 + 0.06 : y0 - 0.06
    triO(win, at([0, 0], ys), at(p, ys, 0.86), at(q, ys, 0.86), [0, face, 0])
  }
}

function boards() {
  // south-east: 28 m oval to 45 m, a black speaker box on top to 52.8 m, on a pylon from the end concourse
  board(0, 104.2, -1, 14, 5.5, 39.5, 2.4)
  fbox(dark, -4.2, 102.2, 4.2, 107, 45, 52.8, dark, 0.3)
  fbox(dark, -1.6, 104.2, 1.6, 107.4, 20.7, 34.5)
  // north-west: a wider oval to 40 m over the top rows (2020 lidar)
  board(0.5, -97.2, 1, 23, 6.5, 33.5, 2.4)
  for (const x of [-11, 12]) fbox(dark, x - 1.2, -98.6, x + 1.2, -96, 20.7, 27.5)
  // the two rectangular boards beside it (lidar, q26), their faces blank
  for (const [a, b] of SIDE) {
    turned(conc, a, b, -2, 2, 33.5, 39.7)
    turned(dark, along2(a, b, 0.05), along2(a, b, 0.95), -2.08, 2.08, 34.2, 39)
    for (const f of [0.12, 0.88]) { const c = along2(a, b, f); fbox(conc, c[0] - 0.5, c[1] - 0.5, c[0] + 0.5, c[1] + 0.5, 20.8, 33.5, null) }
  }
}

/** The two light banks (lidar): the head's middle line in plan with its top height, from the inner end to the corner end. */
const BANKS: [number, number, number][][] = [[[-90.6, 32.5, 52.9], [-88.8, 46, 53], [-86.4, 60, 53.5], [-82.6, 74, 54.9]], [[-90.2, -34, 52.9], [-88.8, -46, 53], [-86.2, -60, 53.2], [-83.4, -76, 54.8]]]
/** The two boards beside the north-west oval, by their middle lines (lidar). */
const SIDE: [XY, XY][] = [[[-49.4, -99.4], [-33, -102.8]], [[33, -101.8], [48.2, -98.8]]]
type XY = [number, number]
const along2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
/** A closed box along a line a-b in plan, from d0 to d1 on its right hand side; heights may differ at both ends. */
function turned(p: Part, a: XY, b: XY, d0: number, d1: number, z0: number, z1: number, z0b = z0, z1b = z1) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], u: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0]
  const c = (q: XY, d: number, z: number) => P(q[0] + n[0] * d, q[1] + n[1] * d, z)
  const A = [c(a, d0, z0), c(a, d1, z0), c(a, d1, z1), c(a, d0, z1)], B = [c(b, d0, z0b), c(b, d1, z0b), c(b, d1, z1b), c(b, d0, z1b)]
  quadO(p, A[1], B[1], B[2], A[2], [n[0], n[1], 0])
  quadO(p, A[0], B[0], B[3], A[3], [-n[0], -n[1], 0])
  quadO(p, A[3], B[3], B[2], A[2], [0, 0, 1])
  quadO(p, A[0], B[0], B[1], A[1], [0, 0, -1])
  quadO(p, A[0], A[1], A[2], A[3], [-u[0], -u[1], 0])
  quadO(p, B[0], B[1], B[2], B[3], u)
}
/** A square bar between two points. */
function bar(p: Part, a: V3, b: V3, w: number, h = w) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1]) || 1
  const s: V3 = [(-d[1] / l) * w, (d[0] / l) * w, 0], L = Math.hypot(...(d as V3)), up: V3 = [(-d[0] * d[2]) / l / L * h, (-d[1] * d[2]) / l / L * h, (l / L) * h]
  const c = (q: V3, i: number, j: number): V3 => P(q[0] + (s[0] * i + up[0] * j) / 2, q[1] + (s[1] * i + up[1] * j) / 2, q[2] + (s[2] * i + up[2] * j) / 2)
  const S = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  for (let k = 0; k < 4; k++) { const [i, j] = S[k], [m, n] = S[(k + 1) % 4], o: V3 = [s[0] * (i + m) + up[0] * (j + n), s[1] * (i + m) + up[1] * (j + n), up[2] * (j + n)]; quadO(p, c(a, i, j), c(b, i, j), c(b, m, n), c(a, m, n), o) }
}
/** A point t (0..1) along a bank, and the rim's point behind it. */
const bankAt = (b: [number, number, number][], t: number): V3 => { const u = t * (b.length - 1), i = Math.min(b.length - 2, Math.floor(u)), f = u - i; return [0, 1, 2].map((k) => b[i][k] + (b[i + 1][k] - b[i][k]) * f) as V3 }
function legs(p: Part, b: [number, number, number][], n: number, w: number) {
  for (let i = 0; i < n; i++) {
    const h = bankAt(b, (i + 0.5) / n), deg = (Math.atan2(h[0] - 6, h[1] * 1.04) * 180) / Math.PI, g = ringAt(deg), r = g.R3 - 0.2
    bar(p, [r * Math.sin(g.th), r * Math.cos(g.th), g.H3 - 0.6], [h[0], h[1], h[2] - 2.6], w)
  }
}

const lens = new Part() // the low model's lamp faces
function lights() {
  for (const b of BANKS) {
    for (let i = 0; i + 1 < b.length; i++) lens.lens([b[i][0], b[i][1], b[i][2] - 1.35], [b[i + 1][0], b[i + 1][1], b[i + 1][2] - 1.35], 1.9, [-b[i][0], -b[i][1], 0], 0.86)
    for (let i = 0; i + 1 < b.length; i++) turned(conc, [b[i][0], b[i][1]], [b[i + 1][0], b[i + 1][1]], -0.8, 0.8, b[i][2] - 2.7, b[i][2], b[i + 1][2] - 2.7, b[i + 1][2])
    legs(conc, b, 6, 0.8)
  }
}

const SEATS_LOW = 0xbf414c // the detail's seats and aisles, averaged

const EXTRAS = { bearing: 137.5, height: 55, elevation: -STREET, replaces: ['relation/4587811'] }
function build() {
  bowl()
  pressBox()
  ramps()
  boards()
  lights()
  return finishGlb('GEHA Field at Arrowhead Stadium', [
    { part: conc, material: finish('ah-concrete', 0xdcd6cc) },
    { part: red, material: finish('ah-seats', SEATS_LOW) },
    { part: yellow, material: finish('ah-club-seats', 0xd8b44e) },
    { part: dark, material: finish('ah-charcoal', 0x4f535a) },
    { part: shade, material: finish('ah-shade', 0x7d7a76) },
    { part: win, material: PALETTE.window },
    { part: lens, material: FLOODLIGHT },
  ], EXTRAS, 6500)
}

// ================================================================ the detail model

// The aisles of the upper deck by angle (0 = SE end, 90 = SW side): 43 from the portals' dips in the
// lidar, five (0, 60, 120, 127, 187.8, 247.5) set between their neighbours
const AISLES = [0, 8, 16, 22.75, 29.5, 36.5, 45.25, 51.5, 60, 67.25, 75.5, 84.25, 94, 102.75, 111.25, 120, 127, 133.75, 142, 149.75, 156, 163.25, 170.75, 179.5, 187.8, 196, 202.75, 210.25,
  216.75, 224.75, 231.75, 239, 247.5, 255.75, 264.75, 274, 283.25, 291.75, 300, 307.25, 314.25, 322.5, 329, 336.25, 343.5, 351.5]
const VW = 0.85, AW = 0.42 // half widths of a portal and an aisle, degrees
const ROW = 1.2 // one drawn row stands for about two real ones
/** The ARROWHEAD wordmark's outlines ("Arrowhead Stadium logo.svg", 3937 x 415 units, y down). */
const MARK: [number, number][][][] = [
  [[[0.0,406.0],[174.0,406.0],[412.0,188.0],[412.0,406.0],[561.0,406.0],[561.0,12.0],[414.0,12.0]]],
  [[[942.0,12.0],[984.9,21.5],[1019.9,47.1],[1043.4,85.0],[1052.0,131.0],[1048.0,162.8],[1036.2,192.2],[1017.4,217.6],[992.0,237.0],[1085.0,406.0],[929.0,406.0],[860.0,281.0],[782.0,281.0],[782.0,406.0],[642.0,406.0],[642.0,12.0]],[[782.0,94.0],[840.0,94.0],[840.0,206.0],[782.0,206.0]]],
  [[[1423.0,12.0],[1465.5,21.5],[1500.5,47.1],[1524.2,85.0],[1533.0,131.0],[1529.0,162.8],[1517.2,192.2],[1498.4,217.6],[1473.0,237.0],[1566.0,406.0],[1410.0,406.0],[1341.0,281.0],[1263.0,281.0],[1263.0,406.0],[1122.0,406.0],[1122.0,12.0]],[[1263.0,94.0],[1321.0,94.0],[1321.0,206.0],[1263.0,206.0]],[[1756.0,4.0],[1834.4,20.1],[1898.6,64.1],[1942.0,129.3],[1958.0,209.0],[1942.0,288.7],[1898.6,353.9],[1834.4,397.9],[1756.0,414.0],[1677.0,397.9],[1612.5,353.9],[1569.0,288.7],[1553.0,209.0],[1569.0,129.3],[1612.5,64.1],[1677.0,20.1]],[[1756.0,127.0],[1788.4,133.5],[1814.8,151.1],[1832.5,177.2],[1839.0,209.0],[1832.5,241.2],[1814.8,267.2],[1788.4,284.7],[1756.0,291.0],[1723.0,284.7],[1696.4,267.2],[1678.5,241.2],[1672.0,209.0],[1678.5,177.2],[1696.4,151.1],[1723.0,133.5]],[[2104.0,415.0],[2211.0,228.0],[2318.0,415.0],[2479.0,12.0],[2337.0,12.0],[2276.0,141.0],[2211.0,0.0],[2146.0,141.0],[2086.0,12.0],[1944.0,12.0]]],
  [[[2519.0,406.0],[2651.0,406.0],[2651.0,261.0],[2726.0,261.0],[2726.0,406.0],[2858.0,406.0],[2858.0,12.0],[2726.0,12.0],[2726.0,161.0],[2651.0,161.0],[2651.0,12.0],[2519.0,12.0]]],
  [[[2912.0,406.0],[3191.0,406.0],[3405.0,185.0],[3405.0,406.0],[3528.0,406.0],[3528.0,12.0],[3415.0,12.0],[3116.0,324.0],[3028.0,324.0],[3028.0,248.0],[3160.0,248.0],[3160.0,166.0],[3028.0,166.0],[3028.0,106.0],[3160.0,106.0],[3160.0,12.0],[2912.0,12.0]]],
  [[[3579.0,406.0],[3783.0,406.0],[3842.9,390.4],[3891.9,348.0],[3924.9,285.3],[3937.0,209.0],[3927.0,141.5],[3897.5,77.9],[3849.2,30.5],[3783.0,12.0],[3579.0,12.0]],[[3695.0,101.0],[3758.0,101.0],[3782.8,109.6],[3803.1,132.9],[3816.9,167.2],[3822.0,209.0],[3807.6,276.5],[3787.8,305.2],[3758.0,317.0],[3695.0,317.0]]],
]
/** A plain stroke alphabet (0.6 x 1) for the names on the fascia and the banner. */
const STROKES: Record<string, string> = {
  A: '0036 3660 1242', B: '0006 0646 4643 0343 4350 5000', C: '5606 0600 0050', D: '0006 0645 4551 5100', E: '0006 0656 0343 0050', F: '0006 0656 0343', G: '5606 0600 0050 5053 5333',
  H: '0006 5056 0353', I: '2026', J: '5650 5010 1002', K: '0006 0256 1350', L: '0006 0050', M: '0006 0633 3366 6660', N: '0006 0650 5056', O: '0006 0656 5650 5000', P: '0006 0656 5653 5303', Q: '0006 0656 5650 5000', R: '0006 0656 5653 5303 2350',
  S: '5606 0603 0353 5350 5000', T: '3036 0666', U: '0600 0050 5056', V: '0630 3066', W: '0610 1034 3450 5066', X: '0056 0650', Y: '0633 3366 3033', Z: '0656 5600 0050', '.': '2021',
  '0': '0006 0656 5650 5000', '1': '3036', '2': '0656 5653 5303 0300 0050', '3': '0656 5650 5000 0353', '4': '0603 0353 5650', '5': '5606 0603 0353 5350 5000', '6': '5606 0600 0050 5053 5303', '7': '0656 5620', '8': '0006 0656 5650 5000 0353', '9': '5303 0306 0656 5650', c: '4404 0400 0040', ' ': '', // c: the small c of McClinton
}
type Map2 = (x: number, y: number) => V3
/** Text by strokes: cap height h, starting at x0; at(x, y) places a point of the text's plane. */
function strokes(p: Part, text: string, x0: number, h: number, sx: number, at: Map2, n: V3) {
  let x = x0
  const w = 0.17
  for (const ch of text) {
    for (const s of STROKES[ch].split(' ').filter(Boolean)) {
      const [a, b, c, d] = [...s].map((v) => Number(v) / 6), dx = c - a, dy = d - b, l = Math.hypot(dx, dy) || 1, ex = (dx / l) * w / 2, ey = (dy / l) * w / 2
      const nx = -ey, ny = ex, y = (v: number) => (w / 2 + v * (1 - w)) * h
      const q = (u: number, v: number) => at(x + (w / 2 + u * 0.72) * sx * h, y(v))
      quadO(p, q(a - ex + nx, b - ey + ny), q(c + ex + nx, d + ey + ny), q(c + ex - nx, d + ey - ny), q(a - ex - nx, b - ey - ny), n)
    }
    x += (ch === ' ' ? 0.5 : ch === 'I' || ch === '.' ? 0.62 : ch === 'M' || ch === 'W' ? 1.02 : 0.88) * sx * h
  }
  return x
}
/** Outlines filled by level bands (even-odd), so holes need no bridging. */
function fill(p: Part, polys: [number, number][][], at: Map2, n: V3) {
  const E = polys.flatMap((q) => q.map((a, i) => [a, q[(i + 1) % q.length]] as const))
  const ys = [...new Set(polys.flat().map((v) => Math.round(v[1])))].sort((a, b) => a - b).filter((v, i, s) => i === 0 || v - s[i - 1] > 5 || i === s.length - 1)
  for (let k = 0; k + 1 < ys.length; k++) {
    const y0 = ys[k], y1 = ys[k + 1], e = (y1 - y0) * 0.02
    const X = (y: number) => (a: readonly [readonly [number, number], readonly [number, number]]) => a[0][0] + ((a[1][0] - a[0][0]) * (y - a[0][1])) / (a[1][1] - a[0][1])
    const cr = E.filter(([a, b]) => (a[1] > (y0 + y1) / 2) !== (b[1] > (y0 + y1) / 2)).map((s) => [X(y0 + e)(s), X(y1 - e)(s)]).sort((a, b) => a[0] + a[1] - b[0] - b[1])
    for (let i = 0; i + 1 < cr.length; i += 2) quadO(p, at(cr[i][0], y0), at(cr[i + 1][0], y0), at(cr[i + 1][1], y1), at(cr[i][1], y1), n)
  }
}

function buildDetail() {
  const conc = new Part(), red = new Part(), gold = new Part(), dark = new Part(), shade = new Part(), win = new Part(), lamp = new Part()
  const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
  const quad = (p: Part, A: Ring, B: Ring, ra: number, za: number, rb: number, zb: number, ra2: number, za2: number, rb2: number, zb2: number, hint: V3) =>
  {
    // upright faces that go round the bowl share their joints' normals, so they shade smoothly
    if (hint[2] === 0 && hint[0] ** 2 + hint[1] ** 2 > 0.5 && B.th - A.th > 0.005) round(p, pol(A.th, ra, za), pol(B.th, rb, zb), pol(B.th, rb2, zb2), pol(A.th, ra2, za2), radial(A.th, hint), radial(B.th, hint))
    else quadO(p, pol(A.th, ra, za), pol(B.th, rb, zb), pol(B.th, rb2, zb2), pol(A.th, ra2, za2), hint)
  }
  const radial = (th: number, hint: V3): V3 => { const s = Math.sin(th), c = Math.cos(th), g = s * hint[0] + c * hint[1] > 0 ? 1 : -1; return [s * g, c * g, 0] }
  const round = (p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nb: V3) => { p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nb]); p.tri(a, c, d, undefined, undefined, undefined, [na, nb, na]) }
  const dirs = (A: Ring, B: Ring): [V3, V3] => { const m = (A.th + B.th) / 2; return [[Math.sin(m), Math.cos(m), 0], [-Math.sin(m), -Math.cos(m), 0]] }
  const slope = (g: Ring) => (g.H3 - 20) / (g.R3 - g.R2)

  /** Rows between two ring sections, over t0..t1 of the span, `lift` proud; drawn row `skip`..`skip2` left open. */
  const rows = (p: Part, A: Ring, B: Ring, t0: number, t1: number, lift: number, skip = -1, skip2 = -1) => {
    const inn = dirs(A, B)[1]
    const at = (z: number, t: number, zz: number, dr: number): V3 => mix(pol(A.th, A.R2 + (z - 20) / slope(A) + dr, zz), pol(B.th, B.R2 + (z - 20) / slope(B) + dr, zz), t)
    const rimAt = (t: number, zz: number): V3 => mix(pol(A.th, A.R3 + 0.05, zz), pol(B.th, B.R3 + 0.05, zz), t)
    const H = (t: number) => A.H3 + (B.H3 - A.H3) * t, cross = (z: number) => (Math.abs(B.H3 - A.H3) < 1e-6 ? -1 : (z - A.H3) / (B.H3 - A.H3))
    for (let j = 0; j < 40; j++) {
      const z = 20 + j * ROW, z1 = z + ROW
      if (z >= Math.max(H(t0), H(t1))) break
      if (j >= skip && j < skip2) continue
      const cuts = [t0, cross(z), cross(z1), t1].filter((t) => t >= t0 && t <= t1).sort((a, b) => a - b)
      for (let i = 0; i + 1 < cuts.length; i++) {
        const a = cuts[i], b = cuts[i + 1], m = (a + b) / 2
        if (b - a < 0.002 || z >= H(m)) continue
        const last = z1 >= H(m) - 1e-6
        const o = (t: number): V3 => (last ? rimAt(t, z + lift) : at(z1, t, z + lift, -lift))
        quadO(p, at(z, a, z + lift, -lift), at(z, b, z + lift, -lift), o(b), o(a), UP)
        if (!last) round(p, at(z1, a, z + lift, -lift), at(z1, b, z + lift, -lift), at(z1, b, z1 + lift, -lift), at(z1, a, z1 + lift, -lift), radial(A.th + (B.th - A.th) * a, inn), radial(A.th + (B.th - A.th) * b, inn))
      }
    }
  }

  // ---- the ring sections: three per aisle, shared by everything that goes round
  const deg: number[] = []
  AISLES.forEach((a, i) => { const n = AISLES[(i + 1) % AISLES.length] + (i + 1 === AISLES.length ? 360 : 0); deg.push(a - VW, a + VW, (a + n) / 2) })
  const portalRow = (d: number) => Math.round((lut([[0, 21.1], [30, 21.1], [40, 23.3], [52, 24.4], [90, 24.4]], fold(d)) - 20) / ROW)
  // the slope under the rake passes below and behind the portals: where the rim is low its foot moves out for that
  const G = deg.map((d, i): Ring => {
    const g = ringAt(d), j = portalRow(i % 3 === 2 ? d : AISLES[Math.floor(i / 3)]), z = 20 + j * ROW - 0.3
    const r = g.R2 + ((j + 3) * ROW) / slope(g) + 0.37, top = g.R3 + 0.8, zt = g.H3 - 1
    return { ...g, Rs: Math.max(g.Rs, z <= g.HD ? r : top - ((top - r) * (zt - g.HD)) / (zt - z)) }
  }), M = G.length
  for (let i = 0; i < M; i++) {
    const A = G[i], B0 = G[(i + 1) % M], B = i + 1 === M ? { ...B0, th: B0.th + 2 * Math.PI } : B0, aisle = i % 3 === 0
    const [out, inn] = dirs(A, B), md = (((A.th + B.th) / 2) * 180) / Math.PI
    // the upper deck's rows, with the portals cut into the aisle spans
    const j0 = portalRow(md), j1 = j0 + 3
    if (!aisle) rows(red, A, B, 0, 1, 0)
    else {
      const c0 = (VW - AW) / (2 * VW), c1 = 1 - c0
      // the aisle lies flush between the seats: no lips or slits beside it
      rows(red, A, B, 0, c0, 0, j0, j1)
      rows(conc, A, B, c0, c1, 0, j0, j1)
      rows(red, A, B, c1, 1, 0, j0, j1)
      // the portal: a floor, pale cheeks standing 0.8 m proud, a dark mouth at the back
      const zf = 20 + j0 * ROW, r = (g: Ring, j: number) => g.R2 + (j * ROW) / slope(g), top = 20 + j1 * ROW
      const a0 = r(A, j0), a1 = r(A, j1), b0 = r(B, j0), b1 = r(B, j1)
      quad(conc, A, B, a0, zf, b0, zf, a1, zf, b1, zf, UP)
      quad(shade, A, B, a0, zf - 0.2, b0, zf - 0.2, a1 + 0.25, zf - 0.2, b1 + 0.25, zf - 0.2, DOWN)
      quad(shade, A, B, a1 + 0.25, zf - 0.2, b1 + 0.25, zf - 0.2, a1 + 0.25, top - 0.1, b1 + 0.25, top - 0.1, out)
      quad(dark, A, B, a1 - 0.05, zf, b1 - 0.05, zf, a1 - 0.05, top - 0.9, b1 - 0.05, top - 0.9, inn)
      quad(conc, A, B, a1 - 0.05, top - 0.9, b1 - 0.05, top - 0.9, a1 - 0.05, top + 0.7, b1 - 0.05, top + 0.7, inn)
      quad(conc, A, B, a1 - 0.05, top + 0.7, b1 - 0.05, top + 0.7, a1 + 0.25, top + 0.7, b1 + 0.25, top + 0.7, UP)
      quad(conc, A, B, a1 + 0.25, top - 0.1, b1 + 0.25, top - 0.1, a1 + 0.25, top + 0.7, b1 + 0.25, top + 0.7, out)
      for (const [g, r0, r1, s] of [[A, a0, a1, 1], [B, b0, b1, -1]] as [Ring, number, number, number][]) {
        const t: V3 = [Math.cos(g.th) * s, -Math.sin(g.th) * s, 0], v = (q: number, z: number, d: number): V3 => { const u = pol(g.th, q, z); return [u[0] + t[0] * d, u[1] + t[1] * d, z] }
        quadO(conc, v(r0, zf, 0.22), v(r1, zf, 0.22), v(r1, top + 0.7, 0.22), v(r0, zf + 0.9, 0.22), t)
        quadO(conc, v(r0, zf - 0.2, 0), v(r1, zf - 0.2, 0), v(r1, top + 0.7, 0), v(r0, zf + 0.9, 0), [-t[0], -t[1], 0])
        quadO(conc, v(r1, zf - 0.2, 0), v(r1 + 0.25, zf - 0.2, 0), v(r1 + 0.25, top + 0.7, 0), v(r1, top + 0.7, 0), [-t[0], -t[1], 0])
        quadO(conc, v(r0, zf + 0.9, 0), v(r1, top + 0.7, 0), v(r1, top + 0.7, 0.22), v(r0, zf + 0.9, 0.22), UP)
        quadO(conc, v(r0, zf - 0.2, 0), v(r0, zf + 0.9, 0), v(r0, zf + 0.9, 0.22), v(r0, zf - 0.2, 0.22), inn)
      }
    }
    // the rim's parapet and the rake's underside
    quad(conc, A, B, A.R3, A.H3 - 1.25, B.R3, B.H3 - 1.25, A.R3, A.H3 + 1.2, B.R3, B.H3 + 1.2, inn)
    quad(conc, A, B, A.R3, A.H3 + 1.2, B.R3, B.H3 + 1.2, A.R3 + 0.8, A.H3 + 1.2, B.R3 + 0.8, B.H3 + 1.2, UP)
    quad(conc, A, B, A.R3 + 0.8, A.H3 - 1, B.R3 + 0.8, B.H3 - 1, A.R3 + 0.8, A.H3 + 1.2, B.R3 + 0.8, B.H3 + 1.2, out)
    quad(shade, A, B, A.R3 + 0.8, A.H3 - 1, B.R3 + 0.8, B.H3 - 1, A.Rs, A.HD, B.Rs, B.HD, [out[0], out[1], -1])
    if (i % 3 === 2) raker(conc, A, 0.5)
    // the upper deck's front: a pale name board over a dark band; the dark ribbon in the middle of the NE side (m25)
    const blank = md > 248 && md < 292
    quad(dark, A, B, A.R1, 17.4, B.R1, 17.4, A.R1, blank ? 20 : 18.7, B.R1, blank ? 20 : 18.7, inn)
    if (!blank) quad(conc, A, B, A.R1, 18.7, B.R1, 18.7, A.R1, 20, B.R1, 20, inn)
    quad(conc, A, B, A.R1, 20, B.R1, 20, A.R2, 20, B.R2, 20, UP)
    // the club tier: gold rows under the overhang, glass behind, a dark ribbon in front; the
    // glazed suites take its place in the middle of the south-west side
    const suite = Math.abs(md - 89) < 24
    quad(shade, A, B, A.R1 + 5, 17.4, B.R1 + 5, 17.4, A.R1, 17.4, B.R1, 17.4, DOWN)
    if (suite) {
      quad(conc, A, B, A.R1 - 1.5, 0, B.R1 - 1.5, 0, A.R1 - 1.5, 14.05, B.R1 - 1.5, 14.05, inn)
      quad(win, A, B, A.R1 - 1.5, 14.05, B.R1 - 1.5, 14.05, A.R1 - 1.5, 16.9, B.R1 - 1.5, 16.9, inn)
      quad(conc, A, B, A.R1 - 1.5, 16.9, B.R1 - 1.5, 16.9, A.R1 - 1.5, 17.7, B.R1 - 1.5, 17.7, inn)
      quad(conc, A, B, A.R1 - 1.5, 17.7, B.R1 - 1.5, 17.7, A.R1, 17.7, B.R1, 17.7, UP)
      // side walls where the suites meet the open club tier
      for (const [C, s] of [[A, -1], [B, 1]] as const) if (Math.abs(md + s * 360 / N - 89) >= 24) {
        const t: V3 = [s * Math.cos(C.th), -s * Math.sin(C.th), 0]
        for (const [r0, r1, z] of [[-1.5, 0, 17.7], [0, 5, 17.4]] as const) quadO(conc, pol(C.th, C.R1 + r0, 14.05), pol(C.th, C.R1 + r1, 14.05), pol(C.th, C.R1 + r1, z), pol(C.th, C.R1 + r0, z), t)
      }
    } else {
      quad(dark, A, B, A.R1 - 1.5, 0, B.R1 - 1.5, 0, A.R1 - 1.5, 14.15, B.R1 - 1.5, 14.15, inn)
      // in an aisle span: gold, the aisle, gold, on points of the same chord
      const cut = (t: number): Ring => { const a = pol(A.th, A.R1, 0), c = pol(B.th, B.R1, 0), x = mix(a, c, t); return { ...A, th: A.th + (B.th - A.th) * t, R1: Math.hypot(x[0] - FX, x[1] - FY) } }
      const c0 = (VW - AW) / (2 * VW), spans: [Part, Ring, Ring][] = aisle ? [[gold, A, cut(c0)], [conc, cut(c0), cut(1 - c0)], [gold, cut(1 - c0), B]] : [[gold, A, B]]
      for (const [p, C, D] of spans) for (let j = 0; j < 3; j++) {
        const r0 = -1.5 + j * 2.17, r1 = r0 + 2.17, z = 14.15 + j * 0.75
        quad(p, C, D, C.R1 + r0, z, D.R1 + r0, z, C.R1 + r1, z, D.R1 + r1, z, UP)
        if (j < 2) quad(p, C, D, C.R1 + r1, z, D.R1 + r1, z, C.R1 + r1, z + 0.75, D.R1 + r1, z + 0.75, inn)
      }
      quad(win, A, B, A.R1 + 5, 15.6, B.R1 + 5, 15.6, A.R1 + 5, 17.4, B.R1 + 5, 17.4, inn)
    }
    // the buildings round the bowl: deck, step, roof, and the creased wall of pale metal panels (O5, O6, O8)
    quad(conc, A, B, A.Rs, A.HD, B.Rs, B.HD, A.Ri, A.HD, B.Ri, B.HD, UP)
    if (A.HO - A.HD > 0.01 || B.HO - B.HD > 0.01) quad(conc, A, B, A.Ri, A.HD, B.Ri, B.HD, A.Ri, A.HO, B.Ri, B.HO, inn)
    quad(conc, A, B, A.Ri, A.HO, B.Ri, B.HO, A.R4 - 1, A.HO, B.R4 - 1, B.HO, UP)
    const W = wall(A), V = wall(B)
    for (let k = 0; k + 1 < W.length; k++) quad(conc, A, B, W[k][0], W[k][1], V[k][0], V[k][1], W[k + 1][0], W[k + 1][1], V[k + 1][0], V[k + 1][1], k === 3 ? [out[0], out[1], 1] : k === 1 ? [out[0], out[1], -0.3] : out)
    // the panels' upright joints
    const ja = (A.th * 180) / Math.PI, behind = fold(ja) < 10.5 || Math.abs(ja - 90) < 20.5 // the glass fronts stand there
    if (i % 3 !== 1 && !behind) for (let k = 1; k < 3; k++) {
      const s = 0.09 / A.R4, d = 0.07, e = (g: number): Ring => ({ ...A, th: A.th + g })
      quad(shade, e(-s), e(s), W[k][0] + d, W[k][1], W[k][0] + d, W[k][1], W[k + 1][0] + d, W[k + 1][1], W[k + 1][0] + d, W[k + 1][1], out)
      if (k === 2) for (const t of [-1, 1]) { // its sides, seen from the roof
        const g = e(t * s), n: V3 = [Math.cos(g.th) * t, -Math.sin(g.th) * t, 0]
        quadO(shade, pol(g.th, W[2][0] - 0.02, W[2][1]), pol(g.th, W[2][0] + d, W[2][1]), pol(g.th, W[3][0] + d, W[3][1]), pol(g.th, W[3][0] - 0.02, W[3][1]), n)
      }
      if (k === 2) quad(shade, e(-s), e(s), W[3][0] - 0.02, W[3][1], W[3][0] - 0.02, W[3][1], W[3][0] + d, W[3][1], W[3][0] + d, W[3][1], UP)
    }
  }
  /** The outer wall's section: a set-back base, a crease, the shoulder. */
  function wall(g: Ring): [number, number][] { return [[g.R4 - 0.9, 0], [g.R4 - 0.9, 15.4], [g.R4, 20.6], [g.R4 - 0.5, g.HO - 1.2], [g.R4 - 1, g.HO]] }
  /** The wall's radius at a height; the chord of the ring's span is followed. */
  const wallAt = (d: number, z: number, off: number): V3 => {
    let i = deg.findIndex((v, k) => d >= v && d < (k + 1 === M ? deg[0] + 360 : deg[k + 1])); if (i < 0) i = M - 1
    const A = G[i], B = G[(i + 1) % M], a = deg[i], b = i + 1 === M ? deg[0] + 360 : deg[i + 1], t = (d - a) / (b - a)
    const r = (g: Ring) => { const w = wall(g); for (let k = 0; k + 1 < w.length; k++) if (z <= w[k + 1][1]) return w[k][0] + ((w[k + 1][0] - w[k][0]) * (z - w[k][1])) / (w[k + 1][1] - w[k][1] || 1); return w[4][0] }
    return mix(pol(A.th, r(A) + off, z), pol(B.th, r(B) + off, z), t)
  }
  // the long glass fronts with slanted ends: NW (O8), SE (O5), SW (O6), in two storeys of panes
  const fronts: [number, number, number][] = [[180, 9.7, 28], [360, 9.7, 28], [90, 19.5, 50]]
  for (const [c, half, n] of fronts) {
    const E = (z: number) => half - (z - 17.4) * 0.14
    const brk = deg.map((d) => (d < 45 && c === 360 ? d + 360 : d)).filter((d) => Math.abs(d - c) < half - 0.1)
    const f = (d: number, z: number, off: number) => wallAt(((d % 360) + 360) % 360, z, off)
    const o: V3 = [Math.sin((c * Math.PI) / 180), Math.cos((c * Math.PI) / 180), 0]
    const cuts = [-1, ...brk.map((d) => (d - c) / half), 1].sort((a, b) => a - b)
    for (const [z0, z1] of [[17.4, 20.3], [20.6, 23.6]]) for (let i = 0; i + 1 < cuts.length; i++) {
      const D = (s: number, z: number) => c + s * (Math.abs(s) === 1 ? E(z) : half)
      quadO(win, f(D(cuts[i], z0), z0, 0.14), f(D(cuts[i + 1], z0), z0, 0.14), f(D(cuts[i + 1], z1), z1, 0.14), f(D(cuts[i], z1), z1, 0.14), o)
    }
    for (let i = 1; i < n; i++) {
      const d = c - half + (2 * half * i) / n, w = 0.05
      if (Math.abs(d - c) > E(23.6)) continue
      for (const [z0, z1] of [[17.4, 20.6], [20.6, 23.6]]) quadO(conc, f(d - w, z0, 0.24), f(d + w, z0, 0.24), f(d + w, z1, 0.24), f(d - w, z1, 0.24), o)
    }
    // the gates under them: dark doorways in the base (the canopies are the map's)
    const gh = c === 90 ? 5 : 6
    for (let i = -3; i < 3; i++) quadO(dark, f(c + (i * gh) / 3 + 0.15, 12, 0.08), f(c + ((i + 1) * gh) / 3 - 0.15, 12, 0.08), f(c + ((i + 1) * gh) / 3 - 0.15, 15.3, 0.08), f(c + (i * gh) / 3 + 0.15, 15.3, 0.08), o)
  }

  // ---- the retired and honoured names on the upper deck's front, as far as m25 shows them legibly
  const nameAt = (text: string, md0: number) => {
    const h = 0.6, wide = 0.7, L = strokes(new Part(), text, 0, h, wide, () => [0, 0, 0], UP), r = ringAt(md0).R1
    // seen from the pitch, left to right is the way the angle grows
    let x = 0
    for (const ch of text) {
      const mid = x - L / 2 + 0.25, dd = md0 + ((mid / r) * 180) / Math.PI, gg = ringAt(dd), nn: V3 = [-Math.sin(gg.th), -Math.cos(gg.th), 0]
      // the board is a chord between sections: stand the letter on that chord
      let i = deg.findIndex((v, k) => dd >= v && dd < (k + 1 === M ? 400 : deg[k + 1])); if (i < 0) i = M - 1
      const A = G[i], B = G[(i + 1) % M], pa = pol(A.th, A.R1, 0), pb = pol(B.th, B.R1, 0), l = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]), e: V3 = [(pb[0] - pa[0]) / l, (pb[1] - pa[1]) / l, 0], m: V3 = [-e[1], e[0], 0]
      const s = (dd - deg[i]) / ((i + 1 === M ? deg[0] + 360 : deg[i + 1]) - deg[i]) * l, sg = m[0] * nn[0] + m[1] * nn[1] > 0 ? 1 : -1
      const x0 = x
      x = strokes(dark, ch, x, h, wide, (u, v) => [pa[0] + e[0] * (s + u - x0 - 0.25) + m[0] * sg * 0.07, pa[1] + e[1] * (s + u - x0 - 0.25) + m[1] * sg * 0.07, 19.05 + v], nn)
    }
  }
  for (const [text, d] of NAMES) nameAt(text, d)

  // on the north-west building's roof: the solar field and the plant yards (NAIP, k22, q26)
  for (const y of [-114.6, -116.7, -118.8]) fbox(dark, -21, y - 0.8, 11, y + 0.8, 25.9, 26.5)
  for (const [x0, y0, x1, y1] of [[29, -114.6, 41, -112.4], [44, -112, 54, -108.6]] as const) turned(shade, [x0, y0], [x1, y1], -1.6, 1.6, 25.9, 27.6)
  pressBoxDetail()
  rampsDetail()
  boardsDetail()
  lightsDetail()
  poles()

  /** The press box and suite block on the SW rim: a curved bar on columns (lidar plan; O6, q26, a1). */
  function pressBoxDetail() {
    const Y = [-66, -55, -44, -33, -22, -11, 0, 11, 22, 33, 44, 55, 66]
    const xo = pbOut, xi = pbIn
    // the section, counter-clockwise from the outer foot: outer wall, shoulder, roof, front, a dark open storey, soffit
    const sec = (y: number): [number, number][] => [[xo(y), 33], [xo(y) - 0.4, 53.6], [xo(y) - 1.6, 55], [xi(y), 55], [xi(y), 45], [xi(y) + 3.5, 45], [xi(y) + 3.5, 38], [xi(y) + 6, 33]]
    const at = (y: number, k: number, d: V3 = [0, 0, 0]): V3 => { const s = sec(y)[k]; return P(s[0] + d[0], y + d[1], s[1] + d[2]) }
    const hint: V3[] = [[1, 0, 0], [1, 0, 1], UP, [-1, 0, 0], DOWN, [-1, 0, 0], [-1, 0, -1], DOWN]
    for (let i = 0; i + 1 < Y.length; i++) for (let k = 0; k < 8; k++) quadO(k === 5 ? dark : conc, at(Y[i], k), at(Y[i + 1], k), at(Y[i + 1], (k + 1) % 8), at(Y[i], (k + 1) % 8), hint[k])
    for (const [y, s] of [[-66, -1], [66, 1]] as const) {
      const n: V3 = [0, s, 0], c = sec(y)
      for (const [a, b, d] of [[0, 1, 2], [0, 2, 3], [0, 3, 5], [3, 4, 5], [0, 5, 6], [0, 6, 7]]) triO(conc, at(y, a), at(y, b), at(y, d), n)
      // the ends' windows
      for (const [z0, z1] of [[48.2, 51.6], [41.4, 44.6]]) {
        const a = z1 < 46 ? c[0][0] - 13 : c[0][0] - 17, b = c[0][0] - 3.4
        quadO(win, P(a, y + s * 0.08, z0), P(b, y + s * 0.08, z0), P(b - 0.8, y + s * 0.08, z1), P(a, y + s * 0.08, z1), n)
      }
    }
    // the outer face's two long window bands
    const on = (y: number, z: number, d: number): V3 => P(xo(y) - (0.4 * (z - 33)) / 20.6 + d, y, z)
    for (const [y0, y1, z0, z1] of [[-60, 60, 47.2, 50.6], [-60, 44, 41.2, 44.4]]) {
      const ys = [y0, ...Y.filter((y) => y > y0 && y < y1), y1]
      for (let i = 0; i + 1 < ys.length; i++) quadO(win, on(ys[i], z0, 0.09), on(ys[i + 1], z0, 0.09), on(ys[i + 1], z1, 0.09), on(ys[i], z1, 0.09), [1, 0, 0])
      for (let y = y0 + 3; y < y1 - 1; y += 3) quadO(conc, on(y - 0.08, z0, 0.17), on(y + 0.08, z0, 0.17), on(y + 0.08, z1, 0.17), on(y - 0.08, z1, 0.17), [1, 0, 0])
    }
    // the front: two glazed levels to the pitch with a balcony slab between, posts in the open storey
    const fr = (y: number, z: number, d: number): V3 => P(xi(y) - d, y, z)
    const ys = [-64, ...Y.slice(1, -1), 64]
    for (const [z0, z1] of [[45.9, 49], [50.1, 53]]) {
      for (let i = 0; i + 1 < ys.length; i++) quadO(win, fr(ys[i], z0, 0.09), fr(ys[i + 1], z0, 0.09), fr(ys[i + 1], z1, 0.09), fr(ys[i], z1, 0.09), [-1, 0, 0])
      for (let y = -60; y < 63; y += 4) quadO(conc, fr(y - 0.1, z0, 0.17), fr(y + 0.1, z0, 0.17), fr(y + 0.1, z1, 0.17), fr(y - 0.1, z1, 0.17), [-1, 0, 0])
    }
    for (let i = 0; i + 1 < Y.length; i++) turned(conc, [xi(Y[i]), Y[i]], [xi(Y[i + 1]), Y[i + 1]], -1.4, 0.05, 49.2, 49.8)
    for (let y = -60; y <= 60; y += 10) fbox(conc, xi(y) + 0.6, y - 0.4, xi(y) + 1.4, y + 0.4, 39, 45.2, null)
    // the columns under the outer edge, and the four broad piers in the middle (O6)
    for (const y of [-61, -47, -33, -21, 21, 33, 47, 61]) {
      const x = P(xo(y) - (Math.abs(y) > 60 ? 3.8 : 2.6), y, 0)
      lathe(conc, x[0], x[1], [[0.95, 25.8], [0.95, 33.1]], 8)
    }
    for (const y of [-12, -4, 4, 12]) fbox(conc, xo(y) - 8, y - 1.5, xo(y) - 1.6, y + 1.5, 25.8, 33.1, null)
    // the lighting gantry along the front edge, longer than the block at both ends (lidar 53.5-56.5 m)
    const gy = [-78, ...Y, 78]
    for (let i = 0; i + 1 < gy.length; i++) {
      const a: XY = [xi(gy[i]) - 0.2, gy[i]], b: XY = [xi(gy[i + 1]) - 0.2, gy[i + 1]]
      turned(conc, a, b, -2.6, 0.1, 53.7, 54)
      turned(conc, a, b, -2.6, -2.3, 56.1, 56.4)
      turned(conc, a, b, -2.6, -2.3, 54.9, 55.1)
      for (let k = 0; k < 3; k++) { const c = along2(a, b, k / 3); fbox(conc, c[0] - 2.55, c[1] - 0.12, c[0] - 2.3, c[1] + 0.12, 54, 56.1, null) }
    }
    for (const [y0, y1] of [[-60, -44], [-34, -22], [38, 50], [56, 66]]) turned(win, [xi(y0) - 0.2, y0], [xi(y1) - 0.2, y1], -2.8, -2.62, 54.2, 56)
    // the red board over the front, SUPER BOWL CHAMPIONS in gold (q26, 2 Dec 2026)
    const b0: XY = [xi(-3), -3], b1: XY = [xi(33), 33], L = Math.hypot(b1[0] - b0[0], b1[1] - b0[1]), u: XY = [(b0[0] - b1[0]) / L, (b0[1] - b1[1]) / L]
    turned(red, b0, b1, -3.1, -2.75, 53.6, 56.7)
    const text = 'SUPER BOWL CHAMPIONS', h = 1.7, w = strokes(new Part(), text, 0, h, 0.86, () => [0, 0, 0], UP), n: XY = [u[1], -u[0]], sg = n[0] < 0 ? 1 : -1
    strokes(gold, text, (L - w) / 2, h, 0.86, (x, z) => P(b1[0] + u[0] * x + n[0] * sg * 3.2, b1[1] + u[1] * x + n[1] * sg * 3.2, 54.3 + z), [n[0] * sg, n[1] * sg, 0])
    // the roof: the raised sign panel, its wording not legible in the newest photo and so left blank; plant
    fbox(conc, 109.5, -17, 118, 20.5, 57.6, 58.6)
    for (const y of [-14, 2, 17]) for (const x of [110.3, 117.2]) fbox(conc, x - 0.2, y - 0.2, x + 0.2, y + 0.2, 54.9, 57.7, null)
    for (const [x, y] of [[109, 40], [108, -38], [110, 53]]) fbox(conc, x - 1.6, y - 3, x + 1.6, y + 3, 54.9, 57)
  }

  /** The four spiral ramps: a deck winding up between parapets round an open core (lidar: heights, pitch and sense). */
  function rampsDetail() {
    const S = 16, RO = 16, RI = 6, PITCH = 3.9
    // centre, the angle (from +y toward +x) of the top landing, and the sense in which the deck falls from it
    for (const [cx, cy, a0, sg] of [[104.2, -84.3, 285, -1], [103.2, 86.7, 255, 1], [-102.8, -86.3, 75, 1], [-103.8, 84.6, 105, -1]] as const) {
      const at = (i: number, r: number, dz: number): V3 => { const t = ((a0 + (sg * 360 * i) / S) * Math.PI) / 180; return P(cx + r * Math.sin(t), cy + r * Math.cos(t), 24.7 - (PITCH * i) / S + dz) }
      const c = P(cx, cy, 0)
      let end = 0
      for (let i = 0; i < 3 * S; i++) {
        const m = at(i + 0.5, 1, 0), o: V3 = [m[0] - c[0], m[1] - c[1], 0], inn: V3 = [-o[0], -o[1], 0]
        if (at(i + 1, 1, 0)[2] < 13.6) break
        end = i + 1
        quadO(conc, at(i, RI, 0), at(i, RO, 0), at(i + 1, RO, 0), at(i + 1, RI, 0), UP)
        quadO(shade, at(i, RI, -0.5), at(i, RO, -0.5), at(i + 1, RO, -0.5), at(i + 1, RI, -0.5), DOWN)
        quadO(conc, at(i, RO, -0.5), at(i + 1, RO, -0.5), at(i + 1, RO, 1.1), at(i, RO, 1.1), o)
        quadO(conc, at(i, RI, -0.5), at(i + 1, RI, -0.5), at(i + 1, RI, 1.1), at(i, RI, 1.1), inn)
        quadO(conc, at(i, RO, 1.1), at(i + 1, RO, 1.1), at(i + 1, RO - 0.35, 1.1), at(i, RO - 0.35, 1.1), UP)
        quadO(conc, at(i, RO - 0.35, 0), at(i + 1, RO - 0.35, 0), at(i + 1, RO - 0.35, 1.1), at(i, RO - 0.35, 1.1), inn)
        quadO(conc, at(i, RI, 0), at(i + 1, RI, 0), at(i + 1, RI, 1.1), at(i, RI, 1.1), o)
      }
      // the deck's end at the top, and a dark drum inside so the open storeys have a back
      quadO(conc, at(0, RI, -0.5), at(0, RO, -0.5), at(0, RO, 1.1), at(0, RI, 1.1), [at(0, 9, 0)[0] - at(1, 9, 0)[0], at(0, 9, 0)[1] - at(1, 9, 0)[1], 0])
      const p0 = at(0, 9, 0), p1 = at(1, 9, 0), down: V3 = [p1[0] - p0[0], p1[1] - p0[1], 0]
      quadO(conc, at(0.06, RI, 0), at(0.06, RO - 0.35, 0), at(0.06, RO - 0.35, 1.1), at(0.06, RI, 1.1), down)
      quadO(conc, at(0, RI, 1.1), at(0, RO - 0.35, 1.1), at(0.06, RO - 0.35, 1.1), at(0.06, RI, 1.1), UP)
      const q0 = at(end - 1, 9, 0), q1 = at(end, 9, 0), on: V3 = [q1[0] - q0[0], q1[1] - q0[1], 0]
      quadO(conc, at(end, RI, -0.5), at(end, RO, -0.5), at(end, RO, 0), at(end, RI, 0), on)
      quadO(conc, at(end, RO - 0.35, 0), at(end, RO, 0), at(end, RO, 1.1), at(end, RO - 0.35, 1.1), on)
      lathe(shade, c[0], c[1], [[RI + 3.4, 0], [RI + 3.4, 20.2]], S)
      lathe(shade, c[0], c[1], [[RI + 3.4, 20.2], [RI + 3.3, 20.2]], S)
      lathe(shade, c[0], c[1], [[RI + 3.3, 20.2], [RI + 3.3, 0]], S)
      lathe(conc, c[0], c[1], [[RO - 0.2, 0], [RO - 0.2, 13.6]], S)
      lathe(conc, c[0], c[1], [[RO - 0.2, 13.6], [RI + 3.35, 13.6]], S)
    }
  }

  /** The video boards: two ovals and the two rectangular boards; screens blank. */
  function boardsDetail() {
    const oval = (cx: number, y0: number, y1: number, face: 1 | -1, a: number, b: number, zc: number) => {
      const K = 40, at = (t: number, y: number, s = 1, d = 0): V3 => P(cx + (a * s - d) * Math.cos(t), y, zc + (b * s - d) * Math.sin(t))
      const yf = face > 0 ? y1 : y0, yb = face > 0 ? y0 : y1, F: V3 = [0, face, 0], R: V3 = [0, -face, 0]
      for (let i = 0; i < K; i++) {
        const t = (2 * Math.PI * i) / K, u = (2 * Math.PI * (i + 1)) / K, m = (t + u) / 2, o: V3 = [Math.cos(m) / a, 0, Math.sin(m) / b]
        quadO(conc, at(t, y0), at(u, y0), at(u, y1), at(t, y1), o)
        triO(conc, P(cx, yb, zc), at(t, yb), at(u, yb), R)
        triO(dark, P(cx, yf, zc), at(t, yf), at(u, yf), F)
        quadO(win, at(t, yf, 1, 0.9), at(u, yf, 1, 0.9), at(u, yf + face * 0.08, 1, 0.9), at(t, yf + face * 0.08, 1, 0.9), o)
        triO(win, P(cx, yf + face * 0.08, zc), at(t, yf + face * 0.08, 1, 0.9), at(u, yf + face * 0.08, 1, 0.9), F)
        // the red line round the back (O8, q26)
        if (face > 0) quadO(red, at(t, yb - face * 0.08, 1, 0.1), at(u, yb - face * 0.08, 1, 0.1), at(u, yb - face * 0.08, 1, 0.38), at(t, yb - face * 0.08, 1, 0.38), R)
      }
    }
    // north-west: screen to the pitch, ARROWHEAD to the car park, on six raked struts
    oval(0.2, -97.6, -94.1, 1, 23.4, 6.7, 33.8)
    // seen from outside, looking south-east, left to right runs toward +x
    const s = 32 / 3937, map: Map2 = (x, y) => P(-16.2 + x * s, -97.72, 38.9 - y * s)
    MARK.forEach((ch) => fill(red, ch, map, [0, -1, 0]))
    fill(gold, [[[387, 244], [211, 406], [387, 406]]], map, [0, -1, 0])
    for (const x of [-20, -12, -4, 4, 12, 20]) {
      bar(conc, [x, -97.4, 33.4], [x, -104.6, 28.6], 1, 1.4)
      fbox(conc, x - 0.5, -105.3, x + 0.5, -104.1, 20.9, 29.2)
    }
    // south-east: the oval with the speaker tower on top, on four posts
    oval(0, 102, 105.6, -1, 16, 5.6, 39.5)
    fbox(dark, -4.6, 97, 4.6, 106.4, 45, 53.2, dark, 0.3)
    for (const x of [-12, -4.2, 4.2, 12]) fbox(conc, x - 0.5, 105.2, x + 0.5, 106.2, 20.9, 40 - Math.abs(x) * 0.1)
    // the two boards beside the north-west oval: faces blank on both sides
    for (const [a, b] of SIDE) {
      turned(conc, a, b, -2.1, 2.1, 33.5, 39.7)
      turned(dark, along2(a, b, 0.05), along2(a, b, 0.95), -2.18, 2.18, 34.2, 39)
      for (const f of [0.1, 0.5, 0.9]) { const c = along2(a, b, f); fbox(conc, c[0] - 0.45, c[1] - 0.45, c[0] + 0.45, c[1] + 0.45, 20.9, 33.6, null) }
    }
  }

  /** The light banks: a pale open frame with rows of lamps to the pitch, a dark catwalk behind, six raked legs. */
  function lightsDetail() {
    for (const b of BANKS) {
      const K = 12
      for (let i = 0; i < K; i++) {
        const p = bankAt(b, i / K), q = bankAt(b, (i + 1) / K), a: XY = [p[0], p[1]], c: XY = [q[0], q[1]], side = b[0][1] > 0 ? 1 : -1 // toward the pitch
        const T = (part: Part, d0: number, d1: number, z0: number, z1: number) => turned(part, a, c, Math.min(d0 * side, d1 * side), Math.max(d0 * side, d1 * side), p[2] + z0, p[2] + z1, q[2] + z0, q[2] + z1)
        T(conc, -0.2, 0.2, -0.35, 0)
        T(conc, -0.2, 0.2, -2.7, -2.35)
        T(dark, -0.05, 0.05, -2.36, -0.34)
        T(shade, -2.2, -0.2, -2.7, -2.5)
        const m = bankAt(b, (i + 0.5) / K), M2: XY = [m[0], m[1]], N2 = along2(M2, c, 0.12)
        turned(conc, M2, N2, -0.2, 0.2, m[2] - 2.4, m[2] - 0.3)
        // lamps: three rows of two to a bay
        for (const z of [-0.5, -1.15, -1.8]) for (const f of [0.08, 0.58]) {
          const u = along2(a, c, f), v = along2(a, c, f + 0.34), h = p[2] + (q[2] - p[2]) * f, l = Math.hypot(c[0] - a[0], c[1] - a[1]), n: XY = [((c[1] - a[1]) / l) * side * 0.14, (-(c[0] - a[0]) / l) * side * 0.14]
          for (const g of [1, -1]) quadO(g > 0 ? lamp : conc, P(u[0] + n[0] * g, u[1] + n[1] * g, h + z - 0.42), P(v[0] + n[0] * g, v[1] + n[1] * g, h + z - 0.42), P(v[0] + n[0] * g, v[1] + n[1] * g, h + z), P(u[0] + n[0] * g, u[1] + n[1] * g, h + z), [n[0] * g, n[1] * g, 0])
        }
      }
      legs(conc, b, 6, 0.9)
    }
  }

  /** The masts on the four peaks of the rim (q26, O8). */
  function poles() {
    for (const d of [45, 135, 225, 315]) { const g = ringAt(d), r = g.R3 + 0.4, x = r * Math.sin(g.th), y = r * Math.cos(g.th); fbox(conc, x - 0.15, y - 0.15, x + 0.15, y + 0.15, g.H3 + 1, g.H3 + 4) }
  }

  return [
    { part: conc, material: finish('ah-concrete', 0xdcd6cc) },
    { part: red, material: finish('ah-seats', 0xbd2f3c) },
    { part: gold, material: finish('ah-club-seats', 0xd8b44e) },
    { part: dark, material: finish('ah-charcoal', 0x4f535a) },
    { part: shade, material: finish('ah-shade', 0x7d7a76) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: FLOODLIGHT },
  ]
}
/** Names on the upper deck's front (m25, 22 May 2025), read left to right along the NE side; angle of each name's middle. */
const NAMES: [string, number][] = [['69 S. HEADRICK', 208.5], ['58 J. RUDNAY', 212.4], ['32 C. McCLINTON', 216.4], ['20 D. CHERRY', 220.5], ['73 D. HILL', 223.9], ['67 A. STILL', 227.0], ['34 L. BURRUSS', 230.7], ['35 C. OKOYE', 234.7], ['58 D. THOMAS', 238.7], ['76 J. ALT', 242.3], ['59 G. SPANI', 245.7], ['37 J. DELANEY', 294.8], ['JACK STEADMAN', 299.6], ['90 N. SMITH', 304.0], ['29 A. LEWIS', 307.5], ['61 C. CULP', 310.8], ['8 N. LOWERY', 314.1], ['MARTY SCHOTTENHEIMER', 319.2], ['31 K. ROSS', 324.0], ['68 W. SHIELDS', 327.4], ['26 G. BARBARO', 331.3], ['31 P. HOLMES', 335.0], ['24 G. GREEN', 338.5], ['49 T. RICHARDSON', 342.4], ['88 C. CARSON', 346.6]]

async function writeDetail() {
  const parts = buildDetail(), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
  for (const { part, material } of parts) console.log(material.name.padEnd(16), part.triangles)
  const glb = writeGlb('GEHA Field at Arrowhead Stadium', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', ...EXTRAS })
  if (tris > 40000 || glb.length > 1_531_904) throw new Error(`Budget exceeded: ${tris} triangles, ${glb.length} bytes`)
  const out = (process.argv[2] ?? new URL('../models/kc-arrowhead-stadium.glb', import.meta.url).pathname).replace(/\.glb$/, '.detail.glb')
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}


if (import.meta.main) {
  await writeModel('kc-arrowhead-stadium', build())
  await writeDetail()
}
