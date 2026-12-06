/**
 * Davies Pacific Center, 841 Bishop Street, downtown Honolulu (1972) —
 * original procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-davies-pacific-center.ts
 * writes models/hnl-davies-pacific-center.glb and .detail.glb.
 *
 * Frame: x east, y north (catalog bearing 0). Anchor = area centroid of the
 * OSM outline way/496123124: -157.8621276, 21.3074081.
 *
 * Identity, in order: a plain rectangular slab of pale concrete, its four
 * faces an egg-crate of deep horizontal shelves on every storey (with close
 * vertical fins between them) over dark recessed glass, the shelves running
 * unbroken round the corners; a solid parapet band and a long plant room on
 * the roof; the tower standing on a base of big piers (a tall glazed ground
 * storey set back, then three floors of ribbon windows); the six-storey parking podium on its Bishop Street (south-east)
 * side; the volcano fountain plaza at its foot (not modelled).
 *
 * Identity: the "Davies Pacific Center" sign is over the entrance in the
 * w_lemay plaza photo, on the same pale aggregate base and piers as the
 * tower photos; the address 841 Bishop St matches OSM's addr tags; the lidar
 * slab with its attached six-storey garage matches the photos. Roof 78 m
 * with 22 storeys (OSM; 4 base + 18 tower counted in the photos). A figure
 * of ~107 m / 30 floors fits the two dark-glass Pacific Guardian Center
 * towers across Bishop St (733/737, lidar 101 m roof, 108-111 m tops), not
 * this building. OSM's wikidata Q7781457 is the company Theo H. Davies &
 * Co., not the building, so the catalog entry carries no wikidata.
 *
 * Evidence
 * - OSM way/496123124 (outline, 22 levels) and its part way/500386606
 *   (multi-storey parking, 6 levels, height 20), moved 3.5 m east and 2 m
 *   south onto the lidar (the OSM edges around Bishop Street sit that far
 *   off the lidar buildings). The tower itself has no part; its plan is read
 *   from the lidar.
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020), 1 m grid. Base:
 *   the lowest ground at the footprint, NAVD88 2.5 m (z = 0). Measured
 *   above z = 0: the tower a 54 x 30.6 m rectangle, long axis at bearing
 *   140.5, centred (-16.45, 3.7); roof 77.8 inside a parapet at 80.2; a
 *   plant room along the middle, about 32 x 13 m, at 82.0 (one corner of it
 *   84.1); the parking podium 19.0 with parapets to 20.5.
 * - Colours sampled from photos: concrete #d9d3c8 in sun, drawn #d8d1c4;
 *   the recess in deep shade.
 *
 * Photos (evidence):
 *  - Davies Pacific Center, Bishop Street, Honolulu, HI (Flickr 52248014896
 *    and 52247048612), w_lemay, CC BY-SA 2.0 (the tower from the south and
 *    east: shelves, fins, the pier base)
 *    https://www.flickr.com/photos/59081381@N03/52248014896
 *    https://www.flickr.com/photos/59081381@N03/52247048612
 *  - Volcano Fountain, Davies Pacific Center, Bishop St (Flickr
 *    52247040777), w_lemay, CC BY-SA 2.0 (the lobby and plaza)
 *    https://www.flickr.com/photos/59081381@N03/52247040777
 *  - Downtown Honolulu from Pūowaina (Punchbowl Crater).jpg,
 *    ArdentArbitration, CC0 (the skyline)
 *    https://commons.wikimedia.org/wiki/File:Downtown_Honolulu_from_P%C5%ABowaina_(Punchbowl_Crater).jpg
 * No commercial imagery.
 *
 * Estimated: the base storeys (6.5 m ground, three of 4.15 m to the 19 m
 * podium line) and 18 tower storeys of 3.27 m to the measured roof, counted
 * from the photos; the shelf depth (1.1 m) and the fin pitch (1.8 m); the
 * parking levels' openings.
 *
 * Low model: the tower with a white shelf band every second storey over the
 * continuous dark recess (stripes at 200 and 80 px), the pier base and
 * lobby, parapet and plant room; the parking podium with its deck openings
 * grouped into three bands.
 * Detail model adds: a shelf per storey with its soffit, the vertical fins,
 * more base piers, a deck opening per parking level with its columns.
 * Left out: the fountain, planting and signs.
 */
import { Part, writeGlb } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-davies-pacific-center'
const ANCHOR: [number, number] = [21.3074081, -157.8621276]
const BEARING = 0

type M = { conc: Part; roof: Part; win: Part; shade: Part; door: Part }
const mats = (): M => ({ conc: new Part(), roof: new Part(), win: new Part(), shade: new Part(), door: new Part() })

const C: XY = [-16.45, 3.7], U: XY = [0.636, -0.771], V: XY = [0.771, 0.636], HL = 27, HW = 15.3
const at = (s: number, t: number): XY => [C[0] + U[0] * s + V[0] * t, C[1] + U[1] * s + V[1] * t]
/** The tower's ring, counter-clockwise, grown by d. */
const ring = (d = 0): XY[] => [at(-HL - d, -HW - d), at(HL + d, -HW - d), at(HL + d, HW + d), at(-HL - d, HW + d)]
const GROUND = 6.5, BFL = 4.15, BASE = 19.0, FL = 3.27, NF = 18, ROOF = 77.8, TOP = 80.2, PLANT = 82.0, RECESS = 1.1

const ccw = (r: XY[]) => {
  let a = 0
  for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1] }
  return a > 0 ? r : [...r].reverse()
}
const edgeFrame = (a: XY, b: XY): [F, number] => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L]), L]
}
const quad = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
/** A flat band between two rings at height z. */
function band(p: Part, a: XY[], b: XY[], z: number, up: boolean) {
  for (let i = 0; i < a.length; i++) {
    const j = (i + 1) % a.length
    face(p, [[a[i][0], a[i][1], z], [a[j][0], a[j][1], z], [b[j][0], b[j][1], z], [b[i][0], b[i][1], z]], [0, 0, up ? 1 : -1])
  }
}
/** A shelf round the tower from z0 to z1: outer face, top and soffit. */
function shelf(m: M, z0: number, z1: number, det: boolean) {
  const o = ring(0), i = ring(-RECESS)
  walls(m.conc, ccw(o), z0, z1)
  band(m.conc, i, o, z1, true)
  if (det) band(m.conc, i, o, z0, false)
}

function tower(m: M, det: boolean) {
  const inner = ccw(ring(-RECESS))
  const r = ring(0)
  // the base: a tall glazed ground storey set 3 m back, then three office
  // floors of ribbon windows set 1 m back, between big piers on the face line
  walls(m.win, ccw(ring(-3.0)), 0, GROUND)
  band(m.conc, ring(-3.0), ring(-1.0), GROUND, false)
  walls(m.conc, ccw(ring(-1.0)), GROUND, BASE)
  band(m.conc, ring(-1.0), ring(0), BASE - 0.01, false)
  for (let e = 0; e < 4; e++) {
    const [f, L] = edgeFrame(r[e], r[(e + 1) % 4])
    const n = Math.max(2, Math.round(L / (det ? 6.75 : 13.5)))
    for (let k = 0; k < n; k++) {
      const s = k === 0 ? 0.8 : (L * k) / n // the first pier takes the corner
      fbox(m.conc, f, s - 0.8, s + 0.8, -1.2, 0, 0, BASE, 'b')
    }
    for (let k = 0; k < 3; k++) {
      const z = GROUND + k * BFL
      quad(m.win, f, 1.6, L - 1.6, -0.95, z + 1.3, z + 3.3)
    }
    if (e === 0) quad(m.door, frame(at(-6, -HW + 3.0), U), 0, 12, 0.05, 0, 3.6)
  }
  // the dark recess behind the shelves, unbroken from the base to the parapet
  walls(m.win, inner, BASE, ROOF)
  // shelves: one per storey in detail, every second storey (doubled) in low
  for (let k = 0; k < NF; k += det ? 1 : 2) {
    const z = BASE + k * FL
    shelf(m, z, z + (det ? 1.5 : 4.1), det)
  }
  // vertical fins between the shelves (detail)
  if (det) for (let e = 0; e < 4; e++) {
    const [f, L] = edgeFrame(r[e], r[(e + 1) % 4])
    for (let s = 1.8; s < L - 0.9; s += 1.8) fbox(m.conc, f, s - 0.12, s + 0.12, -RECESS, -0.05, BASE, ROOF - 1.0, 'kbt')
  }
  // parapet band, roof and the plant room
  walls(m.conc, ccw(ring(0)), ROOF - 1.0, TOP)
  band(m.conc, ring(-0.4), ring(0), TOP, true)
  walls(m.conc, [...ccw(ring(-0.4))].reverse(), ROOF, TOP)
  cap(m.roof, ccw(ring(-0.4)), ROOF)
  const pr: XY[] = ccw([at(-16, -6.5), at(16, -6.5), at(16, 6.5), at(-16, 6.5)])
  walls(m.conc, pr, ROOF, PLANT)
  cap(m.roof, pr, PLANT)
  const pr2: XY[] = ccw([at(-16, 0.5), at(-9, 0.5), at(-9, 6.5), at(-16, 6.5)])
  walls(m.conc, pr2, PLANT, 84.1)
  cap(m.roof, pr2, 84.1)
}

function parking(m: M, det: boolean) {
  // the OSM part way/500386606, moved onto the lidar: OSM around Bishop
  // Street is drawn about 3.5 m west and 2 m north of the buildings
  const OSM_RING: XY[] = [[-24.8, -11.9], [-26.5, -13.2], [-1.6, -45.4], [51.6, -2.0], [20.9, 25.4], [17.7, 22.7], [7.8, 34.9], [-12.1, 18.8], [8.9, -6.9], [-13.8, -25.3]]
  const r = ccw(OSM_RING.map(([x, y]) => [x + 3.5, y - 2.0] as XY))
  walls(m.conc, r, 0, 20.5)
  cap(m.roof, r, 19.0)
  for (let i = 0; i < r.length; i++) {
    const [f, L] = edgeFrame(r[i], r[(i + 1) % r.length])
    if (L < 6) continue
    // the open decks: a dark opening on each level (the ground level glazed)
    quad(m.win, f, 1, L - 1, 0.05, 0.5, 3.6)
    // per level in detail; grouped into three bands in low so they don't alias at 80 px
    if (det) for (let k = 1; k < 6; k++) quad(m.shade, f, 1, L - 1, 0.05, k * 3.15 + 0.9, k * 3.15 + 2.5)
    else for (let k = 0; k < 3; k++) quad(m.shade, f, 1, L - 1, 0.05, 4.6 + k * 4.9, 7.4 + k * 4.9)
    if (det) for (let s = 6; s < L - 3; s += 6) quad(m.conc, f, s - 0.3, s + 0.3, 0.08, 4.0, 19.0)
  }
  // the inner face of the parapet: the roof deck sits 1.5 m below the wall top
  walls(m.conc, [...r].reverse(), 19.0, 20.5)
}

function build(det: boolean): M {
  const m = mats()
  tower(m, det)
  parking(m, det)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.conc, material: finish('davies-concrete', 0xd8d1c4) },
    { part: m.roof, material: { ...PALETTE.roof, color: 0xb4b1aa } },
    { part: m.win, material: PALETTE.window },
    { part: m.shade, material: finish('davies-deck-shade', 0x55575a) },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Davies Pacific Center', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 84.1 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
