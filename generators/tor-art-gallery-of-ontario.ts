/**
 * Art Gallery of Ontario, Toronto: Frank Gehry's Transformation AGO (2008)
 * over the older galleries. Original procedural geometry, CC0-1.0.
 * bun generators/tor-art-gallery-of-ontario.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 343.5: square to Toronto's grid; Dundas Street is
 * the +y side, Grange Park the -y side. Anchor = centroid of OSM
 * way/141693334: -79.392630, 43.653595. Elevation 0.
 *
 * Identity (from the photos below):
 *  1. Galleria Italia: the 180 m glass wall along Dundas Street, bowing out
 *     over the sidewalk like a hull and curving back at the top, its
 *     Douglas-fir ribs showing through, over a recessed colonnade.
 *                                                    (bob2031, dimitri, jamie)
 *  2. The blue titanium tower box rising over the old galleries on the
 *     Grange Park side, with its big window and the glass-and-steel spiral
 *     stairs bulging out of its south face.              (hitch, jones)
 *  3. The plain pale older gallery blocks between, and Walker Court's
 *     glass roof.                                          (jones)
 *
 * Plan: OSM's parts, turned into the frame: the main galleries
 * (959819125), east wing (959819118), west wing (959819124), south-west
 * wing (959819123), Walker Court (959819121, roof 959819122), the tower
 * (959819126 over 959903556), its stairs (959903555/557/558), the
 * Galleria (959819127-147, 959903559/560).
 * Heights: OSM gives the tower 12-38 m, the Galleria's glass 4-20 m
 * stepping out to the street at 10-15 m, Walker Court's roof 18 m; the
 * gallery blocks from OSM's levels (6, 5, 4, 3 levels drawn 22, 20, 17,
 * 13 m). City of Toronto 3D Massing 2025 has only one polygon here (21.3 m
 * average over the whole block), which fits. All heights are over the
 * street (Mapterhorn: Dundas and the park about 2.6 m over the lowest point,
 * a dip at the west loading dock).
 * Estimated: the Galleria's section between OSM's steps (from bob2031),
 * the fir ribs' spacing, the tower window's size and the stairs' size and
 * places (from hitch).
 * Left out: the steel-framed lantern on the roof at the west end
 * (dimitri, jamie), the spiral stair inside Walker Court, rooftop plant.
 * Not this model: The Grange (way/242550201 and its parts) and OCAD's
 * building to the south-east; the map draws them.
 *
 * Night: the Galleria and the windows are `window` (the Galleria glows warm
 * at night).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  hitch    "Art Gallery of Ontario (38637506756).jpg", Jeff Hitchcock,
 *           CC BY 2.0 (the tower from Grange Park, south)
 *           https://commons.wikimedia.org/wiki/File:Art_Gallery_of_Ontario_(38637506756).jpg
 *  bob2031  "Gehry AGO Art Gallery of Ontario Toronto CA 2031
 *           (4026191830).jpg", bobistraveling, CC BY 2.0 (the Galleria
 *           along Dundas Street)
 *           https://commons.wikimedia.org/wiki/File:Gehry_AGO_Art_Gallery_of_Ontario_Toronto_CA_2031_(4026191830).jpg
 *  dimitri  "Frank Gehry Art Gallery of Ontario Toronto, Canada.jpg",
 *           dimitri, CC BY-SA 2.0 (Dundas Street from the north-west)
 *           https://commons.wikimedia.org/wiki/File:Frank_Gehry_Art_Gallery_of_Ontario_Toronto,_Canada.jpg
 *  jones    "Aerial ago ocad.jpg", David Jones, CC BY 2.0 (from the air, south)
 *           https://commons.wikimedia.org/wiki/File:Aerial_ago_ocad.jpg
 *  jamie    "Art Gallery of Ontario Northwest View.jpg", Jamie, CC BY 2.0
 *           https://commons.wikimedia.org/wiki/File:Art_Gallery_of_Ontario_Northwest_View.jpg
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No commercial imagery.
 *
 * Doubts: the gallery blocks' heights come from OSM levels; the west and
 * east sides are drawn from OSM and the aerial only.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { gableRoof, onWall, rectShape } from './atl-tech-tower'
import { ccw, cornice, edgePanels, prism, save, smoothWall, circle, type XY } from './atl-flatiron-building'

const wallP = new Part(), ti = new Part(), win = new Part(), fir = new Part(), roof = new Part(), steel = new Part()
const G = 2.6 // the street over the model's lowest point

const R: Record<string, XY[]> = {
  main: [[-28.7, -21.7], [-28.2, 5.4], [-16.9, 5.3], [-16.7, 7.2], [9.0, 7.1], [9.0, 5.2], [20.5, 5.1], [20.3, -22.0], [26.4, -22.0], [26.3, -47.8], [44.4, -48.0], [44.7, -27.8], [48.0, -27.8], [48.0, -21.9], [44.6, -21.8], [44.9, -2.7], [48.2, -2.7], [48.2, 2.9], [46.7, 2.9], [46.7, 4.2], [56.6, 4.1], [56.4, 14.2], [36.4, 14.4], [36.7, 35.1], [26.4, 35.6], [-4.7, 35.4], [-31.5, 35.3], [-43.8, 34.4], [-43.9, 5.7], [-57.8, 5.8], [-58.0, -25.2], [-66.2, -25.2], [-66.3, -27.1], [-66.4, -46.3], [-34.8, -46.0], [-34.7, -21.7]],
  east: [[69.4, 33.7], [91.3, 32.0], [91.3, 27.6], [96.3, 29.3], [96.2, 22.7], [91.5, 23.3], [91.4, 13.8], [104.2, 13.7], [104.2, 7.4], [77.2, 7.7], [77.2, 3.9], [56.6, 4.1], [56.4, 14.2], [36.4, 14.4], [36.7, 35.1], [52.3, 34.4]],
  west: [[-58.0, -25.2], [-64.1, -25.2], [-64.0, -20.9], [-66.3, -20.8], [-66.1, -0.9], [-62.6, -1.0], [-62.6, 3.4], [-70.3, 3.4], [-70.1, 32.9], [-61.1, 33.3], [-43.8, 34.4], [-43.9, 5.7], [-57.8, 5.8]],
  sw: [[-66.3, -27.1], [-70.6, -27.0], [-70.8, -52.2], [-40.6, -52.5], [-40.6, -54.2], [-31.0, -54.4], [-31.0, -47.2], [-34.9, -47.1], [-34.8, -46.0], [-66.4, -46.3]],
  court: [[-28.2, 5.4], [-28.7, -21.7], [-18.9, -21.7], [-18.5, 4.1], [10.7, 3.8], [10.4, -21.9], [20.3, -22.0], [20.5, 5.1], [9.0, 5.2], [9.0, 7.1], [-16.7, 7.2], [-16.9, 5.3]],
  under: [[-34.8, -46.0], [26.3, -46.6], [26.4, -22.0], [-34.7, -21.7]],
  tower: [[-34.9, -47.1], [-18.1, -47.4], [-18.1, -46.4], [9.7, -46.7], [9.7, -47.7], [26.3, -47.8], [26.4, -22.0], [-34.7, -21.7]],
}
for (const k in R) R[k] = ccw(R[k])

const PANELS = { group: 7.5, gap: 2.2, bay: 6, pier: 2.5, margin: 3, min: 10 }
function block(r: XY[], h: number, windows = true) {
  prism(wallP, r, 0, h + G, roof, 0.4)
  cornice(wallP, r, h + G - 0.6, 0.6, 0.2, roof)
  if (windows) for (let i = 0; i < r.length; i++) edgePanels(win, r[i], r[(i + 1) % r.length], G + 3, h + G - 3, PANELS)
}

// ── The older gallery blocks (plain, mostly windowless gallery walls) ──
block(R.main, 22, false)
block(R.east, 17)
block(R.west, 20)
block(R.sw, 13)
block(R.court, 16, false)
block(R.under, 12)
// Walker Court's glass roof (959819122): a low gable over the court
gableRoof(win, null, -18.9, 10.7, -21.8, 4.0, 14 + G, 18 + G, 'y', 0, 0)

// ── The blue titanium tower (959819126), 12-38 m, with its south window and stairs (hitch) ──
const TB = 12 + G, TT = 38 + G
prism(ti, R.tower, TB, TT, ti, 0)
// south face: big grey window, set right of centre
onWall(win, [-34.9, -47.9], [26.3, -48.0], rectShape(25, 47, TB + 8, TT - 4), 0.08)
for (const [a, b] of [[[26.4, -22.0], [-34.7, -21.7]], [[26.3, -47.8], [26.4, -22.0]], [[-34.7, -21.7], [-34.9, -47.1]]] as [XY, XY][]) onWall(win, a, b, rectShape(6, 14, TT - 9, TT - 3), 0.08)
// the stairs: glass-and-steel drums bulging out of the south face (hitch)
function stair(c: XY, r: number, z0: number, z1: number) {
  smoothWall(steel, circle(c, r, 14), z0, z1)
  smoothWall(win, circle(c, r + 0.05, 14), z0 + (z1 - z0) * 0.3, z0 + (z1 - z0) * 0.7)
  // caps
  const top = circle(c, r, 14).map(([x, y]): V3 => [x, y, z1]), bot = circle(c, r, 14).map(([x, y]): V3 => [x, y, z0])
  steel.cap(top, true); steel.cap(bot, false)
}
stair([-14, -50.0], 3.4, TB + 10, TB + 17.5)
stair([17, -50.0], 3.0, TB - 7, TB + 9)

// ── Galleria Italia along Dundas Street ──
// The street line (OSM's outer edge), west to east and round the north-east corner.
const LINE: XY[] = [[-61.0, 41.8], [-50.3, 42.6], [-31.6, 43.4], [-4.8, 44.1], [26.6, 43.7], [52.6, 43.0], [69.5, 42.3], [74.5, 38.1], [83.0, 35.5], [91.4, 32.2], [96.4, 29.5], [100.7, 26.6]]
// Its section: [inset from the street line, z over the street], from the colonnade's head to the roof (bob2031; OSM's steps).
const SEC: [number, number][] = [[1.4, 4.5], [0.2, 8.5], [0, 11.5], [0.4, 14.5], [2.0, 17.3], [4.6, 19.4], [8.2, 20.2]]
const inward = (i: number): XY => {
  const a = LINE[Math.max(0, i - 1)], b = LINE[Math.min(LINE.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
}
// densify the line so the hull bows smoothly
const PTS: { p: XY; n: XY }[] = []
for (let i = 0; i < LINE.length - 1; i++) {
  const a = LINE[i], b = LINE[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / 6))
  const na = inward(i), nb = inward(i + 1)
  for (let j = 0; j < k; j++) {
    const t = j / k
    PTS.push({ p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], n: [na[0] + (nb[0] - na[0]) * t, na[1] + (nb[1] - na[1]) * t] })
  }
}
PTS.push({ p: LINE[LINE.length - 1], n: inward(LINE.length - 1) })
const at = (q: { p: XY; n: XY }, d: number, z: number): V3 => [q.p[0] + q.n[0] * d, q.p[1] + q.n[1] * d, z + G]
for (let i = 0; i < PTS.length - 1; i++) {
  const A = PTS[i], B = PTS[i + 1]
  for (let k = 0; k < SEC.length - 1; k++) {
    const [d0, z0] = SEC[k], [d1, z1] = SEC[k + 1]
    // outward face: wound to face away from the building (towards -n)
    win.quad(at(A, d0, z0), at(A, d1, z1), at(B, d1, z1), at(B, d0, z0))
  }
  // the fir soffit over the colonnade and the recessed lobby wall
  fir.quad(at(A, 8.5, 4.5), at(A, SEC[0][0], 4.5), at(B, SEC[0][0], 4.5), at(B, 8.5, 4.5))
  win.quad(at(A, 8.5, -G), at(A, 8.5, 4.5), at(B, 8.5, 4.5), at(B, 8.5, -G))
}
// the Douglas-fir ribs showing through the glass, every ~6 m, as bold flat strips
for (let i = 1; i < PTS.length - 1; i++) {
  const Q = PTS[i], t: XY = [-Q.n[1], Q.n[0]], w = 0.35
  for (let k = 0; k < SEC.length - 1; k++) {
    const [d0, z0] = SEC[k], [d1, z1] = SEC[k + 1]
    const p0 = at(Q, d0 - 0.06, z0), p1 = at(Q, d1 - 0.06, z1)
    const o = (p: V3, s: number): V3 => [p[0] + t[0] * w * s, p[1] + t[1] * w * s, p[2]]
    fir.quad(o(p0, -1), o(p1, -1), o(p1, 1), o(p0, 1))
  }
}
// columns under the overhang
for (let i = 1; i < PTS.length - 1; i += 2) {
  const Q = PTS[i], c: XY = [Q.p[0] + Q.n[0] * 4.5, Q.p[1] + Q.n[1] * 4.5]
  prism(wallP, circle(c, 0.5, 8), 0, 4.5 + G, null, 0)
}

await save('tor-art-gallery-of-ontario', 'Art Gallery of Ontario', [
  { part: wallP, material: finish('ago-wall', 0xdcdad3) },
  { part: ti, material: finish('ago-titanium', 0x74a6d8, 0.4) },
  { part: win, material: { ...PALETTE.window, color: 0x9fb6c8, roughness: 0.3 } },
  { part: fir, material: finish('ago-fir', 0xc08f5c) },
  { part: roof, material: PALETTE.roof },
  { part: steel, material: finish('ago-steel', 0xc9ced3, 0.4) },
], { height: TT, anchor: [43.653595, -79.39263], bearing: 343.5 }, 6500)
