/**
 * Kansai International Airport Terminal 1 (Renzo Piano Building Workshop
 * with Noriaki Okabe, 1994) — procedural, CC0-1.0, no textures.
 *
 *   bun generators/osaka-kansai-terminal-1.ts
 *
 * Writes models/osaka-kansai-terminal-1.glb (low) and .detail.glb.
 *
 * Map frame: x and y in metres turned to bearing 51 (the wing's axis): +y
 * runs north-east along the wing, +x is the airside (south-east, towards
 * runway A), -x the landside. Anchor: the area centroid of the OSM outline
 * way/61818937 (135.244789, 34.434513). y = 0 is the apron.
 *
 * OSM: one outline, way/61818937 (aeroway=terminal), the main building and
 * the whole 1.7 km wing with its gate stubs, both ends' three-way bridge
 * heads included. Inside it only way/1417191093 ("Tasty Street", a small
 * building in the landside hall), which is covered and replaced. The
 * neighbouring airline office buildings (way/163743738-41), the car parks,
 * the Aeroplaza and the elevated roadway are separate and not drawn.
 *
 * Identifying features (photos): the wing's long silver roof, a smooth
 * asymmetric curve across the wing (a short steep rise from the landside
 * eave to a ridge, a long convex fall to the airside glass), falling and
 * narrowing towards the two tips (a section of a torus in the real
 * building); the main building's much taller roof, an airfoil in section
 * (a long convex rise from the landside eave over the departure hall to a
 * crest at 36.5 m near the airside, then a steep curved fall into the
 * wing), with big dark
 * glazed gable ends crossed by the roof trusses.
 *
 * Which way the airfoil faces: in the Sky View photos (taken from the
 * airside north-east of the main building, looking south-west: the tower,
 * which stands landside and south-west, appears behind and to the right)
 * the north-east gable's crest is at its airside end, with the long fall
 * towards the landside on the right.
 *
 * Evidence
 * - OSM outline above (no heights or levels tagged).
 * - Published: 1.7 km end to end, four storeys (Wikipedia, Kansai
 *   International Airport); the main building's roof at 36.54 m
 *   (skyscraperpage.com, building 177321; the north-section contract,
 *   B1 + 4 floors, Obayashi works record 12001).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   関空第1ターミナル全景_-_panoramio.jpg, sinndati8692, CC BY-SA 3.0 (along
 *     the airside face of the south wing to the main building: the wing's
 *     curved roof falling to a low glazed wall with jet bridges, the main
 *     roof's airfoil gable rising behind);
 *   Osaka_Kansai_Int'l_Airport_Terminal1_(17567741930).jpg and
 *     Kansai_Airport_terminal_1_,from_the_top_of_observation_hall_"sky_view"_(16041786233).jpg,
 *     lasta29, CC BY 2.0 (the same side from Sky View);
 *   Curved_Airfoil_Roof_of_KIX.jpg, SElephant (Chinese Wikipedia),
 *     CC BY-SA 3.0 (the main building's gable end-on: the airfoil, the
 *     gable's dark truss band over lighter glazing);
 *   Cathay_Pacific,_Boeing_777-367,_B-HNN_(23621717491).jpg,
 *     EVA_Airways,_Airbus_A330-203,_B-16311_(23077141083).jpg and
 *     Jeju_Air,_Boeing_737-82R(WL),_HL8263_(23595665062).jpg, Masahiro
 *     TAKAGI, CC BY 2.0 (the wing and the main roof from the apron; the
 *     main roof greyer than the wing's bright steel);
 *   Pasarela_de_Cristal_-_panoramio.jpg, Ricardo Ricote Rodríguez,
 *     CC BY 3.0 (the wing's glazed wall and roof edge at dusk).
 * - Look-only: Kansai_International_Airport_Aerial_photograph.2007.jpg
 *   (国土地理院, GSI's own attribution licence, not on the evidence list):
 *   looked at for the plan only; nothing rests on it alone.
 * - Heights (estimated, scaled from the photos against the 36.5 m crest
 *   and B767/A330 tails at 16-17 m): main roof landside eave 18 m, crest
 *   36.5 m 36 m in from the airside face of the wing, 22.5 m where it meets
 *   the wing;
 *   main building's landside base block 10 m; wing ridge 22 m at the main
 *   building falling to 12 m at the tips, landside eave 9 m, airside eave
 *   7.5 m; jet-bridge floor 5 m.
 * - Colours from the photos, pulled to the palette: silver-grey stainless
 *   roof on the wing with a few long seams, a greyer main roof and jet
 *   bridges (the apron photos), pale grey walls, dark glass under the
 *   wing's airside eave, grey-blue glass elsewhere, white trim.
 * Doubts: the main roof's section is read from two oblique photos, not a
 *   drawing; the wing's ridge line and the height fall towards the tips
 *   are estimated (the real roof is a torus section); the landside canyon
 *   and the main building's landside facade are drawn as a plain glazed
 *   block (no licensed landside photo found); jet bridges are placed on the
 *   outline's gate stubs (none mapped).
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { clean, clip, cap, walls, area, type XY } from './clt-terminal'
import { panelRow, mullions, bandRow, len2, clipBox, writeModel } from './la-lax-tom-bradley-terminal'
import { despur, simplify } from './tokyo-haneda-terminal-1'
import { newKit, kitMaterials, inRing, type Kit } from './frankfurt-airport-terminal-1'
import { gateBridge } from './airport-jet-bridge'

export const ANCHOR = { lng: 135.244789, lat: 34.434513 }
export const BEARING = 51

// ---------------------------------------------------------------------------
// OSM outline in the model frame (OSM API map call, simplified 0.3 m)

/** way/61818937 */
export const OUT: XY[][] = [[[7.3,338.9],[3.3,270.7],[2.8,160.5],[-36.9,160.5],[-55.6,159.6],[-78.6,160.6],[-78.6,144.5],[-119.1,145.0],[-118.8,80.3],[-119.3,-140.8],[-78.4,-140.1],[-79.0,-157.7],[-77.2,-158.0],[-53.0,-157.9],[1.6,-158.8],[5.2,-314.5],[7.8,-352.1],[7.9,-420.8],[-21.4,-420.6],[-21.5,-424.2],[7.3,-424.6],[6.9,-493.1],[-23.1,-493.0],[-23.4,-496.4],[7.0,-496.6],[7.6,-564.2],[-22.2,-565.0],[-22.2,-568.1],[7.3,-568.1],[7.6,-620.7],[5.8,-643.3],[-22.4,-643.8],[-22.4,-647.1],[5.6,-647.3],[3.4,-679.2],[3.9,-712.6],[-20.9,-711.7],[-21.1,-715.7],[3.9,-716.5],[4.2,-759.3],[-1.8,-759.4],[-1.2,-793.0],[-7.5,-792.9],[-7.5,-791.3],[-13.7,-791.3],[-13.7,-793.1],[-21.1,-792.9],[-21.2,-796.6],[-1.2,-796.8],[-0.8,-829.5],[14.6,-828.7],[-6.9,-840.5],[-27.3,-840.7],[-27.1,-846.2],[-6.9,-845.9],[-3.4,-848.9],[4.2,-865.2],[7.8,-863.4],[-0.4,-845.8],[22.3,-834.1],[47.6,-847.8],[56.1,-864.8],[59.6,-863.0],[50.9,-845.5],[71.5,-845.8],[71.6,-841.6],[51.3,-841.4],[29.3,-829.1],[44.9,-829.6],[45.2,-780.8],[75.8,-780.7],[75.6,-776.9],[45.4,-777.0],[45.4,-774.9],[64.6,-774.6],[64.6,-771.1],[45.5,-771.4],[46.3,-688.9],[64.8,-689.0],[64.9,-684.5],[46.3,-684.5],[46.9,-634.0],[49.2,-634.0],[49.3,-617.2],[64.3,-617.2],[64.4,-613.0],[60.2,-612.9],[60.2,-611.3],[53.5,-611.3],[53.5,-613.0],[49.3,-612.9],[49.6,-545.4],[64.1,-545.7],[64.4,-541.5],[49.7,-541.1],[50.1,-466.4],[65.7,-466.1],[65.8,-462.3],[50.0,-462.6],[50.4,-395.8],[62.6,-395.4],[62.9,-391.9],[50.6,-392.0],[50.2,-309.9],[63.1,-309.7],[62.6,-306.2],[50.2,-306.0],[50.5,-230.8],[63.1,-230.9],[63.0,-226.8],[50.6,-226.6],[50.4,-158.9],[63.3,-158.7],[63.2,-155.1],[50.2,-155.4],[50.3,-87.3],[63.1,-86.8],[63.2,-84.7],[63.2,-82.7],[50.3,-82.7],[50.5,-21.9],[63.2,-22.0],[63.0,-18.2],[50.2,-18.5],[50.6,36.8],[63.8,37.1],[63.9,41.1],[50.7,40.6],[50.5,101.8],[64.1,102.1],[63.9,106.5],[50.1,106.0],[50.9,175.9],[65.2,175.6],[65.4,179.4],[51.2,179.7],[50.8,254.3],[65.5,254.6],[65.5,258.4],[51.0,258.2],[50.8,333.7],[64.8,333.8],[64.8,337.3],[50.5,337.3],[50.6,419.6],[65.8,420.0],[65.8,423.5],[50.4,423.1],[50.4,491.0],[65.5,491.5],[65.3,495.6],[50.4,495.2],[50.0,563.5],[66.7,563.2],[66.7,567.2],[50.1,567.5],[50.2,635.7],[47.6,635.6],[47.7,642.7],[66.5,643.1],[66.5,646.9],[47.7,646.6],[47.2,701.4],[77.0,701.6],[76.8,705.3],[47.1,704.9],[47.0,707.1],[66.5,707.2],[66.5,710.7],[47.2,710.7],[46.5,793.4],[67.1,793.3],[67.2,797.2],[46.6,797.1],[46.7,830.5],[32.4,830.6],[53.3,842.5],[73.4,842.5],[73.4,846.2],[53.0,846.2],[49.2,849.3],[41.0,866.1],[37.4,864.1],[45.8,846.9],[23.4,834.1],[-1.5,848.0],[-10.8,866.0],[-14.7,864.1],[-5.5,846.7],[-26.2,846.5],[-26.2,842.5],[-6.6,842.4],[13.4,830.8],[0.2,830.4],[-0.6,775.6],[-19.7,775.4],[-19.8,771.9],[-0.6,772.0],[-0.7,761.7],[5.4,761.7],[4.8,689.3],[-19.9,689.3],[-20.1,685.7],[4.5,685.7],[8.3,632.5],[8.4,613.8],[-19.5,613.8],[-19.7,610.0],[8.3,609.9],[8.0,541.8],[-19.7,541.8],[-19.9,538.2],[7.9,537.9],[8.1,466.7],[-19.8,466.9],[-20.1,463.1],[7.9,463.1]]]

// ---------------------------------------------------------------------------
// Shared helpers (exported; the Narita terminal generators import them)

/**
 * A smooth surface over a grid of points P[i][j] (rows i along one
 * direction, columns j across), facing up: normals from the grid's own
 * differences, winding made to agree.
 */
export function grid(p: Part, P: V3[][]) {
  const ni = P.length, nj = P[0].length
  const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
  const N = (i: number, j: number): V3 => {
    const a = sub(P[Math.min(ni - 1, i + 1)][j], P[Math.max(0, i - 1)][j]), b = sub(P[i][Math.min(nj - 1, j + 1)], P[i][Math.max(0, j - 1)])
    let n: V3 = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
    if (n[2] < 0) n = [-n[0], -n[1], -n[2]]
    const l = Math.hypot(n[0], n[1], n[2]) || 1
    return [n[0] / l, n[1] / l, n[2] / l]
  }
  for (let i = 0; i < ni - 1; i++) for (let j = 0; j < nj - 1; j++) {
    const a = P[i][j], b = P[i + 1][j], c = P[i + 1][j + 1], d = P[i][j + 1]
    p.tri(a, b, c, undefined, undefined, undefined, [N(i, j), N(i + 1, j), N(i + 1, j + 1)])
    p.tri(a, c, d, undefined, undefined, undefined, [N(i, j), N(i + 1, j + 1), N(i, j + 1)])
  }
}
/** A flat polygon in 3D with a given outward normal (fan from its first point; convex-ish rings). */
export function face(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i < pts.length - 1; i++) p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [n, n, n])
}
/** The x where a horizontal line y crosses a ring, sorted. */
export function crossings(r: XY[], y: number) {
  const xs: number[] = []
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if ((a[1] - y) * (b[1] - y) < 0) xs.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]))
  }
  return xs.sort((p, q) => p - q)
}
/** A jet bridge along an OSM spur (root first): a box from the root to its far end at floor z, a kit jet bridge on from there when the spur is a short gate stub. */
export function spurBridge(K: Kit, s: XY[], z: number, detail: boolean, n: number, avoid: XY[][] = []) {
  const a = s[0], b = s[s.length - 1], root: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  let far = s[1], dmax = 0
  for (const q of s) { const d = len2(q, root); if (d > dmax) { dmax = d; far = q } }
  if (dmax < 3) return
  const u: XY = [(far[0] - root[0]) / dmax, (far[1] - root[1]) / dmax]
  const tip: XY = [root[0] + u[0] * (dmax - 0.3), root[1] + u[1] * (dmax - 0.3)]
  // the spur is the bridge's first leg; a short spur carries on, turned 20 degrees, to the cab
  const line: XY[] = [root, tip]
  if (dmax < 20) {
    const t = ((n % 2 ? 1 : -1) * 20 * Math.PI) / 180, k: XY = [u[0] * Math.cos(t) - u[1] * Math.sin(t), u[0] * Math.sin(t) + u[1] * Math.cos(t)], L = detail ? 15 : 14
    const end: XY = [tip[0] + k[0] * L, tip[1] + k[1] * L]
    // keep off neighbouring OSM buildings
    if (![0.3, 0.65, 1].some((f) => avoid.some((r) => inRing([tip[0] + (end[0] - tip[0]) * f, tip[1] + (end[1] - tip[1]) * f], r)))) line.push(end)
  }
  gateBridge(K.metal, line, z, detail)
}

// ---------------------------------------------------------------------------
// Kansai Terminal 1

/** The wing's roof: ridge and eave heights along y (falling towards the tips). */
const TIP = 870
const ridge = (y: number) => 12 + 10 * (1 - (y / TIP) ** 2)
const eaveL = (y: number) => 9 - 1.6 * (y / TIP) ** 2
const eaveA = (y: number) => 7.5 - 1.2 * (y / TIP) ** 2
const TR = 0.26
/** Wing section: height at fraction t across (0 landside, 1 airside). */
const wingZ = (y: number, t: number) => {
  const R = ridge(y)
  if (t <= TR) return eaveL(y) + (R - eaveL(y)) * Math.sin((Math.PI / 2) * (t / TR))
  const u = (t - TR) / (1 - TR)
  return eaveA(y) + (R - eaveA(y)) * (1 - u * u)
}
/**
 * The main building's airfoil section: height at x (landside face x = -119.1,
 * the wing's ridge line near x = 12): a long convex rise from the landside
 * eave to the crest near the airside, then a steep curved fall to the wing.
 */
const XL = -119.1, XE = 12, XC = -24
const mainZ = (x: number) => {
  if (x <= XC) { const t = (x - XL) / (XC - XL); return 18 + 18.5 * (1 - (1 - t) ** 2) }
  const t = (x - XC) / (XE - XC)
  return 36.5 - 14 * t ** 1.8
}
const MAIN_Y: [number, number] = [-158.8, 160.5], ROOF_Y: [number, number] = [-150, 152]

export function build(detail: boolean) {
  const K = newKit()
  const { body: b0, spurs } = despur(clean(OUT[0], 0.2), 9.5, 14)
  const body = clean(b0, 0.3)
  const ys = body.map((p) => p[1]), yA = Math.min(...ys) + 1.5, yB = Math.max(...ys) - 1.5
  const inMain = (y: number) => y > MAIN_Y[0] + 0.5 && y < MAIN_Y[1] - 0.5

  // --- the wing: stations along y, the section across each
  const step = detail ? 10 : 30, nt = detail ? 18 : 9
  const st: number[] = []
  for (let y = yA; y < yB; y += step) st.push(y)
  st.push(yB)
  for (const y of [MAIN_Y[0] - 1.5, MAIN_Y[0] + 1.5, MAIN_Y[1] - 1.5, MAIN_Y[1] + 1.5]) if (!st.some((q) => Math.abs(q - y) < 1)) st.push(y)
  st.sort((p, q) => p - q)
  const range = (y: number): [number, number] => {
    const xs = crossings(body, y)
    const xr = xs[xs.length - 1]
    const xl = inMain(y) ? 2.5 : xs[0]
    return [xl, xr]
  }
  const R = st.map(range)
  const P: V3[][] = st.map((y, i) => { const [xl, xr] = R[i]; return Array.from({ length: nt + 1 }, (_, j) => { const t = j / nt; return [xl + (xr - xl) * t, y, wingZ(y, t)] as V3 }) })
  grid(K.roof, P)
  // the walls under both eaves, glazed above a solid apron-level band
  for (let i = 0; i < st.length - 1; i++) {
    const y0 = st[i], y1 = st[i + 1], [l0, r0] = R[i], [l1, r1] = R[i + 1]
    // airside (outside to the right going +y on the +x side)
    const ea0 = eaveA(y0), ea1 = eaveA(y1)
    K.wall.quad([r0, y0, 0], [r1, y1, 0], [r1, y1, ea1], [r0, y0, ea0])
    panelRow(K.glass, [r0, y0], [r1, y1], 2.6, Math.min(ea0, ea1) - 0.5, { bay: detail ? 4.5 : 9.5, gap: detail ? 0.5 : 1.1, end: 0.6 })
    if (detail) mullions(K.trim, [r0, y0], [r1, y1], 3.0, Math.min(ea0, ea1) - 0.6, 2.5, 0.12, 0.1)
    if (inMain((y0 + y1) / 2)) continue
    const el0 = eaveL(y0), el1 = eaveL(y1)
    K.wall.quad([l1, y1, 0], [l0, y0, 0], [l0, y0, el0], [l1, y1, el1])
    panelRow(K.win, [l1, y1], [l0, y0], 3.0, Math.min(el0, el1) - 0.6, { bay: detail ? 4.5 : 9.5, gap: detail ? 0.5 : 1.1, end: 0.6 })
    if (detail) mullions(K.trim, [l1, y1], [l0, y0], 3.0, Math.min(el0, el1) - 0.6, 2.5, 0.12, 0.1)
  }
  // the two tips: end walls under the section
  for (const [k, sgn] of [[0, -1], [st.length - 1, 1]] as [number, number][]) {
    const y = st[k], [xl, xr] = R[k], prof = P[k]
    const ring: V3[] = sgn < 0 ? [[xl, y, 0], ...prof, [xr, y, 0]] : [[xr, y, 0], ...prof.slice().reverse(), [xl, y, 0]]
    face(K.wall, [[(xl + xr) / 2, y, 0], ...ring.slice(1), ring[0]], [0, sgn, 0])
    panelRow(K.win, sgn < 0 ? [xr, y] : [xl, y], sgn < 0 ? [xl, y] : [xr, y], 2.2, 6.0, { bay: 8, gap: 1 })
  }
  // a white roof-edge fascia along both eaves
  for (let i = 0; i < st.length - 1; i++) {
    const y0 = st[i], y1 = st[i + 1], [l0, r0] = R[i], [l1, r1] = R[i + 1]
    bandRow(K.trim, [r0, y0], [r1, y1], eaveA(y0) - 0.6, eaveA(y0), 0.12)
    if (!inMain((y0 + y1) / 2)) bandRow(K.trim, [l1, y1], [l0, y0], eaveL(y0) - 0.6, eaveL(y0), 0.12)
  }
  // a few long seams along the wing's roof (the stainless panel runs), in the main roof's grey
  for (const t of [0.12, 0.56, 0.8]) {
    const j = Math.round(t * nt), w = detail ? 0.35 : 0.6
    for (let i = 0; i < st.length - 1; i++) {
      const a = P[i][j], b = P[i + 1][j]
      if (inMain((a[1] + b[1]) / 2) && j < nt * 0.4) continue
      const up: V3 = [0, 0, 1]
      K.metal.tri([a[0] - w, a[1], a[2] + 0.06], [b[0] + w, b[1], b[2] + 0.06], [b[0] - w, b[1], b[2] + 0.06], undefined, undefined, undefined, [up, up, up])
      K.metal.tri([a[0] - w, a[1], a[2] + 0.06], [a[0] + w, a[1], a[2] + 0.06], [b[0] + w, b[1], b[2] + 0.06], undefined, undefined, undefined, [up, up, up])
    }
  }

  // --- the main building: a landside base block, the airfoil roof over it
  const base = clean(clipBox(clip(body, 1, 0, 2.5), -200, MAIN_Y[0] - 0.3, 2.5, MAIN_Y[1] + 0.3), 0.3)
  walls(K.wall, base, 0, 10); cap(K.roof, base, 10)
  for (let i = 0; i < base.length; i++) {
    const a = base[i], c = base[(i + 1) % base.length]
    if (len2(a, c) < 10) continue
    const m: XY = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]
    if (m[0] > 1.5) continue // against the wing
    panelRow(K.win, a, c, 1.2, 8.6, { bay: detail ? 5 : 11, gap: detail ? 0.6 : 1.3, end: 1 })
    if (detail) mullions(K.trim, a, c, 1.2, 8.6, 2.6, 0.14, 0.1)
    bandRow(K.trim, a, c, 9.2, 10, 0.1)
  }
  const nx = detail ? 36 : 14
  const xs = Array.from({ length: nx + 1 }, (_, i) => XL + ((XE - XL) * i) / nx)
  if (!xs.includes(XC)) { xs.push(XC); xs.sort((p, q) => p - q) }
  const prof = xs.map((x) => [x, mainZ(x)] as XY)
  const ny = detail ? 8 : 2
  const MP: V3[][] = Array.from({ length: ny + 1 }, (_, i) => { const y = ROOF_Y[0] + ((ROOF_Y[1] - ROOF_Y[0]) * i) / ny; return prof.map(([x, z]) => [x, y, z] as V3) })
  grid(K.metal, MP)
  // the gables: a pale base wall to 10 m, dark glazing under the roof, a thick roof edge
  for (const [y, sgn] of [[ROOF_Y[0], -1], [ROOF_Y[1], 1]] as [number, number][]) {
    const nrm: V3 = [0, sgn, 0]
    const o = sgn * 0.02
    const upper: V3[] = prof.map(([x, z]) => [x, y + o, z - 1.4] as V3)
    const lower: V3[] = prof.map(([x, z]) => [x, y + o, z - 6] as V3)
    const T = (a: V3, b: V3, c: V3, p: Part) => (sgn < 0 ? p.tri(a, c, b, undefined, undefined, undefined, [nrm, nrm, nrm]) : p.tri(a, b, c, undefined, undefined, undefined, [nrm, nrm, nrm]))
    // the truss zone under the roof: a dark glazed band
    for (let i = 0; i < upper.length - 1; i++) { T(lower[i], lower[i + 1], upper[i + 1], K.glass); T(lower[i], upper[i + 1], upper[i], K.glass) }
    // the lighter glazing below it, fanned from a point on the 10 m line (star-shaped from there)
    const c: V3 = [(XL + XE) / 2, y + o, 10]
    for (let i = 0; i < lower.length - 1; i++) T(c, lower[i], lower[i + 1], K.win)
    T(c, [XL, y + o, 10], lower[0], K.win)
    T(c, lower[lower.length - 1], [XE, y + o, 10], K.win)
    // the roof's thickness along the gable
    const o2 = sgn * 0.08
    for (let i = 0; i < prof.length - 1; i++) {
      const [x0, z0] = prof[i], [x1, z1] = prof[i + 1]
      const q: V3[] = [[x0, y + o2, z0 - 1.4], [x1, y + o2, z1 - 1.4], [x1, y + o2, z1], [x0, y + o2, z0]]
      if (sgn > 0) K.metal.quad(q[0], q[1], q[2], q[3]); else K.metal.quad(q[1], q[0], q[3], q[2])
    }
    // mullions and the roof trusses' diagonals across the glazing
    const bars = detail ? 18 : 6
    for (let k = 1; k < bars; k++) {
      const x = XL + ((XE - XL) * k) / bars, zt = mainZ(x) - 1.4, w = detail ? 0.25 : 0.6, o3 = sgn * 0.1
      if (zt < 10.5) continue
      const q: V3[] = [[x - w, y + o3, 10], [x + w, y + o3, 10], [x + w, y + o3, zt], [x - w, y + o3, zt]]
      if (sgn > 0) K.trim.quad(q[0], q[1], q[2], q[3]); else K.trim.quad(q[1], q[0], q[3], q[2])
    }
    if (detail) { // the truss's lower chord: a band 3 m under the roof with diagonals
      const o3 = sgn * 0.1
      for (let i = 0; i < prof.length - 1; i++) {
        const [x0, z0] = prof[i], [x1, z1] = prof[i + 1]
        const q: V3[] = [[x0, y + o3, z0 - 3.6], [x1, y + o3, z1 - 3.6], [x1, y + o3, z1 - 3.2], [x0, y + o3, z0 - 3.2]]
        if (sgn > 0) K.trim.quad(q[0], q[1], q[2], q[3]); else K.trim.quad(q[1], q[0], q[3], q[2])
        const d: V3[] = i % 2 ? [[x0, y + o3, z0 - 1.4], [x1, y + o3, z1 - 3.4]] : [[x0, y + o3, z0 - 3.4], [x1, y + o3, z1 - 1.4]]
        const w = 0.15
        const q2: V3[] = [[d[0][0] - w, d[0][1], d[0][2]], [d[0][0] + w, d[0][1], d[0][2]], [d[1][0] + w, d[1][1], d[1][2]], [d[1][0] - w, d[1][1], d[1][2]]]
        if (sgn > 0) K.trim.tri(q2[0], q2[1], q2[2]), K.trim.tri(q2[0], q2[2], q2[3])
        else K.trim.tri(q2[0], q2[2], q2[1]), K.trim.tri(q2[0], q2[3], q2[2])
      }
    }
  }
  // the landside face between the base block and the eave, glazed; the airside end over the wing
  {
    const z0 = 10, z1 = mainZ(XL)
    K.wall.quad([XL, ROOF_Y[1], z0], [XL, ROOF_Y[0], z0], [XL, ROOF_Y[0], z1], [XL, ROOF_Y[1], z1])
    panelRow(K.win, [XL, ROOF_Y[1]], [XL, ROOF_Y[0]], z0 + 0.4, z1 - 1.0, { bay: detail ? 5 : 12, gap: detail ? 0.5 : 1.2, end: 1 })
    const ze = mainZ(XE)
    K.wall.quad([XE, ROOF_Y[0], 14], [XE, ROOF_Y[1], 14], [XE, ROOF_Y[1], ze], [XE, ROOF_Y[0], ze])
  }

  // --- jet bridges on the outline's spurs and gate stubs
  let n = 0
  for (const s of spurs) spurBridge(K, s, 5, detail, n++)
  if (import.meta.main) console.log(detail ? 'detail' : 'low', 'spurs', spurs.length, 'stations', st.length)
  return kitMaterials(K, KIX)
}

/** Kansai colours (photos, pulled to the palette). */
export const KIX: Record<keyof Kit, MaterialSpec> = {
  roof: finish('kix-roof-steel', 0xd5d9dc, 0.45),
  wall: finish('kix-wall', 0xd5d7d6),
  win: { name: 'window', color: 0x6d8394, roughness: 0.35 },
  glass: windowDark(),
  trim: PALETTE.trim,
  metal: finish('kix-main-roof', 0x9ea5ab, 0.5),
}
function windowDark(): MaterialSpec { return { name: 'window-2', color: 0x55697a, roughness: 0.35 } }

if (import.meta.main) {
  const o = { bearing: BEARING, height: 36.6 }
  await writeModel('osaka-kansai-terminal-1.glb', 'Kansai International Airport Terminal 1', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('osaka-kansai-terminal-1.detail.glb', 'Kansai International Airport Terminal 1', build(true), { ...o, maxTris: 40_000, maxBytes: 1_572_864 })
}
