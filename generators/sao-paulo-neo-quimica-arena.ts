/**
 * Neo Química Arena (Arena Corinthians, "Itaquerão"; São Paulo; Coutinho,
 * Diegues, Cordeiro Arquitetos, opened 18 May 2014) — procedural,
 * CC0-1.0, no textures.  bun generators/sao-paulo-neo-quimica-arena.ts
 *
 * Writes two levels of detail in the same frame: models/sao-paulo-neo-quimica-arena.glb
 * (low) and models/sao-paulo-neo-quimica-arena.detail.glb (from zoom 16: stepped
 * tiers, ribs on the polycarbonate strip, the glass wall's mullions every
 * 12 m and floor lines, the trusses' diagonals, the lighting gantry under
 * the opening's edge, the east facade's louvre bands every 3 m, the west
 * building's end windows per 6 m bay and storey, the east wedges' ground
 * floor openings).
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (the pitch runs
 * north-south: the roof opening, inner way/327887612 of building
 * relation/4585475, is a 90.8 x 149.4 m rectangle squared to the grid).
 * Anchor -46.474243, -23.545318, the opening's centre.
 *
 * Identity, in order: the thick white roof slab over a rectangular
 * opening, arching up over the pitch's centreline, with trusses of posts
 * and lower chords under the opening's edges (jung3, lestenorte, metro); the tall west
 * building with its curved glass (LED) facade between white-tiled ends
 * (west, c1); the white east building (metro, estacao); the low,
 * single-tier end stands since the 2014 temporary seats were taken out
 * (breve, 2016 aerial); the plan tapering to the east (OSM).
 *
 * Plan, from OSM in this frame:
 *  - outline relation/4585475 outer way/218678632 (height 30): west face
 *    x -135 (an entrance block out to -150 at y -14..16), east face x 130;
 *    north edge y 110-114 over the western half, then sloping from y 95 at
 *    x 18 to y 81 at x 131; the south edge mirrors it (y -110..-113, then
 *    -93 at x 19 to -84 at x 130). Stepped at x 18 where the end stands
 *    stop.
 *  - roof part way/1554795631: x -122..123, the same taper (y 99..-98 on
 *    the west, 78..-81 on the east). The model carries the roof out to the
 *    two buildings' faces (x -135 and 130), as the photos show it flush.
 *  - opening: x -45.4..45.4, y -74.7..74.7.
 * Heights: ESTIMATED from the photos, scaled to OSM's 30 m: the roof
 * slab (4 m deep) centred 40 m up over the pitch's centreline, falling to
 * 28 m over the two buildings' faces (metro: the north end's edge arches
 * across the width); the trusses under the opening's edges 5 m deep; the west building's glass from 5 m to the roof, the tiers
 * (lower 1-12 m, boxes 12-16, upper 16-33 m west and 15-28 m east), the
 * end stands 1-18 m.
 *
 * Elevation 0: the map's terrain (Mapterhorn z12 only) reads 5-11 m round
 * the pitch and the west plaza and up to 20 m on the east hillside, with
 * the lowest ground under the footprint near the field; y = 0 is the field
 * and the west plaza (west, c1: the glass building stands on the plaza at
 * pitch level), and the east side sinks into the higher ground.
 *
 * terrain.ts check (z12): 4,500 of 27,800 m² of tops under the drawn
 * terrain, deepest 10.0 m (rework 3: the east wedges' low ends), all on the east side: the 30 m terrain rises
 * about 15 m from the west plaza to the east hillside across the site and
 * buries the east stand's lower rows. Kept true to the photos (the field
 * is level from west to east).
 *
 * Evidence (all EVIDENCE):
 *  - OSM as above; leisure=stadium way/218678632 (Q1362236, capacity
 *    61,606, opened 2014-05-18).
 *  - Photos:
 *    - breve: Alexandre Breveglieri, "ARENA CORINTHIANS.jpg", CC BY 2.0:
 *      aerial from the south after 2014: roof, opening, end stands.
 *      https://commons.wikimedia.org/wiki/File:ARENA_CORINTHIANS.jpg
 *    - metro: Anderson Bueno Pereira, "Arena Corinthians Vista do
 *      Metrô.jpg", CC BY-SA 4.0: from the north: roof edge, the arched
 *      long edges, the east building.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_Vista_do_Metr%C3%B4.jpg
 *    - estacao: Juan Benjamin Samaniêgo, "Arena Corinthians vista da
 *      Estação Corinthians–Itaquera.jpg", CC BY-SA 4.0: from the north-east.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_vista_da_Esta%C3%A7%C3%A3o_Corinthians%E2%80%93Itaquera.jpg
 *    - west: Edson Lopes Jr / A2 FOTOGRAFIA, "Arena Corinthians West
 *      Building.jpg", CC BY 2.0: the glass facade and white-tiled end.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_West_Building.jpg
 *    - c1: Jorge Morales Piderit, "Arena Corinthians 1.jpg", CC0: the west
 *      building's north-west corner at night, the roof edge.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_1.jpg
 *    - lestenorte: Anderson Bueno Pereira, "Arena Corinthians - Setores
 *      Leste-Norte.jpg", CC BY-SA 4.0: inside: the roof edge truss, stands.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_-_Setores_Leste-Norte.jpg
 *    - jung3: Mílton Jung, "Arena Corinthians" (Flickr 14474577522),
 *      CC BY 2.0: inside in 2014 (with the temporary end seats).
 *      https://www.flickr.com/photos/22155587@N02/14474577522
 *    - predio-oeste: Anderson Bueno Pereira, "Arena Corinthians - Prédio
 *      Oeste.jpg", CC BY-SA 4.0: the west building's glass wall at night.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_-_Pr%C3%A9dio_Oeste.jpg
 *    - c2: Jorge Morales Piderit, "Arena Corinthians 2.jpg", CC0: inside
 *      at night: the west stand's tiers, box ring and lighting gantry.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_2.jpg
 *    - tam2: Wagner Tamanaha, "Arena Corinthians (Itaquerao)
 *      (15501083345).jpg", CC BY-SA 2.0: inside, the south screen on posts.
 *      https://commons.wikimedia.org/wiki/File:Arena_Corinthians_(Itaquerao)_(15501083345).jpg
 *    - itaquera: ME/Portal da Copa/Juvenal Pereira, "Arena Itaquera.jpg",
 *      CC BY 3.0 BR: the stands under construction (the tiers' rake).
 *      https://commons.wikimedia.org/wiki/File:Arena_Itaquera.jpg
 *  - No lidar, NAIP or commercial imagery.
 *
 * Added in the rework: the lower tier runs right round the pitch with
 * rounded corners (lestenorte, pitch), the end stands rising behind it in
 * one rake; the LED glass wall leans out and curves back at its ends into
 * the white-tiled end walls (west, predio-oeste), with pale mullions; the
 * four sloping "sails" closing the gap between the roof's outer edge and
 * the end stands at the corners, the grey ones on the east and the ribbed
 * ones on the west (metro); the chord hung on posts under the roof's outer
 * edge over each end stand (metro); the video screens on the end stands'
 * backs (breve: the south one); more window bands in the detail model.
 *
 * Rework 3 (the detail bar), from the photos again (metro, estacao, west,
 * c1, breve, and c2, tam2 below):
 *  - the east building's ends are the east stand's white-tiled end walls,
 *    wedges about 22 m high at the facade sloping down to the ground about
 *    50 m in (metro, estacao: measured against the roof's height in the
 *    photo), with the stand's grey underside set back above them; before,
 *    full-height boxes with window bands. The east facade is the grey-white
 *    louvred wall (estacao), not white with window bands.
 *  - the west building's tiled ends lean in over the glass: the glass wall
 *    narrows by 9 m at each end toward the top (west, c1); a dark recessed
 *    band runs between the building's top and the roof slab (west, c1).
 *  - the polycarbonate strip round the opening widened to about 18 m on the
 *    long sides and 6 m on the ends (breve).
 *  - the low model's mullions moved to the detail model; the low glass is
 *    one calm sheet. Roof sampled more finely (128 rays).
 *
 * Invented or simplified: the sails are flat planes running out to a point
 * picked by eye; the end-edge chord's depth (9 m) and post count are
 * estimated; the roof's polycarbonate strip is a pale band all round; the
 * screens' size is estimated; the west building's ends past the roof are
 * plain white-tiled boxes. Doubts: every height but OSM's 30 m; the field's
 * level against the plazas.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE, windowVariant, FLOODLIGHT } from './palette'
import { face, strip, rayHit, se } from './seoul-world-cup-stadium'
import { beam, obox, rakeProfile } from './sao-paulo-morumbis'

type XY = [number, number]

// The roof's outer plan in this frame (OSM way/1554795631, carried out to the buildings' faces).
const ROOF: XY[] = [[-135, 104], [-43, 106], [-13, 104], [130, 81], [130, -82], [-14, -97], [-44, -99], [-135, -98]]
const OPEN = { x: 45.4, y: 74.7 }
/** The roof's mid-slab height: highest over the pitch's centreline, falling to the two buildings (metro). */
const ZR = (x: number) => 28 + 12 * (1 - Math.min(1, (x / 135) ** 2))
const SLAB = 4

/** North edge of the outline (the back of the north stand) at x, from OSM. */
const northEdge = (x: number) => (x < 18 ? 112 : 95 - (14 * (x - 18)) / 112)
const southEdge = (x: number) => (x < 19 ? -111 : -93 + (9 * (x - 19)) / 111)

/** An axis-aligned box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  face(p, [[x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1]], [0, 1, 0])
  face(p, [[x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1]], [-1, 0, 0])
  face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
  if (top) face(top, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
}

/** A rake: a sloping quad from a front line (z0) to a back line (z1), with its side walls and back wall to the ground. */
function rake(seat: Part, wall: Part, front: [XY, XY], back: [XY, XY], z0: number, z1: number, out: V3) {
  const [a, b] = front, [c, d] = back
  face(seat, [[a[0], a[1], z0], [b[0], b[1], z0], [d[0], d[1], z1], [c[0], c[1], z1]], [-out[0] * 0.4, -out[1] * 0.4, 1])
  face(wall, [[c[0], c[1], 0], [d[0], d[1], 0], [d[0], d[1], z1], [c[0], c[1], z1]], out)
}

type Lod = { n: number; detail: boolean }
const LOW: Lod = { n: 128, detail: false }
const DETAIL: Lod = { n: 192, detail: true }

/** The roof's outer edge (north, sy = 1, or south) at x, read off ROOF. */
function roofEdge(x: number, sy: number) {
  const pts = ROOF.filter(([, y]) => Math.sign(y) === sy).sort((p, q) => p[0] - q[0])
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]
    if (x >= x0 && x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
  }
  return pts[x < 0 ? 0 : pts.length - 1][1]
}

export function build(L: Lod) {
  const white = new Part(), stone = new Part(), glass = new Part(), seats = new Part(), dark = new Part(), band = new Part(), lamp = new Part()
  const D = L.detail

  // --- Roof slab: top and underside sampled radially between the opening and the outer plan.
  // radial samples, plus every corner of the opening and of the outer plan so both stay sharp
  const rect: XY[] = [[-OPEN.x, -OPEN.y], [OPEN.x, -OPEN.y], [OPEN.x, OPEN.y], [-OPEN.x, OPEN.y]]
  const norm = (a: number) => (a + 2 * Math.PI) % (2 * Math.PI)
  const phis = [...Array.from({ length: L.n }, (_, k) => (k / L.n) * 2 * Math.PI), ...[...rect, ...ROOF].map(([x, y]) => norm(Math.atan2(y, x)))]
    .sort((a, b) => a - b).filter((a, i, arr) => i === 0 || a - arr[i - 1] > 1e-3)
  const rIn = phis.map((p) => rayHit(rect, p)), rOut = phis.map((p) => rayHit(ROOF, p))
  const ringAt = (f: number, dz: number) => phis.map((p, k) => {
    const r = rIn[k] + f * (rOut[k] - rIn[k]), x = Math.cos(p) * r, y = Math.sin(p) * r
    return [x, y, ZR(x) + dz] as V3
  })
  const F = [0, 0.2, 0.45, 0.72, 1] // the first ring is the ribbed polycarbonate strip: about 18 m wide on the long sides, 6 m on the ends (breve)
  const tops = F.map((f) => ringAt(f, SLAB / 2)), bots = F.map((f) => ringAt(f, -SLAB / 2))
  for (let i = 0; i < F.length - 1; i++) {
    strip(i === 0 ? band : white, tops[i], tops[i + 1], () => [0, 0, 1], true)
    strip(white, bots[i], bots[i + 1], () => [0, 0, -1], true)
  }
  const OUTH = (q: V3): V3 => [q[0], q[1], 0]
  strip(white, bots[F.length - 1], tops[F.length - 1], OUTH, true, true) // outer fascia
  strip(white, bots[0], tops[0], (q) => [-q[0], -q[1], 0], true, true) // inner edge
  // the polycarbonate strip round the opening (breve: ribbed): white ribs across it every 6 m in the detail model
  if (D) {
    for (let k = 0; k < phis.length; k++) {
      const a = tops[0][k], b = tops[1][k]
      if (Math.hypot(a[0] - (tops[0][(k + 1) % phis.length][0]), a[1] - tops[0][(k + 1) % phis.length][1]) < 0.5) continue
      beam(white, [[a[0], a[1], a[2] + 0.15], [b[0], b[1], b[2] + 0.15]], 0.5, 0.3, [0, 0, 1])
    }
  }

  // the lighting gantry hung under the opening's edge (c2, tam2: a ring of floodlights) in the detail model
  if (D) beam(white, [...bots[0], bots[0][0]].map((q) => [q[0], q[1], q[2] - 0.9] as V3), 0.9, 0.7, [0, 0, 1])
  if (D) bots[0].forEach((a, k) => { // its lenses, toward the pitch
    const b = bots[0][(k + 1) % bots[0].length], long = Math.abs(b[0] - a[0]) < Math.abs(b[1] - a[1])
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.5) lamp.lens([a[0], a[1], a[2] - 0.9], [b[0], b[1], b[2] - 0.9], 0.46, long ? [-a[0], 0, 0] : [0, -a[1], 0], 0.51)
  })

  // --- Trusses under the opening's edges: lower chords 5 m under the slab, posts between (lestenorte, jung3).
  const chord = (a: XY, b: XY, m: number, side: V3, drop: number) => {
    const pts = Array.from({ length: m + 1 }, (_, i) => { const x = a[0] + ((b[0] - a[0]) * i) / m, y = a[1] + ((b[1] - a[1]) * i) / m; return [x, y, ZR(x) - SLAB / 2 - drop] as V3 })
    beam(white, pts, 1.4, 1.6, [0, 0, 1])
    for (const q of pts) beam(white, [q, [q[0], q[1], ZR(q[0]) - SLAB / 2]], 0.8, 0.8, side)
    if (D) for (let i = 0; i < m; i++) beam(white, [pts[i], [pts[i + 1][0], pts[i + 1][1], ZR(pts[i + 1][0]) - SLAB / 2]], 0.5, 0.5, side)
  }
  for (const s of [-1, 1]) {
    chord([s * (OPEN.x + 1), -OPEN.y], [s * (OPEN.x + 1), OPEN.y], D ? 12 : 6, [s, 0, 0], 5)
    chord([-88, s * (OPEN.y + 1)], [80, s * (OPEN.y + 1)], D ? 16 : 8, [0, s, 0], 5)
    // under the roof's outer edge over each end stand: a deeper chord hung on posts (metro: the north end)
    const ye = (x: number) => roofEdge(x, s) - s * 2
    const xs = Array.from({ length: (D ? 12 : 6) + 1 }, (_, i) => -66 + (96 * i) / (D ? 12 : 6))
    const pts = xs.map((x) => [x, ye(x), ZR(x) - SLAB / 2 - 9] as V3)
    beam(white, pts, 1.0, 1.2, [0, 0, 1])
    for (const q of pts) beam(white, [q, [q[0], q[1], ZR(q[0]) - SLAB / 2]], 0.7, 0.7, [0, s, 0])
  }

  // --- The west building: dark ground floor, then the LED glass wall, leaning out and curving back at its
  // ends into the white-tiled end walls (west, c1, predio-oeste), with pale mullions and floor lines.
  const WX = -135, wy = 97
  const gx = (y: number, z: number) => WX + 2.2 * (1 - z / 40) + 0.2 + 3.2 * Math.pow(Math.abs(y) / wy, 4)
  const gm = D ? 32 : 16
  const gys = Array.from({ length: gm + 1 }, (_, i) => -wy + (2 * wy * i) / gm)
  // the recessed dark ground floor, following the glass wall's curve a metre behind its foot
  strip(dark, gys.map((y) => [gx(y, 5) + 1, y, 0] as V3), gys.map((y) => [gx(y, 5) + 1, y, 5] as V3), () => [-1, 0, 0], false, true)
  const zTop = ZR(WX) - SLAB / 2, zG = zTop - 1.8
  // The glass narrows toward the top: the white-tiled ends lean in over it (west, c1: the joint between
  // glass and tile runs up and inward), so the glass's ends are a slanted line, WEDGE m in at the top.
  const WEDGE = 9
  const gTop = gys.map((y) => y * (1 - WEDGE / wy))
  strip(glass, gys.map((y) => [gx(y, 5), y, 5] as V3), gTop.map((y) => [gx(y, zG), y, zG] as V3), () => [-1, 0, 0.05], false, false)
  for (const sy of [-1, 1]) {
    const m = 4
    const slant = Array.from({ length: m + 1 }, (_, i) => { const t = i / m, y = sy * (wy - WEDGE * t), z = 5 + (zG - 5) * t; return [gx(y, z) - 0.06, y, z] as V3 })
    const end = slant.map((q) => [gx(sy * wy, q[2]) - 0.06, sy * wy, q[2]] as V3)
    if (sy > 0) strip(stone, slant, end, () => [-1, 0, 0], false, false)
    else strip(stone, end, slant, () => [-1, 0, 0], false, false)
  }
  // the dark recessed band between the building's top and the roof slab (west, c1), over a pale soffit
  strip(stone, gys.map((y) => [gx(y, zG) + 1.4, y, zG] as V3), gys.map((y) => [gx(y, zG), y, zG] as V3), () => [0, 0, -1], false, true)
  strip(dark, gys.map((y) => [gx(y, zG) + 1.4, y, zG] as V3), gys.map((y) => [gx(y, zG) + 1.4, y, zTop + 0.2] as V3), () => [-1, 0, 0], false, true)
  // mullions every 12 m and floor lines (detail only: the low model keeps the glass one calm sheet)
  if (D) for (let i = 0; i <= gm; i += 2) {
    const y = gys[i], yt = gTop[i]
    if (Math.abs(y) > wy - 2) continue
    beam(stone, [[gx(y, 5) - 0.25, y, 5], [gx(yt, zG) - 0.25, yt, zG]], 0.5, 0.4, [-1, 0, 0])
  }
  if (D) for (const z of [9.5, 14, 18.5, 23]) {
    const k = (z - 5) / (zG - 5)
    beam(stone, gys.map((y) => { const yy = y * (1 - (WEDGE / wy) * k); return [gx(yy, z) - 0.2, yy, z] as V3 }), 0.35, 0.3, [0, 0, 1])
  }
  // the white-tiled end walls and the building's inner face behind the stands
  for (const sy of [-1, 1]) {
    const y = sy * wy
    face(stone, [[WX, y, 0], [-88, y, 0], [-88, y, ZR(-88) - SLAB / 2], [WX, y, ZR(WX) - SLAB / 2]], [0, sy, 0])
  }
  // the ground-floor soffit over the recessed glazing
  strip(stone, gys.map((y) => [WX, y, 5] as V3), gys.map((y) => [gx(y, 5) + 1, y, 5] as V3), () => [0, 0, -1], false, true)
  // the west building's white-tiled ends, full height, running past the roof to the outline's ends (breve), and the west entrance block
  for (const sy of [-1, 1]) box(stone, WX, -88, sy > 0 ? wy : -111, sy > 0 ? 112 : -wy, 0, 29.5)
  // window bands on those ends (metro: the west building's north end; predio-oeste)
  for (const sy of [-1, 1]) for (const [z0, z1] of D ? [[8, 11], [13, 16], [18, 21], [23, 26]] : [[8, 12], [17, 21]]) {
    const y = sy * (sy > 0 ? 112.05 : 111.05)
    // grouped bands in the low model, a panel per 6 m bay and storey in the detail model
    const bays: Array<[number, number]> = D ? Array.from({ length: 6 }, (_, i) => [WX + 5 + i * 6.2, WX + 5 + i * 6.2 + 5] as [number, number]) : [[WX + 5, -93]]
    for (const [xa, xb] of bays) face(dark, [[xa, y, z0], [xb, y, z0], [xb, y, z1], [xa, y, z1]], [0, sy, 0])
  }
  box(stone, -150, WX, -14, 16, 0, 7)

  // --- The east building: a grey-white louvred wall under the roof's fascia (estacao), and at each end the
  // east stand's white-tiled end wall, a wedge high at the facade and sloping down toward the pitch (metro,
  // estacao, breve), with the stand's grey underside showing above it, set back, up to the roof.
  const EX = 130, ey0 = -82, ey1 = 81, zE = 22
  face(stone, [[EX, ey0, 0], [EX, ey1, 0], [EX, ey1, ZR(EX) - SLAB / 2], [EX, ey0, ZR(EX) - SLAB / 2]], [1, 0, 0])
  if (D) for (let z = 3; z < ZR(EX) - SLAB / 2 - 1; z += 3) beam(white, [[EX + 0.2, ey0 + 1, z], [EX + 0.2, ey1 - 1, z]], 0.35, 0.3, [1, 0, 0])
  for (const y of [ey0, ey1]) {
    const sy = Math.sign(y), yi = y - sy * 3
    face(stone, [[80, y, 0], [EX, y, 0], [EX, y, zE], [80, y, 3]], [0, sy, 0])
    face(stone, [[80, y, 3], [EX, y, zE], [EX, yi, zE], [80, yi, 3]], [-0.35, 0, 1])
    face(seats, [[80, yi, 3], [EX, yi, zE], [EX, yi, ZR(EX) - SLAB / 2], [80, yi, ZR(80) - SLAB / 2]], [0, sy, 0])
    if (D) for (let x = 86; x < EX - 4; x += 7) {
      const zt = 3 + ((zE - 3) * (x + 4 - 80)) / (EX - 80) - 1.5
      if (zt > 4) face(dark, [[x, y + sy * 0.05, 1.5], [x + 4, y + sy * 0.05, 1.5], [x + 4, y + sy * 0.05, Math.min(zt, 2.5 + zt / 2)], [x, y + sy * 0.05, Math.min(zt, 2.5 + zt / 2)]], [0, sy, 0])
    }
  }

  // --- The sloping "sails" at the four corners (metro: the grey one over the east end of the north stand and
  // the ribbed one over its west end): planes closing the gap from the roof's outer edge down to the back of
  // the end stand, wide at the buildings and running out toward the middle.
  for (const sy of [-1, 1]) {
    const edge = sy > 0 ? northEdge : southEdge
    for (const [x0, x1, xm, part] of [[-88, -50, -30, band], [80, 40, 15, stone]] as const) {
      const top = (x: number): V3 => [x, roofEdge(x, sy) - sy * 1.5, ZR(x) - SLAB / 2]
      const bot = (x: number): V3 => [x, edge(x) - sy * 2, 20]
      face(part, [bot(x0), bot(xm), top(x1), top(x0)], [0, sy, -0.7])
      face(white, [bot(x0), top(x0), [x0, roofEdge(x0, sy) - sy * 1.5, 20]], [x0 < 0 ? -1 : 1, 0, 0])
    }
  }

  // --- Stands. The lower tier runs right round the pitch with rounded corners (lestenorte, pitch, seating):
  // offsets d of a squarish superellipse about the pitch's front line. On the long sides the box ring and an
  // upper tier sit behind it; the ends carry on in one rake to the back of the end stands.
  const sn = D ? 128 : 64
  const sp = Array.from({ length: sn }, (_, k) => (k / sn) * 2 * Math.PI)
  const ST = (d: number, z: number) => sp.map((p) => { const r = se(p, 42 + d, 60 + d, 7); return [Math.cos(p) * r, Math.sin(p) * r, z] as V3 })
  const IN = (q: V3): V3 => [-q[0], -q[1], 0]
  strip(dark, ST(0, 0), ST(0, 1), IN, true, true) // pitch wall
  const prof = rakeProfile(0, 1, 20, 12, D ? 14 : 0)
  for (let i = 0; i < prof.length - 1; i++) {
    const riser = prof[i + 1][0] - prof[i][0] < 0.01
    strip(seats, ST(prof[i][0], prof[i][1]), ST(prof[i + 1][0], prof[i + 1][1]), riser ? IN : () => [0, 0, 1], true, !riser)
  }
  const SY = 80
  // the walkway deck filling each corner between the rounded lower tier's back (d 20) and the square
  // corner where the upper tier's end and the end stand's front meet
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const back = ST(20, 12).filter((q) => sx * q[0] > 40 && sy * q[1] > 58 && sx * q[0] < 62.01 && sy * q[1] < 80.01)
      .sort((p, q) => Math.atan2(sy * p[1], sx * p[0]) - Math.atan2(sy * q[1], sx * q[0]))
    const pts: V3[] = [[sx * 62, sy * 58, 12], ...back, [sx * 40, sy * 80, 12]]
    const corner: V3 = [sx * 62, sy * 80, 12]
    for (let i = 0; i < pts.length - 1; i++) face(stone, [corner, pts[i], pts[i + 1]], [0, 0, 1])
  }
  for (const [sx, back, zb] of [[-1, 88, 33], [1, 80, 28]] as const) {
    const X = (v: number) => sx * v
    const out: V3 = [sx, 0, 0]
    const mid = 62
    face(dark, [[X(mid), -SY + 18, 12], [X(mid), SY - 18, 12], [X(mid), SY - 18, 16], [X(mid), -SY + 18, 16]], [-sx, 0, 0])
    const up = rakeProfile(mid, 16, back, zb, D ? 18 : 0)
    for (let i = 0; i < up.length - 1; i++) {
      const [d0, z0] = up[i], [d1, z1] = up[i + 1], riser = d1 - d0 < 0.01
      face(seats, [[X(d0), -SY, z0], [X(d0), SY, z0], [X(d1), SY, z1], [X(d1), -SY, z1]], riser ? [-sx, 0, 0] : [0, 0, 1])
    }
    face(stone, [[X(back), -SY, 0], [X(back), SY, 0], [X(back), SY, zb], [X(back), -SY, zb]], out)
    // the upper tier's ends
    for (const sy of [-1, 1]) {
      const pr: Array<[number, number]> = [[mid, 12], [mid, 16], [back, zb], [back, 12]]
      face(stone, pr.map(([v, z]) => [X(v), sy * SY, z] as V3), [0, sy, 0])
      face(stone, [[X(mid), sy * (SY - 18), 12], [X(mid), sy * SY, 12], [X(mid), sy * SY, 16], [X(mid), sy * (SY - 18), 16]], [-sx, 0, 0])
    }
  }
  for (const sy of [-1, 1]) {
    const edge = sy > 0 ? northEdge : southEdge
    const xs = [-88, -44, 18, 80]
    for (let i = 0; i < xs.length - 1; i++) {
      const xa = xs[i], xb = xs[i + 1]
      const ya = edge(xa) - sy * 2, yb = edge(xb) - sy * 2
      rake(seats, stone, [[xa, sy * SY], [xb, sy * SY]], [[xa, ya], [xb, yb]], 12, 20, [0, sy, 0])
      // the riser under the rake's front, down to the lower tier
      face(stone, [[xa, sy * SY, 0], [xb, sy * SY, 0], [xb, sy * SY, 12], [xa, sy * SY, 12]], [0, -sy, 0])
    }
    // the stand's side walls against the buildings
    for (const [x, nx] of [[-88, -1], [80, 1]] as const) {
      const y1 = edge(x) - sy * 2
      face(stone, [[x, sy * SY, 0], [x, y1, 0], [x, y1, 20], [x, sy * SY, 12]], [nx, 0, 0])
    }
    // the video screen on the end stand's back, facing the pitch (breve: the south end)
    const ys = edge(-10) - sy * 4
    for (const j of [-1, 1]) beam(stone, [[-10 + j * 10, ys + sy * 0.8, 18], [-10 + j * 10, ys + sy * 0.8, 30]], 0.8, 0.8, [0, sy, 0])
    obox(stone, [-10, ys + sy * 0.6, 0], [1, 0, 0], [0, sy, 0], 13, 0.7, 21, 30, stone, false)
    face(dark, [[-22.3, ys - sy * 0.15, 21.6], [2.3, ys - sy * 0.15, 21.6], [2.3, ys - sy * 0.15, 29.4], [-22.3, ys - sy * 0.15, 29.4]], [0, -sy, 0])
  }

  const lit = (_p: V3, nn: V3) => (nn[2] > 0.6 ? 0.1 : 0.5)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: white, material: { ...finish('arena-white', 0xeeeeea), floodlight: lit } },
    { part: stone, material: finish('arena-tile', 0xd8d6d0) },
    { part: glass, material: { ...PALETTE.window, color: 0x8ea3b4 } },
    { part: seats, material: finish('arena-seat-grey', 0xa2a7ab) },
    { part: dark, material: windowVariant(2, 0x5a646c) },
    { part: band, material: { ...PALETTE.glass, color: 0xc4ced4 } },
    { part: lamp, material: FLOODLIGHT },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (process.env.DEBUG) console.log(file, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Neo Química Arena', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 0, elevation: 0, height: 42,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('sao-paulo-neo-quimica-arena.glb', build(LOW), 6500, 250_000)
  await write('sao-paulo-neo-quimica-arena.detail.glb', build(DETAIL), 40_000, 1536 * 1024)
}
