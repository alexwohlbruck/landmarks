/**
 * Space Mountain, Magic Kingdom, Walt Disney World — procedural, CC0-1.0.
 * bun generators/wdw-space-mountain.ts
 *
 * Map frame: x east, y north, z up, metres. Origin at the catalog's anchor,
 * -81.5772341, 28.4191494 (the centre of the rings in OSM), on the lowest
 * ground under the model, 29.0 m NAVD88. Bearing 0. The heights in the code
 * are above the paving round the cone, 0.75 m higher; build() adds that.
 * The ride is indoors: no track.
 *
 * The white cone of 1975 with 72 ribs, of which every second one runs out over
 * the wall as a fin, but for a bay on the north and the PeopleMover's way in;
 * a level collar; a ring over it tilted 8 degrees; 16 spires; the five-bladed
 * mast; the low plant building at its foot; and, across the railway, the
 * building guests enter and leave by, with the name sign on its pylon. The
 * sign is lettered (this goes beyond STYLE.md's "Famous signs": it is the
 * ride's own).
 *
 * Measured, USGS lidar FL_Peninsular_FDEM_Orange_2018, flown 7 February 2019,
 * 11 points per m2 (public domain), heights over the paving:
 *  - the cone's axis, 0.8 m from the anchor; slope 30.0 degrees; eave 10.9 m;
 *  - 72 ribs 5 degrees apart, the first at bearing 0.5, 0.65 m wide and 1.3 m
 *    deep; 29 fins, their tips at r 54.4; none from 281 to 292, where the
 *    PeopleMover's roof runs in, nor from 322 to 12, where a flat roof reaches
 *    out over the wall instead;
 *  - the collar, r 19.24 m at 29.0 m; the ring, r 12.1 m, 33.8 m at its middle,
 *    its high side at bearing 26; the crown's cone between them;
 *  - which ribs carry spires: pairs at 5.5, 60.5, 115.5, 255.5 and 310.5 and
 *    the next rib, three at 185.5, 195.5 and 205.5, and three on the ring at
 *    355.5, 10.5 and 25.5; the mast's place and its five light rods;
 *  - the eave's lip, the ledge, the plant building and its sloping side; the
 *    entrance's roofs, 6.6, 7.85 and 11.5 m; and a ring of points round OSM's
 *    planter that is the sign's case.
 * From photos, through cameras fitted to those points: the spires' tips (32.75
 * and 33.05 m on the pairs; 34.85, 36.05 and 37.4; 40.7, 42.1 and 43.8; two to
 * four photos agree within 0.3 m), the mast's tip, 55.25 m (55.24 and 55.28),
 * its blades' tops, 48.4 m, the wall's bands, the sign (letters' face 2.2 m
 * wide, needle 16.75 m). Over the lowest ground the mast ends at 56.0 m; the
 * height usually quoted is 183 ft (55.8 m).
 * OSM: ways 296326388, 1106733762 and 1106733754 for the low buildings' plans,
 * 296332550 for the sign's planter.
 *
 * What stands today: the newest open photos of the building with a sure date
 * are Steven Miller's of 31 August 2021 (crown, spires, mast and sign as here).
 * The USGS aerial, taken after TRON's canopy went up, shows the same cone, fins
 * and roofs. No open daylight photo of the wall or the sign from 2022 or later
 * was found, so today's paint is unknown. Hassan Alnassir's photo is dated 3
 * April 2026 on Flickr but carries no camera data, and TRON's canopy cannot be
 * seen in it: it is probably older, and is not used as proof.
 *
 * Photos (evidence):
 *  - Theme Park Tourist (CC BY 2.0, Commons): "Space Mountain (23062420779)",
 *    2015, the entrance and sign; "(23330953531)", 2015, from the south;
 *    "(29201860635)", 2016, from the PeopleMover over the plaza;
 *  - Benjamin D. Esham, "Magic Kingdom Space Mountain.jpg", 2005 (CC BY-SA
 *    4.0): crown, ribs and mast from the north-west;
 *  - Raman Patel, "Space Mountain, from Mono Rail" (CC BY 3.0): the wall, fins
 *    and mast from the south-south-east;
 *  - Evan Wohrman, 2018 (CC BY-SA 2.0): north-west side, the panels' blue;
 *  - Jeremy Thompson, flickr 8209375351, 2012 (CC BY 2.0): the letters;
 *  - Steven Miller, flickr 18086360064 (2015) and 51460032967 (2021), CC BY 2.0;
 *  - Night: Mttbme, January 2012 (CC BY-SA 3.0).
 *
 * Night: photos show the cone washed all round in blue, green, violet or plain
 * light, the crown and mast lit, green letters and a blue tube under the case.
 * The map's floodlight is warm white only, so the coloured light cannot be shown.
 *
 * The PeopleMover runs through the building: its roof meets the eave at bearing
 * 287, and an open strip in the upper wall from there to 250 shows its cars.
 * The strip is modelled; the beamway and its roof stay in OSM, as do the shop
 * under the vault (Tomorrowland Launch Depot) and the canopy at the entrance.
 *
 * Estimated: the lower wall's radius and the fins' feet, which bushes hide; the
 * wall under the north bay (backstage, no photo); the mast's blades below the
 * ring's lip; the entrance's walls and doors under the eave, dark in every
 * photo. Left out: queue signs, a small copy of the name by the door, lamp
 * posts, roof safety lines.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { bar, bearings, blade, block, face, inset, off, polar, revolve, rib, sheet, wall } from './dlr-space-mountain'

type XY = [number, number]
const DEG = Math.PI / 180
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (t: number) => Math.max(0, Math.min(1, t))

// ---------------------------------------------------------------------------
// Measured. Heights above 29.75 m NAVD88, the paving round the cone.

const PAVING = 0.75 // how far that paving lies over the lowest ground under the model, 29.0 m
const C: XY = [0.67, -0.4] // the cone's axis, 0.8 m from the catalog anchor
const cone = (r: number) => 37.14 - 0.5773 * r
const crest = (r: number) => cone(r) + 1.3
const RIBS = Array.from({ length: 72 }, (_, k) => 0.5 + 5 * k)
/** Every second rib runs out over the wall as a fin, but for the PeopleMover's way in and the bay on the north. */
const FINS = RIBS.filter((b) => (b - 0.5) % 10 === 0 && ((b > 20 && b < 272) || (b > 300 && b < 322)))
const collarR = (b: number) => off([-0.35, -0.78], 19.24, b), COLLAR = 29.02
const ringR = (b: number) => off([-0.22, -0.46], 12.09, b), innerR = (b: number) => off([-0.56, -1.16], 9.31, b)
const ringZ = (b: number, r: number) => 0.0618 * r * Math.sin(b * DEG) + 0.1266 * r * Math.cos(b * DEG) + 33.78
// The crown's own steep cone, from the collar up into the tilted ring.
const DRUM = 14.5, drumZ = (r: number) => 29.05 + 1.08 * (DRUM - r)
const LIP = 0.2
/** Where the tilted ring's soffit, falling inward at 0.7 in 1, meets the crown's cone. */
function soffit(b: number): XY {
  const r = ringR(b), z = ringZ(b, r) - LIP, q = Math.min(r - 0.05, (drumZ(0) - z + 0.7 * r) / 1.78)
  return [q, Math.min(z, drumZ(q))]
}
function crown(b: number): XY[] {
  const R = collarR(b), r = ringR(b), z = ringZ(b, r), i = innerR(b)
  return [[17.2, cone(17.2)], [R, COLLAR - LIP], [R, COLLAR], [DRUM, COLLAR], soffit(b), [r, z - LIP], [r, z], [i, ringZ(b, i)], [i, COLLAR], [0, COLLAR]]
}

/** Spires: bearing and tip. On the collar, then on the tilted ring. */
const SPIRES: [number, number][] = [5.5, 10.5, 60.5, 65.5, 115.5, 120.5, 255.5, 260.5, 310.5, 315.5].map((b) => [b, b > 250 && b < 300 ? 33.05 : 32.75] as [number, number])
SPIRES.push([205.5, 34.85], [195.5, 36.05], [185.5, 37.4])
const HIGH: [number, number][] = [[355.5, 40.7], [10.5, 42.1], [25.5, 43.8]]
const MAST: XY = [C[0] + 2.82, C[1] + 6.07], LEGS = [62, 134, 206, 278, 350]

// The bay on the north, whose flat roof reaches over the wall, and the open
// strip on the west behind which the PeopleMover runs inside the wall.
const BAY0 = 322, BAY1 = 372.5, OPEN0 = 250.5, OPEN1 = 294

// The entrance building, about the anchor: OSM way/296326388 and its parts.
const FRONT: XY[] = [[-90.6, -28.88], [-92.64, -27.89], [-95, -32.83], [-94.59, -34.16], [-92.77, -37.89], [-91.18, -41.09], [-86.69, -43.21], [-78.58, -47.08], [-71.98, -45.95], [-63.47, -42.56], [-63.37, -36.9], [-60.91, -36.95]]
const SOUTH: XY[] = [...FRONT, [-60.65, -18.3], [-61.4, -15.6], [-70.2, -16.68], [-77.73, -19.24], [-78.18, -21.12], [-88.6, -24.72]]
const NORTH: XY[] = [[-61.4, -15.6], [-61, 12.7], [-80.5, 12.75], [-80.4, 3.24], [-76.09, 1.16], [-81.84, -10.73], [-70.33, -9.73], [-70.19, -16.68]]
const BLOCK: XY[] = [[-81.84, -10.73], [-88.6, -24.72], [-78.18, -21.12], [-77.73, -19.24], [-70.19, -16.68], [-70.33, -9.73]]
const TERRACE: XY[] = [[-88.9, -27.4], [-91.8, -30.9], [-91.1, -35.4], [-86.3, -38.9], [-71.3, -33.4], [-66.3, -31.9], [-66.3, -29.4], [-68.3, -24.4], [-72.3, -21.7], [-77.3, -20.6]]
// The low plant building between the cone and the railway: way/1106733754.
const WING: XY[] = [[-55.65, 12.51], [-52.9, 12.22], [-51.64, 11.62], [-52.76, 4.05], [-52.8, -3.38], [-51.75, -10.92], [-49.68, -18.12], [-46.57, -25.02], [-42.56, -31.36], [-37.73, -37.01], [-34, -40.45], [-30.63, -43.06], [-36.54, -47.22], [-55.08, -28.48], [-55.16, -22.89]]
const ccw = (q: XY[]) => q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? q : [...q].reverse()

// ---------------------------------------------------------------------------
// The name sign: outlines of the letters' faces, traced in pixels off the
// photo of 2012 (x right, y down) and levelled.

const LETTERS: XY[][] = [
  [[500, 98], [418, 102], [385, 145], [372, 200], [385, 250], [410, 300], [412, 345], [395, 385], [380, 405], [460, 400], [478, 360], [478, 310], [465, 265], [440, 220], [432, 180], [445, 145], [470, 118]], // S
  [[500, 98], [553, 98], [553, 402], [500, 402]], // P, its stem
  [[635, 402], [686, 402], [718, 282], [744, 402], [800, 402], [723, 62]], // A
  [[968, 92], [885, 92], [835, 130], [800, 185], [790, 235], [802, 300], [835, 350], [870, 390], [990, 384], [960, 378], [905, 350], [872, 310], [855, 260], [855, 225], [880, 175], [925, 130]], // C
  [[965, 88], [1112, 80], [1112, 130], [1028, 133], [1028, 203], [1112, 205], [1112, 253], [1028, 256], [1028, 330], [1100, 332], [1100, 378], [1000, 385], [975, 365], [965, 330], [965, 258], [935, 255], [890, 207], [965, 205]], // E
  [[65, 405], [1460, 360], [1460, 385], [65, 432]], // the bar
  [[78, 775], [170, 452], [210, 580], [253, 452], [335, 770], [270, 772], [245, 655], [204, 815], [165, 655], [138, 775]], // M
  [[522, 475], [585, 475], [585, 700], [600, 728], [613, 700], [613, 472], [675, 472], [675, 690], [660, 740], [635, 765], [600, 773], [560, 765], [533, 740], [522, 690]], // U
  [[707, 440], [800, 560], [800, 468], [1018, 458], [1018, 512], [975, 513], [975, 755], [912, 757], [912, 513], [860, 515], [860, 760], [800, 762], [800, 638], [765, 600], [765, 762], [707, 765]], // N and T in one
  [[980, 755], [1073, 420], [1165, 750], [1103, 752], [1073, 625], [1035, 755]], // A, open below
  [[1173, 455], [1237, 452], [1237, 750], [1173, 752]], // I
  [[1283, 437], [1378, 540], [1378, 450], [1438, 448], [1438, 745], [1375, 747], [1375, 640], [1342, 590], [1342, 750], [1281, 752]], // N
]
/** Letters drawn as a band between an outer and an inner line: the P's bowl and the O. */
const BANDS: [XY[], XY[]][] = [
  [[[553, 100], [615, 135], [645, 180], [650, 225], [630, 280], [590, 325], [553, 350]], [[553, 165], [572, 178], [590, 205], [594, 228], [588, 258], [573, 285], [553, 300]]],
  [[[413, 468], [365, 482], [340, 520], [337, 620], [340, 725], [365, 766], [413, 778], [465, 766], [487, 725], [490, 620], [487, 520], [465, 482], [413, 468]], [[413, 518], [401, 525], [397, 545], [397, 620], [397, 705], [402, 725], [413, 732], [425, 725], [430, 705], [430, 620], [430, 545], [425, 525], [413, 518]]],
]
const level = ([x, y]: XY): XY => [x - 758, 607 - y - 0.0275 * (x - 758)]

type Name = 'white' | 'shell' | 'blue' | 'slate' | 'steel' | 'green' | 'shade' | 'case' | 'tube' | 'siding' | 'lime'
const NAMES: Name[] = ['white', 'shell', 'blue', 'slate', 'steel', 'green', 'shade', 'case', 'tube', 'siding', 'lime']

function build(fine: boolean) {
  const P = Object.fromEntries(NAMES.map((k) => [k, new Part()])) as Record<Name, Part>
  if (!fine) { P.shade = P.slate; P.case = P.steel; P.siding = P.slate }
  const { white, shell, blue } = P

  // --- the cone, flat between ribs, and its eave with a gutter behind the lip
  const step = fine ? 5 : 10, around = (a: number, b: number) => { const q = [a]; for (let v = Math.floor((a - 0.5) / step + 1.0001) * step + 0.5; v < b - 1e-6; v += step) q.push(v); return [...q, b] }
  revolve([white, white, shell], C, around(0.5, 360.5), () => [[47.4, 10.1], [47.4, 10.87], [45.5, 10.87], [17.2, cone(17.2)]], true)
  for (const b of RIBS) rib(white, C, b, [47.4, crest(47.4)], [18.3, crest(18.3)], 1.35, 1.35, 0.65, 0.65)
  // the wall in two storeys: a lip, a band of blue panels, a ledge, a sloping soffit, panels again
  const lower: XY[] = [[48.5, 0], [48.5, 4.85], [52.5, 6.45], [52.5, 7.06], [49.3, 7.06], [49.3, 8.95], [50.4, 8.95], [50.4, 9.55], [48.7, 10.3], [47.4, 10.1]]
  const storeys = (band: Part) => [blue, shell, white, white, band, shell, white, white, white]
  revolve(storeys(blue), C, around(BAY1 - 360, OPEN0), () => lower, true)
  revolve(storeys(P.shade), C, around(OPEN0, OPEN1), () => lower, true)
  revolve(storeys(blue), C, around(OPEN1, BAY0), () => lower, true)
  const bay: XY[] = [[51.9, 0], [51.9, 9.35], [52.4, 9.35], [52.4, 10.3], [51, 10.05], [47.4, 10.05]]
  revolve([blue, shell, white, white, white], C, around(BAY0, BAY1), () => bay, true)
  for (const [b, s] of [[BAY0, 1], [BAY1, -1]]) {
    const q = ([[48.4, 0], [51.9, 0], [51.9, 9.35], [52.4, 9.35], [52.4, 10.3], [51, 10.05], [48.4, 10.05]] as XY[]).map(([r, z]) => polar(C, b, r, z))
    for (let k = 1; k < 6; k++) if (s < 0) face(white, q[0], q[k], q[k + 1], q[0]); else face(white, q[0], q[k + 1], q[k], q[0])
  }

  // --- the fins: ribs carried out past the wall, round a blunt nose and back to the ground
  {
    const outer: XY[] = fine ? [[47.2, crest(47.2)], [48.7, 11], [54, 8.3], [54.4, 7.8], [54.2, 7.15], [49.8, 2.4], [49.5, 0]] : [[47.2, crest(47.2)], [48.7, 11], [54.3, 8], [49.8, 2.4], [49.5, 0]]
    const inner: XY[] = fine ? [[47.2, 9.9], [48.4, 9.5], [48.4, 8.4], [48.4, 7.8], [48.4, 7.1], [48.4, 2.4], [48.4, 0]] : [[47.2, 9.9], [48.4, 9.5], [48.4, 8], [48.4, 2.4], [48.4, 0]]
    for (const b of FINS) {
      const at = ([r, z]: XY, s: number): V3 => { const q = polar(C, b, r, z); return [q[0] + s * Math.cos(b * DEG), q[1] - s * Math.sin(b * DEG), z] }, w = 0.34
      for (let k = 0; k < outer.length - 1; k++) {
        const a = outer[k], d = outer[k + 1], i = inner[k], j = inner[k + 1]
        face(white, at(a, w), at(d, w), at(d, -w), at(a, -w))
        face(white, at(i, w), at(j, w), at(d, w), at(a, w))
        face(white, at(a, -w), at(d, -w), at(j, -w), at(i, -w))
      }
    }
  }

  // --- the collar, the crown's ribbed cone and the tilted ring over it ------
  revolve([shell, white, white, shell, shell, white, white, shell, shell], C, bearings(0, 360, fine ? 72 : 36), crown)
  for (const b of RIBS) {
    if (!fine && (b - 0.5) % 10) continue
    const s = soffit(b), w = fine ? 0.24 : 0.34
    if (s[0] < DRUM - 0.4) rib(white, C, b, [DRUM + 0.1, COLLAR + 0.45], [s[0] + 0.1, s[1] + 0.55], 0.5, 0.6, w, w)
  }
  // plant on the roof inside the ring
  revolve([white, shell, white], C, bearings(75, 215, fine ? 10 : 5), () => [[7.8, COLLAR], [7.8, 31.6], [4.8, 31.6], [4.8, COLLAR]])
  for (const [b, s] of [[75, 1], [215, -1]]) { const q = ([[4.8, COLLAR], [7.8, COLLAR], [7.8, 31.6], [4.8, 31.6]] as XY[]).map(([r, z]) => polar(C, b, r, z)); if (s < 0) face(white, q[0], q[1], q[2], q[3]); else face(white, q[3], q[2], q[1], q[0]) }

  // --- the spires -----------------------------------------------------------
  type L = [number, number, number, number]
  const maybe = (...q: L[]) => fine ? q : []
  for (const [b, tip] of SPIRES) {
    const R = collarR(b), h = tip - COLLAR, knee = tip - 0.42 * h
    blade(white, C, b, [
      [crest(R + 2), R - 1.6, R + 2, 0.66], ...maybe([crest(R + 2) + 1, R - 1.6, R + 1.05, 0.66], [crest(R + 2) + 1.9, R - 1.6, R + 0.6, 0.62]), [COLLAR, R - 0.95, R + 0.4, 0.56],
      [knee, R - 0.45, R + 0.32, 0.46], ...maybe([knee + 0.45, R - 0.18, R + 0.3, 0.42]), [tip, R + 0.12, R + 0.24, 0.12],
    ])
  }
  for (const [b, tip] of HIGH) {
    const R = ringR(b), z = ringZ(b, R), h = tip - z, knee = tip - 0.42 * h
    blade(white, C, b, [
      [COLLAR, 10.5, R + 0.95, 0.66], [z, R - 1.6, R + 0.45, 0.6], ...maybe([z + 0.7, R - 1.15, R + 0.42, 0.56]),
      [knee, R - 0.8, R + 0.3, 0.48], ...maybe([knee + 0.6, R - 0.42, R + 0.28, 0.44]), [tip, R - 0.02, R + 0.12, 0.12],
    ])
  }

  // --- the mast: five leaning blades, five light rods held off them on arms --
  for (const b of LEGS) {
    blade(white, MAST, b, [[COLLAR, 2.1, 2.9, 0.5], [35.4, 1.3, 2.45, 0.5], [38.2, 0.4, 1.36, 0.46], [48.4, 0.14, 0.52, 0.3]])
    if (!fine) continue
    const at = (r: number, z: number) => polar(MAST, b, r, z)
    bar(P.steel, at(1.62, 36.4), at(1.62, 50), 0.1)
    for (const [z, r] of [[41.6, 1], [43.6, 0.9], [48.2, 0.5]]) bar(white, at(r - 0.1, z), at(1.66, z + 0.25), 0.2)
  }
  bar(white, [MAST[0], MAST[1], fine ? 47.5 : 48.2], [MAST[0], MAST[1], 55.25], fine ? 0.18 : 0.26, true)
  if (fine) {
    bar(white, [MAST[0] + 0.2, MAST[1], 47.5], [MAST[0] + 0.2, MAST[1], 53], 0.12, true)
    bar(white, [MAST[0], MAST[1], 54.5], [MAST[0] - 0.55, MAST[1] + 0.2, 54.75], 0.12, true)
    bar(white, [MAST[0] + 0.2, MAST[1], 52.95], [MAST[0] + 0.7, MAST[1] - 0.2, 52.8], 0.12, true)
  }

  // --- the plant building at the cone's foot --------------------------------
  {
    // its side to the railway leans back, from the outline's edge up to the roof
    const edge = WING.slice(11), side: XY[] = [edge[1], edge[2], edge[3], WING[0]], lip = inset(side, 2.1), low = 2.9
    const roof = [...WING.slice(1, 12), ...lip]
    sheet(white, roof, 4.95)
    for (let i = 1; i < 11; i++) wall(shell, WING[i + 1], WING[i], 0, 4.95)
    for (let i = 0; i < 3; i++) { const p = side[i], q = side[i + 1]; wall(shell, q, p, 0, low); face(shell, [...q, low], [...p, low], [...lip[i], 4.95], [...lip[i + 1], 4.95]) }
    wall(shell, side[0], edge[0], 0, low, low); face(shell, [...side[0], low], [...edge[0], low], [...edge[0], 4.95], [...lip[0], 4.95])
    wall(shell, WING[1], side[3], 0, low); face(shell, [...WING[1], low], [...side[3], low], [...lip[3], 4.95], [...WING[1], 4.95])
  }

  entrance(P, fine)
  marquee(P, fine)
  // stand it on y = 0, the lowest ground under it; walls still reach the ground
  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += PAVING
  return P
}

/** The building guests go in by, across the railway from the cone. */
function entrance(P: Record<Name, Part>, fine: boolean) {
  const { white, shell, slate, lime } = P, LOW = 6.62, HIGH_ROOF = 7.85, LINE = 0.11
  block(shell, ccw(NORTH), 0, HIGH_ROOF, white)
  // the corrugated blue block by the shop's vault
  const box = ccw(BLOCK)
  if (!fine) block(slate, box, 0, 11.5, white)
  else {
    sheet(white, box, 11.5)
    const out = inset([box[box.length - 1], ...box, box[0]], 0.14).slice(1, -1), h = (11.5 - LOW) / 6
    box.forEach((a, i) => {
      const j = (i + 1) % box.length, b = box[j], A = out[i], B = out[j]
      wall(P.siding, a, b, 0, LOW)
      for (let k = 0; k < 6; k++) {
        const z = LOW + k * h
        face(P.siding, [...a, z], [...b, z], [...B, z + h * 0.3], [...A, z + h * 0.3])
        face(P.siding, [...A, z + h * 0.3], [...B, z + h * 0.3], [...B, z + h * 0.7], [...A, z + h * 0.7])
        face(P.siding, [...A, z + h * 0.7], [...B, z + h * 0.7], [...b, z + h], [...a, z + h])
      }
    })
  }
  // the front half: a wide low roof stepping up to a terrace, over a deep eave
  const roof = ccw(SOUTH)
  sheet(white, roof, LOW)
  sheet(white, TERRACE, HIGH_ROOF)
  // its sloping foot: wide to the plaza, tight against the shop and the block behind
  const spread = [0.25, 0.8, 0.9, 1, 1, 1, 1, 0.5, 0.3, 0.2]
  const foot = inset([TERRACE[TERRACE.length - 1], ...TERRACE, TERRACE[0]], 2.6).slice(1, -1).map((p, i): XY => [mix(TERRACE[i][0], p[0], spread[i]), mix(TERRACE[i][1], p[1], spread[i])])
  TERRACE.forEach((a, i) => { const j = (i + 1) % TERRACE.length; face(white, [...foot[i], LOW], [...foot[j], LOW], [...TERRACE[j], HIGH_ROOF], [...a, HIGH_ROOF]) })
  const back = inset(FRONT, -3), n = FRONT.length
  for (let i = 0; i < n - 1; i++) {
    const a = FRONT[i], b = FRONT[i + 1], c = back[i], d = back[i + 1]
    wall(white, a, b, LOW - 0.2, LOW)
    if (fine) { wall(lime, a, b, LOW - 0.2 - LINE, LOW - 0.2); wall(slate, a, b, 5.65 + LINE, LOW - 0.2 - LINE); wall(lime, a, b, 5.65, 5.65 + LINE) }
    else { wall(lime, a, b, LOW - 0.36, LOW - 0.2); wall(slate, a, b, 5.65, LOW - 0.36) }
    face(shell, [...b, 5.65], [...a, 5.65], [...c, 5.65], [...d, 5.65])
    wall(slate, c, d, 0, 5.65)
  }
  // the two ways in, dark under the eave
  for (const [f, w] of [[[-94.8, -33.5], 2.6], [[-93.7, -36], 2.2]] as [XY, number][]) {
    const i = f[1] > -34 ? 2 : 3, a = back[i], b = back[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], o: XY = [u[1] * 0.04, -u[0] * 0.04], h = Math.min(w, l * 0.8) / 2, m: XY = [(a[0] + b[0]) / 2 + o[0], (a[1] + b[1]) / 2 + o[1]]
    if (fine) wall(P.shade, [m[0] - u[0] * h, m[1] - u[1] * h], [m[0] + u[0] * h, m[1] + u[1] * h], 2.6, 5.1)
  }
  // the side to the railway, and the short wall by the shop
  wall(shell, back[n - 1], [-60.65, -18.3], 0, LOW); wall(shell, FRONT[n - 1], back[n - 1], 5.65, LOW); wall(shell, [-60.65, -18.3], [-61.4, -15.6], 0, LOW)
    wall(shell, [-88.6, -24.72], [-90.6, -28.88], 0, LOW); wall(shell, [-90.6, -28.88], back[0], 0, 5.65)
}

/** The name sign: a steel case hung on three leaning tubes, the letters on its front. */
function marquee(P: Record<Name, Part>, fine: boolean) {
  const O: XY = [-96.85, -38.85], F = 249 // the sign faces the plaza
  const n: XY = [Math.sin(F * DEG), Math.cos(F * DEG)], u: XY = [n[1], -n[0]].map((v) => -v) as XY // reader's right, seen from in front
  const q = (s: number, z: number, o: number): V3 => [O[0] + u[0] * s + n[0] * o, O[1] + u[1] * s + n[1] * o, z]
  const Z0 = 6.25, Z1 = 6.92, D = 1.3
  // the case in plan: a flat front, then round behind; open underneath, with a skirt
  const plan: XY[] = [[-1.22, D], ...bearings(-60, -300, fine ? 14 : 8).map((b): XY => [1.57 * Math.sin(b * DEG), 1.45 * Math.cos(b * DEG)]), [1.22, D]]
  const m = plan.length, ring = (z0: number, z1: number, k: number, p: Part, turn = false) => plan.forEach((a, i) => { const b = plan[(i + 1) % m], v = [q(a[0] * k, z0, a[1] * k), q(b[0] * k, z0, b[1] * k), q(b[0] * k, z1, b[1] * k), q(a[0] * k, z1, a[1] * k)]; if (turn) face(p, v[0], v[1], v[2], v[3]); else face(p, v[3], v[2], v[1], v[0]) })
  ring(Z0, Z1, 1, P.case)
  for (let i = 1; i < m - 1; i++) { const a = plan[0], b = plan[i], c = plan[i + 1]; face(P.case, q(a[0], Z1, a[1]), q(c[0], Z1, c[1]), q(b[0], Z1, b[1]), q(a[0], Z1, a[1])); face(P.case, q(a[0], Z0, a[1]), q(b[0], Z0, b[1]), q(c[0], Z0, c[1]), q(a[0], Z0, a[1])) }
  if (fine) {
    ring(Z0 - 0.22, Z0, 0.93, P.case); ring(Z0 - 0.22, Z0, 0.88, P.case, true)
    ring(Z0 - 0.01, Z0 + 0.03, 1.015, P.tube)
    // three riveted hoops round each end
    for (const z of [6.4, 6.58, 6.76]) for (const s of [1, -1]) {
      const arc = bearings(68, 112, 3).map((b): XY => [s * 1.57 * Math.sin(b * DEG), 1.45 * Math.cos(b * DEG)])
      for (let i = 0; i < 3; i++) bar(P.steel, q(arc[i][0] * 1.04, z, arc[i][1] * 1.04), q(arc[i + 1][0] * 1.04, z, arc[i + 1][1] * 1.04), 0.1, true)
    }
  }
  // the letters, standing off the case
  const K = 0.00158, T = fine ? 0.16 : 0.06, zm = 6.65
  const at = (v: XY, o: number) => { const [x, y] = level(v); return q(x * K, zm + y * K, D + o) }
  const rear = fine ? P.shade : P.steel, freeStanding = 6 // SPACE and the bar rise over the case: close their backs
  LETTERS.forEach((L, n) => {
    const flat = new Part(), pts = L.map(level); sheet(flat, pts, 0)
    const w = flat.pos
    for (let i = 0; i < w.length; i += 9) { const v = [0, 3, 6].map((k) => q(w[i + k] * K, zm - w[i + k + 2] * K, D + T)); face(P.green, v[0], v[1], v[2], v[0]); if (n < freeStanding) { const u = [0, 3, 6].map((k) => q(w[i + k] * K, zm - w[i + k + 2] * K, D + 0.02)); face(rear, u[2], u[1], u[0], u[2]) } }
    if (fine) { const g = ccw(pts); g.forEach((a, i) => { const b = g[(i + 1) % g.length], r = (s: XY, o: number) => q(s[0] * K, zm + s[1] * K, D + o); face(P.shade, r(a, 0.02), r(b, 0.02), r(b, T), r(a, T)) }) }
  })
  for (const [A, B] of BANDS) for (let i = 0; i < A.length - 1; i++) {
    const cw = A === BANDS[1][0], v = [at(A[i], T), at(A[i + 1], T), at(B[i + 1], T), at(B[i], T)]
    if (cw) face(P.green, v[0], v[1], v[2], v[3]); else { face(P.green, v[3], v[2], v[1], v[0]); face(rear, at(A[i], 0.02), at(A[i + 1], 0.02), at(B[i + 1], 0.02), at(B[i], 0.02)) }
    if (fine) { const g = (a: XY, b: XY) => face(P.shade, at(a, 0.02), at(b, 0.02), at(b, T), at(a, T)); if (cw) { g(A[i], A[i + 1]); g(B[i + 1], B[i]) } else { g(A[i + 1], A[i]); g(B[i], B[i + 1]) } }
  }
  // the pylon: three tubes leaning together, a three-sided fin block and a needle
  const tri = (r: number, k: number): XY => [r * Math.sin(k * 120 * DEG), r * Math.cos(k * 120 * DEG)]
  const W = fine ? 0.18 : 0.26
  for (let k = 0; k < 3; k++) {
    const a = tri(1.15, k), b = tri(0.6, k), c = tri(0.35, k)
    bar(P.steel, q(a[0], 2.4, a[1]), q(b[0], 5.75, b[1]), W)
    const j: XY = [mix(b[0], c[0], 0.58), mix(b[1], c[1], 0.58)]
    if (fine) { bar(P.steel, q(b[0], 5.75, b[1]), q(j[0], 10.2, j[1]), W, true); bar(P.steel, q(j[0], 10.2, j[1]), q(c[0], 13.35, c[1]), 0.13, true) } else bar(P.steel, q(b[0], 5.75, b[1]), q(c[0], 13.35, c[1]), W, true)
    if (!fine) continue
    const d = tri(0.38, k), e = tri(0.38, (k + 1) % 3), f = tri(0.12, k)
    for (const s of [1, -1]) { const v = [q(f[0], 11.7, f[1]), q(d[0], 11.7, d[1]), q(d[0], 12.95, d[1]), q(f[0], 12.95, f[1])]; if (s > 0) face(P.steel, v[0], v[1], v[2], v[3]); else face(P.steel, v[3], v[2], v[1], v[0]) }
    face(P.steel, q(0, 11.62, 0), q(d[0], 11.62, d[1]), q(e[0], 11.62, e[1]), q(0, 11.62, 0)); face(P.steel, q(0, 11.62, 0), q(e[0], 11.62, e[1]), q(d[0], 11.62, d[1]), q(0, 11.62, 0))
  }
  bar(P.steel, q(0, 11.6, 0), q(0, 14.75, 0), fine ? 0.26 : 0.34, true)
  bar(P.steel, q(0, 14.75, 0), q(0, 16.75, 0), fine ? 0.1 : 0.16, true)
  if (fine) for (const [z, s] of [[16.55, -1], [15.85, 1]]) { const v = [q(0, z, 0), q(0.42 * s, z + 0.1, 0), q(0.05 * s, z - 0.4, 0)]; face(P.steel, v[0], v[1], v[2], v[0]); face(P.steel, v[2], v[1], v[0], v[2]) }
  // its planter's kerb
  block(P.shell, ccw([[-99.18, -39.62], [-95.24, -40.36], [-94.37, -39.4], [-95.53, -35.2], [-96.95, -34.99], [-99.72, -38.19]]), 0, 3.35)
}

// ---------------------------------------------------------------------------
// Night: photos show the whole cone washed with light from its foot, on every
// side, fading upward, and the crown, spires and mast lit again from the collar.

function lit(p: V3, n: V3) {
  const x = p[0] - C[0], y = p[1] - C[1], r = Math.hypot(x, y), z = p[2] - PAVING
  if (r > 47.6 || z < 9.8) return 0
  if (Math.hypot(p[0] - MAST[0], p[1] - MAST[1]) < 3 && z > 32) return clamp(0.95 - (z - 34) / 30)
  if (z < COLLAR - 1.9) return mix(0.85, 0.3, clamp((z - 10) / 17))
  return n[2] > 0.95 ? 0.15 : 0.85 - clamp((z - 30) / 14) * 0.45
}

const COLOURS: Record<Name, MaterialSpec> = {
  white: { ...finish('space-white', 0xf5f4ee), floodlight: lit },
  shell: { ...finish('space-shell', 0xe4e3dc), floodlight: lit },
  blue: finish('space-blue', 0x9dbfd8),
  slate: finish('space-slate', 0x4f6a84),
  steel: finish('space-steel', 0x9aa1a8),
  green: finish('neon-space-green', 0x8fd447),
  shade: finish('space-shade', 0x39424e),
  case: finish('space-stainless', 0xb9bec3, 0.35, 1),
  tube: finish('neon-space-blue', 0x4a7be0),
  siding: finish('space-siding', 0x6585a3),
  lime: finish('space-lime', 0x9cc94f),
}

for (const fine of [false, true]) {
  const P = build(fine), seen = new Set<Part>()
  const parts = NAMES.filter((k) => P[k].triangles && !seen.has(P[k]) && seen.add(P[k])).map((k) => ({ part: P[k], material: COLOURS[k] }))
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0), cap = fine ? 20000 : 5000
  if (triangles > cap) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Space Mountain', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 56,
  })
  if (glb.length > (fine ? 1_500_000 : 250_000)) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/wdw-space-mountain${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
}
