/**
 * Hohensyburg (Burg Syburg): the ruin of a medieval hilltop castle above the Ruhr at Dortmund-Syburg.
 *
 * In this model: the palas (great hall and west room) with the latrine projection on its south side, the square roofless
 * tower to the east, the ring wall on the west and north with its north-west corner, and the war memorial inside the hall
 * (Friedrich Bagdons, 1930, artist and date from OSM's tags). The memorial's three stone tablets are fixed to the hall's walls; the fallen soldier
 * with the eagle lies on its own steps on the hall's floor. It stands inside the walls, so it is drawn with them.
 * Left out, each a separate structure: the Vincketurm (OSM way/26515687, 40 m west), the kiosk (way/57770229) and the
 * snack bar (way/1097004468) beside it, and the mini-golf hut (way/368426229) north of the ring wall. Paving, paths,
 * the path steps west and east of the ruin, fences, hedges and trees are the map's.
 *
 * OSM: way/26515686 (historic=ruins, tourism=attraction) is the castle's area; way/763233793 and way/763233791
 * (historic=ruins) are the palas and the tower; way/1109203761, 1109203764-767 (barrier=wall) their walls. None of them is
 * a building or a building:part, so the map draws no block here and `replaces` is empty.
 *
 * MEASURED: plan and crowns of the palas, the tower and the ring wall from Geobasis NRW laser points
 * (3dm_32_394_5697, tile dated 2026-06; about 39 points per square metre), read in true north from the anchor. The OSM
 * walls lie 0.3 to 0.6 m off the points; the points are used. Ground levels: hall floor 245.2 m, path west of the tower
 * 244, foot of its east side about 241, foot of the ring wall about 240.5 to 242. Orthophoto and surface model as a check.
 * FROM PHOTOS, scaled by the laser's crown heights: doors, windows, slits, niches, tablets, the stepped edges of the
 * breaks, the steps, the figure group.
 * ESTIMATED: wall thickness of the ring wall's north side; the crown of the tower's north wall and of the west ring wall
 * behind the trees (few laser points, one photo from the north-west); the return walls of the north-west corner.
 * UNSEEN in any licensed photo, drawn plain: the tower's south face, the outer side of the north ring wall and its
 * north-west corner. East of x = 17 the ring's line is only a slope in the laser data, so no wall is drawn there.
 * INVENTED: which single stones stand proud or are ochre or grey (they stand for the rubble's coursing); the last three
 * treads of both flights at the hall and the five at the tower's west door, where the real path is level with the sill:
 * they reach down to the map's smoothed ground.
 * NIGHT: no night photo or source shows lighting; nothing glows.
 *
 * Sources: DOM/DGM/DOP/LoD2 Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 * https://www.opengeodata.nrw.de/produkte/geobasis/ ; OpenStreetMap contributors, ODbL.
 * Photos (Wikimedia Commons):
 * - Burgruine Hohensyburg.jpg (User:Riessdo, CC BY 3.0, 2014-10-28) https://commons.wikimedia.org/wiki/File:Burgruine_Hohensyburg.jpg
 * - Hohensyburg (10).jpg (Immanuel Giel, CC0, 2021-10-23) https://commons.wikimedia.org/wiki/File:Hohensyburg_(10).jpg
 * - Hohensyburg (11).jpg (Immanuel Giel, CC0, 2021-10-23) https://commons.wikimedia.org/wiki/File:Hohensyburg_(11).jpg
 * - Hohensyburg (7).jpg (Immanuel Giel, CC0, 2021-10-23) https://commons.wikimedia.org/wiki/File:Hohensyburg_(7).jpg
 * - Hohensyburg Hörde Syburg Dortmund.jpg (Alexandra Fakiri, CC BY-SA 4.0, 2020-02-15) https://commons.wikimedia.org/wiki/File:Hohensyburg_H%C3%B6rde_Syburg_Dortmund.jpg
 * - Hohensyburg Ruine 1.jpg (Icy2008, CC BY-SA 4.0, 2018-07-26) https://commons.wikimedia.org/wiki/File:Hohensyburg_Ruine_1.jpg
 * - Hohensyburg soldier monument and Vincke tower.jpg (Arnoldius, CC BY-SA 3.0, Taken on 2) https://commons.wikimedia.org/wiki/File:Hohensyburg_soldier_monument_and_Vincke_tower.jpg
 * - Hohensyburg soldier monument.jpg (Arnoldius, CC BY-SA 3.0, 2007-10-20) https://commons.wikimedia.org/wiki/File:Hohensyburg_soldier_monument.jpg
 * - Hohensyburg Syburg.jpg (Arnold Paul, CC BY-SA 2.5, 2006-03-19) https://commons.wikimedia.org/wiki/File:Hohensyburg_Syburg.jpg
 * - IMG 8346-Syburg-Ruine.JPG (Mathias Bigge, CC BY-SA 3.0, 2007-09) https://commons.wikimedia.org/wiki/File:IMG_8346-Syburg-Ruine.JPG
 * - Ruine Hohensyburg (Dortmund) (4).jpg (DiAuras, CC BY-SA 4.0, 2022-11-20) https://commons.wikimedia.org/wiki/File:Ruine_Hohensyburg_(Dortmund)_(4).jpg
 * - Ruine Hohensyburg (Dortmund) (5).jpg (DiAuras, CC BY-SA 4.0, 2022-11-20) https://commons.wikimedia.org/wiki/File:Ruine_Hohensyburg_(Dortmund)_(5).jpg
 * - Ruine Hohensyburg (Dortmund) (6).jpg (DiAuras, CC BY-SA 4.0, 2022-11-20) https://commons.wikimedia.org/wiki/File:Ruine_Hohensyburg_(Dortmund)_(6).jpg
 * - Ruine Hohensyburg (Dortmund) (7).jpg (DiAuras, CC BY-SA 4.0, 2022-11-20) https://commons.wikimedia.org/wiki/File:Ruine_Hohensyburg_(Dortmund)_(7).jpg
 * - Syberg 2012-03-11-6086.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6086.jpg
 * - Syberg 2012-03-11-6107.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6107.jpg
 * - Syberg 2012-03-11-6115.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6115.jpg
 * - Syberg 2012-03-11-6116.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6116.jpg
 * - Syberg 2012-03-11-6122.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6122.jpg
 * - Syberg 2012-03-11-6133.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6133.jpg
 * - Syberg 2012-03-11-6192.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6192.jpg
 */
import { finish } from './palette'
import { Part, type V3 } from './mesh'
import { at, facing, plane, rect, rim, saveModel, type Face, type Spec, type XY } from './dortmund-reinoldikirche'

// ===== Frame: x east, y north from 7.48703, 51.42008; heights in metres above sea level, less BASE ====================
const BASE = 240.57
const H = (asl: number) => asl - BASE
const FLOOR = 245.2 // the hall's paving

/** A repeatable number from 0 to 1. */
const hash = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) }

type Hole = { p: XY[]; d?: number } // through the wall, or a niche of depth d in the outer (d > 0) or inner (d < 0) face
type Wall = { a: XY; b: XY; t: number; crown: XY[]; holes?: Hole[]; gr: XY } // gr: the ground outside and inside; no stones are set below it

/** The crown as it is built: long slopes break into steps, sheer edges into teeth (detail). */
function rough(c: XY[], D: boolean, seed: number): XY[] {
  const out: XY[] = [c[0]], h = D ? 0.34 : 0.8
  let k = seed * 57
  for (let i = 0; i + 1 < c.length; i++) {
    const [s0, z0] = c[i], [s1, z1] = c[i + 1], ds = s1 - s0, dz = z1 - z0
    if (Math.abs(ds) < 0.02 && D && Math.abs(dz) > 0.7) { // a torn edge
      const n = Math.round(Math.abs(dz) / 0.42), solid = dz < 0 ? -1 : 1
      for (let j = 1; j < n; j++) {
        const z = z0 + (dz * (j + 0.3 * (hash(k++) - 0.5))) / n, w = 0.05 + 0.1 * hash(k++), o = j % 2 ? w * solid : 0, q = out[out.length - 1][0]
        out.push([q, z], [s0 + o, z])
      }
      out.push([s0, out[out.length - 1][1]])
    } else if (Math.abs(dz) > h * 0.8 && ds > 0.02) { // stepped down or up, course by course
      const n = Math.max(1, Math.round(Math.abs(dz) / h)), cut = Array.from({ length: n + 1 }, (_: unknown, j: number) => (j && j < n ? j + 0.4 * (hash(k++) - 0.5) : j) / n)
      for (let j = 0; j < n; j++) dz > 0
        ? out.push([s0 + ds * cut[j] + 0.02, z0 + dz * cut[j + 1]], [s0 + ds * cut[j + 1], z0 + dz * cut[j + 1] + (j < n - 1 ? 0.04 : 0)])
        : out.push([s0 + ds * cut[j + 1], z0 + dz * cut[j] - 0.04], [s0 + ds * cut[j + 1] + 0.02, z0 + dz * cut[j + 1]])
    } else if (D && ds > 1) { // a level crown still wavers
      const n = Math.round(ds / 0.6)
      for (let j = 1; j < n; j++) out.push([s0 + (ds * j) / n, z0 + (dz * j) / n + 0.16 * (hash(k++) - 0.6)])
    }
    out.push([s1, z1])
  }
  return out.filter((p: XY, i: number) => !i || Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1]) > 0.012)
}
const inside = (p: XY[], s: number, z: number) => {
  let c = false
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && s < ((p[j][0] - p[i][0]) * (z - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c
  return c
}

export function build(D: boolean): Spec[] {
  const stone = new Part(), warm = new Part(), grey = new Part(), statue = new Part(), tablet = new Part()
  /** The outer face of a wall from a to b (its solid lies to the left), u from its middle, and its inner face. */
  const frame = (w: Wall) => {
    const dx = w.b[0] - w.a[0], dy = w.b[1] - w.a[1], L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L
    const f: Face = { x: (w.a[0] + w.b[0]) / 2, y: (w.a[1] + w.b[1]) / 2, nx, ny }
    return { L, f, g: { x: f.x - nx * w.t, y: f.y - ny * w.t, nx: -nx, ny: -ny } as Face }
  }
  let seed = 1
  function wall(w: Wall) {
    const { L, f, g } = frame(w), id = seed++
    const crown = rough(w.crown, D, id), U = (p: XY): XY => [p[0] - L / 2, H(p[1])], M = (p: XY[]): XY[] => [...p].reverse().map(([u, z]: XY): XY => [-u, z])
    const p: XY[] = [[-L / 2, 0], [L / 2, 0], ...[...crown].reverse().map(U)]
    const holes = (w.holes ?? []).map((h: Hole) => ({ p: h.p.map(U), d: h.d ?? 0 }))
    plane(stone, f, p, 0, holes.filter((h) => h.d >= 0).map((h) => h.p))
    plane(stone, g, M(p), 0, holes.filter((h) => h.d <= 0).map((h) => M(h.p)))
    for (const h of holes) {
      if (h.d === 0) rim(stone, f, h.p, -w.t, 0, true)
      else { const F = h.d > 0 ? f : g, q = h.d > 0 ? h.p : M(h.p), d = Math.abs(h.d); rim(warm, F, q, -d, 0, true); plane(grey, F, q, -d) }
    }
    // crown and ends: weathered grey on top, stone where the break is sheer
    for (let i = 1; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length], up = a[0] - b[0] > 0.5 * Math.abs(a[1] - b[1])
      const q = [at(f, a[0], a[1], 0), at(f, b[0], b[1], 0), at(f, b[0], b[1], -w.t), at(f, a[0], a[1], -w.t)]
      const m = up ? grey : stone
      m.quad(q[1], q[0], q[3], q[2])
    }
    m2(p, L, f, g, holes.map((h) => h.p), id, w)
  }
  /** Single stones standing 6 to 8 cm proud: ochre low down, grey higher up, as the wall weathers. */
  function m2(p: XY[], L: number, f: Face, g: Face, holes: XY[][], id: number, w: Wall) {
    const top = Math.max(...p.map((q: XY) => q[1])), row = D ? 0.46 : 1.35, col = D ? 1.35 : 3
    let k = id * 1000
    for (const [F, sg] of [[f, 1], [g, -1]] as [Face, number][]) { const set: number[][] = []; for (let z = H(w.gr[sg > 0 ? 0 : 1]); z < top; z += row) for (let u = -L / 2 + 0.2; u < L / 2; u += col) {
      const x = u + hash(k++) * col * 0.75, y = z + hash(k++) * row * 0.5, l = (D ? 0.35 : 0.8) + hash(k++) * (D ? 0.6 : 0.9), h = (D ? 0.14 : 0.26) + hash(k++) * (D ? 0.12 : 0.16)
      const tone = hash(k++), ok = ([[-0.1, -0.1], [l + 0.1, -0.1], [l + 0.1, h + 0.12], [-0.1, h + 0.12], [l / 2, h + 0.12]] as XY[]).every(([a, b]: XY) => inside(p, x + a, y + b))
      if (!ok || holes.some((q: XY[]) => { const s = q.map((c: XY) => c[0]), t = q.map((c: XY) => c[1]); return x + l > Math.min(...s) - 0.35 && x < Math.max(...s) + 0.35 && y + h > Math.min(...t) - 0.3 && y < Math.max(...t) + 0.6 })) continue
      const keep = keepOut(F, sg > 0 ? x : -x - l, l, y, h); if (keep) continue
      const high = Math.min(1, Math.max(0, (y - H(245)) / 6)), m = tone < 0.25 + 0.55 * high ? grey : warm
      const r = rect(sg > 0 ? x : -x - l, sg > 0 ? x + l : -x, y, y + h)
      if (set.some((q: number[]) => x < q[1] + 0.05 && x + l > q[0] - 0.05 && y < q[3] + 0.05 && y + h > q[2] - 0.05)) continue
      set.push([x, x + l, y, y + h]); plane(m, F, r, 0.07); rim(m, F, r, 0, 0.07)
    } }
  }
  /** No stones where a tablet hangs or another wall joins. */
  const tablets: { F: Face; u0: number; u1: number; z0: number; z1: number }[] = []
  const solids: Wall[] = []
  function keepOut(F: Face, u: number, l: number, z: number, h: number) {
    for (const t of tablets) if (Math.abs(t.F.x - F.x) + Math.abs(t.F.y - F.y) < 1e-6 && t.F.nx === F.nx && u + l > t.u0 - 0.2 && u < t.u1 + 0.2 && z + h > t.z0 - 0.3 && z < t.z1 + 0.3) return true
    for (const s of [0, l / 2, l]) {
      const q = at(F, u + s, 0, 0.05)
      for (const w of solids) { const { L, f } = frame(w), a = (q[0] - f.x) * -f.ny + (q[1] - f.y) * f.nx, d = (q[0] - f.x) * f.nx + (q[1] - f.y) * f.ny; if (Math.abs(a) < L / 2 - 0.03 && d < 0.02 && d > -w.t - 0.02) return true }
    }
    return false
  }

  const low = (s0: number, s1: number, z0: number, zs: number, zt: number): XY[] => { // an opening under a segmental arch
    const n = D ? 6 : 4, c = (s0 + s1) / 2, r = (s1 - s0) / 2, k = zt - zs
    return [[s0, z0], [s1, z0], ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = 1 - (2 * i) / n; return [c + r * t, zs + k * (1 - t * t)] })]
  }

  // ===== The palas ====================================================================================================
  const W1: Wall = { gr: [245.1, 245.4], a: [-10.1, -4.5], b: [-9.7, -11.1], t: 1.15, crown: [[0, 245.8], [1.55, 245.95], [1.6, 248.2], [1.95, 250.05], [2.95, 250.3], [3.3, 251.6], [3.6, 252.7], [3.9, 252.8], [4.2, 253.4], [4.5, 253.95], [6.61, 253.95]] }
  const S1: Wall = { gr: [244.6, 245.4], a: [-9.7, -11.1], b: [-2.75, -10.47], t: 1.0, crown: [[0, 253.95], [3.2, 253.85], [3.45, 253.4], [3.45, 250.6], [3.3, 250.4], [3.3, 248.4], [3.65, 248.2], [3.65, 246.2], [5.0, 246.2], [5.0, 248.2], [5.12, 251.6], [5.4, 252.4], [5.7, 253.6], [6.98, 253.9]] }
  const T1: Wall = { gr: [244.4, 246.4], a: [-3.17, -9.5], b: [-2.75, -12.65], t: 0.95, crown: [[0, 253.9], [1.6, 254], [2.4, 253.9], [3.18, 253.7]], holes: [{ p: [[2.0, 251.0], [2.2, 251.0], [2.2, 251.5], [2.0, 251.5]] }] }
  const T2: Wall = { gr: [244.3, 248.4], a: [-2.75, -12.65], b: [0.15, -12.35], t: 0.85, crown: [[0, 253.7], [0.6, 253.5], [1, 253.1], [2.75, 253.1], [2.75, 249.6], [2.92, 249.4], [2.92, 248.1]].slice(0) as XY[], holes: D ? [{ p: [[1.45, 251.3], [1.75, 251.3], [1.75, 251.6], [1.45, 251.6]], d: -0.3 }, { p: [[2.2, 251.3], [2.45, 251.3], [2.45, 251.6], [2.2, 251.6]], d: -0.3 }] : [] }
  const S2: Wall = { gr: [244.5, 245.4], a: [-2.25, -10.55], b: [10, -9.35], t: 1.2, crown: [[0, 248.2], [2.95, 248.35], [2.95, 246.2], [4.2, 246.25], [4.2, 248.25], [4.7, 248.55], [5.4, 248.75], [6.6, 248.7], [7.42, 248.3], [7.42, 246.25], [8.68, 246.3], [8.68, 248.3], [9.3, 249.1], [9.7, 249.8], [10.6, 249.85], [11.1, 250.3], [11.5, 250.7], [12.31, 250.7]] }
  const E1: Wall = { gr: [244.8, 245.4], a: [10, -9.35], b: [9.35, 0.3], t: 1.15, crown: [[0, 250.7], [1.2, 250.65], [1.7, 250.5], [2.1, 250.1], [2.5, 249.9], [2.9, 248.9], [3.6, 248.5], [5.8, 248.45], [6.2, 248.65], [6.7, 249.5], [7.0, 250.5], [7.35, 252], [7.7, 252.5], [8.2, 253], [9.67, 253.2]], holes: [{ p: low(4.05, 5.75, FLOOR, 247.4, 247.82) }] }
  const N1: Wall = { gr: [245, 245.4], a: [9.35, 0.3], b: [3.3, 0], t: 1.1, crown: [[0, 253.2], [1.0, 253.05], [1.15, 252.6], [1.4, 251.7], [1.7, 250.5], [2.0, 249.8], [2.3, 249.5], [2.5, 248.2], [3.2, 248.1], [3.4, 247.5], [3.6, 246.05], [6.06, 246.0]] }
  const N2: Wall = { gr: [245, 245.4], a: [1.2, -0.3], b: [-3.6, -0.75], t: 0.7, crown: [[0, 246.0], [4.82, 246.0]] }
  const N3: Wall = { gr: [245, 245.4], a: [-3.4, -1.0], b: [-10.3, -1.4], t: 0.95, crown: [[0, 246.1], [2.5, 245.9], [5.5, 245.6], [6.91, 245.4]] }
  const M1: Wall = { gr: [245.4, 245.4], a: [-3.84, -1.3], b: [-2.93, -9.75], t: 1.15, crown: [[0, 248.4], [0.55, 248.4], [0.62, 250.05], [1.8, 250.1], [1.85, 253.2], [2.5, 253.35], [3.0, 253], [3.35, 252.1], [3.6, 251.5], [3.88, 249.5], [4.15, 248.6], [4.9, 248.55], [5.1, 248.9], [5.4, 249.55], [8.5, 249.6]], holes: [{ p: low(7.1, 8.1, FLOOR, 247.1, 247.3) }, ...(D ? [2.1, 2.58].map((s: number): Hole => ({ p: [[s, 246.55], [s + 0.36, 246.55], [s + 0.36, 246.85], [s + 0.18, 247.1], [s, 246.85]], d: 0.35 })) : [])] }
  // ===== The square tower on the edge of the slope ====================================================================
  const Q1: Wall = { gr: [244.1, 244.4], a: [18.5, -5.6], b: [20.45, -13.2], t: 1.2, crown: [[0, 251.75], [0.6, 251.6], [1.3, 251.25], [1.7, 250.5], [2.3, 249.95], [2.95, 249.8], [3.4, 250.1], [3.8, 250.9], [4.2, 251.2], [7.85, 251.1]], holes: [{ p: low(2.3, 3.8, 243.95, 246.5, 246.65) }, { p: [[4.0, 247.85], [4.75, 247.85], [4.75, 249.2], [4.5, 249.45], [4.0, 249.3]] }, { p: [[5.45, 243.95], [6.15, 243.95], [6.15, 245.3], [5.45, 245.3]] }] }
  const Q2: Wall = { gr: [243.3, 244.4], a: [20.45, -13.2], b: [28.65, -11], t: 1.2, crown: [[0, 251.1], [1.6, 251.5], [3.2, 251.25], [3.7, 250.9], [5, 250.95], [5.8, 251.4], [8.49, 251.4]] }
  const Q3: Wall = { gr: [242.4, 244.4], a: [28.65, -11], b: [26.85, -3.7], t: 1.25, crown: [[0, 251.4], [1.0, 251.25], [2.0, 250.95], [3.2, 250.8], [5.6, 250.75], [6.4, 250.45], [7.52, 250.3]], holes: [{ p: [[3.5, 246.9], [4.25, 246.9], [4.25, 248.45], [3.5, 248.45]] }, { p: [[3.5, 242.85], [4.2, 242.85], [4.2, 244.25], [3.5, 244.25]] }] }
  const Q4: Wall = { gr: [244, 244.4], a: [26.85, -3.7], b: [18.5, -5.6], t: 1.3, crown: [[0, 250.3], [3.6, 250.35], [5.0, 250.55], [5.9, 250.9], [6.8, 251.35], [7.6, 251.65], [8.56, 251.75]], holes: [{ p: [[5.0, 244.9], [5.18, 244.9], [5.18, 245.75], [5.0, 245.75]] }] }
  // ===== The ring wall ================================================================================================
  const R = 22.22
  const R1: Wall = { gr: [244.3, 245.2], a: [-28.9, 4.5], b: [-22.9, -16.9], t: 0.9, crown: [[0, 246.1], [5, 246.1], [8.6, 246.2], [9.2, 246.6], [11, 246.65], [12.3, 246.35], [13.6, 246.4], [14.6, 246.9], [16, 247.1], [19, 247.1], [20.5, 246.85], [21.3, 246.5], [21.7, 245.9], [22.0, 244.7], [R, 243.4]], holes: [{ p: [[R - 2.3, 245.15], [R - 2.12, 245.15], [R - 2.12, 245.8], [R - 2.3, 245.8]] }, ...(D ? [{ p: [[13.4, 245.45], [13.9, 245.45], [13.9, 246.1], [13.4, 246.1]] as XY[], d: -0.35 }] : [])] }
  const R2: Wall = { gr: [244.1, 245.3], a: [-31.55, 4.3], b: [-28.6, 4.6], t: 0.9, crown: [[0, 246.05], [2.97, 246.1]] }
  const R3: Wall = { gr: [241.6, 245.3], a: [-32.75, 12.05], b: [-31.55, 4.3], t: 0.9, crown: [[0, 246.0], [7.84, 246.05]] }
  const R4: Wall = { gr: [242, 245.3], a: [-25, 13.1], b: [-32.75, 12.05], t: 0.95, crown: [[0, 245.85], [2, 246.05], [7.82, 246.0]] }
  const R5: Wall = { gr: [243.2, 245.3], a: [-24.7, 10.9], b: [-25, 13.1], t: 0.9, crown: [[0, 245.9], [2.22, 245.85]] }
  const R6: Wall = { gr: [243.2, 245], a: [17, 15.05], b: [-25.4, 10.83], t: 0.9, crown: [[0, 244.2], [2, 244.4], [5, 245.0], [8, 245.15], [14, 245.5], [18, 245.3], [23, 245.6], [28, 245.4], [36, 245.55], [42.61, 245.85]] }
  const all = [W1, S1, T1, T2, S2, E1, N1, N2, N3, M1, Q1, Q2, Q3, Q4, R1, R2, R3, R4, R5, R6]
  solids.push(...all)

  // ===== The war memorial's tablets on the hall's walls ===============================================================
  const hang = (w: Wall, s0: number, s1: number, z0: number, z1: number, cornice: boolean) => {
    const { L, g } = frame(w), F = g, u0 = L / 2 - s1, u1 = L / 2 - s0
    tablets.push({ F, u0, u1, z0: H(z0), z1: H(z1) })
    slab(tablet, F, u0, u1, H(z0), H(z1), 0.14)
    if (cornice) slab(tablet, F, u0 - 0.1, u1 + 0.1, H(z1), H(z1) + 0.16, 0.3)
    for (const c of cornice ? [0.15, 0.5, 0.85] : [0.25, 0.75]) if (D) slab(tablet, F, u0 + (u1 - u0) * c - 0.12, u0 + (u1 - u0) * c + 0.12, H(z0) - 0.3, H(z0) - 0.06, 0.24)
    if (D) for (const c of cornice ? [1 / 3, 2 / 3] : []) slab(tablet, F, u0 + (u1 - u0) * c - 0.03, u0 + (u1 - u0) * c + 0.03, H(z0) + 0.1, H(z1) - 0.35, 0.21)
  }
  function slab(m: Part, F: Face, u0: number, u1: number, z0: number, z1: number, d: number, d0 = 0) { const r = rect(u0, u1, z0, z1); plane(m, F, r, d); rim(m, F, r, d0, d) }
  hang(S2, 5.05, 6.55, 246.1, 248.3, false)
  hang(E1, 1.3, 3.4, 246.0, 248.15, true)
  hang(M1, 0.95, 2.0, 246.15, 247.95, false)

  for (const w of all) wall(w)
  // the closed foot of the tower on the palas' south side
  prismed(stone, grey, [[-2.35, -11.9], [0.35, -11.65], [0.2, -10.0], [-2.35, -10.2]], 0, H(248.15))

  // ===== Voussoirs over the three doors ===============================================================================
  const fan = (w: Wall, inner: boolean, s0: number, s1: number, zs: number, k: number, h: number) => {
    const { L, f, g } = frame(w), F = inner ? g : f, c = (s0 + s1) / 2 - L / 2, r = (s1 - s0) / 2 + 0.04, n = D ? Math.round((s1 - s0) / 0.19) : 5
    const P = (i: number, o: number): XY => { const t = (2 * i) / n - 1; return [(inner ? -c : c) + r * t + o * t * 0.35, H(zs + k * (1 - t * t)) + o] }
    for (let i = 0; i < n; i++) {
      const e = D ? 0.12 : 0, q: XY[] = [P(i + e, 0.02), P(i + 1 - e, 0.02), P(i + 1 - e, h - (D ? 0.09 * hash(i + s0 * 9) : 0)), P(i + e, h)]
      plane(i % 3 === 1 ? warm : grey, F, q, 0.09); rim(i % 3 === 1 ? warm : grey, F, q, 0, 0.09)
    }
  }
  for (const i of [false, true]) fan(E1, i, 4.05, 5.75, 247.4, 0.42, 0.45)
  fan(M1, true, 7.1, 8.1, 247.1, 0.2, 0.45); fan(Q1, false, 2.3, 3.8, 246.5, 0.15, 0.42)

  // ===== Steps into the hall ==========================================================================================
  {
    const { L, f } = frame(E1), u = 4.9 - L / 2
    for (let i = 0; i < 6; i++) stair(tablet, f, u - 0.95 - 0.12 * Math.min(i, 2), u + 0.95 + 0.12 * Math.min(i, 2), H(FLOOR) + 0.07 - 0.22 * i, i ? 0.06 + 0.36 * i : -1.0, 0.42 + 0.36 * i)
    const g: Face = { x: 2.25, y: -0.95, nx: -0.045, ny: 0.999 }
    for (let i = 0; i < 6; i++) stair(tablet, g, -0.92, 0.92, H(FLOOR) - 0.02 - 0.16 * i, i ? 0.36 * i : -0.02, 0.36 * (i + 1))
  }
  { // the tower's west door: its sill is level with the path, but the map's smoothed ground lies about a metre lower
    const { L, f } = frame(Q1), u = 3.05 - L / 2
    for (let i = 0; i < 5; i++) stair(tablet, f, u - 0.95, u + 0.95, H(243.95) - 0.06 - 0.22 * i, i ? 0.4 + 0.34 * (i - 1) : -1.0, 0.4 + 0.34 * i)
  }
  function stair(m: Part, F: Face, u0: number, u1: number, z: number, d0: number, d1: number) {
    const q = (d: number, zz: number) => [at(F, u0, zz, d), at(F, u1, zz, d)]
    const [a, b] = q(d1, 0), [c, d] = q(d1, z), [e, g] = q(d0, z), [k, l] = q(d0, 0)
    m.quad(a, b, d, c); m.quad(c, d, g, e); m.quad(b, l, g, d); m.quad(k, a, c, e); m.quad(l, k, e, g)
  }

  // ===== The fallen soldier and the eagle =============================================================================
  {
    const F: Face = { x: 3.1, y: -5.3, nx: 0, ny: -1 } // u east (his head), d south
    const B = (m: Part, u0: number, u1: number, d0: number, d1: number, z0: number, z1: number) => { const p: XY[] = [[F.x + u0, F.y - d1], [F.x + u1, F.y - d1], [F.x + u1, F.y - d0], [F.x + u0, F.y - d0]]; prismed(m, m, p, z0, z1) }
    const z = H(FLOOR)
    B(tablet, -1.95, 2.45, -1.95, 1.95, 0, z + 0.17)
    B(tablet, -1.75, 2.0, -1.6, 1.6, z + 0.12, z + 0.36)
    const loft = (m: Part, r: V3[][]) => { m.loft(r); m.cap(r[r.length - 1], true); m.cap(r[0], false) }
    const q = (u0: number, u1: number, w: number, zz: number): V3[] => [[F.x + u0, F.y - w, zz], [F.x + u1, F.y - w, zz], [F.x + u1, F.y + w, zz], [F.x + u0, F.y + w, zz]]
    loft(statue, [q(-1.4, 1.45, 0.72, z + 0.3), q(-1.32, 1.22, 0.5, z + 0.88)]) // the block he lies on
    /** A limb or trunk: an oval tube through [u, d, z, half width, half height] stations. */
    const tube = (st: number[][], n = D ? 10 : 6) => {
      const rings = st.map(([u, d, zz, w, h]: number[], i: number): V3[] => {
        const a = st[Math.max(0, i - 1)], b = st[Math.min(st.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), t = [(b[0] - a[0]) / l, -(b[1] - a[1]) / l, (b[2] - a[2]) / l]
        const sd = Math.hypot(t[0], t[1]) > 0.2 ? [-t[1], t[0], 0] : [0, 1, 0], sl = Math.hypot(sd[0], sd[1]), s = sd.map((v: number) => v / sl), v = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]]
        return Array.from({ length: n }, (_: unknown, k: number): V3 => { const p = (2 * Math.PI * k) / n, c = Math.cos(p) * w, e = Math.sin(p) * h; return [F.x + u + s[0] * c + v[0] * e, F.y - d + s[1] * c + v[1] * e, zz + s[2] * c + v[2] * e] })
      })
      statue.loft(rings); statue.cap(rings[0], false); statue.cap(rings[rings.length - 1], true)
    }
    const y = z + 0.95
    tube([[-1.3, 0, y, 0.24, 0.12], [-0.7, 0, y + 0.03, 0.33, 0.2], [0, 0, y + 0.05, 0.4, 0.26], [0.55, 0, y + 0.08, 0.46, 0.28], [0.8, 0, y + 0.05, 0.3, 0.2], [0.95, 0, y + 0.08, 0.13, 0.13]]) // coat and trunk
    tube([[0.9, 0, y + 0.12, 0.15, 0.16], [1.02, 0, y + 0.14, 0.26, 0.26], [1.2, 0, y + 0.14, 0.25, 0.25], [1.34, 0, y + 0.12, 0.13, 0.13]]) // helmet
    if (D) {
      tube([[0.55, 0.42, y + 0.06, 0.12, 0.13], [0.1, 0.5, y + 0.04, 0.11, 0.12], [-0.3, 0.34, y + 0.22, 0.09, 0.09]], 8); tube([[0.55, -0.42, y + 0.06, 0.12, 0.13], [0.1, -0.5, y, 0.11, 0.12], [-0.45, -0.4, y + 0.05, 0.09, 0.09]], 8)
      tube([[1.25, 0.3, y - 0.12, 0.16, 0.1], [1.32, 0, y - 0.3, 0.2, 0.12], [1.25, -0.3, y - 0.12, 0.16, 0.1]], 8) // cloth over the edge
    }
    // the eagle spreads its wings at his feet
    tube([[-0.98, 0.36, y - 0.3, 0.3, 0.34], [-0.96, 0.36, y + 0.1, 0.36, 0.3], [-0.94, 0.35, y + 0.32, 0.27, 0.26], [-0.92, 0.34, y + 0.48, 0.18, 0.18], [-0.91, 0.34, y + 0.62, 0.17, 0.18], [-0.91, 0.34, y + 0.76, 0.09, 0.1]])
    tube([[-0.96, 0.34, y + 0.63, 0.09, 0.1], [-0.7, 0.33, y + 0.58, 0.03, 0.04]], 6)
    tube([[-0.95, 0.5, y + 0.2, 0.1, 0.16], [-0.6, 0.62, y + 0.26, 0.1, 0.22], [-0.1, 0.62, y - 0.02, 0.09, 0.24], [0.35, 0.58, y - 0.25, 0.05, 0.12]], D ? 8 : 6)
    tube([[-1.05, 0.25, y + 0.15, 0.1, 0.2], [-1.24, -0.05, y + 0.16, 0.1, 0.24], [-1.32, -0.35, y - 0.05, 0.08, 0.22], [-1.36, -0.55, y - 0.28, 0.03, 0.06]], D ? 8 : 6)
  }
  return [[stone, finish('hohensyburg-sandstone', 0xbcae92)], [warm, finish('hohensyburg-ochre', 0xc6b18c)], [grey, finish('hohensyburg-weathered', 0xaea48e)], [tablet, finish('hohensyburg-tablet', 0xb4a792)], [statue, finish('hohensyburg-memorial', 0x8b8d80)]]
}
/** A closed upright prism with its own top; it stands on the ground. */
function prismed(side: Part, top: Part, p: XY[], z0: number, z1: number) {
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; side.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]) }
  facing(top, p.map(([x, y]: XY): V3 => [x, y, z1]), [p[0][0], p[0][1], z1 + 9])
}

if (import.meta.main) for (const D of [false, true]) saveModel(`dortmund-hohensyburg${D ? '.detail' : ''}`, 'dortmund-hohensyburg', build(D))
