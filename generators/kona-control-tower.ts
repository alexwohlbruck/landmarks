/**
 * Ellison Onizuka Kona International Airport at Keāhole: the FAA air traffic
 * control tower north of the terminal, with its base building — original
 * procedural geometry, CC0-1.0.
 * bun generators/kona-control-tower.ts
 *
 * Which tower: Kona has had two. The older one, a square buff concrete shaft
 * with a wide cab, stood by the terminal (FRED's 2009 photos below); OSM no
 * longer maps it. The one OSM maps, way/524869308 (man_made=tower,
 * tower:type=aircraft_control), is the newer tower about 880 m north of the
 * terminal, beside the fire station: a pale octagonal shaft, a wide
 * octagonal head, and a small glass cab. This is that tower, as the 2017
 * lidar and the 2018-19 aerial photos show it.
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * ground. Anchor = centroid of way/524869308 (-156.040987, 19.743929).
 * Bearing 3.5: the base building way/524869306 is turned 3.5 degrees
 * clockwise from north; the octagon's flats are drawn square to it.
 *
 * Identity, from the photos: a plain cream octagonal shaft; at about
 * two-thirds of its height it flares out in a sloped skirt to a much wider
 * octagonal head, two storeys of plain wall with a reveal line round its
 * middle; on the head's flat roof a small octagonal cab whose glass leans
 * outward, under a thin white roof slab with antennas. A low flat-roofed
 * cream base building stands just east of the shaft.
 *
 * Evidence
 * - OSM: way/524869308 (the tower, a 4.3 m-radius ring: the shaft),
 *   way/524869306 (building=yes, 21 x 33 m, the base building). No heights.
 * - Lidar: USGS 3DEP HI_Hawaii_Island_2017 (2017 flight), 0.5 m grid,
 *   heights above the ground at the tower foot (1.8 m over the box's
 *   ground_min): cab roof 35.5 m, its parapet/antenna ring 36.6 m; the
 *   head's roof 30.0-31.2 m out to r 7.5; base building roof 5.5-6.2 m,
 *   with rooftop plant to ~9 m at its south end. The lidar's tower sits
 *   about 3.6 m east and 2.7 m south of the OSM ring (a usual offset here);
 *   the model follows OSM.
 * - Photo-scaled (cab-roof height 35.5 m as the scale; ImagePerson 7312):
 *   shaft 7.6 m across the flats (r 3.8; about half the head's width in both photos; OSM's ring is r 4.3); the skirt
 *   19-22.6 m; head r 7.2 to 31.0 m with the reveal at 26.8 m; cab glass
 *   31.2-34.6 m leaning out from r 4.0 to r 4.9; roof slab r 5.2 to 35.5 m.
 * - Colours (daylight photos, ImagePerson 7312 and 7311): shaft and head
 *   cream concrete (#fef4d3 sunlit, #cac2be shaded -> #ece2cc), cab glass a
 *   dull grey-blue reflecting sky (#897e80 -> window-2 #76808a), white roof
 *   slab, base building the same cream with dark doors; pale membrane
 *   roofs (#c9c7c0) as 7312 shows them.
 * - Published: FAA tower; no published height found (lidar used).
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - Ellison_Onizuka_Kona_International_Airport_Keāhole_Hawaii_7312.jpg,
 *   ImagePerson, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Ellison_Onizuka_Kona_International_Airport_Ke%C4%81hole_Hawaii_7312.jpg
 *   (aerial from the south-south-west: the tower, its head and cab, the
 *   base building to its east)
 * - Ellison_Onizuka_Kona_International_Airport_Keāhole_Hawaii_7311.jpg,
 *   ImagePerson, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Ellison_Onizuka_Kona_International_Airport_Ke%C4%81hole_Hawaii_7311.jpg
 *   (aerial panorama from the south-west: the skirt, the head's reveal, the
 *   cab's outward-leaning glass)
 * - KOA.Control_tower.2009.jpg, FRED, CC BY-SA 3.0 (the OLD tower; used
 *   only to tell the two apart)
 *   https://commons.wikimedia.org/wiki/File:KOA.Control_tower.2009.jpg
 * Look-only (not used for shape or colour): "Kona Airport Tower", Simon
 * Foot, Flickr, CC BY-NC-SA 2.0 (2023, the tower far across the lava,
 * confirms it still stands as modelled).
 * USGS NAIP (2011) predates the tower and was not used. No commercial
 * imagery.
 *
 * Doubts: both licensed photos look from the south and south-west; the north
 * and east faces are drawn the same as the photographed ones (the tower is
 * symmetric in every view). Whether the base building joins the shaft is not
 * visible; a single-storey link is drawn between them, as the dark doorway
 * in 7312 suggests. Antennas are drawn as two bold masts.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { walls, cap, inset, type XY } from './clt-terminal'

export const ID = 'kona-control-tower'
export const ANCHOR: [number, number] = [-156.040987, 19.743929]
export const BEARING = 3.5

/** World (east, north) metres from the anchor -> the model's turned frame. */
const B = (BEARING * Math.PI) / 180
const toModel = ([x, y]: XY): XY => [x * Math.cos(B) - y * Math.sin(B), x * Math.sin(B) + y * Math.cos(B)]

/** Octagon with flats facing the model's axes; r = distance to the flats. */
const N = 8
const oct = (r: number, z: number, cx = 0, cy = 0): V3[] => {
  const R = r / Math.cos(Math.PI / N)
  return Array.from({ length: N }, (_, i) => {
    const a = ((i + 0.5) / N) * 2 * Math.PI
    return [cx + R * Math.cos(a), cy + R * Math.sin(a), z] as V3
  })
}
const loft = (p: Part, st: [number, number][]) => p.loft(st.map(([r, z]) => oct(r, z)))
function annulus(p: Part, r0: number, r1: number, z: number, up = true) {
  const a = oct(r0, z), b = oct(r1, z)
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    if (up) p.quad(a[i], b[i], b[j], a[j])
    else p.quad(a[i], a[j], b[j], b[i])
  }
}
/** A panel on face i of an octagon of radius r, from s0..s1 (0..1 along the face), z0..z1. */
function facePanel(p: Part, r: number, i: number, s0: number, s1: number, z0: number, z1: number) {
  const lo = oct(r, z0), hi = oct(r, z1), j = (i + 1) % N
  const L = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2]]
  p.quad(L(lo[i], lo[j], s0), L(lo[i], lo[j], s1), L(hi[i], hi[j], s1), L(hi[i], hi[j], s0))
}
function box(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top = true) {
  const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  walls(p, r, z0, z1)
  if (top) cap(p, r, z1)
}

export function build(detail: boolean) {
  const conc = new Part(), glass = new Part(), white = new Part(), dark = new Part(), roof = new Part(), metal = new Part()

  // --- Shaft (r 4.2) and the sloped skirt out to the head (r 7.2).
  const R0 = 3.8, ZS = 19.0, ZH = 22.6, RH = 7.2, ZT = 31.0
  loft(conc, [[R0, 0], [R0, ZS], [RH, ZH], [RH, 26.6]])
  // the reveal round the head's middle: a shallow recessed band
  loft(white, [[RH, 26.6], [RH - 0.15, 26.6], [RH - 0.15, 27.0], [RH, 27.0]])
  loft(conc, [[RH, 27.0], [RH, ZT - 0.35], [RH - 0.35, ZT]])
  annulus(roof, 4.0, RH - 0.35, ZT)

  // --- The cab: a low base ring, glass leaning out, the thin roof slab.
  loft(conc, [[4.0, ZT], [4.0, 31.2]])
  loft(glass, [[4.0, 31.2], [4.9, 34.6]])
  loft(white, [[4.9, 34.6], [5.2, 34.7], [5.2, 35.3], [5.0, 35.5]])
  annulus(white, 0, 5.0, 35.5)
  if (detail) {
    // cab mullions at the octagon's corners, as bold pale posts
    for (let i = 0; i < N; i++) {
      const a = oct(4.02, 31.2)[i], b = oct(4.92, 34.6)[i]
      const w = 0.12, n = Math.hypot(a[0], a[1])
      const t: [number, number] = [-a[1] / n * w, a[0] / n * w]
      white.quad([a[0] - t[0], a[1] - t[1], a[2]], [a[0] + t[0], a[1] + t[1], a[2]], [b[0] + t[0], b[1] + t[1], b[2]], [b[0] - t[0], b[1] - t[1], b[2]])
    }
    // a low rail round the head's roof, and the catwalk door housing
    loft(conc, [[RH - 0.35, ZT], [RH - 0.45, ZT], [RH - 0.45, ZT + 1.0], [RH - 0.35, ZT + 1.0]])
    annulus(conc, RH - 0.45, RH - 0.35, ZT + 1.0)
  }
  // antennas: two bold masts on the cab roof
  for (const [x, y, h] of [[1.6, 1.2, 3.0], [-1.8, -1.0, 2.2]] as [number, number, number][]) {
    box(metal, x - 0.25, y - 0.25, x + 0.25, y + 0.25, 35.5, 35.5 + h)
    if (detail) box(metal, x - 0.45, y - 0.08, x + 0.45, y + 0.08, 35.5 + h - 0.6, 35.5 + h - 0.45)
  }

  // --- The door at the shaft's foot and, in the detail model, the small
  // stair windows up its south-east face.
  // (the photos show the head as plain wall: no panels on it)
  // a column of small windows up the shaft's south-east face (stair)
  if (detail) for (let z = 4; z < ZS - 1; z += 3.4) facePanel(dark, R0 + 0.04, 5, 0.35, 0.65, z, z + 1.2)
  facePanel(dark, R0 + 0.04, 7, 0.25, 0.75, 0, 2.6) // the door, facing the base building

  // --- Base building: way/524869306 in the model frame, flat roof with a
  // pale coping; dark doors and windows; plant on the roof's south end.
  const base: XY[] = ([[7.9, -4.6], [29.1, -5.9], [31.1, 26.7], [9.9, 28.0]] as XY[]).map(toModel)
  const HB = 5.8
  walls(conc, base, 0, HB - 0.4)
  const ins = inset(base, 0.35)
  walls(white, base, HB - 0.4, HB, base) // coping face
  // coping top (ring) and the sunk roof
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    white.quad([base[i][0], base[i][1], HB], [base[j][0], base[j][1], HB], [ins[j][0], ins[j][1], HB], [ins[i][0], ins[i][1], HB])
  }
  walls(white, ins.slice().reverse(), HB - 0.3, HB)
  cap(roof, ins, HB - 0.3)
  // windows/doors: a run of panels on the west and south faces
  const face = (a: XY, b: XY, s0: number, s1: number, z0: number, z1: number) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [u[1], -u[0]]
    const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * 0.04, a[1] + u[1] * s + n[1] * 0.04, z]
    dark.quad(P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1))
  }
  const [sw, se, ne, nw] = base
  for (let s = 3; s < 30; s += detail ? 4 : 8) face(nw, sw, s, s + (detail ? 2.2 : 4.4), 1.4, 3.6) // west face
  face(sw, se, 4, 7, 0, 3.2); face(sw, se, 12, 18, 1.4, 3.6) // south: door and window
  face(se, ne, 6, 9, 0, 3.2); face(ne, nw, 8, 14, 1.4, 3.6)
  // rooftop plant at the south end (lidar: up to ~9 m)
  const c = (t: number, s: number): XY => [sw[0] + (se[0] - sw[0]) * t + (nw[0] - sw[0]) * s, sw[1] + (se[1] - sw[1]) * t + (nw[1] - sw[1]) * s]
  {
    const a = c(0.55, 0.06), b = c(0.9, 0.22)
    box(metal, a[0], a[1], b[0], b[1], HB - 0.3, HB + 1.9)
    if (detail) { const a2 = c(0.2, 0.08), b2 = c(0.4, 0.18); box(metal, a2[0], a2[1], b2[0], b2[1], HB - 0.3, HB + 1.2) }
  }
  // the single-storey link from the shaft to the base building
  {
    const a = toModel([3.4, -2.2]), b = toModel([8.6, 2.2])
    const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1])
    walls(conc, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 0, 3.6)
    cap(white, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 3.6)
    face([x0, y0], [x1, y0], 1.2, x1 - x0 - 1.2, 0, 2.8)
  }

  const flood = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : 0.55)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: conc, material: { ...finish('koa-tower-concrete', 0xece2cc), floodlight: flood } },
    { part: glass, material: windowVariant(2, 0x76808a) },
    { part: white, material: PALETTE.trim },
    { part: dark, material: { ...PALETTE.window, color: 0x5d6873 } },
    { part: roof, material: { ...PALETTE.roof, color: 0xc9c7c0 } }, // pale membrane roofs (7312)
    { part: metal, material: finish('koa-tower-metal', 0xa7adb2, 0.6) },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Kona International Airport Control Tower', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
    bearing: BEARING, elevation: 0, height: 38.5, replaces: ['way/524869308', 'way/524869306'],
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 5000, 250_000)
}
