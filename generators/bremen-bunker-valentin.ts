/**
 * Bunker Valentin (Denkort Bunker Valentin), Bremen-Farge: the submarine yard that forced
 * labourers built from 1943 to 1945, never finished, a memorial since 2015. Way 161529403,
 * Q466256. It stands free on all sides.
 *
 *   bun generators/bremen-bunker-valentin.ts      (triangulation from bremen-baumwollboerse.ts)
 *
 * Frame: placed with bearing 17.66; x runs along the building to the east-south-east, y to the
 * north-north-east. The Weser is at -x, the yard and the visitors' entrance at -y.
 *
 * How it is made: the plan is a table of rectangles, each with a height. Roofs come from the
 * table, walls stand wherever two heights meet, and what is cut into a wall is a second table.
 *
 * Sources
 * - Plan and heights: LoD2 building model of Bremen, Landesamt GeoInformation Bremen, CC BY 4.0,
 *   https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip ; outline checked
 *   against the OpenStreetMap way (ODbL facts only), which lies about 1 m further south.
 * - From above: DOP20 orthophoto 2023, Landesamt GeoInformation Bremen, CC BY 4.0,
 *   https://geodienste.bremen.de/wms_dop20_2023
 * - History and published sizes: https://de.wikipedia.org/wiki/U-Boot-Bunker_Valentin
 * - Photos, https://commons.wikimedia.org/wiki/Category:U-Boot-Bunker_Valentin
 *   Eduard47, CC BY-SA 4.0:
 *     2019-08-24 Bunker Valentin (7).jpg
 *   Tim Rademacher, CC BY-SA 4.0:
 *     2023-07-11 124451 Bremen Denkort Bunker Valentin.jpg
 *     2023-07-11 131340 Bremen Denkort Bunker Valentin.jpg
 *     2023-07-11 131843 Bremen Denkort Bunker Valentin.jpg
 *     2023-07-11 132124 Bremen Denkort Bunker Valentin.jpg
 *     2023-07-11 132325 Bremen Denkort Bunker Valentin.jpg
 *   Olga Ernst, CC BY-SA 4.0:
 *     U-Boot-Bunker Valentin (Farge), Bremen-Rekum.jpg
 *     U-Boot-Bunker Valentin, Rekum (Bremen).jpg
 *     U-Boot-Bunker Valentin, Zuliefertor.jpg
 *     U-Boot-Bunker Valentin (Farge), Zuliefertor.jpg
 *     U-Boot-Bunker Valentin (Nordseite), Bremen-Rekum.jpg
 *     U-Boot-Bunker Valentin (Schleusenbecken), Bremen-Rekum.jpg
 *     U-Boot-Bunker Valentin (Schleusenteil), Bremen-Rekum.jpg
 *     U-Boot-Bunker Valentin (Schleusentor), Bremen-Rekum.jpg
 *     U-Boot-Bunker Valentin (Südseite), Bremen-Rekum.jpg
 *     U-Boot-Bunker Valentin, Bombeneinschlag.jpg
 *     Kulturdenkmal U-Boot-Bunker Valentin.jpg
 *   Bin im Garten, CC BY-SA 3.0:
 *     2012-08-08-fotoflug-bremen erster flug 0888.JPG
 *     2012-08-08-fotoflug-bremen erster flug 0894.JPG
 *     2012-08-08-fotoflug-bremen erster flug 0990.JPG
 *     2012-08-08-fotoflug-bremen erster flug 0991.JPG
 *     2012-08-08-fotoflug-bremen erster flug 0993.JPG
 *   Teta_pk, CC BY-SA 3.0:
 *     Gruppe 1 Flug 2 698.jpg
 *   Looked at only, nothing taken from it: Luftbild Bunker Valentin.jpg (the page says own work
 *   of Olliku, CC BY-SA 3.0, but the picture carries another photographer's mark).
 *
 * State: photos of 2019 to 2023, roof as on the aerial of 2023. The stains on the west and north
 * fronts and the west half of the south front come from aerial photos of 8 August 2012.
 *
 * Measured: plan, slots in the south front, roof steps (LoD2 and aerial); places and heights on
 * the walls from photos squared up against LoD2 corners, good to half a metre to a metre.
 * Published: 419 m long, 67 and 97 m wide, walls 20 to 22 m, raised roof 30 to 33 m.
 * From the photos, simplified: the dark stains, one mark a metre along each front for how far a
 * streak runs down. Trees hide parts of the fronts; no usable view was found of 123 m of the
 * south front (x -55 to 26, 150 to 190) and 21 m of the north front, and the east front was seen
 * for its south half only. There the stains repeat the neighbouring stretch.
 * Estimated: depths of recesses, the waffle fields' squares, size and sag of the broken slabs on
 * the west edge, depth of the craters, height of the fence, size of the hood on the east bay, height of the pier at the inner basin gate, chimneys.
 * Invented: inside the basin, where the low outer head meets the higher passage and where the
 * cross beams hang; the exact outline of craters and bare patches; the porch's north face.
 * Craters: many come from bomb tests after 1945. None of the sources used here says which are the two
 * Grand Slam hits of 27 March 1945, so none is singled out.
 * Left out: plants on and against the bunker, reinforcement bars, cables, graffiti, handrails,
 * signs, the containers and the sheds in the yard, the concrete mixers and the memorial
 * sculpture. The mesh of the fence at the basin gate is left out; its posts and rails are there.
 * Simplified: six colours; brick chimneys take the stained concrete's, pipes, canopies, white
 * roof sheeting and white brick share one pale grey.
 *
 * Ground: z = 0 is the lowest map terrain under the plan, about 1.6 m above sea level. The yard
 * lies 2.4 to 2.8 m up and the dike path in the west higher, so walls and gates run down below
 * the ground they are seen from.
 * Night: no windows and no floodlight in any photo, so nothing glows.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { orient, poly, save, triangulate, type XY } from './bremen-baumwollboerse'

type Side = 'S' | 'N' | 'W' | 'E'
type Mat = 'lt' | 'dk' | 'roof' | 'pale' | 'solar' | 'open'
/** A plan rectangle: its top (or `b` for a plane z = z + b·(x-x0) + c·(y-y0)); m null leaves the colour, z null the height. */
type Rect = { x0: number; x1: number; y0: number; y1: number; z: number | null; m: Mat | null; b?: number; c?: number; hole?: boolean }
/** Something on a wall: u0..u1 along it (x or y), z0..z1 up, d out (negative: cut in); m null leaves the wall's own colour, 'hole' leaves it out. */
type Feat = { side: Side; at: number; u0: number; u1: number; z0: number; z1: number; d: number; m: Mat | 'hole' | null; joint?: boolean }

const SMALL = 1e-6
const OUT: Record<Side, V3> = { S: [0, -1, 0], N: [0, 1, 0], W: [-1, 0, 0], E: [1, 0, 0] }
const at = (s: Side, c: number, u: number, z: number, d: number): V3 => s === 'S' ? [u, c - d, z] : s === 'N' ? [u, c + d, z] : s === 'W' ? [c - d, u, z] : [c + d, u, z]

// ----- stains, read off the photos: one character a metre along each front ----------------------------
// low: how far a dark streak runs down from the ledge (0 none, 6 to the ground); up: dark above the ledge;
// lime: white runs below the ledge (1 to 3), above it (u), or both (v)
const STAIN: Record<Side, { from: number; low: string; up: string; lime: string }> = {
  S: { from: -197,
    low: '0000006666600001252100000000000066014033221266646544466665000600050016000000000066646610666600000004356520212000000030005600000000056662006630366002666500000000065000300000002120256536666660666660066600021610125666600040006660004000660652101612000666006666666660662260145210000166002410000446603600066000060666660666200000400000000211210666666016661060666601211200000000000644220000000000000000000224460000000600666666645356666',
    up: '..#...######...###.#...............###############..................##......#...######..####.........########.......#..#.######...#####.....#.#.....#####...######.#..#.......########.........####..##.....#......#.###.#.##.....##.#.###.#.....##.....##..####........#######...#.#.####.###.#..###..#####.#.##.#....#..##..#.............##...##......###......##...##..........#..#......#...........#......#..#......##.######.##.##.#',
    lime: '13.uu.........1...112..v.1v..v.uuuv..1................................31.......2.....uvu....uuv.1..............1..1.....u....11.111.....21......................................................................................12.1.131.1.....v.u.u1.1...........1.1u......uuu....1....1u...23.u.1.u1..1.....1.1...........11.2........uvuu....u.........u.........................................1..133.u.........v..v.1..............u.' },
  N: { from: -197,
    low: '0033303366555526266610000000000000110000002355550545535465444444666622026346666662200222220006655556666666666666666000024032000000566220000000330446644656555332332556400000000000000000000011000644000444006666666666226366000000000000366400463033346633546665624444656603123332425564555456551312610006611110000000663360630666166666660665524466666665316666600016661226666456200400000000061666551566666666131632361316666666651556661',
    up: '...#.......#.###.####...##....####.###.....###.#####.####.####.###....##########################.#.##....##..#.#####..#...###.####.###...#......#.######..#.#.###.#.........#...............###..#.#...########.##........#............##########.########.#...##.###########..#.######.#####..##.......................########...#####.#####################.#.....##############.#.##.....#######..####.#.#...####.####...#.#.####..####',
    lime: 'u.........u.....2...1vuvvvvvvv3112..............1....1....1.....................................1.....u....11uu.....11...1..............111..uu.............................uu.1.1vv.vvv3.vv....1...1.1...12.1..u....uu..............vu.......................................v..2...............u.....1..........1uvv.11........u........1....1.......vu..21......u...............1v..v........2.....1.u......uu..2.......................' },
  W: { from: -47,
    low: '013306000021222220000000000000333000055666666600060055566041212044051114542221540045666665555500000',
    up: '...#................#..............##..#.#####.##..#####...###.###.##..#.#..#.##...#.######..###...',
    lime: 'vvu.v1v...1.1..vv1u..112......1..1.............1..11.......................u.........vv1.......1.u.' },
  E: { from: -47,
    low: '64613400000000460006650000344000461100466640011640004430000566000640000000043164616',
    up: '.#####.......#.#.#..##....##....#.##..#####..##.#....##....#...#.#.#.......#####.#.',
    lime: '........2v.u...12.1.u....2..u..u...11..............................................' },
}
const DOWN = [99, 17.6, 14.8, 11.8, 9, 6.2, -1], LEDGE = 20.7
const hash = (k: number, q: number) => { const v = Math.sin(k * 12.9898 + q * 78.233) * 43758.5453; return v - Math.floor(v) }
/** The metre marks wander a little, so that the streaks differ in width; the low model takes 4 m at a time. */
const mark = (s: Side, q: number, detail: boolean) => STAIN[s].from + (detail ? q + 0.6 * (hash(q, 1) - 0.5) : q * 4 + 1.6 * (hash(q, 1) - 0.5))
/** Lower end of the dark streak in column q, 99 for none. */
function streak(s: Side, q: number, detail: boolean): number {
  const S = STAIN[s], n = S.low.length, dig = (k: number) => +S.low[Math.min(n - 1, Math.max(0, k))]
  const k = detail ? dig(q) : Math.round((dig(q * 4) + dig(q * 4 + 1) + dig(q * 4 + 2) + dig(q * 4 + 3)) / 4 + (hash(q, 3) - 0.5) * 1.2)
  if (!detail) return k < 3 ? 99 : k > 4 ? -1 : 9 + Math.round((hash(q, 2) - 0.5) * 3)
  return k === 0 || k === 6 ? DOWN[k] : Math.round((DOWN[k] + (hash(q, 2) - 0.5) * 2.6) * 4) / 4
}
function stain(s: Side, u: number, z: number, detail: boolean): Mat {
  const S = STAIN[s], step = detail ? 1 : 4; let q = Math.floor((u - S.from) / step)
  if (u < mark(s, q, detail)) q--; else if (u >= mark(s, q + 1, detail)) q++
  if (z < LEDGE) return z > streak(s, q, detail) ? 'dk' : 'lt'
  const up = (k: number) => S.up[Math.min(S.up.length - 1, Math.max(0, k))] === '#'
  return (detail ? up(q) : +up(q * 4) + +up(q * 4 + 1) + +up(q * 4 + 2) + +up(q * 4 + 3) > 2) ? 'dk' : 'lt'
}

const uniq = (v: number[]) => [...new Set(v.map((x: number) => Math.round(x * 1000) / 1000))].sort((a: number, b: number) => a - b)
/** Merge equal cells of an nx by ny grid into rectangles; tries both directions and keeps the shorter list. */
function merge(nx: number, ny: number, key: (i: number, j: number) => string): [number, number, number, number, string][] {
  const go = (tall: boolean) => {
    const K = Array.from({ length: nx * ny }, (_: unknown, q: number) => key(q % nx, Math.floor(q / nx))), out: [number, number, number, number, string][] = []
    const g = (i: number, j: number) => (i < nx && j < ny ? K[j * nx + i] : '')
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = g(i, j); if (!k) continue
      let a = i + 1, b = j + 1
      const right = () => { while (a < nx) { let ok = true; for (let q = j; q < b; q++) if (g(a, q) !== k) ok = false; if (!ok) break; a++ } }
      const up = () => { while (b < ny) { let ok = true; for (let q = i; q < a; q++) if (g(q, b) !== k) ok = false; if (!ok) break; b++ } }
      if (tall) { up(); right() } else { right(); up() }
      for (let q = j; q < b; q++) for (let p = i; p < a; p++) K[q * nx + p] = ''
      out.push([i, a, j, b, k])
    }
    return out
  }
  const A = go(true), B = go(false)
  return A.length <= B.length ? A : B
}

export function build(detail: boolean): { part: Part; material: MaterialSpec }[] {
  const P: Record<Mat, Part> = { lt: new Part(), dk: new Part(), roof: new Part(), pale: new Part(), solar: new Part(), open: new Part() }
  const rects: Rect[] = [], feats: Feat[] = []
  const R = (x0: number, x1: number, y0: number, y1: number, z: number | null, m: Mat | null = null, more: Partial<Rect> = {}) => { rects.push({ x0, x1, y0, y1, z, m, ...more }) }
  const F = (side: Side, a: number, u0: number, u1: number, z0: number, z1: number, d: number, m: Mat | 'hole' | null = null, joint = false) => { feats.push({ side, at: a, u0, u1, z0, z1, d, m, joint }) }
  const box = (m: Mat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => {
    const f = (c: string, q: V3[], n: V3) => { if (!skip.includes(c)) poly(P[m], q, n) }
    f('s', [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0]); f('n', [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    f('w', [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0]); f('e', [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    f('t', [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1]); f('b', [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }

  // ===== plan and roof heights ==========================================================================
  const YS = -46, YN = 51.2, XW = -196.5, YD = -31.3, YM = 36, YE = 35.9, XE = 229.4, XT = -21.6
  // --- the unfinished west hall
  R(XW, XT, YS, YN, 25.4, 'roof'); R(XT, 30.5, YS, YM, 25.4, 'roof')
  R(XW, -157.3, YS, YN, 25.9, 'roof'); R(-157.3, -113.5, -17.6, YN, 25.9, 'roof')
  if (detail) for (const x of [-185, -176.5, -167, -157.1, -146.5, -134, -124, -113.3, -103.5, -93, -82.5, -72, -61.8, -51.7, -41.5, -31.2]) R(x, x + 0.3, -42, 50.4, null, 'dk')
  R(-154.5, -113.5, -17.6, -7, 27.8, 'lt')
  if (detail) { R(-139, -136.6, 35.5, 48, 26.4, 'lt'); for (const x of [-172.3, -170.3, -168.3]) R(x, x + 0.9, 48, 49.4, 24.3, 'open') }
  // the ledges where the 1944 wall stops and the roof slab above stands back
  R(XW, -51.5, 50.5, YN, 20.5, 'dk'); R(-51.5, XT, 48.4, YN, 20.5, 'dk'); R(XT, -18, 46.1, YN, 20.5, 'dk'); R(XT, -18, 46.1, 50, 23.4, 'lt')
  R(XW, -110.8, YS, -45.2, 20.5, 'dk'); R(-110.8, -31.2, YS, -45.2, 20.5, 'dk'); R(-183.8, -116.2, YS, -44.7, 20.5, 'dk'); R(-183.8, -116.2, -44.7, -43.4, 22.4, 'dk'); R(-31.2, 30.5, YS, -44, 20.6, 'dk')
  // the raised blocks over the middle
  R(-32, 9.2, -42.8, -12.8, 27.8, 'roof'); R(-19.5, -4.6, -42.8, -38.1, 25.4, 'roof'); R(-4.6, 9.2, -42.8, -41.3, 25.4, 'lt'); R(9.2, 30, -23.5, -11.8, 27.8, 'lt')
  R(-29.7, -18, -12.8, -0.7, 26.8, 'solar'); R(9.2, 20.2, -11.8, 0, 26.8, 'solar')
  R(10.3, 34.3, 14, YM, 32.9, 'roof'); R(10.3, 22.5, 20.5, YM, 35.9, 'lt')
  R(10.3, 14.5, 18.4, 20.5, 33.1, 'lt', { c: 1.25 }); R(14.5, 18.4, 19.4, 20.5, 33.0, 'lt', { c: 2.2 }); R(18.4, 22.5, 18, 20.5, 33.3, 'lt', { c: 0.95 })
  if (detail) for (const [x0, x1, y0, y1, z] of [[12.6, 15.2, 16.4, 17.9, 33.6], [16.2, 17.3, 16.9, 18, 33.45], [26.8, 28.4, 17.4, 18.6, 33.4], [31.3, 32.4, 19.2, 20.6, 33.5], [25.6, 27.6, 21.6, 22.5, 33.4], [23.4, 24.6, 26, 26.8, 33.3]]) R(x0, x1, y0, y1, z, 'lt')

  // --- the depot (east half)
  R(30.5, 80.8, YS, YE, 25.2, 'lt'); R(80.8, XE, YD, YE, 25.2, 'lt'); R(188.4, XE, -6.3, YE, 25.9, 'lt'); R(XE, 231.9, -4.8, 9.3, 25.9, 'lt'); R(231.9, 233.2, -3.2, 7.7, 25.9, 'lt')
  R(30.5, 68.1, -43, -28.6, 27.9, 'lt'); R(30.5, 227, -28.6, -11.2, 27.9, 'lt'); R(50, 227, -11.2, -6.3, 27.9, 'lt'); R(50, 221.7, -6.3, -0.7, 27.9, 'lt'); R(50, 93.4, -0.7, 3, 27.9, 'lt'); R(71, 93.4, 3, 32.2, 27.9, 'lt')
  R(131.9, 221.7, -0.7, 3, 27.9, 'lt'); R(131.9, 209.4, 3, 25.5, 27.9, 'lt'); R(131.9, 188.4, 25.5, 32.2, 27.9, 'lt')
  R(30.5, 50, -11.2, 14, 26.2, 'roof'); R(34.3, 71, 14, 32.2, 26.2, 'roof'); R(50, 71, 3, 14, 26.2, 'roof'); R(34.3, 50.8, 16.2, 32.2, 27.9, 'lt'); R(116.9, 131.9, -0.7, 32.2, 26.2, 'roof')
  // pale sheeting on the outer strips
  R(80.8, 227, -30.8, -28.6, null, 'pale'); R(30.5, 68.1, -45.4, -43, null, 'pale'); R(42.7, 58.4, -43, -38.6, 25.2, 'pale'); R(171, 185.5, -28.6, -22.9, 25.8, 'pale'); R(227, XE, -30.8, -6.3, null, 'pale')
  R(34.3, 93.4, 32.2, 35.4, null, 'pale'); R(116.9, 188.4, 32.2, 35.4, null, 'pale')
  R(93.4, 116.9, -1.4, 35.4, 33.9, 'lt'); R(116.9, 119.3, 7.7, 11, 29.5, 'pale')
  R(30.5, 80.8, YS, -45.4, 20.6, 'dk'); R(80.2, 80.8, -45.4, YD, 20.6, 'dk'); R(80.8, 170.6, YD, -30.8, 20.9, 'dk'); R(185.8, XE, YD, -30.8, 20.9, 'dk')
  R(34.3, 164.3, 35.4, YE, 20.5, 'dk')
  R(164.3, 178.2, 34.9, 36.5, 20.9, 'dk'); R(178.2, 219.2, 34.9, 38.3, 20.9, 'dk')
  R(170.6, 185.8, -33.7, -30.8, 20.9, 'dk'); R(188.1, 192.6, -33.7, YD, 20.9, 'dk')
  R(175.1, 181.2, -33.7, -28.6, 23.8, 'pale'); R(194.9, 203, 31.9, 38.3, 24.2, 'pale'); R(195.9, 197.4, 30.3, 31.8, 31.5, 'dk')
  // --- added on: the lorry porch, the clad loading shed and its ramp
  R(131.9, 139.7, YE, 48.8, 5.7, 'solar'); R(111.9, 124.3, -37.7, YD, 9.5, 'pale'); R(105, 111.9, -36.4, YD, 2.5, 'lt', { b: 2.1 / 6.9 })

  // --- gaps cut through the south front from top to bottom
  const cut = (x0: number, x1: number, y1: number) => R(x0, x1, YS, y1, NaN)
  cut(-189.2, -183.8, -42.3); cut(-116.2, -110.8, -42.4); cut(-65, -59.7, -43); cut(-13.7, -8.1, -42.5); cut(47.7, 53.1, -42.5)
  R(48.4, 49.6, -44.6, -42.5, 26.8, 'lt')

  // --- the broken west edge: slabs that sag towards the wall top
  for (const [y0, y1, w, z] of [[45, 50.5, 1.4, 25.2], [41, 45, 3, 24.5], [37.6, 41, 4.4, 23.4], [34, 37.6, 4.9, 22.7], [22.4, 25.4, 1, 24.9], [15.5, 22.4, 1.5, 24.5], [6.6, 9.6, 1.6, 24.4], [0.8, 4.4, 0.9, 25]]) R(XW, XW + w, y0, y1, z, 'lt', { b: (25.6 - z) / w })

  // --- craters: a square of roof with an uneven ring cut out of it
  const CR: [number, number, number][] = [[-79, -34, 3], [-80, 4.6, 3.4], [-58.6, 7.6, 3], [-64, 42.4, 2.6], [-163, 41.6, 2.8], [-130.8, -30.2, 1.7], ...(detail ? [[-186.4, -30.4, 1.6], [-94, -33.2, 1.8], [-147.4, 1.2, 1.8], [-152, 33, 1.5], [-187, -15.3, 1.4], [-12.4, -21.3, 1.9], [-181.4, 18.6, 2.6], [-161.6, -19.6, 1.8], [-78.4, 27.6, 2.2], [-48, 34.8, 1.8]] as [number, number, number][] : [])]
  for (const [x, y, r] of CR) R(x - r - 1.5, x + r + 1.5, y - r - 1.5, y + r + 1.5, null, 'roof', { hole: true })

  // slabs that lie bare (pale grey) among the moss, where the aerial shows the larger ones
  const BARE: [number, number, number, number][] = [[-187.8, 45.4, 3, 3.4], [-179, 45, 4, 3], [-152.6, 45.4, 4.8, 3.4], [-191, -23, 3.8, 3.5], [-179.4, -13, 2.4, 4], [-162.4, -33.6, 4, 4.6], [-150, -39, 6, 2.6], [-119, -26.8, 4, 2.6], [-119, 2, 4.4, 4], [-131.8, 5, 1.8, 5], [-108.6, 45.6, 4, 4], [-99.6, 47, 2.6, 2.6], [-85.4, 46.4, 2.6, 3.4], [-107.4, 27, 3.6, 3], [-104, -40.4, 5, 2.6], [-87.4, -33, 2.5, 5], [-70.4, 12, 2, 4], [-48.8, -28, 1.8, 8], [-41, -26, 2.8, 4], [-27, 43.6, 4, 3], ...(detail ? [[-168, 24, 3, 2.4], [-172, 5, 3, 2.6], [-165, -3, 2.4, 3], [-146, 21, 3.2, 1.8], [-124.8, 30, 1.6, 2.2], [-127, 12, 1.6, 2.6], [-101, 13, 2.4, 1.8], [-85, 18, 1.8, 4], [-112, -33.6, 2.2, 3], [-79, 36, 1.6, 2.4], [-66, -10, 3, 1.6], [-54, 45.8, 2.6, 1.8], [-4, 21, 2.2, 1.6], [4, -5, 2, 2.4], [-2, 31, 3, 1.6], [-13.6, -32.4, 2.4, 2], [2, -20, 2.4, 2.6], [20, -36, 1.8, 2]] as [number, number, number, number][] : [])]
  for (const [x, y, a, b] of BARE) R(x - a * 1.2, x + a * 1.2, y - b * 1.2, y + b * 1.2, null, 'roof', { hole: true })

  // ===== walls: what is cut into them and what stands on them ============================================
  if (detail) for (const [s, a] of [['S', YS], ['S', YD], ['N', YN], ['N', YM], ['N', YE], ['N', 36.5], ['N', 38.3], ['W', XW], ['E', XE], ['E', 80.8], ['S', -33.7]] as [Side, number][]) {
    F(s, a, -200, 235, 11.95, 12.1, -0.09, 'dk', true); F(s, a, -200, 235, 6.1, 6.3, -0.12, 'dk', true)
  }
  /** A waffle field: the shuttering's raised squares on a sunk, darker ground. */
  const waffle = (s: Side, a: number, u0: number, u1: number, z0: number, z1: number) => {
    F(s, a, u0, u1, z0, z1, -0.16, 'dk')
    const n = Math.max(1, Math.round((u1 - u0) / (detail ? 1.12 : 2.4))), m = Math.max(1, Math.round((z1 - z0) / (detail ? 1.06 : 4.2))), g = detail ? 0.1 : 0.16
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) F(s, a, u0 + ((u1 - u0) * i) / n + g, u0 + ((u1 - u0) * (i + 1)) / n - g, z0 + ((z1 - z0) * j) / m + g, z0 + ((z1 - z0) * (j + 1)) / m - g, -0.03, 'lt')
  }
  for (const [u0, u1] of [[-134.8, -132.4], [-131.4, -129.6], [-122.2, -117.2], [-110.2, -104], [-71.3, -66], [-59.2, -55], [42.8, 47.3]]) waffle('S', YS, u0, u1, 3, 20.1)
  if (detail) { waffle('S', YS, -168, -165.7, 3.4, 18.6); waffle('S', YD, 101.8, 102.9, 3, 20.3); waffle('S', YD, 114.7, 115.8, 9.9, 20.3) }
  waffle('S', YD, 158.6, 163.4, 3, 19.4); waffle('N', YE, 158.4, 163.8, 9.8, 19.2)
  // deep upright gaps
  F('S', YS, -128.7, -126.9, 0, 20.2, -1.5, 'dk'); F('S', YS, -164.7, -163.2, 3, 19.4, -0.5, 'dk'); F('S', YS, -156.4, -154.9, 14, 19.8, -0.5, 'dk')
  if (detail) { F('S', YS, -141.9, -141, 0, 18.7, -0.6, 'dk'); F('S', YS, -140.4, -139.5, 0, 18.7, -0.6, 'dk') } else F('S', YS, -141.9, -139.5, 0, 18.7, -0.5, 'dk')
  for (const [u0, u1, z0] of [[103.2, 104.2, 0], [116.1, 117.3, 9.7], [124.9, 126.2, 0]]) F('S', YD, u0, u1, z0, 20.5, -1.2, 'dk')
  F('N', YE, 124.7, 126.7, 0, 20.2, -0.8, 'dk'); F('N', YE, 150.3, 152.3, 0, 20.2, -0.8, 'dk'); F('N', YM, 3, 5, 0, 24.6, -0.9, 'dk')
  for (const [u0, u1, z0, z1] of [[17.9, 18.9, 0, 19.3], [11.8, 12.6, 0, 18.5], [31.6, 32.4, 0, 15.5], ...(detail ? [[-16, -15.4, 0, 11]] : [])]) F('W', XW, u0, u1, z0, z1, -0.35, 'dk')
  if (detail) {
    // the cross-shaped vent, the openings in the chimney gap, small square windows
    F('S', YS, 71.6, 73.6, 8.4, 8.9, -0.4, 'open'); F('S', YS, 72.1, 73, 2.3, 9.7, -0.5, 'open'); F('S', YS, 72.1, 73, 2.3, 4.9, -0.2, 'lt')
    F('S', -42.5, 50.5, 51.9, 7.9, 9.6, -0.2, 'open'); F('S', -42.5, 50.5, 51.9, 6.4, 7.2, -0.1, 'pale'); F('S', -42.5, 51, 51.9, 14.2, 16, -0.1, 'pale'); F('S', -42.5, 50.5, 52, 0, 4.7, -0.3, 'open')
    for (const [u, z] of [[30.3, 20.6], [24.9, 20.6], [17.9, 20.6], [30.3, 15.8], [24.9, 15.8], [-15, 15.4], [-15, 9.6], [-15, 7]]) F('N', YM, u - 0.4, u + 0.4, z, z + 0.8, -0.35, 'open')
    F('N', YN, -155.4, -154.5, 15.4, 16.3, -0.35, 'open'); F('S', YD, 110.2, 110.8, 14.8, 16.4, -0.4, 'open')
    F('N', YM, 10.6, 30.2, 25.4, 25.55, -0.1, 'dk', true)
    // downpipes with their hoppers, the cable tray
    for (const [s, a, u, z0, z1, w] of [['S', YS, 31.2, 0, 20.3, 0.2], ['S', YS, 63.6, 0, 20.3, 0.24], ['S', YS, 71.1, 0, 20.3, 0.45], ['S', YS, 78.6, 0, 20.3, 0.24], ['S', YD, 91, 0, 20.6, 0.2], ['S', YD, 131.8, 0, 20.6, 0.2], ['S', YD, 196.3, 0, 20.6, 0.24], ['S', YD, 217.9, 0, 20.6, 0.24], ['S', -30.8, 91, 21.1, 24.4, 0.2], ['S', -30.8, 131.8, 21.1, 24.4, 0.2], ['N', 38.3, 189.9, 0, 20.6, 0.24], ['N', 38.3, 206.5, 0, 20.6, 0.2], ['N', YE, 118.8, 0, 20.2, 0.2], ['N', 35.4, 126.5, 20.7, 24.4, 0.24], ['N', 34.9, 192.2, 21.1, 24, 0.24], ['N', 34.9, 208, 21.1, 24, 0.2], ['E', XE, -22.6, 0, 24.6, 0.5]] as [Side, number, number, number, number, number][]) F(s, a, u - w / 2, u + w / 2, z0, z1, 0.22, s === 'E' ? 'dk' : 'pale')
    for (const [s, a, u] of [['S', -30.8, 91], ['S', -30.8, 131.8], ['N', 35.4, 126.5], ['N', 34.9, 192.2], ['N', 34.9, 208]] as [Side, number, number][]) F(s, a, u - 0.9, u + 0.9, 24.4, 24.9, 0.5, 'pale')
  }
  // lime runs hanging from the ledge and the roof edge
  if (detail) for (const [s, a, top, roof] of [['S', YS, 20.1, 0], ['S', YD, 20.6, 0], ['N', YN, 20.2, 0], ['N', YE, 20.2, 0], ['N', 38.3, 20.6, 0], ['W', XW, 23.5, 0], ['E', XE, 23.9, 0], ['E', 80.8, 20.3, 0], ['S', -45.2, 25.1, 1], ['S', -45.4, 25, 1], ['S', -30.8, 25, 1], ['N', 50.5, 25.6, 1], ['N', 35.4, 25, 1]] as [Side, number, number, number][]) {
    const S = STAIN[s]
    for (let q = 0; q < S.lime.length; q++) {
      const c = S.lime[q]; if (c === '.' || (roof ? !'uv'.includes(c) : c === 'u')) continue
      const u = S.from + q + 0.2 + 0.4 * hash(q, 4), z = top - 0.3 - 2.6 * hash(q, 5) * (roof ? 0.3 : 1), l = roof ? 1.2 + 1.8 * hash(q, 6) : 1.6 + (c === 'v' ? 1 : +c) * 1.5 * (0.5 + hash(q, 6))
      if (feats.some((f: Feat) => f.side === s && Math.abs(f.at - a) < 0.01 && !f.joint && u + 0.5 > f.u0 && u - 0.2 < f.u1)) continue
      F(s, a, u, u + 0.22 + 0.3 * hash(q, 7), z - l, z, 0, 'pale')
    }
  }
  // the lock window over the basin gate, gates and doors
  F('W', XW, 41.8, 42.7, 17.6, 19.7, -0.5, 'open'); F('N', YN, -176, -173, 0, 4.6, -1.2, 'open')
  F('E', 80.8, -38.5, -33.6, 0, 7.6, -2.5, 'open'); F('S', YD, 138.4, 146, 0, 7.8, -1, 'open'); if (detail) F('S', YD, 147.3, 149.8, 0, 6, -0.6, 'open')
  F('N', YE, 142, 148.6, 0, 5.1, -0.8, 'open'); F('N', 48.8, 132.5, 139.1, 0, 5, -1.5, 'open')
  F('E', XE, 28.4, 33.6, 0, 4.4, -0.8, 'open'); F('E', XE, -11.6, -9.6, 0, 4.7, -0.4, 'open')
  F('E', 233.2, -3.2, 7.7, 0, 25.9, 0, 'lt'); F('E', 231.9, -4.8, 9.3, 0, 25.9, 0, 'lt'); F('S', -3.2, 231.9, 233.2, 0, 25.9, 0, 'lt'); F('S', -4.8, XE, 231.9, 0, 25.9, 0, 'lt'); F('E', 233.2, 0.9, 3.9, 19.6, 20.9, -0.8, 'open')
  if (detail) { F('E', 233.2, -2.9, 7.4, 12.9, 13.05, -0.08, 'dk'); F('E', 233.2, -2.9, 7.4, 4.9, 5.1, -0.12, 'dk'); F('E', XE, -5.4, -5.1, 0, 24.9, 0.2, 'pale') }
  F('W', 111.9, -37.2, -31.9, 4.7, 9, -5, 'open'); F('S', -37.7, 111.9, 124.3, 0, 4.4, 0, 'dk'); F('S', -37.7, 111.9, 124.3, 4.4, 9.5, 0, 'lt'); F('S', -37.7, 112.4, 115.4, 7.4, 8.9, -0.3, 'open')
  F('E', -18, 46.1, YN, 0, 23.4, 0, 'lt')
  // white brick plant houses with louvres
  F('S', -33.7, 175.1, 181.2, 20.9, 23.8, 0, 'pale'); F('W', 175.1, -33.7, -28.6, 20.9, 23.8, 0, 'pale'); F('E', 181.2, -33.7, -28.6, 20.9, 23.8, 0, 'pale')
  F('N', 38.3, 194.9, 203, 20.9, 24.2, 0, 'pale'); F('W', 194.9, 31.9, 38.3, 20.9, 24.2, 0, 'pale'); F('E', 203, 31.9, 38.3, 20.9, 24.2, 0, 'pale')
  for (const [u0, u1] of [[196, 198.3], [198.8, 201.1]]) F('N', 38.3, u0, u1, 21.4, 23.7, -0.15, 'open')
  for (const [u0, u1] of [[-33.4, -32.35], [-32.15, -31.1]]) F('W', 175.1, u0, u1, 21.5, 23.4, -0.15, 'open')
  // openings built by hand below
  F('W', XW, 36.2, 48, 0, 13.2, 0, 'hole'); F('E', XT, 36.2, 46.1, 0, 20.7, 0, 'hole'); F('S', YS, -153.6, -142.4, 0, 17, 0, 'hole')

  // ===== the solver: roofs from the plan, walls wherever two heights meet =================================
  const xs = uniq(rects.flatMap((r: Rect) => [r.x0, r.x1])), ys = uniq(rects.flatMap((r: Rect) => [r.y0, r.y1])), nx = xs.length - 1, ny = ys.length - 1
  type Cell = { r: Rect; m: Mat; hole: boolean } | null
  const cells: Cell[] = Array.from({ length: nx * ny }, () => null)
  for (const r of rects) {
    const i0 = xs.findIndex((x: number) => x >= r.x0 - 0.0006), i1 = xs.findIndex((x: number) => x >= r.x1 - 0.0006), j0 = ys.findIndex((y: number) => y >= r.y0 - 0.0006), j1 = ys.findIndex((y: number) => y >= r.y1 - 0.0006)
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
      const c = cells[j * nx + i]
      if (r.z === null) { if (c) cells[j * nx + i] = { r: c.r, m: r.m ?? c.m, hole: !!r.hole } } else cells[j * nx + i] = Number.isNaN(r.z) ? null : { r, m: r.m ?? 'lt', hole: false }
    }
  }
  // a cut-out must lie on one flat level and clear of the others
  const flatFor = (r: Rect, seen: Set<number>) => {
    let z: number | null = null
    cells.forEach((c: Cell, q: number) => {
      const x = (xs[q % nx] + xs[(q % nx) + 1]) / 2, j = Math.floor(q / nx), y = (ys[j] + ys[j + 1]) / 2
      if (x < r.x0 || x > r.x1 || y < r.y0 || y > r.y1) return
      if (!c || seen.has(q) || c.r.b || c.r.c || (z !== null && c.r.z !== z)) throw new Error(`cut-out at ${r.x0},${r.y0} is not on clear flat roof`)
      z = c.r.z; seen.add(q)
    })
  }
  const seen = new Set<number>(); for (const r of rects) if (r.hole) flatFor(r, seen)
  const cell = (i: number, j: number): Cell => (i >= 0 && j >= 0 && i < nx && j < ny ? cells[j * nx + i] : null)
  const zAt = (c: Cell, x: number, y: number) => (c ? (c.r.z as number) + (c.r.b ?? 0) * (x - c.r.x0) + (c.r.c ?? 0) * (y - c.r.y0) : 0)
  const id = (c: Cell) => (!c ? '' : c.r.b || c.r.c ? `s${rects.indexOf(c.r)}|${c.m}` : `${c.r.z}|${c.m}`)
  for (const [i, a, j, b] of merge(nx, ny, (i: number, j: number) => { const c = cell(i, j); return c && !c.hole ? id(c) : '' })) {
    const c = cell(i, j) as NonNullable<Cell>
    poly(P[c.m], ([[xs[i], ys[j]], [xs[a], ys[j]], [xs[a], ys[b]], [xs[i], ys[b]]] as XY[]).map(([x, y]: XY): V3 => [x, y, zAt(c, x, y)]), [0, 0, 1])
  }
  // steps between neighbours, gathered plane by plane
  type Run = { u0: number; u1: number; bot: number; top: number }
  const runs = new Map<string, { side: Side; at: number; list: Run[] }>()
  const edge = (A: Cell, B: Cell, c: number, u0: number, u1: number, vert: boolean) => {
    if (A === B) return
    const h = (q: Cell, u: number) => (vert ? zAt(q, c, u) : zAt(q, u, c)), a0 = h(A, u0), a1 = h(A, u1), b0 = h(B, u0), b1 = h(B, u1)
    if (Math.abs(a0 - b0) < 1e-4 && Math.abs(a1 - b1) < 1e-4) return
    const hi = a0 + a1 > b0 + b1, side: Side = vert ? (hi ? 'E' : 'W') : hi ? 'N' : 'S'
    const [t0, t1, l0, l1] = hi ? [a0, a1, b0, b1] : [b0, b1, a0, a1], top = Math.min(t0, t1), bot = Math.max(l0, l1)
    if (top - bot > 0.01) {
      const k = `${side}|${c}`; if (!runs.has(k)) runs.set(k, { side, at: c, list: [] })
      runs.get(k)!.list.push({ u0, u1, bot, top })
      if (Math.abs(t0 - t1) > 1e-4) poly(P.lt, [at(side, c, u0, top, 0), at(side, c, u1, top, 0), at(side, c, u1, t1, 0), at(side, c, u0, t0, 0)], OUT[side])
      if (Math.abs(l0 - l1) > 1e-4) poly(P.lt, [at(side, c, u0, bot, 0), at(side, c, u1, bot, 0), at(side, c, u1, l1, 0), at(side, c, u0, l0, 0)], OUT[side])
    } else poly(P.lt, [at(side, c, u0, l0, 0), at(side, c, u1, l1, 0), at(side, c, u1, t1, 0), at(side, c, u0, t0, 0)], OUT[side])
  }
  for (let j = 0; j < ny; j++) for (let i = 0; i <= nx; i++) edge(cell(i - 1, j), cell(i, j), xs[i], ys[j], ys[j + 1], true)
  for (let j = 0; j <= ny; j++) for (let i = 0; i < nx; i++) edge(cell(i, j - 1), cell(i, j), ys[j], xs[i], xs[i + 1], false)

  for (const { side, at: c, list } of runs.values()) {
    const fs = feats.filter((f: Feat) => f.side === side && Math.abs(f.at - c) < 0.01), lo = Math.min(...list.map((r: Run) => r.u0)), hi = Math.max(...list.map((r: Run) => r.u1))
    const clip = (v: number[], a: number, b: number) => v.filter((q: number) => q > a + SMALL && q < b - SMALL)
    const ends = list.flatMap((r: Run) => [r.u0, r.u1]), step = detail ? 1 : 4, S0 = STAIN[side].from, grid: number[] = []
    const col: number[] = []
    for (let q = Math.floor((lo - S0) / step) - 1; S0 + (q - 1) * step < hi; q++) { col.push(q); const g = mark(side, q, detail); if (g > lo && g < hi && !ends.some((e: number) => Math.abs(e - g) < 0.12)) grid.push(g) }
    const us = uniq([...ends, ...clip([...grid, ...fs.flatMap((f: Feat) => [f.u0, f.u1]), ...(fs.some((f: Feat) => f.joint) ? ends.flatMap((e: number) => [e - 0.3, e + 0.3]) : [])], lo, hi)])
    const b0 = Math.min(...list.map((r: Run) => r.bot)), t0 = Math.max(...list.map((r: Run) => r.top))
    const zs = uniq([...list.flatMap((r: Run) => [r.bot, r.top]), ...clip([LEDGE, ...col.map((q: number) => streak(side, q, detail)), ...fs.flatMap((f: Feat) => [f.z0, f.z1])], b0, t0)])
    const nu = us.length - 1, nz = zs.length - 1
    type W = { d: number; m: Mat | 'hole' } | null
    const inside = (u: number, z: number) => list.some((r: Run) => u > r.u0 && u < r.u1 && z > r.bot && z < r.top)
    const w: W[] = []
    for (let k = 0; k < nz; k++) for (let i = 0; i < nu; i++) {
      const u = (us[i] + us[i + 1]) / 2, z = (zs[k] + zs[k + 1]) / 2
      if (!inside(u, z)) { w.push(null); continue }
      let d = 0, m: Mat | 'hole' = stain(side, u, z, detail)
      for (const f of fs) if (u > f.u0 && u < f.u1 && z > f.z0 && z < f.z1) {
        if (f.joint && !(inside(u - 0.3, z) && inside(u + 0.3, z) && inside(u, z - 0.3) && inside(u, z + 0.3))) continue
        d = f.d; if (f.m) m = f.m
      }
      w.push({ d, m })
    }
    const g = (i: number, k: number): W => (i >= 0 && k >= 0 && i < nu && k < nz ? w[k * nu + i] : null)
    for (const [i, a, k, b] of merge(nu, nz, (i: number, k: number) => { const q = g(i, k); return q && q.m !== 'hole' ? `${q.m}|${q.d}` : '' })) {
      const q = g(i, k) as { d: number; m: Mat }
      poly(P[q.m], [at(side, c, us[i], zs[k], q.d), at(side, c, us[a], zs[k], q.d), at(side, c, us[a], zs[b], q.d), at(side, c, us[i], zs[b], q.d)], OUT[side])
    }
    // the sides of everything that stands out or is cut in
    const T: V3 = side === 'S' || side === 'N' ? [1, 0, 0] : [0, 1, 0], neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
    const pair = (A: W, B: W, low: boolean) => {
      if ((!A && !B) || A?.m === 'hole' || B?.m === 'hole') return null
      const da = A?.d ?? 0, db = B?.d ?? 0; if (Math.abs(da - db) < 1e-6) return null
      if ((!A && db < 0) || (!B && da < 0)) { if (!low) console.warn('a recess runs out of the wall', side, c); return null }
      const top = da > db ? A : B
      return { a: Math.min(da, db), b: Math.max(da, db), dir: da > db ? 1 : -1, m: (top ? top.m : (A ?? B)!.m) as Mat }
    }
    const put = (key: string, prev: { k: string; from: number } | null, pos: number, end: (from: number, to: number, k: string) => void) => { if (prev && prev.k !== key) { if (prev.k) end(prev.from, pos, prev.k); return { k: key, from: pos } } return prev ?? { k: key, from: pos } }
    for (let i = 0; i <= nu; i++) {
      let st: { k: string; from: number } | null = null
      const end = (z0: number, z1: number, k: string) => { const [a, b, dir, m] = k.split('|'), u = us[i]; poly(P[m as Mat], [at(side, c, u, z0, +a), at(side, c, u, z1, +a), at(side, c, u, z1, +b), at(side, c, u, z0, +b)], +dir > 0 ? T : neg(T)) }
      for (let k = 0; k < nz; k++) { const q = pair(g(i - 1, k), g(i, k), false); st = put(q ? `${q.a}|${q.b}|${q.dir}|${q.m}` : '', st, zs[k], end) }
      put('end', st, zs[nz], end)
    }
    for (let k = 0; k <= nz; k++) {
      let st: { k: string; from: number } | null = null
      const end = (u0: number, u1: number, q: string) => { const [a, b, dir, m] = q.split('|'), z = zs[k]; poly(P[m as Mat], [at(side, c, u0, z, +a), at(side, c, u1, z, +a), at(side, c, u1, z, +b), at(side, c, u0, z, +b)], [0, 0, +dir]) }
      for (let i = 0; i < nu; i++) { const q = pair(g(i, k - 1), g(i, k), zs[k] < SMALL); st = put(q ? `${q.a}|${q.b}|${q.dir}|${q.m}` : '', st, us[i], end) }
      put('end', st, us[nu], end)
    }
  }

  // ===== craters ===========================================================================================
  CR.forEach(([x, y, r]: [number, number, number], n: number) => {
    const N = detail ? 11 : 7, j = n * 5
    const wob = (i: number) => 0.86 + 0.28 * (((Math.sin((i + 1) * 12.9898 + j * 78.233) * 43758.5453) % 1 + 1) % 1)
    const ring = (q: number, z: number): V3[] => Array.from({ length: N }, (_: unknown, i: number) => { const a = (2 * Math.PI * i) / N, k = q * wob(i); return [x + k * Math.cos(a), y + k * Math.sin(a), z] })
    const i0 = xs.findIndex((v: number) => v > x) - 1, j0 = ys.findIndex((v: number) => v > y) - 1, z = zAt(cell(i0, j0), x, y), h = r + 1.5
    const flat = (v: V3[]): XY[] => v.map(([a, b]: V3): XY => [a, b])
    const O = ring(r + 0.9, z), A = ring(r, z), B = ring(r * 0.62, z - Math.min(1.9, r * 0.55))
    for (const t of triangulate([[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]], [flat(O)])) poly(P.roof, t.map(([a, b]: XY): V3 => [a, b, z]), [0, 0, 1])
    for (let i = 0; i < N; i++) {
      const k = (i + 1) % N, c: V3 = [x - (A[i][0] + A[k][0]) / 2, y - (A[i][1] + A[k][1]) / 2, 0.6]
      poly(P.lt, [O[i], O[k], A[k], A[i]], [0, 0, 1])
      poly(P[i % 3 ? 'dk' : 'lt'], [A[i], A[k], B[k]], c); poly(P[i % 3 ? 'dk' : 'lt'], [A[i], B[k], B[i]], c)
    }
    for (const t of triangulate(orient(flat(B), true))) poly(P.open, t.map(([a, b]: XY): V3 => [a, b, B[0][2]]), [0, 0, 1])
  })

  BARE.forEach(([x, y, a, b]: [number, number, number, number], n: number) => {
    const N = detail ? 13 : 6, i0 = xs.findIndex((v: number) => v > x) - 1, j0 = ys.findIndex((v: number) => v > y) - 1, z = zAt(cell(i0, j0), x, y)
    const O = Array.from({ length: N }, (_: unknown, i: number): XY => { const t = (2 * Math.PI * (i + 0.3)) / N, k = 0.72 + 0.44 * hash(i + n * 17, 8); return [x + a * k * Math.cos(t), y + b * k * Math.sin(t)] })
    const at3 = ([p, q]: XY): V3 => [p, q, z]
    for (const t of triangulate([[x - a * 1.2, y - b * 1.2], [x + a * 1.2, y - b * 1.2], [x + a * 1.2, y + b * 1.2], [x - a * 1.2, y + b * 1.2]], [O])) poly(P.roof, t.map(at3), [0, 0, 1])
    for (const t of triangulate(O)) poly(P.lt, t.map(at3), [0, 0, 1])
  })

  // ===== the lock basin: a passage from the west front to the inner end ===================================
  {
    const W0 = XW, W1 = -190, y0 = 36.2, y1 = 46.1, y2 = 48, h0 = 13.2, h1 = 20.9
    const wall = (m: Mat, x0: number, x1: number, y: number, z0: number, z1: number, n: number) => poly(P[m], [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], [0, n, 0])
    const ceil = (x0: number, x1: number, a: number, b: number, z: number) => poly(P.open, [[x0, a, z], [x1, a, z], [x1, b, z], [x0, b, z]], [0, 0, -1])
    wall('lt', W0, W1, y0, 0, h0, 1); wall('lt', W0, W1, y2, 0, h0, -1); ceil(W0, W1, y0, y2, h0)
    poly(P.lt, [[W1, y1, 0], [W1, y2, 0], [W1, y2, h0], [W1, y1, h0]], [-1, 0, 0]); poly(P.dk, [[W1, y0, h0], [W1, y1, h0], [W1, y1, h1], [W1, y0, h1]], [1, 0, 0])
    wall('open', W1, XT, y0, 0, h1, 1); wall('open', W1, XT, y1, 0, h1, -1); ceil(W1, XT - 0.4, y0, y1, h1)
    if (detail) for (const x of [-178, -150, -118, -86, -54]) box('dk', x, x + 1.4, y0, y1, 17.4, h1, 'snt')
    poly(P.dk, [[XT - 0.4, y0, 20.7], [XT - 0.4, y1, 20.7], [XT - 0.4, y1, h1], [XT - 0.4, y0, h1]], [-1, 0, 0]); ceil(XT - 0.4, XT, y0, y1, 20.7)
    // the lower buttress on the pier's inner side
    box('lt', XT, -19.4, 44.9, y1, 0, 14.2, 'n')
  }
  // ===== the delivery gate: an eight-sided splayed mouth, dark behind a white brick wall ====================
  {
    const cx = -148, mouth = (w: number, k: number, top: number): XY[] => [[cx + w, 0], [cx + w, top - k], [cx + w - k, top], [cx - w + k, top], [cx - w, top - k], [cx - w, 0]]
    const A = mouth(5.6, 3.2, 17), B = mouth(4.5, 2.7, 15.7), q = ([u, z]: XY, d: number): V3 => [u, YS + d, z]
    for (const k of [1, -1]) poly(P.lt, [[cx + k * 5.6, YS, 13.8], [cx + k * 5.6, YS, 17], [cx + k * 2.4, YS, 17]], [0, -1, 0])
    for (let i = 0; i < 5; i++) {
      const u = (A[i][0] + A[i + 1][0]) / 2 - cx, z = (A[i][1] + A[i + 1][1]) / 2, n: V3 = [-Math.sign(u) * (i === 2 ? 0 : 1), 0, i === 0 || i === 4 ? 0 : -1]
      poly(P.lt, [q(A[i], 0), q(A[i + 1], 0), q(B[i + 1], 1.9), q(B[i], 1.9)], n); poly(P.open, [q(B[i], 1.9), q(B[i + 1], 1.9), q(B[i + 1], 6), q(B[i], 6)], [n[0], 0, z > 8 ? n[2] : 0])
    }
    for (const t of triangulate(orient(B, true))) poly(P.open, t.map((p: XY) => q(p, 6)), [0, -1, 0])
    box('pale', cx - 4.5, cx + 4.5, YS + 2.1, YS + 2.6, 0, 7.5, 'ewb')
  }
  // ===== east bay: the hood over the slot, flat underneath, its back sloping down to the front edge ======
  {
    const x0 = 233.2, y0 = -3.2, y1 = 7.7, sec: XY[] = [[x0, 21.5], [234.9, 21.5], [234.9, 22.7], [233.7, 25.9], [x0, 25.9]]
    for (const [i, m, n] of [[0, 'dk', [0, 0, -1]], [1, 'lt', [1, 0, 0]], [2, 'lt', [1, 0, 0.4]], [3, 'lt', [0, 0, 1]]] as [number, Mat, V3][]) {
      const [a, b] = [sec[i], sec[i + 1]]; poly(P[m], [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], n)
    }
    for (const [y, n] of [[y0, -1], [y1, 1]]) poly(P.lt, sec.map(([x, z]: XY): V3 => [x, y, z]), [0, n, 0])
  }
  // ===== canopies, stair, fence ============================================================================
  box('pale', 80.8, 82.6, -39.2, -33, 7.7, 7.95, 'w'); box('pale', 141, 149.6, YE, 38.6, 5.3, 5.55, 's'); box('pale', XE, 231, -12.4, -8.8, 4.9, 5.15, 'w')
  box('pale', 136.8, 150.4, -34.2, YD, 8.4, 8.65, 'n')
  if (detail) {
    for (const x of [137.2, 143.6, 149.8]) box('pale', x, x + 0.16, -34, -33.84, 0, 8.4, 'tb')
    box('pale', 80.8, 81, -46.2 + 5.4, -40.6, 7.6, 20.3, 'w')
    // spiral stair up to the north ledge
    const cx = 177.1, cy = 37.5, n = 81, z0 = 2.6, z1 = 20.9
    box('pale', cx - 0.08, cx + 0.08, cy - 0.08, cy + 0.08, 0, z1 + 1, 'b')
    for (let i = 0; i < n; i++) {
      const a = (i / 13) * 2 * Math.PI, w = 0.26, z = z0 + ((z1 - z0) * i) / n, e = (q: number, r: number, h: number): V3 => [cx + r * Math.cos(a + q), cy + r * Math.sin(a + q), h]
      const q: V3[] = [e(-w, 0.12, z), e(-w, 0.92, z), e(w, 0.92, z), e(w, 0.12, z)], p = q.map(([x, y, h]: V3): V3 => [x, y, h - 0.07])
      poly(P.pale, q, [0, 0, 1]); poly(P.pale, p, [0, 0, -1])
      poly(P.pale, [p[1], p[2], q[2], q[1]], [Math.cos(a), Math.sin(a), 0]); poly(P.pale, [p[0], p[1], q[1], q[0]], [Math.sin(a - w), -Math.cos(a - w), 0]); poly(P.pale, [p[2], p[3], q[3], q[2]], [-Math.sin(a + w), Math.cos(a + w), 0]); poly(P.pale, [p[3], p[0], q[0], q[3]], [-Math.cos(a), -Math.sin(a), 0])
    }
    box('pale', 176.2, 178.2, 36.5, 38.3, z1 - 0.12, z1 + 0.02)
    // the fence round the basin gate: posts and rails, the mesh left out
    const X = -200.5, y0 = 32, y1 = 50.4, top = 7.8
    for (let i = 0; i <= 10; i++) box('pale', X - 0.06, X + 0.06, y0 + ((y1 - y0) * i) / 10 - 0.06, y0 + ((y1 - y0) * i) / 10 + 0.06, 0, top, 'b')
    for (const y of [y0, y1]) for (const x of [-198.6, -196.8]) box('pale', x - 0.06, x + 0.06, y - 0.06, y + 0.06, 0, top, 'b')
    for (const z of [4.5, top - 0.14]) { box('pale', X - 0.04, X + 0.04, y0 + 0.06, y1 - 0.06, z, z + 0.1, ''); for (const y of [y0, y1]) box('pale', X + 0.06, XW, y - 0.04, y + 0.04, z, z + 0.1, 'e') }
    // masts on the raised block
    for (const [x, y] of [[104, 32.6], [115.4, 6]]) box('pale', x - 0.09, x + 0.09, y - 0.09, y + 0.09, 33.9, 38.2, 'b')
  }

  // ===== solar rows ========================================================================================
  {
    const pitch = detail ? 1.72 : 5.16
    const diag = (y: number) => 77.5 + ((y + 24.5) / 23) * 26
    const field = (x0: number, x1: number, y0: number, y1: number, z: number, split = false) => {
      const n = Math.max(1, Math.round((y1 - y0) / pitch)), p = (y1 - y0) / n, w = p * 0.6
      for (let i = 0; i < n; i++) {
        const a = y0 + p * i + p * 0.2, b = a + w, lo = z + (detail ? 0.12 : 0), hi = z + (detail ? 0.42 : 0.6), k = diag(a)
        for (const [s, e] of split ? [[x0, k - 0.6], [k + 1.6, x1]] : [[x0, x1]]) {
          poly(P.solar, [[s, a, lo], [e, a, lo], [e, b, hi], [s, b, hi]], [0, -0.3, 1]); poly(P.solar, [[s, b, z], [e, b, z], [e, b, hi], [s, b, hi]], [0, 1, 0]); if (detail) poly(P.solar, [[s, a, z], [e, a, z], [e, a, lo], [s, a, lo]], [0, -1, 0])
          for (const [x, d] of [[s, -1], [e, 1]]) poly(P.solar, [[x, a, z], [x, b, z], [x, b, hi], [x, a, lo]], [d, 0, 0])
        }
      }
    }
    for (const [x0, x1, y0, y1, z, s] of [[38.6, 47.4, 21, 29, 27.9], [53.4, 67.1, 15.4, 30.6, 26.2], [38, 67.1, 10.2, 15.2, 26.2], [33, 49.4, -8, 10, 26.2], [34.4, 49.6, -33.2, -14.8, 27.9], [51, 64.4, -33.2, -14.8, 27.9], [54, 64.4, -14.6, -1.8, 27.9], [65.4, 122.2, -24.4, -2.9, 27.9, 1], [73.8, 91, -1, 28.8, 27.9], [70, 77, -40, -29, 25.2],
      [97, 112, 5, 31.4, 33.9], [120.6, 130.6, 5, 30, 26.2], [136, 156.4, 3.6, 28.8, 27.9], [158.4, 176.8, 3.6, 28.8, 27.9], [178.8, 197.4, 4, 22.4, 27.9], [178.8, 184, 22.6, 29, 27.9], [199.4, 204.8, 4, 22.4, 27.9], [212.2, 224, 9.4, 27.8, 25.9],
      [136, 156.4, -4, 1.4, 27.9], [125, 156.4, -24, -4.2, 27.9], [158.4, 176.8, -18.4, 1.4, 27.9], [158.4, 165.4, -24, -18.6, 27.9], [178.8, 197.4, -18.4, 1.4, 27.9], [189, 197.4, -24, -18.6, 27.9], [199.4, 218.2, -24, 0.2, 27.9], [219.4, 222.8, -24, -8.4, 27.9]]) field(x0, x1, y0, y1, z, !!s)
  }

  const M = (part: Part, material: MaterialSpec) => ({ part, material })
  return [M(P.lt, finish('concrete', 0xaaa59b)), M(P.dk, finish('concrete-stained', 0x7a7670)), M(P.roof, finish('roof-moss', 0x85817a)), M(P.pale, finish('coping', 0xcdcac6)), M(P.solar, finish('solar', 0x69758a, 0.5)), M(P.open, finish('opening', 0x45423f))]
}

if (import.meta.main) await save('bremen-bunker-valentin', build)
