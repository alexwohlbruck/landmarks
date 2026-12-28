/**
 * Kress Building (S. H. Kress & Co. store), 101-103 West Main Street, Durham,
 * North Carolina. Edward F. Sibbert, 1930-32. Original procedural geometry,
 * CC0-1.0.
 *
 *   bun generators/dur-kress-building.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * x runs along Main Street from the west party wall (0) to Mangum Street
 * (16.22), y is 0 on the Main Street front and negative behind it, bearing
 * 34.9. z = 0 is the lowest ground, the south end of the Mangum Street wall;
 * the Main Street pavement is G = 1.5 m higher (Mapterhorn z13 terrain).
 *
 * HEIGHTS above the Main Street pavement (no lidar covers Durham): camera fit
 *   of two photos (k0, k4 below) to the OSM corners, +/- 0.15 m: end bays
 *   18.5, long parapet 17.9, pylons and centre 19.5, crest 20.4, rear storey
 *   21.3, window heads 6.8 / 11.7 / 15.9. A separate fit of a third photo
 *   (k5) reads 18.9 and 21.6 for the first and the rear storey. The register
 *   gives four storeys, and the window rows are 4.9 and 4.2 m apart.
 * PLAN: OSM way/32348057; window and pilaster positions rectified from the
 *   same photos, +/- 0.1 m; roofs from NC OneMap orthophotos.
 * PUBLISHED: Downtown Durham Historic District, additional documentation (C.
 *   de Miranda, 2012), https://files.nc.gov/ncdcr/nr/DH1692ad.pdf: cream
 *   glazed terracotta, pale yellow brick, floral motif in green, rose and
 *   gold, name over both shop windows, steel windows renewed about 2007.
 * ESTIMATED: the storey set back on the roof (19.3) and the two blocks on the
 *   rear roof (23.3), from aerial shadows and from not being seen over the
 *   parapet; the flagpole's height (8.5, k5, +/- 0.5). No photo shows the
 *   rear, the west wing (height taken as the long parapet's) or the rear
 *   part of the party wall: these are plain.
 *
 * SIGNS: the raised KRESS on the parapet is traced from the rectified photo k0
 *   and checked against the close-up k7, in both models; the inscription
 *   S. H. KRESS & CO. over both shop windows is in the detail model. This goes
 *   beyond STYLE.md "Famous signs", as the user asked for real lettering.
 *   Left out: tenants' signs in the windows and on the corner.
 *   The plate behind them is drawn darker than its weathered grey, for the
 *   deep shadow that the letters throw on it in every photo.
 * NIGHT: no night photo found, so only the windows glow.
 * MATERIALS: six in the low model. The detail model adds rose, blue and green
 *   for the coloured terracotta that the building is known for.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   k0 Kress_Building_-_panoramio.jpg, dreid1987, CC BY 3.0 (front)
 *   k1, k2 Kress_Building,_Dur_(49160904403).jpg, _(49161621672).jpg,
 *   k3-k6 Kress_Building,_Durham,_NC_(49160903488).jpg, _(49161382741),
 *     _(49161618302), _(49161620627), all Warren LeMay, CC0, 2019
 *   k7 Kress_in_color_-_panoramio.jpg, Larry Lamb, CC BY-SA 3.0 (sign)
 *   k8 Kress_on_Main_Street_in_Durham,_NC_(31853003035).jpg, Paul Sableman,
 *     CC BY 2.0, 2016
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY, type Hole } from './dur-hill-building'
import { strokes, type Pt } from './lettering'
import { Part } from './mesh'
import { PALETTE, finish } from './palette'

const G = 1.5, W = 16.22, D = 42.67
const EAVE = 16.85 + G, LONG = 17.87 + G, END = 18.5 + G, CENTRE = 19.5 + G, REAR = 21.3 + G, DECK = 16.7 + G
/** Front rows: sill and head. */
const F4 = [13.47, 15.9], F3 = [9.25, 11.73], F2 = [4.81, 6.83]
/** Mangum Street rows. */
const S5 = [17.75, 19.9], S4 = [13.4, 15.72], S3 = [9.2, 11.57], S2 = [3.17, 5.6], S1 = [0.48, 2.42]

/** The outline's centroid, in the frame above. */
const ANCHOR: XY = [7.1, -22.6]

/** KRESS in pixels of the rectified photo, 280 to the metre: stroke width, then points. */
const KRESS: [number, ...Pt[]][] = [
  // K
  [44, [474, 552], [474, 846]], [24, [436, 850], [502, 836]],
  [28, [492, 664], [536, 612], [588, 574], [648, 568]], [18, [642, 558], [642, 596]], [42, [508, 648], [588, 806]], [22, [540, 816], [626, 800]],
  // R
  [42, [665, 552], [665, 800]], [22, [616, 806], [704, 790]], [32, [640, 564], [742, 564], [786, 590], [788, 622], [756, 648], [684, 644]], [36, [706, 650], [736, 694], [752, 744], [786, 772], [834, 772]],
  // E
  [38, [848, 552], [848, 776]], [28, [830, 564], [930, 560], [988, 590]], [18, [984, 570], [992, 616]], [26, [862, 646], [922, 638]], [18, [920, 604], [926, 664]], [30, [830, 772], [950, 768], [984, 742], [998, 690]],
  // S, S
  [36, [1132, 606], [1110, 566], [1074, 554], [1042, 572], [1042, 612], [1118, 716], [1124, 758], [1094, 784], [1048, 774], [1014, 736], [1002, 694]],
  [38, [1296, 616], [1274, 570], [1232, 554], [1192, 574], [1192, 614], [1284, 734], [1292, 784], [1262, 812], [1214, 802], [1168, 768], [1146, 726]],
]
/** S. H. KRESS & CO.: letters one unit high, [advance, strokes]. */
const S_: Pt[] = [[0.52, 0.8], [0.38, 0.96], [0.14, 0.94], [0.04, 0.76], [0.14, 0.58], [0.44, 0.42], [0.54, 0.22], [0.4, 0.04], [0.14, 0.04], [0.02, 0.2]]
const DOT: Pt[][] = [[[0.02, 0.05], [0.12, 0.05]]]
const NAME: [number, Pt[][]][] = [
  [0.68, [S_]], [0.3, DOT], [0.78, [[[0.06, 0], [0.06, 1]], [[0.62, 0], [0.62, 1]], [[0.06, 0.5], [0.62, 0.5]]]], [0.42, DOT],
  [0.72, [[[0.06, 0], [0.06, 1]], [[0.6, 1], [0.1, 0.46]], [[0.22, 0.58], [0.64, 0]]]],
  [0.68, [[[0.06, 0], [0.06, 1], [0.42, 1], [0.54, 0.84], [0.54, 0.66], [0.42, 0.5], [0.06, 0.5]], [[0.34, 0.5], [0.6, 0]]]],
  [0.64, [[[0.54, 1], [0.06, 1], [0.06, 0], [0.54, 0]], [[0.06, 0.52], [0.44, 0.52]]]], [0.66, [S_]], [0.86, [S_]],
  [0.92, [[[0.7, 0], [0.16, 0.74], [0.24, 0.96], [0.42, 0.94], [0.46, 0.76], [0.08, 0.36], [0.08, 0.14], [0.24, 0.02], [0.46, 0.08], [0.68, 0.42]]]],
  [0.74, [[[0.6, 0.8], [0.44, 0.97], [0.22, 0.95], [0.06, 0.72], [0.06, 0.28], [0.22, 0.05], [0.44, 0.03], [0.6, 0.2]]]],
  [0.74, [[[0.34, 0.97], [0.12, 0.84], [0.05, 0.5], [0.12, 0.16], [0.34, 0.03], [0.56, 0.16], [0.63, 0.5], [0.56, 0.84], [0.34, 0.97]]]], [0.2, DOT],
]

/** Strokes on a wall; `faces` keeps only their fronts. */
export function letters(w: Wall, m: string, paths: Pt[][], width: number, at: (p: Pt) => Pt, d0: number, d1: number, faces: boolean) {
  const part = faces ? new Part() : w.k.parts[m]
  strokes(part, paths.map((p) => p.map(at)), { width, depth: d1 - d0, place: (u, v, o) => w.p(u, v, d0 + o) })
  if (!faces) return
  const out = w.k.parts[m]
  for (let i = 0; i < part.pos.length; i += 9) {
    // Normals are stored in the glTF frame: (x, z, -y).
    if (part.nrm[i] * w.n[0] - part.nrm[i + 2] * w.n[1] < 0.9) continue
    out.pos.push(...part.pos.slice(i, i + 9)); out.nrm.push(...part.nrm.slice(i, i + 9)); out.uv.push(...part.uv.slice((i / 3) * 2, (i / 3) * 2 + 6))
  }
}
/** A flat star-shaped figure on a wall, points counter-clockwise from outside. */
export function figure(w: Wall, m: string, c: Pt, pts: Pt[], d: number) {
  pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; w.k.parts[m].tri(w.p(...c, d), w.p(...a, d), w.p(...b, d)) })
}

function build(detail: boolean) {
  const k = new Kit({
    terracotta: finish('cream-terracotta', 0xece1cf),
    window: PALETTE.window,
    granite: finish('dark-granite', 0x4a4f57, 0.5),
    roof: PALETTE.roof,
    gold: finish('kress-gold', 0xdcb780),
    trim: PALETTE.trim,
    ...(detail ? { rose: finish('kress-rose', 0xc8765a), blue: finish('kress-blue', 0x5a78b0), green: finish('kress-green', 0x93b8a2) } : {}),
  }, 'terracotta', detail)
  const T = 'terracotta', trim = 'trim'
  const front = k.wall([W, 0], [0, 0]), side = k.wall([W, -D], [W, 0])
  const Y = (y: number) => y + D

  type Win = { s: number; w: number; z: number[]; lights: number }
  const holes = (ws: Win[]): Hole[] => detail ? ws.map(({ s, w, z }) => ({ s, w, z0: z[0] + G, z1: z[1] + G, depth: 0.22, sheet: 'window' })) : []
  /** Low: panels on the wall. Detail: dark transoms and mullions in the reveals. */
  const glaze = (w: Wall, ws: Win[]) => {
    for (const { s, w: b, z, lights } of ws) {
      const [z0, z1] = [z[0] + G, z[1] + G], a = s - b / 2
      if (!detail) { w.rect('window', a, a + b, z0, z1, 0.04); continue }
      for (let i = 1; i < lights; i++) w.rect('granite', a + (i * b) / lights - 0.05, a + (i * b) / lights + 0.05, z0, z1, -0.17)
      if (z1 - z0 > 2.2) w.rect('granite', a, a + b, z1 - 0.62, z1 - 0.5, -0.165)
    }
  }
  /** A parapet with a back to it, standing on z0. */
  const parapet = (w: Wall, s0: number, s1: number, z0: number, z1: number, d = 0, t = 0.4) => {
    w.block(T, s0, s1, z0, z1, d - t, d); w.behind(T, s0, s1, Math.min(z0, DECK), z1, d - t)
  }
  /** Scalloped coping blocks of the end bays. */
  const scallops = (w: Wall, s0: number, s1: number, d: number) => {
    if (!detail) return
    const n = Math.round((s1 - s0) / 0.62), p = (s1 - s0) / n
    for (let i = 0; i < n; i++) w.block('trim', s0 + (i + 0.12) * p, s0 + (i + 0.88) * p, END - 0.38, END + 0.08, d - 0.2, d + 0.06, true)
  }

  // ---- Main Street front: end bays, two pylons, and a centre of five windows
  const M = W / 2, P0 = 3.2, P1 = 4.8, PIER = 1.05
  const ends: Win[] = [F4, F3, F2].flatMap((z) => [1.62, 2.61].map((s) => ({ s, w: 0.69, z, lights: 1 })))
  const mirror = (ws: Win[]) => ws.map((v) => ({ ...v, s: W - v.s }))
  const mid: Win[] = [F4, F3, F2].flatMap((z) => [-2, -1, 0, 1, 2].map((i) => ({ s: M + i * 1.31, w: 1, z, lights: 2 })))
  const SHOP = 3.55 + G
  front.face(0, P0, SHOP, EAVE, holes(ends)); front.face(W - P0, W, SHOP, EAVE, holes(mirror(ends)))
  front.face(P1, W - P1, SHOP, CENTRE, holes(mid))
  for (const ws of [ends, mirror(ends), mid]) glaze(front, ws)
  front.behind(T, P1, W - P1, DECK, CENTRE, -0.4); front.level(T, P1, W - P1, CENTRE, -0.4, 0)
  for (const [a, b] of [[0, P0], [W - P0, W]]) {
    front.level(T, a, b, EAVE, -0.15, 0)
    parapet(front, a === 0 ? 0.15 : a, a === 0 ? b : b - 0.15, EAVE, END, -0.15)
    scallops(front, a === 0 ? 0.1 : a, a === 0 ? b : b - 0.1, -0.15)
  }
  for (const flip of [false, true]) {
    const at = (a: number, b: number): [number, number] => flip ? [W - b, W - a] : [a, b]
    // Pylons, stepping up towards the centre.
    parapet(front, ...at(P0, P0 + 0.45), SHOP, 19.05 + G, 0.2, 0.6)
    parapet(front, ...at(P0 + 0.45, P1), SHOP, CENTRE + 0.06, 0.25, 0.65)
    for (const s of detail ? [P0 + 0.5, P1 - 0.36] : [P0 + 0.69]) front.block(trim, ...at(s, s + (detail ? 0.22 : 0.62)), SHOP + 0.95, 16.8 + G, 0.25, 0.33)
    // Coloured flowers: three pairs of gold leaves, rose hearts, two buds.
    const c = flip ? W - 4 : 4, d = 0.3
    for (const z of [18.28, 17.84, 17.4].map((v) => v + G)) {
      for (const m of [-1, 1]) {
        const leaf: Pt[] = [[0.02, 0], [0.3, 0.02], [0.37, 0.16], [0.5, 0.35], [0.28, 0.37], [0.1, 0.27], [0.02, 0.3]].map(([u, v]) => [c + m * u, z + v])
        if (detail) figure(front, 'gold', [c + m * 0.2, z + 0.16], m > 0 ? leaf : leaf.reverse(), d)
        else { const q: Pt[] = [[0, 0], [0.32, 0], [0.5, 0.36], [0, 0.3]].map(([u, v]) => [c + m * u, z + v]); k.parts.gold.quad(...((m > 0 ? q : q.reverse()).map((p) => front.p(...p, d)) as [any, any, any, any])) }
        if (detail) { const b: Pt[] = [[c + m * 0.16, z - 0.1], [c + m * 0.34, z - 0.01], [c + m * 0.16, z]]; k.parts.blue.tri(...((m > 0 ? b : b.reverse()).map((p) => front.p(...p, d)) as [any, any, any])) }
      }
      if (detail) figure(front, 'rose', [c, z - 0.06], [[c - 0.18, z], [c - 0.16, z - 0.13], [c, z - 0.17], [c + 0.16, z - 0.13], [c + 0.18, z]], d + 0.01)
    }
    figure(front, detail ? 'rose' : 'gold', [c, 18.7 + G], [[c - 0.11, 18.62 + G], [c + 0.11, 18.62 + G], [c, 18.86 + G]], d + 0.01)
    if (detail) for (const m of [-1, 1]) {
      const u = c + m * 0.31, z = 16.92 + G
      figure(front, 'green', [u, z + 0.14], [[u, z], [u + 0.12, z + 0.1], [u + 0.13, z + 0.22], [u + 0.07, z + 0.3], [u - 0.07, z + 0.3], [u - 0.13, z + 0.22], [u - 0.12, z + 0.1]], d)
      k.parts.rose.tri(front.p(u - 0.07, z + 0.3, d), front.p(u + 0.07, z + 0.3, d), front.p(u, z + 0.42, d))
    }
  }
  // Stepped crest and its flagpole.
  for (const [h, z] of [[1.2, 19.9], [0.72, 20.18], [0.32, 20.42]]) { front.block(trim, M - h, M + h, (h === 1.2 ? 19.5 : h === 0.72 ? 19.9 : 20.18) + G, z + G, -0.4, 0.06); front.behind(trim, M - h, M + h, (h === 1.2 ? 19.5 : h === 0.72 ? 19.9 : 20.18) + G, z + G, -0.4) }
  if (detail) { const y = -0.17, r = 0.08; k.box([[M - r, y - r], [M + r, y - r], [M + r, y + r], [M - r, y + r]], 20.42 + G, 28.9 + G, 'roof'); k.box([[M - 0.15, y - 0.15], [M + 0.15, y - 0.15], [M + 0.15, y + 0.15], [M - 0.15, y + 0.15]], 28.9 + G, 29.15 + G, 'gold', 'gold', true) }
  // Fins between the five windows, ending in pointed caps.
  for (const i of [-1.5, -0.5, 0.5, 1.5]) {
    const s = M + i * 1.31
    front.block(trim, s - 0.12, s + 0.12, 4.8 + G, (detail ? 16.85 : 17.2) + G, 0, 0.14)
    if (detail) front.block('trim', s - 0.17, s + 0.17, 16.85 + G, 17.2 + G, 0, 0.2, true)
  }

  // KRESS on its curved plate, on an arrow of pale terracotta.
  const X = (x: number) => W - x, plate: Pt[] = [[X(9.8), 17.6 + G]]
  const n = detail ? 8 : 4
  for (let i = 1; i <= n; i++) { const t = i / n; plate.push([X(9.8) + 3.35 * t, 17.6 + G + 1.24 * t * (1 - t)]) }
  plate.push([X(6.45), 18.92 + G], [X(9.8), 18.92 + G])
  // A plate behind the letters: strips between its curved foot and its top.
  for (let i = 0; i < n; i++) k.parts.granite.quad(front.p(...plate[i], 0.08), front.p(...plate[i + 1], 0.08), front.p(plate[i + 1][0], 18.92 + G, 0.08), front.p(plate[i][0], 18.92 + G, 0.08))
  if (detail) {
    for (let i = 0; i < plate.length; i++) { const a = plate[i], b = plate[(i + 1) % plate.length]; k.parts.granite.quad(front.p(...a, 0), front.p(...b, 0), front.p(...b, 0.08), front.p(...a, 0.08)) }
    for (const [a, b, m] of [[10.72, 9.8, -1], [6.45, 5.45, 1]]) {
      for (const z of [18.0, 18.26]) front.block('trim', X(a), X(b), z + G, z + 0.16 + G, 0, 0.07, true)
      const e = m > 0 ? X(b) - 0.32 : X(a)
      for (const z of [17.9, 18.26]) front.block('trim', e, e + 0.32, z + G, z + 0.26 + G, 0.02, 0.13, true)
    }
  }
  for (const [w, ...pts] of KRESS) letters(front, 'gold', [pts], w / 280, ([x, y]) => [W - 11.2 + x / 280, 20.7 - y / 280 + G], detail ? 0.08 : 0.2, 0.34, !detail)

  // Ornament: floral panels, small plaques, and the zigzag under the windows.
  const plaque = (w: Wall, s: number, z = 15.4) => {
    w.block('trim', s - 0.26, s + 0.26, z + G, z + 0.56 + G, 0, 0.17, true)
    figure(w, 'blue', [s, z + 0.16 + G], [[s, z + 0.03 + G], [s + 0.12, z + 0.2 + G], [s, z + 0.3 + G], [s - 0.12, z + 0.2 + G]], 0.18)
  }
  /** Relief of scrolls, as a few raised blocks on a pale panel. */
  const relief = (w: Wall, s: number, half: number, z0: number, z1: number) => {
    w.block('trim', s - half, s + half, z0 + G, z1 + G, 0, 0.05, true)
    for (const [u, v, r] of [[-0.3, 0.25, 0.2], [0.18, 0.3, 0.17], [-0.12, 0.62, 0.21], [0.3, 0.72, 0.18]]) {
      const c: Pt = [s + u * half, z0 + v * (z1 - z0) + G], o = Array.from({ length: 6 }, (_, i): Pt => [c[0] + r * Math.cos((i * Math.PI) / 3), c[1] + r * Math.sin((i * Math.PI) / 3)])
      figure(w, T, c, o, 0.1)
      o.forEach((a, i) => { const b = o[(i + 1) % 6]; k.parts[T].quad(w.p(...b, 0.1), w.p(...a, 0.1), w.p(...a, 0.05), w.p(...b, 0.05)) })
    }
  }
  if (detail) {
    for (const s of [2.115, W - 2.115]) { relief(front, s, 0.82, 7.2, 8.85); front.block('trim', s - 1.05, s + 1.05, 4.45 + G, 4.72 + G, 0, 0.06, true) }
    front.block('trim', P1 + 0.05, W - P1 - 0.05, 4.45 + G, 4.72 + G, 0, 0.06, true)
    for (const i of [-2, -1, 0, 1, 2]) front.block('trim', M + i * 1.31 - 0.3, M + i * 1.31 + 0.3, 8.42 + G, 8.9 + G, 0, 0.06, true)
    for (const s of [0.55, W - 0.55]) plaque(front, s)
  }

  // Shop front: granite piers, glass behind a dark bulkhead, a tiled canopy.
  for (const [a, b] of [[0, PIER], [W - PIER, W]]) {
    front.rect('granite', a, b, 0, 0.5 + G); front.rect('roof', a, b, 0.5 + G, 2.67 + G); front.rect(trim, a, b, 2.67 + G, 3.08 + G); front.rect(T, a, b, 3.08 + G, SHOP)
  }
  const IN = -0.45
  front.rect('window', PIER, W - PIER, 0.42 + G, 3.1 + G, IN)
  front.rect('granite', PIER, W - PIER, 0, 0.42 + G); front.level('granite', PIER, W - PIER, 0.42 + G, IN, 0)
  front.cross('roof', PIER, 0.42 + G, 3.1 + G, IN, 0, true); front.cross('roof', W - PIER, 0.42 + G, 3.1 + G, IN, 0, false)
  front.block('granite', PIER - 0.12, W - PIER + 0.12, 3.1 + G, SHOP, IN, 0.42, true)
  // The two entrances, in from each end.
  for (const s of [3.65, W - 3.65]) {
    front.rect('granite', s - 0.95, s + 0.95, 0.42 + G, 3.1 + G, IN + 0.05)
    front.rect('window', s - 0.8, s + 0.8, 2.45 + G, 3 + G, IN + 0.1)
    for (const o of [-0.42, 0.42]) front.rect('window', s + o - 0.36, s + o + 0.36, 0.5 + G, 2.3 + G, IN + 0.1)
  }
  if (detail) {
    for (const s of [1.9, 5.7, 7.3, 8.92, 10.52, W - 1.9]) front.rect('roof', s - 0.05, s + 0.05, 0.42 + G, 3.1 + G, IN + 0.05)
    front.block('rose', W - 4.05 - 0.2, W - 4.05 + 0.2, SHOP, SHOP + 0.16, 0.2, 0.42)
  }

  // ---- Mangum Street: a tall end bay, then eight bays between pilasters
  const bays = [-7.5, -12.03, -17.4, -21.9, -26.4, -31.6, -35.95, -39.95]
  const one = (y: number, z: number[], w = 1.24, lights = 3): Win => ({ s: Y(y), w, z, lights })
  const wins: Win[] = [
    one(-2.81, S4, 1), one(-2.81, S3, 1),
    ...bays.flatMap((y, i) => [one(y, S4), i < 4 ? one(y, S3) : one(y, S3, 2.65, 6), one(y, S2)]),
    ...bays.slice(1, 7).map((y) => one(y, S1, 1.24, 1)),
  ]
  const BAY = 5.72, shop = { s: Y(-2.72), w: 3.6, z0: 0.5 + G, z1: 3.1 + G, depth: 0.3, sheet: 'window' }
  side.face(0, Y(-BAY), 0, EAVE, holes(wins.filter((v) => v.s < Y(-BAY))))
  side.face(Y(-BAY), Y(0), SHOP, EAVE, holes(wins.filter((v) => v.s > Y(-BAY))))
  glaze(side, wins)
  side.level(T, 0, Y(0), EAVE, -0.15, 0)
  parapet(side, Y(-BAY), Y(-0.15), EAVE, END, -0.15); scallops(side, Y(-BAY), Y(-0.1), -0.15)
  parapet(side, Y(-23.67), Y(-BAY), EAVE, LONG, -0.1)
  // The storey added over the rear half.
  const top: Win[] = [-26.2, -31.4, -35.6, -39.7].map((y) => one(y, S5, 1.2, 2))
  const upper = side.out(-0.1)
  upper.face(0, Y(-23.67), EAVE, REAR - 0.15, holes(top)); glaze(upper, top)
  // Shop window and corner pier.
  side.rect('granite', Y(-BAY), Y(0), 0, 0.5 + G)
  for (const [a, b] of [[-BAY, -4.52], [-0.92, 0]]) { side.rect('roof', Y(a), Y(b), 0.5 + G, 2.67 + G); side.rect(trim, Y(a), Y(b), 2.67 + G, 3.1 + G) }
  side.face(Y(-4.52), Y(-0.92), 0.5 + G, 3.1 + G, [shop], 'granite')
  side.rect(T, Y(-BAY), Y(0), 3.1 + G, SHOP)
  side.block('granite', Y(-4.7), Y(-0.75), 3.1 + G, 3.5 + G, 0, 0.25, true)
  if (detail) for (const y of [-3.32, -2.12]) side.rect('granite', Y(y) - 0.05, Y(y) + 0.05, 0.5 + G, 3.1 + G, -0.25)
  // Belt course and pilasters.
  side.block(T, 0, Y(-BAY), 2.82 + G, 3.1 + G, 0, 0.14, true)
  const pil: [number, number][] = [[-5.35, 1.1], [-9.75, 1.1], [-14.7, 1.6], [-19.7, 1.6], [-24.1, 1.4], [-29, 1.5], [-33.8, 1.4], [-38, 1.2], [-42.2, 0.9]]
  for (const [y, w] of pil) {
    const s = Y(y), z0 = (y > -BAY ? 3.6 : 3.1) + G
    side.block(trim, s - w / 2, s + w / 2, z0, 16.4 + G, 0, 0.13)
    if (detail) { side.block(T, s - 0.14, s + 0.14, z0, 15.3 + G, 0.13, 0.19); plaque(side, s) }
  }
  if (detail) {
    for (const y of bays) for (const [o, w, z0] of [[0, 1.1, 5.78], [-1.15, 0.5, 6.1], [1.15, 0.5, 6.1]]) side.block('trim', Y(y) + o - w / 2, Y(y) + o + w / 2, z0 + G, 6.88 + G, 0, 0.07, true)
    relief(side, Y(-2.81), 0.62, 7.3, 9)
    for (const o of [-1.2, 1.2]) side.block('trim', Y(-2.81) + o - 0.4, Y(-2.81) + o + 0.4, 7.3 + G, 8.9 + G, 0, 0.05, true)
    side.block('trim', Y(-4.6), Y(-0.95), 4.45 + G, 4.72 + G, 0, 0.06, true); plaque(side, Y(-0.5))
    side.block(T, Y(-0.95), Y(-0.05), 3.6 + G, 15.3 + G, 0, 0.05)
    // S. H. KRESS & CO. over both shop windows.
    const total = NAME.reduce((a, [w]) => a + w, 0)
    for (const [w, c, wide] of [[front, M, 3.2], [side, Y(-2.87), 3.14]] as [Wall, number, number][]) {
      let at = 0
      const sx = wide / total, h = 0.3
      for (const [adv, paths] of NAME) { const u0 = at; letters(w, 'gold', paths, 0.045, ([u, v]) => [c - wide / 2 + (u0 + u) * sx, 3.86 + G + v * h], 0, 0.03, true); at += adv }
    }
  }

  // ---- Party wall, rear and west wing: plain, no photo shows them
  const west = k.wall([0, 0], [0, -D])
  west.rect(T, 0, BAY, 0, EAVE); west.level(T, 0, BAY, EAVE, -0.15, 0); parapet(west, 0.15, BAY, EAVE, END, -0.15)
  west.rect(T, BAY, 23.67, 0, DECK); west.rect(T, 23.67, 31, 0, REAR - 0.15); west.rect(T, 31, D, LONG - 0.9, REAR - 0.15)
  k.wall([0, -D], [W, -D]).rect(T, 0, W, 0, REAR - 0.15)
  const wing: XY[] = [[-8.3, -D], [0, -D], [0, -31], [-8.3, -31]]
  k.ring(wing).forEach((w, i) => { if (i !== 1) w.rect(T, 0, w.L, 0, LONG - 0.15) })
  k.roof(wing, LONG, LONG - 0.9)

  // ---- Roofs
  k.lid([[0, -23.67], [W, -23.67], [W, 0], [0, 0]], DECK, 'roof')
  k.box([[0, -23.67], [13.6, -23.67], [13.6, -4.4], [0, -4.4]], DECK, 19.3 + G, T, 'roof')
  const rear: XY[] = [[0, -D], [W - 0.1, -D], [W - 0.1, -23.67], [0, -23.67]]
  k.wall(rear[2], rear[3]).rect(T, 0, W - 0.1, DECK, REAR - 0.15)
  k.roof(rear, REAR, REAR - 0.7)
  k.box([[0.4, -42.2], [9.3, -42.2], [9.3, -31.6], [0.4, -31.6]], REAR - 0.7, 23.3 + G, T, 'roof')
  for (const [x, y, hx, hy, h] of [[6.2, -11.8, 2, 2.1, 0.9], [7.4, -7.4, 1, 0.9, 1.2], [7.4, -17.2, 1, 0.9, 1.2]]) k.box([[x - hx, y - hy], [x + hx, y - hy], [x + hx, y + hy], [x - hx, y + hy]], 19.3 + G, 19.3 + G + h, 'granite', 'roof')
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('dur-kress-building', `dur-kress-building${detail ? '.detail' : ''}.glb`, ...ANCHOR)
}
