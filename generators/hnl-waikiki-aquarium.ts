/**
 * Waikīkī Aquarium, Kalākaua Avenue, Honolulu (the present building 1955,
 * run by the University of Hawaiʻi; founded 1904) — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/hnl-waikiki-aquarium.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 0 (model +y north). The
 * entrance faces Kalākaua Avenue, to the east; the sea is to the west.
 * Anchor = the centroid of the OSM building way/421394814,
 * -157.8218141, 21.2657925.
 *
 * What makes it recognisable: a low, flat-roofed 1950s group in tan
 * render and brown trim, with a long curved two-storey-high gallery on
 * the north side and two taller tank halls behind; on the street the
 * entrance block between two rough stone pylons, a brown fascia carrying
 * the AQUARIUM letters on struts, and a thin white cantilever canopy that
 * runs on north along the low wing.
 *
 * Evidence
 * - OSM: building way/421394814 (building=commercial, 1 level, flat roof),
 *   inside the grounds way/1111853537 (tourism=aquarium). OSM maps one
 *   building outline; nothing else on the grounds is freestanding at map
 *   scale.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 0.5 m grid, median
 *   filtered against the palms. Ground level, 2.4-2.6 m above ground_min
 *   across the site. Above ground: the curved gallery x -30..14,
 *   y 9..20, 6-6.3 m; tank halls x -16..-8, y 0..9 near 7 m and
 *   x -7..0, y -8..-2 near 6.8 m; the south-west wing x -33..-8 3.5-4 m;
 *   the middle 3-3.5 m; the entrance block x 8..27, y -12..2, 4.5 m; the
 *   north low wing x 10..25, y 2..19, 3.5 m. The OSM outline sits about
 *   3 m south of the lidar roofs; the lidar is followed. The south wing
 *   (OSM x 18..28, y -28..-12) is under the trees in the lidar; its height
 *   is estimated.
 * - Estimated from the photos against those heights: stone pylons 1.5 m
 *   square, 6.2 m; fascia 3.4-4.6 m; canopy 3.2-3.5 m, 4 m deep; glazing
 *   to 3.0 m.
 * - Colours from the photos: tan render, brown fascia and louvre panels,
 *   brown-ochre stone pylons, white canopy and eaves.
 *
 * Photos (all evidence):
 *  - Waikiki Aquarium entrance.JPG, Meowmeow10, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Waikiki_Aquarium_entrance.JPG
 *  - Waikiki Aquarium (7733361682).jpg, Simon_sees, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Waikiki_Aquarium_(7733361682).jpg
 *  - Waikiki Aquarium - panoramio.jpg, kajikawa, CC BY 3.0
 *    https://commons.wikimedia.org/wiki/File:Waikiki_Aquarium_-_panoramio.jpg
 *  No look-only sources. No commercial imagery. No open photo shows the
 *  sea side; its walls are plain.
 *
 * Elevation 0. The drawn terrain (Mapterhorn z15) falls about 1.5 m from
 * the street to the sea across the footprint, where the lidar ground is
 * level. Built at true ground the entrance would sink about 1.3-1.6 m into the
 * drawn slope, so the building stands 1.35 m up: its walls run down to the
 * lowest drawn ground (y = 0, at the sea end), with a step at the
 * entrance; the heights above are measured from that floor.
 *
 * Low model: plinth, curved gallery with its louvre band and eave, the
 * two tank halls, the low wings, the entrance block with pylons, fascia,
 * glazing and both canopies.
 * Detail model adds: the AQUARIUM letters and their struts, louvre slats,
 * glazing mullions, roof plant, the gallery's window band.
 *
 * Left out: the palms, the lawn and the striped sculpture, the outdoor
 * exhibits and the seawall.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'hnl-waikiki-aquarium'
const ANCHOR: [number, number] = [21.2657925, -157.8218141]
const BEARING = 0
const PL = 1.35 // plinth (see the header)
const GC: [number, number] = [-3, -41], R0 = 52, R1 = 60.5, A0 = 76, A1 = 128, GH = 6.2 // curved gallery
const EX = 27 // entrance face

type M = { wall: Part; stone: Part; brown: Part; white: Part; roof: Part; glass: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** A flat-roofed block on the plinth: render walls, a roof, a white eave band. */
function block(m: M, x0: number, x1: number, y0: number, y1: number, h: number, eave = 0.4) {
  box(m.wall, x0, x1, y0, y1, 0, PL + h - eave, 'bt')
  box(m.white, x0 - 0.3, x1 + 0.3, y0 - 0.3, y1 + 0.3, PL + h - eave, PL + h, 'bt')
  box(m.roof, x0 - 0.3, x1 + 0.3, y0 - 0.3, y1 + 0.3, PL + h - 0.01, PL + h, 'bwesn')
}

function build(det: boolean): M {
  const m: M = { wall: new Part(), stone: new Part(), brown: new Part(), white: new Part(), roof: new Part(), glass: new Part() }

  // the walls run down to y = 0 (the plinth, see the header); a step in
  // front of the entrance
  box(m.roof, EX, EX + 4.0, -12.6, 2.0, 0, PL, 'bw')

  // ---- the curved gallery (annular sector)
  {
    const n = det ? 18 : 9
    const P = (r: number, i: number, z: number): V3 => {
      const a = ((A0 + ((A1 - A0) * i) / n) * Math.PI) / 180
      return [GC[0] + r * Math.cos(a), GC[1] + r * Math.sin(a), z]
    }
    const zt = PL + GH, ze = zt - 0.5
    for (let i = 0; i < n; i++) {
      const am = ((A0 + ((A1 - A0) * (i + 0.5)) / n) * Math.PI) / 180
      const no: V3 = [Math.cos(am), Math.sin(am), 0], ni: V3 = [-no[0], -no[1], 0]
      face(m.wall, [P(R1, i, 0), P(R1, i + 1, 0), P(R1, i + 1, ze), P(R1, i, ze)], no)
      face(m.wall, [P(R0, i, 0), P(R0, i + 1, 0), P(R0, i + 1, ze), P(R0, i, ze)], ni)
      // eave band and roof
      face(m.white, [P(R1 + 0.6, i, ze), P(R1 + 0.6, i + 1, ze), P(R1 + 0.6, i + 1, zt), P(R1 + 0.6, i, zt)], no)
      face(m.white, [P(R0 - 0.6, i, ze), P(R0 - 0.6, i + 1, ze), P(R0 - 0.6, i + 1, zt), P(R0 - 0.6, i, zt)], ni)
      face(m.white, [P(R0 - 0.6, i, ze), P(R1 + 0.6, i, ze), P(R1 + 0.6, i + 1, ze), P(R0 - 0.6, i + 1, ze)], [0, 0, -1])
      face(m.roof, [P(R0 - 0.6, i, zt), P(R1 + 0.6, i, zt), P(R1 + 0.6, i + 1, zt), P(R0 - 0.6, i + 1, zt)], [0, 0, 1])
      // the upper louvre band, outside and towards the court
      for (const [r, nn] of [[R1 + 0.08, no], [R0 - 0.08, ni]] as const) {
        face(m.brown, [P(r, i + 0.08, PL + 3.6), P(r, i + 0.92, PL + 3.6), P(r, i + 0.92, PL + 5.0), P(r, i + 0.08, PL + 5.0)], nn)
        if (det) face(m.glass, [P(r, i + 0.1, PL + 1.0), P(r, i + 0.9, PL + 1.0), P(r, i + 0.9, PL + 2.4), P(r, i + 0.1, PL + 2.4)], nn)
      }
      if (det) for (let k = 1; k < 5; k++) {
        const z = PL + 3.6 + k * 0.28
        for (const [r, nn] of [[R1 + 0.15, no], [R0 - 0.15, ni]] as const)
          face(m.white, [P(r, i + 0.08, z), P(r, i + 0.92, z), P(r, i + 0.92, z + 0.05), P(r, i + 0.08, z + 0.05)], nn)
      }
    }
    for (const [i, s] of [[0, -1], [n, 1]] as const) {
      const a = ((i === 0 ? A0 : A1) * Math.PI) / 180, nn: V3 = [-Math.sin(a) * s, Math.cos(a) * s, 0]
      face(m.wall, [P(R0, i, 0), P(R1, i, 0), P(R1, i, ze), P(R0, i, ze)], nn)
    }
  }

  // ---- tank halls, the wings, the middle
  block(m, -16, -8, 0, 9.5, 7.0)
  block(m, -7, 0, -8, -2, 6.8)
  block(m, -33, -8, -9, 7, 3.8)
  block(m, -8, 8, -9, 10, 3.4)
  block(m, 10, 25.5, 2, 19, 3.6)
  block(m, 18, 26.5, -28, -12, 3.4)
  block(m, 8, EX - 0.3, -12, 2, 4.6, 0.2)

  // ---- the entrance front
  // brown fascia between the pylons, the sign band
  box(m.brown, EX - 0.2, EX + 0.5, -11, 0.4, PL + 3.45, PL + 5.0, 'bw')
  // stone pylons
  for (const y0 of [-12.6, 0.46]) box(m.stone, EX - 1.0, EX + 0.6, y0, y0 + 1.6, 0, PL + 6.2) // the north pylon's face 0.06 past the wing wall
  // glazing and doors under the canopy
  face(m.glass, [[EX + 0.02, -10.6, PL], [EX + 0.02, 0.2, PL], [EX + 0.02, 0.2, PL + 3.0], [EX + 0.02, -10.6, PL + 3.0]], [1, 0, 0])
  // the main canopy, north along the low wing, and the lower one south
  box(m.white, EX - 1.5, EX + 4.0, -9, 15, PL + 3.0, PL + 3.5, '')
  box(m.white, EX - 0.5, EX + 2.5, -19, -12.6, PL + 2.85, PL + 3.0, '')
  // canopy posts
  for (const y of [-6.5, -3, 0.5, 6, 12]) box(m.white, EX + 3.4, EX + 3.6, y - 0.1, y + 0.1, PL, PL + 3.0, 'bt')
  // low wings: louvre panels on the street
  for (const y of [4, 8, 12, 16]) box(m.brown, 25.5, 25.57, y - 1.4, y + 1.4, PL + 1.0, PL + 2.4, 'bw')
  face(m.glass, [[25.57, 5.45, PL], [25.57, 6.55, PL], [25.57, 6.55, PL + 2.6], [25.57, 5.45, PL + 2.6]], [1, 0, 0]) // the door between the louvres
  for (const y of [-26, -22, -18, -14.5]) box(m.brown, 26.5, 26.57, y - 1.3, y + 1.3, PL + 1.1, PL + 2.2, 'bw')
  // the tank halls' upper windows to the east
  box(m.brown, -8.0, -7.93, 1, 8.5, PL + 4.6, PL + 6.0, 'bw')

  if (det) {
    // AQUARIUM letters (as a band of white blocks) on struts above the fascia
    for (let i = 0; i < 8; i++) {
      const y = -8.6 + i * 1.05
      box(m.white, EX + 0.5, EX + 0.6, y, y + 0.7, PL + 4.0, PL + 4.75, 'bw')
    }
    for (const y of [-9.5, -6, -2.5, 0]) {
      const A: V3 = [EX + 0.5, y, PL + 4.9], B: V3 = [EX + 3.9, y + 1.2, PL + 3.45]
      face(m.white, [A, B, [B[0], B[1], B[2] + 0.1], [A[0], A[1], A[2] + 0.1]], [0, 1, 0])
      face(m.white, [A, B, [B[0], B[1], B[2] + 0.1], [A[0], A[1], A[2] + 0.1]], [0, -1, 0])
    }
    // glazing mullions
    for (let y = -10.6; y <= 0.3; y += 1.8) box(m.white, EX + 0.02, EX + 0.1, y - 0.05, y + 0.05, PL, PL + 3.0, 'bw')
    box(m.white, EX + 0.02, EX + 0.1, -10.6, 0.2, PL + 2.2, PL + 2.28, 'bw')
    // stone coursing on the pylons
    for (const y0 of [-12.6, 0.4]) for (let z = PL + 0.8; z < PL + 6; z += 0.8) box(m.brown, EX + 0.6, EX + 0.67, y0 + 0.05, y0 + 1.55, z, z + 0.04, 'bw')
    // louvre slats on the low wings
    for (const y of [4, 8, 12, 16]) for (let k = 1; k < 5; k++) box(m.white, 25.57, 25.64, y - 1.4, y + 1.4, PL + 1.0 + k * 0.28, PL + 1.04 + k * 0.28, 'bw')
    // roof plant
    for (const [x, y] of [[-12, 4], [0, 3], [15, 10], [20, 6], [-24, -2], [22, -20]]) box(m.roof, x - 1.2, x + 1.2, y - 0.8, y + 0.8, PL + 3.4, PL + 4.4)
  }
  return m
}

const MAXH = PL + 7.0
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: finish('render-tan', 0xcdaf8f) },
    { part: m.stone, material: finish('pylon-stone', 0xa8875f) },
    { part: m.brown, material: finish('fascia-brown', 0x6e4a36) },
    { part: m.white, material: finish('canopy-white', 0xebeae4) },
    { part: m.roof, material: finish('roof-grey', 0xa9a69e) },
    { part: m.glass, material: PALETTE.window },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Waikīkī Aquarium', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
