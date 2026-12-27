/**
 * Guggenheim Museum Bilbao (Frank Gehry, 1997), procedural, CC0-1.0, no
 * textures.
 * bun generators/bilbao-guggenheim.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/bilbao-guggenheim.glb, the low model: the titanium volumes as
 *   real lofted, curved surfaces (each a smoothed OSM footprint lofted
 *   upwards with its own flare, lean and twist, and a rim that rises and
 *   falls like a sail, around a gravel roof): the atrium "flower" of petals
 *   rising to 61 m with its glass lantern and the glass curtain walls
 *   between the petals, the north-west drum, the south-west mass, the
 *   east "boat" and the long gallery running east under La Salve bridge;
 *   the canopy on its single column over the river walk; the limestone
 *   blocks (the west galleries, the long spine, the office block, the
 *   south end with its cylinder) with flat roofs; the blue-clad block; and
 *   the Torre de La Salve beside the bridge, its sloping stone slab and
 *   steel frame.
 * - models/bilbao-guggenheim.detail.glb: the same with finer curves (more
 *   rings and segments), skylights on the gravel roofs, mullions on the
 *   glass walls, window bands on the stone blocks and the tower's open
 *   steel lattice.
 * The Puppy and Maman sculptures are not part of this model.
 *
 * Frame: north-aligned (bearing 0): +x east, +y north (the river), z up,
 * metres. Origin = area centroid of the OSM outline way/118499485:
 * lng -2.933787, lat 43.268618.
 *
 * Ground: the museum stands on the river promenade (Mapterhorn z15: about
 * 3 m above the lowest ground under the footprint, by the pond); the city
 * plaza on the south side is about 11 m higher and the south blocks sink
 * into it. Heights are from the promenade (FLOOR = 3). Elevation 0: the
 * slope is real (river walk 1-3 m, plaza 10-11 m over y = 0 in the map's
 * fill), and every wall runs down to y = 0; the stone blocks' window bands
 * start at 17 m, above the plaza. What is not real is La Salve bridge in the
 * DEM: its deck and ramps are lidar "ground" at 19-21 m over y = 0 where
 * the long gallery passes under it, and the map's fill under the gallery
 * rises to 16-18 m beside them. The gallery is built to pass under the deck
 * (17 m, rising to 20.4 m at its end beside it) rather than over it.
 *
 * Repair (hollow and terrain review): the petals' rim panels hung straight
 * down from the rim and were wound towards the centroid, so on the leaning
 * petals they stood up to 6 m outside the wall, inside out, and the shells
 * read as open; they now follow each shell's own section, wound edge by
 * edge (rays from outside that met a back face: 16.7% of hits → 0.5%).
 * The gallery's walls and roof and the canopy's edge had the same centroid
 * winding. A glass hall fills the middle of the flower between the petals,
 * the river-side glass walls reach the ground, the lantern and the raised
 * south-west petal stand on the roofs under them, and the stone blocks'
 * gravel no longer lies 2 cm over a stone lid.
 *
 * Evidence
 * - OSM way/118499485 (building=museum) and its parts with their levels:
 *   way/118506013 (13), 118506011 (11), 118506014 (10), 118506009 and
 *   118507297 (9), 118506015 (8), 118506007, 118500243, 118500249 (7),
 *   118506004, 118501965, 118500682, 118500255, 118506144 (6), 118506003,
 *   118500240, 118500252, 118506777, 118507299 (5), 118500684 (none), the
 *   canopy roof way/118506112 (7); the Torre de La Salve way/393448652.
 *   Heights are 4 m a level from the promenade (13 levels → 52 m, the
 *   atrium's published 50 m plus its lantern).
 * - Published: the atrium is about 50 m high (en.wikipedia "Guggenheim
 *   Museum Bilbao"); the titanium skin, the Spanish limestone and the glass
 *   curtain walls are the three materials.
 * - Commons daylight photos (EVIDENCE):
 *   "Museo Guggenheim -- 2021 -- Bilbao, Euskadi, España.jpg" (José Ligero
 *     Loarte, CC BY-SA 4.0: from across the river, north-west; the petals,
 *     the canopy, the tower beside the bridge),
 *   "Bilbao 05 2012 Guggenheim Aerial Panorama 2007.jpg" (Mariordo,
 *     CC BY-SA 3.0: from above, west-south-west; the stone blocks, the blue
 *     block and the cylinder, the gallery under the bridge),
 *   "Guggenheim Bilbao aerial view.jpg" (Mikel Arrazola, CC BY 3.0: the
 *     flower from above; gravel roofs inside the titanium rims, skylights),
 *   "North view of the Guggenheim Museum, Bilbao, Spain (PPL3-Altered)
 *     julesvernex2.jpg" (Jules Verne Times Two, CC BY-SA 4.0: the canopy and
 *     the glass walls),
 *   "Guggenheim Bilbao. Exterior.jpg" (José Luis Filpo Cabana, CC BY 3.0),
 *   "Guggenheim Museum Bilbao 2.jpg" (kallerna, CC BY-SA 4.0),
 *   "Bilbao - Puente La Salve, Guggenheim, Torre Iberdrola 01.jpg"
 *     (Basotxerri, CC BY-SA 4.0: the tower and the bridge end).
 *
 * Estimated from the photos: each petal's flare, lean, twist and rim
 * (they are drawn to the photos' silhouettes, not to drawings); the canopy
 * at 22 m on one 1.6 m column; the long gallery falling from 24 m to 15 m
 * under the bridge; the tower: a stone pier to the deck (19 m), a truss
 * widening to its top at 55 m, its slab leaning out on the river side.
 *
 * Colours: titanium a warm silver 0xd2cabb, brushed metal (roughness 0.4) (every photo; it reads
 * gold in low sun, silver in shade), limestone a pale cream 0xe7dcc4, the
 * gravel roofs grey 0x9da6ad (`roof`), the glass a pale grey-blue window,
 * the blue block 0x5f7fba pulled lighter than the real ultramarine, the
 * tower's steel grey.
 *
 * Night: the museum is floodlit: titanium and stone carry _FLOODLIGHT; the
 * atrium's glass walls are `window`, lit from within.
 *
 * Doubts: the free-form surfaces are approximations of Gehry's CATIA
 * geometry, shaped by eye to the photos; their tops in particular are
 * simplified to one rim and a roof each. The tower's height is estimated
 * from the bridge deck in the Ligero photo. The OSM parts have levels but
 * no heights.
 *
 * Bare metal (STYLE.md): titanium skin, clean and shiny in
 * "Bilbao - Museo Guggenheim 01.jpg",
 * Basotxerri, CC BY-SA 4.0, Wikimedia Commons.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut } from './dc-national-cathedral'
import { bar, obox, prism, qf, stoneLight, tf, writeModel, type XY } from './prague-st-vitus-cathedral'
import { cprism, insetRing } from './seville-cathedral'

const TI = { ...finish('guggenheim-titanium', 0xd2cabb, 0.4, 1), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.8) }
const LIME = { ...finish('guggenheim-limestone', 0xe7dcc4), floodlight: stoneLight }
const ROOF = finish('guggenheim-gravel', 0xa9a49b)
const GLASS = { name: 'window', color: 0x9fb6c6, roughness: 0.3 }
const BLUE = finish('guggenheim-blue', 0x5f7fba)
const STEEL = finish('guggenheim-steel', 0x8e9399)

const FLOOR = 3
const H = (levels: number) => FLOOR + 4 * levels

type Parts = { ti: Part; li: Part; rf: Part; gl: Part; bl: Part; sv: Part; detail: boolean }

const area2 = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
const ccw = (r: XY[]) => (area2(r) < 0 ? [...r].reverse() : r)
const cen = (r: XY[]): XY => [r.reduce((s, q) => s + q[0], 0) / r.length, r.reduce((s, q) => s + q[1], 0) / r.length]
/** Outward unit normal of edge i→i+1 of a counter-clockwise ring. */
const outN = (r: XY[], i: number): XY => { const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
/** A counter-clockwise ring moved d inwards, each vertex along its two edges' inward normals (no centroid, so bent footprints work). */
function offsetIn(r: XY[], d: number): XY[] {
  return r.map((q, i) => {
    const n0 = outN(r, (i - 1 + r.length) % r.length), n1 = outN(r, i)
    let m: XY = [n0[0] + n1[0], n0[1] + n1[1]]
    const l = Math.hypot(m[0], m[1]) || 1; m = [m[0] / l, m[1] / l]
    const k = Math.min(2.5, 1 / Math.max(0.4, m[0] * n1[0] + m[1] * n1[1]))
    return [q[0] - m[0] * d * k, q[1] - m[1] * d * k] as XY
  })
}

/** Chaikin corner cutting, `it` times: a smooth closed curve through a polygon. */
function chaikin(r: XY[], it: number): XY[] {
  let p = r
  for (let k = 0; k < it; k++) {
    const q: XY[] = []
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length]
      q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75])
    }
    p = q
  }
  return p
}
/** n points at equal arc length round a closed curve. */
function resampleClosed(p: XY[], n: number): XY[] {
  const seg = p.map((a, i) => Math.hypot(p[(i + 1) % p.length][0] - a[0], p[(i + 1) % p.length][1] - a[1]))
  const L = seg.reduce((s, v) => s + v, 0), out: XY[] = []
  let i = 0, acc = 0
  for (let k = 0; k < n; k++) {
    const s = (L * k) / n
    while (acc + seg[i] < s) { acc += seg[i]; i++ }
    const t = (s - acc) / (seg[i] || 1), a = p[i], b = p[(i + 1) % p.length]
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
  }
  return out
}

type PetalOpts = {
  /** scale of the top ring against the foot (1 = straight walls) */
  flare?: number
  /** outward bulge at mid-height, as a share of size */
  bulge?: number
  /** horizontal shift of the top, metres */
  lean?: XY
  /** turn of the top against the foot, radians */
  twist?: number
  /** the rim rises and falls by this much, with `waves` crests round it */
  rim?: number
  waves?: number
  phase?: number
  /** the gravel roof sits this far below the lowest rim point */
  roofDrop?: number
  base?: number
}

/**
 * A titanium volume: the smoothed footprint lofted from `z0` to `z1` with
 * flare, bulge, lean and twist, smooth-shaded; a rim of varying height;
 * inside it a gravel roof and the rim's inner face.
 */
function petal(P: Parts, foot: XY[], z1: number, o: PetalOpts = {}) {
  const { detail } = P
  const N = detail ? 40 : 18, K = detail ? 7 : 4
  const base = resampleClosed(chaikin(ccw(foot), 2), N)
  const c = cen(base)
  // every shell billows: it swells, flares and leans more than its footprint suggests (round 1 review)
  const flare = 1.12 + ((o.flare ?? 1) - 1) * 1.8, bulge = (o.bulge ?? 0) + 0.1, lean0 = o.lean ?? [0, 0], twist = (o.twist ?? 0) * 1.3
  const lean: XY = [lean0[0] * 1.7, lean0[1] * 1.7]
  const rim = (o.rim ?? 0) * 1.4, waves = o.waves ?? 2, phase = o.phase ?? 0, z0 = o.base ?? 0
  const rimZ = (i: number) => z1 + rim * Math.sin((2 * Math.PI * waves * i) / N + phase)
  const pt = (t: number, i: number): V3 => {
    const [x, y] = base[i]
    const s = 1 + (flare - 1) * t * t + bulge * Math.sin(Math.PI * t)
    // the section changes with height: stretched one way, pinched the other, turning with phase
    const ph = phase + 0.7, ex = (x - c[0]) * Math.cos(ph) + (y - c[1]) * Math.sin(ph), ey = -(x - c[0]) * Math.sin(ph) + (y - c[1]) * Math.cos(ph)
    const sx = s * (1 + 0.22 * t * t), sy = s * (1 - 0.12 * t * t)
    const a = twist * t, dx = (ex * sx) * Math.cos(ph) - (ey * sy) * Math.sin(ph), dy = (ex * sx) * Math.sin(ph) + (ey * sy) * Math.cos(ph)
    const zt = z0 + (rimZ(i) - z0) * t
    return [c[0] + dx * Math.cos(a) - dy * Math.sin(a) + lean[0] * t * t, c[1] + dx * Math.sin(a) + dy * Math.cos(a) + lean[1] * t * t, zt]
  }
  const ring = (t: number): V3[] => base.map((_, i) => pt(t, i))
  const rings = Array.from({ length: K + 1 }, (_, k) => ring(k / K))
  // smooth normals from the grid
  const nrm = (k: number, i: number): V3 => {
    const r = rings[k], a = r[(i + 1) % N], b = r[(i - 1 + N) % N]
    const up = rings[Math.min(K, k + 1)][i], dn = rings[Math.max(0, k - 1)][i]
    const tx: V3 = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], tz: V3 = [up[0] - dn[0], up[1] - dn[1], up[2] - dn[2]]
    const n: V3 = [tx[1] * tz[2] - tx[2] * tz[1], tx[2] * tz[0] - tx[0] * tz[2], tx[0] * tz[1] - tx[1] * tz[0]]
    const l = Math.hypot(...n) || 1
    return [n[0] / l, n[1] / l, n[2] / l]
  }
  const uv = [0, 0]
  for (let k = 0; k < K; k++) for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    const A = rings[k][i], B = rings[k][j], C = rings[k + 1][j], D = rings[k + 1][i]
    P.ti.tri(A, B, C, uv, uv, uv, [nrm(k, i), nrm(k, j), nrm(k + 1, j)])
    P.ti.tri(A, C, D, uv, uv, uv, [nrm(k, i), nrm(k + 1, j), nrm(k + 1, i)])
  }
  // the rim's inner face down to the gravel roof. The roof's edge is the shell's own section at
  // the roof's height, moved 0.45 m in, and each panel is wound to face inwards edge by edge. (It
  // was the top ring dropped straight down: on a shell that leans out, those panels hung up to
  // 6 m outside the wall below the rim, facing in, so they were culled and one looked straight
  // into the empty shell; and they were wound towards the centroid, inside out wherever the rim
  // is concave.)
  const top = rings[K]
  const zr = Math.min(...top.map((q) => q[2])) - (o.roofDrop ?? 1.2)
  // The panels follow the shell in M steps, 0.45 m inside it at the roof and meeting it at the rim.
  const M = detail ? 4 : 3, t0 = base.map((_, i) => (zr - z0) / (rimZ(i) - z0))
  const lin = Array.from({ length: M + 1 }, (_, m) => {
    const q = base.map((_, i) => pt(t0[i] + ((1 - t0[i]) * m) / M, i))
    const o = offsetIn(q.map((v) => [v[0], v[1]] as XY), 0.45 * (1 - m / M))
    return q.map((v, i) => [o[i][0], o[i][1], m === 0 ? zr : v[2]] as V3)
  })
  for (let m = 0; m < M; m++) for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, n = outN(lin[m].map((v) => [v[0], v[1]] as XY), i)
    qf(P.ti, lin[m][i], lin[m][j], m + 1 === M ? top[j] : lin[m + 1][j], m + 1 === M ? top[i] : lin[m + 1][i], [-n[0], -n[1], 0])
  }
  const inner = lin[0].map((v) => [v[0], v[1]] as XY)
  for (const [a, b, d] of earcut(inner)) tf(P.rf, [inner[a][0], inner[a][1], zr], [inner[b][0], inner[b][1], zr], [inner[d][0], inner[d][1], zr], [0, 0, 1])
  if (detail) {
    const s = Math.sqrt(Math.abs(area2(inner)) / 2) * 0.12
    if (s > 1.2) obox(P.gl, cen(inner), [1, 0], s, s * 0.6, zr, zr + 0.9) // a skylight
  }
  return { zr, c: cen(inner) }
}

/** A limestone block: walls, a flat gravel roof behind a coping, window bands in detail. */
function stone(P: Parts, ring: XY[], z1: number, mat?: Part) {
  const p = mat ?? P.li
  // walls, a 0.2 m chamfer, a 0.8 m stone coping and the gravel inside it, all one surface (the
  // shared chamfered prism put a stone cap under the gravel 2 cm down, which flickered)
  prism(p, ring, 0, z1 - 0.2, false)
  const r = ccw(ring), c1 = insetRing(r, 0.2), c2 = insetRing(r, 1.0)
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length, n = outN(r, i)
    qf(p, [r[i][0], r[i][1], z1 - 0.2], [r[j][0], r[j][1], z1 - 0.2], [c1[j][0], c1[j][1], z1], [c1[i][0], c1[i][1], z1], [n[0], n[1], 1])
    qf(p, [c1[i][0], c1[i][1], z1], [c1[j][0], c1[j][1], z1], [c2[j][0], c2[j][1], z1], [c2[i][0], c2[i][1], z1], [0, 0, 1])
  }
  for (const [a, b, d] of earcut(c2)) tf(P.rf, [c2[a][0], c2[a][1], z1], [c2[b][0], c2[b][1], z1], [c2[d][0], c2[d][1], z1], [0, 0, 1])
  if (P.detail) {
    // punched windows: a band of panels every 4 m up the longer walls
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 8) continue
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
      for (let z = FLOOR + 14; z < z1 - 3; z += 4) for (let s = 2.5; s < L - 2.5; s += 4) {
        const m: XY = [a[0] + u[0] * s + n[0] * 0.05, a[1] + u[1] * s + n[1] * 0.05]
        qf(P.gl, [m[0] - u[0] * 0.6, m[1] - u[1] * 0.6, z], [m[0] + u[0] * 0.6, m[1] + u[1] * 0.6, z], [m[0] + u[0] * 0.6, m[1] + u[1] * 0.6, z + 1.6], [m[0] - u[0] * 0.6, m[1] - u[1] * 0.6, z + 1.6], [n[0], n[1], 0])
      }
    }
  }
}

function build(detail: boolean) {
  const P: Parts = { ti: new Part(), li: new Part(), rf: new Part(), gl: new Part(), bl: new Part(), sv: new Part(), detail }
  limestone(P)
  const zLantern = titanium(P)
  atrium(P, zLantern)
  tower(P)
  return [
    { part: P.ti, material: TI }, { part: P.li, material: LIME }, { part: P.rf, material: ROOF },
    { part: P.gl, material: GLASS }, { part: P.bl, material: BLUE }, { part: P.sv, material: STEEL },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

// ---------------------------------------------------------------------------

function limestone(P: Parts) {
  // the west galleries (OSM way/118500682, 118506777): stone, on the river
  stone(P, [[-82.7, 15.5], [-80.1, 3.8], [-51.2, 10.5], [-51.4, 14.8], [-52.3, 18.9], [-54.2, 22.2]], H(6))
  stone(P, [[-65.5, -1.6], [-57.5, -5.5], [-53.4, -6.1], [-47, 2.1], [-35.5, 2.9], [-40.7, 9], [-46.4, 11.4], [-51.2, 10.5], [-80.1, 3.8], [-83.9, -1.2]], H(4))
  stone(P, [[-77.0, 32.0], [-87.6, 26.4], [-83.5, 21.0], [-84.0, 19.1], [-88.5, 17.8], [-85.4, 4.9], [-83.9, -1.2], [-80.9, -2.3], [-81.5, -4.3], [-85.0, -6.4], [-88.7, -11.0], [-85.0, -15.3], [-79.8, -17.4], [-75.7, -11.1], [-72.4, -7.9], [-69.8, -6.0], [-65.5, -1.6]], H(3))
  // the long spine (way/118500243) and its base (way/118500240), the office block (way/118500249)
  stone(P, [[-21.1, 4.8], [-28.8, -52.7], [-16.5, -54.4], [-8.8, 3.2], [-14.6, 5.4]], H(7))
  stone(P, [[1.6, -18.4], [-1.7, -13.0], [-6.7, -9.0], [-8.8, 3.2], [-16.5, -54.4], [-21.0, -61.5], [-9.7, -62.5], [-2.0, -58.7], [-0.2, -52.4], [5.2, -51.6], [3.3, -47.0], [-7.9, -43.5], [-5.5, -26.2], [-0.3, -25.5]], H(5))
  stone(P, [[-5.5, -26.2], [-0.3, -25.5], [5.6, -26.0], [9.9, -27.1], [13.8, -29.2], [9.1, -48.5], [3.3, -47.0], [-7.9, -43.5]], H(7))
  // the south end (way/118507299): the blue-clad block at the street corner (Mariordo photo), its
  // stone west part and the limestone cylinder; way/118506144 stands inside the blue block
  const blue: XY[] = [[-9.7, -62.5], [-11.7, -73.0], [-8.7, -77.3], [-10.2, -81.2], [-13.5, -85.5], [-18.5, -89.3], [-26.3, -91.7], [-29.4, -78.0], [-22.7, -69.4], [-21.0, -61.5]]
  prism(P.bl, blue, 0, H(5) - 0.5, false)
  cprism(P.bl, blue, H(5) - 0.5, H(5) + 0.1, 0.25)
  stone(P, [[-26.3, -91.7], [-32.8, -91.1], [-40.0, -86.5], [-37.3, -81.3], [-21.0, -61.5], [-22.7, -69.4], [-29.4, -78.0]], H(4))
  const cy: XY[] = Array.from({ length: P.detail ? 24 : 12 }, (_, i) => { const t = (2 * Math.PI * i) / (P.detail ? 24 : 12); return [-44.0 + 4.6 * Math.cos(t), -81.6 + 4.6 * Math.sin(t)] as XY })
  stone(P, cy, H(5) + 2)
}

// ---------------------------------------------------------------------------

function atrium(P: Parts, top: { zr: number; c: XY }) {
  const zLantern = top.zr, LC = top.c
  const { gl, sv, detail } = P
  // (the separate glass core cylinder is gone: the hall below fills that space, and its lid
  // lay in the hall's roof)
  // the glass walls towards the river between the petals
  // They stand on the ground, 0.3 m out from the petals' feet they span (they began 3 m up and
  // left a slot under them). The fifth, on the south side between the boat and the petal leaning
  // over it, floated and crossed that petal; the hall below fills that gap now.
  const fc: XY = [-17, 27]
  for (const [a0, b0, zt] of [[[-29.9, 45.1], [-41.7, 48.9], 24], [[-5.5, 46.4], [-13.7, 49.7], 30], [[-6.6, 41.8], [-1.0, 36.0], 26], [[-34.6, 24.8], [-31.2, 14.6], 34]] as [XY, XY, number][]) {
    let n: XY = [b0[1] - a0[1], -(b0[0] - a0[0])]
    const l = Math.hypot(n[0], n[1]), m: XY = [(a0[0] + b0[0]) / 2 - fc[0], (a0[1] + b0[1]) / 2 - fc[1]]
    n = [n[0] / l, n[1] / l]
    if (n[0] * m[0] + n[1] * m[1] < 0) n = [-n[0], -n[1]]
    const a: XY = [a0[0] + n[0] * 0.3, a0[1] + n[1] * 0.3], b: XY = [b0[0] + n[0] * 0.3, b0[1] + n[1] * 0.3]
    qf(gl, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], FLOOR + zt], [a[0], a[1], FLOOR + zt], [n[0], n[1], 0])
    qf(gl, [b[0], b[1], 0], [a[0], a[1], 0], [a[0], a[1], FLOOR + zt], [b[0], b[1], FLOOR + zt], [-n[0], -n[1], 0])
  }
  // the atrium inside the flower: the petals are separate shells that lean apart, so between
  // them one saw into the empty middle and the petals' insides. Fill it with the glass hall the
  // curtain walls belong to: the hull of the petals' feet, stepped in as it rises, under gravel.
  const feet: XY[] = [[-41.7, 48.9], [-28.1, 51.8], [-20.4, 50.8], [-13.7, 49.7], [-5.5, 46.4], [3.0, 36.4], [13.0, 34.5], [17.5, 29.9], [18.8, 17.6], [1.6, 5.1], [-5.3, 3.8], [-14.4, 7.0], [-24.2, 5.3], [-28.1, 12.7], [-32.7, 12.4], [-40.7, 9.0], [-46.4, 11.4], [-46.2, 16.8], [-44.9, 21.1], [-40.4, 33.5], [-40.0, 39.8], [-41.7, 44.1]]
  const hc = cen(feet)
  for (const [sc, z0, z1] of [[0.97, 0, 26], [0.72, 26, 40]] as [number, number, number][]) {
    const r = ccw(feet.map((q) => [hc[0] + (q[0] - hc[0]) * sc, hc[1] + (q[1] - hc[1]) * sc] as XY))
    prism(gl, r, z0, z1, false)
    for (const [a, b, d] of earcut(r)) tf(P.rf, [r[a][0], r[a][1], z1], [r[b][0], r[b][1], z1], [r[d][0], r[d][1], z1], [0, 0, 1])
  }
  // the glass lantern on top of the flower
  // standing on the top petal's roof (it hung 8 m over it)
  obox(gl, LC, [Math.cos(0.5), Math.sin(0.5)], 3.6, 2.6, zLantern - 0.1, H(13) + 9)
  if (detail) for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const u: XY = [Math.cos(0.5), Math.sin(0.5)], v: XY = [-u[1], u[0]]
    const q: XY = [LC[0] + u[0] * 3.6 * dx + v[0] * 2.6 * dy, LC[1] + u[1] * 3.6 * dx + v[1] * 2.6 * dy]
    bar(sv, [q[0], q[1], zLantern], [q[0], q[1], H(13) + 9], 0.2, 0.2)
  }
}

function titanium(P: Parts) {
  // the flower: petals round the atrium, leaning out, flaring, sail-like rims
  const zLantern = petal(P, [[-13.3, 39.6], [-22.0, 40.1], [-22.3, 35.1], [-21.2, 29.5], [-17.9, 27.8], [-13.3, 33.8]], H(13) + 6, { flare: 1.7, lean: [1, 4], twist: 0.45, rim: 4.5, waves: 1, phase: 1 })
  petal(P, [[-24.4, 20.9], [-19.2, 18.3], [-15.5, 19.1], [-12.7, 21.7], [-10.3, 25.2], [-10.1, 31.2], [-6.6, 33.2], [-4.7, 35.3], [-5.0, 36.3], [-6.6, 41.8], [-5.5, 46.4], [-13.7, 49.7], [-20.4, 50.8], [-26.3, 49.7], [-29.9, 45.1], [-31.8, 36.6], [-34.0, 34.7], [-34.6, 24.8]], H(11) + 3, { flare: 1.2, bulge: 0.05, lean: [0, 6], twist: -0.2, rim: 5.0, waves: 2, phase: 0.4 })
  petal(P, [[-19.2, 18.3], [-15.5, 19.1], [-12.7, 21.7], [-10.3, 25.2], [-7.5, 20.4], [-1.0, 15.0], [0.6, 12.2], [1.6, 9.0], [1.6, 5.1], [-5.3, 3.8], [-10.3, 5.8], [-14.4, 7.0], [-18.6, 13.3], [-21.4, 17.4]], H(10) + 2, { flare: 1.35, lean: [6, -4], twist: 0.3, rim: 6.5, waves: 1, phase: 2.2 })
  petal(P, [[-14.4, 7.0], [-19.4, 6.2], [-24.2, 5.3], [-27.3, 7.3], [-28.1, 12.7], [-25.7, 17.6], [-24.4, 20.9], [-21.4, 17.4], [-18.6, 13.3]], H(9) - 1, { flare: 1.5, lean: [-3, -6], twist: -0.35, rim: 6.0, waves: 1, phase: 0 })
  petal(P, [[-40.4, 33.5], [-34.6, 24.8], [-32.0, 18.3], [-31.2, 14.6], [-32.7, 12.4], [-40.7, 9.0], [-43.6, 9.2], [-46.4, 11.4], [-46.2, 16.8], [-44.9, 21.1]], H(9) - 1, { flare: 1.45, lean: [-6, 1], twist: 0.35, rim: 6.5, waves: 1, phase: 2 })
  petal(P, [[-4.7, 35.3], [3.0, 36.4], [8.4, 36.4], [13.0, 34.5], [17.5, 29.9], [18.6, 25.2], [18.8, 17.6], [13.6, 17.6], [4.5, 19.4], [-0.3, 21.7], [-5.3, 21.5], [-7.5, 20.4], [-10.3, 25.2], [-10.1, 31.2], [-6.6, 33.2]], H(8) - 1, { flare: 1.25, bulge: 0.05, lean: [5, 3], twist: -0.2, rim: 6.0, waves: 1, phase: 1.2, roofDrop: 4.0 }) // roof clear of the gallery's
  petal(P, [[-31.8, 36.6], [-29.9, 45.1], [-26.3, 49.7], [-28.1, 51.8], [-35.3, 50.2], [-41.7, 48.9], [-41.7, 44.1], [-40.0, 39.8], [-37.0, 36.1], [-40.4, 33.5], [-34.6, 24.8], [-34.0, 34.7]], H(6), { flare: 1.3, lean: [-3, 4], twist: 0.2, rim: 3.0, waves: 1, phase: 1 })
  // the north-west drum (way/118506007 over 118506003): the great curved wall over the river
  petal(P, [[-73.5, 39.4], [-74.1, 47.6], [-71.2, 52.6], [-64.4, 53.3], [-54.7, 52.2], [-48.5, 47.6], [-43.4, 41.2], [-40.4, 33.5], [-44.9, 21.1], [-47.7, 23.2], [-53.4, 23.2], [-59.7, 25.4], [-67.5, 23.5]], H(5), { flare: 1.06, bulge: 0.05, rim: 1.0, waves: 2 })
  petal(P, [[-44.9, 21.1], [-47.7, 23.2], [-53.4, 23.2], [-59.7, 25.4], [-65.1, 28.9], [-62.9, 40.5], [-57.7, 42.7], [-52.5, 43.8], [-47.5, 43.8], [-43.4, 41.2], [-40.4, 33.5]], H(7) + 2, { flare: 1.18, bulge: 0.05, lean: [-3, 3], twist: 0.15, rim: 3.5, waves: 1, phase: 2.5 })
  // the south-west mass (way/118500252, 118500255)
  const zSW = petal(P, [[-35.7, -2.9], [-31.8, -4.8], [-28.6, -7.2], [-26.1, -9.4], [-30.4, -42.6], [-36.1, -46.2], [-41.8, -49.1], [-48.2, -50.3], [-52.8, -50.1], [-53.0, -41.4], [-52.6, -34.3], [-47.2, -24.6], [-39.2, -8.1]], H(5), { flare: 1.08, bulge: 0.04, rim: 1.5, waves: 2, phase: 0.5 })
  petal(P, [[-38.6, -14.1], [-39.6, -18.2], [-45.1, -21.0], [-47.0, -30.1], [-41.2, -32.5], [-35.1, -29.0], [-32.0, -29.7], [-31.2, -25.1], [-33.6, -17.1]], H(6) + 3, { flare: 1.5, lean: [-3, -3], twist: 0.4, rim: 3, waves: 1, base: zSW.zr - 0.1 }) // on the mass's roof (it floated 1.3 m over it)
  // the east "boat" (way/118501965)
  petal(P, [[-1.0, 15.0], [6.7, 12.7], [16.8, 7.4], [20.2, 3.7], [21.8, -0.6], [22.2, -4.5], [21.8, -9.2], [21.1, -13.1], [15.6, -15.0], [8.4, -15.2], [3.8, -14.1], [-1.7, -13.0], [-6.7, -9.0], [-5.3, 3.8], [1.6, 5.1], [1.6, 9.0]], H(6), { flare: 1.12, bulge: 0.07, lean: [3, 0], twist: 0.1, rim: 3.0, waves: 2, phase: 0.8 })
  // the long gallery east under La Salve bridge, falling towards the bridge
  const gal: XY[] = [[8.2, 37.7], [19.6, 38.1], [33.3, 36.8], [45.8, 32.7], [68.2, 24.5], [81.7, 19.3], [99.2, 14.0], [112.8, 17.5], [124, 11], [128.5, -2], [128.7, -15.9], [117.2, -12.0], [99.2, -7.5], [72.6, -3.6], [63.1, -2.8], [53.5, 0.5], [47.4, 2.2], [38.9, 2.6], [31.9, 3.8], [21.0, 6.2], [16.8, 7.4], [8, 18]]
  boat(P, gal)
  // the canopy over the river walk (way/118506112) on its column
  canopy(P)
  return zLantern
}

/** The long gallery: a lofted titanium hull whose roof falls from 24 m to 17 m eastwards. */
function boat(P: Parts, foot: XY[]) {
  const { detail } = P
  const N = detail ? 48 : 22
  const base = resampleClosed(chaikin(ccw(foot), 2), N)
  // 24 m at the flower, falling to 17 m by x 85, then rising 0.12 m a metre past x 100 to 20.4 m
  // at its east end, where it comes up beside the bridge deck. (It rose 0.3 m a metre past x 82,
  // to 29 m at its end, so it rode up through the deck, which the map's terrain draws at 19-21 m
  // there, and read as a ramp lying on top of it. The terrain fill under the gallery reaches
  // 16.5 m by the bridge's south ramp and 18 m under the deck's edge at x 110, so these heights
  // keep the roof just above the fill and no higher than the deck.)
  const zTop = (x: number) => FLOOR + 21 - Math.max(0, Math.min(1, (x - 15) / 70)) * 7 + Math.max(0, x - 100) * 0.12
  // the eaves overhang 1-1.5 m, but not east of x 70, where they would reach out over the
  // bridge's ramps in the map's terrain
  const top = base.map(([x, y]) => [x, y + (y > 15 ? 1.5 : -1.0) * Math.max(0, Math.min(1, (70 - x) / 10)), zTop(x)] as V3)
  const mid = base.map(([x, y], i) => [x + (top[i][0] - x) * 0.5, y + (top[i][1] - y) * 0.8, top[i][2] * 0.55] as V3)
  const rings = [base.map(([x, y]) => [x, y, 0] as V3), mid, top]
  for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, A = rings[k][i], B = rings[k][j], C = rings[k + 1][j], D = rings[k + 1][i]
    const n = outN(base, i) // outward from the ring itself: the centroid of this bent hull lies outside it
    qf(P.ti, A, B, C, D, [n[0], n[1], 0])
  }
  // the roof: a crown 1 m in from the eaves and 0.8 m up (it was the eaves scaled to the centroid,
  // which on this bent hull pulled the roof off the walls and left the hull open along its inside)
  const roofPts = offsetIn(top.map((q) => [q[0], q[1]] as XY), 1.0), zr = (i: number) => top[i][2] + 0.8
  for (const [a, b, d] of earcut(roofPts)) tf(P.ti, [roofPts[a][0], roofPts[a][1], zr(a)], [roofPts[b][0], roofPts[b][1], zr(b)], [roofPts[d][0], roofPts[d][1], zr(d)], [0, 0, 1])
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    qf(P.ti, top[i], top[j], [roofPts[j][0], roofPts[j][1], zr(j)], [roofPts[i][0], roofPts[i][1], zr(i)], [0, 0, 1])
  }
}

/** The canopy: a warped titanium sail on one column over the river walk. */
function canopy(P: Parts) {
  const foot: XY[] = [[-13.8, 66.4], [-20.4, 50.8], [-13.7, 49.7], [-5.5, 46.4], [-6.6, 41.8], [-5.0, 36.3], [0.3, 44.6], [7.5, 52.6], [3.6, 57.8], [-1.0, 62.1], [-7.7, 65.6]]
  const N = P.detail ? 28 : 14
  const r = resampleClosed(chaikin(ccw(foot), 2), N), c = cen(r)
  const z = (q: XY) => FLOOR + 19 + (q[1] - c[1]) * 0.12 + (q[0] - c[0]) * 0.08
  const t = 0.9
  for (const [a, b, d] of earcut(r)) {
    tf(P.ti, [r[a][0], r[a][1], z(r[a]) + t], [r[b][0], r[b][1], z(r[b]) + t], [r[d][0], r[d][1], z(r[d]) + t], [0, 0, 1])
    tf(P.ti, [r[a][0], r[a][1], z(r[a])], [r[b][0], r[b][1], z(r[b])], [r[d][0], r[d][1], z(r[d])], [0, 0, -1])
  }
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    const n = outN(r, i)
    qf(P.ti, [r[i][0], r[i][1], z(r[i])], [r[j][0], r[j][1], z(r[j])], [r[j][0], r[j][1], z(r[j]) + t], [r[i][0], r[i][1], z(r[i]) + t], [n[0], n[1], 0])
  }
  // the single column (Jules Verne Times Two photo)
  const col: XY = [-6.5, 55.5]
  const n = P.detail ? 12 : 6
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    qf(P.li, [col[0] + 0.8 * Math.cos(a0), col[1] + 0.8 * Math.sin(a0), 0], [col[0] + 0.8 * Math.cos(a1), col[1] + 0.8 * Math.sin(a1), 0], [col[0] + 0.8 * Math.cos(a1), col[1] + 0.8 * Math.sin(a1), z(col)], [col[0] + 0.8 * Math.cos(a0), col[1] + 0.8 * Math.sin(a0), z(col)], [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), 0])
  }
}

// ---------------------------------------------------------------------------

/**
 * The Torre de La Salve beside the bridge (Ligero photo): a stone pier to the
 * bridge deck, on it a tall steel box truss that widens towards its top, and
 * a solid titanium slab leaning out along its river face.
 */
function tower(P: Parts) {
  const { li, ti, sv, detail } = P
  const c: XY = [143.2, 6.2], u: XY = [Math.cos(0.12), Math.sin(0.12)], v: XY = [-u[1], u[0]]
  const at = (a: number, b: number, z: number): V3 => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, z]
  const ZD = 19, ZT = 55
  // the stone pier, up to the bridge deck
  stone(P, [[-8, -7], [8, -7], [8, 9], [-8, 9]].map(([a, b]) => { const q = at(a, b, 0); return [q[0], q[1]] as XY }), ZD)
  // the truss: four legs from the pier top, splaying to a wider top
  const hw = (z: number) => 6 + ((z - ZD) / (ZT - ZD)) * 3
  const legs = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  const P3 = (sa: number, sb: number, z: number) => at(sa * hw(z), sb * 4.2, z)
  for (const [sa, sb] of legs) bar(sv, P3(sa, sb, ZD), P3(sa, sb, ZT), 0.8, 0.8)
  const levels = detail ? [ZD, ZD + 6, ZD + 12, ZD + 18, ZD + 24, ZD + 30, ZT] : [ZD + 12, ZD + 24, ZT]
  for (let k = 0; k < levels.length; k++) {
    const z = levels[k]
    for (let i = 0; i < 4; i++) {
      const [a0, b0] = legs[i], [a1, b1] = legs[(i + 1) % 4]
      bar(sv, P3(a0, b0, z), P3(a1, b1, z), 0.5, 0.5)
      if (detail && k > 0) {
        const zp = levels[k - 1]
        bar(sv, P3(a0, b0, zp), P3(a1, b1, z), 0.3, 0.3)
        bar(sv, P3(a1, b1, zp), P3(a0, b0, z), 0.3, 0.3)
      }
    }
  }
  // the slab, leaning out on the river side
  const s0 = at(6.5, 5.0, ZD - 2), s1 = at(-6.5, 5.0, ZD - 2), s2 = at(-9.5, 8.5, ZT + 1), s3 = at(9.5, 8.5, ZT + 1)
  const t: V3 = [v[0] * 0.8, v[1] * 0.8, 0]
  const add = (p: V3, q: V3): V3 => [p[0] + q[0], p[1] + q[1], p[2] + q[2]]
  qf(ti, s0, s1, s2, s3, [-v[0], -v[1], 0])
  qf(ti, add(s1, t), add(s0, t), add(s3, t), add(s2, t), [v[0], v[1], 0])
  for (const [a, b] of [[s0, s1], [s1, s2], [s2, s3], [s3, s0]] as [V3, V3][]) {
    const m: V3 = [(a[0] + b[0]) / 2 - (s0[0] + s2[0]) / 2, (a[1] + b[1]) / 2 - (s0[1] + s2[1]) / 2, (a[2] + b[2]) / 2 - (s0[2] + s2[2]) / 2]
    qf(ti, a, b, add(b, t), add(a, t), m)
  }
  void li
}

if (import.meta.main) {
  const extras = { name: 'Guggenheim Museum Bilbao', source: 'generators/bilbao-guggenheim.ts' }
  const nl = !!process.env.NOLIMIT
  await writeModel('bilbao-guggenheim.glb', 'Guggenheim Museum Bilbao', build(false), nl ? 1e9 : 6500, nl ? 1e9 : 255_000, extras)
  await writeModel('bilbao-guggenheim.detail.glb', 'Guggenheim Museum Bilbao', build(true), nl ? 1e9 : 40_000, nl ? 1e9 : 1536 * 1024, extras)
}
