/**
 * Grand Hyatt San Francisco, 345 Stockton Street (Skidmore, Owings &
 * Merrill, 1972, opened as the Hyatt on Union Square): procedural, CC0-1.0.
 *   bun generators/sf-grand-hyatt.ts   (writes the low and the detail model)
 *
 * The cream concrete slab half a block north of Union Square: 36 storeys of
 * guest rooms behind a grid of deep concrete fins and floor bands, held
 * between four solid corner piers that rise past the top floor; under the
 * roof a sloping band of glass and a row of tall louvred openings; at the
 * foot a colonnade of tall piers round a recessed glass lobby. South of it
 * the hotel's brick plaza steps down to Stockton Street round Ruth Asawa's
 * bronze San Francisco fountain (1973).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 351 (the
 * downtown grid), so +y faces Sutter, -y the plaza and Post Street, +x
 * Stockton. Origin: the centroid of OSM way/32863494. z = 0 is the lowest
 * ground under the model, Stockton's sidewalk at the plaza's south-east
 * corner; the tower's south-east corner stands 1.0 m up, its north-east 3.2,
 * its north-west 5.0, and the plaza 2.85.
 *
 * Measured, USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight), model z:
 * - plan 29.0 x 41.6 m (OSM gives 28.3 x 40.9 m; the lidar's roof edge
 *   stands 1.4 m further east, which is used);
 * - the corner piers' tops 132.2, the roof inside them 131.4, the faces'
 *   tops between the piers 125.9 (the foot of a sloping glass strip; drawn
 *   at 129.0, 2.4 m tall, as Dead.rabbit's raised view shows it over the
 *   louvred openings), a plant room in the middle to 135.5;
 * - the corner piers about 6.4 m along the short faces and 5.5 m along the
 *   long ones (where the lidar roof steps);
 * - the plaza level 2.85, Stockton's sidewalk 0.5 to 1.0 along it.
 *   The lidar puts the roof 128 m above Stockton; Wikipedia gives 108 m and
 *   OSM height=94. Its neighbours measure true in the same flight (450 Sutter
 *   105 m, published 105 m), so the lidar is used.
 * Estimated from the photos (scaled on the lidar heights and the plan):
 * - 4 bays on the short faces and 7 on the long, on 4.05 and 4.37 m;
 * - 32 guest floors from 14.5 to 118.5 (3.25 m), the louvred floors over
 *   them, the colonnade 13.5 m tall with the lobby 2.5 m back;
 * - the fins 1.2 m wide and 0.6 m deep, the floor bands 1.3 m, so the
 *   faces are a little under half glass, as they read in the photos;
 * - the plaza, its steps and the fountain (4.4 m across, NAIP and Another
 *   Believer's photo).
 * Published: SOM 1972, 36 storeys, 660 rooms (Wikipedia, "Grand Hyatt San
 *   Francisco"); Asawa's fountain, bronze, 1973.
 * Colours: the precast concrete from the daylight photos, cream #e7decf;
 *   the plaza's red brick; the fountain's green bronze (patina).
 * Night: the room windows glow (`window`), the lobby glazing is `entrance`.
 * The low model groups the windows two floors to a panel per bay; the
 * detail model draws every fin and floor band proud of the glass.
 * Left out: the "GRAND HYATT" letters on the south-east pier (1 m high), the
 *   balcony rails, the plaza's planters and tables, the flagpoles.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 * - "Grand Hyatt San Francisco from Union Square.jpg", Supercarwaar, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Grand_Hyatt_San_Francisco_from_Union_Square.jpg
 * - "Grand Hyatt San Francisco 2021.jpg", Dead.rabbit, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Grand_Hyatt_San_Francisco_2021.jpg
 * - "Grand Hyatt San Francisco (2013) - 03, 04, 05, 06.JPG", Another Believer, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Grand_Hyatt_San_Francisco_(2013)_-_05.JPG
 * - "Grand Hyatt San Francisco exterior.JPG", BrokenSphere, CC BY 3.0
 *   https://commons.wikimedia.org/wiki/File:Grand_Hyatt_San_Francisco_exterior.JPG
 * - "Grand Hyatt Hotel San Francisco.JPG", Michael R, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Hotel_San_Francisco.JPG
 * - "Grand Hyatt San Francisco.jpg", Eric in SF, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Grand_Hyatt_San_Francisco.jpg
 * - "Strike at the Grand Hyatt San Francisco 3.jpg", Mx. Granger, CC0 (the colonnade)
 *   https://commons.wikimedia.org/wiki/File:Strike_at_the_Grand_Hyatt_San_Francisco_3.jpg
 * Also USGS NAIP (public domain) for the plaza. No look-only sources. No
 * commercial imagery.
 *
 * Doubts: the height (see above); the floor count on the faces is read
 * from one photo; the plaza's steps are simplified to one flight on
 * Stockton.
 */
import { Part, type V3, writeGlb } from './mesh'
import { PALETTE, finish, windowVariant, type Swatch } from './palette'
import { rect, walls, cap, inset, onWall, panel, lathe, type XY } from './chi-merchandise-mart'

const ANCHOR: [number, number] = [-122.4072390, 37.7891174] // lng, lat
const BEARING = 351

const X0 = -13.4, X1 = 15.6, Y0 = -20.2, Y1 = 21.4 // the tower's outer faces
const PX = 6.4, PY = 5.5 // corner piers along the short (x) and long (y) faces
const D = 1.0 // z = 0 is Stockton's sidewalk at the plaza's south-east corner, 1.0 m under the tower's
const TOP = 128.0 + D, ROOF = 130.4 + D, PIER_TOP = 131.2 + D, PLANT = 134.5 + D
const BASE = 13.5 + D, FLOOR = 3.25, FLOORS = 32, LOUVRE = [118.4 + D, 125.4 + D]
const FIN = 1.2, DEEP = 0.6, BAND = 1.3
const PLAZA = 1.85 + D
const FOUNTAIN: XY = [10.7, -28], FOUNTAIN_R = 2.2

type Parts = { conc: Part; win: Part; roof: Part; lobby: Part; brick: Part; bronze: Part }

/** A closed box with a top. */
function box(w: Part, t: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const r = rect(x0, y0, x1, y1)
  walls(w, r, z0, z1)
  cap(t, r, z1)
}

/** A strip standing out from wall a->b between out0 and out1. */
function proud(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out0: number, out1: number) {
  const { P } = onWall(a, b)
  p.quad(P(s0, z0, out1), P(s1, z0, out1), P(s1, z1, out1), P(s0, z1, out1)) // front
  p.quad(P(s0, z1, out0), P(s0, z1, out1), P(s1, z1, out1), P(s1, z1, out0)) // top
  p.quad(P(s0, z0, out0), P(s1, z0, out0), P(s1, z0, out1), P(s0, z0, out1)) // underside
  p.quad(P(s0, z0, out0), P(s0, z0, out1), P(s0, z1, out1), P(s0, z1, out0)) // left end
  p.quad(P(s1, z0, out1), P(s1, z0, out0), P(s1, z1, out0), P(s1, z1, out1)) // right end
}

function build(detail: boolean): Parts {
  const p: Parts = { conc: new Part(), win: new Part(), roof: new Part(), lobby: new Part(), brick: new Part(), bronze: new Part() }
  const { conc, win, roof, lobby, brick, bronze } = p

  // Faces of the outer rectangle, a -> b to the viewer's right; pier width along each.
  const faces: { a: XY; b: XY; pier: number; bays: number }[] = [
    { a: [X0, Y0], b: [X1, Y0], pier: PX, bays: 4 }, // south, to the plaza
    { a: [X1, Y0], b: [X1, Y1], pier: PY, bays: 7 }, // east, Stockton
    { a: [X1, Y1], b: [X0, Y1], pier: PX, bays: 4 }, // north
    { a: [X0, Y1], b: [X0, Y0], pier: PY, bays: 7 }, // west
  ]
  const floorZ = (f: number) => BASE + f * FLOOR

  // ===== Corner piers ======================================================
  for (const [x0, y0, x1, y1] of [
    [X0, Y0, X0 + PX, Y0 + PY], [X1 - PX, Y0, X1, Y0 + PY], [X1 - PX, Y1 - PY, X1, Y1], [X0, Y1 - PY, X0 + PX, Y1],
  ]) {
    walls(conc, rect(x0, y0, x1, y1), 0, PIER_TOP)
    cap(roof, rect(x0, y0, x1, y1), PIER_TOP)
  }

  // ===== Top: louvred floors, the sloping glass, the roof ==================
  const outer = rect(X0, Y0, X1, Y1)
  walls(conc, outer, LOUVRE[0] - 0.7, TOP)
  cap(conc, outer, LOUVRE[0] - 0.7, false) // the soffit over the recessed guest floors
  const set = inset(outer, 1.0)
  walls(win, outer, TOP, ROOF, set) // the sloping glass band (clipped by the piers)
  cap(roof, set, ROOF)
  box(conc, roof, -4.5, -8, 7.5, 6.5, ROOF, PLANT)

  // ===== Guest floors ======================================================
  for (const { a, b, pier, bays } of faces) {
    const { L } = onWall(a, b)
    const s0 = pier, s1 = L - pier, bw = (s1 - s0) / bays
    // the louvres: one tall opening per bay
    for (let k = 0; k < bays; k++) panel(win, a, b, s0 + k * bw + 0.5, s0 + (k + 1) * bw - 0.5, LOUVRE[0], LOUVRE[1], 0.05)
    if (detail) {
      // the glass set back, the fins and floor bands proud of it
      panel(win, a, b, s0, s1, BASE, LOUVRE[0] - 0.7, -DEEP)
      for (let k = 1; k < bays; k++) proud(conc, a, b, s0 + k * bw - FIN / 2, s0 + k * bw + FIN / 2, BASE, LOUVRE[0] - 0.7, -DEEP, 0)
      for (let f = 0; f < FLOORS; f++) proud(conc, a, b, s0, s1, floorZ(f), floorZ(f) + BAND, -DEEP, 0)
      proud(conc, a, b, s0, s1, floorZ(FLOORS), LOUVRE[0] - 0.7, -DEEP, 0)
    } else {
      const { P } = onWall(a, b)
      conc.quad(P(s0, BASE), P(s1, BASE), P(s1, LOUVRE[0] - 0.7), P(s0, LOUVRE[0] - 0.7))
      // two floors to a panel, one panel per bay
      for (let f = 0; f < FLOORS; f += 2) {
        for (let k = 0; k < bays; k++) panel(win, a, b, s0 + k * bw + FIN / 2 + 0.1, s0 + (k + 1) * bw - FIN / 2 - 0.1, floorZ(f) + BAND, floorZ(f + 2) - 0.5, 0.05)
      }
    }
  }

  // ===== Colonnade and lobby ===============================================
  // the underside of the tower over the colonnade
  {
    const r = rect(X0 + PX, Y0, X1 - PX, Y1), s = rect(X0, Y0 + PY, X1, Y1 - PY)
    cap(conc, r, BASE, false); cap(conc, s, BASE, false)
  }
  const lob = inset(outer, 2.5)
  walls(lobby, lob, 0, BASE - 4.5) // the glass lobby and mezzanine
  walls(conc, lob, BASE - 4.5, BASE)
  for (const { a, b, pier, bays } of faces) {
    const { L, P } = onWall(a, b)
    const s0 = pier, s1 = L - pier, bw = (s1 - s0) / bays
    for (let k = 1; k < bays; k++) {
      const s = s0 + k * bw, w = 0.65
      // a square pier, 1.3 m, its outer face on the tower's face
      const q = [P(s - w, 0, 0), P(s + w, 0, 0), P(s + w, 0, -1.3), P(s - w, 0, -1.3)].map((v) => [v[0], v[1]] as XY)
      walls(conc, q, 0, BASE)
    }
  }
  if (detail) {
    // lobby mullions and the mezzanine floor line
    for (let i = 0; i < 4; i++) {
      const a = lob[i], b = lob[(i + 1) % 4]
      const { L } = onWall(a, b)
      for (let s = 1.8; s < L - 1; s += 1.8) panel(conc, a, b, s - 0.06, s + 0.06, 0, BASE - 4.5, 0.03)
      panel(conc, a, b, 0, L, 4.6, 5.0, 0.03)
    }
  }

  // ===== Plaza and fountain ================================================
  // A brick terrace south of the tower, stepping down to Stockton.
  const PX0 = -17.6, PX1 = 8.5, PY0 = -36.5, PY1 = Y0
  walls(brick, rect(PX0, PY0, PX1, PY1), 0, PLAZA)
  cap(brick, rect(PX0, PY0, PX1, PY1), PLAZA)
  const steps = detail ? 6 : 3
  for (let k = 0; k < steps; k++) {
    const x0 = PX1 + (k * (X1 + 0.6 - PX1)) / steps, x1 = PX1 + ((k + 1) * (X1 + 0.6 - PX1)) / steps
    const z = 1.2 + (PLAZA - 1.2) * (1 - (k + 1) / (steps + 1)) // the last tread meets the sidewalk
    if (z <= 0.05) continue
    walls(brick, rect(x0 - 0.01, PY0, x1, PY1), 0, z)
    cap(brick, rect(x0 - 0.01, PY0, x1, PY1), z)
  }
  // Ruth Asawa's fountain: a bronze drum on the steps, the water over it.
  const fz = PLAZA * 0.5
  lathe(bronze, FOUNTAIN[0], FOUNTAIN[1], [[FOUNTAIN_R, 0], [FOUNTAIN_R, fz + 1.9], [FOUNTAIN_R - 0.2, fz + 2.0], [0, fz + 2.0]], detail ? 20 : 10)
  if (detail) {
    // the jets in the basin
    lathe(lobby, FOUNTAIN[0], FOUNTAIN[1], [[0.9, fz + 2.0], [0.5, fz + 2.8], [0, fz + 3.2]], 8)
    // planters along the plaza's west edge
    for (const y of [-24, -29, -34]) box(conc, roof, PX0 + 0.5, y - 1.5, PX0 + 2.0, y + 1.5, PLAZA, PLAZA + 0.8)
  }
  return p
}

const MATERIALS = (p: Parts): { part: Part; material: Swatch }[] => [
  { part: p.conc, material: finish('hyatt-concrete', 0xe7decf) },
  { part: p.win, material: windowVariant(2, 0x56504b) }, // dark warm grey, as in the photos
  { part: p.roof, material: PALETTE.roof },
  { part: p.lobby, material: PALETTE.entrance },
  { part: p.brick, material: finish('hyatt-brick', 0xb46e5c) },
  { part: p.bronze, material: PALETTE.patina },
]

if (import.meta.main) {
  const extras = { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING }
  for (const [file, detail, maxTris, maxBytes] of [
    ['sf-grand-hyatt.glb', false, 5000, 250 * 1024],
    ['sf-grand-hyatt.detail.glb', true, 40000, 1536 * 1024],
  ] as const) {
    const list = MATERIALS(build(detail)).filter((x) => x.part.triangles > 0)
    const tris = list.reduce((n, { part }) => n + part.triangles, 0)
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    const glb = writeGlb('Grand Hyatt San Francisco', list, extras)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`)
  }
}
