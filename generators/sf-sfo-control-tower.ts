/**
 * San Francisco International Airport (SFO): the Airport Traffic Control
 * Tower, Fentress Architects, opened 2016, 221 ft — procedural, CC0-1.0,
 * no textures.
 *
 *   bun generators/sf-sfo-control-tower.ts
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (a round tower; the
 * slot's direction is drawn at its compass bearing). Anchor = the axis of
 * the shaft's flared top as the lidar shows it (-122.3838113, 37.6159023),
 * about 2 m east of the OSM shaft part's centroid; the OSM parts look
 * traced from leaning imagery (the cab part sits 4 m off the lidar cab).
 *
 * Identity (photos): a "torch": a slim round shaft of silver metal panels
 * that flares like a trumpet into a broad top 24 m across; up the
 * landside (west-north-west) face a glazed slot that widens as it rises
 * and sits deeper and deeper between the two shells either side of it,
 * the south-west shell ending in a pointed blade; a ring of slanted dark
 * window slits round the flare; the cab, set off-centre toward the
 * airfield, a dark glass band under a flared silver roof. At night the
 * slot glows blue and the shells are floodlit white (mliu92 photo).
 *
 * Evidence
 * - OSM: way/554547693 (building:part, aeroway=tower, the cab, min_height
 *   60, height 67.36), way/462265110 (building:part, height 60, the shaft
 *   up to the flare's rim). Both stand inside Terminal 2's outline
 *   way/60500080 (height 20), which also covers the tower's base building;
 *   no separate way for the base building exists. way/550704743 (the
 *   elevated T1/Boarding Area C-T2 connector, min_height 5) passes 10 m
 *   east of the shaft; way/550704745, -746, -747 and -748 are parts of
 *   Terminal 2 100-185 m north. None of those is the tower.
 * - Lidar: USGS 3DEP CA_CaliforniaGaps_3_B23 (2023 work unit; the tower
 *   opened 2016), 0.5 m grid, heights above ground_min 2.35 m (the ground
 *   round the terminal is at 0.5-1): the base building's roof 15.1 round
 *   the shaft; the flared top's rim 60-61.8 (60 at the south-west blade,
 *   61.6-61.8 on the east), its deck 59-60, its outline a circle of
 *   radius 12 about the anchor with the slot's notch cut out of the
 *   west-north-west: the glass's top edge from (-5.3, 5.0) to (-8.8, -0.5),
 *   the north shell's edge running north from there to (-6.2, 10.5), the
 *   south-west blade's edge running west to its tip (-12.7, -1.5); the
 *   cab's roof 66.3-68 (67.4 typical), radius 7.75, centred (4.5, -2.75),
 *   so it stands to the east-south-east, its roof reaching the rim.
 * - Published: 221 ft (67.4 m), opened 2016, Fentress Architects (Wikipedia,
 *   "San Francisco International Airport"; OSM height 67.36 agrees).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   2025-08-12_09_10_05_The_control_tower_at_San_Francisco_International_Airport_in_San_Mateo_County,_California.jpg,
 *     _09_12_13_ and _11_57_15_ (same title), and
 *     2025-08-12_09_12_06_View_of_AirTrain_SFO's_Terminal_2_station_and_the_control_tower_...jpg,
 *     Famartin, CC BY-SA 4.0 (09_12_13 and 09_12_06 from the AirTrain to
 *     the north-west, face on to the slot; 11_57_15 from gate C11 to the
 *     south-east, the flare's profile, the slits and the long lower slit;
 *     09_10_05 from the north);
 *   San_Francisco_International_Airport_-_April_2018_(0463).jpg and
 *     (0465).jpg, Gregory Varnum, CC BY-SA 4.0 (dusk, from the landside
 *     roadways to the west and south-west: the blade, the slot lit blue);
 *   SFO_-_New_Control_Tower_&_A380.jpg, Basil D Soufi, CC BY-SA 4.0 (from
 *     the airfield, east);
 *   Terminal_2_AirTrain_station_and_control_tower,_August_2018.JPG,
 *     Pi.1415926535, CC BY-SA 3.0 (north-west, sunlit colours);
 *   SFO_Control_tower,_night._(28125162268).jpg, mliu92, CC BY-SA 2.0
 *     (night: slot blue, shells floodlit, slits lit, cab dim).
 *   USGS NAIP (2022) looked at for the plan; the tower leans in it.
 * - Colours: shells and cab roof silver-grey metal panels; cab glass dark;
 *   slot glass dark blue-teal by day; slits dark.
 *
 * Measured (lidar): the flare's top radius and rim heights, the notch's
 *   plan at the top, the deck, the cab's position, roof radius and height,
 *   the base building's roof (15.1, left to Terminal 2's model).
 * Estimated (photo-scaled from Famartin 11_57_15, 21.5 px/m against the
 *   lidar flare): the shaft's radius 5.2-5.3 up to 26 m and the flare's
 *   curve (waist 4.8 at 24 m, then concave: 6.3 at 41, 8.6 at 51, 10.2 at 56); the slot's width (3.5 m low
 *   down, a third of the shaft, 6.6 at the top, from 09_12_13) and how deep it sits low down;
 *   the cab's glass (61.8-65) and roof band (65-67.4, radius 6.3 to 7.75);
 *   the slits' count, slant and heights (48-57 m, about every 30 degrees)
 *   and the long slit (24-41 m on the east-south-east).
 * Left out: antennas and masts on the cab roof, catwalk rails, the panel
 *   joints, the slot's mullions. The shaft below 15 m is inside the base
 *   building and is drawn plain down to the ground.
 * Doubts: the shaft below the flare is assumed to share the flare's axis
 *   (lidar sees only the top). The slot's twist is drawn as the blend from
 *   a flush, radial slot low down to the lidar notch at the top; the real
 *   edges curve a little more. The long slit's bearing is between what
 *   the east and south-east photos show. Night: the blue slot is `neon`
 *   (it glows in its own colour), so its day colour is a dark blue-teal glass (#34607f; #2f6aa8 was tried and read too blue by day),
 *   a compromise between the grey-green daylight glass and the blue glow.
 * Review fixes: darker metal; an hourglass profile (waist 4.8 m radius,
 *   0.4 of the rim, at 24 m; 5.5 at the ground; concave flare above); a deeper slot with grouped transoms,
 *   horns either side of the slot at the rim (raised 1.4 m over the
 *   lidar rim, for the photo silhouette), a taller cab glass band on a
 *   slim neck under an overhanging darker roof, bolder slits.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, inset, lathe, type XY } from './clt-terminal'

export const ANCHOR = { lng: -122.3838113, lat: 37.6159023 }
export const BEARING = 0

const shell = new Part(), slot = new Part(), cabGlass = new Part(), slits = new Part(), deck = new Part(), cab = new Part()

// --- The shaft's radius: slim and nearly straight to 26 m, then the
// trumpet flare to 12 m at the rim (lidar), its curve photo-scaled.
const Z_RIM = 61
const radius = (z: number) => {
  // an hourglass: waist 4.8 m at 24 m, 1.15x that at the ground, then a
  // concave trumpet all the way up to the rim
  if (z < 24) return 4.8 + 0.72 * Math.pow((24 - z) / 24, 1.5)
  const s = Math.min(1, (z - 24) / (Z_RIM - 24))
  return 4.8 + 7.2 * s * s
}
const dRdz = (z: number) => (radius(z + 0.05) - radius(z - 0.05)) / 0.1

// --- The slot's notch, in units of the radius, low down and at the top.
// Low: a slot 3.5 m wide set 0.8 m in, on the radial at math angle 162.6 (compass
// 287). Top (lidar): glass corners and the two shells' edge tips.
const deg = Math.PI / 180
const A0 = 162.6 * deg
const lowC: XY = [0.62 * Math.cos(A0), 0.62 * Math.sin(A0)], lowT: XY = [-Math.sin(A0), Math.cos(A0)]
const LOW = {
  gN: [lowC[0] - 0.33 * lowT[0], lowC[1] - 0.33 * lowT[1]] as XY,
  gS: [lowC[0] + 0.33 * lowT[0], lowC[1] + 0.33 * lowT[1]] as XY,
}
const angOf = (p: XY) => (Math.atan2(p[1], p[0]) + 2 * Math.PI) % (2 * Math.PI)
const LOW_aN = angOf(LOW.gN), LOW_aS = angOf(LOW.gS)
const TOP = { gN: [-0.43, 0.41] as XY, gS: [-0.72, -0.045] as XY, aN: 120.6 * deg, aS: 186.6 * deg, tipS: 1.08, tipN: 1.04 }
const blend = (z: number) => Math.pow(Math.min(1, Math.max(0, (z - 15) / (Z_RIM - 15))), 1.3)
const L = (a: number, b: number, t: number) => a + (b - a) * t

/** The rim's height round the top: 60.1 at the west blade, 61.7 on the east (lidar). */
const rimZ = (a: number) => 60.9 + 0.8 * Math.cos(a - (-10 * deg)) // math angle -10 = compass 100

const N_ARC = 40
const LEVELS = [0, 8, 15, 20, 24, 28.5, 33, 37.5, 41.5, 45, 48, 50.8, 53.3, 55.5, 57.4, 59.1, Z_RIM]
type Ring = { pts: V3[]; nrm: (V3 | null)[] }

function ring(z: number, top = false): Ring {
  const r = radius(z), t = blend(z)
  const aS = L(LOW_aS, TOP.aS, t), aN = L(LOW_aN, TOP.aN, t) + 2 * Math.PI
  const pts: V3[] = [], nrm: (V3 | null)[] = []
  const slope = -dRdz(z)
  for (let i = 0; i <= N_ARC; i++) {
    const a = aS + ((aN - aS) * i) / N_ARC
    const rr = i === 0 ? r * L(1, TOP.tipS, t) : i === N_ARC ? r * L(1, TOP.tipN, t) : r
    // the two horns either side of the slot rise above the rim
    const horn = i === 0 || i === N_ARC ? 1.4 : i === 1 || i === N_ARC - 1 ? 0.5 : 0
    const zz = top ? rimZ(a) + horn : z
    pts.push([rr * Math.cos(a), rr * Math.sin(a), zz])
    const l = Math.hypot(1, slope)
    nrm.push([Math.cos(a) / l, Math.sin(a) / l, slope / l])
  }
  const gN: XY = [L(LOW.gN[0], TOP.gN[0], t) * r, L(LOW.gN[1], TOP.gN[1], t) * r]
  const gS: XY = [L(LOW.gS[0], TOP.gS[0], t) * r, L(LOW.gS[1], TOP.gS[1], t) * r]
  const zg = top ? Math.min(rimZ(TOP.aN), rimZ(TOP.aS)) - 0.3 : z
  pts.push([gN[0], gN[1], zg], [gS[0], gS[1], zg])
  nrm.push(null, null)
  return { pts, nrm }
}

const rings = LEVELS.map((z, k) => ring(z, k === LEVELS.length - 1))
const M = rings[0].pts.length
for (let k = 0; k < rings.length - 1; k++) {
  const A = rings[k], B = rings[k + 1]
  for (let i = 0; i < M; i++) {
    const j = (i + 1) % M
    const a = A.pts[i], b = A.pts[j], c = B.pts[j], d = B.pts[i]
    if (i === N_ARC + 1) { slot.quad(a, b, c, d); continue } // gN -> gS: the glass
    if (i < N_ARC) {
      const na = A.nrm[i]!, nb = A.nrm[j]!, nc = B.nrm[j]!, nd = B.nrm[i]!
      shell.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
      shell.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
    } else shell.quad(a, b, c, d) // the notch's walls, flat
  }
}

// --- The slot's glazing grouped into big panels: dark transoms every
// three floors or so, set just proud of the glass.
function corners(z: number): [XY, XY] {
  const r = radius(z), t = blend(z)
  return [[L(LOW.gN[0], TOP.gN[0], t) * r, L(LOW.gN[1], TOP.gN[1], t) * r], [L(LOW.gS[0], TOP.gS[0], t) * r, L(LOW.gS[1], TOP.gS[1], t) * r]]
}
for (let z = 19; z < 58.5; z += 5.2) {
  const [a0, b0] = corners(z), [a1, b1] = corners(z + 0.55)
  const out = (a: XY, b: XY): [number, number] => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [(dy / l) * 0.08, (-dx / l) * 0.08] }
  const o0 = out(a0, b0), o1 = out(a1, b1)
  cabGlass.quad([a0[0] + o0[0], a0[1] + o0[1], z], [b0[0] + o0[0], b0[1] + o0[1], z], [b1[0] + o1[0], b1[1] + o1[1], z + 0.55], [a1[0] + o1[0], a1[1] + o1[1], z + 0.55])
}

// --- The top: a 0.5 m rim round the shells, the deck 1.2 m below it.
{
  const top = rings[rings.length - 1].pts
  const outer: XY[] = top.map((p) => [p[0], p[1]])
  const inner = inset(outer, 0.5)
  const zDeck = 59.6
  for (let i = 0; i < M; i++) {
    const j = (i + 1) % M
    const zi = top[i][2], zj = top[j][2]
    shell.quad([outer[i][0], outer[i][1], zi], [outer[j][0], outer[j][1], zj], [inner[j][0], inner[j][1], zj], [inner[i][0], inner[i][1], zi])
    // the rim's inner face, looking in over the deck
    shell.quad([inner[j][0], inner[j][1], zDeck], [inner[i][0], inner[i][1], zDeck], [inner[i][0], inner[i][1], zi], [inner[j][0], inner[j][1], zj])
  }
  cap(deck, inner, zDeck)
}

// --- Slanted window slits on the flare (dark by day, lit at night): a ring
// of short ones high up, the long one low on the east-south-east.
function slit(a0: number, a1: number, z0: number, z1: number, w: number, steps = 3) {
  const pt = (a: number, z: number, side: number): V3 => {
    const r = radius(z) + 0.07, h = (side * w) / 2 / r
    return [r * Math.cos(a + h), r * Math.sin(a + h), z]
  }
  for (let s = 0; s < steps; s++) {
    const t0 = s / steps, t1 = (s + 1) / steps
    const za = L(z0, z1, t0), zb = L(z0, z1, t1), aa = L(a0, a1, t0), ab = L(a0, a1, t1)
    slits.quad(pt(aa, za, -1), pt(aa, za, 1), pt(ab, zb, 1), pt(ab, zb, -1))
  }
}
// compass bearing -> math angle; the slits lean right going up (bearing falls)
const cb = (b: number) => (90 - b) * deg
for (const b of [350, 20, 50, 80, 110, 140, 170, 200, 230]) slit(cb(b), cb(b - 9), 48, 57.5, 1.55)
slit(cb(118), cb(104), 26, 43, 1.5, 4)

// --- The cab: off-centre to the east-south-east (lidar), a light base
// band, the dark glass leaning out, the flared silver roof.
{
  const cx = 4.2, cy = -2.6
  lathe(cab, cx, cy, [[5.0, 59.6], [5.0, 61.4], [5.9, 61.4]], 24) // the slim neck and its ledge
  lathe(cabGlass, cx, cy, [[5.9, 61.4], [6.4, 64.8]], 24) // the glass, about half the cab's height
  lathe(cab, cx, cy, [[6.4, 64.8], [7.1, 64.8], [7.8, 66.7], [7.8, 67.45], [0, 67.45]], 24) // overhanging roof
}

const shellLight = (p: V3, n: V3) => (n[2] > 0.75 ? 0.15 : p[2] < 14 ? 0 : 0.5 + 0.45 * Math.min(1, (p[2] - 14) / 47))
const parts: Array<{ part: Part; material: MaterialSpec }> = [
  { part: shell, material: { ...finish('sfo-tower-silver', 0x7d848b, 0.5), floodlight: shellLight } },
  { part: cab, material: { ...finish('sfo-tower-cab', 0x60676e, 0.5), floodlight: (p: V3, n: V3) => (n[2] > 0.75 ? 0.1 : 0.45) } },
  { part: slot, material: { name: 'neon-sfo-slot', color: 0x34607f, roughness: 0.35 } },
  { part: cabGlass, material: { name: 'glass', color: 0x47524f, roughness: 0.3 } },
  { part: slits, material: { name: 'window', color: 0x56636e, roughness: 0.35 } },
  { part: deck, material: PALETTE.roof },
]

if (import.meta.main) {
  const tris = parts.reduce((n, { part }) => n + part.triangles, 0)
  const glb = writeGlb('SFO Airport Traffic Control Tower', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
    bearing: BEARING, elevation: 0, height: 67.45, replaces: ['way/462265110', 'way/554547693'],
  })
  const out = new URL('../models/sf-sfo-control-tower.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
