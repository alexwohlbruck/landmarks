/**
 * Kaiser-Wilhelm-Denkmal at Hohensyburg, Dortmund: the provincial monument to Wilhelm I above the Ruhr (Hubert Stier,
 * 1893-1902), in the plain form it was given in 1935: one stepped sandstone tower with a deep pointed arch, the
 * emperor on horseback before it, Bismarck on the east side and Moltke on the west (bronzes by Adolf and Karl Donndorf), on a walled terrace
 * with a curved back and a flight of steps at either end of its front. Photos and postcards of the first form, with
 * its spire and side towers, were not used.
 *
 * Left out: the paved square in front of the terrace and its long parapet walls over the valley with blind arches
 * (separate structures, not buildings in OSM), paths, trees, the pale cleaned patches on the front wall,
 * and the inscriptions cut into the front panel and the emperor's pedestal.
 *
 * OSM: way/25012741 (building=yes, the terrace with both stairs) and way/136126074 (building:part=yes, man_made=tower)
 * are what the map draws; both are replaced. Artists, dates and the statues' names are from OSM's tags. OSM's outline
 * lies up to about 0.7 m off the laser points; the points are used.
 *
 * Frame: x along the front, y to the back, turned 12.4 degrees to the west of north (bearing 347.6); the monument's axis is x = 0
 * here and 1.1 m west of the anchor.
 *
 * MEASURED, Geobasis NRW laser points (3dm_32_394_5697, tile dated 2026-06): terrace floor 245.0 m, parapets 246.0,
 * front foot 241.1, foot at the back 240.1 to 240.3; plan of the terrace, front projection and stairs (24 risers in OSM);
 * plan, batter and height of the diagonal corner piers (caps 264.5), core, cornices (267.1, 269.4), top 270.6 m; the depth of the
 * west niche; plans and heights of the front and west pedestals; height and length of horse and rider (top 256.5).
 * FROM PHOTOS, scaled by those: arches (apex 260.3 and 259.7), imposts and mouldings, crown and date, the panel, the poses.
 * ESTIMATED: the front arch deeper than the 1.8 m the laser reached, and the height of its ribs; the east niche, pedestal and Bismarck's place, mirrored
 * from the west (the laser flew past on the other side); the curve of the ring wall under trees in the north-west.
 * UNSEEN: the tower's north face, in no licensed photo; it is drawn plain.
 * INVENTED: which single blocks are paler or darker.
 * NIGHT: two night photos (below) show warm floodlight from the south on the tower and bronzes, and little on the front wall.
 *
 * Sources: DOM/DGM/DOP/LoD2 Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 * https://www.opengeodata.nrw.de/produkte/geobasis/ ; OpenStreetMap contributors, ODbL.
 * Photos (Wikimedia Commons):
 * - Blick auf das Kaiser-Wilhelm-Denkmal.JPG (Bärwinkel,Klaus, CC BY 3.0, 2018-01-30) https://commons.wikimedia.org/wiki/File:Blick_auf_das_Kaiser-Wilhelm-Denkmal.JPG
 * - Hohensyburg Kaiser-Wilhelm-Denkmal PS733.jpg (Rainer Halama, CC BY 2.5, 2008-09-14) https://commons.wikimedia.org/wiki/File:Hohensyburg_Kaiser-Wilhelm-Denkmal_PS733.jpg
 * - K-W-Denkmal-Hohensyburg.jpg (Pcpanik, CC BY-SA 3.0, 2011-09-04) https://commons.wikimedia.org/wiki/File:K-W-Denkmal-Hohensyburg.jpg
 * - Kaiser Wilhelm Denkmal Dortmund Hohensyburg.jpg (Marco Herrmann, CC BY-SA 4.0, 2020-08-19) https://commons.wikimedia.org/wiki/File:Kaiser_Wilhelm_Denkmal_Dortmund_Hohensyburg.jpg
 * - Kaiser-Wilhelm-Denkmal Dortmund-Hohensyburg.jpg (JoSch095, CC BY-SA 4.0, 2024-09-19) https://commons.wikimedia.org/wiki/File:Kaiser-Wilhelm-Denkmal_Dortmund-Hohensyburg.jpg
 * - Kaiser-Wilhelm-Denkmal Dortmund-Syburg 2014.jpg (Riessdo, CC BY 2.0, Taken on 2) https://commons.wikimedia.org/wiki/File:Kaiser-Wilhelm-Denkmal_Dortmund-Syburg_2014.jpg
 * - Kaiser-Wilhelm-Denkmal Hohensyburg (Dortmund) (1).jpg (DiAuras, CC BY-SA 4.0, 2022-11-20) https://commons.wikimedia.org/wiki/File:Kaiser-Wilhelm-Denkmal_Hohensyburg_(Dortmund)_(1).jpg
 * - Kaiser-Wilhelm-Denkmal Hohensyburg (Dortmund) (7).jpg (DiAuras, CC BY-SA 4.0, 2022-11-20) https://commons.wikimedia.org/wiki/File:Kaiser-Wilhelm-Denkmal_Hohensyburg_(Dortmund)_(7).jpg
 * - Kaiser-Wilhelm-Denkmal Hohensyburg (Dortmund) (8).jpg (DiAuras, CC BY-SA 4.0, 2022-11-20) https://commons.wikimedia.org/wiki/File:Kaiser-Wilhelm-Denkmal_Hohensyburg_(Dortmund)_(8).jpg
 * - Kaiser-Wilhelm-Denkmal Syburg.JPG (Hobbyboersch, CC BY-SA 3.0 de, 2013-12-29) https://commons.wikimedia.org/wiki/File:Kaiser-Wilhelm-Denkmal_Syburg.JPG
 * - Reiterstandbild Kaiser-Wilhelm-Denkmal Dortmund-Hohensyburg.jpg (JoSch095, CC BY-SA 4.0, 2024-09-19) https://commons.wikimedia.org/wiki/File:Reiterstandbild_Kaiser-Wilhelm-Denkmal_Dortmund-Hohensyburg.jpg
 * - Syberg 2012-03-11-6058.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6058.jpg
 * - Syberg 2012-03-11-6060.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6060.jpg
 * - Syberg 2012-03-11-6069.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6069.jpg
 * - Syberg 2012-03-11-6198.jpg (Slick, CC0, 2012-03-11) https://commons.wikimedia.org/wiki/File:Syberg_2012-03-11-6198.jpg
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { bar as tubeBar } from './dortmund-opernhaus'
import { arch, at, bar, facing, lid, plane, poly, rect, relief, rim, saveModel, strip, type Face, type Spec, type XY } from './dortmund-reinoldikirche'

const BASE = 239.95 // metres a.s.l. at y = 0
const H = (asl: number) => asl - BASE
const FLOOR = 245 // terrace paving
const CX = 4.45, CY = 3.25, YC = 7.2 // half width and half depth of the tower's core, and its centre behind the anchor

let seed = 0
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) }

// strokes on a 1 m high letter: polylines in (x, z), and the advance
const GLYPH: Record<string, [number, XY[][]]> = {
  1: [0.3, [[[0, 0.72], [0.24, 1], [0.24, 0]]]],
  8: [0.6, [[[0.3, 0.54], [0.08, 0.68], [0.08, 0.88], [0.3, 1], [0.52, 0.88], [0.52, 0.68], [0.3, 0.54], [0.02, 0.36], [0.02, 0.14], [0.3, 0], [0.58, 0.14], [0.58, 0.36], [0.3, 0.54]]]],
  7: [0.55, [[[0, 1], [0.55, 1], [0.2, 0]]]],
  J: [0.42, [[[0.1, 1], [0.42, 1], [0.42, 0.18], [0.28, 0], [0, 0.04]]]],
  A: [0.6, [[[0, 0], [0.3, 1], [0.6, 0]], [[0.1, 0.32], [0.5, 0.32]]]],
  N: [0.55, [[[0, 0], [0, 1], [0.55, 0], [0.55, 1]]]],
  U: [0.55, [[[0, 1], [0, 0.18], [0.15, 0], [0.4, 0], [0.55, 0.18], [0.55, 1]]]],
  R: [0.52, [[[0, 0], [0, 1], [0.38, 1], [0.52, 0.86], [0.52, 0.66], [0.38, 0.5], [0, 0.5]], [[0.28, 0.5], [0.54, 0]]]],
  '.': [0.12, [[[0.06, 0.4], [0.06, 0.56]]]],
}

export function build(D: boolean): Spec[] {
  seed = 0
  const stone = new Part(), trim = new Part(), wall = new Part(), pave = new Part(), bronze = new Part(), lead = new Part()

  // ------------------------------------------------------------------ helpers
  /** Single ashlar blocks of another shade, standing 7 cm proud of a face. */
  const blocks = (mats: Part[], f: Face, u0: number, u1: number, z0: number, z1: number, row: number, col: number, taken: (u0: number, u1: number, z0: number, z1: number) => boolean = () => false) => {
    let r = 0
    for (let z = z0; z + 0.4 < z1; z += row, r++) for (let u = u0 + (r % 2) * col * 0.5; u < u1; u += col) {
      const k = ++seed
      if (hash(k) < 0.45) continue
      const a = u + hash(k + 900) * col * 0.4, b = Math.min(u1 - 0.08, a + 0.7 + hash(k + 1800) * 0.6), h = 0.36
      if (b - a < 0.45 || a < u0 + 0.05 || taken(a - 0.1, b + 0.1, z - 0.08, z + h + 0.08)) continue
      const m = mats[Math.floor(hash(k + 2700) * mats.length)], p = rect(a, b, z, z + h)
      plane(m, f, p, 0.07); rim(m, f, p, 0, 0.07)
    }
  }
  /** A closed block: a level bottom and top over plan rings at rising heights. */
  const stack = (m: Part, levels: [number, XY[]][], top = true, bottom = false) => {
    const r = levels.map(([z, p]: [number, XY[]]) => p.map(([x, y]: XY): V3 => [x, y, H(z)]))
    m.loft(r)
    if (top) m.cap(r[r.length - 1], true)
    if (bottom) m.cap(r[0], false)
  }
  const box = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

  // ------------------------------------------------------------------ terrace, stairs and parapets
  const PT = 246, zb = 0
  // The ring wall's outer line, from the foot of the east stair round the back to the foot of the west stair.
  const half: XY[] = [[23, -10], [23, -9.3], [23, -2], [23, 0], [22.7, 2.6], [22, 4.6], [20.8, 6.7], [19.4, 8.5], [17.8, 9.9], [15.8, 11.2], [13.7, 12.1], [11.1, 12.5], [8.4, 12.5], [6.6, 14]]
  const outer: XY[] = [...half, ...[...half].reverse().map(([x, y]: XY): XY => [-x, y])]
  const inner = outer.map((p: XY, i: number): XY => {
    const a = outer[Math.max(0, i - 1)], b = outer[Math.min(outer.length - 1, i + 1)]
    const n1 = [p[1] - a[1], a[0] - p[0]], n2 = [b[1] - p[1], p[0] - b[0]], l1 = Math.hypot(...n1) || 1, l2 = Math.hypot(...n2) || 1
    let nx = n1[0] / l1 + n2[0] / l2, ny = n1[1] / l1 + n2[1] / l2
    const l = Math.hypot(nx, ny); nx /= l; ny /= l
    const k = 0.8 / Math.max(0.5, nx * (l1 > 1e-6 && i ? n1[0] / l1 : n2[0] / l2) + ny * (l1 > 1e-6 && i ? n1[1] / l1 : n2[1] / l2))
    return [p[0] - nx * k, p[1] - ny * k]
  })
  const top = (p: XY) => H(p[1] <= -9.3 ? 242.3 : p[1] < -2 ? 242.3 + ((p[1] + 9.3) / 7.3) * (PT - 242.3) : PT)
  const COP = 0.28 // coping height
  for (let i = 0; i + 1 < outer.length; i++) {
    const a = outer[i], b = outer[i + 1], c = inner[i], d = inner[i + 1], ta = top(a), tb = top(b)
    const low = a[1] < -2.1 || b[1] < -2.1 ? 0 : H(FLOOR - 0.1)
    wall.quad([a[0], a[1], zb], [b[0], b[1], zb], [b[0], b[1], tb - COP], [a[0], a[1], ta - COP])
    wall.quad([d[0], d[1], low], [c[0], c[1], low], [c[0], c[1], ta - COP], [d[0], d[1], tb - COP])
    // the coping stands 8 cm proud of both faces
    const e = 0.08, g = (p: XY, q: XY, s: number): XY => { const l = Math.hypot(p[0] - q[0], p[1] - q[1]); return [p[0] + ((p[0] - q[0]) / l) * s, p[1] + ((p[1] - q[1]) / l) * s] }
    const A = g(a, c, e), B = g(b, d, e), C = g(c, a, e), E = g(d, b, e), at3 = (p: XY, z: number): V3 => [p[0], p[1], z]
    pave.quad(at3(A, ta), at3(B, tb), at3(E, tb), at3(C, ta))
    pave.quad(at3(A, ta - COP), at3(B, tb - COP), at3(B, tb), at3(A, ta))
    pave.quad(at3(E, tb - COP), at3(C, ta - COP), at3(C, ta), at3(E, tb))
    pave.quad(at3(B, tb - COP), at3(A, ta - COP), at3(a, ta - COP), at3(b, tb - COP)); pave.quad(at3(C, ta - COP), at3(E, tb - COP), at3(d, tb - COP), at3(c, ta - COP))
    if (i === 0) { wall.quad([c[0], c[1], zb], [a[0], a[1], zb], at3(a, ta - COP), at3(c, ta - COP)); facing(pave, [at3(C, ta - COP), at3(A, ta - COP), at3(A, ta), at3(C, ta)], [a[0], a[1] - 9, ta]) }
    if (i === outer.length - 2) { wall.quad([b[0], b[1], zb], [d[0], d[1], zb], at3(d, tb - COP), at3(b, tb - COP)); facing(pave, [at3(B, tb - COP), at3(E, tb - COP), at3(E, tb), at3(B, tb)], [b[0], b[1] - 9, tb]) }
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), f: Face = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, nx: (b[1] - a[1]) / L, ny: -(b[0] - a[0]) / L }
    if (L > 1.6) blocks([stone, pave], f, -L / 2, L / 2, H(241.9), H(245.5), D ? 0.75 : 1.7, D ? 1.7 : 3.4, (u0: number, u1: number, z0: number, z1: number) => z1 > Math.min(ta, tb) + (Math.abs(ta - tb) > 0.1 ? (Math.min(...[u0, u1].map((u: number) => (ta < tb ? u + L / 2 : L / 2 - u))) / L) * Math.abs(ta - tb) : 0) - COP - 0.1)
  }
  // front wall with its shallow projection, turned back along the inner side of both stairs
  const FO: XY[] = [[-18.5, -1.7], [-18.5, -9.85], [-3.6, -9.85], [-3.6, -10.75], [3.6, -10.75], [3.6, -9.85], [18.5, -9.85], [18.5, -1.7]]
  const FI: XY[] = [[-17.7, -1.7], [-17.7, -8.95], [-2.8, -8.95], [-2.8, -9.85], [2.8, -9.85], [2.8, -8.95], [17.7, -8.95], [17.7, -1.7]]
  const ringOf = (e: number): XY[] => { // the whole strip as one plan ring, grown by e
    const o = FO.map(([x, y]: XY, i: number): XY => [x + Math.sign(x) * e, i === 0 || i === 7 ? y + e : y - e]), n = FI.map(([x, y]: XY, i: number): XY => [x - Math.sign(x) * e, i === 0 || i === 7 ? y + e : y + e])
    return [...o, ...n.reverse()]
  }
  const strip0 = ringOf(0), strip1 = ringOf(0.08), zt = H(PT)
  strip0.forEach((a: XY, i: number) => { const b = strip0[(i + 1) % strip0.length], z0 = i >= 8 && i < 15 ? H(FLOOR - 0.1) : zb; wall.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], zt - COP], [a[0], a[1], zt - COP]) })
  strip1.forEach((a: XY, i: number) => {
    const j = (i + 1) % strip1.length, b = strip1[j], c = strip0[i], d = strip0[j]
    pave.quad([a[0], a[1], zt - COP], [b[0], b[1], zt - COP], [b[0], b[1], zt], [a[0], a[1], zt])
    pave.quad([d[0], d[1], zt - COP], [b[0], b[1], zt - COP], [a[0], a[1], zt - COP], [c[0], c[1], zt - COP])
  })
  lid(pave, strip1, zt)
  const S = (x: number, y: number): Face => ({ x, y, nx: 0, ny: -1 })
  for (const x of [-11.05, 11.05]) blocks([stone, pave], S(x, -9.85), -7.45, 7.45, H(241.7), H(245.6), D ? 0.75 : 1.7, D ? 1.7 : 3.4)
  // the inscription panel of the projection
  { const f = S(0, -10.75), p = rect(-1.95, 1.95, H(242.5), H(245.1)); plane(trim, f, p, 0.08); rim(trim, f, p, 0, 0.08)
    if (D) strip(trim, f, rect(-1.75, 1.75, H(242.7), H(244.9)), 0.14, 0.08, 0.18, true) }
  // paving
  const arc = inner.slice(3, inner.length - 3)
  lid(pave, [[-17.7, -8.95], [-2.8, -8.95], [-2.8, -9.85], [2.8, -9.85], [2.8, -8.95], [17.7, -8.95], [17.7, -1.7], [18.5, -1.7], [18.5, -2.5], [22.2, -2.5], ...arc, [-22.2, -2.5], [-18.5, -2.5], [-18.5, -1.7], [-17.7, -1.7]], H(FLOOR))
  // the two stairs, 24 risers each (the low model has every third)
  const n = D ? 24 : 8, y0 = -2.5, run = 7.3 / n, rise = 4 / n
  for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
    const x0 = s > 0 ? 18.5 : -22.2, x1 = x0 + 3.7, y = y0 - run * i, z = H(FLOOR) - rise * i, zn = i === n - 1 ? 0 : z - rise
    if (i) trim.quad([x0, y - run, z], [x1, y - run, z], [x1, y, z], [x0, y, z]); else trim.quad([x0, y - run, z], [x1, y - run, z], [x1, y, z], [x0, y, z])
    wall.quad([x0, y - run, zn], [x1, y - run, zn], [x1, y - run, z], [x0, y - run, z])
  }

  if (D) for (const s of [-1, 1]) { // the handrail on the inner wall of each stair
    const x = s * 18.62, z = (y: number) => H(FLOOR) + 0.95 + ((y + 2.5) * 4) / 7.3
    tubeBar(lead, [x, -2.4, z(-2.4)], [x, -9.7, z(-9.7)], 0.07)
    for (const y of [-3, -6, -9]) tubeBar(lead, [s * 18.48, y, z(y) - 0.06], [x, y, z(y) - 0.06], 0.05)
  }

  // ------------------------------------------------------------------ the tower
  const core = (o: number): XY[] => box(-CX - o, CX + o, YC - CY - o, YC + CY + o)
  stack(stone, [[FLOOR, core(0.65)], [245.85, core(0.65)], [246.1, core(0.45)], [247.9, core(0.45)]], false)
  stack(trim, [[247.9, core(0.45)], [248.0, core(0.58)], [248.2, core(0.58)], [248.55, core(-0.02)]], false)
  const z0 = H(248.4), z1 = H(266.6)
  const front: Face = { x: 0, y: YC - CY, nx: 0, ny: -1 }, back: Face = { x: 0, y: YC + CY, nx: 0, ny: 1 }
  const sides: Face[] = [{ x: CX, y: YC, nx: 1, ny: 0 }, { x: -CX, y: YC, nx: -1, ny: 0 }]
  const N = D ? 7 : 4
  relief(stone, front, rect(-CX, CX, z0, z1), 0, [{ p: arch(0, 2.8, H(248.75), H(257), H(260.75), N), d: -0.4, side: trim, in: [{ p: arch(0, 2.35, H(248.75) + 0.001, H(257), H(260.3), N), d: -4.6, side: stone }] }])
  plane(stone, back, rect(-CX, CX, z0, z1), 0)
  for (const f of sides) relief(stone, f, rect(-CY, CY, z0, z1), 0, [{ p: arch(0, 1.4, H(248.75), H(257.1), H(259.7), N), d: -0.42 }])
  /** The moulding round an arch: a raised band on capitals. */
  const hood = (f: Face, hw: number, zs: number, za: number, w: number) => {
    const p = arch(0, hw + w / 2, H(zs) - 1, H(zs), H(za) + w * 0.55, N).slice(2)
    strip(trim, f, p, w, -0.02, 0.2, false, true)
    for (const s of [-1, 1]) { // the imposts
      const a = Math.min(s * (hw - 0.12), s * (hw + w + 0.1)), b = Math.max(s * (hw - 0.12), s * (hw + w + 0.1))
      const q = rect(a, b, H(zs) - 0.5, H(zs)), q2 = rect(a + 0.04, b - 0.04, H(zs) - 0.85, H(zs) - 0.5)
      plane(trim, f, q, 0.3); rim(trim, f, q, -0.41, 0.3)
      if (D) { plane(trim, f, q2, 0.18); rim(trim, f, q2, -0.41, 0.18) }
    }
  }
  hood(front, 2.8, 257, 260.75, 0.4)
  for (const f of sides) hood(f, 1.4, 257.1, 259.7, 0.42)
  if (D) { // the ribs of the vault, seen as an arch before the back wall
    const f: Face = { ...front, y: front.y + 4.6 }
    strip(trim, f, [[-1.95, H(248.75)], ...arch(0, 1.95, H(248.75), H(256.6), H(259.6), 6).slice(2).reverse(), [1.95, H(248.75)]], 0.3, 0, 0.3)
    // the two diagonal ribs from corner to corner, following the underside of the vault
    const o = arch(0, 2.2, H(249), H(256.7), H(259.95), 8).slice(2), sec: [number, number][] = [[-0.13, -0.24], [0.13, -0.24], [0.13, 0.04], [-0.13, 0.04]]
    for (const s of [-1, 1]) {
      const y = (x: number) => front.y + 2.4 + (s * x * 1.95) / 2.2, l = Math.hypot(2.2, 1.95), nx = -(s * 1.95) / l, ny = 2.2 / l
      const rings = o.map(([x, z]: XY) => sec.map(([w, h]: [number, number]): V3 => [x + nx * w, y(x) + ny * w, z + h]))
      const c = (q: V3[]): V3 => [0, 1, 2].map((k: number) => q.reduce((a: number, v: V3) => a + v[k] / q.length, 0)) as V3
      for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < 4; k++) {
        const j = (k + 1) % 4, q = [rings[i][k], rings[i][j], rings[i + 1][j], rings[i + 1][k]], m = c(q), a = c([...rings[i], ...rings[i + 1]])
        facing(trim, q, [m[0] + (m[0] - a[0]) * 9, m[1] + (m[1] - a[1]) * 9, m[2] + (m[2] - a[2]) * 9])
      }
      for (const [i, k] of [[0, 1], [rings.length - 1, rings.length - 2]]) { const a = c(rings[i]), b = c(rings[k]); facing(trim, rings[i], [2 * a[0] - b[0], 2 * a[1] - b[1], 2 * a[2] - b[2]]) }
    }
  }
  // diagonal piers at the four corners, battered, on moulded feet and under metal caps
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const r2 = Math.SQRT1_2, cx = sx * CX, cy = YC + sy * CY, dx = sx * r2, dy = sy * r2
    const ring = (d: number, w: number): XY[] => {
      const p: XY[] = [[-1, -w], [d, -w], [d, w], [-1, w]].map(([a, b]: number[]): XY => [cx + dx * a - dy * b, cy + dy * a + dx * b])
      return p
    }
    stack(stone, [[FLOOR, ring(2.05, 1.27)], [245.85, ring(2.05, 1.27)], [246.1, ring(1.8, 1.07)], [247.9, ring(1.8, 1.07)]], false)
    stack(trim, [[247.9, ring(1.8, 1.07)], [248.0, ring(1.92, 1.19)], [248.2, ring(1.92, 1.19)], [248.6, ring(1.45, 0.92)]], false)
    stack(stone, [[248.6, ring(1.45, 0.92)], [264.25, ring(0.78, 0.85)]], false)
    stack(lead, [[264.25, ring(0.92, 0.99)], [264.4, ring(0.92, 0.99)], [264.75, ring(0.6, 0.5)]], true, true)
    if (D) { // darker and lighter blocks on the pier's outer face, which leans in by 2.5 degrees
      for (let k = 0, z = 249.4; z < 263.6; z += 1.15, k++) {
        if (hash(k + sx * 3 + sy * 7 + 50) < 0.3) continue
        const t = (z - 248.6) / 15.65, t2 = (z + 0.4 - 248.6) / 15.65, m = hash(k + sx * 5 + sy * 11) < 0.5 ? trim : wall, u = (hash(k * 3 + sx + sy * 2 + 9) - 0.5) * 0.7
        const P = (dd: number, w: number, zz: number): V3 => [cx + dx * dd - dy * w, cy + dy * dd + dx * w, H(zz)], D0 = 1.45 - 0.67 * t, D1 = 1.45 - 0.67 * t2, w0 = u - 0.38, w1 = u + 0.38
        const o = 0.07, fr: V3[] = [P(D0 + o, w0, z), P(D0 + o, w1, z), P(D1 + o, w1, z + 0.4), P(D1 + o, w0, z + 0.4)], bk: V3[] = [P(D0, w0, z), P(D0, w1, z), P(D1, w1, z + 0.4), P(D1, w0, z + 0.4)]
        const c: V3 = P((D0 + D1) / 2, u, z + 0.2), out = (q: V3[]) => { const s = q.reduce((a: V3, v: V3): V3 => [a[0] + v[0] / 4, a[1] + v[1] / 4, a[2] + v[2] / 4], [0, 0, 0]); facing(m, q, [s[0] * 9 - c[0] * 8, s[1] * 9 - c[1] * 8, s[2] * 9 - c[2] * 8]) }
        out(fr); for (let i = 0; i < 4; i++) out([bk[i], bk[(i + 1) % 4], fr[(i + 1) % 4], fr[i]])
      }
    }
  }
  // stepped head: cornice, attic, second cornice, open parapet
  stack(trim, [[266.6, core(0)], [266.75, core(0.18)], [266.85, core(0.3)], [267.1, core(0.3)]], true, true)
  stack(stone, [[267.1, core(0)], [269.15, core(0)]], false)
  stack(trim, [[269.15, core(0)], [269.2, core(0.15)], [269.42, core(0.15)]], true)
  stack(stone, [[269.42, core(-0.35)], [270.6, core(-0.35)]], false)
  { const a = core(-0.35), b = core(-0.8), t = H(270.6), fl = H(269.55)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; trim.quad([a[i][0], a[i][1], t], [a[j][0], a[j][1], t], [b[j][0], b[j][1], t], [b[i][0], b[i][1], t]); stone.quad([b[j][0], b[j][1], fl], [b[i][0], b[i][1], fl], [b[i][0], b[i][1], t], [b[j][0], b[j][1], t]) }
    poly(lead, b.map(([x, y]: XY): V3 => [x, y, fl])) }
  // single blocks of other shades
  const nearArch = (hw: number, zs: number, za: number) => (u0: number, u1: number, a: number, b: number) => {
    const u = u0 > 0 ? u0 : u1 < 0 ? -u1 : 0, z = a + BASE
    return b + BASE > 248.9 && z < za + 0.9 && (z < zs ? u < hw + 0.7 : u < (hw + 0.7) * Math.sqrt(Math.max(0, 1 - ((z - zs) / (za + 0.9 - zs)) ** 2)) + 0.15)
  }
  const mix = [trim, wall, trim], na = nearArch(2.8, 257, 260.75), sa = nearArch(1.4, 257.1, 259.7)
  const RW = D ? 0.8 : 1.9, CL = D ? 1.6 : 3
  blocks(mix, front, -3.1, 3.1, H(249), H(266.3), RW, CL, (a: number, b: number, c: number, d: number) => na(a, b, c, d) || (d > H(262.7) && c < H(266.2) && a < 2.8 && b > -2.8))
  blocks(mix, back, -3.1, 3.1, H(249), H(266.3), RW, CL)
  for (const f of sides) blocks(mix, f, -1.95, 1.95, H(249), H(266.3), RW, CL * 0.8, sa)
  for (const f of [front, back]) blocks(mix, f, -4.2, 4.2, H(267.3), H(269), RW, CL)
  for (const f of sides) blocks(mix, f, -3.05, 3.05, H(267.3), H(269), RW, CL)

  // ------------------------------------------------------------------ crown and date over the arch
  {
    const d = D ? 0.16 : 0.07, text = '18.JANUAR 1871', cap = 0.68
    let w = 0
    for (const c of text) w += (c === ' ' ? 0.25 : GLYPH[c][0] + 0.16)
    const k = 5.1 / (w * cap)
    let u = -2.55
    for (const c of text) {
      if (c === ' ') { u += 0.25 * cap * k; continue }
      for (const s of GLYPH[c][1]) strip(wall, front, s.map(([x, z]: XY): XY => [u + x * cap * k, H(263.05) + z * cap]), 0.13, 0, d, false, true)
      u += (GLYPH[c][0] + 0.16) * cap * k
    }
    const z = H(264.25)
    bar(wall, front, [-0.85, z + 0.1], [0.85, z + 0.1], 0.2, 0, d)
    strip(wall, front, [[-0.8, z + 0.2], [-0.8, z + 0.78], [-0.42, z + 0.98], [0, z + 1.08], [0.42, z + 0.98], [0.8, z + 0.78], [0.8, z + 0.2]], 0.14, 0, d, false, true)
    for (const c of [-0.5, 0, 0.5]) {
      const p: XY[] = [[c - 0.17, z + 0.2], [c - 0.17, z + 0.6], [c, z + 0.72], [c + 0.17, z + 0.6], [c + 0.17, z + 0.2]]
      if (D) strip(wall, front, p, 0.09, 0, d - 0.04, false, true); else bar(wall, front, [c, z + 0.2], [c, z + 0.75], 0.16, 0, d)
    }
    bar(wall, front, [0, z + 1.1], [0, z + 1.62], 0.14, 0, d); bar(wall, front, [-0.24, z + 1.4], [0.24, z + 1.4], 0.13, 0, d + 0.02)
  }

  // ------------------------------------------------------------------ pedestals
  stack(stone, [[FLOOR, box(-1.85, 1.85, -2.6, 4)], [245.45, box(-1.85, 1.85, -2.6, 4)], [245.5, box(-1.6, 1.6, -2.35, 4)], [248.3, box(-1.6, 1.6, -2.35, 4)]], false)
  stack(trim, [[248.3, box(-1.6, 1.6, -2.35, 4)], [248.4, box(-1.85, 1.85, -2.65, 4)], [248.75, box(-1.85, 1.85, -2.65, 4)]])
  stack(stone, [[248.75, box(-1.4, 1.4, -2.2, 3.1)], [249.6, box(-1.4, 1.4, -2.2, 3.1)]])
  stack(bronze, [[249.6, box(-1.15, 1.15, -2.0, 2.9)], [249.72, box(-1.15, 1.15, -2.0, 2.9)]])
  for (const s of [-1, 1]) {
    const b = (x: number, y: number): XY[] => (s > 0 ? box(4, x, YC - y, YC + y) : box(-x, -4, YC - y, YC + y))
    stack(stone, [[FLOOR, b(7.05, 1.25)], [245.45, b(7.05, 1.25)], [245.5, b(6.82, 1.05)], [248.4, b(6.82, 1.05)]], false)
    stack(trim, [[248.4, b(6.82, 1.05)], [248.5, b(7.1, 1.32)], [248.88, b(7.1, 1.32)]])
    const t = (x0: number, x1: number, y: number): XY[] => (s > 0 ? box(x0, x1, YC - y, YC + y) : box(-x1, -x0, YC - y, YC + y))
    stack(stone, [[248.88, t(5.15, 6.65, 0.78)], [249.7, t(5.15, 6.65, 0.78)]])
    stack(bronze, [[249.7, t(5.25, 6.55, 0.68)], [249.8, t(5.25, 6.55, 0.68)]])
  }

  // ------------------------------------------------------------------ bronzes
  /** A limb or trunk through [forward, left, height, half width, half thickness] stations, on a figure's own axes. */
  const figure = (ox: number, oy: number, oz: number, fx: number, fy: number) => (st: number[][], n = D ? 9 : 5) => {
    const lx = -fy, ly = fx // the figure's left
    const w3 = (f: number, s: number, h: number): V3 => [ox + fx * f + lx * s, oy + fy * f + ly * s, oz + h]
    const rings = st.map(([f, s, h, w, t]: number[], i: number): V3[] => {
      const a = st[Math.max(0, i - 1)], b = st[Math.min(st.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), g = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l]
      const e = Math.abs(g[1]) > 0.85 ? [1, 0, 0] : [0, 1, 0], dt = e[0] * g[0] + e[1] * g[1]
      let q = [e[0] - g[0] * dt, e[1] - g[1] * dt, -g[2] * dt]; const ql = Math.hypot(q[0], q[1], q[2]); q = q.map((v: number) => v / ql)
      const v = [g[1] * q[2] - g[2] * q[1], g[2] * q[0] - g[0] * q[2], g[0] * q[1] - g[1] * q[0]]
      return Array.from({ length: n }, (_: unknown, k: number): V3 => { const p = (2 * Math.PI * (k + 0.5)) / n, c = Math.cos(p) * w, d = Math.sin(p) * t; return w3(f + q[0] * c + v[0] * d, s + q[1] * c + v[1] * d, h + q[2] * c + v[2] * d) })
    })
    bronze.loft(rings); bronze.cap(rings[0], false); bronze.cap(rings[rings.length - 1], true)
  }
  { // Kaiser Wilhelm I on horseback, facing south to the Ruhr
    const t = figure(-0.1, 0.15, H(249.7), 0, -1)
    t([[-1.85, 0, 2.95, 0.4, 0.45], [-1.35, 0, 3.05, 0.68, 0.72], [-0.5, 0, 2.95, 0.7, 0.72], [0.4, 0, 2.95, 0.68, 0.74], [1.1, 0, 3.1, 0.58, 0.68], [1.5, 0, 3.25, 0.32, 0.42]], D ? 12 : 7)
    t([[0.9, 0, 3.3, 0.42, 0.62], [1.5, 0, 4.05, 0.3, 0.5], [1.85, 0, 4.7, 0.24, 0.36], [2.0, 0, 5.05, 0.18, 0.26]])
    t([[1.7, 0, 5.12, 0.18, 0.22], [2.1, 0, 4.95, 0.24, 0.3], [2.5, 0, 4.5, 0.18, 0.22], [2.78, 0, 4.12, 0.15, 0.17], [2.88, 0, 4.0, 0.09, 0.1]])
    for (const s of [-1, 1]) t([[1.85, s * 0.14, 5.12, 0.08, 0.08], [1.88, s * 0.17, 5.5, 0.02, 0.02]], 4)
    t([[1.2, -0.3, 2.8, 0.26, 0.34], [1.2, -0.3, 1.8, 0.17, 0.2], [1.12, -0.3, 1.35, 0.15, 0.17], [1.12, -0.3, 0.35, 0.1, 0.11], [1.24, -0.3, 0, 0.17, 0.2]])
    t([[1.2, 0.3, 2.85, 0.26, 0.34], [2.0, 0.32, 2.4, 0.18, 0.2], [2.35, 0.32, 2.15, 0.16, 0.16], [2.25, 0.32, 1.3, 0.1, 0.11], [2.42, 0.32, 0.92, 0.15, 0.13]])
    t([[-1.45, 0.3, 2.85, 0.36, 0.52], [-1.75, 0.32, 1.9, 0.22, 0.3], [-2.15, 0.32, 1.35, 0.14, 0.18], [-2.18, 0.32, 0.4, 0.1, 0.12], [-2.04, 0.32, 0, 0.17, 0.2]])
    t([[-1.35, -0.3, 2.85, 0.36, 0.52], [-1.05, -0.32, 1.9, 0.22, 0.3], [-1.3, -0.32, 1.3, 0.14, 0.18], [-0.9, -0.32, 0.5, 0.1, 0.12], [-0.76, -0.32, 0, 0.17, 0.2]])
    t([[-1.8, 0, 3.35, 0.13, 0.16], [-2.3, 0, 3.45, 0.2, 0.2], [-2.7, 0, 2.8, 0.25, 0.22], [-3.05, 0, 2.0, 0.18, 0.15], [-3.25, 0, 1.65, 0.05, 0.05]])
    t([[-0.1, 0, 3.5, 0.45, 0.42], [-0.15, 0, 4.3, 0.42, 0.34], [-0.15, 0, 4.95, 0.62, 0.36], [-0.15, 0, 5.22, 0.3, 0.25], [-0.12, 0, 5.42, 0.16, 0.17]])
    t([[-0.05, 0, 5.32, 0.17, 0.2], [-0.03, 0, 5.6, 0.25, 0.27], [-0.05, 0, 5.92, 0.24, 0.26], [-0.06, 0, 5.96, 0.31, 0.34], [-0.1, 0, 6.3, 0.23, 0.25], [-0.14, 0, 6.48, 0.09, 0.1]])
    t([[-0.08, 0, 6.35, 0.1, 0.1], [-0.25, 0, 6.6, 0.2, 0.15], [-0.52, 0, 6.35, 0.2, 0.17], [-0.62, 0, 5.95, 0.07, 0.07]])
    for (const s of [-1, 1]) t([[-0.05, s * 0.45, 3.65, 0.24, 0.26], [0.5, s * 0.72, 3.25, 0.2, 0.24], [0.45, s * 0.78, 2.5, 0.16, 0.18], [0.38, s * 0.78, 1.92, 0.12, 0.14], [0.72, s * 0.8, 1.8, 0.11, 0.08]])
    t([[-0.2, 0.45, 5.0, 0.18, 0.18], [-0.15, 0.78, 4.5, 0.16, 0.17], [0.3, 0.5, 4.28, 0.13, 0.14], [0.52, 0.22, 4.2, 0.09, 0.1]])
    t([[-0.15, -0.45, 5.0, 0.18, 0.18], [0.25, -0.82, 4.72, 0.15, 0.16], [0.95, -0.85, 4.85, 0.11, 0.12], [1.2, -0.85, 5.0, 0.13, 0.06], [1.45, -0.85, 5.15, 0.09, 0.03]])
    t([[-0.3, 0, 5.2, 0.42, 0.14], [-0.6, 0, 4.4, 0.86, 0.26], [-0.95, 0, 3.75, 0.98, 0.26], [-1.3, 0, 3.55, 0.6, 0.1]], D ? 10 : 6)
    t([[-0.45, 0.6, 4.45, 0.15, 0.4], [-0.5, 0.82, 3.3, 0.13, 0.52], [-0.62, 0.86, 2.3, 0.09, 0.36]], D ? 8 : 5)
  }
  for (const s of [1, -1]) { // Bismarck on the east, Moltke on the west, each looking away from the tower
    const t = figure(s * 5.9, YC, H(249.8), s, 0), coat = s < 0
    for (const e of [-1, 1]) t([[0.18 + e * 0.1, e * 0.24, 0, 0.15, 0.32], [e * 0.1, e * 0.24, 0.28, 0.14, 0.17], [e * 0.05, e * 0.24, 1.7, 0.24, 0.27]], D ? 8 : 5)
    t(coat ? [[-0.1, 0, 0.6, 0.72, 0.42], [-0.05, 0, 1.6, 0.6, 0.42], [0, 0, 2.45, 0.5, 0.38], [0, 0, 3.05, 0.62, 0.4], [0, 0, 3.4, 0.45, 0.3], [0, 0, 3.58, 0.17, 0.18]] : [[0, 0, 1.3, 0.62, 0.46], [0, 0, 1.95, 0.55, 0.44], [0.05, 0, 2.45, 0.5, 0.44], [0.05, 0, 3.05, 0.64, 0.44], [0, 0, 3.4, 0.46, 0.32], [0, 0, 3.58, 0.18, 0.18]], D ? 10 : 6)
    t([[0.03, 0, 3.5, 0.17, 0.19], [0.05, 0, 3.72, 0.22, 0.25], [0.03, 0, 3.95, 0.22, 0.25], [0.04, 0, 3.98, 0.27, 0.32], [0, 0, 4.18, 0.19, 0.21], [0, 0, 4.28, 0.05, 0.05], [0, 0, 4.5, 0.02, 0.02]], D ? 9 : 5)
    if (coat) for (const e of [-1, 1]) t([[0, e * 0.58, 3.25, 0.18, 0.2], [0.02, e * 0.75, 2.55, 0.16, 0.19], [0.42, e * 0.35, 2.4 + e * 0.1, 0.13, 0.14], [0.5, e * 0.02, 2.42 + e * 0.1, 0.1, 0.1]], D ? 8 : 5)
    else {
      t([[0, 0.58, 3.25, 0.18, 0.2], [0.05, 0.78, 2.6, 0.16, 0.18], [0.4, 0.78, 2.25, 0.13, 0.14]], D ? 8 : 5); t([[0.42, 0.78, 2.45, 0.05, 0.05], [0.46, 0.84, 0.02, 0.04, 0.04]], 4)
      t([[0, -0.58, 3.25, 0.18, 0.2], [0, -0.8, 2.55, 0.16, 0.18], [0.35, -0.6, 2.0, 0.13, 0.14]], D ? 8 : 5)
    }
  }

  // Floodlit from the south: the tower and its bronzes brightly, the terrace's front wall faintly.
  const flood = (k: number) => (p: V3, nr: V3) => {
    const x = p[0] + 1.1, z = p[2] + BASE
    if (p[1] < -8.85 || p[1] > 11.95 || Math.abs(x) > 7.5) return p[1] < -8.85 && nr[1] < -0.5 && Math.abs(x) < 18.7 ? 0.25 : 0
    const face = 0.55 + 0.45 * Math.max(0, -nr[1]) - (nr[1] > 0.5 ? 0.4 : 0)
    return k * face * (z < 262 ? 1 : 1 - (z - 262) * 0.05)
  }
  const F = (s: object, k: number) => ({ ...s, floodlight: flood(k) })
  return [[stone, F(finish('denkmal-sandstone', 0xc6b38c), 0.9)], [trim, F(finish('denkmal-mouldings', 0xd6c7a3), 0.9)], [wall, F(finish('denkmal-rubble', 0x9b8b6d), 0.7)], [pave, F(finish('denkmal-paving', 0xb3a994), 0.5)], [bronze, F(finish('denkmal-bronze', 0x7cae9f), 0.85)], [lead, finish('denkmal-caps', 0xa2ad98)]] as Spec[]
}

if (import.meta.main) for (const D of [false, true]) saveModel(`dortmund-kaiser-wilhelm-denkmal${D ? '.detail' : ''}`, 'dortmund-kaiser-wilhelm-denkmal', build(D), 1.1, 0)
