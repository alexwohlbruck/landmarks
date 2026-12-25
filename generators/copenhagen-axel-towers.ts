/**
 * Axel Towers, Copenhagen — procedural, CC0-1.0, no textures. Writes the low
 * model and the detail model.
 * bun generators/copenhagen-axel-towers.ts
 *
 * Lundgaard & Tranberg, opened 2017, opposite Tivoli: five round towers of 7,
 * 10, 10, 13 and 16 storeys, joined by curved links at different heights, in
 * tombak (a red-brown copper alloy) with a ledge at every storey and upright
 * fins between staggered windows. Two of the towers end in an open storey
 * under a ring roof. Between them lies a garden one storey up, reached by
 * three stairs, with a small lift pavilion on the Vesterbrogade side.
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (round towers have no
 * axis). Anchor 12.565565, 55.675540, the outline's centroid.
 *
 * Evidence
 * - OSM relation/13536600 and its parts way/439372413–417 and
 *   1011047353–361: every curve of the plan, node for node (the towers are
 *   true circles to 1 cm, one to 16 cm), the storeys and the heights 61, 50,
 *   38, 38, 27, and 42, 34, 23, 15 and 8 for the links and the pavilion.
 *   Stairs way/1011047344–348 (29 steps each) and the footways between them.
 * - Published: highest tower 61 m, 16 storeys, five towers, opened 20 June
 *   2017 (da.wikipedia "Axel Towers", citing dr.dk).
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - News Oresund, "202110 Gorrissen Federspiel Advokatpartnerselskab Building Copenhagen 50A8646 (51617976356).jpg", CC BY 2.0 — from the hotel roof opposite, overcast: roofs, ring roofs, storeys, colour.
 *     https://commons.wikimedia.org/wiki/File:202110_Gorrissen_Federspiel_Advokatpartnerselskab_Building_Copenhagen_50A8646_(51617976356).jpg
 *   - News Oresund, "202110 Tivoli Gorrissen Federspiel Advokatpartnerselskab Building Copenhagen 50A8650 (51617141197).jpg", CC BY 2.0 — the same, turned south.
 *     https://commons.wikimedia.org/wiki/File:202110_Tivoli_Gorrissen_Federspiel_Advokatpartnerselskab_Building_Copenhagen_50A8650_(51617141197).jpg
 *   - News Oresund, "202110 Copenhagen København udsigt 50A8648 (51617141977).jpg", CC BY 2.0 — the round roof, its plant room and the terraces on the links, close.
 *     https://commons.wikimedia.org/wiki/File:202110_Copenhagen_K%C3%B8benhavn_udsigt_50A8648_(51617141977).jpg
 *   - Leif Jørgensen, "Axel Towers 01.jpg", CC BY-SA 4.0 — from Axeltorv in the west: storeys, links, stair, ground floor.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers_01.jpg
 *   - Maria  Eklind, "Axel Towers, Copenhagen.jpg", CC BY-SA 2.0 — from Vesterbrogade in the south: the south towers, the link behind them, the pavilion.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers,_Copenhagen.jpg
 *   - Susanne Nilsson, "Axel Towers (28075141434).jpg", CC BY-SA 2.0 — from the south-east: storeys, the open top storey, the pavilion.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers_(28075141434).jpg
 *   - Susanne Nilsson, "Axel Towers (35110526626).jpg", CC BY-SA 2.0 — the west link from the garden.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers_(35110526626).jpg
 *   - Susanne Nilsson, "Axel Towers (34340623323).jpg", CC BY-SA 2.0 — the garden court, columns and undersides.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers_(34340623323).jpg
 *   - Susanne Nilsson, "Axel Towers (34819398392).jpg", CC BY-SA 2.0 — the south-west stair.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers_(34819398392).jpg
 *   - Susanne Nilsson, "Axel Towers (34819760312).jpg", CC BY-SA 2.0 — the lift pavilion and its bridge.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers_(34819760312).jpg
 *   - Susanne Nilsson, "Axel Towers (34942021172).jpg", CC BY-SA 2.0 — the office door in the garden.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers_(34942021172).jpg
 *   - Susanne Nilsson, "Axel Towers (34942996016).jpg", CC BY-SA 2.0 — the way out north-east under the link.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers_(34942996016).jpg
 *   - Josuaekberg, "Gorrissen Federspiels kontor i København, Axel Towers.jpg", CC BY-SA 4.0 — the high link from the south.
 *     https://commons.wikimedia.org/wiki/File:Gorrissen_Federspiels_kontor_i_K%C3%B8benhavn,_Axel_Towers.jpg
 *   - Ray Swi-hymn from Sijhih-Taipei, Taiwan, "20190619 Copenhagen 6527 (48445684987).jpg", CC BY-SA 2.0 — the link over the car park entrance.
 *     https://commons.wikimedia.org/wiki/File:20190619_Copenhagen_6527_(48445684987).jpg
 *   - Orf3us, "Axel Towers.jpg", CC BY-SA 4.0 — the fronts in low sun.
 *     https://commons.wikimedia.org/wiki/File:Axel_Towers.jpg
 *
 * Measured: storeys. Cameras of three of these photos (News Oresund 8646,
 * Jørgensen 01, Eklind) were solved against the OSM circles, to about 4 px or
 * 0.3 m. The ledges then fall on one grid of 3.75 m for all towers, links and
 * stairs, with a 1.05 m rim over the last one; that gives back every OSM
 * height within 0.7 m. From the same cameras: where the links start (storey
 * 4 in the west and between the south towers, storey 6 over the garden), the
 * ring roofs' openings, cores and kerbs, and the plant rooms' height.
 *
 * Estimated: the underside of the north-east link (no photo shows it; OSM
 * marks its lowest level as a guess), the place of the two garden columns
 * (three show in the photos, no camera could be solved), the garden's edge
 * where it lies hidden, the length of the bridge to the pavilion.
 *
 * Simplified: the windows keep the real rhythm, one pane to every second bay
 * and shifted from storey to storey, but not each pane's own place and width;
 * the photos show the same fronts all round, so sides no photo shows straight
 * on (north-east) carry them too. In the garden the west link shows three
 * storeys where the photo shows one over a recess. Company names on the round
 * rim, shop signs, planting beds and lamps are left out; the garden's two
 * pines are trees in OSM, which the map draws. The garden is named `path-*`
 * so they can stand on it.
 *
 * Ground: flat, 0.3 to 0.4 m over the model's lowest point on every street
 * front (Mapterhorn). The street line, the lowest step and the door sills
 * stand at 0.38 (FT) and the walls run down to 0. The lidar terrain holds the
 * stairs too: the south-west one climbs in about 8.7 m and the north-west one
 * in about 6.2 m, both shorter than the OSM lines, which include landings. The
 * garden is flat at the first ledge, 0.5 to 0.7 m over that terrain.
 *
 * Night: the windows glow; nothing on the building is floodlit in the photos.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { type XY, face, prism, ship, turned, up } from './copenhagen-rosenborg'

/** OSM nodes, metres from the anchor. */
const N: XY[] = [
  [-25.13,-0.43], [-22.76,-1.11], [-20.54,-1.27], [-18.43,-1.02], [-16.53,-0.44], [-14.58,0.57], [-13.13,1.69], [-10.97,4.34], [-9.75,7.23], [-9.38,10.57], [-9.7,12.87], [-10.5,15.12],
  [-11.64,16.99], [-13.1,18.61], [-16.8,20.88], [-20.87,21.6], [-23.21,21.35], [-25.58,20.57], [-28.57,18.58], [-30.03,16.97], [-31.28,14.82], [-32.04,12.44], [-32.26,10.48], [-32.04,7.9],
  [-31.49,6.02], [-30.39,3.89], [-28.99,2.16], [-27.47,0.86], [24.61,-11.7], [26.59,-10.39], [29.14,-7.72], [30.51,-5.36], [31.38,-2.85], [31.73,-0.42], [31.57,2.51], [31.12,4.42],
  [29.69,7.53], [27.91,9.82], [26.04,11.45], [23.77,12.76], [21.17,13.65], [19.13,13.97], [17.05,13.98], [14.99,13.67], [12.69,12.93], [10.85,11.97], [8.57,10.21], [6.95,8.35],
  [5.61,6.09], [4.71,3.52], [4.35,0.92], [4.5,-1.8], [5.22,-4.51], [6.34,-6.81], [8.15,-9.17], [9.95,-10.74], [12.13,-12.04], [14.81,-12.99], [19.0,-13.34], [22.17,-12.74],
  [10.5,15.19], [12.48,16.68], [13.8,18.21], [14.81,19.96], [15.48,21.86], [15.79,24.26], [15.67,26.09], [14.99,28.56], [14.42,29.73], [13.01,31.68], [11.94,32.72], [9.88,34.06],
  [8.43,34.68], [5.93,35.19], [4.11,35.19], [0.33,34.15], [-1.88,32.47], [-3.09,31.54], [-3.91,30.09], [-5.25,27.73], [-5.48,25.45], [-5.7,23.35], [-4.4,19.22], [-3.58,17.97],
  [-1.59,15.95], [0.23,14.81], [2.23,14.05], [6.48,13.78], [5.1,-34.82], [7.72,-34.12], [9.26,-33.36], [11.73,-31.43], [12.68,-30.32], [14.16,-27.66], [14.6,-26.29], [14.92,-22.58],
  [14.34,-19.75], [13.36,-17.62], [12.52,-16.38], [10.83,-14.64], [9.54,-13.71], [7.58,-12.73], [5.82,-12.2], [3.68,-11.97], [1.81,-12.08], [-1.99,-13.34], [-4.29,-14.96], [-6.11,-17.1],
  [-7.38,-19.61], [-7.98,-22.35], [-7.91,-25.16], [-7.38,-27.27], [-6.36,-29.44], [-5.29,-30.92], [-3.35,-32.71], [-1.48,-33.82], [0.62,-34.59], [3.34,-34.94], [-22.91,-22.21], [-21.22,-22.03],
  [-19.4,-21.46], [-17.8,-20.58], [-16.42,-19.44], [-15.27,-18.01], [-14.41,-16.39], [-13.89,-14.63], [-13.72,-12.8], [-13.92,-10.98], [-14.46,-9.23], [-15.33,-7.62], [-16.51,-6.21], [-18.13,-4.94],
  [-19.6,-4.19], [-21.03,-3.75], [-23.24,-3.53], [-25.28,-3.79], [-26.85,-4.33], [-28.27,-5.1], [-29.88,-6.46], [-30.87,-7.71], [-31.82,-9.58], [-32.27,-11.2], [-32.41,-13.18], [-32.3,-14.37],
  [-31.59,-16.72], [-30.81,-18.11], [-29.5,-19.66], [-28.33,-20.59], [-26.45,-21.58], [-24.66,-22.07], [12.22,-15.04], [12.74,-13.96], [13.68,-13.09], [8.33,-10.54], [7.8,-11.17], [7.38,-11.67],
  [20.05,-13.51], [20.38,-14.32], [20.44,-15.32], [20.08,-16.4], [19.77,-17.59], [19.59,-18.62], [19.79,-20.01], [20.56,-21.4], [22.03,-22.49], [23.84,-22.83], [25.53,-22.37], [26.95,-21.14],
  [27.68,-19.3], [27.46,-17.35], [26.93,-16.39], [26.33,-15.73], [25.27,-15.05], [24.69,-13.98], [24.3,-12.86], [-6.18,21.2], [-7.26,19.86], [-9.0,19.06], [-10.68,18.87], [-8.57,14.5],
  [-6.94,15.81], [-5.3,16.25], [-3.99,16.11], [13.63,13.78], [12.76,14.44], [12.4,15.19], [12.26,15.78], [2.62,12.54], [2.55,11.65], [2.32,10.64], [1.75,9.83], [0.3,8.91],
  [3.68,9.03], [-9.23,1.96], [-5.59,1.77], [-2.8,1.36], [-0.9,0.47], [2.26,-1.08], [-1.31,9.28], [-3.81,9.86], [-7.17,11.31], [-3.72,0.71], [-2.86,0.22], [-1.55,-1.31],
  [-0.54,-3.07], [0.09,-5.01], [0.36,-7.05], [0.12,-9.17], [-0.56,-11.07], [-16.72,-4.97], [-16.78,-4.03], [-16.63,-2.93], [-16.28,-1.77], [-15.8,-0.81], [-24.49,-1.5], [-24.49,-2.36],
  [-24.64,-3.14], [-25.05,14.74], [-25.47,13.32], [-25.2,11.35], [-23.92,10.34], [-22.76,9.98], [-21.66,9.45], [-21.1,8.68], [-20.47,7.45], [-19.49,6.47], [-18.0,6.23], [-16.87,6.53],
  [-16.19,7.13], [-15.44,8.2], [-15.42,9.39], [-16.1,10.78], [-17.35,11.56], [-19.13,12.89], [-21.04,15.49], [-23.15,15.93], [16.35,7.02], [15.29,7.11], [14.22,6.78], [13.03,5.94],
  [12.61,4.63], [12.91,3.32], [13.56,2.25], [14.76,1.54], [15.94,1.54], [17.19,2.01], [18.5,2.85], [19.7,3.08], [21.0,3.03], [22.32,3.14], [23.26,3.79], [23.92,4.63],
  [23.98,5.87], [23.38,7.01], [22.73,7.78], [21.66,7.95], [20.5,7.75], [19.46,7.04], [18.27,6.89], [17.51,6.84],
]
/** The rings of the outline's building:parts, counter-clockwise, as indices into N. */
const RING: Record<string, number[]> = {
  A: [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27],
  B: [28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59],
  C: [60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87],
  D: [88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117],
  E: [118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149],
  BD: [101,100,99,98,150,151,152,57,56,55,54,153,154,155,102],
  PV: [58,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,28,59],
  AC: [84,83,82,81,175,176,177,178,13,12,11,10,179,180,181,182],
  CB: [43,183,184,185,186,61,60,87,86,187,188,189,190,191,192,46,45,44],
  ACB: [193,194,195,196,197,52,51,50,49,48,47,46,192,191,198,199,200,10,9,8,7,6],
  ABD: [54,53,52,197,196,195,194,201,202,203,204,205,206,207,208,105,104,103,102,155,154,153],
  AE: [130,209,210,211,212,213,5,4,3,2,1,0,214,215,216,135,134,133,132,131],
  PA: [217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235],
  PB: [236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259],
}

/** Depth of the foot below the pavement (see "Ground"). */
const FT = 0.38
/** Storey height; every ledge lies on this grid. */
const H = 3.75
const F = (n: number) => FT + H * n
/** Which storeys each part fills, first and last. */
const LEVELS: Record<string, [number, number]> = {
  A: [1, 16], B: [1, 13], C: [1, 10], D: [1, 10], E: [1, 7], PV: [1, 2],
  BD: [4, 9], AC: [2, 4], CB: [4, 6], ACB: [6, 11], ABD: [6, 9], AE: [4, 6],
}
const RIM = 1.05

type Edge = { a: number; b: number; k: number; part: string }

/** Ear clipping for a counter-clockwise ring. */
function ears(r: XY[]): [XY, XY, XY][] {
  const v = [...r], out: [XY, XY, XY][] = []
  const x = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (v.length > 3) {
    let best = -1
    for (let i = 0; i < v.length && best < 0; i++) {
      const a = v[(i + v.length - 1) % v.length], b = v[i], c = v[(i + 1) % v.length]
      if (x(a, b, c) <= 1e-9) continue
      if (v.every((p) => p === a || p === b || p === c || x(a, b, p) < 0 || x(b, c, p) < 0 || x(c, a, p) < 0)) best = i
    }
    if (best < 0) best = v.findIndex((b, i) => x(v[(i + v.length - 1) % v.length], b, v[(i + 1) % v.length]) > -1e-6)
    if (best < 0) break
    out.push([v[(best + v.length - 1) % v.length], v[best], v[(best + 1) % v.length]])
    v.splice(best, 1)
  }
  if (v.length === 3) out.push([v[0], v[1], v[2]])
  return out
}
/** Keep the part of a ring where a·x + b·y >= c. */
function clip(r: XY[], a: number, b: number, c: number): XY[] {
  const out: XY[] = [], d = r.map(([x, y]) => a * x + b * y - c)
  r.forEach((p, i) => {
    const j = (i + 1) % r.length, q = r[j]
    if (d[i] >= 0) out.push(p)
    if (d[i] >= 0 !== d[j] >= 0) { const t = d[i] / (d[i] - d[j]); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]) }
  })
  return out
}

function build(detail: boolean) {
  const skin = new Part(), edge = new Part(), win = new Part(), roof = new Part(), sedum = new Part(), deck = new Part()

  // The low model skips every other node of the round fronts, never a joint between parts.
  const uses = new Map<number, Set<string>>()
  for (const [p, r] of Object.entries(RING)) for (const n of r) (uses.get(n) ?? uses.set(n, new Set()).get(n)!).add(p)
  const ring: Record<string, number[]> = {}
  const gone = new Set<number>()
  if (!detail) {
    const key = (n: number) => [...uses.get(n)!].sort().join()
    for (const r of Object.values(RING)) r.forEach((n, i) => {
      const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], d = Math.hypot(N[a][0] - N[b][0], N[a][1] - N[b][1])
      if (key(a) === key(n) && key(b) === key(n) && !gone.has(a) && !gone.has(b) && d < 6.5) gone.add(n)
    })
  }
  for (const [p, r] of Object.entries(RING)) ring[p] = r.filter((n) => !gone.has(n))
  const poly = (p: string) => ring[p].map((n) => N[n])

  /** The outer edges of everything standing on storey n. */
  const outline = (n: number): Edge[] => {
    const m = new Map<string, Edge>()
    for (const [part, [lo, hi]] of Object.entries(LEVELS)) if (n >= lo && n <= hi) {
      const r = ring[part]
      r.forEach((a, k) => {
        const b = r[(k + 1) % r.length], back = `${b},${a}`
        if (m.has(back)) m.delete(back)
        else m.set(`${a},${b}`, { a, b, k, part })
      })
    }
    return [...m.values()]
  }
  const dir = (e: Edge): XY => { const a = N[e.a], b = N[e.b], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
  /** Smooth outward normals at the nodes of an outline. */
  const normals = (es: Edge[]) => {
    const m = new Map<number, XY>()
    for (const e of es) for (const n of [e.a, e.b]) { const d = dir(e), s = m.get(n) ?? [0, 0]; m.set(n, [s[0] + d[0], s[1] + d[1]]) }
    for (const [n, s] of m) { const l = Math.hypot(...s) || 1; m.set(n, [s[0] / l, s[1] / l]) }
    return m
  }
  const off = (n: number, nm: XY, d: number, z: number): V3 => [N[n][0] + nm[0] * d, N[n][1] + nm[1] * d, z]
  /** A smooth strip along an edge from (d0, z0) to (d1, z1). */
  const strip = (p: Part, e: Edge, nm: Map<number, XY>, d0: number, z0: number, d1: number, z1: number, flip = false) => {
    const na = nm.get(e.a)!, nb = nm.get(e.b)!, l = Math.hypot(z1 - z0, d1 - d0), h = (z1 - z0) / l * (flip ? -1 : 1), v = (d0 - d1) / l * (flip ? -1 : 1)
    const A: V3 = [na[0] * h, na[1] * h, v], B: V3 = [nb[0] * h, nb[1] * h, v]
    const a0 = off(e.a, na, d0, z0), b0 = off(e.b, nb, d0, z0), b1 = off(e.b, nb, d1, z1), a1 = off(e.a, na, d1, z1)
    p.tri(a0, b0, b1, undefined, undefined, undefined, [A, B, B]); p.tri(a0, b1, a1, undefined, undefined, undefined, [A, B, A])
  }
  const fill = (p: Part, r: XY[], z: number, upward = true) => { for (const t of ears(r)) face(p, t.map(([x, y]) => [x, y, z] as V3), [0, 0, upward ? 1 : -1]) }
  /** Flat upright panel on an edge between u0 and u1 (shares of its length), d proud of the chord. */
  const at = (e: Edge, u: number, d: number, z: number): V3 => { const a = N[e.a], b = N[e.b], n = dir(e); return [a[0] + (b[0] - a[0]) * u + n[0] * d, a[1] + (b[1] - a[1]) * u + n[1] * d, z] }
  const panel = (p: Part, e: Edge, u0: number, u1: number, z0: number, z1: number, d: number) => { const n = dir(e); face(p, [at(e, u0, d, z0), at(e, u1, d, z0), at(e, u1, d, z1), at(e, u0, d, z1)], [n[0], n[1], 0]) }
  /** An upright fin: a thin wedge standing out from the wall. */
  const fin = (p: Part, e: Edge, u: number, z0: number, z1: number, depth: number, w: number) => {
    const l = Math.hypot(N[e.b][0] - N[e.a][0], N[e.b][1] - N[e.a][1]), h = w / 2 / l
    const L0 = at(e, u - h, -0.05, z0), L1 = at(e, u - h, -0.05, z1), R0 = at(e, u + h, -0.05, z0), R1 = at(e, u + h, -0.05, z1), T0 = at(e, u, depth, z0), T1 = at(e, u, depth, z1)
    p.quad(L0, T0, T1, L1); p.quad(T0, R0, R1, T1)
  }
  const length = (e: Edge) => Math.hypot(N[e.b][0] - N[e.a][0], N[e.b][1] - N[e.a][1])

  // ---------------------------------------------------------------- fronts
  const TOP = 16, OPEN = new Set(['D', 'E'])
  const topOf = (n: number, e: Edge) => LEVELS[e.part][1] === n
  /** Doors photos show: the lobby on the square, the office door and the lift pavilion's in the garden. */
  const DOORS = new Set<string>()
  const lines = Array.from({ length: TOP + 2 }, (_, n) => (n >= 1 && n <= TOP ? outline(n) : [] as Edge[]))
  const ids = lines.map((es) => new Set(es.map((e) => `${e.a},${e.b}`)))
  const norm = lines.map(normals)
  for (const [p, n, x, y] of [['A', 1, -33, 13.5], ['B', 2, 4, -3], ['PV', 2, 19.5, -17]] as [string, number, number, number][]) {
    const m = (e: Edge) => Math.hypot((N[e.a][0] + N[e.b][0]) / 2 - x, (N[e.a][1] + N[e.b][1]) / 2 - y) - Math.min(length(e), 2) * 2
    const e = lines[n].filter((q) => q.part === p).sort((a, b) => m(a) - m(b))[0]
    DOORS.add(`${e.a},${e.b},${n - 1}`)
  }
  // Each edge shows over one or more runs of storeys. The detail model draws storey by storey,
  // the low one a single wall per run with ledges and windows two or three storeys apart.
  for (let n = 1; n <= TOP; n++) for (const e of lines[n]) {
    const id = `${e.a},${e.b}`
    if (!detail && ids[n - 1].has(id)) continue
    let hi = n
    if (!detail) while (ids[hi + 1].has(id)) hi++
    // The part that carries the top of the run decides whether it ends in an open crown.
    const last = lines[hi].find((q) => `${q.a},${q.b}` === id)!
    const crown = OPEN.has(last.part) && topOf(hi, last), l = length(e), nm = norm[hi]
    const cuts = detail ? [n - 1, n] : [n - 1, ...[1, 2, 4, 6, 7, 9, 11, 13].filter((c) => c > n - 1 && c < hi), hi]
    if (crown && detail) crownWall(e, nm, F(n - 1), F(n))
    else strip(skin, e, nm, 0, n === 1 ? 0 : F(n - 1), 0, F(hi))
    for (let i = 0; i < cuts.length - 1; i++) {
      const f0 = cuts[i], f1 = cuts[i + 1], here = crown && f1 === hi
      if (!here || !detail) fronts(e, f0, f1, F(f0), F(f1), (e.k + (detail ? f1 : i)) % 2 === 0, (e.k * 7 + f1 * 3) % 5 < 2, l, here)
      if (f1 < hi || ids[f1 + 1].has(id)) ledge(e, nm, F(f1))
    }
    if (!ids[hi + 1].has(id)) {
      const z1 = F(hi), flare = crown ? 0.42 : 0.2, t = z1 + RIM
      if (detail) {
        strip(edge, e, nm, 0, z1 - 0.12, 0.36, z1); strip(skin, e, nm, 0.36, z1, flare, z1 + 0.16)
        strip(skin, e, nm, flare, z1 + 0.16, flare, t)
        if (last.part !== 'PV') { strip(edge, e, nm, flare, t, -0.3, t); strip(skin, e, nm, -0.3, t, -0.3, z1 + 0.35) }
        else strip(edge, e, nm, flare, t, 0, t)
      } else { strip(edge, e, nm, 0, z1 - 0.25, 0.45, z1 + 0.05); strip(skin, e, nm, 0.45, z1 + 0.05, 0.25, t); strip(edge, e, nm, 0.25, t, 0, t) }
    }
    if (n > 1 && !ids[n - 1].has(id)) ledge(e, nm, F(n - 1))
  }
  function ledge(e: Edge, nm: Map<number, XY>, z: number) {
    const d = detail ? 0.36 : 0.45, h = detail ? 0.2 : 0.32
    strip(edge, e, nm, 0, z - h, d, z - h * 0.35); strip(edge, e, nm, d, z - h * 0.35, 0, z + h * 0.4)
  }
  function fronts(e: Edge, f0: number, f1: number, z0: number, z1: number, lit: boolean, wide: boolean, l: number, crown: boolean) {
    const g = f0 === 0, base = g ? F(0) : z0
    if (detail) {
      if (DOORS.has(`${e.a},${e.b},${f0}`)) { doorway(e, base, z1 - 0.3); return }
      const D = 0.32, W = 0.16
      fin(edge, e, 0, base - (g ? FT : 0), z1 - 0.15, D, W)
      if (g) {
        // Shopfronts between upright piers.
        if (l > 1.4 && e.k % 3 !== 1) { panel(win, e, 0.1, 0.9, base + 0.1, z1 - 0.35, 0.04); if (l > 1.9) fin(edge, e, 0.5, base, z1 - 0.35, 0.12, 0.1) }
        else if (l > 1.1) fin(edge, e, 0.5, 0, z1 - 0.15, D, W)
        return
      }
      if (l < 1.3) return
      if (lit) {
        const hw = Math.min(0.42, (wide ? 0.98 : (e.k + f1) % 3 ? 0.66 : 0.45) / l), c = wide ? 0.5 : 0.5 + (((e.k + f1) % 4) - 1.5) * 0.07
        panel(win, e, c - hw, c + hw, z0 + 0.62, z1 - 0.28, 0.04)
        if (wide) fin(edge, e, c + hw * 0.36, z0 + 0.62, z1 - 0.28, 0.1, 0.09)
        else fin(edge, e, c + hw + 0.12 > 0.94 ? c - hw - 0.12 : c + hw + 0.12, z0 + 0.1, z1 - 0.15, D, W)
      } else fin(edge, e, 0.5, z0 + 0.1, z1 - 0.15, D, W)
      return
    }
    if (l < 1.6) return
    if (g) { panel(win, e, 0.12, 0.88, base + 0.1, z1 - 0.4, 0.05); return }
    if (crown) { panel(win, e, 0.1, 0.9, z0 + 0.7, z1 - 0.2, 0.05); return }
    // Two windows to a long side, staggered from band to band.
    const c = lit ? 0.3 : 0.7, hw = Math.min(0.2, 0.9 / l)
    panel(win, e, c - hw, c + hw, z0 + 0.6, z1 - 0.35, 0.05)
  }
  /** Glazed double doors in a tombak frame, the full height of a storey. */
  function doorway(e: Edge, z0: number, z1: number) {
    const l = length(e), h = Math.min(0.46, 1.2 / l), t = z0 + 2.5
    panel(edge, e, 0.5 - h, 0.5 + h, z0, z1, 0.08)
    for (const [a, c] of [[-h * 0.86, -h * 0.05], [h * 0.05, h * 0.86]]) panel(win, e, 0.5 + a, 0.5 + c, z0 + 0.05, t, 0.12)
    panel(win, e, 0.5 - h * 0.86, 0.5 + h * 0.86, t + 0.12, z1 - 0.12, 0.12)
  }
  /** The open top storey of the two ringed towers: piers, a low glazed rail, and sky between. */
  function crownWall(e: Edge, nm: Map<number, XY>, z0: number, z1: number) {
    const T = -0.45, solid = e.k % 4 === 3
    if (solid) { strip(skin, e, nm, 0, z0, 0, z1); strip(skin, e, nm, T, z0, T, z1, true) }
    else {
      strip(skin, e, nm, 0, z0, 0, z0 + 0.5); strip(skin, e, nm, 0, z0 + 0.5, T, z0 + 0.5); strip(skin, e, nm, T, z0, T, z0 + 0.5, true)
      strip(skin, e, nm, 0, z1 - 0.3, 0, z1); strip(skin, e, nm, T, z1 - 0.3, T, z1, true); strip(skin, e, nm, T, z1 - 0.3, 0, z1 - 0.3)
    }
    // A pier on every node.
    const l = length(e), w = 0.22 / l, P = (u: number, d: number): XY => { const q = at(e, u, d, 0); return [q[0], q[1]] }
    prism(skin, [P(-w, T), P(-w, 0.02), P(w, 0.02), P(w, T)].reverse() as XY[], z0, z1, null)
    fin(edge, e, 0, z0, z1 - 0.1, 0.32, 0.16)
    if (solid) fin(edge, e, 0.5, z0, z1 - 0.1, 0.32, 0.16)
  }

  // ---------------------------------------------------------------- undersides and roofs
  for (const p of ['BD', 'AC', 'CB', 'ACB', 'ABD', 'AE']) {
    fill(skin, poly(p), F(LEVELS[p][0] - 1), false)
    fill(sedum, poly(p), F(LEVELS[p][1]) + (detail ? 0.4 : RIM))
  }
  for (const p of ['A', 'B', 'C', 'PV']) fill(p === 'C' || p === 'PV' ? sedum : roof, poly(p), F(LEVELS[p][1]) + (detail && p !== 'PV' ? 0.4 : RIM))
  // Plant rooms, on their mapped outlines.
  prism(edge, thin(RING.PA), F(16), FT + 63, null); fill(roof, thin(RING.PA), FT + 63)
  prism(edge, thin(RING.PB), F(13), FT + 52.6, null); fill(sedum, thin(RING.PB), FT + 52.6)
  function thin(r: number[]) { return r.filter((_, i) => detail || i % 2 === 0).map((n) => N[n]) }
  if (detail) { turned(sedum, 13.6, -5.6, [[F(13) + 0.3, 2.7], [F(13) + 0.85, 2.6]], 16); turned(roof, 13.6, -5.6, [[F(13) + 0.85, 2.6], [F(13) + 0.9, 0]], 16) }

  // The two ring roofs: a planted ring, a pale kerb, an open court and a round core.
  for (const [p, cx, cy, ro, cr, dx, dy] of [['D', 3.45, -23.47, 8.3, 3.3, -1.6, 1.2], ['E', -23.08, -12.88, 6.1, 3.2, 0, 0]] as [string, number, number, number, number, number, number][]) {
    const n = LEVELS[p][1], zt = F(n) + RIM, zf = F(n - 1), q = detail ? 30 : 12
    const circle = (x: number, y: number, r: number): XY[] => Array.from({ length: q }, (_, i) => [x + r * Math.cos((i * 2 * Math.PI) / q), y + r * Math.sin((i * 2 * Math.PI) / q)])
    const inner = circle(cx, cy, ro), rr = poly(p), za = detail ? F(n) + 0.55 : zt
    ringFill(sedum, rr, inner, cx, cy, za, true)
    const K = circle(cx, cy, ro + 0.45)
    for (let i = 0; i < q; i++) { // kerb and the court's fascia
      const j = (i + 1) % q, o: V3 = [K[i][0] - cx, K[i][1] - cy, 0], I: V3 = [-o[0], -o[1], 0]
      face(deck, [[...K[i], za], [...K[j], za], [...K[j], zt + 0.1], [...K[i], zt + 0.1]], o)
      face(deck, [[...K[i], zt + 0.1], [...K[j], zt + 0.1], [...inner[j], zt + 0.1], [...inner[i], zt + 0.1]], [0, 0, 1])
      face(skin, [[...inner[i], detail ? F(n) - 0.3 : zf], [...inner[j], detail ? F(n) - 0.3 : zf], [...inner[j], zt + 0.1], [...inner[i], zt + 0.1]], I)
    }
    if (detail) ringFill(skin, rr, inner, cx, cy, F(n) - 0.3, false)
    fill(sedum, detail ? rr : inner, zf + 0.05)
    turned(skin, cx + dx, cy + dy, [[zf, cr], [zt - 0.35, cr]], detail ? 20 : 12, true)
    turned(sedum, cx + dx, cy + dy, [[zt - 0.35, cr], [zt - 0.3, 0]], detail ? 20 : 12)
    if (detail) for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * Math.PI; turned(skin, cx + (ro + 0.35) * Math.cos(a), cy + (ro + 0.35) * Math.sin(a), [[zf, 0.16], [F(n) - 0.3, 0.16]], 6, true) }
  }
  /** The flat ring between an outline and a circle inside it. */
  function ringFill(p: Part, outer: XY[], inner: XY[], cx: number, cy: number, z: number, upward: boolean) {
    const ang = (q: XY) => { const a = Math.atan2(q[1] - cy, q[0] - cx); return a < 0 ? a + 2 * Math.PI : a }
    const O = [...outer].sort((a, b) => ang(a) - ang(b)), I = [...inner].sort((a, b) => ang(a) - ang(b)), out: V3 = [0, 0, upward ? 1 : -1]
    let i = 0, j = 0
    while (i < O.length || j < I.length) {
      const o = O[i % O.length], c = I[j % I.length], ao = i < O.length ? ang(O[(i + 1) % O.length]) + (i + 1 >= O.length ? 2 * Math.PI : 0) : Infinity, ac = j < I.length ? ang(I[(j + 1) % I.length]) + (j + 1 >= I.length ? 2 * Math.PI : 0) : Infinity
      if (ao <= ac) { const n = O[(i + 1) % O.length]; face(p, [[...o, z], [...n, z], [...c, z]], out); i++ }
      else { const n = I[(j + 1) % I.length]; face(p, [[...o, z], [...n, z], [...c, z]], out); j++ }
    }
  }

  // ---------------------------------------------------------------- the raised garden and its three stairs
  const G: XY[] = [
    [-7.6, -27.5], [-5, -16], [0, -13], [4, -12.5], [9, -14], [10.5, -15], [12, -14.9], [12.55, -13.8], [13.6, -12.85], [15, -12], [9, -3], [7.5, 5], [12, 12], [18, 13.3],
    [19.1, 15.3], [15.5, 21.3], [13.5, 21], [8.5, 15.2], [2.5, 14.5], [-1, 17], [-4, 17], [-7, 16.7], [-10.5, 13], [-12, 8], [-11.5, 4.5], [-16.6, 0.5],
    [-16.6, -7.5], [-15, -11], [-14.9, -15], [-16.3, -17.5], [-18.1, -23.8],
  ]
  const zg = F(1), steps = detail ? 14 : 6
  const dx = 0.333, dy = 0.943, s0 = -12.2 * dx - 23.9 * dy - 1.9, run = 8.7
  // South-west stair, 29 steps to the garden, drawn as fewer and higher ones.
  for (let i = 0; i <= steps; i++) {
    const a = s0 + (run * i) / steps - (i === 0 ? 0.6 : 0), b = s0 + (run * (i + 1)) / steps, z = FT + ((zg - FT) * (i + 0.5)) / (steps + 0.5), prev = i ? FT + ((zg - FT) * (i - 0.5)) / (steps + 0.5) : 0
    let r = clip(G, dx, dy, a)
    // On the first run the riser spans the stair; it is the cut the clip made.
    const cut = r.filter(([x, y]) => Math.abs(x * dx + y * dy - a) < 1e-6)
    if (cut.length === 2) face(deck, [[...cut[0], prev], [...cut[1], prev], [...cut[1], i === steps ? zg : z], [...cut[0], i === steps ? zg : z]], [-dx, -dy, 0])
    if (i < steps) r = clip(r, -dx, -dy, -b)
    fill(deck, r, i === steps ? zg : z)
  }
  // Walls of the garden where it shows between the towers.
  const wall = (a: XY, b: XY, part = deck, z = zg) => face(part, [[...a, 0], [...b, 0], [...b, z], [...a, z]], [b[1] - a[1], a[0] - b[0], 0])
  for (const i of [5, 6, 7, 8, 13, 14, 15, 19, 20, 21, 22]) wall(G[i], G[(i + 1) % G.length], i >= 19 && i < 23 ? skin : deck) // tombak at the car park entrance
  /** A straight stair going down from (x, y) along d, as solid steps to the ground. */
  const stair = (a: XY, b: XY, d: XY, len: number, n: number, lo: number) => {
    for (let i = 0; i < n; i++) {
      const p = (q: XY, k: number): XY => [q[0] + (d[0] * len * k) / n, q[1] + (d[1] * len * k) / n], z = zg - ((zg - lo) * (i + 1)) / (n + 1)
      prism(deck, [p(a, i), p(a, i + 1), p(b, i + 1), p(b, i)], 0, z)
    }
  }
  // North-west, under the link, to Axeltorv: a landing at the garden's height, then the stair.
  const NW: XY[] = [[-23.2, -5.8], [-16.6, -6], [-16.6, 1.5], [-23.2, 1.7]]
  prism(deck, NW, 0, zg)
  stair(NW[3], NW[0], [-1, 0.03], 6.2, detail ? 12 : 5, FT)
  stair([19.1, 15.3], [15.5, 21.3], [0.86, 0.51], 6.4, detail ? 12 : 5, FT) // north-east
  // The footbridge to the lift pavilion.
  const BR: XY[] = [[11.9, -15.1], [19.6, -19], [20.3, -17.2], [12.7, -13.3]]
  prism(deck, BR, zg - 0.4, zg - 0.01); deck.cap(up(BR, zg - 0.4), false)
  for (const [x, y] of [[-1.5, 6.2], [3.2, 5.4]] as XY[]) turned(deck, x, y, [[zg, 0.38], [F(5), 0.38]], detail ? 10 : 6, true)

  if (detail) {
    // Railings along the terraces on the links and the garden's open edge.
    const rail = (r: XY[], z: number, h = 1.1) => {
      for (let i = 0; i < r.length - 1; i++) {
        const a = r[i], b = r[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / l * 0.05, (a[0] - b[0]) / l * 0.05]
        const q: XY[] = [[a[0] - n[0], a[1] - n[1]], [a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]]]
        prism(edge, q, z + h - 0.1, z + h); edge.cap(up(q, z + h - 0.1), false)
        turned(edge, a[0], a[1], [[z, 0.05], [z + h - 0.05, 0.05]], 4)
      }
    }
    for (const [n, p] of [[4, 'AC'], [6, 'CB'], [6, 'AE'], [9, 'BD'], [9, 'ABD'], [11, 'ACB']] as [number, string][]) {
      const es = outline(n), nm = normals(es), free = new Set(outline(n + 1).map((e) => `${e.a},${e.b}`))
      let run: XY[] = [], last = -1
      const flush = () => { if (run.length > 1) rail(run, F(n) + 0.4); run = [] }
      for (const e of es.filter((e) => e.part === p && !free.has(`${e.a},${e.b}`)).sort((a, b) => a.k - b.k)) {
        const q = (i: number): XY => { const o = off(i, nm.get(i)!, -0.7, 0); return [o[0], o[1]] }
        if (e.a !== last) { flush(); run.push(q(e.a)) }
        run.push(q(e.b)); last = e.b
      }
      flush()
    }
    rail([BR[0], BR[1]], zg); rail([BR[2], BR[3], G[8], G[9]], zg)
    rail([G[19], G[20], G[21], G[22]], zg)
  }

  ship('Axel Towers', detail ? 'copenhagen-axel-towers.detail' : 'copenhagen-axel-towers', [
    { part: skin, material: finish('tombak', 0x744f41) },
    { part: edge, material: finish('tombak-light', 0x8f6d5c) },
    { part: win, material: { name: 'window', color: 0x587b88, roughness: 0.35 } },
    { part: roof, material: finish('roof-green', 0x93a59b) },
    { part: sedum, material: finish('roof-sedum', 0x8f6c55) },
    { part: deck, material: finish('path-garden', 0xc3bdb2) },
  ], { bearing: 0, osm: 'relation/13536600', height: 63 }, detail ? 40000 : 6500, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
