/**
 * Catedral de Santa María la Real de la Almudena, Madrid: original
 * procedural geometry, CC0-1.0. Writes
 * models/madrid-catedral-de-la-almudena.glb and .detail.glb.
 * bun generators/madrid-catedral-de-la-almudena.ts
 *
 * Begun 1883 to Francisco de Cubas's Gothic design, finished in 1993 with
 * Fernando Chueca Goitia and Carlos Sidro's neoclassical exterior, which
 * faces the Palacio Real across the Plaza de la Armería.
 * Identity, in order (with the photo that shows it):
 *  1. the dome over the crossing, slate blue-grey on a tall drum, with its
 *     lantern and cross (Catedrales e Iglesias 3226922155 and 3227774324;
 *     Carlos ZGZ 15731122597 for the lantern);
 *  2. the main front to the north: two storeys of columns in a portico
 *     between two square bell towers with octagonal belfries and spires
 *     (Catedrales e Iglesias, both);
 *  3. the pale grey-white stone and the slate of the gabled nave and
 *     transepts (all).
 *
 * Frame: north up, BEARING 0: x east, y north, z up, metres. Origin = the
 * area centroid of OSM relation/75658.
 *
 * Evidence
 * - OSM (ODbL): relation/75658 (the cathedral) and its building:parts,
 *   copied below, with height and min_height: the nave and transepts
 *   (way/337694410..412, 25.8 m, gabled), the aisles and chapels (12 m),
 *   the crossing (way/337694409, 29 m), the dome (way/337694417, 27-60 m,
 *   roof:height 15), its lantern (way/337694416, to 73 m, roof:height 7),
 *   the portico (way/337884244, 26 m; columns way/337884248..253; its upper
 *   order way/337694701, 26-30 m, gabled). OSM maps no bell towers.
 * - Photos (Flickr via Openverse, all EVIDENCE):
 *   - "Catedral de la Almudena,Madrid,España.", Catedrales e Iglesias,
 *     CC BY 2.0, https://www.flickr.com/photos/12950131@N06/3226922155 and
 *     /3227774324 : the north front with the dome behind, close and from
 *     the Plaza de la Armería;
 *   - "Catedral de la Almudena, Madrid", Carlos ZGZ, CC0,
 *     https://www.flickr.com/photos/31810462@N07/15731122597 : the
 *     lantern and its cross against the sky.
 *   No look-only source, no commercial imagery, no 3D tiles, no lidar.
 *
 * Numbers: the plan and the heights of the nave, aisles, dome and lantern
 * are OSM's. The bell towers are photo-scaled against the 26 m portico in
 * 3227774324: 9.2 m square, the shaft to 30 m, the belfry to 41 m, the
 * spire's cross about 52 m; placed at the ends of the portico.
 * Estimated: the drum's windows (16 round the drum), the gable pitch.
 * Left out: the statues on the front, the bronze doors.
 *
 * Night: the north front and dome are floodlit; the portico is `entrance`.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods, type Layer } from './madrid-torre-moeve'
import { type XY } from './chi-aon-center'
import { turned } from './barcelona-arc-de-triomf'
import { centroid, extrude, pinnacle, simplify, topOf, wallOf, windows, type Mass } from './madrid-osm-parts'

const DOME_C: XY = [-10.2, -17.4], DRUM_R = 10.6
const DRUM = 45, DOME_TOP = 60, LANTERN = 66, CROSS = 73
const TOWERS: XY[] = [[-23.2, 33.5], [11.8, 31.8]], TW = 4.6
const PORTICO = { a: [7.0, 37.5] as XY, b: [-17.7, 39.7] as XY } // the portico block's north face

function masses(): { solid: Mass[]; columns: XY[] } {
  const solid: Mass[] = [], columns: XY[] = []
  for (const [id, h, minH, roof, roofH, ring] of PARTS) {
    if (id === 337694417 || id === 337694416) continue // the dome and lantern are turned below
    const r = simplify(ring, 0.3)
    const area = Math.abs(ring.reduce((s, a, i) => { const b = ring[(i + 1) % ring.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2)
    if (area < 3) { columns.push(centroid(ring)); continue }
    if (roof === 'gabled') { const rise = roofH || (h > 20 ? 4.5 : 3); solid.push({ ring: r, z0: minH, z1: h - rise, roof: 'gable', rise }); continue }
    if (roof === 'pyramidal' || roof === 'hipped') { const rise = roofH || 3; solid.push({ ring: r, z0: minH, z1: h - rise, roof: roof === 'hipped' ? 'hip' : 'pyramid', rise }); continue }
    if (roof === 'skillion' && roofH > 0) { solid.push({ ring: r, z0: minH, z1: h - roofH / 2 }); continue }
    solid.push({ ring: r, z0: minH, z1: h })
  }
  return { solid, columns }
}

function tower(stone: Part, roof: Part, win: Part, x: number, y: number, detail: boolean) {
  const sq = (w: number): XY[] => [[x - w, y - w], [x + w, y - w], [x + w, y + w], [x - w, y + w]]
  const shaft: Mass = { ring: sq(TW), z0: 0, z1: 30 }
  extrude([shaft], stone, roof)
  // the belfry: a smaller square with an arched opening each side, corner urns
  const bel = sq(TW - 0.6)
  extrude([{ ring: bel, z0: 30, z1: 41 }], stone, roof)
  for (let i = 0; i < 4; i++) {
    const { L, P } = wallOf(bel[i], bel[(i + 1) % 4])
    win.quad(P(L / 2 - 1.4, 32, 0.05), P(L / 2 + 1.4, 32, 0.05), P(L / 2 + 1.4, 38.6, 0.05), P(L / 2 - 1.4, 38.6, 0.05))
    if (detail) win.quad(P(L / 2 - 0.8, 22, 0.05), P(L / 2 + 0.8, 22, 0.05), P(L / 2 + 0.8, 26, 0.05), P(L / 2 - 0.8, 26, 0.05))
    pinnacle(stone, sq(TW)[i][0] + (x - sq(TW)[i][0]) * 0.12, sq(TW)[i][1] + (y - sq(TW)[i][1]) * 0.12, 0.35, 30, 31.4, 0.8)
  }
  // the octagonal cupola and spire, slate, with a ball and cross
  const oct = Array.from({ length: 8 }, (_, k) => [x + (TW - 0.9) * Math.cos((k + 0.5) * Math.PI / 4), y + (TW - 0.9) * Math.sin((k + 0.5) * Math.PI / 4)] as XY)
  topOf(roof, { ring: oct, z0: 41, z1: 41, roof: 'pyramid', rise: 9 })
  turned(stone, x, y, [[0.4, 49.6], [0.4, 50.3], [0.08, 50.6], [0.08, 52], [0, 52]], 4)
}

function build(detail: boolean): Layer[] {
  const stone = new Part(), roof = new Part(), win = new Part(), door = new Part()
  const { solid, columns } = masses()
  const walls = extrude(solid, stone, roof)
  windows(win, walls, { storey: 6.5, first: 3, pitch: detail ? 4.6 : 6.9, bay: detail ? 1.6 : 2.2, minLen: 8, top: 24 })
  // the portico: the wall behind the columns is the lit entrance
  {
    const { L, P } = wallOf(PORTICO.a, PORTICO.b)
    door.quad(P(1, 0, 0.05), P(L - 1, 0, 0.05), P(L - 1, 23.5, 0.05), P(1, 23.5, 0.05))
  }
  for (const [x, y] of columns) turned(stone, x, y, [[0.75, 0], [0.75, 0.8], [0.62, 1], [0.55, 11.6], [0.8, 12], [0.62, 12.4], [0.55, 23.6], [0.8, 24]], detail ? 8 : 5)
  // the drum, windows round it, the dome, the lantern and cross
  const seg = detail ? 24 : 16
  turned(stone, DOME_C[0], DOME_C[1], [[DRUM_R, 27], [DRUM_R, DRUM - 1.2], [DRUM_R + 0.5, DRUM - 0.6], [DRUM_R + 0.5, DRUM], [DRUM_R - 0.2, DRUM]], seg)
  const nw = detail ? 16 : 8
  for (let k = 0; k < nw; k++) {
    const t = ((k + 0.5) / nw) * 2 * Math.PI, u: XY = [Math.cos(t), Math.sin(t)], tn: XY = [-u[1], u[0]], w = detail ? 0.9 : 1.4
    const P = (s: number, z: number): V3 => [DOME_C[0] + u[0] * (DRUM_R * Math.cos(Math.PI / seg) + 0.05) + tn[0] * s, DOME_C[1] + u[1] * (DRUM_R * Math.cos(Math.PI / seg) + 0.05) + tn[1] * s, z]
    win.quad(P(-w, 34), P(w, 34), P(w, 41), P(-w, 41))
  }
  const prof: XY[] = []
  const n = detail ? 9 : 5, R0 = DRUM_R - 0.3, rl = 2.6
  for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 2); prof.push([rl + (R0 - rl) * Math.cos(a), DRUM + (DOME_TOP - DRUM) * Math.sin(a)]) }
  turned(roof, DOME_C[0], DOME_C[1], prof, seg)
  turned(stone, DOME_C[0], DOME_C[1], [[rl, DOME_TOP], [rl, LANTERN - 0.6], [rl + 0.3, LANTERN - 0.3], [rl + 0.3, LANTERN]], detail ? 12 : 8)
  turned(roof, DOME_C[0], DOME_C[1], [[rl + 0.3, LANTERN], [1.2, LANTERN + 2.4], [0.4, LANTERN + 4.2], [0.25, LANTERN + 5]], detail ? 12 : 8)
  turned(stone, DOME_C[0], DOME_C[1], [[0.4, LANTERN + 5], [0.4, LANTERN + 5.6], [0.1, LANTERN + 5.9], [0.1, CROSS], [0, CROSS]], 4)
  // the cross's arm
  stone.quad([DOME_C[0], DOME_C[1] - 0.7, CROSS - 1.7], [DOME_C[0], DOME_C[1] + 0.7, CROSS - 1.7], [DOME_C[0], DOME_C[1] + 0.7, CROSS - 1.35], [DOME_C[0], DOME_C[1] - 0.7, CROSS - 1.35])
  stone.quad([DOME_C[0], DOME_C[1] + 0.7, CROSS - 1.7], [DOME_C[0], DOME_C[1] - 0.7, CROSS - 1.7], [DOME_C[0], DOME_C[1] - 0.7, CROSS - 1.35], [DOME_C[0], DOME_C[1] + 0.7, CROSS - 1.35])
  for (const [x, y] of TOWERS) tower(stone, roof, win, x, y, detail)
  const lit = (_p: V3, nn: V3) => (nn[2] > 0.7 ? 0.3 : 1)
  return [
    { part: stone, material: { ...finish('almudena-stone', 0xe6e2da), floodlight: lit } },
    { part: roof, material: { ...finish('almudena-slate', 0x66727e), floodlight: lit } },
    { part: win, material: PALETTE.window },
    { part: door, material: PALETTE.entrance },
  ]
}

// [OSM way, height, min_height, roof:shape, roof:height, ring]
const PARTS: [number, number, number, string, number, XY[]][] = [
  [337694409, 29, 0, "flat", 0, [[-21.9,-9.3],[-22.9,-22.8],[-23.5,-30.3],[-19.6,-30.4],[-18.1,-30.5],[-4.3,-31.6],[-3.2,-31.7],[1.2,-32.1],[1.8,-25.2],[2.9,-11.6],[3.4,-4.5],[-2.2,-4.1],[-15.9,-3.1],[-21.5,-2.6]]],
  [337694410, 25.8, 0, "gabled", 0, [[-12.7,35.6],[-15.9,-3.1],[-2.2,-4.1],[1.0,34.4]]],
  [337694411, 25.8, 0, "gabled", 0, [[-22.9,-22.8],[-21.9,-9.3],[-45.0,-7.4],[-46.2,-21.0]]],
  [337694412, 25.8, 0, "gabled", 0, [[2.9,-11.6],[1.8,-25.2],[23.4,-26.9],[24.4,-13.3]]],
  [337694415, 25.8, 0, "pyramidal", 0, [[-4.3,-31.6],[-18.1,-30.5],[-18.8,-39.7],[-18.8,-41.5],[-18.1,-44.0],[-16.6,-45.8],[-14.6,-46.8],[-12.6,-46.8],[-10.2,-46.9],[-6.8,-44.9],[-5.3,-41.1]]],
  [337694416, 73, 0, "pyramidal", 7, [[-13.3,-16.3],[-13.6,-18.9],[-11.9,-20.9],[-9.3,-21.2],[-7.3,-19.5],[-7.0,-16.9],[-8.7,-14.9],[-11.3,-14.6]]],
  [337694417, 60, 27, "dome", 15, [[-16.0,-6.6],[-19.9,-9.6],[-21.0,-23.2],[-17.7,-27.2],[-4.0,-28.2],[-0.3,-24.9],[0.2,-17.8],[0.7,-11.4],[-2.6,-7.7]]],
  [337694699, 12, 0, "skillion", 0, [[10.0,-5.1],[12.4,23.7],[14.5,23.5],[14.7,26.0],[13.0,26.2],[13.6,33.3],[6.6,33.9],[1.0,34.4],[-2.2,-4.1],[3.4,-4.5],[2.9,-11.6]]],
  [337694700, 12, 0, "skillion", 0, [[-21.9,-9.3],[-21.5,-2.6],[-15.9,-3.1],[-12.7,35.6],[-18.1,36.1],[-25.3,36.8],[-25.9,29.2],[-27.7,29.4],[-27.8,27.9],[-25.3,27.7],[-27.7,-1.9]]],
  [337694701, 30, 26, "gabled", 4, [[-11.8,42.7],[-11.9,41.0],[1.7,39.7],[1.9,41.4],[-1.4,41.7],[-4.5,42.0]]],
  [337694703, 14, 12, "flat", 0, [[-17.4,43.1],[-17.7,39.7],[7.0,37.5],[7.3,41.0],[1.9,41.4],[-1.4,41.7],[-4.5,42.0],[-11.8,42.7]]],
  [337816272, 13, 0, "flat", 0, [[-27.7,29.4],[-25.9,29.2],[-25.3,36.8],[-25.1,38.7],[-60.1,41.8],[-59.7,46.2],[-71.7,47.2],[-73.1,32.2],[-61.2,31.1],[-60.8,32.3]]],
  [337816274, 13, 0, "flat", 0, [[14.7,26.0],[27.6,25.0],[60.4,22.1],[61.6,35.8],[49.9,36.8],[49.5,32.1],[13.8,35.2],[13.6,33.3],[13.0,26.2]]],
  [337864923, 12, 0, "skillion", 0, [[24.4,-13.3],[24.8,-7.8],[24.9,-6.3],[10.0,-5.1],[2.9,-11.6]]],
  [337864924, 12, 0, "skillion", 0, [[-21.9,-9.3],[-27.7,-1.9],[-34.3,-1.4],[-34.0,1.5],[-43.0,2.3],[-43.2,-0.5],[-44.4,-0.4],[-45.0,-7.4]]],
  [337880736, 12, 0, "skillion", 0, [[1.8,-25.2],[1.2,-32.1],[7.2,-32.6],[15.9,-33.3],[15.7,-35.7],[20.9,-36.1],[20.8,-36.9],[22.6,-37.1],[22.9,-33.1],[23.3,-27.5],[23.4,-26.9]]],
  [337880737, 12, 0, "hipped", 3, [[-39.0,-33.4],[-38.3,-33.5],[-39.0,-41.6],[-36.7,-44.6],[-33.2,-45.0],[-30.9,-43.2],[-30.1,-30.6],[-31.0,-30.6],[-30.9,-29.7],[-38.5,-29.1]]],
  [337880738, 21, 0, "skillion", 11, [[-19.8,-43.8],[-25.0,-46.8],[-27.1,-47.9],[-27.3,-48.7],[-26.6,-49.8],[-25.7,-50.1],[-18.8,-45.5]]],
  [337880740, 12, 0, "skillion", 0, [[-3.2,-31.7],[-3.5,-37.2],[-4.0,-42.0],[0.4,-43.2],[0.9,-42.2],[3.1,-42.4],[5.1,-46.4],[5.8,-46.3],[7.2,-32.6],[1.2,-32.1]]],
  [337880741, 12, 0, "pyramidal", 3, [[-14.7,-48.4],[-17.4,-56.2],[-15.4,-58.4],[-12.0,-58.6],[-9.6,-56.9],[-11.6,-48.7]]],
  [337880742, 12, 0, "pyramidal", 3, [[-29.5,-46.1],[-27.1,-47.9],[-25.0,-46.8],[-19.8,-43.8],[-20.3,-41.4],[-26.8,-40.7],[-30.2,-43.5]]],
  [337880743, 12, 0, "pyramidal", 3, [[-18.8,-45.5],[-25.7,-50.1],[-25.3,-53.0],[-22.9,-55.3],[-19.8,-55.2],[-16.5,-47.7]]],
  [337880744, 12, 0, "pyramidal", 3, [[-9.3,-48.0],[-7.0,-56.2],[-6.3,-56.4],[-4.2,-56.8],[-1.2,-55.0],[-0.4,-52.2],[-5.9,-46.2]]],
  [337880746, 12, 0, "pyramidal", 3, [[4.0,-49.1],[5.1,-46.4],[3.1,-42.4],[0.9,-42.2],[0.4,-43.2],[-4.0,-42.0],[-4.9,-44.7],[1.3,-50.2]]],
  [337880748, 12, 0, "hipped", 3, [[15.7,-35.7],[15.9,-33.3],[7.2,-32.6],[5.8,-46.3],[7.7,-48.3],[11.4,-48.5],[14.2,-46.2],[14.9,-37.8],[15.6,-37.8]]],
  [337880749, 12, 0, "skillion", 0, [[-23.5,-30.3],[-30.9,-29.7],[-31.0,-30.6],[-30.1,-30.6],[-30.9,-43.2],[-30.2,-43.5],[-26.8,-40.7],[-20.3,-41.4],[-19.6,-30.4]]],
  [337880750, 12, 0, "skillion", 0, [[-41.8,-28.7],[-39.1,-28.9],[-39.2,-29.0],[-38.5,-29.1],[-30.9,-29.7],[-23.5,-30.3],[-22.9,-22.8],[-46.2,-21.0],[-46.8,-28.3]]],
  [337884242, 23, 0, "flat", 0, [[-4.3,-31.6],[-5.3,-41.1],[-6.8,-44.9],[-10.2,-46.9],[-12.6,-46.8],[-14.6,-46.8],[-16.6,-45.8],[-18.1,-44.0],[-18.8,-41.5],[-18.8,-39.7],[-18.1,-30.5],[-19.6,-30.4],[-20.3,-41.4],[-19.8,-43.8],[-18.8,-45.5],[-16.5,-47.7],[-14.7,-48.4],[-11.6,-48.7],[-9.3,-48.0],[-5.9,-46.2],[-4.9,-44.7],[-4.0,-42.0],[-3.5,-37.2],[-3.2,-31.7]]],
  [337884243, 21, 0, "skillion", 11, [[-5.9,-46.2],[-0.4,-52.2],[0.4,-52.2],[1.3,-51.0],[1.3,-50.2],[-4.9,-44.7]]],
  [337884244, 26, 0, "flat", 0, [[-18.1,36.1],[-12.7,35.6],[1.0,34.4],[6.6,33.9],[7.0,37.5],[-17.7,39.7]]],
  [337884245, 26, 24, "flat", 0, [[7.0,37.5],[7.3,41.0],[1.9,41.4],[-1.4,41.7],[-4.5,42.0],[-11.8,42.7],[-17.4,43.1],[-17.7,39.7]]],
  [337884246, 21, 0, "skillion", 11, [[-9.6,-56.9],[-8.9,-57.2],[-7.4,-56.9],[-7.0,-56.2],[-9.3,-48.0],[-11.6,-48.7]]],
  [337884247, 21, 0, "skillion", 11, [[-19.8,-55.2],[-19.5,-56.0],[-18.0,-56.6],[-17.4,-56.2],[-14.7,-48.4],[-16.5,-47.7]]],
  [337884248, 26, 0, "flat", 0, [[-7.3,42.2],[-7.7,42.1],[-8.0,41.7],[-8.0,41.4],[-7.7,41.0],[-7.2,40.8],[-6.8,41.1],[-6.6,41.5],[-6.8,42.0]]],
  [337884249, 26, 0, "flat", 0, [[6.4,41.0],[5.9,40.9],[5.6,40.5],[5.6,40.1],[5.9,39.7],[6.4,39.6],[6.8,39.8],[7.0,40.3],[6.8,40.8]]],
  [337884250, 26, 0, "flat", 0, [[-16.4,43.0],[-16.8,42.9],[-17.1,42.5],[-17.1,42.1],[-16.8,41.7],[-16.3,41.6],[-15.9,41.9],[-15.7,42.3],[-15.9,42.8]]],
  [337884251, 26, 0, "flat", 0, [[-2.7,41.9],[-3.2,41.7],[-3.5,41.4],[-3.5,41.0],[-3.2,40.6],[-2.7,40.5],[-2.3,40.7],[-2.1,41.2],[-2.3,41.6]]],
  [337884252, 26, 0, "flat", 0, [[1.8,41.4],[1.3,41.3],[1.1,41.0],[1.0,40.6],[1.3,40.2],[1.8,40.1],[2.3,40.3],[2.4,40.8],[2.3,41.2]]],
  [337884253, 26, 0, "flat", 0, [[-11.9,42.6],[-12.3,42.5],[-12.6,42.1],[-12.6,41.7],[-12.3,41.3],[-11.8,41.2],[-11.4,41.4],[-11.2,41.9],[-11.4,42.4]]],
  [4777737, 13, 0, "gabled", 0, [[27.6,25.0],[24.9,-6.3],[24.8,-7.8],[57.6,-10.6],[58.2,-2.9],[60.4,22.1]]],
]

if (import.meta.main) {
  await saveLods('madrid-catedral-de-la-almudena', 'Catedral de la Almudena', { anchor: [40.4157623, -3.7144271], bearing: 0, height: CROSS }, build(false), build(true))
}
