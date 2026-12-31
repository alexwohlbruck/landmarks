/**
 * The U.S. Armed Forces Recruiting Station, Times Square, Manhattan: the
 * glass and stainless steel kiosk on the traffic island between Broadway and
 * Seventh Avenue at West 43rd Street (Architecture Research Office, 1999).
 * Procedural, CC0-1.0.
 *   bun generators/nyc-times-square-recruiting-station.ts   (low and detail GLB)
 *
 * What it is: a small steel box whose two long sides are each one American
 * flag in lit bars behind glass. The south end is a screen of steel louvres
 * with the station's name and the four service seals; at the north end a
 * video screen hangs out over the glazed door.
 *
 * Lettering: STYLE.md letters only famous signs. The station's own name is the
 * exception the user asked for in the sign sweep of December 2026: U.S. ARMED
 * FORCES / RECRUITING STATION in brushed steel Helvetica, and ARMY, NAVY, AIR
 * FORCE, MARINES between stars under the seals (detail model). Each letter
 * stands where it does in s1, squared up. The seals are discs in their real
 * colours with a bold emblem; the lettering round them, the plaque's text and
 * the poster by the door are left out, and the video screen is a blank lit
 * panel, since its picture changes.
 *
 * Map frame: x east, y north, z up, metres, built turned to bearing 22.7 (the
 * long sides of OSM way/258646144, which it replaces). Origin: that outline's
 * centroid. y = 0 is the island's sidewalk.
 *
 * Shape corrected (old values in brackets), from USGS 3DEP lidar
 * (NY_NewYorkCity, flown 2014, 0.5 m grid) and New York City's own building
 * footprint (data.cityofnewyork.us, BIN 1090889), which agree:
 * - the kiosk stands 2.3 m further south than OSM draws it: y -8.3..3.6
 *   (-5.9..5.9; lidar -8.2..3.6, city -8.9..4.2);
 * - it is not a rectangle: it widens to the south, each flag along its own
 *   street. The west side turns 6 degrees to Seventh Avenue, the east side
 *   barely (lidar 6.6 and 1.7, city 7.6 and 2.3); 5.3 m wide at the south end
 *   and 4.1 at the north (4.6 throughout). The south width is from the
 *   screen's shape in s2 (0.93 to 0.95 of its height);
 * - the parapet 5.55 m (5.45), the roof 0.5 m lower, and a louvred plant box to
 *   7.15 m over the south half.
 * From s3, the east side square on, squared up: the box is 1.86 times as long
 * as it is high, 10.4 m, and the video screen juts out past it, which makes up
 * the lidar's 11.8 m. The flag is 9.7 x 4.0 m (10.8 x 4.15), its field 0.40 of
 * the length and seven stripes deep; thirteen bars with dark gaps of a quarter
 * of their pitch, four panes; fifty stars in nine rows of six and five that
 * stand in front of the bars, 0.63 m apart, the rows 0.21 m.
 * The field is at the reader's upper left on both sides: at the south end on
 * the east (s2, s3, s4), at the north end on the west (s5, w2, w3).
 * From s1 squared up: letters 0.38, 0.30 and 0.165 m tall, seals 0.95 m
 * across, 3.53 m up; four louvred panels, a seam 2.65 m up. The screen ends
 * level with the parapet (it stood 0.35 m over it).
 * Estimated: the west flag's place along its wall (as on the east, mirrored),
 * the door wall's divisions (n3, a wide view from close by), the video
 * screen's depth (1.5 m: the lidar's length less the box).
 *
 * Night (r2, r3, s5, n3, n6): the flags glow red, white and blue, the video
 * screen is lit, the south screen, its letters and seals are floodlit, the
 * rest is dark, the door's glass too (n3, n6).
 * Materials: the frame is bare brushed stainless steel that mirrors the
 * lights beside it in s2, s4 and n3, so it is metal; so are the letters, which
 * turn pink and green with the billboards (s1, s4). The louvres are the same
 * steel but read matte, as shade and slat. The glass before the flags
 * mirrors the square by day (s2; the architects: "by turns transparent and
 * reflective"), so it is one sheet of `glass` with the bars in front.
 * The low model draws the letters in the flag's white, to read from afar.
 *
 * Photos (Wikimedia Commons; all EVIDENCE):
 * - s1 "Times Square (2111649780).jpg", Phil Whitehouse, CC BY 2.0: the south
 *   screen; the letters' and seals' trace.
 *   https://commons.wikimedia.org/wiki/File:Times_Square_(2111649780).jpg
 * - s2 "A Day In New York 17th May2021 (51187021082).jpg", The All-Nite
 *   Images, CC BY-SA 2.0: the south screen whole, the flag's glass by day.
 *   https://commons.wikimedia.org/wiki/File:A_Day_In_New_York_17th_May2021_(51187021082).jpg
 * - s3 "General Daniel Hokanson, chief, National Guard Bureau, participates in
 *   activities commemorating [...].jpg", jim.greenhill, CC BY 2.0, September
 *   2023: the east flag square on.
 *   https://commons.wikimedia.org/wiki/File:General_Daniel_Hokanson,_chief,_National_Guard_Bureau,_participates_in_activities_commemorating_the_22nd_anniversary_of_the_Sept._11th_attacks_in_September_11,_2023_-_47.jpg
 * - s4 "Anti-ICE Times Square protest 2025-02-09 17.jpg", SWinxy, CC BY 4.0:
 *   the south-east corner today.
 *   https://commons.wikimedia.org/wiki/File:Anti-ICE_Times_Square_protest_2025-02-09_17.jpg
 * - s5 "Blizzard of 2015- Bus Snow Prep (15756541733).jpg", Metropolitan
 *   Transportation Authority, CC BY 2.0: the west flag at night.
 *   https://commons.wikimedia.org/wiki/File:Blizzard_of_2015-_Bus_Snow_Prep_(15756541733).jpg
 * - s6 "2024-06-17 10 13 52 View north from near the intersection of Broadway
 *   and 43rd Street [...].jpg", Famartin, CC BY-SA 4.0: the east side by day.
 *   https://commons.wikimedia.org/wiki/File:2024-06-17_10_13_52_View_north_from_near_the_intersection_of_Broadway_and_43rd_Street_in_Times_Square,_Manhattan,_New_York_City,_New_York.jpg
 * - r1 "Recruiting station on Times Square.jpg", Ypsilon from Finland, CC0.
 *   https://commons.wikimedia.org/wiki/File:Recruiting_station_on_Times_Square.jpg
 * - r2, r3 "US Armed Forces Recruiting Station Times Square (41284420372).jpg"
 *   and "(41326363841).jpg", Nan Palmero, CC BY 2.0: at night.
 *   https://commons.wikimedia.org/wiki/File:US_Armed_Forces_Recruiting_Station_Times_Square_(41284420372).jpg
 *   https://commons.wikimedia.org/wiki/File:US_Armed_Forces_Recruiting_Station_Times_Square_(41326363841).jpg
 * - n3 "Usforces.jpg", Andrevruas, CC BY-SA 3.0: the north end at night, 2013.
 *   https://commons.wikimedia.org/wiki/File:Usforces.jpg
 * - n4 "New York City am 20.4.2014 8.jpg", Christian Alexander Tietgen,
 *   CC BY 4.0: the south screen, the plaque.
 *   https://commons.wikimedia.org/wiki/File:New_York_City_am_20.4.2014_8.jpg
 * - n6 "New York City (52766724129).jpg", Chad Davis, CC BY 2.0: the north end
 *   at night, the video screen's side.
 *   https://commons.wikimedia.org/wiki/File:New_York_City_(52766724129).jpg
 * - w2 "Neon American Flag (6279257769).jpg", Erik Drost, CC BY 2.0: the west
 *   side square on, 2011.
 * - w3 "Times Sq Apr 2017 30.jpg", Epicgenius, CC BY-SA 4.0: the west side.
 * Published: the design, "a glass and stainless steel box set on a traffic
 * median", https://www.aro.net/u-s-armed-forces-recruiting-station/
 *
 * Doubts: no open photo shows the north end after 2013. The two outlines the
 * taper rests on differ by half a metre at each corner. Masts and cameras on
 * the roof are left out.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'
import { Pen, strokes } from './lettering'
import { box, face, on, wall, type Wall } from './nyc-two-times-square-signs'
import type { Pt } from './outline-letters'

// The box's corners, counter-clockwise from the south-west.
const SW: Pt = [-2.6, -8.3], SE: Pt = [2.7, -8.3], NE: Pt = [2.6, 2.1], NW: Pt = [-1.5, 2.1]
const TOP = 5.55, FZ = 5.19, P = 0.317, BAR = 0.228, FLAG = 9.7, FIELD = 0.4 * FLAG
const SCREEN = 0.25 // the louvre screen's depth

/** Helvetica capitals by their centre-lines, 1 tall and `w` wide over all; `h` is half the stroke. */
let coarse = false // half the segments a curve, in the low model and the smallest letters
const seg = (n: number) => (coarse ? Math.ceil(n / 2) : n)
const CAPS: Record<string, (p: Pen, w: number, h: number) => void> = {
  U: (p, w, h) => p.moveTo([h, 1]).lineTo([h, 0.36]).cubicTo([h, h * 0.6], [w - h, h * 0.6], [w - h, 0.36], seg(6)).lineTo([w - h, 1]),
  S: (p, w, h) => p.moveTo([w - h - 0.02, 0.7]).cubicTo([w - h, 1], [h, 1], [h + 0.02, 0.72], seg(5)).cubicTo([h, 0.46], [w - h, 0.58], [w - h, 0.28], seg(5)).cubicTo([w - h, 0], [h, -0.02], [h, 0.32], seg(5)),
  A: (p, w, h) => { p.moveTo([h, 0]).lineTo([w / 2, 1 - h * 0.3]).lineTo([w - h, 0]); p.moveTo([w * 0.24, 0.33]).lineTo([w * 0.76, 0.33]) },
  R: (p, w, h) => { p.moveTo([h, 0]).lineTo([h, 1 - h]).lineTo([w * 0.6, 1 - h]).cubicTo([w - h * 0.6, 1 - h], [w - h * 0.6, 0.48], [w * 0.6, 0.48], seg(4)).lineTo([h, 0.48]); p.moveTo([w * 0.55, 0.47]).cubicTo([w - h * 1.3, 0.47], [w - h * 1.3, 0.3], [w - h, 0], seg(3)) },
  M: (p, w, h) => p.moveTo([h, 0]).lineTo([h, 1 - h * 0.5]).lineTo([w / 2, h * 0.9]).lineTo([w - h, 1 - h * 0.5]).lineTo([w - h, 0]),
  E: (p, w, h) => { p.moveTo([w, 1 - h]).lineTo([h, 1 - h]).lineTo([h, h]).lineTo([w, h]); p.moveTo([h, 0.52]).lineTo([w * 0.94, 0.52]) },
  D: (p, w, h) => p.moveTo([h, h]).lineTo([h, 1 - h]).lineTo([w * 0.45, 1 - h]).cubicTo([w - h * 0.7, 1 - h], [w - h * 0.7, h], [w * 0.45, h], seg(6)).lineTo([h, h]),
  F: (p, w, h) => { p.moveTo([w, 1 - h]).lineTo([h, 1 - h]).lineTo([h, 0]); p.moveTo([h, 0.5]).lineTo([w * 0.92, 0.5]) },
  O: (p, w, h) => p.moveTo([w - h, 0.5]).cubicTo([w - h, 1.1 - h], [h, 1.1 - h], [h, 0.5], seg(6)).cubicTo([h, h - 0.1], [w - h, h - 0.1], [w - h, 0.5], seg(6)),
  C: (p, w, h) => p.moveTo([w - h, 0.68]).cubicTo([w * 0.86, 1.03], [h, 1.08], [h, 0.5], seg(6)).cubicTo([h, -0.08], [w * 0.86, -0.03], [w - h, 0.34], seg(6)),
  G: (p, w, h) => p.moveTo([w - h, 0.7]).cubicTo([w * 0.84, 1.03], [h, 1.08], [h, 0.5], seg(6)).cubicTo([h, -0.08], [w - h, -0.04], [w - h, 0.44], seg(6)).lineTo([w * 0.55, 0.44]),
  I: (p, w) => p.moveTo([w / 2, 0]).lineTo([w / 2, 1]),
  T: (p, w, h) => { p.moveTo([0, 1 - h]).lineTo([w, 1 - h]); p.moveTo([w / 2, 1 - h]).lineTo([w / 2, 0]) },
  N: (p, w, h) => p.moveTo([h, 0]).lineTo([h, 1 - h * 0.4]).lineTo([w - h, h * 0.4]).lineTo([w - h, 1]),
  V: (p, w, h) => p.moveTo([h, 1]).lineTo([w / 2, h * 0.3]).lineTo([w - h, 1]),
  Y: (p, w, h) => { p.moveTo([h, 1]).lineTo([w / 2, 0.42]).lineTo([w - h, 1]); p.moveTo([w / 2, 0.45]).lineTo([w / 2, 0]) },
  '.': (p, w) => p.moveTo([w / 2, 0]).lineTo([w / 2, 0.17]),
}
/** Each line: letters, their left and right edges in s1 (300 to the metre, the screen's edge at 30), base and height in metres. */
type Line = { text: string; x: number[]; z: number; cap: number }
const NAME: Line[] = [
  { text: 'U.S.ARMEDFORCES', z: 4.63, cap: 0.38, x: [83, 163, 180, 200, 210, 298, 302, 322, 357, 470, 487, 580, 598, 706, 730, 810, 830, 926, 965, 1035, 1048, 1160, 1172, 1262, 1270, 1370, 1382, 1455, 1463, 1550] },
  { text: 'RECRUITINGSTATION', z: 4.17, cap: 0.3, x: [155, 227, 243, 305, 312, 393, 410, 482, 500, 573, 596, 612, 625, 690, 712, 728, 748, 823, 838, 922, 963, 1035, 1045, 1110, 1112, 1195, 1190, 1255, 1270, 1286, 1307, 1392, 1403, 1475] },
]
const ARMS: Line = { text: 'ARMYNAVYAIRFORCEMARINES', z: 2.76, cap: 0.165, x: [162, 205, 217, 250, 261, 303, 318, 360, 428, 465, 487, 528, 538, 580, 595, 635, 735, 780, 788, 797, 805, 840, 882, 910, 919, 962, 972, 1005, 1015, 1056, 1080, 1113, 1192, 1238, 1246, 1290, 1302, 1336, 1344, 1353, 1363, 1398, 1406, 1436, 1443, 1478] }

/** A flat five-pointed star, point up, in four triangles. */
function star(p: Part, w: Wall, s: number, z: number, d: number, R: number) {
  const n: V3 = [w.u[1], -w.u[0], 0], q = (k: number, r: number) => { const a = Math.PI / 2 + (k * Math.PI) / 5; return on(w, s + r * Math.cos(a), z + r * Math.sin(a), d) }, r = R * 0.382
  face(p, [q(2, R), q(8, R), q(5, r)], n)
  for (const k of [0, 4, 6]) face(p, [q(k, R), q(k - 1, r), q(k + 1, r)], n)
}
const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1])

function build(det: boolean) {
  const red = new Part(), white = new Part(), blue = new Part(), steel = new Part(), louvre = new Part(), shade = new Part(), glass = new Part(), gold = new Part(), navy = new Part(), pale = new Part(), crimson = new Part()
  const flat = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, d: number) => face(p, [on(w, s0, z0, d), on(w, s1, z0, d), on(w, s1, z1, d), on(w, s0, z1, d)], [w.u[1], -w.u[0], 0])
  const up: V3 = [0, 0, 1], v = (q: Pt, z: number): V3 => [q[0], q[1], z]

  // ---------------------------------------------------------- the two flag walls
  for (const east of [true, false]) {
    const [a, b] = east ? [SE, NE] : [NW, SW], w = wall(a, b), L = dist(a, b)
    const f0 = east ? 0.54 : L - 0.54 - FLAG, f1 = f0 + FLAG, bottom = FZ - 12 * P - BAR
    box(steel, w, 0, L, 0, bottom - 0.08, 0, 0.06, 'bu')
    box(steel, w, 0, L, FZ + 0.08, TOP, -0.3, 0.1, 'bu')
    face(steel, [on(w, 0, FZ + 0.08, 0), on(w, L, FZ + 0.08, 0), on(w, L, FZ + 0.08, 0.1), on(w, 0, FZ + 0.08, 0.1)], [0, 0, -1])
    box(steel, w, 0, f0 - 0.05, bottom - 0.08, FZ + 0.08, 0, 0.06, 'btu')
    box(steel, w, f1 + 0.05, L, bottom - 0.08, FZ + 0.08, 0, 0.06, 'btu')
    flat(glass, w, f0 - 0.05, f1 + 0.05, bottom - 0.08, FZ + 0.08, 0)
    for (let k = 1; k < 4; k++) box(steel, w, f0 + (k * FLAG) / 4 - 0.04, f0 + (k * FLAG) / 4 + 0.04, bottom - 0.08, FZ + 0.08, 0, 0.08, 'btu')
    for (let i = 0; i < 13; i++) {
      const z1 = FZ - i * P, z0 = z1 - BAR, bar = i % 2 ? white : red
      if (i < 7) { flat(blue, w, f0, f0 + FIELD, z0, z1, 0.03); flat(bar, w, f0 + FIELD, f1, z0, z1, 0.03) } else flat(bar, w, f0, f1, z0, z1, 0.03)
    }
    for (let r = 0; r < 9; r++) for (let j = 0; j < 6 - (r % 2); j++) star(white, w, f0 + 0.356 + (r % 2) * 0.3135 + j * 0.627, FZ - 0.196 - r * 0.208, 0.05, det ? 0.12 : 0.13)
  }

  // ---------------------------------------------------------- the roof behind its parapet, and the plant box
  const inset = 0.3, RZ = TOP - 0.5
  const i0: Pt[] = [[SW[0] + inset, SW[1]], [SE[0] - inset, SE[1]], [NE[0] - inset, NE[1]], [NW[0] + inset, NW[1]]]
  face(louvre, i0.map((q) => v(q, RZ)), up)
  face(steel, [v(i0[1], RZ), v(i0[2], RZ), v(i0[2], TOP), v(i0[1], TOP)], [-1, 0, 0])
  face(steel, [v(i0[3], RZ), v(i0[0], RZ), v(i0[0], TOP), v(i0[3], TOP)], [1, 0, 0])
  const plant = wall([-0.8, -6.2], [1.2, -6.2])
  box(louvre, plant, 0, 2, RZ, 7.15, -3.3, 0, 'u')

  // ---------------------------------------------------------- the south screen
  const S = wall([SW[0], SW[1] - SCREEN], [SE[0], SE[1] - SCREEN]), LS = dist(SW, SE), ST = TOP + 0.05
  box(steel, S, 0, LS, 0, ST, -SCREEN - 0.06, 0, 'bfu')
  face(steel, [on(S, 0, TOP - 0.5, -SCREEN - 0.06), on(S, LS, TOP - 0.5, -SCREEN - 0.06), on(S, LS, ST, -SCREEN - 0.06), on(S, 0, ST, -SCREEN - 0.06)], [0, 1, 0])
  if (det) {
    flat(shade, S, 0, LS, 0, ST, 0)
    const n = 26, p = (ST - 0.1) / n
    for (let i = 0; i < n; i++) flat(louvre, S, 0.03, LS - 0.03, 0.08 + i * p, 0.08 + (i + 0.62) * p, 0.02)
  } else flat(louvre, S, 0, LS, 0, ST, 0)
  // seams between the four panels and across them, where s1 has them
  const px = (x: number) => ((x - 30) / 1560) * LS
  for (const x of [482, 824, 1160]) box(det ? steel : shade, S, px(x) - 0.025, px(x) + 0.025, 0, ST, 0, 0.05, 'btu')
  if (det) box(steel, S, 0, LS, 2.63, 2.67, 0, 0.04, 'blr')
  for (const line of det ? [...NAME, ARMS] : NAME) [...line.text].forEach((ch, i) => {
    const [x0, x1] = [px(line.x[2 * i]), px(line.x[2 * i + 1])], pen = new Pen(), sw = det ? 0.175 : 0.2
    coarse = !det || line === ARMS
    CAPS[ch](pen, (x1 - x0) / line.cap, sw / 2)
    strokes(det ? steel : white, pen.paths, { lines: [sw / 2, 1 - sw / 2], width: sw, depth: line === ARMS ? 0.04 : 0.07, flat: !det || line === ARMS, place: (a, b, d) => on(S, x0 + a * line.cap, line.z + b * line.cap, 0.06 + d) })
  })
  if (det) for (const x of [393, 683, 1152, 1501]) star(steel, S, px(x), ARMS.z + 0.08, 0.1, 0.05)

  // ---------------------------------------------------------- the four seals
  const SZ = 3.53, sides = det ? 24 : 12
  const disc = (p: Part, x: number, r: number, d: number) => face(p, Array.from({ length: sides }, (_, k) => { const a = (k / sides) * 2 * Math.PI; return on(S, x + r * Math.cos(a), SZ + r * Math.sin(a), d) }), [0, -1, 0])
  const poly = (p: Part, x: number, d: number, pts: Pt[]) => face(p, pts.map(([a, b]) => on(S, x + a * 0.475, SZ + b * 0.475, d)), [0, -1, 0])
  const [sBlue, sWhite, sRed] = det ? [navy, pale, crimson] : [blue, white, red]
  const wings = (p: Part, x: number, y: number, k: number, d: number) => { for (const m of [1, -1]) poly(p, x, d, [[0, y], [m * 0.2 * k, y + 0.1 * k], [m * 0.42 * k, y + 0.2 * k], [m * 0.3 * k, y - 0.06 * k], [0, y - 0.2 * k]]) }
  for (const [i, [ring, field]] of ([[gold, sWhite], [sBlue, sWhite], [sWhite, sBlue], [sBlue, sRed]] as [Part, Part][]).entries()) {
    const x = px([306, 655, 1001, 1338][i])
    // rim: the edge of the disc, back to the louvres
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * 2 * Math.PI, b = ((k + 1) / sides) * 2 * Math.PI, q = (t: number, d: number) => on(S, x + 0.475 * Math.cos(t), SZ + 0.475 * Math.sin(t), d)
      face(gold, [q(a, 0), q(b, 0), q(b, 0.1), q(a, 0.1)], [Math.cos(a + 0.1), 0, Math.sin(a + 0.1)])
    }
    disc(gold, x, 0.475, 0.1)
    if (ring !== gold) disc(ring, x, 0.44, 0.11)
    disc(field, x, 0.32, 0.12)
    if (!det) continue
    if (i === 0) { // the Army's: a cuirass between flags, a cannon and a mortar at its foot
      poly(navy, x, 0.13, [[-0.5, 0.3], [-0.22, 0.12], [-0.3, -0.1], [-0.52, 0.02]]); poly(navy, x, 0.13, [[0.5, 0.3], [0.22, 0.12], [0.3, -0.1], [0.52, 0.02]])
      poly(gold, x, 0.14, [[-0.18, 0.08], [0.18, 0.08], [0.13, -0.38], [-0.13, -0.38]]); poly(gold, x, 0.14, [[-0.5, -0.22], [-0.1, 0.02], [-0.1, -0.12], [-0.44, -0.32]]); poly(gold, x, 0.14, [[0.5, -0.22], [0.1, 0.02], [0.1, -0.12], [0.44, -0.32]])
      poly(crimson, x, 0.14, [[-0.08, 0.3], [0.08, 0.3], [0.05, 0.46], [-0.05, 0.46]])
    } else if (i === 1) { // the Navy's: an eagle on an anchor before a ship
      poly(navy, x, 0.13, [[-0.08, 0.5], [0.08, 0.5], [0.12, 0.1], [-0.12, 0.1]]); wings(gold, x, -0.08, 1.25, 0.14); poly(gold, x, 0.14, [[-0.1, -0.05], [0.1, -0.05], [0.06, -0.45], [-0.06, -0.45]])
    } else if (i === 2) { // the Air Force's: a shield under an eagle
      poly(pale, x, 0.13, [[-0.24, 0.02], [0.24, 0.02], [0.22, -0.3], [0, -0.52], [-0.22, -0.3]]); wings(gold, x, 0.3, 0.85, 0.14); poly(gold, x, 0.14, [[-0.1, -0.12], [0, -0.02], [0.1, -0.12], [0, -0.34]])
    } else { // the Marines': eagle, globe and anchor
      poly(gold, x, 0.13, [[-0.44, -0.2], [0.28, 0.3], [0.36, 0.2], [-0.34, -0.34]])
      poly(pale, x, 0.14, Array.from({ length: 12 }, (_, k): Pt => [0.02 + 0.24 * Math.cos((k * Math.PI) / 6), -0.12 + 0.24 * Math.sin((k * Math.PI) / 6)])); wings(gold, x, 0.3, 0.9, 0.14)
    }
  }
  if (det) { box(gold, S, 0.42, 1.2, 0.9, 1.57, 0, 0.06, 'b'); flat(shade, S, 0.46, 1.16, 0.94, 1.53, 0.065) } // the Medal of Honor plaque

  // ---------------------------------------------------------- the north end: the door, and the video screen over it
  const N = wall(NE, NW), LN = dist(NE, NW), B0 = 2.45, DEEP = 1.5
  flat(steel, N, 0, LN, 0, B0, 0)
  if (det) {
    flat(glass, N, 0.45, 2.55, 1.65, 2.3, 0.02)
    flat(pale, N, 0.45, 2.55, 0.12, 1.65, 0.02) // the poster's board behind the pane
    flat(glass, N, 2.85, 3.45, 0.3, 2.1, 0.02)
    for (const [a, b, c, d] of [[0.37, 0.45, 0.12, 2.38], [2.55, 2.66, 0.05, 2.38], [3.62, 3.7, 0.05, 2.38], [0.45, 2.55, 2.3, 2.38], [0.45, 2.55, 0.05, 0.12], [0.45, 2.55, 1.62, 1.68], [2.66, 3.62, 2.28, 2.38]]) box(steel, N, a, b, c, d, 0, 0.07, 'b')
    box(steel, N, 2.95, 3, 0.95, 1.2, 0.02, 0.1, 'b')
  } else for (const [a, b] of [[0.45, 2.55], [2.75, 3.55]]) flat(glass, N, a, b, 0.1, 2.3, 0.02)
  box(steel, N, -0.1, LN + 0.1, B0, TOP + 0.05, 0, DEEP, 'f')
  flat(det ? shade : glass, N, -0.1, LN + 0.1, B0, TOP + 0.05, DEEP)
  flat(white, N, 0.25, LN - 0.25, B0 + 0.45, TOP - 0.2, DEEP + 0.02)
  if (det) for (const [a, b, c, d] of [[-0.1, 0, B0, TOP + 0.05], [LN, LN + 0.1, B0, TOP + 0.05], [0, LN, B0, B0 + 0.08], [0, LN, TOP - 0.03, TOP + 0.05]]) box(steel, N, a, b, c, d, DEEP, DEEP + 0.06, 'b')
  return { red, white, blue, steel, louvre, shade, glass, gold, navy, pale, crimson }
}

/** Move all of `from` into `to`. */
const merge = (to: Part, from: Part) => { for (const k of ['pos', 'nrm', 'uv'] as const) to[k] = to[k].concat(from[k]); from.pos = [] }
const south = (k: number) => (p: V3, n: V3) => (n[1] < -0.5 && p[1] < SW[1] - SCREEN + 0.01 ? k : 0)
for (const det of [false, true]) {
  const m = build(det)
  if (!det) { merge(m.louvre, m.steel); merge(m.glass, m.shade) }
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: m.red, material: finish('neon-flag-red', 0xd9473f) },
    { part: m.white, material: finish('neon-flag-white', 0xf1ede6) },
    { part: m.blue, material: finish('neon-flag-blue', 0x3f5fc6) },
    { part: m.steel, material: { ...finish('stainless', 0xbfc1c3, 0.38, 1), floodlight: south(0.9) } },
    { part: m.louvre, material: { ...finish('louvres', det ? 0x7c8184 : 0x8d9295), floodlight: south(0.45) } },
    { part: m.shade, material: { ...finish('louvre-shade', 0x42484d), floodlight: south(0.35) } },
    { part: m.glass, material: finish('glass-flag', 0x46505a, 0.2) },
    { part: m.gold, material: { ...finish('seal-gold', 0xc9a65c), floodlight: south(0.7) } },
    { part: m.navy, material: { ...finish('seal-blue', 0x3d5a94), floodlight: south(0.7) } },
    { part: m.pale, material: { ...finish('seal-pale', 0xdde6ea), floodlight: south(0.7) } },
    { part: m.crimson, material: { ...finish('seal-red', 0xc8464a), floodlight: south(0.7) } },
  ].filter((x) => x.part.triangles)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('Times Square Recruiting Station', parts, {
    license: 'CC0-1.0', bearing: 22.7, elevation: 0, height: top,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', replaces: ['way/258646144'],
  })
  const name = `nyc-times-square-recruiting-station${det ? '.detail' : ''}`
  console.log(`${name}: ${triangles} triangles, ${glb.length} bytes, ${top.toFixed(1)} m; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url).pathname, glb)
}
