/**
 * Palacio de Cibeles (Palacio de Comunicaciones), Plaza de Cibeles, Madrid:
 * original procedural geometry, CC0-1.0. Writes
 * models/madrid-palacio-de-cibeles.glb and .detail.glb.
 * bun generators/madrid-palacio-de-cibeles.ts
 *
 * Antonio Palacios and Joaquín Otamendi, 1907-1919; the city's main post
 * office, Madrid's city hall and CentroCentro since 2007-2011.
 * Identity, in order (with the photo that shows it):
 *  1. the white stone mass on the corner of the plaza, its main front set on
 *     the diagonal towards the Cibeles fountain, the central tower rising
 *     behind it (Olivera 25814396043; jl.cernadas 17893840384);
 *  2. the towers and pavilions stepping up in ranks, each crowned with
 *     pinnacles (both photos);
 *  3. the tall arched windows over the storeys and the arched main portal
 *     in the middle of the diagonal front (jl.cernadas);
 *  4. the glass roof over the old sorting hall behind (OSM; seen lit from
 *     the tower in limitsios 23154967540).
 *
 * Frame: north up, BEARING 0: x east, y north, z up, metres. Origin = the
 * area centroid of OSM way/16322055.
 *
 * Evidence
 * - OSM (ODbL): way/16322055 (Palacio de Cibeles, 8 levels) and its 75
 *   building:parts with building:levels (way/331666154 .. way/965165354
 *   and the east wing relation/6864188, 7 levels; copied below, simplified
 *   to 0.35 m): the ranks of 4 to 9 levels, the
 *   tower way/331693281 (11 levels), the pinnacles (way/4444868xx and
 *   way/96516535x, 0.9 m squares, pyramidal, 7, 8 and 12 levels), the glass
 *   roof way/331693280 (round, 4 levels, roof:height 2). OSM gives no
 *   heights, only levels.
 * - Terrain (Mapterhorn, the map's DEM, through tools/terrain.ts grid): the
 *   ground rises about 5 m from the plaza east along Alcalá, and drops in
 *   the middle where the old sorting hall's floor lies under the glass
 *   roof. Each part's ground is in the table (never below the plaza's,
 *   5.5 m over the hall floor); its levels count from there and its walls
 *   run down to y = 0 (STYLE.md, Ground).
 * - Published: Palacios and Otamendi, 1907-1919; two floors added in the
 *   2000s works (en.wikipedia, "Cybele Palace"). No height was found.
 * - Photos (Flickr via Openverse, all EVIDENCE):
 *   - "Palacio de Cibeles, Madrid", Edgardo W. Olivera, CC BY 2.0,
 *     https://www.flickr.com/photos/124137421@N04/25814396043 : the diagonal
 *     front and both flanks from the plaza;
 *   - "4462-Palacio de Cibeles (Madrid)", jl.cernadas, CC BY 2.0,
 *     https://www.flickr.com/photos/38035878@N07/17893840384 : the Alcalá
 *     flank and the tower, the portal arch;
 *   - "Palacio de Cibeles, Madrid", limitsios, CC BY 2.0,
 *     https://www.flickr.com/photos/58661913@N00/23154967540 : the view from
 *     the tower over the plaza at dusk.
 *   No look-only source, no commercial imagery, no 3D tiles, no lidar.
 *
 * Numbers: the plan and every part's level count are OSM's. Estimated: the
 * storey, 4.6 m (the 8-level front scaled against the 69 m diagonal front in
 * Olivera's photo); the pinnacles' spikes (2.5 m); the portal (9 m wide,
 * 13 m to its crown); window bays on a 4.2 m pitch.
 * Left out: the sculpture, the balustrades and the clock faces.
 *
 * Doubts: relation/6864188 is drawn solid; its small light well is
 * filled. The tower's crown is drawn as OSM's 11-level square with its 12-
 * level pinnacles; the photos show a lantern and turrets there that the
 * low model does not draw.
 *
 * Night: the whole front is floodlit (limitsios shows the plaza lit); the
 * windows glow (`window`), the portal is `entrance`.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods, type Layer } from './madrid-torre-moeve'
import { inset, type XY } from './chi-aon-center'
import { centroid, extrude, inside, pinnacle, simplify, topOf, wallOf, windows, type Mass } from './madrid-osm-parts'

const STOREY = 4.6, CROWN = 5.5
const STREET = 5.5 // the plaza's ground over the lowest point under the parts (the hall floor)
const TOWER = 331693281

function walls3(p: Part, r: XY[], z0: number, z1: number) {
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]) }
}

/**
 * Each part stands on its own ground (the table's, never below the plaza:
 * the low ground in the middle is the sunken hall under the glass roof) and
 * its walls run down to y = 0. Pinnacles count their levels from the ground
 * of the part they stand on.
 */
function masses() {
  const solid: Mass[] = [], ground = new Map<Mass, number>(), spikes: { x: number; y: number; lv: number }[] = []
  let glassRoof: Mass | null = null, tower: Mass | null = null
  for (const [id, , lv, minLv, roof, g0, ring] of PARTS) {
    const g = Math.max(g0, STREET), z1 = g + lv * STOREY, z0 = minLv ? g + minLv * STOREY : 0
    const area = Math.abs(ring.reduce((s, a, i) => { const b = ring[(i + 1) % ring.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2)
    if (roof === 'pyramidal' && area < 3) { const [x, y] = centroid(ring); spikes.push({ x, y, lv }); continue }
    const r = simplify(ring)
    if (roof === 'round') { glassRoof = { ring: r, z0, z1, roof: 'hip', rise: 2.5 }; continue }
    const m: Mass = { ring: r, z0, z1, roof: roof === 'mansard' ? 'mansard' : 'flat', rise: roof === 'mansard' ? 3 : 0 }
    solid.push(m); ground.set(m, g)
    if (id === TOWER) tower = m
  }
  return { solid, ground, spikes, glassRoof: glassRoof!, tower: tower! }
}

/** The arched portal in the middle of the diagonal front. */
function portal(p: Part, detail: boolean, g: number) {
  const a: XY = [-34.9, 23.8], b: XY = [-29.2, 32.9]
  const { L, P } = wallOf(a, b)
  const sc = L / 2, w = 4.5, spring = g + 8.5, n = detail ? 10 : 6
  const pts: V3[] = [P(sc - w, g, 0.08)]
  for (let i = 0; i <= n; i++) { const t = Math.PI - (i / n) * Math.PI; pts.push(P(sc + w * Math.cos(t), spring + w * Math.sin(t), 0.08)) }
  pts.push(P(sc + w, g, 0.08))
  const c = P(sc, g, 0.08)
  for (let i = 0; i < pts.length - 1; i++) p.tri(c, pts[i], pts[i + 1])
}

function build(detail: boolean): Layer[] {
  const stone = new Part(), roof = new Part(), win = new Part(), glass = new Part(), door = new Part()
  const { solid, ground, spikes, glassRoof, tower } = masses()
  const walls = extrude(solid, stone, roof)
  extrude([glassRoof], stone, glass)
  // the tower's crown: a lantern stage set in from the 11-level square, a low
  // pyramid over it; its corner pinnacles are OSM's 12-level spikes
  const lantern = tower.z1 + CROWN
  const crown = inset(tower.ring, 1.6)
  walls3(stone, crown, tower.z1, lantern)
  if (detail) for (let i = 0; i < crown.length; i++) {
    const a = crown[i], b = crown[(i + 1) % crown.length], { L, P } = wallOf(a, b)
    if (L < 2.5) continue
    win.quad(P(L * 0.3, tower.z1 + 1.2, 0.05), P(L * 0.7, tower.z1 + 1.2, 0.05), P(L * 0.7, lantern - 1.2, 0.05), P(L * 0.3, lantern - 1.2, 0.05))
  }
  topOf(roof, { ring: crown, z0: tower.z1, z1: lantern, roof: 'pyramid', rise: 3.5 })
  // spikes: from the top of the part beneath, to their level and a point above
  for (const s of spikes) {
    const under = solid.filter((m) => inside([s.x, s.y], m.ring)).sort((p, q) => q.z1 - p.z1)[0]
    const g = under ? ground.get(under)! : STREET, z = g + s.lv * STOREY
    const base = under && under.z1 < z - 0.1 ? under.z1 : z - STOREY
    pinnacle(stone, s.x, s.y, detail ? 0.45 : 0.55, base, z, z > lantern ? 4.5 : 2.5)
  }
  for (const m of solid) {
    const g = ground.get(m)!
    windows(win, walls.filter((w) => w.m === m), {
      storey: STOREY, first: g + STOREY * 0.35, pitch: detail ? 4.2 : 6.3, bay: detail ? 1.7 : 2.6, minLen: detail ? 4 : 9,
      skip: (z) => !detail && Math.round((z - g) / STOREY) % 2 === 1,
    })
  }
  portal(door, detail, ground.get(solid.find((m) => inside([-32.0, 28.4], m.ring))!) ?? STREET)
  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : 1)
  return [
    { part: stone, material: { ...finish('cibeles-stone', 0xeeebe4), floodlight: lit } },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: glass, material: { ...PALETTE.glass, doubleSided: true } },
    { part: door, material: PALETTE.entrance },
  ]
}


const OUTLINE: XY[] = [[-48.4,11.7],[-52.2,12.1],[-54.6,9.1],[-56.3,9.6],[-63.7,6.3],[-64.6,-1.8],[-62.4,-2.3],[-66.3,-36.0],[-68.3,-35.8],[-69.2,-43.7],[-65.2,-50.3],[-57.1,-50.8],[-48.8,-51.3],[-41.7,-51.8],[-11.0,-53.7],[14.9,-55.4],[22.9,-55.9],[30.7,-56.4],[50.3,-57.6],[50.1,-46.5],[50.1,-45.3],[50.0,-40.8],[49.9,-32.6],[49.8,-28.3],[49.8,-27.1],[49.8,-24.3],[49.6,-17.3],[49.5,-9.3],[49.2,4.7],[49.2,8.4],[48.9,23.4],[48.5,44.7],[43.2,44.6],[43.1,54.6],[48.4,54.6],[48.2,63.8],[48.1,67.4],[48.0,74.6],[42.8,73.6],[42.8,74.8],[34.2,73.4],[34.2,72.1],[28.3,71.0],[20.7,69.6],[13.1,68.2],[12.0,68.0],[-8.8,64.2],[-9.6,65.6],[-17.8,64.2],[-19.1,56.0],[-18.4,54.8],[-20.7,51.8],[-19.6,48.5],[-15.7,47.4],[-25.8,35.4],[-28.4,32.3],[-29.2,32.9],[-35.5,24.4],[-34.9,23.8],[-37.3,20.7],[-46.9,8.3]]
// [OSM way, kind, building:levels, building:min_level, roof:shape, ground (m above the lowest ground under the parts, Mapterhorn), ring]
const PARTS: [number, string, number, number, string, number, XY[]][] = [
  [331666154, "yes", 7, 0, "", 7.1, [[-28.8,15.0],[-29.3,18.4],[-21.7,27.9],[-18.6,28.2],[-18.1,27.9],[-16.9,29.4],[-17.3,29.7],[-20.6,32.3],[-33.2,16.4],[-30.3,14.1],[-29.6,13.5],[-28.5,14.8]]],
  [331666156, "yes", 8, 0, "", 5.4, [[-24.9,19.3],[-28.5,14.8],[-19.4,7.5],[-16.3,7.8],[-8.5,17.8],[-8.8,20.7],[-18.1,27.9],[-21.5,23.6],[-17.3,24.1],[-13.1,20.7],[-12.7,16.5],[-16.2,11.9],[-20.4,11.6],[-24.7,15.1]]],
  [331666158, "yes", 5, 0, "", 5.8, [[-66.3,-36.0],[-56.2,-36.9],[-55.7,-31.8],[-57.3,-31.6],[-56.6,-25.0],[-54.9,-25.1],[-54.3,-19.7],[-56.2,-19.6],[-55.2,-11.4],[-53.4,-11.6],[-52.8,-6.2],[-55.9,-4.0],[-56.2,-4.2],[-62.4,-2.3]]],
  [331666159, "yes", 6, 0, "", 7.4, [[-30.3,14.1],[-33.2,16.4],[-20.6,32.3],[-17.3,29.7],[-11.6,36.8],[-17.3,41.4],[-23.8,33.7],[-25.8,35.4],[-28.4,32.3],[-29.2,32.9],[-35.5,24.4],[-34.9,23.8],[-37.3,20.7],[-35.1,18.9],[-41.1,11.0],[-35.7,6.7]]],
  [331666163, "yes", 6, 0, "", 6.0, [[-46.3,-31.4],[-43.9,-10.1],[-43.2,-3.7],[-51.1,2.8],[-49.6,4.9],[-53.0,5.4],[-54.6,9.1],[-56.3,9.6],[-63.7,6.3],[-64.6,-1.8],[-62.4,-2.3],[-56.2,-4.2],[-55.9,-4.0],[-52.8,-6.2],[-53.4,-11.6],[-54.3,-19.7],[-54.9,-25.1],[-55.7,-31.8],[-56.2,-36.9],[-66.3,-36.0],[-68.3,-35.8],[-69.2,-43.7],[-65.2,-50.3],[-57.1,-50.8],[-56.4,-44.4],[-48.1,-44.9],[-48.8,-51.3],[-41.7,-51.8],[-40.7,-38.3],[-47.0,-37.8]]],
  [331666170, "yes", 6, 0, "", 6.0, [[-48.8,-51.3],[-48.1,-44.9],[-56.4,-44.4],[-57.1,-50.8]]],
  [331666172, "yes", 4, 0, "gabled", 5.8, [[-46.3,-31.4],[-26.4,-33.1],[-24.9,-12.4],[-43.9,-10.1]]],
  [331666174, "yes", 7, 0, "", 6.7, [[-49.6,4.9],[-46.9,8.3],[-48.4,11.7],[-52.2,12.1],[-54.6,9.1],[-53.0,5.4]]],
  [331666175, "roof", 4, 0, "mansard", 1.2, [[-14.9,6.3],[-10.8,3.2],[-8.8,1.7],[-3.7,2.5],[-3.1,3.1],[-2.6,2.8],[0.1,6.3],[-0.2,12.2],[-2.3,13.9],[-6.4,17.2]]],
  [331666177, "roof", 4, 0, "mansard", 6.1, [[-38.0,-2.1],[-34.1,-5.1],[-29.4,-4.3],[-28.9,-4.2],[-20.5,6.2],[-29.6,13.5],[-30.3,14.1],[-35.7,6.7],[-38.4,3.0]]],
  [331666179, "roof", 4, 0, "mansard", 7.1, [[-17.3,29.7],[-16.9,29.4],[-7.7,22.1],[-2.2,29.0],[0.9,32.9],[0.7,37.8],[-3.6,41.3],[-8.4,40.7],[-11.6,36.8]]],
  [331666181, "yes", 8, 0, "", 7.0, [[-28.5,14.8],[-24.9,19.3],[-21.5,23.6],[-18.1,27.9],[-18.6,28.2],[-21.7,27.9],[-29.3,18.4],[-28.8,15.0]]],
  [331666184, "yes", 9, 0, "", 6.2, [[-24.9,19.3],[-24.7,15.1],[-20.4,11.6],[-16.2,11.9],[-12.7,16.5],[-13.1,20.7],[-17.3,24.1],[-21.5,23.6]]],
  [331692042, "yes", 5, 0, "", 2.9, [[-24.5,-12.3],[-16.3,-13.3],[-21.1,-9.6],[-16.5,-3.9],[-15.9,-3.1],[-19.5,-0.3],[-16.7,3.3],[-17.1,3.6],[-20.5,6.2],[-28.9,-4.2],[-29.4,-4.3],[-27.1,-10.6]]],
  [331692044, "yes", 4, 0, "", 4.1, [[-28.5,14.8],[-29.6,13.5],[-20.5,6.2],[-17.1,3.6],[-14.9,6.3],[-6.4,17.2],[-4.5,19.5],[-7.7,22.1],[-16.9,29.4],[-18.1,27.9],[-8.8,20.7],[-8.5,17.8],[-16.3,7.8],[-19.4,7.5]]],
  [331692045, "yes", 5, 0, "", 6.5, [[-24.9,-12.4],[-24.5,-12.3],[-27.1,-10.6],[-29.4,-4.3],[-34.1,-5.1],[-38.0,-2.1],[-38.4,3.0],[-35.7,6.7],[-41.1,11.0],[-35.1,18.9],[-37.3,20.7],[-46.9,8.3],[-49.6,4.9],[-51.1,2.8],[-43.2,-3.7],[-43.9,-10.1]]],
  [331692047, "yes", 4, 0, "", 2.8, [[-15.9,-3.1],[-10.8,3.2],[-14.9,6.3],[-17.1,3.6],[-16.7,3.3],[-19.5,-0.3]]],
  [331693266, "yes", 5, 0, "", 7.5, [[-8.4,40.7],[-9.2,41.4],[-10.4,40.0],[-14.8,43.6],[-11.1,48.2],[-13.4,50.0],[-15.7,47.4],[-25.8,35.4],[-23.8,33.7],[-17.3,41.4],[-11.6,36.8]]],
  [331693267, "yes", 8, 0, "", 6.7, [[-10.6,-47.2],[-10.3,-42.8],[-10.8,-42.8],[-17.1,-42.5],[-15.2,-14.1],[-16.3,-13.3],[-24.5,-12.3],[-24.9,-12.4],[-26.4,-33.1],[-27.0,-39.5],[-19.7,-40.1],[-20.4,-49.5],[-17.3,-49.7],[-17.2,-46.8]]],
  [331693268, "yes", 5, 0, "", 0.9, [[-2.6,2.8],[-3.1,3.1],[-3.7,2.5],[-8.8,1.7],[-10.8,3.2],[-15.9,-3.1],[-16.5,-3.9],[-12.7,-6.8],[0.6,-5.6],[7.6,3.0],[7.3,17.6],[3.2,20.8],[-2.3,13.9],[-0.2,12.2],[0.1,6.3]]],
  [331693269, "yes", 5, 0, "", 7.5, [[7.3,25.9],[13.9,20.8],[13.4,54.3],[13.3,63.7],[-7.0,60.8],[-6.1,58.9],[-10.7,53.4],[-5.0,48.8],[-3.1,51.1],[6.0,52.7],[6.3,43.2],[4.9,40.9],[6.7,39.4],[6.7,32.3],[0.9,32.9],[-2.2,29.0],[1.3,26.1],[5.0,23.0]]],
  [331693270, "yes", 6, 0, "", 7.6, [[-11.1,48.2],[-14.8,43.6],[-10.4,40.0],[-9.2,41.4],[-8.4,40.7],[-3.6,41.3],[0.7,37.8],[0.9,32.9],[6.7,32.3],[6.7,39.4],[4.9,40.9],[-5.0,48.8],[-10.7,53.4],[-6.1,58.9],[-7.0,60.8],[-8.8,64.2],[-9.6,65.6],[-17.8,64.2],[-19.1,56.0],[-18.4,54.8],[-14.4,54.4],[-13.0,50.6],[-13.4,50.0]]],
  [331693271, "yes", 5, 0, "", 9.2, [[13.3,63.7],[13.1,68.2],[-8.8,64.2],[-7.0,60.8]]],
  [331693272, "yes", 7, 0, "", 8.9, [[14.9,-55.4],[22.9,-55.9],[30.7,-56.4],[30.5,-45.2],[22.8,-44.8],[15.5,-44.3]]],
  [331693273, "yes", 8, 0, "", 7.2, [[-10.8,-51.1],[-10.6,-47.2],[-17.2,-46.8],[-17.3,-49.7],[-17.4,-50.8]]],
  [331693274, "yes", 5, 0, "", 4.8, [[-4.5,19.5],[-4.1,19.2],[1.3,26.1],[-2.2,29.0],[-7.7,22.1]]],
  [331693275, "yes", 2, 0, "", 7.8, [[-5.0,48.8],[4.9,40.9],[6.3,43.2],[6.0,52.7],[-3.1,51.1]]],
  [331693276, "yes", 5, 0, "", 6.2, [[-47.0,-37.8],[-40.7,-38.3],[-27.0,-39.5],[-26.4,-33.1],[-46.3,-31.4]]],
  [331693277, "yes", 7, 0, "", 7.5, [[-10.3,-42.8],[-10.6,-47.2],[-10.8,-51.1],[-11.0,-53.7],[14.9,-55.4],[15.5,-44.3]]],
  [331693278, "yes", 7, 0, "", 7.6, [[-13.4,50.0],[-13.0,50.6],[-14.4,54.4],[-18.4,54.8],[-20.7,51.8],[-19.6,48.5],[-15.7,47.4]]],
  [331693279, "yes", 7, 0, "", 3.8, [[-4.1,19.2],[-4.5,19.5],[-6.4,17.2],[-2.3,13.9],[3.2,20.8],[5.0,23.0],[1.3,26.1]]],
  [331693280, "roof", 4, 0, "round", 4.4, [[-21.1,-9.6],[-16.3,-13.3],[-15.2,-14.1],[-17.1,-42.5],[-10.8,-42.8],[-10.3,-42.8],[15.5,-44.3],[22.8,-44.8],[30.5,-45.2],[28.9,44.3],[28.7,54.6],[21.0,54.5],[13.4,54.3],[13.9,20.8],[7.3,25.9],[5.0,23.0],[3.2,20.8],[7.3,17.6],[7.6,3.0],[0.6,-5.6],[-12.7,-6.8],[-16.5,-3.9]]],
  [331693281, "yes", 11, 0, "", 5.9, [[-16.9,14.1],[-14.8,16.6],[-15.1,19.8],[-16.4,20.9],[-17.6,21.9],[-20.9,21.6],[-21.9,20.4],[-22.9,19.1],[-22.6,15.9],[-21.4,14.9],[-20.1,13.8]]],
  [331693282, "yes", 7, 0, "", 7.1, [[-41.7,-51.8],[-11.0,-53.7],[-10.8,-51.1],[-17.4,-50.8],[-17.3,-49.7],[-20.4,-49.5],[-19.7,-40.1],[-27.0,-39.5],[-40.7,-38.3]]],
  [444486820, "yes", 12, 0, "pyramidal", 5.1, [[-15.6,16.5],[-15.1,16.6],[-15.0,17.1],[-15.4,17.4],[-15.8,17.3],[-15.9,16.9]]],
  [444486821, "yes", 8, 0, "pyramidal", 6.8, [[-47.9,8.0],[-47.4,8.0],[-47.1,8.4],[-47.3,8.8],[-47.8,8.9],[-48.0,8.5]]],
  [444486822, "yes", 7, 0, "pyramidal", 6.0, [[-56.3,-3.9],[-55.9,-3.6],[-56.0,-3.1],[-56.5,-2.9],[-56.8,-3.3],[-56.7,-3.7]]],
  [444486823, "yes", 8, 0, "pyramidal", 6.8, [[-49.1,10.7],[-48.6,10.7],[-48.4,11.1],[-48.6,11.5],[-49.0,11.6],[-49.3,11.2]]],
  [444486824, "yes", 7, 0, "pyramidal", 7.9, [[-17.4,63.2],[-16.9,63.3],[-16.8,63.8],[-17.1,64.1],[-17.6,64.0],[-17.7,63.5]]],
  [444486825, "yes", 8, 0, "pyramidal", 6.5, [[-52.8,5.5],[-52.3,5.5],[-52.1,5.9],[-52.3,6.3],[-52.7,6.4],[-53.0,6.0]]],
  [444486826, "yes", 8, 0, "pyramidal", 6.7, [[-51.8,11.0],[-51.5,11.4],[-51.7,11.8],[-52.2,11.8],[-52.5,11.5],[-52.3,11.0]]],
  [444486827, "yes", 12, 0, "pyramidal", 6.1, [[-22.1,15.9],[-21.7,16.0],[-21.6,16.5],[-21.9,16.8],[-22.4,16.7],[-22.5,16.2]]],
  [444486829, "yes", 8, 0, "pyramidal", 6.6, [[-54.2,8.6],[-53.7,8.6],[-53.4,9.0],[-53.6,9.4],[-54.1,9.4],[-54.3,9.0]]],
  [444486830, "yes", 7, 0, "pyramidal", 6.5, [[-51.7,3.1],[-51.3,3.1],[-51.0,3.5],[-51.3,3.9],[-51.7,3.9],[-52.0,3.5]]],
  [444486831, "yes", 7, 0, "pyramidal", 8.3, [[-10.1,64.5],[-9.6,64.6],[-9.4,65.0],[-9.7,65.4],[-10.2,65.3],[-10.3,64.9]]],
  [444486832, "yes", 7, 0, "pyramidal", 6.1, [[-63.1,5.3],[-62.6,5.5],[-62.6,6.0],[-63.0,6.3],[-63.4,6.1],[-63.5,5.6]]],
  [444486833, "yes", 12, 0, "pyramidal", 5.7, [[-15.9,19.1],[-15.5,19.2],[-15.4,19.7],[-15.7,20.0],[-16.2,19.9],[-16.3,19.5]]],
  [444486834, "yes", 7, 0, "pyramidal", 7.8, [[-11.6,52.9],[-11.2,53.0],[-11.0,53.4],[-11.4,53.8],[-11.8,53.6],[-12.0,53.2]]],
  [444486835, "yes", 12, 0, "pyramidal", 5.0, [[-17.5,14.3],[-17.0,14.4],[-16.9,14.8],[-17.2,15.2],[-17.7,15.1],[-17.8,14.6]]],
  [444486837, "yes", 7, 0, "pyramidal", 5.9, [[-63.4,-1.5],[-63.3,-1.0],[-63.6,-0.7],[-64.1,-0.9],[-64.2,-1.3],[-63.8,-1.6]]],
  [444486839, "yes", 12, 0, "pyramidal", 6.6, [[-20.8,20.5],[-20.3,20.6],[-20.2,21.0],[-20.5,21.4],[-21.0,21.3],[-21.1,20.8]]],
  [444486840, "yes", 12, 0, "pyramidal", 5.5, [[-20.2,14.1],[-19.7,14.2],[-19.6,14.7],[-19.9,15.0],[-20.4,14.9],[-20.5,14.4]]],
  [444486841, "yes", 12, 0, "pyramidal", 6.5, [[-22.3,18.7],[-21.8,18.8],[-21.7,19.3],[-22.1,19.6],[-22.5,19.5],[-22.7,19.1]]],
  [444486842, "yes", 8, 0, "pyramidal", 6.6, [[-50.2,5.2],[-49.7,5.2],[-49.4,5.6],[-49.6,6.0],[-50.1,6.1],[-50.4,5.7]]],
  [444486843, "yes", 7, 0, "pyramidal", 8.3, [[-6.5,58.5],[-6.3,58.9],[-6.5,59.4],[-6.9,59.4],[-7.2,59.0],[-7.0,58.6]]],
  [444486844, "yes", 12, 0, "pyramidal", 6.2, [[-17.9,20.8],[-17.5,20.9],[-17.3,21.4],[-17.7,21.7],[-18.2,21.6],[-18.3,21.1]]],
  [444486845, "yes", 7, 0, "pyramidal", 7.7, [[-18.4,55.7],[-18.0,55.8],[-17.8,56.3],[-18.2,56.6],[-18.6,56.5],[-18.8,56.0]]],
  [444486846, "yes", 7, 0, "pyramidal", 6.5, [[-56.2,8.3],[-55.8,8.6],[-55.8,9.0],[-56.3,9.3],[-56.7,9.0],[-56.7,8.5]]],
  [464810791, "yes", 4, 0, "", 10.0, [[48.1,67.4],[48.0,74.6],[42.8,73.6],[42.9,67.2]]],
  [464810792, "yes", 6, 0, "", 9.9, [[43.0,65.0],[42.9,67.2],[42.8,73.6],[42.8,74.8],[34.2,73.4],[34.2,72.1],[34.4,65.6],[34.4,65.0]]],
  [464810793, "yes", 5, 0, "", 9.6, [[28.5,65.8],[32.2,66.5],[32.4,65.3],[34.4,65.6],[34.2,72.1],[28.3,71.0]]],
  [464810794, "yes", 5, 2, "", 9.3, [[28.7,54.6],[28.5,65.8],[28.3,71.0],[20.7,69.6],[13.1,68.2],[13.3,63.7],[13.4,54.3],[21.0,54.5]]],
  [464810795, "yes", 5, 0, "", 9.5, [[43.2,44.6],[43.1,54.6],[48.4,54.6],[48.2,63.8],[48.1,67.4],[42.9,67.2],[43.0,65.0],[34.4,65.0],[34.4,65.6],[32.4,65.3],[32.2,66.5],[28.5,65.8],[28.7,54.6],[28.9,44.3]]],
  [464810796, "yes", 3, 0, "", 9.2, [[43.3,18.7],[42.8,38.4],[34.8,38.2],[35.1,18.6]]],
  [464810797, "yes", 7, 0, "", 9.0, [[43.3,9.4],[43.3,13.0],[36.4,13.0],[36.5,9.4]]],
  [464810798, "yes", 8, 0, "", 8.7, [[43.5,-5.4],[43.5,-4.3],[43.4,0.6],[37.0,0.7],[37.0,-5.3]]],
  [464810799, "yes", 1, 0, "", 9.0, [[49.5,-9.3],[49.2,4.7],[44.3,4.7],[44.6,-4.3],[43.5,-4.3],[43.5,-5.4],[43.6,-9.4]]],
  [464810800, "yes", 1, 0, "", 9.8, [[50.1,-45.3],[50.0,-40.8],[49.9,-32.6],[49.8,-28.3],[43.6,-28.4],[44.0,-45.4]]],
  [965165353, "yes", 8, 0, "pyramidal", 7.6, [[-16.2,47.9],[-15.7,47.9],[-15.4,48.3],[-15.6,48.7],[-16.1,48.7],[-16.4,48.4]]],
  [965165354, "yes", 8, 0, "pyramidal", 7.6, [[-14.1,50.3],[-13.7,50.2],[-13.4,50.6],[-13.5,51.1],[-14.0,51.1],[-14.3,50.7]]],
  [965165355, "yes", 8, 0, "pyramidal", 7.8, [[-15.2,53.3],[-14.7,53.2],[-14.4,53.6],[-14.6,54.1],[-15.1,54.1],[-15.4,53.7]]],
  [965165356, "yes", 8, 0, "pyramidal", 7.7, [[-17.9,53.6],[-17.6,54.0],[-17.8,54.5],[-18.3,54.5],[-18.6,54.1],[-18.4,53.7]]],
  [965165357, "yes", 8, 0, "pyramidal", 7.6, [[-20.1,51.3],[-19.7,51.2],[-19.4,51.6],[-19.6,52.0],[-20.1,52.1],[-20.3,51.7]]],
  [965165358, "yes", 8, 0, "pyramidal", 7.5, [[-19.3,48.7],[-18.8,48.6],[-18.5,49.0],[-18.6,49.4],[-19.1,49.5],[-19.4,49.2]]],
  [965320611, "roof", 7, 0, "hipped", 9.2, [[43.3,18.7],[42.8,38.4],[34.8,38.2],[35.1,18.6]]],
  [6864188, "yes", 7, 0, "", 9.3, [[30.7,-56.4],[50.3,-57.6],[50.1,-46.5],[50.1,-45.3],[44.0,-45.4],[43.6,-28.4],[49.8,-28.3],[49.8,-27.1],[49.7,-24.3],[49.6,-17.3],[49.5,-9.3],[43.6,-9.4],[43.5,-5.4],[37.0,-5.3],[37.0,0.7],[43.4,0.6],[43.4,4.7],[44.3,4.7],[49.2,4.7],[49.2,8.4],[48.9,23.4],[48.5,44.7],[43.2,44.6],[28.9,44.3],[30.5,-45.2]]], // relation, outer ring
]

if (import.meta.main) {
  await saveLods('madrid-palacio-de-cibeles', 'Palacio de Cibeles', { anchor: [40.4187663, -3.6918274], bearing: 0, height: 65.5 }, build(false), build(true))
}
