/**
 * Carolina Theatre, 310 South Greene Street, Greensboro, North Carolina. James M.
 * Workman with Jules H. de Sibour, 1927. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-carolina-theatre.ts
 *
 * Writes the low and the detail model. Frame: x toward Greene Street (east), y
 * north (bearing 3.457), metres about the middle of OSM way/208202822. Heights in
 * the code are above the pavement at the front; the model's y = 0 is the lowest
 * ground, 0.9 m lower at the north-west corner.
 *
 * HEIGHTS above the front pavement (no lidar covers Greensboro; none published).
 *   Three 2019 photos solved together with the OSM outline, residuals mostly under
 *   5 px: shoulders 15.8 +/- 0.05, middle 16.45, pediment 13.6 to 16.3, window
 *   heads 11.4, marquee 4.1 to 5.5. Photos of 2008 and 2010 resected on that front:
 *   glazed stair towers 3.5 to 15.1, blade signs 3.2 to 15.9 (+/- 0.3).
 * SHADOWS in the 2016-19 orthophoto, scaled on the depot's east wing: hall eaves
 *   16, stage house 22.4 (both +/- 1). The hall's eaves agree with door heights
 *   in the photo of its north wall (15.2). The hall's roof ridge, +2.5 m, is
 *   ESTIMATED, as are the heights of the low blocks between hall and front.
 * PLAN: OSM, which agrees with NC OneMap orthophotos; they also give the hipped
 *   hall roof and the plant. Depth of the marquee (2.5 m) from the fit.
 * UNSEEN: the south and west walls, plain brick. The south stair tower is seen
 *   from the front only and mirrors the north one. The hall's north wall is from
 *   one photo: two rows of small openings, an iron gallery and doors.
 * LEFT OUT: the diamond lattice of the windows and stair towers, the moulding of
 *   eggs, darts and leaves, joints of the terra cotta, the marquee's anchor
 *   brackets, tenants' and poster cases, trees and street lamps.
 *
 * COLOUR: cream, ochre, green, navy and rose terra cotta are kept apart in the
 *   detail model; the low one keeps cream and ochre and draws the navy band in
 *   the marquee's slate. The blades' maroon is between the strong colour of 2010
 *   and the faded one of 2019.
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: CAROLINA on the
 *   marquee and down both faces of both blades, traced letter by letter from
 *   photos rectified through their solved cameras. Show titles are left blank.
 * METAL: none; the towers' bronze-coloured frames and the marquee are painted.
 * NIGHT: no open night photo was found. The bulbs of the marquee and the blades
 *   are seen in the photos and glow in a warm white; the title boards are pale
 *   translucent panels, taken to be lit from behind; the blades have floodlights
 *   on top, so their faces carry some floodlight.
 *
 * PHOTOS (evidence)
 *   Warren LeMay, CC0 (2 Sept 2019), commons.wikimedia.org/wiki/File:
 *     Carolina_Theatre,_Greensboro,_NC_(...).jpg: 48992667338, 48993210811,
 *     48993210916, 48993406107
 *   Csbrummitt, public domain (15 July 2008): Carolina_Theatre_Greensboro_NC.JPG
 *   Charles Smith, CC BY-SA 2.0 (2010): flickr.com/photos/24415055@N00/
 *     5014079414, 5014079158, 5014078970
 *   T. Cowart, CC BY 2.0 (2006): flickr.com/photos/16042012@N00/161303383
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { length, plate, turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const X = 33.46, S = -9.09, N = 7.56, C = -0.765, GROUND = 0.9
type Poly = Pt[]
const poly = (s: string): Poly => s.trim().split(' ').map((q) => q.split(',').map(Number) as Pt)
const oval = (cx: number, cy: number, rx: number, ry: number, ix: number, iy: number, n: number): Poly[] => Array.from({ length: n }, (_, i) => {
  const p = (a: number, x: number, y: number): Pt => [cx + x * Math.cos((a * 2 * Math.PI) / n), cy + y * Math.sin((a * 2 * Math.PI) / n)]
  return [p(i, rx, ry), p(i + 1, rx, ry), p(i + 1, ix, iy), p(i, ix, iy)]
})
/** The marquee's letters in pixels of the rectified photo: 340 to the metre from y = -3.3, down from z = 6.75. */
const marquee = (n: number): Poly[] => [
  poly('197,533 192,580 190,605 180,625 160,628 148,618 152,605 163,600 158,584 140,578 122,590 111,620 112,650 125,675 150,690 175,686 195,665 207,698 180,712 140,718 95,705 65,665 58,630 65,585 90,555 130,545 165,553 185,545'),
  poly('240,716 303,545 345,531 345,595 328,633 345,633 345,675 312,675 296,716'), poly('345,531 372,521 452,718 397,718 378,675 345,675 345,633 358,633 345,595'),
  poly('488,507 600,507 640,520 662,555 662,570 603,570 602,560 585,545 543,545 543,570 488,570'), poly('488,570 543,570 543,593 585,593 603,570 662,570 655,600 630,625 665,717 610,717 580,645 543,645 543,717 488,717'),
  ...oval(786, 599, 86, 120, 31, 74, n),
  poly('917,471 972,478 970,680 1058,680 1058,718 917,718'), poly('1102,495 1156,500 1154,720 1098,718'),
  poly('1196,509 1265,518 1328,595 1328,525 1382,530 1382,718 1342,718 1250,600 1248,720 1194,720'),
  poly('1410,718 1478,546 1517,553 1517,608 1503,642 1517,642 1517,678 1482,678 1464,718'), poly('1517,553 1550,560 1642,720 1575,720 1553,678 1517,678 1517,642 1533,642 1517,608'),
]
/** Every bulb on them, as photographed. */
const BULBS = poly('114,577 146,574 90,603 163,602 82,634 91,660 109,681 139,691 178,692 326,566 356,545 366,574 312,600 375,597 299,631 388,632 287,664 316,654 343,655 370,656 401,665 274,695 412,696 515,526 546,525 575,525 606,532 632,557 515,562 515,597 625,590 543,619 574,617 605,608 515,631 609,634 515,664 619,666 515,698 630,697 785,503 750,523 820,519 733,560 837,556 729,602 841,595 733,637 839,631 749,673 827,668 788,693 942,502 942,541 942,580 942,620 942,660 942,698 988,698 1028,698 1128,523 1128,561 1127,596 1126,631 1127,665 1126,700 1220,536 1249,539 1270,564 1220,570 1220,604 1287,595 1220,637 1307,623 1220,668 1328,652 1220,700 1354,700 1352,560 1352,594 1352,631 1352,666 1491,577 1537,582 1480,609 1552,615 1469,636 1565,645 1455,668 1488,658 1516,657 1541,657 1582,673 1443,698 1594,700')
/** The blades' letters: pixels of 1/220 m, x from the middle of the letter to the reader's right, y down from its top. */
const blade = (n: number): Poly[][] => {
  const at = (cx: number, top: number, ps: Poly[]) => ps.map((p) => p.map(([x, y]): Pt => [x - cx, y - top]))
  const A = at(196, 447, [poly('105,648 160,447 182,447 182,515 165,577 182,577 182,605 165,605 150,648'), poly('182,447 222,447 287,650 222,648 207,605 182,605 182,577 200,577 182,515')])
  return [
    at(187, 122, [poly('265,122 270,165 262,195 240,203 215,195 212,170 222,155 195,155 165,180 152,225 165,270 200,295 235,295 262,285 275,310 240,328 190,330 145,318 108,275 98,220 110,170 140,135 190,122 240,128')]), A,
    at(199, 780, [poly('118,780 215,780 255,790 277,825 275,840 219,840 205,812 175,808 175,840 118,840'), poly('118,840 175,840 178,878 212,865 219,840 275,840 270,870 235,900 280,990 222,985 183,905 183,985 122,985')]),
    at(204, 1109, oval(204, 1222, 90, 113, 38, 77, n)), at(208, 128, [poly('139,128 200,128 198,308 277,308 277,345 142,342')]), at(210, 484, [poly('180,484 241,487 241,698 180,697')]),
    at(211, 840, [poly('122,840 182,840 240,960 238,840 297,842 300,1054 238,1054 180,930 184,1052 122,1052')]), A,
  ]
}

function build(detail: boolean) {
  const low = {
    cream: finish('terra-cotta-cream', 0xe4ddd2, 0.7), ochre: finish('terra-cotta-ochre', 0xe0c979, 0.7), window: PALETTE.window,
    brick: finish('red-brick', 0xae6d5c), slate: finish('marquee-slate', 0x5c6c70, 0.7), maroon: { ...finish('sign-maroon', 0xa04a5c, 0.7), floodlight: (p: V3) => (p[2] > 4 && p[0] > 31.3 && Math.abs(Math.abs(p[1] - C) - 9.835) < 0.3 ? 0.45 : 0) },
    bulb: finish('neon-lantern', 0xfff0c9, 0.5),
  }
  const k = new Kit(detail ? { ...low, green: finish('terra-cotta-green', 0x7f9f74, 0.7), navy: finish('terra-cotta-navy', 0x53668d, 0.7), rose: finish('terra-cotta-rose', 0xcf9c92, 0.7), white: { ...finish('sign-white', 0xf4f1e8, 0.7), floodlight: (p: V3) => (p[0] > X + 0.5 ? 0.9 : 0) }, bronze: finish('pale-bronze', 0xb3a98c, 0.7) } : low, 'cream', detail)
  if (!detail) Object.assign(k.parts, { green: k.parts.ochre, navy: k.parts.slate, rose: k.parts.cream, white: k.parts.cream, bronze: k.parts.slate })
  const P = k.parts, B = -GROUND, box = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const f = k.wall([X, S], [X, N]), at = (y: number) => y - S, c = at(C)
  const disc = (s: number, z: number, r: number, n: number): Pt[] => Array.from({ length: n }, (_, i) => [s + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), z + r * Math.sin((2 * Math.PI * (i + 0.5)) / n)])
  /** Polygon with edges back to d0 on a wall. */
  const solid = (m: string, w: Wall, p: Poly, d1: number, d0: number, back = false) => plate(P[m], w, p, d1, detail || back ? d0 : d1, back)

  // ---- The front: terra cotta wall with five tall windows between four Ionic pilasters
  const bays = [-5.5, -2.75, 0, 2.75, 5.5].map((o) => c + o), HEAD = 11.4, SILL = 4.0
  if (detail) f.face(0, f.L, 3.65, 12.05, bays.map((s) => ({ s, w: 1.55, z0: SILL, z1: HEAD, depth: 0.42, sheet: 'window' })))
  else { f.rect('cream', 0, f.L, 3.65, 12.05); for (const s of bays) { f.rect('window', s - 0.74, s + 0.74, 5.6, 8.25, 0.03); f.rect('window', s - 0.74, s + 0.74, 8.9, 11.2, 0.03) } }
  if (detail) for (const s of bays) {
    f.block('cream', s - 0.78, s + 0.78, 8.22, 8.86, -0.42, -0.3, true); f.rect('bronze', s - 0.66, s + 0.66, 8.32, 8.76, -0.28)
    for (const o of [-0.74, -0.25, 0.25, 0.74]) f.rect('bronze', s + o - 0.035, s + o + 0.035, 5.4, HEAD, -0.37)
    for (const z of [7.68, 10.62, 11.2]) f.rect('bronze', s - 0.77, s + 0.77, z, z + 0.07, -0.36)
    // Leafy console over each window.
    plate(P.cream, f, [[s - 0.13, 11.46], [s + 0.13, 11.46], [s + 0.2, 12.05], [s - 0.2, 12.05]], 0.24, 0); plate(P.green, f, [[s - 0.07, 11.52], [s + 0.07, 11.52], [s + 0.1, 11.95], [s - 0.1, 11.95]], 0.25)
  }
  for (const o of [-4.2, -1.4, 1.4, 4.2]) {
    const s = c + o
    f.block('cream', s - 0.36, s + 0.36, 3.65, 11.5, 0, 0.16)
    if (detail) for (const q of [-0.24, 0, 0.24]) f.block('cream', s + q - 0.075, s + q + 0.075, 4.3, 11.35, 0.16, 0.2)
    if (!detail) { f.block('ochre', s - 0.55, s + 0.55, 11.5, 12.05, 0, 0.26, true); continue }
    f.block('ochre', s - 0.34, s + 0.34, 11.42, 11.72, 0.1, 0.25, true); f.block('rose', s - 0.42, s + 0.42, 11.78, 11.98, 0, 0.27, true); f.block('navy', s - 0.52, s + 0.52, 11.98, 12.05, 0, 0.3, true)
    for (const e of [-1, 1]) { plate(P.rose, f, disc(s + e * 0.39, 11.73, 0.25, 10), 0.3, 0); plate(P.cream, f, disc(s + e * 0.39, 11.73, 0.15, 8), 0.31); plate(P.ochre, f, disc(s + e * 0.39, 11.73, 0.07, 6), 0.32) }
  }
  for (const e of [-1, 1]) { const a = c + e * 7.15; f.block('cream', a - 0.56, a + 0.56, 3.65, 11.62, 0, 0.06); f.block('ochre', a - 0.6, a + 0.6, 11.62, 12.05, 0, 0.12, true); if (detail) f.rect('green', a - 0.56, a + 0.56, 11.74, 11.9, 0.13) }
  // Architrave, and the frieze of green and navy palmettes on ochre.
  f.rect('cream', 0, f.L, 12.0, 12.6, 0.02); f.rect('cream', 0, c - 7.8, 12.6, 13.4); f.rect('cream', c + 7.8, f.L, 12.6, 13.4)
  f.rect('ochre', c - 7.8, c + 7.8, 12.62, 13.2, 0.02); f.rect('cream', c - 7.8, c + 7.8, 13.2, 13.5)
  {
    const n = detail ? 32 : 11, g = 15.6 / n
    for (let i = 0; i < n; i++) {
      const s = c - 7.8 + (i + 0.5) * g, m = i % 2 ? 'navy' : 'green', w = detail ? 0.2 : 0.34
      if (detail) { plate(P.cream, f, [[s - g / 2 + 0.03, 12.74], [s + g / 2 - 0.03, 12.74], [s + g / 2 - 0.03, 13.16], [s - g / 2 + 0.03, 13.16]], 0.03); plate(P[m], f, [[s - 0.05, 12.68], [s + 0.05, 12.68], [s + 0.06, 12.8], [s + w, 12.96], [s + 0.13, 12.99], [s + 0.13, 13.09], [s + 0.06, 13.08], [s, 13.17], [s - 0.06, 13.08], [s - 0.13, 13.09], [s - 0.13, 12.99], [s - w, 12.96], [s - 0.06, 12.8]], 0.045) }
      else plate(P.slate, f, [[s - 0.1, 12.68], [s + 0.1, 12.68], [s + w, 12.92], [s, 13.16], [s - w, 12.92]], 0.04)
    }
    if (detail) { f.rect('rose', c - 7.8, c + 7.8, 13.24, 13.33, 0.05); f.rect('rose', c - 7.8, c + 7.8, 12.52, 12.6, 0.03) }
  }
  // Pediment: level cornice, two raking ones with a navy and ochre band, palmettes at the three corners.
  {
    const E = 0.47, half = 8.32, z0 = 13.55, tip = 13.92, top = 16.3, bed = 13.85
    f.block('cream', c - half + 0.1, c + half - 0.1, z0 - 0.18, bed, 0, E - 0.08, true)
    f.rect('ochre', c - half + 0.1, c + half - 0.1, bed - 0.17, bed - 0.06, E - 0.07)
    plate(P.cream, f, [[c - half + 0.3, bed], [c + half - 0.3, bed], [c, 15.75]], 0.05)
    for (const e of [-1, 1]) {
      const p = (o: number, z: number): Pt => [c + e * o, z], L = (q: Poly) => (e > 0 ? q : [...q].reverse())
      const lo = (t: number): [Pt, Pt] => [p(half, tip - t), p(0, top - t * 1.05)]
      const band = (m: string, t0: number, t1: number, d: number, d0: number) => { const [a, b] = lo(t1), [q, r] = lo(t0); plate(P[m], f, L([a, q, r, b]), d, d0) }
      // Raking block with its front, underside and sloping top.
      const [a, b] = lo(0), [u, v] = lo(0.62)
      band('cream', 0.3, 0.62, E - 0.06, detail ? 0 : E - 0.06); band(detail ? 'navy' : 'slate', 0, 0.3, E, E)
      const t = [f.p(a[0], a[1], E), f.p(b[0], b[1], E), f.p(b[0], b[1], -0.02), f.p(a[0], a[1], -0.02)] as const, q = [f.p(u[0], u[1], E), f.p(v[0], v[1], E), f.p(v[0], v[1], 0), f.p(u[0], u[1], 0)] as const
      if (e < 0) { P.cream.quad(t[0], t[1], t[2], t[3]); P.cream.quad(q[3], q[2], q[1], q[0]) } else { P.cream.quad(t[3], t[2], t[1], t[0]); P.cream.quad(q[0], q[1], q[2], q[3]) }
      f.cross('cream', c + e * half, tip - 0.62, tip, 0, E, e > 0)
      band('ochre', 0.38, 0.47, E - 0.04, E - 0.04)
      const n = detail ? 15 : 6, dz = (top - tip) / half
      for (let i = 0; i < n; i++) {
        const o = half - ((i + 0.5) * half) / n, z = top - o * dz - 0.15, r = detail ? 0.13 : 0.2
        plate(P.ochre, f, L([p(o + r, z - r * dz - 0.05), p(o + r * 0.6, z - r * 0.6 * dz + 0.1), p(o - r * 0.6, z + r * 0.6 * dz + 0.1), p(o - r, z + r * dz - 0.05)]), E + 0.015)
      }
      // Corner palmette, half a fan leaning outward.
      const fan = L([p(half - 0.75, 14.18), p(half + 0.05, 13.95), p(half + 0.1, 15.1), p(half - 0.25, 14.85), p(half - 0.55, 14.5)])
      solid('ochre', f, fan, E - 0.05, E - 0.25, true)
      if (detail) for (const [x, z] of [[0.12, 14.7], [0.32, 14.5]]) plate(P.navy, f, L([p(half - x - 0.12, z - 0.35), p(half - x, z - 0.35), p(half - x + 0.05, z + 0.12)]), E - 0.04)
    }
    const fan: Poly = [[-0.55, 16.2], [0.55, 16.2], [0.5, 16.45], [0.26, 16.5], [0.33, 16.85], [0.17, 17.15], [0, 17.25], [-0.17, 17.15], [-0.33, 16.85], [-0.26, 16.5], [-0.5, 16.45]]
    solid('ochre', f, (detail ? fan : ([[-0.45, 16.2], [0.45, 16.2], [0.33, 16.9], [0, 17.25], [-0.33, 16.9]] as Poly)).map(([a, b]) => [c + a, b]), E - 0.02, E - 0.25, true)
    if (detail) for (const a of [-0.17, 0, 0.17]) plate(P.navy, f, [[c + a * 0.3 - 0.02, 16.55], [c + a * 0.3 + 0.02, 16.55], [c + a + 0.03, 17.0], [c + a - 0.03, 17.0]], E - 0.01)
  }
  // Stepped attic behind the pediment, scrolls on its shoulders, and the terra cotta returns.
  f.rect('cream', 0, f.L, 13.5, 15.83); length(f, 'cream', c - 7, c + 7, 15.83, 16.45, -0.6)
  f.level('cream', 0, f.L, 15.83, -1.1, 0); f.behind('cream', 0, f.L, 15.1, 15.83, -1.1)
  for (const e of [-1, 1]) {
    const p = (o: number, z: number): Pt => [c + e * o, z], L = (q: Poly) => (e > 0 ? q : [...q].reverse())
    solid('cream', f, L([p(6.98, 15.83), p(8.1, 15.83), p(8.1, 16.0), p(7.85, 16.03), p(7.6, 16.2), p(7.3, 16.3), p(6.98, 16.3)]), 0, -0.45, true)
    if (detail) { plate(P.rose, f, disc(c + e * 7.24, 16.07, 0.13, 8), 0.015); f.block('cream', Math.min(c, c + e * 7.02), Math.max(c, c + e * 7.02), 16.35, 16.45, 0, 0.06, true) }
    const w = e < 0 ? k.wall([X - 1.1, S], [X, S]) : k.wall([X, N], [X - 1.1, N])
    w.rect('cream', 0, w.L, B, 15.83)
  }

  // ---- Street floor: two shops and a recessed lobby
  const D = -0.7, lob: [number, number] = [at(-3.45), at(1.75)], shops: [number, number][] = [[at(-8.05), at(-4.5)], [at(2.9), at(6.5)]]
  f.rect('cream', 0, shops[0][0], B, 3.65); f.rect('cream', shops[0][1], lob[0], B, 3.65); f.rect('cream', lob[1], shops[1][0], B, 3.65); f.rect('cream', shops[1][1], f.L, B, 3.65)
  for (const [a, b] of shops) {
    f.rect('brick', a, b, 2.95, 3.65, -0.1); f.rect('ochre', a, b, 2.5, 2.95, -0.1); f.rect('window', a, b, 0.55, 2.5, -0.1); f.rect('brick', a, b, B, 0.55, -0.08)
    if (!detail) continue
    f.cross('cream', a, B, 3.65, -0.1, 0, true); f.cross('cream', b, B, 3.65, -0.1, 0, false); f.level('cream', a, b, 3.65, -0.1, 0, false)
    f.rect('brick', a, b, 2.5, 2.86, -0.09)
    const m = (a + b) / 2
    f.rect('window', m - 0.42, m + 0.42, 0.1, 2.05, -0.07); for (const q of [-0.46, 0.4]) f.rect('slate', m + q, m + q + 0.06, B, 2.5, -0.06); f.rect('slate', m - 0.46, m + 0.46, 2.05, 2.13, -0.055)
    for (const [q, r] of [[a + 0.1, a + 0.85], [a + 1.05, b - 1.05], [b - 0.85, b - 0.1]]) for (const [z0, z1] of [[3.05, 3.09], [3.51, 3.55]]) f.rect('ochre', q, r, z0, z1, -0.09)
  }
  {
    const [a, b] = lob
    f.rect('window', a, b, B, 3.65, D); f.level('cream', a, b, 3.65, D, 0, false); f.cross('cream', a, B, 3.65, D, 0, true); f.cross('cream', b, B, 3.65, D, 0, false)
    f.rect('slate', a, b, 2.1, 2.2, D + 0.05); f.rect('ochre', a, b, 0.05, 0.25, D + 0.05); f.rect('slate', a, b, B, 0.05, D + 0.05)
    for (let i = 0; i <= 6; i++) { if (!detail && i % 2) continue; const s = a + ((b - a) * i) / 6, w = i % 2 ? 0.05 : 0.09; f.rect('slate', Math.max(a, s - w), Math.min(b, s + w), 0, i % 2 ? 2.15 : 3.65, D + 0.06) }
    if (detail) for (const e of [a, b]) plate(P.cream, f, disc(e + (e === a ? 0.25 : -0.25), 3.45, 0.24, 8), 0.1, 0)
  }

  // ---- Marquee: a slate box with pale title boards on three sides, the arched name board in the middle
  {
    const out = 2.52, half = 8.11, z0 = 4.13, z1 = 5.53, a = c - half, b = c + half
    f.block('slate', a, b, 3.8, z1, 0, out, true)
    const ends = [k.wall([X, S + a], [X + out, S + a]), k.wall([X + out, S + b], [X, S + b])], F = f.out(out)
    const boards: [Wall, number, number][] = [[F, a + 0.35, c - 2.85], [F, c + 2.85, b - 0.35], [ends[0], 0.25, out - 0.4], [ends[1], 0.4, out - 0.25]]
    for (const [w, p, q] of boards) {
      w.rect('white', p, q, z0 + 0.18, z1 - 0.15, 0.03)
      if (detail) for (let i = 1; i < 6; i++) w.rect('slate', p, q, z0 + 0.18 + i * 0.178, z0 + 0.19 + i * 0.178, 0.035)
    }
    if (detail) for (const w of [F, ...ends]) { const s = w === F ? a : 0, e = w === F ? b : out; w.block('slate', s, e, 3.95, 4.05, 0, 0.08, true) }
    // Corner posts under silver caps.
    for (const y of [S + a + 0.12, S + b - 0.12]) turned(P[detail ? 'white' : 'slate'], [X + out - 0.12, y], [[0.24, 5.53], [0.24, 5.62], [0.04, 5.95]], 4, false)
    // The arched board: slate rim, cream field, and the pierced crest. The outline follows the photo.
    const rim: Poly = [[-2.6, 4.13], [2.6, 4.13], [2.6, 5.53], [1.6, 5.68], [0.65, 5.77], [0.4, 5.9], [0.15, 5.84], [-0.15, 5.84], [-0.4, 5.9], [-0.65, 5.77], [-1.6, 5.68], [-2.6, 5.53]]
    const field: Poly = [[-2.45, 4.3], [2.45, 4.3], [2.45, 5.4], [1.6, 5.53], [0.6, 5.62], [0.38, 5.74], [-0.38, 5.74], [-0.6, 5.62], [-1.6, 5.53], [-2.45, 5.4]], cc = c + 0.02
    plate(P.slate, F, rim.map(([u, v]) => [cc + u, v]), 0.14, -0.25, true); plate(P.cream, F, field.map(([u, v]) => [cc + u, v]), 0.16)
    const crest: Poly = detail ? [[-0.16, 5.86], [0.16, 5.86], [0.3, 6.05], [0.34, 6.25], [0.26, 6.45], [0, 6.62], [-0.26, 6.45], [-0.34, 6.25], [-0.3, 6.05]] : [[-0.2, 5.84], [0.2, 5.84], [0.34, 6.25], [0, 6.62], [-0.34, 6.25]]
    plate(P.slate, F, crest.map(([u, v]) => [cc + u, v]), 0.14, 0, true); if (detail) plate(P.cream, F, ([[-0.05, 5.98], [0.05, 5.98], [0.05, 6.08], [0.14, 6.14], [0.05, 6.22], [0, 6.31], [-0.05, 6.22], [-0.14, 6.14], [-0.05, 6.08]] as Poly).map(([u, v]) => [cc + u, v]), 0.15)
    const g = ([x, y]: Pt): Pt => [at(-3.3 + x / 340), 6.75 - y / 340], bulb = (w: Wall, s: number, z: number, d: number, r = 0.035) => plate(P.bulb, w, [[s - r, z], [s, z - r], [s + r, z], [s, z + r]], d)
    for (const p of marquee(detail ? 18 : 10)) solid('slate', F, p.map(g), 0.22, 0.16)
    if (detail) {
      for (const q of BULBS) bulb(F, ...g(q), 0.235, 0.028)
      for (const [w, s, e] of [[F, a, b], [ends[0], 0, out], [ends[1], 0, out]] as [Wall, number, number][]) { const n = Math.round((e - s) / 0.27); for (let i = 0; i < n; i++) { const x = s + ((i + 0.5) * (e - s)) / n, mid = w === F && Math.abs(x - c) < 2.7; bulb(w, x, 4.21, mid ? 0.17 : 0.02); if (!mid) bulb(w, x, 5.455, 0.02) } }
      for (let i = 0; i < 20; i++) { const u = -2.45 + (i * 4.9) / 19, o = Math.abs(u), z = o > 1.6 ? 5.61 - ((o - 1.6) / 1) * 0.15 : o > 0.65 ? 5.7 - ((o - 0.65) / 0.95) * 0.09 : o > 0.4 ? 5.79 : 5.78; bulb(F, cc + u, z, 0.17) }
      for (const [u, v] of [[0, 6.47], [-0.15, 6.36], [0.15, 6.36], [-0.22, 6.2], [0.22, 6.2], [-0.2, 6.03], [0.2, 6.03]]) bulb(F, cc + u, v, 0.16)
    } else {
      // The bulbs run together from afar: thin lit lines through the letters and along the marquee's rails.
      const line = (w: Wall, s0: number, s1: number, z: number, d: number) => w.rect('bulb', s0, s1, z - 0.03, z + 0.03, d)
      line(F, a, b, 4.2, 0.17); line(F, a, c - 2.62, 5.46, 0.02); line(F, c + 2.62, b, 5.46, 0.02); for (const w of ends) { line(w, 0, out, 4.2, 0.02); line(w, 0, out, 5.46, 0.02) }
      const seg = (p: Poly) => { for (let i = 0; i + 1 < p.length; i++) { const [q, r] = [g(p[i]), g(p[i + 1])], l = Math.hypot(r[0] - q[0], r[1] - q[1]), n: Pt = [(-(r[1] - q[1]) / l) * 0.022, ((r[0] - q[0]) / l) * 0.022]; plate(P.bulb, F, [[q[0] - n[0], q[1] - n[1]], [r[0] - n[0], r[1] - n[1]], [r[0] + n[0], r[1] + n[1]], [q[0] + n[0], q[1] + n[1]]], 0.235) } }
      for (const p of ['163,602 114,577 82,634 109,681 178,692', '274,695 356,545 412,696', '300,657 390,657', '515,698 515,526 606,532 632,557 605,608 515,625', '590,620 630,697', '785,503 733,560 733,637 788,693 839,631 837,556 785,503', '942,502 942,698 1028,698', '1128,523 1126,700', '1220,700 1220,536 1354,700 1352,560', '1443,698 1513,570 1594,700', '1465,657 1565,657']) seg(poly(p))
    }
  }

  // ---- Glazed stair towers with the blade signs in front
  const LV = [3.55, 5.08, 6.61, 8.16, 9.74, 11.25, 12.73, 14.31]
  for (const e of [-1, 1]) {
    const in_ = e > 0 ? N : S, out = e > 0 ? 11.2 : -12.94, r = e > 0 ? box(20.17, 31.05, in_, out) : box(23.29, 31.04, out, in_)
    k.box(r, B, 15.1, 'brick', 'white')
    const fr = e > 0 ? k.wall([31.05, in_], [31.05, out]) : k.wall([31.05, out], [31.05, in_]), sd = e > 0 ? k.wall([31.05, out], [23.4, out]) : k.wall([23.4, out], [31.05, out])
    for (const [w, a, b] of [[fr, e > 0 ? 0 : -0.06, fr.L + (e > 0 ? 0.06 : 0)], [sd, e > 0 ? -0.06 : 0, sd.L + (e > 0 ? 0 : 0.06)]] as [Wall, number, number][]) {
      w.rect('window', a, b, 3.55, 14.31, 0.05); w.rect('bronze', a, b, 14.31, 15.1, 0.06); w.rect('bronze', a, b, 3.45, 3.6, 0.07)
      const posts = w === fr ? (e > 0 ? [0.12, 1.55, 2.05, w.L - 0.12] : [0.12, w.L - 2.05, w.L - 1.55, w.L - 0.12]) : [31.05, 29.6, 28.18, 26.9, 26.15, 24.75, 23.4].map((x) => (e > 0 ? 31.05 - x : x - 23.4)).map((s) => Math.min(b - 0.08, Math.max(a + 0.08, s)))
      const t = detail ? 0.06 : 0.09
      posts.forEach((s, i) => { if (detail) w.block('bronze', s - t, s + t, 3.55, 14.4, 0.05, 0.16); else if (w === fr ? i % 3 === 0 : i % 2 === 0) w.rect('bronze', s - t, s + t, 3.55, 14.31, 0.08) })
      LV.forEach((z, i) => { if (detail ? i > 0 && i < 7 : i === 2 || i === 4) w.rect('bronze', a, b, z - 0.05, z + 0.05, 0.09) })
      if (detail) { w.block('bronze', a, b, 15.0, 15.12, 0.05, 0.2, true); w.block('bronze', a, b, 14.3, 14.42, 0.05, 0.2, true) }
    }
    // The blade: white rim, maroon faces, CAROLINA reading down both sides.
    const y = C + e * 9.835, u0 = 31.5, u1 = 32.72, th = 0.16
    k.box(box(u0, u1, y - th, y + th), 3.15, 15.88, 'white', 'white', true)
    const glyphs = blade(detail ? 16 : 10)
    for (const s of [-1, 1]) {
      const w = s > 0 ? k.wall([u1, y + th], [u0, y + th]) : k.wall([u0, y - th], [u1, y - th]), m = w.L / 2
      w.rect('maroon', 0.1, w.L - 0.1, 3.2, 15.8, 0.02)
      glyphs.forEach((ps, i) => { const top = 15.38 - i * 1.572; for (const p of ps) plate(P.ochre, w, p.map(([a, b]) => [m + a / 220, top - b / 220]), 0.04) })
      const n = detail ? 34 : 0
      for (let i = 0; i < n; i++) { const z = 3.4 + (i * 12.2) / (n - 1); for (const q of [0.05, w.L - 0.05]) plate(P.bulb, w, [[q - 0.035, z], [q, z - 0.035], [q + 0.035, z], [q, z + 0.035]], 0.03) }
      if (!detail) for (const q of [0.05, w.L - 0.05]) w.rect('bulb', q - 0.025, q + 0.025, 3.3, 15.75, 0.03)
      // Floodlight on an arm at the top of each face.
      if (detail) { const o: XY = [w.p(m, 0, 0.35)[0], w.p(m, 0, 0.35)[1]]; k.box(box(o[0] - 0.24, o[0] + 0.24, o[1] - 0.12, o[1] + 0.12), 16.12, 16.24, 'slate', 'slate'); const q = box(o[0] - 0.22, o[0] + 0.22, o[1] - 0.1, o[1] + 0.1).map(([p, r]): V3 => [p, r, 16.12]); P.bulb.cap(q, false) }
    }
    // Two tubular arms hold it to the tower.
    for (const z of [4.6, 14.7]) k.box(box(31.05, u0, y - 0.06, y + 0.06), z, z + 0.12, 'bronze', 'bronze', true)
    if (detail) k.box(box(u0 + 0.5, u0 + 0.72, y - 0.35, y + 0.35), 16.02, 16.12, 'slate', 'slate', true)
  }

  // ---- Behind: brick house, hall under a hipped roof, stage house
  const mass = (r: XY[], z: number, deck = z - 0.5) => { P.brick.loft([r.map(([x, y]): V3 => [x, y, B]), r.map(([x, y]): V3 => [x, y, z - 0.12])]); k.roof(r, z, deck, 0.35, 'white', 0.12, 'brick') }
  mass(box(9.98, X - 1.1, S, N), 15.3)
  mass(box(9.98, 20.17, N, 12.59), 10.9); mass(box(9.98, 23.29, -12.94, S), 9.5)
  mass(box(15.67, 18.96, -14.69, -10.3), 15.9); mass(box(18.96, 23.29, -16.67, -12.94), 3.4)
  mass(box(-32.86, -21.8, -10.9, 10.9), 22.4, 21.8); mass(box(-32.86, -21.8, 10.9, 16.4), 14.8); mass(box(-32.86, -21.8, -17.57, -10.9), 14.8)
  {
    const x0 = -21.8, x1 = 9.98, y0 = -17.56, y1 = 16.3, z = 16, r = box(x0, x1, y0, y1), rz = z + 2.4, a = 6.3, b = -7.5, h = 1.3
    P.brick.loft([r.map(([x, y]): V3 => [x, y, B]), r.map(([x, y]): V3 => [x, y, z])])
    const q = r.map(([x, y]): V3 => [x, y, z])
    P.white.quad(q[0], q[1], [h, b, rz], [x0, b, rz]); P.white.quad(q[2], q[3], [x0, a, rz], [h, a, rz]); P.white.quad(q[1], q[2], [h, a, rz], [h, b, rz]); P.white.quad([x0, b, rz], [h, b, rz], [h, a, rz], [x0, a, rz])
    P.brick.quad(q[3], q[0], [x0, b, rz], [x0, a, rz])
    // North wall: small windows, louvre, doors and the iron gallery.
    const w = k.wall([x1, y1], [x0, y1]), sc = (px: number) => 1 + ((px - 45) / 27) * 1.02
    if (detail) {
      for (const [p, v0, v1, wd] of [[102, 5.2, 6.6, 0.85], [179, 5.2, 6.6, 0.85], [743, 5.8, 7.4, 1.05]]) { w.rect('cream', sc(p) - wd / 2, sc(p) + wd / 2, v0, v1, 0.02); w.rect('window', sc(p) - wd / 2 + 0.08, sc(p) + wd / 2 - 0.08, v0 + 0.08, v1 - 0.08, 0.04) }
      w.rect('maroon', sc(652), sc(722), 12.2, 13.9, 0.03)
      for (const [p, v0, v1, wd] of [[272, -0.6, 1.7, 1.7], [420, -0.6, 1.6, 1.8], [560, -0.6, 1.6, 1.8], [422, 3.5, 5.6, 1.5], [677, 3.5, 5.5, 1.3]]) w.rect('maroon', sc(p) - wd / 2, sc(p) + wd / 2, v0, v1, 0.03)
      w.block('maroon', sc(390), sc(705), 3.28, 3.45, 0, 1.1, true); w.rect('maroon', sc(390), sc(705), 4.42, 4.5, 1.08); w.behind('maroon', sc(390), sc(705), 4.42, 4.5, 1.07)
      for (let i = 0; i <= 8; i++) { const s = sc(390) + ((sc(705) - sc(390)) * i) / 8; w.rect('maroon', s - 0.03, s + 0.03, 3.45, 4.42, 1.08); w.behind('maroon', s - 0.03, s + 0.03, 3.45, 4.42, 1.07) }
    } else for (const p of [420, 560]) w.rect('maroon', sc(p) - 0.9, sc(p) + 0.9, -0.6, 1.6, 0.03)
  }
  if (detail) {
    const unit = (x0: number, x1: number, y0: number, y1: number, z: number, h: number) => k.box(box(x0, x1, y0, y1), z, z + h, 'white')
    unit(-29.6, -24.3, -5, 4, 21.8, 1.1); unit(12.7, 14.9, 4.5, 6, 14.8, 1.2); unit(12.7, 14.9, -4, -2.4, 14.8, 1.2); unit(18.3, 19.8, -0.6, 1, 14.8, 0.8); unit(24, 29, -11.6, -10.4, 15.1, 0.7); unit(24, 29, 9, 10.2, 15.1, 0.7)
  }
  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += GROUND
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-carolina-theatre', `gso-carolina-theatre${detail ? '.detail' : ''}.glb`, 0, 0)
}
